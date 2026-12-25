import type { SpeakingTopic } from '@/types/speaking'

export const SPEAKING_CRITERIA = [
  { name: 'Fluency and coherence', cue: 'Tôi triển khai ý theo trình tự và ít ngập ngừng giữa các cụm từ.' },
  { name: 'Lexical resource', cue: 'Tôi chọn từ đúng ngữ cảnh và diễn đạt lại được khi thiếu từ.' },
  { name: 'Grammatical range and accuracy', cue: 'Tôi dùng được nhiều cấu trúc và lỗi ngữ pháp ít khi làm đổi nghĩa.' },
  { name: 'Pronunciation', cue: 'Tôi nghe rõ âm cuối, trọng âm và những chỗ ngắt ý trong bản thu.' },
] as const

export const PARTS = [
  { number: 1, name: 'Phỏng vấn', limit: 30 },
  { number: 2, name: 'Thẻ chủ đề', limit: 120 },
  { number: 3, name: 'Thảo luận', limit: 60 },
] as const

export function buildQuestions(topic: SpeakingTopic) {
  return PARTS.flatMap((part, index) => {
    const prompts = [topic.part1, [topic.part2], topic.part3][index]
    return prompts.map((prompt, promptIndex) => ({
      prompt,
      part,
      position: promptIndex + 1,
      total: prompts.length,
    }))
  })
}

const WORD = new RegExp(String.raw`[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*`, 'gu')

export function getSpeechMetrics(transcript: string, seconds: number) {
  const words = transcript.match(WORD) ?? []
  if (!words.length) return null
  const fillers = words.filter(word => /^(?:um+|uh+|erm+|er+|hmm+)$/i.test(word))
  return {
    words: words.length,
    fillers: fillers.length,
    pace: seconds > 0 ? Math.round(words.length * 60 / seconds) : null,
  }
}

export function formatClock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
