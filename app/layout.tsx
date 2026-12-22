import './globals.css';
import type { Metadata } from 'next';
import { Inter, DM_Serif_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://stjameshouse.co.uk'),
  title: 'St James House PBSA | Birmingham Investment Opportunity',
  description:
    'A 132-bed Purpose Built Student Accommodation development in Birmingham, UK. Institutionally aligned PBSA within the UK\'s second-largest student market. Planning consent secured. Targeting BREEAM Excellent.',
  keywords: [
    'PBSA', 'Birmingham', 'student accommodation', 'investment', 'Aston University',
    'Birmingham City University', 'purpose built student accommodation', 'UK real estate',
  ],
  icons: {
    icon: '/Project_Logo.png',
    apple: '/Project_Logo.png',
  },
  openGraph: {
    title: 'St James House PBSA | Birmingham',
    description:
      'Prime Purpose Built Student Accommodation investment opportunity in Birmingham. 132 beds. Planning consent secured. 76,000+ students. 29,400 bed shortfall.',
    type: 'website',
    images: [{ url: '/Project_Logo.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'St James House PBSA | Birmingham',
    description: 'Prime PBSA investment in Birmingham\'s strongest student market.',
    images: ['/Project_Logo.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerifDisplay.variable}`}>
      <body
        style={{ backgroundColor: '#0B0B0B', color: '#FFFFFF' }}
        className="font-sans antialiased overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
