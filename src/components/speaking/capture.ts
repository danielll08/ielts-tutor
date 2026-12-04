interface SpeechResult {
  0: { transcript: string }
}

interface BrowserRecognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: { results: ArrayLike<SpeechResult> }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}

type RecognitionWindow = Window & {
  SpeechRecognition?: new () => BrowserRecognition
  webkitSpeechRecognition?: new () => BrowserRecognition
}

export function recognitionConstructor() {
  const browser = window as RecognitionWindow
  return browser.SpeechRecognition ?? browser.webkitSpeechRecognition
}

function waitForResult<T>(result: Promise<T>, milliseconds: number, fallback: T) {
  let timer: ReturnType<typeof setTimeout>
  const timeout = new Promise<T>(resolve => {
    timer = setTimeout(() => resolve(fallback), milliseconds)
  })
  return Promise.race([result, timeout]).finally(() => clearTimeout(timer))
}

function openRecognition(onIssue: (message: string) => void) {
  const Constructor = recognitionConstructor()
  const manual = 'Không thể tự chép lời. Bạn có thể nhập bản chép lời sau khi trả lời.'
  if (!Constructor) {
    onIssue(manual)
    return null
  }

  let recognition: BrowserRecognition
  try {
    recognition = new Constructor()
  } catch {
    onIssue(manual)
    return null
  }
  let transcript = ''
  let ended = false
  const result = new Promise<void>(resolve => {
    recognition.lang = 'en-GB'
    recognition.continuous = true
    recognition.interimResults = true
    recognition.onresult = event => {
      transcript = Array.from(event.results).map(item => item[0].transcript.trim()).join(' ').trim()
    }
    recognition.onerror = event => {
      if (event.error !== 'aborted') onIssue(manual)
    }
    recognition.onend = () => {
      ended = true
      resolve()
    }
    try {
      recognition.start()
    } catch {
      onIssue(manual)
      ended = true
      resolve()
    }
  })

  const dispose = () => {
    recognition.onresult = null
    recognition.onerror = null
    if (!ended) {
      recognition.onend?.()
      try { recognition.abort() } catch { /* The browser already released the recognizer. */ }
    }
    recognition.onend = null
  }

  return {
    dispose,
    async finish() {
      if (!ended) {
        try { recognition.stop() } catch { /* The browser already stopped listening. */ }
        await waitForResult(result, 750, undefined)
      }
      dispose()
      return transcript
    },
  }
}

export function microphoneMessage(error: unknown) {
  if (error instanceof DOMException) {
    switch (error.name) {
      case 'NotAllowedError':
      case 'SecurityError':
        return 'Trình duyệt chưa cấp quyền mic. Bạn có thể đổi quyền rồi thử lại, hoặc luyện và nhập bản chép lời.'
      case 'NotFoundError':
      case 'NotReadableError':
        return 'Không mở được mic. Kiểm tra mic đang kết nối và thử lại, hoặc luyện và nhập bản chép lời.'
    }
  }
  return 'Trình duyệt không thể ghi âm. Bạn vẫn có thể luyện và nhập bản chép lời.'
}

export type Capture = Awaited<ReturnType<typeof startCapture>>

export async function startCapture(signal: AbortSignal, transcribe: boolean, onIssue: (message: string) => void) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const releaseTracks = () => stream.getTracks().forEach(track => track.stop())
  if (signal.aborted) {
    releaseTracks()
    throw new DOMException('Recording cancelled', 'AbortError')
  }

  let recorder: MediaRecorder
  try {
    recorder = new MediaRecorder(stream)
    recorder.start()
  } catch (error) {
    releaseTracks()
    throw error
  }

  const chunks: Blob[] = []
  const speech = transcribe ? openRecognition(onIssue) : null
  const stopRecorder = () => {
    try {
      if (recorder.state !== 'inactive') recorder.stop()
    } catch {
      // A recorder interrupted by the browser may stop between the state check and stop().
    } finally {
      releaseTracks()
    }
  }
  let cleanRecording = () => {}
  const recording = new Promise<Blob | null>(resolve => {
    recorder.ondataavailable = event => {
      if (event.data.size) chunks.push(event.data)
    }
    recorder.onstop = () => {
      releaseTracks()
      resolve(chunks.length ? new Blob(chunks, { type: recorder.mimeType || chunks[0].type }) : null)
    }
    recorder.onerror = () => {
      onIssue('Bản thu bị gián đoạn. Bạn có thể ghi lại hoặc nhập bản chép lời.')
      stopRecorder()
    }
    cleanRecording = () => {
      recorder.ondataavailable = null
      recorder.onstop = null
      recorder.onerror = null
      resolve(null)
    }
  })

  const dispose = () => {
    stopRecorder()
    speech?.dispose()
    cleanRecording()
    signal.removeEventListener('abort', dispose)
  }
  signal.addEventListener('abort', dispose, { once: true })

  return {
    async finish() {
      stopRecorder()
      const [audio, transcript] = await Promise.all([
        waitForResult(recording, 1250, null),
        speech?.finish() ?? '',
      ])
      dispose()
      return { audio, transcript }
    },
  }
}
