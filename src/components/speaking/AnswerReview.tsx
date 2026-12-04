import { useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import type { SpeakingPrompt } from '@/types/speaking'
import { getSpeechMetrics, SPEAKING_CRITERIA } from './practice'

export interface Answer {
  audioUrl?: string
  transcript: string
  seconds: number
  recorded: boolean
}

interface Props {
  answer: Answer
  prompt: SpeakingPrompt
  onEdit: (transcript: string) => void
  onRetry?: () => void
}

const BANDS = [7, 8, 9] as const

export default function AnswerReview({ answer, prompt, onEdit, onRetry }: Props) {
  const [band, setBand] = useState<(typeof BANDS)[number]>(7)
  const metrics = getSpeechMetrics(answer.transcript, answer.seconds)

  return (
    <div className="sp-review">
      <section className="sp-review-section" aria-labelledby="sp-recording-heading">
        <div className="sp-section-heading sp-review-title">
          <h2 id="sp-recording-heading">Câu trả lời của bạn</h2>
          {onRetry && (
            <button className="sp-text-link" type="button" onClick={onRetry}>
              <RotateCcw size={16} aria-hidden="true" /> Trả lời lại
            </button>
          )}
        </div>
        {answer.audioUrl && <audio src={answer.audioUrl} controls preload="metadata" aria-label="Nghe bản thu câu trả lời" />}
        {!answer.audioUrl && answer.recorded && <p className="sp-note">Trình duyệt chưa lưu được âm thanh cho câu này.</p>}
        <label className="sp-field-label" htmlFor="sp-transcript">Bản chép lời có thể chỉnh sửa</label>
        <textarea
          id="sp-transcript"
          lang="en"
          value={answer.transcript}
          rows={4}
          onChange={event => onEdit(event.target.value)}
          aria-describedby="sp-transcript-hint"
          placeholder="Nhập lời bạn đã nói, kể cả từ đệm như “um” hoặc “uh”."
        />
        <p className="sp-note" id="sp-transcript-hint">Số liệu cập nhật theo bản chép lời đang hiển thị. Tốc độ tính theo toàn bộ thời gian trả lời.</p>
        <dl className="sp-metrics">
          <div><dt>Số từ</dt><dd>{metrics?.words ?? '—'}</dd></div>
          <div><dt>Từ đệm</dt><dd>{metrics?.fillers ?? '—'}</dd></div>
          <div><dt>Từ/phút</dt><dd>{metrics?.pace ?? '—'}</dd></div>
        </dl>
      </section>

      <section className="sp-review-section" aria-labelledby="sp-sample-heading">
        <h2 id="sp-sample-heading">Bài mẫu tham khảo</h2>
        <div className="sp-band-switch" role="group" aria-label="Chọn band của bài mẫu">
          {BANDS.map(value => (
            <button key={value} type="button" aria-pressed={value === band} onClick={() => setBand(value)}>
              Band {value}
            </button>
          ))}
        </div>
        <p className="sp-sample" lang="en">{prompt.samples[band]}</p>
      </section>
    </div>
  )
}

export function Assessment({ marked, onToggle }: {
  marked: string[]
  onToggle: (name: string) => void
}) {
  return (
    <section className="sp-assessment" aria-labelledby="sp-assessment-heading">
      <h2 id="sp-assessment-heading">Tự đánh giá</h2>
      <p className="sp-note">Nghe lại câu trả lời rồi đánh dấu những điều bạn đã làm được.</p>
      <ul>
        {SPEAKING_CRITERIA.map(criterion => (
          <li key={criterion.name}>
            <label>
              <input type="checkbox" checked={marked.includes(criterion.name)} onChange={() => onToggle(criterion.name)} />
              <span className="sp-check-mark"><Check size={13} aria-hidden="true" /></span>
              <span>
                <strong lang="en">{criterion.name}</strong>
                <small>{criterion.cue}</small>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}
