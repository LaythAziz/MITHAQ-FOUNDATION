import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مؤسسة ميثاق | MITHAQ FOUNDATION",
  description: "الموقع الرسمي لمؤسسة ميثاق — المبادرات، الأخبار، وخدمات المنتسبين.",
  metadataBase: new URL("https://mithaq-foundation.example")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
