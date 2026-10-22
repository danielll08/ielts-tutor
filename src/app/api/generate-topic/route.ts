import { NextRequest, NextResponse } from 'next/server';
import { getAnthropicClient, TOPIC_GENERATOR_SYSTEM_PROMPT, TOPIC_GEN_MODELS } from '@/lib/claude';
import { IELTSTopic, TaskType } from '@/types/ielts';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { taskType = 'task2', category = 'Any', customApiKey } = body;

    const anthropic = getAnthropicClient(customApiKey);

    const userPrompt = `
Generate a new, authentic, Cambridge-style IELTS Writing topic.
TASK TYPE: ${taskType}
PREFERRED THEME / CATEGORY: ${category}

Ensure the question is thought-provoking, contemporary, and strictly formatted as requested in the JSON schema.
`;

    let response: any = null;
    let lastError: any = null;

    for (const modelName of TOPIC_GEN_MODELS) {
      try {
        const isAdaptive = modelName.includes('sonnet-5');
        const payload: any = {
          model: modelName,
          max_tokens: isAdaptive ? 4000 : 1500,
          system: TOPIC_GENERATOR_SYSTEM_PROMPT,
          messages: [
            {
              role: 'user',
              content: userPrompt,
            },
          ],
        };

        if (isAdaptive) {
          payload.thinking = { type: 'adaptive' };
          payload.output_config = { effort: 'medium' };
          payload.temperature = 1;
        } else {
          payload.temperature = 0.7;
        }

        response = await anthropic.messages.create(payload);
        if (response) break;
      } catch (err: any) {
        lastError = err;
        console.warn(`Topic gen model ${modelName} error:`, err?.message);
        if (err?.status === 404 || err?.status === 400) {
          continue;
        }
        throw err;
      }
    }

    if (!response) {
      throw lastError || new Error('Unable to connect to Claude model.');
    }

    const textContent = response.content.find((b: any) => b.type === 'text');
    if (!textContent || typeof textContent.text !== 'string') {
      throw new Error('Claude did not return text content.');
    }

    let textResponse = textContent.text.trim();
    if (textResponse.startsWith('```json')) {
      textResponse = textResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (textResponse.startsWith('```')) {
      textResponse = textResponse.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }

    let topic: IELTSTopic;
    try {
      topic = JSON.parse(textResponse);
    } catch {
      const firstBrace = textResponse.indexOf('{');
      const lastBrace = textResponse.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        topic = JSON.parse(textResponse.substring(firstBrace, lastBrace + 1));
      } else {
        throw new Error('Failed to parse examination question JSON from Claude.');
      }
    }

    topic.id = `gen-${Date.now()}`;
    return NextResponse.json(topic);
  } catch (error: any) {
    console.error('Error in /api/generate-topic:', error);
    const errorMessage = error?.message || 'Unable to generate test topic at this time.';
    return NextResponse.json(
      { error: errorMessage },
      { status: error?.status || 500 }
    );
  }
}
