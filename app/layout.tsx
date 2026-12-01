import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { program } from '@/lib/content';
import './globals.css';
const dspace=localFont({src:'../public/fonts/dspace-sans.ttf',weight:'400 900',display:'swap',variable:'--font-dspace'});
export const metadata:Metadata={title:`Dspace — ${program.name}`,description:'D13 by Dspace supports creative projects with event spaces and included equipment in Ho Chi Minh City.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={dspace.variable}><body><a className="skip-link" href="#main">Skip to main content</a>{children}</body></html>}
