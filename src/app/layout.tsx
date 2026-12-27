import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Christ Apostolic Church — Lighthouse Assembly | ...raising a generation of praise',
  description:
    'Official website of Christ Apostolic Church Lighthouse Assembly, Ikeja, Lagos. Senior Pastor: Pastor Abraham Ekebafe. Worship with us Sundays at 8:00 AM and Wednesdays at 6:00 PM.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#faf9f6] text-stone-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
