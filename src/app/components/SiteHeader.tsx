import Link from "next/link";
import { Landmark, ChevronDown, ArrowUpLeft, Menu } from "lucide-react";

const groups = [
  { label: "المؤسسة", links: [{label:"من نحن",href:"/about"},{label:"الرؤية والرسالة",href:"/about#vision"}] },
  { label: "برامجنا", links: [{label:"المبادرات",href:"/programs"},{label:"الأنشطة والدورات",href:"/programs#activities"}] },
];

export default function SiteHeader() {
  return <header className="site-header" dir="rtl">
    <Link className="site-brand" href="/" aria-label="مؤسسة الميثاق - الرئيسية">
      <span className="site-brand-mark"><Landmark size={24}/></span>
      <span><b>مؤسسة الميثاق</b><small>تابعة لتيار الحكمة الوطني</small></span>
    </Link>
    <nav className="site-nav" aria-label="التنقل الرئيسي">
      {groups.map(group=><details className="nav-dropdown" key={group.label}>
        <summary>{group.label}<ChevronDown size={14}/></summary>
        <div className="nav-dropdown-panel">{group.links.map(link=><Link key={link.href} href={link.href}>{link.label}<ArrowUpLeft size={14}/></Link>)}</div>
      </details>)}
      <Link href="/hawiyati">تطبيق هويتي</Link>
      <Link href="/news">الأخبار</Link>
      <Link href="/contact">تواصل معنا</Link>
    </nav>
    <Link className="site-header-cta" href="/portal">بوابة المنتسبين <ArrowUpLeft size={15}/></Link>
    <details className="mobile-nav"><summary aria-label="فتح القائمة"><Menu size={22}/></summary><div className="mobile-nav-panel">
      <Link href="/about">من نحن</Link><Link href="/programs">برامجنا</Link><Link href="/hawiyati">تطبيق هويتي</Link><Link href="/news">الأخبار</Link><Link href="/contact">تواصل معنا</Link><Link href="/portal">بوابة المنتسبين</Link>
    </div></details>
  </header>;
}
