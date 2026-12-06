import Link from 'next/link'
import { BookOpen } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function StudyHeader({ active }: { active: 'speaking' | 'pricing' }) {
  return (
    <header className="sp-header">
      <div className="sp-frame sp-header-inner">
        <Link href="/" className="sp-brand">
          <span className="sp-brand-mark"><BookOpen size={20} aria-hidden="true" /></span>
          <span>IELTS Tutor</span>
        </Link>
        <nav aria-label="Luyện thi IELTS">
          <Link href="/listening">Listening</Link>
          <Link href="/speaking" aria-current={active === 'speaking' ? 'page' : undefined}>Speaking</Link>
          <Link href="/pricing" aria-current={active === 'pricing' ? 'page' : undefined}>Các gói</Link>
          <ThemeToggle className="sp-header-theme" />
        </nav>
      </div>
    </header>
  )
}
