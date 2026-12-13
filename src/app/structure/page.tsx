import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { UserRound, MessageSquare, Radio, Newspaper, PenLine, Building2, ExternalLink } from "lucide-react";

export const metadata={title:"الأقسام المنشورة | تيار الحكمة الوطني",description:"شرح لأقسام الموقع الرسمي لتيار الحكمة الوطني كما تظهر في قائمة الموقع."};
const areas=[
{icon:UserRound,title:"رئيس التيار",body:"قسم ينشر الأخبار والمواد المرتبطة برئيس التيار، مثل اللقاءات والتصريحات والزيارات.",url:"https://www.alhikmae.net/رئيس-التيار"},
{icon:MessageSquare,title:"المتحدث الرسمي",body:"قسم يجمع تصريحات ومواد المتحدث الرسمي المنشورة، ويمكن الرجوع إلى كل مادة لمعرفة تاريخها وسياقها.",url:"https://www.alhikmae.net/المتحدث-الرسمي"},
{icon:Radio,title:"الناطقية",body:"قسم للمواد والتصريحات الإعلامية التي تنشر تحت هذا التصنيف في الموقع.",url:"https://www.alhikmae.net/الناطقية"},
{icon:PenLine,title:"أقلام الحكمة",body:"مساحة للمقالات والآراء المنشورة بأسماء كتّابها؛ وهي مقالات وليست بالضرورة بيانات تنظيمية.",url:"https://www.alhikmae.net/اقلام-الحكمة"},
{icon:Newspaper,title:"النشاطات",body:"قسم لتوثيق أخبار الفعاليات والأنشطة المنشورة مع روابطها وتواريخها.",url:"https://www.alhikmae.net/النشاطات"},
{icon:Building2,title:"الكتلة النيابية والمحلية",body:"تصنيف ينشر أخباراً مرتبطة بالعمل النيابي والمحلي، كما هو موضح في الموقع الرسمي.",url:"https://www.alhikmae.net/الكتلة-النيابية-والمحلية"}
];
export default function StructurePage(){return <main className="mithaq-site" dir="rtl"><SiteHeader/><section className="page-hero"><span className="eyebrow">دليل الأقسام</span><h1>الأقسام المنشورة للتيار</h1><p>دليل يشرح تصنيفات الموقع الرسمي ومحتواها، وليس مخططاً تنظيمياً داخلياً أو قائمة بجميع الهيئات والتشكيلات.</p><a className="gold-button" href="https://www.alhikmae.net/" target="_blank" rel="noreferrer">زيارة المصدر الرسمي <ExternalLink size={14}/></a></section><section className="content-section"><div className="info-grid">{areas.map(({icon:Icon,title,body,url})=><article key={title}><Icon/><h3>{title}</h3><p>{body}</p><a href={url} target="_blank" rel="noreferrer">فتح القسم الأصلي <ExternalLink size={13}/></a></article>)}</div><div className="deep-panel"><h3>ما الذي لا توضحه هذه الصفحة؟</h3><p>لا تتوفر ضمن الصفحات العامة التي تمت مراجعتها وثيقة مكتملة توضح جميع مستويات الهيكل التنظيمي الداخلي أو صلاحيات كل جهة. لذلك لا نستنتج أسماء مكاتب أو مسؤوليات أو تسلسلات إدارية من مجرد عناوين الأقسام الإعلامية.</p></div></section><SiteFooter/></main>}
