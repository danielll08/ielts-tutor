import type { Metadata } from 'next';
import './globals.css';
import './dark-theme.css';
import './library.css';
import './workspace.css';
import { themeInitScript } from '@/lib/theme';

export const metadata: Metadata = {
  title: 'IELTS Official Exam Simulator - Powered by Claude Sonnet 5.5',
  description: 'Authentic IELTS computer-delivered test simulation with band-descriptor grading and step-by-step reading explanations.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=DM+Serif+Display&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f7f9fc] text-stone-900 antialiased selection:bg-brand-100 selection:text-brand-900">
        {children}
      </body>
    </html>
  );
}
