import Link from "next/link";
import { Landmark, ChevronDown, ArrowUpLeft, Menu } from "lucide-react";

const groups = [
 {label:"المؤسسة",links:[{label:"من نحن",href:"/about"},{label:"البرامج والأنشطة",href:"/programs"},{label:"بوابة المنتسبين",href:"/portal"},{label:"دليل البوابة",href:"/portal-guide"}]},
 {label:"تيار الحكمة الوطني",links:[{label:"نبذة عن التيار",href:"/movement"},{label:"رئاسة التيار",href:"/leadership"},{label:"الخلفية التاريخية",href:"/history"},{label:"المواقف والرؤى المنشورة",href:"/principles"},{label:"الأقسام المنشورة",href:"/structure"}]}
];
const links=[{label:"هويتي",href:"/hawiyati"},{label:"الأخبار",href:"/news"},{label:"الأسئلة الشائعة",href:"/faq"},{label:"تواصل معنا",href:"/contact"}];
export default function SiteHeader(){return <header className="site-header" dir="rtl">
 <Link className="site-brand" href="/" aria-label="مؤسسة الميثاق - الرئيسية"><span className="site-brand-mark"><Landmark size={24}/></span><span><b>مؤسسة الميثاق</b><small>تابعة لتيار الحكمة الوطني</small></span></Link>
 <nav className="site-nav" aria-label="التنقل الرئيسي">{groups.map(group=><details className="nav-dropdown" key={group.label}><summary>{group.label}<ChevronDown size={14}/></summary><div className="nav-dropdown-panel">{group.links.map(link=><Link key={link.href} href={link.href}>{link.label}<ArrowUpLeft size={14}/></Link>)}</div></details>)}{links.map(link=><Link href={link.href} key={link.href}>{link.label}</Link>)}</nav>
 <Link className="site-header-cta" href="/portal">بوابة المنتسبين <ArrowUpLeft size={15}/></Link>
 <details className="mobile-nav"><summary aria-label="فتح القائمة"><Menu size={22}/></summary><div className="mobile-nav-panel"><b>المؤسسة</b>{groups[0].links.map(link=><Link href={link.href} key={link.href}>{link.label}</Link>)}<b>تيار الحكمة الوطني</b>{groups[1].links.map(link=><Link href={link.href} key={link.href}>{link.label}</Link>)}{links.map(link=><Link href={link.href} key={link.href}>{link.label}</Link>)}</div></details>
 </header>}
