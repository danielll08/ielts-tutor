import type { Metadata } from 'next';
import './listening.css';

export const metadata: Metadata = {
  title: 'Luyện nghe IELTS · IELTS Tutor',
  description: 'Luyện nghe IELTS với bốn phần ghi âm, câu hỏi có giới hạn thời gian và lời giải đáp án.',
};

export default function ListeningLayout({ children }: { children: React.ReactNode }) {
  return <div className="listen">{children}</div>;
}
