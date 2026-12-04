import type { Metadata } from 'next';
import './listening.css';

export const metadata: Metadata = {
  title: 'IELTS Listening Practice · IELTS Tutor',
  description: 'Practise IELTS Listening with four recorded sections, timed questions, and answer explanations.',
};

export default function ListeningLayout({ children }: { children: React.ReactNode }) {
  return <div className="listen">{children}</div>;
}
