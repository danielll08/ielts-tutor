import type { Metadata } from 'next';
import './globals.css';
import './dark-theme.css';
import './library.css';
import './workspace.css';
import './figma.css';
import './exam-room.css';
import { themeInitScript } from '@/lib/theme';
import { PracticeLocaleProvider } from '@/components/PracticeLocaleProvider';

export const metadata: Metadata = {
  title: 'Luyện thi IELTS · IELTS Tutor',
  description: 'Luyện IELTS Đọc, Viết, Nghe và Nói; xem lại lỗi sai và mở rộng vốn từ.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:wght@400;450;500;550;600;650;700&family=DM+Serif+Display&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f7f9fc] text-stone-900 antialiased selection:bg-brand-100 selection:text-brand-900">
        <PracticeLocaleProvider>{children}</PracticeLocaleProvider>
      </body>
    </html>
  );
}
