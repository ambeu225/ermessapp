import './globals.css';
import { ReactNode } from 'react';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'ERMESS',
  description: 'Plateforme de communication et services',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${inter.className} min-h-screen bg-gray-50 text-gray-900 antialiased`}>
        <div className="mx-auto max-w-7xl p-4">
          <header className="flex items-center justify-between py-6">
            <h1 className="text-2xl font-bold text-emerald-500">ERMESS</h1>
            <nav className="flex gap-4 text-sm">
              <a className="hover:text-emerald-500" href="/">Dashboard</a>
              <a className="hover:text-emerald-500" href="/accounts">Comptes</a>
              <a className="hover:text-emerald-500" href="/messages">Messages</a>
              <a className="hover:text-emerald-500" href="/mini-apps">Mini-Programmes</a>
              <a className="hover:text-emerald-500" href="/pay">ERMESS Pay</a>
              <a className="hover:text-emerald-500" href="/analytics">Analytics</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
