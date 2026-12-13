import Link from "next/link";
import { Landmark, ExternalLink } from "lucide-react";

export default function SiteFooter() {
  return <footer className="site-footer" dir="rtl">
    <div className="footer-main">
      <div className="footer-identity"><span className="site-brand-mark"><Landmark size={23}/></span><div><b>مؤسسة الميثاق</b><small>تابعة لتيار الحكمة الوطني</small></div></div>
      <p>مساحة للتعريف بالمؤسسة وبرامجها، وإتاحة الوصول إلى الخدمات والمصادر الرسمية ذات الصلة.</p>
      <div className="footer-links"><Link href="/about">عن المؤسسة</Link><Link href="/programs">البرامج والأنشطة</Link><Link href="/hawiyati">هويتي</Link><Link href="/contact">التواصل</Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} مؤسسة الميثاق</span><a href="https://www.alhikmae.net/" target="_blank" rel="noreferrer">الموقع الرسمي لتيار الحكمة الوطني <ExternalLink size={13}/></a></div>
  </footer>;
}
