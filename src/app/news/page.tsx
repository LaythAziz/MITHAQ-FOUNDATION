import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { ExternalLink, Newspaper, MessageSquare, Radio, BookOpen, CalendarDays } from "lucide-react";

export const metadata={title:"الأخبار والمصادر | مؤسسة الميثاق",description:"الأخبار والأقسام الإعلامية الرسمية لتيار الحكمة الوطني، مع روابط مباشرة للمصادر."};
const categories=[
{icon:Newspaper,name:"رئيس التيار",url:"https://www.alhikmae.net/رئيس-التيار",detail:"الأخبار والمواد المنشورة ضمن هذا التصنيف."},
{icon:MessageSquare,name:"المتحدث الرسمي",url:"https://www.alhikmae.net/المتحدث-الرسمي",detail:"التصريحات والمواد المنشورة باسم المتحدث الرسمي."},
{icon:Radio,name:"الناطقية",url:"https://www.alhikmae.net/الناطقية",detail:"المواد الإعلامية المنشورة ضمن قسم الناطقية."},
{icon:CalendarDays,name:"النشاطات",url:"https://www.alhikmae.net/النشاطات",detail:"أخبار الفعاليات والأنشطة المنشورة وتواريخها."},
{icon:BookOpen,name:"أقلام الحكمة",url:"https://www.alhikmae.net/اقلام-الحكمة",detail:"مقالات وآراء منشورة بأسماء كتّابها، وليست بالضرورة بيانات رسمية."},
{icon:Newspaper,name:"الكتلة النيابية والمحلية",url:"https://www.alhikmae.net/الكتلة-النيابية-والمحلية",detail:"أخبار منشورة ضمن هذا التصنيف في الموقع الرسمي."}
];
const socials=[
{name:"الموقع الرسمي",url:"https://www.alhikmae.net/"},
{name:"فيسبوك",url:"https://web.facebook.com/alhikmamovement/?locale=ar_AR&_rdc=1&_rdr"},
{name:"إنستغرام",url:"https://www.instagram.com/alhikmamovement/"},
{name:"تيليجرام",url:"https://telegram.me/alhikmamovement"},
{name:"منصة X",url:"https://twitter.com/alhikmamovement"},
{name:"تيك توك",url:"https://www.tiktok.com/@alhikmamovement1"}
];
export default function NewsPage(){return <main className="mithaq-site" dir="rtl"><SiteHeader/><section className="page-hero"><span className="eyebrow">المركز الإعلامي والمصادر</span><h1>الأخبار والتصريحات</h1><p>دليل إلى أقسام النشر الرسمية للتيار وقنواته الاجتماعية. يفتح كل رابط المادة الأصلية حتى يتمكن القارئ من مراجعة السياق والتاريخ والتفاصيل.</p></section><section className="content-section"><div className="section-intro"><span className="eyebrow">أقسام الموقع الرسمي</span><h2>اختر القسم الذي تبحث عنه</h2><p>الأقسام التالية ظاهرة ضمن قائمة الموقع الرسمي للتيار. وصف كل قسم هنا يشرح تصنيفه المنشور ولا يدعي أنه يمثل الهيكل التنظيمي الداخلي.</p></div><div className="info-grid">{categories.map(({icon:Icon,name,url,detail})=><article key={url}><Icon/><h3>{name}</h3><p>{detail}</p><a href={url} target="_blank" rel="noreferrer">فتح القسم الأصلي <ExternalLink size={13}/></a></article>)}</div><div className="deep-panel"><span className="source-kicker"><CalendarDays size={16}/> أمثلة حديثة من الموقع الرسمي</span><div className="news-sample"><div><small>12 كانون الأول 2026 · قسم رئيس التيار</small><b>دعوة إلى ميثاق وطني للاستقرار وتحويل التضحيات إلى تنمية وازدهار</b></div><a href="https://www.alhikmae.net/رئيس-التيار/سماحة-السيد-الحكيم-يدعو-لميثاق-وطني-للاستقرار-وتحويل-تضحيات-الشهداء-إلى-تنمية-وازدهار" target="_blank" rel="noreferrer">قراءة الخبر <ExternalLink size={13}/></a></div><div className="news-sample"><div><small>12 كانون الأول 2026 · قسم النشاطات</small><b>مواد منشورة حول نشاطات ولقاءات عامة</b></div><a href="https://www.alhikmae.net/النشاطات" target="_blank" rel="noreferrer">تصفح النشاطات <ExternalLink size={13}/></a></div></div><div className="section-intro social-intro"><span className="eyebrow">قنوات التواصل</span><h2>الحسابات المرتبطة من الموقع الرسمي</h2></div><div className="source-list">{socials.map(s=><a className="source-row" href={s.url} key={s.name} target="_blank" rel="noreferrer"><span className="source-icon"><ExternalLink size={18}/></span><span><b>{s.name}</b><small>{s.url}</small></span><ExternalLink size={16}/></a>)}</div><p className="source-note">نربط الزائر بالمصدر الأصلي ولا ننقل التصريحات أو المقالات كاملة. يجب قراءة كل مادة في سياقها وتاريخ نشرها. تم التحقق من روابط الحسابات الاجتماعية عبر الروابط المعروضة على الموقع الرسمي.</p></section><SiteFooter/></main>}
