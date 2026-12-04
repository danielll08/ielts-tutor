import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, LockKeyhole } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Các gói luyện IELTS Speaking · IELTS Tutor',
  description: 'Xem quyền lợi luyện Speaking miễn phí và tính năng AI chấm điểm của gói Premium.',
}

const PRACTICE = [
  'Luyện đủ Part 1, Part 2 và Part 3 theo thời gian',
  'Nghe câu hỏi từ giám khảo giọng Anh',
  'Nghe lại bản thu, chỉnh bản chép lời và xem tốc độ nói',
  'Đọc bài mẫu Band 7–9 và tự đánh giá theo tiêu chí IELTS',
]

export default function PricingPage() {
  return (
    <main className="sp-frame sp-page sp-pricing">
      <h1 className="sp-title">Các gói luyện Speaking</h1>
      <p className="sp-intro">Luyện nói và tự đánh giá miễn phí. Phản hồi AI là tính năng của gói Premium.</p>

      <div className="sp-plans">
        <section className="sp-plan" aria-labelledby="sp-free">
          <div className="sp-plan-heading">
            <h2 id="sp-free">Miễn phí</h2>
            <p>Tự luyện, tự nghe lại và theo dõi câu trả lời.</p>
          </div>
          <ul className="sp-benefits">
            {PRACTICE.map(feature => (
              <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>
            ))}
          </ul>
          <Link className="sp-button sp-primary sp-plan-action" href="/speaking">
            Luyện Speaking <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <section className="sp-plan sp-plan-premium" aria-labelledby="sp-premium">
          <div className="sp-plan-heading">
            <div className="sp-section-heading">
              <h2 id="sp-premium">Premium</h2>
              <span className="sp-plan-status"><LockKeyhole size={14} aria-hidden="true" /> Chưa mở đăng ký</span>
            </div>
            <p>Gói trả phí với tính năng AI chấm điểm.</p>
          </div>
          <ul className="sp-benefits">
            <li><Check size={18} aria-hidden="true" />Toàn bộ quyền lợi của gói miễn phí</li>
            <li><Check size={18} aria-hidden="true" />Ước lượng band cho những tiêu chí đánh giá được qua bản chép lời</li>
            <li><Check size={18} aria-hidden="true" />Phản hồi về cách triển khai ý, dùng từ và ngữ pháp</li>
          </ul>
          <p className="sp-plan-action sp-plan-availability">Giá sẽ được công bố khi mở đăng ký.</p>
        </section>
      </div>
    </main>
  )
}
