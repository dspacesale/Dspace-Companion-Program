import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { program } from '@/lib/content';
import './globals.css';
const dspace=localFont({src:'../public/fonts/dspace-sans.ttf',weight:'400 900',display:'swap',variable:'--font-dspace'});
export const metadata:Metadata={title:`Dspace — ${program.name}`,description:'Dspace đồng hành cùng các dự án sáng tạo bằng không gian sự kiện và thiết bị tiêu chuẩn tại TP.HCM.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi" className={dspace.variable}><body><a className="skip-link" href="#main">Đến nội dung chính</a>{children}</body></html>}
