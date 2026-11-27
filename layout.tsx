import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Jood.ai | موظفك الآلي للرد على العملاء", description: "منصة ذكية لإدارة محادثات المتاجر ومنتجاتها" };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
