import { Playfair_Display, DM_Sans, Bebas_Neue } from 'next/font/google'
import SmoothScroll from '@/components/ui/SmoothScroll'
import CustomCursor from '@/components/ui/CustomCursor'
import './globals.css'

/** Playfair Display — variable font, no weight needed */
const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
})

/** DM Sans — variable font */
const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
})

/** Bebas Neue — NOT a variable font, weight 400 only */
const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bebas',
})

export const metadata = {
  title: 'American Dream — The Future of Retail',
  description:
    'American Dream Mall, East Rutherford NJ — 3 million sq ft, 40M+ annual visitors, Nickelodeon Universe, DreamWorks Water Park, luxury retail, and world-class dining.',
  keywords: [
    'American Dream Mall',
    'retail leasing',
    'New Jersey mall',
    'Nickelodeon Universe',
    'DreamWorks Water Park',
    'luxury retail',
  ],
  openGraph: {
    title: 'American Dream — The Future of Retail',
    description: '3M Sq Ft. 40M+ Visitors. One Destination.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${bebasNeue.variable} antialiased`}
    >
      <body className="bg-dream-black text-white font-body min-h-screen">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}

