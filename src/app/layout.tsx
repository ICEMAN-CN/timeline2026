import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Timeline 2026 - 年度倒计时可视化',
  description: '追踪2026年的重要时间节点：中国法定节假日和各类职业资格考试。一目了然的时间进度感知，减少对重要日期的焦虑感。',
  keywords: ['2026', '倒计时', '时间线', '节假日', '考试', '公务员', '教师资格', 'CPA', '司法考试'],
  authors: [{ name: 'Timeline 2026' }],
  openGraph: {
    title: 'Timeline 2026 - 年度倒计时可视化',
    description: '追踪2026年的重要时间节点：中国法定节假日和各类职业资格考试',
    type: 'website',
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Timeline 2026 - 年度倒计时可视化',
    description: '追踪2026年的重要时间节点：中国法定节假日和各类职业资格考试',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <main className="flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
