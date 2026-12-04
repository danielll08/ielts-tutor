import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, AudioLines, ChevronRight } from 'lucide-react'
import { SPEAKING_TOPICS } from '@/data/speaking'
import { PARTS } from '@/components/speaking/practice'

export const metadata: Metadata = {
  title: 'Luyện IELTS Speaking · IELTS Tutor',
  description: 'Luyện đủ ba phần IELTS Speaking với giám khảo giọng Anh, nghe lại bản thu và tự đánh giá.',
}

export default function SpeakingPage() {
  return (
    <main className="sp-frame sp-page">
      <div className="sp-library-grid">
        <div>
          <h1 className="sp-title">Luyện IELTS Speaking</h1>
          <p className="sp-intro">Nghe câu hỏi với giọng Anh, trả lời theo thời gian và nghe lại chính mình. Mỗi bộ đề có đủ ba phần thi.</p>

          <section className="sp-topic-list" aria-labelledby="speaking-topics">
            <div className="sp-section-heading">
              <h2 id="speaking-topics">Chọn chủ đề</h2>
              <span>{SPEAKING_TOPICS.length} bộ đề</span>
            </div>
            {SPEAKING_TOPICS.length ? (
              <ul>
                {SPEAKING_TOPICS.map(topic => (
                  <li key={topic.id}>
                    <Link className="sp-topic" href={`/speaking/${encodeURIComponent(topic.id)}`}>
                      <span>
                        <strong lang="en">{topic.title}</strong>
                        <small>{topic.part1.length + 1 + topic.part3.length} câu hỏi · 3 phần</small>
                      </span>
                      <ArrowRight size={19} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p>Chưa có bộ đề để luyện.</p>}
          </section>
        </div>

        <aside className="sp-library-guide" aria-labelledby="speaking-guide">
          <AudioLines className="sp-guide-icon" size={28} strokeWidth={1.6} aria-hidden="true" />
          <h2 id="speaking-guide">Trong phòng luyện</h2>
          <ol>
            {PARTS.map(part => (
              <li key={part.number}>
                <span className="sp-part-badge">{part.number}</span>
                <div>
                  <strong>{part.name}</strong>
                  <p>{part.number === 2 ? '1 phút chuẩn bị · 2 phút nói' : `${part.limit} giây mỗi câu`}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="sp-guide-footer">
            <p>Nghe lại bản thu, đọc bài mẫu Band 7–9 và tự đánh giá theo bốn tiêu chí IELTS.</p>
            <Link className="sp-text-link" href="/pricing">So sánh các gói <ChevronRight size={16} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
