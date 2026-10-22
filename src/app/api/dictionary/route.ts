import { NextRequest, NextResponse } from 'next/server';
import { getAnthropicClient, DICTIONARY_SYSTEM_PROMPT, TOPIC_GEN_MODELS } from '@/lib/claude';
import { DictionaryLookupResult } from '@/types/dictionary';

// In-memory cache for fast repeat lookups
const dictionaryCache = new Map<string, DictionaryLookupResult>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { word, customApiKey } = body;

    if (!word || typeof word !== 'string') {
      return NextResponse.json(
        { error: 'A valid English word or phrase is required for lookup.' },
        { status: 400 }
      );
    }

    const cleanWord = word.trim().toLowerCase().replace(/[^a-zA-Z\s-]/g, '');
    if (!cleanWord || cleanWord.length < 2) {
      return NextResponse.json(
        { error: 'Please enter a valid word with at least 2 characters.' },
        { status: 400 }
      );
    }

    // Check cache first
    const cached = dictionaryCache.get(cleanWord);
    if (cached) {
      return NextResponse.json(cached);
    }

    const anthropic = getAnthropicClient(customApiKey);

    const userPrompt = `Look up the exact English definitions for "${cleanWord}" strictly according to Oxford Advanced Learner's Dictionary (OALD) and Cambridge Advanced Learner's Dictionary (CALD). 
Remember: 100% English only. Absolutely NO Vietnamese. Return valid JSON adhering to the specified schema.`;

    let response: any = null;
    let lastError: any = null;

    for (const modelName of TOPIC_GEN_MODELS) {
      try {
        const isAdaptive = modelName.includes('sonnet-5');
        const payload: any = {
          model: modelName,
          max_tokens: 3500,
          system: DICTIONARY_SYSTEM_PROMPT,
          messages: [{ role: 'user', content: userPrompt }],
        };

        if (isAdaptive) {
          payload.thinking = { type: 'adaptive' };
          payload.output_config = { effort: 'low' };
          payload.temperature = 1;
        } else {
          payload.temperature = 0.2;
        }

        response = await anthropic.messages.create(payload);
        if (response) break;
      } catch (err: any) {
        lastError = err;
        console.warn(`Dictionary model ${modelName} error:`, err?.message);
        if (err?.status === 404 || err?.status === 400) {
          continue;
        }
        throw err;
      }
    }

    if (!response) {
      throw lastError || new Error('Failed to retrieve definitions from AI dictionary service.');
    }

    const textContent = response.content.find((b: any) => b.type === 'text');
    if (!textContent || typeof textContent.text !== 'string') {
      throw new Error('Claude did not return text content for dictionary lookup.');
    }

    let textResponse = textContent.text.trim();
    if (textResponse.startsWith('```json')) {
      textResponse = textResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (textResponse.startsWith('```')) {
      textResponse = textResponse.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }

    let result: DictionaryLookupResult;
    try {
      result = JSON.parse(textResponse);
    } catch {
      const firstBrace = textResponse.indexOf('{');
      const lastBrace = textResponse.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        result = JSON.parse(textResponse.substring(firstBrace, lastBrace + 1));
      } else {
        throw new Error('Failed to parse dictionary JSON output.');
      }
    }

    // Ensure official URLs are populated
    const encoded = encodeURIComponent(cleanWord);
    if (!result.oxford?.official_url) {
      if (!result.oxford) result.oxford = { source_name: "Oxford Advanced Learner's Dictionary", official_url: '', definitions: [] };
      result.oxford.official_url = `https://www.oxfordlearnersdictionaries.com/definition/english/${encoded}`;
    }
    if (!result.cambridge?.official_url) {
      if (!result.cambridge) result.cambridge = { source_name: "Cambridge Advanced Learner's Dictionary", official_url: '', definitions: [] };
      result.cambridge.official_url = `https://dictionary.cambridge.org/dictionary/english/${encoded}`;
    }

    // Cache the result
    dictionaryCache.set(cleanWord, result);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error in /api/dictionary:', error);
    const errorMessage = error?.message || 'Unable to fetch dictionary definitions at this time.';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
