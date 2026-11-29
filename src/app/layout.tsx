import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Abdelrahman | Portfolio',
    template: '%s | Abdelrahman',
  },
  description:
    'Interactive portfolio and learning showcase crafted with modern dark UI design.',
  icons: {
    icon: [
      { url: '/meq.jpg', type: 'image/webp' },
      { url: '/meq.jpg', sizes: '32x32', type: 'image/webp' },
    ],
    shortcut: '/meq.jpg',
    apple: [{ url: '/meq.jpg', sizes: '180x180', type: 'image/webp' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' dir='ltr' className={`${inter.variable} scroll-smooth`}>
      <body className='font-sans antialiased bg-[#07090e] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden'>
        {children}
      </body>
    </html>
  );
}
