import { NextRequest, NextResponse } from 'next/server';
import { getAnthropicClient, IELTS_EXAMINER_SYSTEM_PROMPT, GRADING_MODELS } from '@/lib/claude';
import { IELTSGradingResult } from '@/types/ielts';

export const maxDuration = 60; // Allow sufficient time for deep reasoning

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topicPrompt, taskType, essayText, customApiKey, chartData } = body;

    if (!topicPrompt || typeof topicPrompt !== 'string') {
      return NextResponse.json(
        { error: 'Missing examination prompt (topicPrompt).' },
        { status: 400 }
      );
    }

    if (!essayText || typeof essayText !== 'string') {
      return NextResponse.json(
        { error: 'Please enter your candidate essay.' },
        { status: 400 }
      );
    }

    const words = essayText.trim().split(/\s+/).filter(Boolean);
    if (words.length < 30) {
      return NextResponse.json(
        {
          error: `Essay is too short (${words.length} words). Please write at least 30 words for assessment.`
        },
        { status: 400 }
      );
    }

    const anthropic = getAnthropicClient(customApiKey);

    let userPromptContent = `
TASK TYPE: ${taskType || 'task2'}

EXAMINATION PROMPT:
"${topicPrompt}"
`;

    if (chartData) {
      userPromptContent += `
CHART / DATA DESCRIPTION (For Task 1 Academic):
"${chartData}"
`;
    }

    userPromptContent += `
CANDIDATE SUBMISSION (Word count: ${words.length}):
"""
${essayText.trim()}
"""

Please evaluate this submission strictly based on official IELTS standards and provide the JSON assessment.
`;

    let response: any = null;
    let lastError: any = null;
    let usedModel: string = '';

    for (const modelName of GRADING_MODELS) {
      try {
        const isAdaptiveModel = modelName.includes('sonnet-5') || modelName.includes('opus-5');

        const payload: any = {
          model: modelName,
          max_tokens: isAdaptiveModel ? 16000 : 4000,
          system: IELTS_EXAMINER_SYSTEM_PROMPT,
          messages: [
            {
              role: 'user',
              content: userPromptContent,
            },
          ],
        };

        if (isAdaptiveModel) {
          payload.thinking = { type: 'adaptive' };
          payload.output_config = { effort: 'xhigh' };
          payload.temperature = 1; // Required for adaptive thinking
        } else {
          payload.temperature = 0.2;
        }

        response = await anthropic.messages.create(payload);
        if (response) {
          usedModel = modelName;
          break;
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`Model ${modelName} error, trying fallback:`, err?.message);
        if (err?.status === 404 || err?.status === 400) {
          continue; // Try next model in list
        }
        throw err;
      }
    }

    if (!response) {
      throw lastError || new Error('Unable to connect to Claude model.');
    }

    const textContent = response.content.find((b: any) => b.type === 'text');
    if (!textContent || typeof textContent.text !== 'string') {
      throw new Error('Claude did not return the expected text output format.');
    }

    const thinkingContent = response.content.find((b: any) => b.type === 'thinking');
    const examinerThinking = thinkingContent?.thinking || '';

    let textResponse = textContent.text.trim();

    // Remove markdown codeblock syntax if present
    if (textResponse.startsWith('```json')) {
      textResponse = textResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (textResponse.startsWith('```')) {
      textResponse = textResponse.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }

    let gradingResult: IELTSGradingResult;
    try {
      gradingResult = JSON.parse(textResponse);
    } catch {
      // Fallback: search for first { and last }
      const firstBrace = textResponse.indexOf('{');
      const lastBrace = textResponse.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        gradingResult = JSON.parse(textResponse.substring(firstBrace, lastBrace + 1));
      } else {
        throw new Error('Failed to parse JSON assessment from Claude API. Response snippet:\n' + textResponse.substring(0, 300));
      }
    }

    // Ensure word count is recorded accurately
    gradingResult.word_count = words.length;
    gradingResult.model_used = usedModel || 'claude-sonnet-5-5';
    if (examinerThinking) {
      gradingResult.examiner_thinking = examinerThinking;
    }

    return NextResponse.json(gradingResult);
  } catch (error: any) {
    console.error('Error in /api/grade:', error);
    const errorMessage = error?.message || 'An error occurred during essay grading.';
    return NextResponse.json(
      { error: errorMessage },
      { status: error?.status || 500 }
    );
  }
}
