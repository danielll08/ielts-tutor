import 'server-only';

import { createHash } from 'node:crypto';
import OpenAI, { APIConnectionTimeoutError, APIError } from 'openai';
import type { ResponseFormatJSONSchema } from 'openai/resources/shared';

export type LlmTask = 'fast' | 'smart';

export class LlmHttpError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = 'LlmHttpError';
  }
}

export class InputError extends LlmHttpError {
  constructor(message: string, status = 400) {
    super(message, status);
    this.name = 'InputError';
  }
}

export class StructuredOutputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'StructuredOutputError';
  }
}

interface CacheEntry {
  value: unknown;
  expiresAt: number;
}

interface GenerateStructuredOptions<T> {
  task: LlmTask;
  schemaName: string;
  schema: Record<string, unknown>;
  systemPrompt: string;
  userPrompt: string;
  cacheInput: unknown;
  validate: (value: unknown) => T;
  maxTokens?: number;
  timeoutMs?: number;
}

interface GenerateStructuredResult<T> {
  data: T;
  model: string;
  cacheHit: boolean;
}

const CACHE_LIMIT = 128;
const CACHE_TTL_MS = 15 * 60 * 1000;
const PROMPT_VERSION = 'llm-structured-v1';
const responseCache = new Map<string, CacheEntry>();

let client: { apiKey: string; baseURL: string; instance: OpenAI } | undefined;

function getConfig(task: LlmTask) {
  const apiKey = process.env.LLM_API_KEY?.trim();
  const baseURL = process.env.LLM_BASE_URL?.trim();
  const model = (task === 'fast' ? process.env.MODEL_FAST : process.env.MODEL_SMART)?.trim();

  if (!apiKey || !baseURL || !model) {
    throw new LlmHttpError(
      'Dịch vụ AI chưa được cấu hình đầy đủ trên máy chủ.',
      503
    );
  }
  return { apiKey, baseURL, model };
}

function getClient(apiKey: string, baseURL: string) {
  if (!client || client.apiKey !== apiKey || client.baseURL !== baseURL) {
    client = {
      apiKey,
      baseURL,
      instance: new OpenAI({ apiKey, baseURL, timeout: 60_000, maxRetries: 0 }),
    };
  }
  return client.instance;
}

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`;
  }
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    return `{${Object.keys(record)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${stableStringify(record[key])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value) ?? 'null';
}

export function createLlmCacheKey(input: unknown): string {
  return createHash('sha256')
    .update(stableStringify(input))
    .digest('hex');
}

function readCache(key: string): unknown | undefined {
  const entry = responseCache.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    responseCache.delete(key);
    return undefined;
  }

  responseCache.delete(key);
  responseCache.set(key, entry);
  return structuredClone(entry.value);
}

