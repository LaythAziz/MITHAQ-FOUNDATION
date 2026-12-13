import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import { ArrowLeft, ArrowUpLeft, Landmark, ShieldCheck, Users, BookOpen, CalendarDays, Smartphone, Newspaper, ExternalLink, History, Scale, Network, HelpCircle } from "lucide-react";

export const metadata={title:"مؤسسة الميثاق | التابعة لتيار الحكمة الوطني",description:"الموقع التعريفي لمؤسسة الميثاق التابعة لتيار الحكمة الوطني، وبرامجها وخدماتها ومصادرها الرسمية."};
const pillars=[
{icon:Users,title:"العمل المؤسسي",body:"التعريف بالمؤسسة وخدماتها وإتاحة الوصول إلى المعلومات المعتمدة."},
{icon:BookOpen,title:"المعرفة والتدريب",body:"مساحة لعرض الدورات والورش والمواد التدريبية بعد اعتماد تفاصيلها."},
{icon:CalendarDays,title:"الأنشطة والمبادرات",body:"توثيق الأنشطة والفعاليات وروابط الإعلانات الأصلية وتواريخها."}
];
const quickLinks=[
{icon:Landmark,title:"عن مؤسسة الميثاق",body:"هوية المؤسسة وارتباطها المؤسسي وخدماتها.",href:"/about",label:"اكتشف المؤسسة"},
{icon:Network,title:"عن تيار الحكمة الوطني",body:"نبذة عن الجهة التي تتبع لها المؤسسة وأقسامها المنشورة.",href:"/movement",label:"تعرف على التيار"},
{icon:History,title:"الخلفية التاريخية",body:"قراءة موثقة في مراحل وردت في مقال منشور بالموقع الرسمي.",href:"/history",label:"اقرأ الخلفية"},
{icon:Scale,title:"المواقف والرؤى",body:"فهرس موضوعات وردت في بيانات ومقالات منشورة.",href:"/principles",label:"استكشف المواد"},
{icon:Smartphone,title:"تطبيق هويتي",body:"شرح الخدمات المذكورة في صفحة التطبيق وروابط التحميل.",href:"/hawiyati",label:"تعرف على هويتي"},
{icon:HelpCircle,title:"الأسئلة الشائعة",body:"إجابات حول المؤسسة والبوابة والمصادر الرقمية.",href:"/faq",label:"اقرأ الإجابات"}
];
export default function Home(){return <main className="mithaq-site" dir="rtl">
<SiteHeader/>
<section className="home-hero"><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
<div className="hero-copy"><span className="eyebrow"><i/> مؤسسة الميثاق · العراق</span><p className="affiliation">مؤسسة تابعة لتيار الحكمة الوطني</p><h1>مساحة مؤسسية<br/><em>للعمل والمعرفة.</em></h1><p className="hero-description">منصة تعريفية تجمع معلومات مؤسسة الميثاق وبرامجها وخدماتها، وتقدم دليلاً موثقاً عن الجهة التي تتبع لها، مع روابط مباشرة إلى المصادر الرسمية.</p><div className="hero-actions"><Link className="gold-button" href="/about">تعرّف على المؤسسة <ArrowLeft size={17}/></Link><Link className="text-button" href="/movement">عن تيار الحكمة الوطني <ArrowUpLeft size={16}/></Link></div><div className="hero-assurance"><ShieldCheck size={16}/> معلومات واضحة وإحالات إلى مصادرها الأصلية</div></div>
<div className="hero-art" aria-label="شعار رمزي لمؤسسة الميثاق"><div className="hero-ring ring-a"/><div className="hero-ring ring-b"/><div className="hero-seal"><span><Landmark size={58} strokeWidth={1.2}/></span><b>الميثاق</b><small>MITHAQ FOUNDATION</small></div><div className="glass-note note-top"><Users size={17}/> العمل المؤسسي</div><div className="glass-note note-bottom"><BookOpen size={17}/> المعرفة والمشاركة</div></div>
</section>
<section className="stats-strip"><div><b>مؤسسة الميثاق</b><small>هوية الموقع والجهة الرئيسية</small></div><div><b>تيار الحكمة الوطني</b><small>الجهة التي تتبع لها المؤسسة</small></div><div><b>هويتي</b><small>منظومة خدمات رقمية مرتبطة بالتيار</small></div></section>
<section className="content-section home-intro" id="about"><div className="section-intro"><span className="eyebrow">أهلاً بكم</span><h2>مؤسسة واضحة الهوية،<br/><em>ومعلومة موثوقة.</em></h2></div><div className="intro-copy"><p>مؤسسة الميثاق تابعة لتيار الحكمة الوطني. صُمم هذا الموقع ليكون نافذة تعريفية للمؤسسة، تجمع معلوماتها وخدماتها وبرامجها في مكان واحد، وتشرح ارتباطها المؤسسي بصورة واضحة.</p><p>نحرص على التمييز بين البيانات الرسمية والمقالات التحليلية والأخبار، ونربط الزائر بالمصدر الأصلي بدلاً من نقل معلومات خارج سياقها.</p><Link href="/about" className="inline-link">المزيد عن المؤسسة <ArrowLeft size={15}/></Link></div></section>
<section className="pillars-section"><div className="section-heading"><span className="eyebrow">مجالات الموقع</span><h2>مسارات منظمة للمعلومة والخدمة</h2><p>صفحات تعريفية وخدمية تزداد تفصيلاً كلما توفرت معلومات موثقة ومعتمدة من المؤسسة.</p></div><div className="pillar-grid">{pillars.map(({icon:Icon,title,body},i)=><article className="pillar-card" key={title}><span className="pillar-index">0{i+1}</span><span className="pillar-icon"><Icon size={25}/></span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
<section className="content-section quick-section"><div className="section-heading"><span className="eyebrow">دليل الموقع</span><h2>استكشف المؤسسة والجهة التابعة لها</h2><p>انتقل إلى الصفحات المتخصصة للحصول على شرح أوسع ومصادر أكثر تفصيلاً.</p></div><div className="quick-grid">{quickLinks.map(({icon:Icon,title,body,href,label})=><Link className="quick-card" href={href} key={href}><span className="quick-icon"><Icon size={24}/></span><h3>{title}</h3><p>{body}</p><b>{label}<ArrowLeft size={15}/></b></Link>)}</div></section>
<section className="hawiyati-banner"><div><span className="eyebrow">الخدمات الرقمية</span><h2>تطبيق هويتي</h2><p>بحسب وصف التطبيق المنشور، يتيح الأخبار والإعلانات والمواعيد والتصويت الداخلي والمقترحات والاستفسارات وتوثيق النشاطات والدورات.</p><Link className="gold-button" href="/hawiyati">اكتشف التطبيق <ArrowLeft size={16}/></Link></div><div className="phone-emblem"><Smartphone size={68} strokeWidth={1.15}/><span>هويتي</span></div></section>
<section className="official-sources"><div><span className="eyebrow">مصادر رسمية</span><h2>تحقق من المعلومة من مصدرها</h2><p>الموقع الرسمي للتيار هو المرجع للأخبار والبيانات والتصريحات المنشورة عنه.</p></div><a className="outline-button" href="https://www.alhikmae.net/" target="_blank" rel="noreferrer">الموقع الرسمي للتيار <ExternalLink size={15}/></a></section>
<SiteFooter/></main>}
