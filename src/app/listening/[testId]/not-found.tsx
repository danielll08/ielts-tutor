import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TestUnavailable() {
  return (
    <main className="listen-wrap listen-library">
      <Link href="/listening" className="listen-back"><ArrowLeft size={17} aria-hidden="true" /> Listening tests</Link>
      <div className="listen-empty">
        <h1>Listening test unavailable</h1>
        <p>Choose another recording from the practice library.</p>
      </div>
    </main>
  );
}
