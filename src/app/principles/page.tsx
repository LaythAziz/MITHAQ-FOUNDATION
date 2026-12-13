import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { Scale, Landmark, MessageCircle, ShieldCheck, Handshake, Globe2, ExternalLink } from "lucide-react";

export const metadata={title:"المواقف والرؤى المنشورة | تيار الحكمة الوطني",description:"موضوعات ومواقف منشورة في الموقع الرسمي لتيار الحكمة الوطني، مع روابط مباشرة إلى المواد الأصلية."};
const themes=[
{icon:MessageCircle,title:"الحوار ومعالجة الإشكالات",body:"تتضمن الناطقية مواداً منشورة تتناول الحوار بوصفه مساراً لمعالجة الإشكالات السياسية.",url:"https://www.alhikmae.net/الناطقية/تيار-الحكمة-من-أوائل-الداعين-للحوار-وحل-الإشكالات",label:"مثال من الناطقية"},
{icon:Landmark,title:"الدستور ومؤسسات الدولة",body:"تظهر في بعض المواد المنشورة إشارات إلى الاحتكام للدستور وتعزيز مؤسسات الدولة.",url:"https://www.alhikmae.net/النشاطات",label:"مواد النشاطات"},
{icon:Scale,title:"العدالة والحقوق",body:"توجد تصريحات منشورة للمتحدث الرسمي تتناول دور القوانين في حفظ حقوق المتضررين.",url:"https://www.alhikmae.net/المتحدث-الرسمي",label:"تصريحات المتحدث الرسمي"},
{icon:ShieldCheck,title:"مكافحة الفساد",body:"تضم صفحة الناطقية مواداً منشورة تتناول مكافحة الفساد والتعاون بشأنها.",url:"https://www.alhikmae.net/الناطقية",label:"صفحة الناطقية"},
{icon:Handshake,title:"الاستقرار والتعاون",body:"تتناول أخبار رئيس التيار لقاءات ومبادرات مرتبطة بالاستقرار والتعاون والعلاقات العامة.",url:"https://www.alhikmae.net/رئيس-التيار",label:"أخبار رئيس التيار"},
{icon:Globe2,title:"الانفتاح والعلاقات الدولية",body:"تنشر صفحة رئيس التيار أخبار لقاءات مع ممثلي دول وبعثات، ويمكن الرجوع إلى كل خبر لمعرفة سياقه.",url:"https://www.alhikmae.net/رئيس-التيار",label:"الأخبار المنشورة"}
];
export default function PrinciplesPage(){return <main className="mithaq-site" dir="rtl"><SiteHeader/><section className="page-hero"><span className="eyebrow">قراءة في المنشور الرسمي</span><h1>المواقف والرؤى</h1><p>هذه الصفحة تجمع موضوعات ظهرت في بيانات ومقالات منشورة على الموقع الرسمي للتيار. وهي فهرس للمواد المنشورة وليست بديلاً عن برنامج سياسي أو وثيقة مبادئ معتمدة.</p></section><section className="content-section"><div className="info-grid">{themes.map(({icon:Icon,title,body,url,label})=><article key={title}><Icon/><h3>{title}</h3><p>{body}</p><a href={url} target="_blank" rel="noreferrer">{label} <ExternalLink size={13}/></a></article>)}</div><p className="source-note">للدقة، يجب قراءة كل تصريح في سياقه وتاريخه، والتمييز بين الموقف المنقول عن متحدث رسمي، والمقال التحليلي، والخبر الذي يوثق نشاطاً أو لقاءً.</p></section><SiteFooter/></main>}
