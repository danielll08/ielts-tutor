import { StructuredOutputError } from '@/lib/llm';
import type {
  EssayFeedback,
  EssayFeedbackError,
  SuggestedVocabulary,
} from '@/types/ielts';

export type { EssayFeedback, EssayFeedbackError, SuggestedVocabulary };

export interface EssayErrorSpan extends EssayFeedbackError {
  start: number;
  end: number;
}

const stringField = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value && typeof value === 'object' && !Array.isArray(value));

const hasExactKeys = (value: Record<string, unknown>, keys: string[]) =>
  Object.keys(value).length === keys.length && keys.every((key) => key in value);

const safeArray = <T>(
  value: unknown,
  predicate: (item: unknown) => item is T,
  name: string,
  maximum: number
): T[] => {
  if (!Array.isArray(value) || value.length > maximum || !value.every(predicate)) {
    throw new StructuredOutputError(`Invalid ${name} field.`);
  }
  return value;
};

export function validateEssayFeedback(
  value: unknown,
  essayText?: string
): EssayFeedback {
  if (!isRecord(value) || !hasExactKeys(value, ['score', 'errors', 'suggested_vocab', 'overall_feedback'])) {
    throw new StructuredOutputError('Feedback must be a JSON object.');
  }

  const candidate = value;
  const score = candidate.score;
  if (
    typeof score !== 'number' ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > 9 ||
    Math.round(score * 2) !== score * 2
  ) {
    throw new StructuredOutputError('Score must be a half band from 0 to 9.');
  }
  if (!stringField(candidate.overall_feedback) || candidate.overall_feedback.length > 1200) {
    throw new StructuredOutputError('Invalid overall_feedback field.');
  }

  const errors = safeArray(
    candidate.errors,
    (item): item is EssayFeedbackError => {
      if (!isRecord(item) || !hasExactKeys(item, ['wrong', 'correction', 'reason'])) return false;
      return (
        stringField(item.wrong) &&
        stringField(item.correction) &&
        stringField(item.reason) &&
        item.wrong.length <= 300 &&
        item.correction.length <= 500 &&
        item.reason.length <= 800
      );
    },
    'errors',
    20
  );

  const suggested_vocab = safeArray(
    candidate.suggested_vocab,
    (item): item is SuggestedVocabulary => {
      if (!isRecord(item) || !hasExactKeys(item, ['original', 'better', 'example'])) return false;
      return (
        stringField(item.original) &&
        stringField(item.better) &&
        stringField(item.example) &&
        item.original.length <= 160 &&
        item.better.length <= 160 &&
        item.example.length <= 500
      );
    },
    'suggested_vocab',
    12
  );

  if (essayText !== undefined) {
    for (const error of errors) {
      if (!essayText.includes(error.wrong)) {
        throw new StructuredOutputError(
          `Error excerpt is not present in essay: ${error.wrong.slice(0, 80)}`
        );
      }
    }
  }

  return {
    score,
    errors: errors.map((error) => ({
      wrong: error.wrong.trim(),
      correction: error.correction.trim(),
      reason: error.reason.trim(),
    })),
    suggested_vocab: suggested_vocab.map((item) => ({
      original: item.original.trim(),
      better: item.better.trim(),
      example: item.example.trim(),
    })),
    overall_feedback: candidate.overall_feedback.trim(),
  };
}

export const essayFeedbackJsonSchema: Record<string, unknown> = {
  type: 'object',
  additionalProperties: false,
  required: ['score', 'errors', 'suggested_vocab', 'overall_feedback'],
  properties: {
    score: { type: 'number' },
    errors: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['wrong', 'correction', 'reason'],
        properties: {
          wrong: { type: 'string' },
          correction: { type: 'string' },
          reason: { type: 'string' },
        },
      },
    },
    suggested_vocab: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['original', 'better', 'example'],
        properties: {
          original: { type: 'string' },
          better: { type: 'string' },
          example: { type: 'string' },
        },
      },
    },
    overall_feedback: { type: 'string' },
  },
};

export function findEssayErrorSpans(
  essay: string,
  errors: EssayFeedbackError[]
): EssayErrorSpan[] {
  const spans: EssayErrorSpan[] = [];
  const reserved: Array<{ start: number; end: number }> = [];

  for (const error of errors) {
    const needle = error.wrong.trim();
    if (!needle) continue;
    let index = essay.indexOf(needle);
    while (
      index !== -1 &&
      reserved.some((span) => index < span.end && index + needle.length > span.start)
    ) {
      index = essay.indexOf(needle, index + 1);
    }
    if (index === -1) continue;
    const span = { start: index, end: index + needle.length };
    reserved.push(span);
    spans.push({ ...error, ...span });
  }

  return spans.sort((a, b) => a.start - b.start);
}
