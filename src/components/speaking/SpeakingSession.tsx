'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Clock3, LockKeyhole, Mic, Pause, Play, RotateCcw, Square } from 'lucide-react'
import type { SpeakingTopic } from '@/types/speaking'
import { usePracticeLocale } from '@/components/PracticeLocaleProvider'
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

const copy = {
  vi: {
    back: 'Chủ đề luyện nói',
    progress: 'Tiến độ các phần thi',
    part1: 'Phỏng vấn',
    part2: 'Thẻ chủ đề',
    part3: 'Thảo luận',
    completeLabel: 'Kết quả phiên luyện',
    complete: 'Đã hoàn thành buổi luyện',
    completeHint: 'Chọn một câu để nghe lại hoặc tiếp tục tự đánh giá.',
    retrySet: 'Luyện lại bộ đề',
    partQuestion: (part: number, position: number, total: number) => `Phần ${part} · Câu ${position}/${total}`,
    preparing: 'Chuẩn bị',
    recording: 'Đang ghi âm',
    responding: 'Đang trả lời',
    responseTime: 'Thời gian trả lời',
    timeLeft: 'Thời gian còn lại',
    pauseQuestion: 'Tạm dừng câu hỏi',
    listenQuestion: 'Nghe câu hỏi',
    replay: 'Phát lại',
    audioError: 'Không phát được câu hỏi. Bạn có thể thử phát lại hoặc đọc câu hỏi ở trên.',
    prepNote: 'Bạn có 1 phút để chuẩn bị ý và 2 phút để trả lời.',
    startPrep: 'Bắt đầu chuẩn bị',
    noteIdeas: 'Ghi nhanh các ý bạn muốn nói. Bạn có thể kết thúc chuẩn bị sớm.',
    finishPrep: 'Kết thúc chuẩn bị',
    waitingMic: 'Đang chờ quyền truy cập mic từ trình duyệt.',
    cancel: 'Hủy yêu cầu',
    finishResponse: 'Kết thúc trả lời',
    preparingReview: 'Đang chuẩn bị phần xem lại…',
    prepDone: 'Đã kết thúc chuẩn bị. Bắt đầu khi bạn sẵn sàng nói.',
    record: 'Ghi âm trả lời',
    withoutRecording: 'Luyện không ghi âm',
    nextReview: 'Xem lại buổi luyện',
    nextQuestion: 'Câu tiếp theo',
    answeredQuestions: 'Các câu đã trả lời',
    recordingTranscript: 'Bản thu và chép lời',
    recordingInfo: 'Bản thu lưu tạm trên trang này. Bạn có thể nghe lại trong buổi luyện.',
    autoTranscript: 'Tự chép lời khi ghi âm',
    browserTranscript: 'Chrome có thể gửi giọng nói tới dịch vụ nhận dạng của trình duyệt. Bạn cũng có thể nhập bản chép lời sau khi trả lời.',
    noBrowserTranscript: 'Trình duyệt này chưa hỗ trợ tự chép lời. Bạn có thể nhập bản chép lời sau khi trả lời.',
    upgrade: 'AI chấm điểm · Gói cao cấp',
  },
  en: {
    back: 'Speaking topics',
    progress: 'Speaking part progress',
    part1: 'Introduction and interview',
    part2: 'Long turn',
    part3: 'Discussion',
    completeLabel: 'Practice session results',
    complete: 'Practice session complete',
    completeHint: 'Choose a question to listen back or continue your self-assessment.',
    retrySet: 'Practise this test again',
    partQuestion: (part: number, position: number, total: number) => `Part ${part} · Question ${position} of ${total}`,
    preparing: 'Preparation',
    recording: 'Recording',
    responding: 'Speaking',
    responseTime: 'Response time',
    timeLeft: 'Time remaining',
    pauseQuestion: 'Pause question',
    listenQuestion: 'Listen to question',
    replay: 'Replay',
    audioError: 'Could not play the question. Try replaying it or read the question above.',
    prepNote: 'You have 1 minute to prepare and 2 minutes to answer.',
    startPrep: 'Start preparation',
    noteIdeas: 'Make a few notes about what you want to say. You can finish preparing early.',
    finishPrep: 'Finish preparation',
    waitingMic: 'Waiting for microphone permission from your browser.',
    cancel: 'Cancel request',
    finishResponse: 'Finish speaking',
    preparingReview: 'Preparing your review…',
    prepDone: 'Preparation is over. Start when you are ready to speak.',
    record: 'Record answer',
    withoutRecording: 'Practise without recording',
    nextReview: 'Review session',
    nextQuestion: 'Next question',
    answeredQuestions: 'Answered questions',
    recordingTranscript: 'Recording and transcript',
    recordingInfo: 'Your recording is stored temporarily on this page. Listen to it again during this session.',
    autoTranscript: 'Transcribe while recording',
    browserTranscript: 'Chrome may send audio to the browser’s speech recognition service. You can also enter a transcript after answering.',
    noBrowserTranscript: 'This browser does not support automatic transcription. You can enter a transcript after answering.',
    upgrade: 'AI scoring · Premium plan',
  },
} as const;

