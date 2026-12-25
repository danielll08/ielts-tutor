import { NextResponse } from 'next/server';
import { DICTIONARY_SYSTEM_PROMPT } from '@/lib/llmPrompts';
import {
  generateStructured,
  getLlmErrorResponse,
  InputError,
  readBoundedJson,
} from '@/lib/llm';
import { DictionaryLookupResult } from '@/types/dictionary';

const MAX_REQUEST_BYTES = 2_048;
const MAX_WORD_LENGTH = 100;

const stringSchema = (maxLength: number) => ({
  type: 'string',
  maxLength,
});
const nullableStringSchema = (maxLength: number) => ({
  anyOf: [stringSchema(maxLength), { type: 'null' }],
});
const stringArraySchema = (maxLength: number, maxItems: number) => ({
  type: 'array',
  items: stringSchema(maxLength),
  maxItems,
});
const nullableStringArraySchema = (maxLength: number, maxItems: number) => ({
  anyOf: [
    stringArraySchema(maxLength, maxItems),
    { type: 'null' },
  ],
});
const objectSchema = (properties: Record<string, unknown>) => ({
  type: 'object',
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});

const dialogueLineSchema = objectSchema({
  speaker: stringSchema(60),
  line: stringSchema(400),
});

const situationSchema = objectSchema({
  setting: stringSchema(120),
  register: stringSchema(40),
  why: stringSchema(300),
  example: stringSchema(400),
});

const senseSchema = objectSchema({
  guide_word: stringSchema(60),
  cefr: nullableStringSchema(10),
  grammar: nullableStringSchema(80),
  labels: nullableStringArraySchema(40, 8),
  definition: stringSchema(500),
  examples: {
    type: 'array',
    items: stringSchema(400),
    minItems: 2,
    maxItems: 3,
  },
  collocations: nullableStringArraySchema(100, 12),
  real_life: objectSchema({
    situations: {
      type: 'array',
      items: situationSchema,
      minItems: 2,
      maxItems: 3,
    },
    dialogue: {
      anyOf: [
        {
          type: 'array',
          items: dialogueLineSchema,
          minItems: 2,
          maxItems: 4,
        },
        { type: 'null' },
      ],
    },
  }),
});

const dictionarySchema = objectSchema({
  word: stringSchema(MAX_WORD_LENGTH),
  phonetic_uk: nullableStringSchema(100),
  phonetic_us: nullableStringSchema(100),
  academic_word_list: {
    anyOf: [{ type: 'boolean' }, { type: 'null' }],
  },
  oxford_list: nullableStringSchema(30),
  entries: {
    type: 'array',
    items: objectSchema({
      part_of_speech: stringSchema(50),
      forms: nullableStringArraySchema(80, 12),
      senses: {
        type: 'array',
        items: senseSchema,
        maxItems: 6,
      },
    }),
    maxItems: 12,
  },
  word_family: nullableStringArraySchema(100, 16),
  synonyms: nullableStringArraySchema(80, 16),
  opposites: nullableStringArraySchema(80, 16),
  word_origin: nullableStringSchema(500),
  common_mistakes: {
    anyOf: [
      {
        type: 'array',
        items: objectSchema({
          wrong: stringSchema(200),
          right: stringSchema(200),
          why: stringSchema(300),
        }),
        maxItems: 8,
      },
      { type: 'null' },
    ],
  },
  ielts_tip: nullableStringSchema(500),
});

function record(value: unknown, expectedKeys: string[]): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Expected an object.');
  }
  const current = value as Record<string, unknown>;
  if (
    Object.keys(current).length !== expectedKeys.length ||
    expectedKeys.some((key) => !(key in current))
  ) {
    throw new Error('Object does not match the required schema.');
  }
  return current;
}

function requestRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new InputError('A valid English word or phrase is required for lookup.');
  }
  return value as Record<string, unknown>;
}

function boundedString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string' || !value.trim() || value.length > maxLength) {
    throw new Error('Expected a bounded string.');
  }
  return value;
}

function optionalString(value: unknown, maxLength: number): string | undefined {
  return value == null ? undefined : boundedString(value, maxLength);
}

function stringArray(
  value: unknown,
  maxLength: number,
  maxItems: number
): string[] {
  if (!Array.isArray(value) || value.length > maxItems) {
    throw new Error('Expected a bounded string list.');
  }
  return value.map((item) => boundedString(item, maxLength));
}

function optionalStringArray(
  value: unknown,
  maxLength: number,
  maxItems: number
): string[] | undefined {
  return value == null ? undefined : stringArray(value, maxLength, maxItems);
}

