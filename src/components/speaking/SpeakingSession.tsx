'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Clock3, LockKeyhole, Mic, Pause, Play, RotateCcw, Square } from 'lucide-react'
import type { SpeakingTopic } from '@/types/speaking'
import AnswerReview, { Assessment, type Answer } from './AnswerReview'
import { microphoneMessage, recognitionConstructor, startCapture, type Capture } from './capture'
import { buildQuestions, formatClock, PARTS } from './practice'

type Phase = 'question' | 'prep' | 'ready' | 'requesting' | 'response' | 'saving' | 'review' | 'complete'
type SavedAnswer = Answer & { marked: string[] }

interface Attempt {
  controller: AbortController
  capture?: Capture
  startedAt?: number
}

const PREP_TIME = 60

export default function SpeakingSession({ topic }: { topic: SpeakingTopic }) {
  const questions = buildQuestions(topic)
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>('question')
  const [seconds, setSeconds] = useState(0)
  const [answers, setAnswers] = useState<Record<number, SavedAnswer>>({})
  const [issue, setIssue] = useState('')
  const [audioIssue, setAudioIssue] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [transcribe, setTranscribe] = useState(false)
  const [canTranscribe, setCanTranscribe] = useState(false)

  const examiner = useRef<HTMLAudioElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const attempt = useRef<Attempt | null>(null)
  const clock = useRef<ReturnType<typeof setInterval> | null>(null)
  const urls = useRef(new Map<number, string>())
  const { prompt, part, position, total } = questions[index]
  const answer = answers[index]
  const isReview = phase === 'review' || phase === 'complete'
  const audioAvailable = !['requesting', 'response', 'saving'].includes(phase)

  function stopClock() {
    if (clock.current !== null) clearInterval(clock.current)
    clock.current = null
  }

  function abortAttempt() {
    attempt.current?.controller.abort()
    attempt.current = null
    stopClock()
  }

  useEffect(() => {
    setCanTranscribe(Boolean(recognitionConstructor()))
    const recordings = urls.current
    return () => {
      abortAttempt()
      recordings.forEach(url => URL.revokeObjectURL(url))
      recordings.clear()
    }
  }, [])

  useEffect(() => {
    const questionAudio = examiner.current
    return () => questionAudio?.pause()
  }, [prompt.id])

  useEffect(() => {
    if (index > 0 || phase !== 'question') heading.current?.focus()
  }, [index, phase])

  function stopExaminer() {
    examiner.current?.pause()
  }

  async function playExaminer(restart = false) {
    const audio = examiner.current
    if (!audio || !audioAvailable) return
    if (!restart && !audio.paused) {
      audio.pause()
      return
    }
    setAudioIssue(false)
    try {
      if (audioIssue) audio.load()
      if (restart) audio.currentTime = 0
      await audio.play()
    } catch (error) {
      if (examiner.current === audio && !(error instanceof DOMException && error.name === 'AbortError')) {
        setAudioIssue(true)
      }
    }
  }

  function runClock(limit: number, onExpire: () => void) {
    stopClock()
    setSeconds(limit)
    const deadline = performance.now() + limit * 1000
    clock.current = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000))
      setSeconds(remaining)
      if (!remaining) {
        stopClock()
        onExpire()
      }
    }, 125)
  }

  function finishPreparation() {
    stopClock()
    setPhase('ready')
  }

  function prepare() {
    stopExaminer()
    setPhase('prep')
    runClock(PREP_TIME, finishPreparation)
  }

  async function finishResponse() {
    const current = attempt.current
    if (!current || current.startedAt === undefined) return
    const elapsed = (performance.now() - current.startedAt) / 1000
    current.startedAt = undefined
    stopClock()
    setPhase('saving')

    const result = await current.capture?.finish()
    if (attempt.current !== current) return
    attempt.current = null

    const previousUrl = urls.current.get(index)
    if (previousUrl) URL.revokeObjectURL(previousUrl)
    const audioUrl = result?.audio ? URL.createObjectURL(result.audio) : undefined
    if (audioUrl) urls.current.set(index, audioUrl)
    else urls.current.delete(index)

    const saved: SavedAnswer = {
      audioUrl,
      transcript: result?.transcript ?? '',
      seconds: elapsed,
      recorded: Boolean(current.capture),
      marked: [],
    }
    setAnswers(previous => ({ ...previous, [index]: saved }))
    setPhase('review')
  }

  async function startResponse(record: boolean) {
    if (attempt.current) return
    stopExaminer()
    stopClock()
    setIssue('')
    const current: Attempt = { controller: new AbortController() }
    attempt.current = current

    if (record) {
      setPhase('requesting')
      try {
        if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
          throw new Error('MediaRecorder unavailable')
        }
        current.capture = await startCapture(current.controller.signal, transcribe, message => {
          if (attempt.current === current) setIssue(message)
        })
      } catch (error) {
        if (attempt.current !== current) return
        abortAttempt()
        setIssue(microphoneMessage(error))
        setPhase('ready')
        return
      }
    }

    if (attempt.current !== current) return
    current.startedAt = performance.now()
    setPhase('response')
    runClock(part.limit, finishResponse)
  }

  function cancelRequest() {
    abortAttempt()
    setPhase('ready')
  }

  function clearQuestion() {
    abortAttempt()
    stopExaminer()
    setPlaying(false)
    setAudioIssue(false)
    setIssue('')
  }

  function navigate(next: number) {
    clearQuestion()
    setIndex(next)
    setPhase(phase === 'complete' ? 'complete' : 'question')
  }

  function retry() {
    clearQuestion()
    const url = urls.current.get(index)
    if (url) URL.revokeObjectURL(url)
    urls.current.delete(index)
    setAnswers(previous => {
      const next = { ...previous }
      delete next[index]
      return next
    })
    setPhase(part.number === 2 ? 'question' : 'ready')
    if (part.number === 2) heading.current?.focus()
  }

  function resetSession() {
    clearQuestion()
    urls.current.forEach(url => URL.revokeObjectURL(url))
    urls.current.clear()
    setAnswers({})
    setIndex(0)
    setPhase('question')
    heading.current?.focus()
  }

  function advance() {
    if (index < questions.length - 1) {
      navigate(index + 1)
    } else {
      stopExaminer()
      setPhase('complete')
    }
  }

  function updateAnswer(next: SavedAnswer) {
    setAnswers(previous => ({ ...previous, [index]: next }))
  }

  const status = phase === 'prep' ? 'Chuẩn bị'
    : phase === 'response' ? (attempt.current?.capture ? 'Đang ghi âm' : 'Đang trả lời')
      : 'Thời gian trả lời'
  const clockValue = phase === 'prep' || phase === 'response' ? seconds : part.limit

  return (
    <main className="sp-frame sp-page sp-session">
      <Link href="/speaking" className="sp-text-link sp-back"><ArrowLeft size={17} aria-hidden="true" /> Chủ đề Speaking</Link>
      <h1 className="sp-title sp-session-title" lang="en">{topic.title}</h1>
      <ol className="sp-part-trail" aria-label="Tiến độ các phần">
        {PARTS.map(item => (
          <li key={item.number} aria-current={item.number === part.number ? 'step' : undefined}>
            <span className="sp-part-badge">
              {item.number < part.number && phase !== 'complete' ? <Check size={15} aria-hidden="true" /> : item.number}
            </span>
            <span>{item.name}</span>
          </li>
        ))}
      </ol>

      {phase === 'complete' && (
        <section aria-label="Kết quả phiên luyện" className="sp-complete">
          <div>
            <h2>Đã hoàn thành buổi luyện</h2>
            <p>Chọn một câu để nghe lại hoặc tiếp tục tự đánh giá.</p>
          </div>
          <button className="sp-button sp-secondary" type="button" onClick={resetSession}>
            <RotateCcw size={16} aria-hidden="true" /> Luyện lại bộ đề
          </button>
        </section>
      )}

      <div className="sp-session-grid">
        <section className="sp-question" aria-labelledby="sp-question-heading">
          <div className="sp-question-meta">
            <span>Part {part.number} · Câu {position}/{total}</span>
            {!isReview && (
              <div className="sp-clock" data-active={phase === 'response' || phase === 'prep'}>
                <Clock3 size={17} aria-hidden="true" />
                <span aria-live="polite">{status}</span>
                <strong role="timer" aria-label="Thời gian còn lại">{formatClock(clockValue)}</strong>
              </div>
            )}
          </div>
          <h2 id="sp-question-heading" ref={heading} tabIndex={-1} lang="en">{prompt.question}</h2>
          {prompt.cues?.length ? <ul className="sp-cues" lang="en">{prompt.cues.map(cue => <li key={cue}>{cue}</li>)}</ul> : null}
          <audio
            key={prompt.id}
            ref={examiner}
            src={prompt.audio}
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => setAudioIssue(true)}
          />
          <div className="sp-actions sp-audio-actions">
            <button type="button" className="sp-button sp-secondary" disabled={!audioAvailable} onClick={() => void playExaminer()}>
              {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
              {playing ? 'Tạm dừng câu hỏi' : 'Nghe câu hỏi'}
            </button>
            <button type="button" className="sp-button sp-quiet" disabled={!audioAvailable} onClick={() => void playExaminer(true)}>
              <RotateCcw size={16} aria-hidden="true" /> Phát lại
            </button>
          </div>
          {audioIssue && <p className="sp-alert" role="status">Không phát được câu hỏi. Bạn có thể thử phát lại hoặc đọc câu hỏi ở trên.</p>}

          {!isReview && (
            <div className="sp-response">
              {issue && <p className="sp-alert" role="status">{issue}</p>}
              {phase === 'question' && part.number === 2 ? (
                <>
                  <p className="sp-note">Bạn có 1 phút để chuẩn bị ý và 2 phút để trả lời.</p>
                  <button type="button" className="sp-button sp-primary" onClick={prepare}><Clock3 size={17} aria-hidden="true" /> Bắt đầu chuẩn bị</button>
                </>
              ) : phase === 'prep' ? (
                <>
                  <p className="sp-note">Ghi nhanh các ý bạn muốn nói. Bạn có thể kết thúc chuẩn bị sớm.</p>
                  <button type="button" className="sp-button sp-primary" onClick={finishPreparation}>Kết thúc chuẩn bị <ArrowRight size={17} aria-hidden="true" /></button>
                </>
              ) : phase === 'requesting' ? (
                <>
                  <p className="sp-note" role="status">Đang chờ quyền truy cập mic từ trình duyệt.</p>
                  <button type="button" className="sp-button sp-secondary" onClick={cancelRequest}>Hủy yêu cầu</button>
                </>
              ) : phase === 'response' ? (
                <button type="button" className="sp-button sp-primary" onClick={() => void finishResponse()}>
                  <Square size={15} aria-hidden="true" /> Kết thúc trả lời
                </button>
              ) : phase === 'saving' ? (
                <p role="status">Đang chuẩn bị phần xem lại…</p>
              ) : (
                <>
                  {part.number === 2 && <p className="sp-note" role="status">Đã kết thúc chuẩn bị. Bắt đầu khi bạn sẵn sàng nói.</p>}
                  <div className="sp-actions">
                    <button type="button" className="sp-button sp-primary" onClick={() => void startResponse(true)}>
                      <Mic size={17} aria-hidden="true" /> Ghi âm trả lời
                    </button>
                    <button type="button" className="sp-button sp-secondary" onClick={() => void startResponse(false)}>Luyện không ghi âm</button>
                  </div>
                </>
              )}
            </div>
          )}

          {isReview && answer && (
            <>
              {issue && <p className="sp-alert" role="status">{issue}</p>}
              <AnswerReview key={index} answer={answer} prompt={prompt}
                onEdit={transcript => updateAnswer({ ...answer, transcript })}
                onRetry={phase === 'review' ? retry : undefined} />
            </>
          )}
        </section>

        <aside className="sp-session-aside">
          {isReview && answer ? (
            <>
              <Assessment marked={answer.marked} onToggle={name => {
                const marked = answer.marked.includes(name) ? answer.marked.filter(item => item !== name) : [...answer.marked, name]
                updateAnswer({ ...answer, marked })
              }} />
              {phase === 'review' && (
                <button type="button" className="sp-button sp-primary sp-next" onClick={advance}>
                  {index === questions.length - 1 ? 'Xem lại buổi luyện' : 'Câu tiếp theo'} <ArrowRight size={17} aria-hidden="true" />
                </button>
              )}
              {phase === 'complete' && (
                <nav className="sp-review-nav" aria-label="Các câu đã trả lời">
                  {questions.map((question, questionIndex) => (
                    <button key={question.prompt.id} type="button" aria-current={index === questionIndex ? 'true' : undefined} onClick={() => navigate(questionIndex)}>
                      Part {question.part.number} · Câu {question.position}
                    </button>
                  ))}
                </nav>
              )}
            </>
          ) : (
            <section className="sp-session-settings" aria-labelledby="sp-mic-heading">
              <h2 id="sp-mic-heading">Bản thu và chép lời</h2>
              <p>Bản thu lưu tạm trên trang này. Bạn có thể nghe lại trong buổi luyện.</p>
              <label className="sp-setting-check">
                <input type="checkbox" checked={transcribe} disabled={!canTranscribe || !['question', 'ready', 'prep'].includes(phase)}
                  onChange={event => setTranscribe(event.target.checked)} aria-describedby="sp-transcribe-info" />
                Tự chép lời khi ghi âm
              </label>
              <p className="sp-note" id="sp-transcribe-info">
                {canTranscribe
                  ? 'Chrome có thể gửi giọng nói tới dịch vụ nhận dạng của trình duyệt. Bạn cũng có thể nhập bản chép lời sau khi trả lời.'
                  : 'Trình duyệt này chưa hỗ trợ tự chép lời. Bạn có thể nhập bản chép lời sau khi trả lời.'}
              </p>
            </section>
          )}

          <div className="sp-premium-link">
            <LockKeyhole size={17} aria-hidden="true" />
            <Link className="sp-text-link" href="/pricing">AI chấm điểm · Premium</Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
