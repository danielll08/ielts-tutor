'use client'

import Link from 'next/link'
import { BookOpen } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { usePracticeLocale } from '@/components/PracticeLocaleProvider'
import PracticeLanguageToggle from '@/components/PracticeLanguageToggle'

export default function StudyHeader({ active }: { active: 'speaking' | 'pricing' }) {
  const { locale } = usePracticeLocale()
  const english = locale === 'en'

  return (
    <header className="sp-header">
      <div className="sp-frame sp-header-inner">
        <Link href="/" className="sp-brand">
          <span className="sp-brand-mark"><BookOpen size={20} aria-hidden="true" /></span>
          <span>IELTS Tutor</span>
        </Link>
        <nav aria-label={english ? 'IELTS practice' : 'Luyện thi IELTS'}>
          <Link href="/listening">{english ? 'Listening' : 'Luyện nghe'}</Link>
          <Link href="/speaking" aria-current={active === 'speaking' ? 'page' : undefined}>{english ? 'Speaking' : 'Luyện nói'}</Link>
          <Link href="/pricing" aria-current={active === 'pricing' ? 'page' : undefined}>{english ? 'Plans' : 'Các gói'}</Link>
          <PracticeLanguageToggle />
          <ThemeToggle className="sp-header-theme" />
        </nav>
      </div>
    </header>
  )
}