function validateDictionaryResult(value: unknown): DictionaryLookupResult {
  const result = record(value, [
    'word',
    'phonetic_uk',
    'phonetic_us',
    'academic_word_list',
    'oxford_list',
    'entries',
    'word_family',
    'synonyms',
    'opposites',
    'word_origin',
    'common_mistakes',
    'ielts_tip',
  ]);
  const entries = result.entries;
  if (!Array.isArray(entries) || entries.length < 1 || entries.length > 12) {
    throw new Error('Expected dictionary entries.');
  }

  return {
    word: boundedString(result.word, MAX_WORD_LENGTH),
    phonetic_uk: optionalString(result.phonetic_uk, 100),
    phonetic_us: optionalString(result.phonetic_us, 100),
    academic_word_list:
      result.academic_word_list == null
        ? undefined
        : typeof result.academic_word_list === 'boolean'
          ? result.academic_word_list
          : (() => { throw new Error('Expected a boolean.'); })(),
    oxford_list: optionalString(result.oxford_list, 30),
    entries: entries.map((entry) => {
      const item = record(entry, ['part_of_speech', 'forms', 'senses']);
      if (!Array.isArray(item.senses) || item.senses.length < 1 || item.senses.length > 6) {
        throw new Error('Expected dictionary senses.');
      }
      return {
        part_of_speech: boundedString(item.part_of_speech, 50),
        forms: optionalStringArray(item.forms, 80, 12),
        senses: item.senses.map((sense) => {
          const current = record(sense, [
            'guide_word',
            'cefr',
            'grammar',
            'labels',
            'definition',
            'examples',
            'collocations',
            'real_life',
          ]);
          const realLife = record(current.real_life, ['situations', 'dialogue']);
          if (
            !Array.isArray(current.examples) ||
            current.examples.length < 2 ||
            current.examples.length > 3
          ) {
            throw new Error('Expected two or three dictionary examples.');
          }
          if (
            !Array.isArray(realLife.situations) ||
            realLife.situations.length < 2 ||
            realLife.situations.length > 3
          ) {
            throw new Error('Expected real-life situations.');
          }
          const dialogue =
            realLife.dialogue == null
              ? undefined
              : Array.isArray(realLife.dialogue) &&
                  realLife.dialogue.length >= 2 &&
                  realLife.dialogue.length <= 4
                ? realLife.dialogue.map((line) => {
                    const dialogueLine = record(line, ['speaker', 'line']);
                    return {
                      speaker: boundedString(dialogueLine.speaker, 60),
                      line: boundedString(dialogueLine.line, 400),
                    };
                  })
                : (() => { throw new Error('Expected a bounded dialogue.'); })();
          return {
            guide_word: boundedString(current.guide_word, 60),
            cefr: optionalString(current.cefr, 10),
            grammar: optionalString(current.grammar, 80),
            labels: optionalStringArray(current.labels, 40, 8),
            definition: boundedString(current.definition, 500),
            examples: stringArray(current.examples, 400, 3),
            collocations: optionalStringArray(current.collocations, 100, 12),
            real_life: {
              situations: realLife.situations.map((situation) => {
                const currentSituation = record(situation, [
                  'setting',
                  'register',
                  'why',
                  'example',
                ]);
                return {
                  setting: boundedString(currentSituation.setting, 120),
                  register: boundedString(currentSituation.register, 40),
                  why: boundedString(currentSituation.why, 300),
                  example: boundedString(currentSituation.example, 400),
                };
              }),
              dialogue,
            },
          };
        }),
      };
    }),
    word_family: optionalStringArray(result.word_family, 100, 16),
    synonyms: optionalStringArray(result.synonyms, 80, 16),
    opposites: optionalStringArray(result.opposites, 80, 16),
    word_origin: optionalString(result.word_origin, 500),
    common_mistakes:
      result.common_mistakes == null
        ? undefined
        : Array.isArray(result.common_mistakes) &&
            result.common_mistakes.length <= 8
          ? result.common_mistakes.map((mistake) => {
              const item = record(mistake, ['wrong', 'right', 'why']);
              return {
                wrong: boundedString(item.wrong, 200),
                right: boundedString(item.right, 200),
                why: boundedString(item.why, 300),
              };
            })
          : (() => { throw new Error('Expected common mistakes.'); })(),
    ielts_tip: optionalString(result.ielts_tip, 500),
  };
}

export async function POST(request: Request) {
  try {
    const body = requestRecord(await readBoundedJson<unknown>(request, MAX_REQUEST_BYTES));
    const word = body.word;
    if (typeof word !== 'string' || !word.trim()) {
      throw new InputError('A valid English word or phrase is required for lookup.');
    }
    if (word.length > MAX_WORD_LENGTH) {
      throw new InputError('The word or phrase is too long.');
    }

    const cleanWord = word.trim().toLowerCase().replace(/[^a-zA-Z\s-]/g, '');
    if (!cleanWord || cleanWord.length < 2) {
      throw new InputError('Please enter a valid word with at least 2 characters.');
    }

    const { data } = await generateStructured({
      task: 'fast',
      schemaName: 'dictionary_lookup',
      schema: dictionarySchema,
      systemPrompt: DICTIONARY_SYSTEM_PROMPT,
      userPrompt: `Write the learner-dictionary entry for "${cleanWord}", including real-life context for every sense. English only. Return valid JSON matching the schema.`,
      cacheInput: { task: 'dictionary', word: cleanWord },
      validate: validateDictionaryResult,
      maxTokens: 6_000,
    });

    const encoded = encodeURIComponent(data.word || cleanWord);
    data.links = {
      oxford: `https://www.oxfordlearnersdictionaries.com/definition/english/${encoded}`,
      cambridge: `https://dictionary.cambridge.org/dictionary/english/${encoded}`,
    };
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    return getLlmErrorResponse(error);
  }
}
