import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { Users, GraduationCap, CalendarDays, Handshake, ClipboardList, ArrowLeft } from "lucide-react";

export const metadata={title:"البرامج والأنشطة | مؤسسة الميثاق",description:"مجالات البرامج والأنشطة والدورات في مؤسسة الميثاق."};
const items=[
{icon:Users,title:"المبادرات المجتمعية",body:"تعريف بالمبادرات التي تعتمد المؤسسة نشرها، مع شرح الهدف والفئة المعنية والجهة المنظمة ومراحل التنفيذ والنتائج المعلنة."},
{icon:GraduationCap,title:"الدورات والتدريب",body:"صفحة مخصصة للدورات والورش: موضوع الدورة، الجهة المنظمة، الفئة المستهدفة، شروط المشاركة، المدة، وآلية الحصول على شهادة إن وجدت."},
{icon:CalendarDays,title:"الأنشطة والفعاليات",body:"توثيق الفعاليات واللقاءات ببطاقة واضحة تتضمن التاريخ والمكان والجهة المنظمة وملخصاً وروابط الصور أو الإعلان الأصلي."},
{icon:Handshake,title:"الشراكات والتعاون",body:"عرض الشراكات والجهات المتعاونة بعد اعتماد أسمائها ونطاق التعاون ومدة الاتفاق أو المبادرة."},
{icon:ClipboardList,title:"التقارير والإنجازات",body:"إتاحة تقارير دورية وملخصات أنشطة ونتائج قابلة للتحقق، مع بيان فترة التقرير ومصدر الأرقام عند نشرها."}
];
export default function ProgramsPage(){return <main className="mithaq-site" dir="rtl"><SiteHeader/><section className="page-hero"><span className="eyebrow">برامجنا ومجالات العمل</span><h1>البرامج والأنشطة</h1><p>دليل منظم يشرح أنواع المحتوى الذي سيعرضه الموقع عن برامج مؤسسة الميثاق، وكيفية توثيق كل نشاط أو مبادرة.</p></section><section className="content-section"><div className="section-intro"><span className="eyebrow">كيف ننظم المحتوى؟</span><h2>من الإعلان إلى التوثيق</h2><p>تُعرض البرامج والأنشطة في صفحات تفصيلية، بحيث يستطيع الزائر معرفة ماهية النشاط، والجهة المنظمة، وتاريخه، وشروط المشاركة، وما نُشر عن نتائجه. لا تُعرض مواعيد أو نتائج افتراضية على أنها فعاليات منفذة.</p></div><div className="info-grid">{items.map(({icon:Icon,title,body})=><article key={title}><Icon/><h3>{title}</h3><p>{body}</p></article>)}</div><div className="deep-panel"><h3>بطاقة النشاط المعتمدة</h3><p>كل نشاط منشور ينبغي أن يحتوي على عنوان واضح، وتاريخ ومكان عند توفرهما، ووصف مختصر، والجهة المنظمة، وحالة التسجيل إن وجدت، ورابط أو وثيقة مصدرية. وعند انتهاء النشاط يمكن إضافة ملخص وصور مع مراعاة موافقات النشر والخصوصية.</p><Link className="inline-link" href="/news">تصفح الأخبار والمصادر <ArrowLeft size={14}/></Link></div><aside className="source-note">المحتوى الحالي يشرح بنية صفحات البرامج المقترحة. ستضاف تفاصيل البرامج الفعلية وأسماؤها ومواعيدها عند اعتمادها من مؤسسة الميثاق.</aside></section><SiteFooter/></main>}