function writeCache(key: string, value: unknown) {
  responseCache.delete(key);
  responseCache.set(key, {
    value: structuredClone(value),
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
  while (responseCache.size > CACHE_LIMIT) {
    const oldest = responseCache.keys().next().value;
    if (oldest === undefined) break;
    responseCache.delete(oldest);
  }
}

function isUnsupportedSchema(error: unknown): boolean {
  if (!(error instanceof APIError) || (error.status !== 400 && error.status !== 422)) return false;
  const message = error.message.toLowerCase();
  return (
    message.includes('response_format') &&
    /(unsupported|not supported|unknown|unrecognized|invalid|not permitted|not allowed)/.test(
      message
    )
  );
}

function remainingTimeout(deadline: number): number {
  const remaining = deadline - Date.now();
  if (remaining <= 0) {
    throw new DOMException('LLM request timed out.', 'TimeoutError');
  }
  return remaining;
}

export function mapLlmError(error: unknown): LlmHttpError {
  if (error instanceof LlmHttpError) return error;
  if (error instanceof APIError) {
    if (error.status === 429) {
      return new LlmHttpError(
        'Dịch vụ AI đang quá tải. Vui lòng đợi một chút rồi thử lại.',
        429
      );
    }
    if (error.status === 401 || error.status === 403 || error.status === 404) {
      return new LlmHttpError(
        'Dịch vụ AI chưa sẵn sàng. Vui lòng thử lại sau.',
        503
      );
    }
    if (error.status && error.status >= 500) {
      return new LlmHttpError(
        'Nhà cung cấp AI đang gặp sự cố. Vui lòng thử lại sau.',
        502
      );
    }
  }
  if (
    error instanceof APIConnectionTimeoutError ||
    (error instanceof Error &&
      (error.name === 'AbortError' || error.name === 'TimeoutError'))
  ) {
    return new LlmHttpError(
      'Yêu cầu đã quá thời gian xử lý. Vui lòng thử lại.',
      504
    );
  }
  if (error instanceof StructuredOutputError) {
    return new LlmHttpError(
      'AI chưa tạo được kết quả đúng định dạng. Vui lòng thử lại.',
      502
    );
  }
  return new LlmHttpError(
    'Không thể kết nối dịch vụ AI. Vui lòng thử lại sau.',
    502
  );
}

async function requestCompletion(
  openai: OpenAI,
  model: string,
  schemaName: string,
  schema: Record<string, unknown>,
  systemPrompt: string,
  messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[],
  maxTokens: number,
  deadline: number
): Promise<string> {
  const strictSchema: ResponseFormatJSONSchema = {
    type: 'json_schema',
    json_schema: {
      name: schemaName,
      strict: true,
      schema,
    },
  };

  let completion: OpenAI.Chat.Completions.ChatCompletion;
  try {
    completion = await openai.chat.completions.create(
      {
        model,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
        max_tokens: maxTokens,
        response_format: strictSchema,
      },
      { signal: AbortSignal.timeout(remainingTimeout(deadline)) }
    );
  } catch (error) {
    if (!isUnsupportedSchema(error)) throw error;
    completion = await openai.chat.completions.create(
      {
        model,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
        max_tokens: maxTokens,
        response_format: { type: 'json_object' },
      },
      { signal: AbortSignal.timeout(remainingTimeout(deadline)) }
    );
  }

  const content = completion.choices[0]?.message.content;
  if (!content) throw new StructuredOutputError('Model returned an empty response.');
  return content;
}

export async function generateStructured<T>(
  options: GenerateStructuredOptions<T>
): Promise<GenerateStructuredResult<T>> {
  const { apiKey, baseURL, model } = getConfig(options.task);
  const cacheKey = createLlmCacheKey({
    version: PROMPT_VERSION,
    task: options.task,
    model,
    baseURL,
    schemaName: options.schemaName,
    schema: options.schema,
    systemPrompt: options.systemPrompt,
    userPrompt: options.userPrompt,
    input: options.cacheInput,
  });
  const cached = readCache(cacheKey);
  if (cached !== undefined) {
    return { data: options.validate(cached), model, cacheHit: true };
  }

  const openai = getClient(apiKey, baseURL);
  const timeoutMs = options.timeoutMs ?? 25_000;
  const deadline = Date.now() + timeoutMs;
  const maxTokens = options.maxTokens ?? 1800;
  const originalMessage: OpenAI.Chat.Completions.ChatCompletionMessageParam = {
    role: 'user',
    content: options.userPrompt,
  };

  try {
    const response = await requestCompletion(
      openai,
      model,
      options.schemaName,
      options.schema,
      options.systemPrompt,
      [originalMessage],
      maxTokens,
      deadline
    );

    let data: T;
    try {
      data = options.validate(JSON.parse(response) as unknown);
    } catch (error) {
      if (!(error instanceof Error)) throw error;
      const repairMessage: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
        originalMessage,
        { role: 'assistant', content: response },
        {
          role: 'user',
          content: `Your previous response did not match the required JSON schema or validation rules. Correct it and return only a valid JSON object. Validation issue: ${error.message}`,
        },
      ];
      const repaired = await requestCompletion(
        openai,
        model,
        options.schemaName,
        options.schema,
        options.systemPrompt,
        repairMessage,
        maxTokens,
        deadline
      );
      try {
        data = options.validate(JSON.parse(repaired) as unknown);
      } catch {
        throw new StructuredOutputError('Model response failed schema validation.');
      }
    }

    writeCache(cacheKey, data);
    return { data, model, cacheHit: false };
  } catch (error) {
    if (error instanceof LlmHttpError) throw error;
    throw mapLlmError(error);
  }
}

export async function readBoundedJson<T>(
  request: Request,
  maxBytes: number
): Promise<T> {
  const reader = request.body?.getReader();
  if (!reader) throw new InputError('Yêu cầu không có nội dung hợp lệ.');

  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        throw new InputError('Nội dung gửi lên vượt quá giới hạn cho phép.', 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as T;
  } catch {
    throw new InputError('Dữ liệu gửi lên không phải JSON hợp lệ.');
  }
}

export function getLlmErrorResponse(error: unknown) {
  const mapped = mapLlmError(error);
  if (mapped.status >= 500) {
    const diagnostic = error instanceof Error ? error.name : 'UnknownError';
    const upstreamStatus = error instanceof APIError ? error.status : undefined;
    if (upstreamStatus !== undefined) {
      console.error('[LLM]', mapped.status, diagnostic, `upstream_status=${upstreamStatus}`);
    } else {
      console.error('[LLM]', mapped.status, diagnostic);
    }
  }
  return Response.json(
    { error: mapped.message },
    {
      status: mapped.status,
      headers: { 'Cache-Control': 'no-store' },
    }
  );
}
