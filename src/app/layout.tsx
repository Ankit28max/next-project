// Next.js Root Server Layout: loads Google Fonts, reads the current user session on the server, and wraps all pages in Navbar and Footer.
import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { getSessionUser } from '@/lib/auth/session';

export const metadata: Metadata = {
  title: 'JanSetu — Municipal Grievance Registry & Redressal Portal',
  description:
    'Municipal grievance registry where citizens report civic infrastructure issues with photos and map pins, and city officers verify, cluster duplicates, and resolve them.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Newsreader:wght@400;500&display=swap"
        />
      </head>
      <body className="flex flex-col min-h-screen font-sans antialiased bg-[#fafafa] text-ink selection:bg-gov-900 selection:text-white">
        <Navbar user={user} />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