const englishIssues: Record<string, string> = {
  'Không thể tự chép lời. Bạn có thể nhập bản chép lời sau khi trả lời.':
    'Automatic transcription is unavailable. You can enter a transcript after answering.',
  'Trình duyệt chưa cấp quyền mic. Bạn có thể đổi quyền rồi thử lại, hoặc luyện và nhập bản chép lời.':
    'Your browser has not granted microphone access. Update the permission and try again, or practise and enter a transcript.',
  'Không mở được mic. Kiểm tra mic đang kết nối và thử lại, hoặc luyện và nhập bản chép lời.':
    'Could not access the microphone. Check that it is connected and try again, or practise and enter a transcript.',
  'Trình duyệt không thể ghi âm. Bạn vẫn có thể luyện và nhập bản chép lời.':
    'Your browser could not record audio. You can still practise and enter a transcript.',
};

export default function SpeakingSession({ topic }: { topic: SpeakingTopic }) {
  const { locale } = usePracticeLocale()
  const text = copy[locale]
  const english = locale === 'en'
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
  const displayedIssue = english ? englishIssues[issue] ?? issue : issue
  const partName = (number: number) => number === 1 ? text.part1 : number === 2 ? text.part2 : text.part3

  useEffect(() => {
    document.title = `${topic.title} · ${english ? 'IELTS Speaking' : 'Luyện nói IELTS'}`
  }, [english, topic.title])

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

  const status = phase === 'prep' ? text.preparing
    : phase === 'response' ? (attempt.current?.capture ? text.recording : text.responding)
      : text.responseTime
  const clockValue = phase === 'prep' || phase === 'response' ? seconds : part.limit

  return (
    <main className="exam-room sp-frame sp-page sp-session" lang={locale}>
      <Link href="/speaking" className="sp-text-link sp-back"><ArrowLeft size={17} aria-hidden="true" /> {text.back}</Link>
      <h1 className="sp-title sp-session-title" lang="en">{topic.title}</h1>
      <ol className="sp-part-trail" aria-label={text.progress}>
        {PARTS.map(item => (
          <li key={item.number} aria-current={item.number === part.number ? 'step' : undefined}>
            <span className="sp-part-badge">
              {item.number < part.number && phase !== 'complete' ? <Check size={15} aria-hidden="true" /> : item.number}
            </span>
            <span>{partName(item.number)}</span>
          </li>
        ))}
      </ol>

      {phase === 'complete' && (
        <section aria-label={text.completeLabel} className="sp-complete">
          <div>
            <h2>{text.complete}</h2>
            <p>{text.completeHint}</p>
          </div>
          <button className="sp-button sp-secondary" type="button" onClick={resetSession}>
            <RotateCcw size={16} aria-hidden="true" /> {text.retrySet}
          </button>
        </section>
      )}

      <div className="sp-session-grid">
        <section className="sp-question" aria-labelledby="sp-question-heading">
          <div className="sp-question-meta">
            <span>{text.partQuestion(part.number, position, total)}</span>
            {!isReview && (
              <div className="sp-clock" data-active={phase === 'response' || phase === 'prep'}>
                <Clock3 size={17} aria-hidden="true" />
                <span aria-live="polite">{status}</span>
                <strong role="timer" aria-label={text.timeLeft}>{formatClock(clockValue)}</strong>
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
              {playing ? text.pauseQuestion : text.listenQuestion}
            </button>
            <button type="button" className="sp-button sp-quiet" disabled={!audioAvailable} onClick={() => void playExaminer(true)}>
              <RotateCcw size={16} aria-hidden="true" /> {text.replay}
            </button>
          </div>
          {audioIssue && <p className="sp-alert" role="status">{text.audioError}</p>}

          {!isReview && (
            <div className="sp-response">
              {issue && <p className="sp-alert" role="status">{displayedIssue}</p>}
              {phase === 'question' && part.number === 2 ? (
                <>
                  <p className="sp-note">{text.prepNote}</p>
                  <button type="button" className="sp-button sp-primary" onClick={prepare}><Clock3 size={17} aria-hidden="true" /> {text.startPrep}</button>
                </>
              ) : phase === 'prep' ? (
                <>
                  <p className="sp-note">{text.noteIdeas}</p>
                  <button type="button" className="sp-button sp-primary" onClick={finishPreparation}>{text.finishPrep} <ArrowRight size={17} aria-hidden="true" /></button>
                </>
              ) : phase === 'requesting' ? (
                <>
                  <p className="sp-note" role="status">{text.waitingMic}</p>
                  <button type="button" className="sp-button sp-secondary" onClick={cancelRequest}>{text.cancel}</button>
                </>
              ) : phase === 'response' ? (
                <button type="button" className="sp-button sp-primary" onClick={() => void finishResponse()}>
                  <Square size={15} aria-hidden="true" /> {text.finishResponse}
                </button>
              ) : phase === 'saving' ? (
                <p role="status">{text.preparingReview}</p>
              ) : (
                <>
                  {part.number === 2 && <p className="sp-note" role="status">{text.prepDone}</p>}
                  <div className="sp-actions">
                    <button type="button" className="sp-button sp-primary" onClick={() => void startResponse(true)}>
                      <Mic size={17} aria-hidden="true" /> {text.record}
                    </button>
                    <button type="button" className="sp-button sp-secondary" onClick={() => void startResponse(false)}>{text.withoutRecording}</button>
                  </div>
                </>
              )}
            </div>
          )}

          {isReview && answer && (
            <>
              {issue && <p className="sp-alert" role="status">{displayedIssue}</p>}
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
                  {index === questions.length - 1 ? text.nextReview : text.nextQuestion} <ArrowRight size={17} aria-hidden="true" />
                </button>
              )}
              {phase === 'complete' && (
                <nav className="sp-review-nav" aria-label={text.answeredQuestions}>
                  {questions.map((question, questionIndex) => (
                    <button key={question.prompt.id} type="button" aria-current={index === questionIndex ? 'true' : undefined} onClick={() => navigate(questionIndex)}>
                      {text.partQuestion(question.part.number, question.position, question.total)}
                    </button>
                  ))}
                </nav>
              )}
            </>
          ) : (
            <section className="sp-session-settings" aria-labelledby="sp-mic-heading">
              <h2 id="sp-mic-heading">{text.recordingTranscript}</h2>
              <p>{text.recordingInfo}</p>
              <label className="sp-setting-check">
                <input type="checkbox" checked={transcribe} disabled={!canTranscribe || !['question', 'ready', 'prep'].includes(phase)}
                  onChange={event => setTranscribe(event.target.checked)} aria-describedby="sp-transcribe-info" />
                {text.autoTranscript}
              </label>
              <p className="sp-note" id="sp-transcribe-info">
                {canTranscribe ? text.browserTranscript : text.noBrowserTranscript}
              </p>
            </section>
          )}

          <div className="sp-premium-link">
            <LockKeyhole size={17} aria-hidden="true" />
            <Link className="sp-text-link" href="/pricing">{text.upgrade}</Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
