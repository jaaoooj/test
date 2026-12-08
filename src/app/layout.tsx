import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata={title:'山个聲｜客語拼音與歌曲靈感',description:'用客語拾起日常，寫下屬於自己的歌。'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-Hant"><body>{children}</body></html>}
