import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import StudyHeader from '@/components/speaking/StudyHeader'
import './speaking.css'

export const metadata: Metadata = {
  title: 'Luyện nói IELTS · IELTS Tutor',
  description: 'Luyện đủ ba phần thi nói IELTS với giám khảo giọng Anh, nghe lại bản thu và tự đánh giá.',
}

export default function SpeakingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="sp-shell">
      <StudyHeader active="speaking" />
      {children}
    </div>
  )
}
