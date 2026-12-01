import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { program } from '@/lib/content';
import './globals.css';
const dspace=localFont({src:'../public/fonts/dspace-sans.ttf',weight:'400 900',display:'swap',variable:'--font-dspace'});
const description = 'Dự án đồng hành cùng những ý tưởng sáng tạo và nghệ thuật, mở ra không gian để bất kỳ ai cũng có thể thử nghiệm, chia sẻ và kết nối với cộng đồng.';
export const metadata: Metadata = {
  title: `Dspace — ${program.name}`,
  description,
  openGraph: { title: `Dspace — ${program.name}`, description, type: 'website', locale: 'vi_VN' },
  twitter: { card: 'summary', title: `Dspace — ${program.name}`, description },
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi" className={dspace.variable}><body><a className="skip-link" href="#main">Đến nội dung chính</a>{children}</body></html>}
