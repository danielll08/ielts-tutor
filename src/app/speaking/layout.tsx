import type { ReactNode } from 'react'
import StudyHeader from '@/components/speaking/StudyHeader'
import './speaking.css'

export default function SpeakingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="sp-shell" lang="vi">
      <StudyHeader active="speaking" />
      {children}
    </div>
  )
}
