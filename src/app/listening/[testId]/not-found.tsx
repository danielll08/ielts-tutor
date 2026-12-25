import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TestUnavailable() {
  return (
    <main className="listen-wrap listen-library">
      <Link href="/listening" className="listen-back"><ArrowLeft size={17} aria-hidden="true" /> Đề luyện nghe</Link>
      <div className="listen-empty">
        <h1>Không tìm thấy đề nghe</h1>
        <p>Hãy chọn một đề khác trong thư viện luyện tập.</p>
      </div>
    </main>
  );
}
