import { Changa } from 'next/font/google';

import './globals.css';
import Navbar from '@/components/Navbar/Navbar';
import Footer from "@/components/Footer/Footer";
const changa = Changa({
  subsets: ['latin'],
  weight: ['400', '600', '700'], // Choose the weights you need
  display: 'swap',
  variable: '--font-changa', // optional for Tailwind integration
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`changa.variable antialiased`}>
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
