import { NextRequest, NextResponse } from 'next/server';
import { buildWritingSystemPrompt, getAnthropicClient, GRADING_MODELS } from '@/lib/claude';
import type { TaskType } from '@/types/ielts';
import { finalizeWritingGrade, type ClaudeWritingGrade } from '@/lib/writingGrade';
import { parseAndRepairJSON } from '@/lib/jsonParser';

export const maxDuration = 120; // Allow sufficient time for deep reasoning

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

    const task: TaskType = taskType ?? 'task2';
    if (task !== 'task1_academic' && task !== 'task1_general' && task !== 'task2') {
      return NextResponse.json({ error: 'Invalid IELTS Writing task type.' }, { status: 400 });
    }

    const anthropic = getAnthropicClient(customApiKey);
    const systemPrompt = buildWritingSystemPrompt(task);
    const userPromptContent = JSON.stringify({
      task_type: task,
      examination_prompt: topicPrompt,
      source_data: task === 'task1_academic' ? chartData ?? null : null,
      word_count: words.length,
      candidate_submission: essayText.trim(),
    });

    let response: any = null;
    let lastError: any = null;
    let usedModel: string = '';

    for (const modelName of GRADING_MODELS) {
      try {
        const isAdaptiveModel = modelName.includes('sonnet-5') || modelName.includes('opus-5');

        const payload: any = {
          model: modelName,
          max_tokens: isAdaptiveModel ? 32000 : 8192,
          system: systemPrompt,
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
          if (response.stop_reason === 'max_tokens') {
            console.warn(`[IELTS Examiner] Warning: Response for ${modelName} hit max_tokens limit.`);
          }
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

    const parsed = parseAndRepairJSON<ClaudeWritingGrade>(textContent.text);
    const gradingResult = finalizeWritingGrade(parsed, task, essayText.trim(), words.length);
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
