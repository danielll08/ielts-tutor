'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { ArrowRight, AudioLines, ChevronRight } from 'lucide-react'
import { SPEAKING_TOPICS } from '@/data/speaking'
import { PARTS } from '@/components/speaking/practice'
import { usePracticeLocale } from '@/components/PracticeLocaleProvider'

const copy = {
  vi: {
    title: 'Luyện nói IELTS',
    description: 'Nghe câu hỏi với giọng Anh, trả lời theo thời gian và nghe lại chính mình. Mỗi bộ đề có đủ ba phần thi.',
    choose: 'Chọn chủ đề',
    sets: (count: number) => `${count} bộ đề`,
    questions: 'câu hỏi',
    parts: 'phần',
    empty: 'Chưa có bộ đề để luyện.',
    room: 'Trong phòng luyện',
    part1: 'Phỏng vấn',
    part2: 'Thẻ chủ đề',
    part3: 'Thảo luận',
    prepareSpeak: '1 phút chuẩn bị · 2 phút nói',
    secondsEach: (seconds: number) => `${seconds} giây mỗi câu`,
    guide: 'Nghe lại bản thu, đọc bài mẫu Band 7–9 và tự đánh giá theo bốn tiêu chí IELTS.',
    plans: 'So sánh các gói',
  },
  en: {
    title: 'IELTS Speaking practice',
    description: 'Listen to questions in a British accent, answer within the time limit, and listen back. Each test covers all three parts.',
    choose: 'Choose a topic',
    sets: (count: number) => `${count} ${count === 1 ? 'test' : 'tests'}`,
    questions: 'questions',
    parts: 'parts',
    empty: 'There are no speaking tests yet.',
    room: 'Inside the practice room',
    part1: 'Introduction and interview',
    part2: 'Long turn',
    part3: 'Discussion',
    prepareSpeak: '1 minute to prepare · 2 minutes to speak',
    secondsEach: (seconds: number) => `${seconds} seconds per question`,
    guide: 'Listen back to your recording, read Band 7–9 sample answers, and assess yourself against the four IELTS criteria.',
    plans: 'Compare plans',
  },
} as const;

export default function SpeakingPage() {
  const { locale } = usePracticeLocale()
  const text = copy[locale]
  const partNames = [text.part1, text.part2, text.part3]

  useEffect(() => {
    document.title = `${text.title} · IELTS Tutor`
  }, [text.title])

  return (
    <main className="sp-frame sp-page">
      <div className="sp-library-grid">
        <div>
          <h1 className="sp-title">{text.title}</h1>
          <p className="sp-intro">{text.description}</p>

          <section className="sp-topic-list" aria-labelledby="speaking-topics">
            <div className="sp-section-heading">
              <h2 id="speaking-topics">{text.choose}</h2>
              <span>{text.sets(SPEAKING_TOPICS.length)}</span>
            </div>
            {SPEAKING_TOPICS.length ? (
              <ul>
                {SPEAKING_TOPICS.map(topic => (
                  <li key={topic.id}>
                    <Link className="sp-topic" href={`/speaking/${encodeURIComponent(topic.id)}`}>
                      <span>
                        <strong lang="en">{topic.title}</strong>
                        <small>{topic.part1.length + 1 + topic.part3.length} {text.questions} · 3 {text.parts}</small>
                      </span>
                      <ArrowRight size={19} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p>{text.empty}</p>}
          </section>
        </div>

        <aside className="sp-library-guide" aria-labelledby="speaking-guide">
          <AudioLines className="sp-guide-icon" size={28} strokeWidth={1.6} aria-hidden="true" />
          <h2 id="speaking-guide">{text.room}</h2>
          <ol>
            {PARTS.map((part, index) => (
              <li key={part.number}>
                <span className="sp-part-badge">{part.number}</span>
                <div>
                  <strong>{partNames[index]}</strong>
                  <p>{part.number === 2 ? text.prepareSpeak : text.secondsEach(part.limit)}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="sp-guide-footer">
            <p>{text.guide}</p>
            <Link className="sp-text-link" href="/pricing">{text.plans} <ChevronRight size={16} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
