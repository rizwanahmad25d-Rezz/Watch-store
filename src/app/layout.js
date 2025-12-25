import { Inter } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';
import Providers from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Luxury Watch Store',
  description: 'Discover premium watches for every occasion',
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={inter.className}>
            <Providers>
          {children}
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}