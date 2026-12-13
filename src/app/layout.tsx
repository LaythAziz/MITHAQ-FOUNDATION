import type { Metadata } from "next";
import "./globals.css";
import "./portal/portal.css";

export const metadata: Metadata = {
 title: "مؤسسة الميثاق | التابعة لتيار الحكمة الوطني",
 description: "الموقع التعريفي لمؤسسة الميثاق التابعة لتيار الحكمة الوطني.",
 applicationName: "Mithaq Foundation",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
