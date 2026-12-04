import type { ReactNode } from 'react'
import StudyHeader from '@/components/speaking/StudyHeader'
import '../speaking/speaking.css'

export default function PricingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="sp-shell" lang="vi">
      <StudyHeader active="pricing" />
      {children}
    </div>
  )
}
