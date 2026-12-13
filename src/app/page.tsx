import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import { ArrowLeft, ArrowUpLeft, Landmark, ShieldCheck, Users, BookOpen, CalendarDays, Smartphone, Newspaper, ExternalLink } from "lucide-react";

export const metadata = { title: "مؤسسة الميثاق | التابعة لتيار الحكمة الوطني", description: "الموقع التعريفي لمؤسسة الميثاق: المؤسسة التابعة لتيار الحكمة الوطني، وبرامجها وخدماتها وروابطها الرسمية." };

const pillars=[
 {icon:Users,title:"العمل المؤسسي",body:"التعريف بالهيكل والبرامج والخدمات من خلال معلومات واضحة ومصادر معتمدة."},
 {icon:BookOpen,title:"المعرفة والتدريب",body:"مساحة لعرض البرامج والدورات والأنشطة بعد اعتماد تفاصيلها ونشرها."},
 {icon:CalendarDays,title:"الأنشطة والمبادرات",body:"متابعة الفعاليات والمبادرات وإتاحة تفاصيل المشاركة عند الإعلان عنها."}
];
const quickLinks=[
 {icon:Landmark,title:"عن مؤسسة الميثاق",body:"تعرف على المؤسسة وارتباطها المؤسسي.",href:"/about",label:"اكتشف المؤسسة"},
 {icon:Smartphone,title:"تطبيق هويتي",body:"دليل الخدمات الرقمية وروابط تحميل التطبيق.",href:"/hawiyati",label:"تعرف على هويتي"},
 {icon:Newspaper,title:"الأخبار والمصادر",body:"الوصول إلى قنوات النشر الرسمية ومتابعة المستجدات.",href:"/news",label:"تابع المصادر"}
];
export default function Home(){return <main className="mithaq-site" dir="rtl">
 <SiteHeader/>
 <section className="home-hero">
  <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
  <div className="hero-copy">
   <span className="eyebrow"><i/> مؤسسة الميثاق · العراق</span>
   <p className="affiliation">مؤسسة تابعة لتيار الحكمة الوطني</p>
   <h1>مساحة مؤسسية<br/><em>للعمل والإنجاز.</em></h1>
   <p className="hero-description">منصة تعريفية تجمع معلومات المؤسسة وبرامجها وأنشطتها وخدماتها الرقمية، وتسهّل الوصول إلى المصادر الرسمية ذات الصلة.</p>
   <div className="hero-actions"><Link className="gold-button" href="/about">تعرّف على المؤسسة <ArrowLeft size={17}/></Link><Link className="text-button" href="/programs">استكشف البرامج <ArrowUpLeft size={16}/></Link></div>
   <div className="hero-assurance"><ShieldCheck size={16}/> معلومات واضحة وروابط إلى مصادرها الأصلية</div>
  </div>
  <div className="hero-art" aria-label="شعار رمزي لمؤسسة الميثاق">
   <div className="hero-ring ring-a"/><div className="hero-ring ring-b"/>
   <div className="hero-seal"><span><Landmark size={58} strokeWidth={1.2}/></span><b>الميثاق</b><small>MITHAQ FOUNDATION</small></div>
   <div className="glass-note note-top"><Users size={17}/> العمل المؤسسي</div>
   <div className="glass-note note-bottom"><BookOpen size={17}/> المعرفة والمشاركة</div>
  </div>
 </section>
 <section className="stats-strip"><div><b>مؤسسة الميثاق</b><small>الهوية المؤسسية</small></div><div><b>تيار الحكمة الوطني</b><small>الجهة التابعة لها المؤسسة</small></div><div><b>هويتي</b><small>الخدمات الرقمية</small></div></section>
 <section className="content-section home-intro" id="about"><div className="section-intro"><span className="eyebrow">أهلاً بكم</span><h2>تعريف واضح،<br/><em>ومعلومة موثوقة.</em></h2></div><div className="intro-copy"><p>مؤسسة الميثاق تابعة لتيار الحكمة الوطني. صُمم هذا الموقع ليكون نافذة تعريفية للمؤسسة، تجمع معلوماتها وخدماتها وبرامجها في مكان واحد.</p><p>نعتمد في الأخبار والبيانات على الإحالة إلى المصدر الأصلي، ونتجنب نشر التفاصيل التنظيمية أو المواعيد أو الأسماء التي لم يتم توثيقها واعتمادها.</p><Link href="/about" className="inline-link">المزيد عن المؤسسة <ArrowLeft size={15}/></Link></div></section>
 <section className="pillars-section"><div className="section-heading"><span className="eyebrow">مجالات الاهتمام</span><h2>مسارات منظمة للعمل</h2><p>مساحات مخصصة للتعريف بالبرامج والأنشطة والخدمات عند توفر تفاصيلها المعتمدة.</p></div><div className="pillar-grid">{pillars.map(({icon:Icon,title,body},i)=><article className="pillar-card" key={title}><span className="pillar-index">0{i+1}</span><span className="pillar-icon"><Icon size={25}/></span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
 <section className="content-section quick-section"><div className="section-heading"><span className="eyebrow">استكشف الموقع</span><h2>كل ما تحتاجه، في مكان واحد</h2></div><div className="quick-grid">{quickLinks.map(({icon:Icon,title,body,href,label})=><Link className="quick-card" href={href} key={href}><span className="quick-icon"><Icon size={24}/></span><h3>{title}</h3><p>{body}</p><b>{label}<ArrowLeft size={15}/></b></Link>)}</div></section>
 <section className="hawiyati-banner"><div><span className="eyebrow">الخدمات الرقمية</span><h2>تطبيق هويتي</h2><p>تعرّف على الخدمات المذكورة في وصف التطبيق، من الأخبار والإعلانات إلى المقترحات والتصويت الداخلي ومتابعة النشاطات والدورات.</p><Link className="gold-button" href="/hawiyati">اكتشف التطبيق <ArrowLeft size={16}/></Link></div><div className="phone-emblem"><Smartphone size={68} strokeWidth={1.15}/><span>هويتي</span></div></section>
 <section className="official-sources"><div><span className="eyebrow">مصادر رسمية</span><h2>تابع المعلومات من مصدرها</h2><p>للاطلاع على الأخبار والبيانات المنشورة من تيار الحكمة الوطني.</p></div><a className="outline-button" href="https://www.alhikmae.net/" target="_blank" rel="noreferrer">الموقع الرسمي للتيار <ExternalLink size={15}/></a></section>
 <SiteFooter/>
 </main>}
