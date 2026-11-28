import type { Metadata } from 'next';
import localFont from "next/font/local";
import Providers from './providers';
import './globals.css';

const bricolage = localFont({ src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2", weight: "200 800", variable: "--font-bricolage" });
const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: 'Off Campus', template: '%s | Off Campus' },
  description: 'An anonymous forum for our college',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
