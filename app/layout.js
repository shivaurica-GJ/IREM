import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Irem Destan - Stitching Specialist | Custom Tailoring & Alterations',
  description: 'Professional stitching specialist offering custom tailoring, alterations, bridal wear, and fabric consultation services.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}