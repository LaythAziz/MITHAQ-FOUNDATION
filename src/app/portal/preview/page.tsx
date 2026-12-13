"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bell, CalendarDays, Star, GraduationCap, Users, UserRound, FileText, Paperclip, ChevronLeft, ShieldCheck, QrCode, Clock3, Activity, Award, LogOut, Menu, X } from "lucide-react";

const sections=[["الملف الشخصي",UserRound],["معلومات السكن والاتصال",FileText],["التعليم والوظيفة",GraduationCap],["الوثائق الشخصية",Paperclip],["وثيقة القسم",Paperclip]];
export default function PreviewPage(){
 const [active,setActive]=useState("نظرة عامة"); const [menu,setMenu]=useState(false);
 const tiles=[{label:"مجموع النقاط",value:"620",sub:"نقاط الأنشطة المعتمدة",icon:Star,tone:"gold"},{label:"النشاطات",value:"2",sub:"نشاطات مسجلة",icon:Activity,tone:"purple"},{label:"عدد الأيام",value:"70",sub:"من تاريخ الانتساب",icon:CalendarDays,tone:"green"},{label:"الدورات",value:"0",sub:"الدورات المكتملة",icon:GraduationCap,tone:"rose"},{label:"الرصد",value:"0",sub:"لا توجد ملاحظات",icon:Users,tone:"slate"},{label:"اكتمال الملف",value:"82%",sub:"بعض البيانات تحتاج تحديثاً",icon:UserRound,tone:"teal"}];
 return <main className="member-app" dir="rtl">
  <header className="member-top"><Link href="/" className="member-brand"><span><ShieldCheck/></span><b>مؤسسة ميثاق</b></Link><div className="member-top-actions"><button aria-label="الإشعارات"><Bell/></button><button className="member-menu" onClick={()=>setMenu(!menu)} aria-label="القائمة">{menu?<X/>:<Menu/>}</button><Link href="/portal" className="member-logout"><LogOut size={16}/> خروج</Link></div></header>
  <div className="member-layout">
   <aside className={menu?"member-sidebar open":"member-sidebar"}><div className="side-caption">مساحة المنتسب</div>{["نظرة عامة","النشاطات","الدورات","الاستمارات","الوثائق"].map(x=><button key={x} className={active===x?"side-active":""} onClick={()=>{setActive(x);setMenu(false)}}>{x}</button>)}<div className="side-secure"><ShieldCheck/> مساحة خاصة ومحمية</div></aside>
   <section className="member-content">
    <div className="member-heading"><div><span className="member-kicker">لوحة المنتسب / عرض توضيحي</span><h1>{active==="نظرة عامة"?"مرحباً بك في ملفك المؤسسي":active}</h1><p>تابع بياناتك ونشاطاتك وطلباتك من مكان واحد.</p></div><button className="notification-pill"><Bell size={16}/> الإشعارات <i>2</i></button></div>
    <div className="member-profile-card"><div className="member-avatar"><UserRound/></div><div className="member-identity"><h2>اسم المنتسب يظهر هنا</h2><span>رقم المتابعة: <b>— — — — — —</b></span><small>حالة العضوية: بانتظار ربط الحساب</small></div><div className="profile-progress"><strong>82%</strong><span>اكتمال الملف</span><div><i/></div></div><div className="member-qr"><QrCode/><span>بطاقة المنتسب</span></div></div>
    {active==="نظرة عامة"?<>
      <div className="member-section-title"><h2>ملخص العضوية</h2><span>أرقام توضيحية من التصميم المرجعي</span></div>
      <div className="member-stats">{tiles.map(t=><article key={t.label}><span className={"stat-icon "+t.tone}><t.icon/></span><div><b>{t.value}</b><strong>{t.label}</strong><small>{t.sub}</small></div></article>)}</div>
      <div className="member-columns"><section className="member-panel"><div className="panel-head"><h3>آخر النشاطات</h3><button onClick={()=>setActive("النشاطات")}>عرض الكل <ChevronLeft size={15}/></button></div><article className="activity-row"><span className="activity-dot"/><div><b>تجمع 1 رجب - تسجيل انصراف</b><small>نشاطات مركزية · نشاطات مركزية أساسية</small><time>2026-12-11</time></div><strong>300</strong></article><article className="activity-row"><span className="activity-dot"/><div><b>تجمع 1 رجب - تسجيل حضور</b><small>نشاطات مركزية · حملات إلكترونية</small><time>2026-12-11</time></div><strong>20</strong></article></section>
      <section className="member-panel"><div className="panel-head"><h3>ملفي الشخصي</h3><button onClick={()=>setActive("الملف الشخصي")}>إكمال الملف <ChevronLeft size={15}/></button></div><div className="completion-line"><span>المعلومات الشخصية</span><b>مكتمل</b></div><div className="completion-line"><span>معلومات السكن والاتصال</span><b>مكتمل</b></div><div className="completion-line"><span>الوثائق الرسمية</span><b className="pending-text">تحتاج مراجعة</b></div><div className="completion-line"><span>معلومات التعليم والوظيفة</span><b className="pending-text">غير مكتمل</b></div></section></div>
      <section className="member-panel member-docs"><div className="panel-head"><h3>الوثائق والبطاقات</h3><button onClick={()=>setActive("الوثائق")}>إدارة الوثائق <ChevronLeft size={15}/></button></div><div className="document-grid">{["الصورة الشخصية","البطاقة الوطنية الموحدة","بطاقة الناخب","وثيقة القسم التياري"].map((x,i)=><div key={x}><Paperclip/><span>{x}</span><small>{i===0?"مرفوعة تجريبياً":"بانتظار الرفع"}</small></div>)}</div><p className="privacy-hint"><ShieldCheck size={16}/> المستندات الفعلية ستكون في تخزين خاص، ولا يمكن للآخرين الاطلاع عليها.</p></section>
    </>:<section className="member-panel detail-placeholder"><div className="panel-head"><h3>{active}</h3><span>نموذج الواجهة</span></div><p>ستظهر هنا بيانات {active} الخاصة بحساب المنتسب بعد ربط النظام بقاعدة البيانات.</p>{active==="الوثائق"&&<div className="document-grid">{["الصورة الشخصية","البطاقة الوطنية الموحدة","بطاقة الناخب","وثيقة القسم التياري"].map(x=><div key={x}><Paperclip/><span>{x}</span><small>لم يتم الرفع بعد</small><button>رفع المستند (يُفعّل لاحقاً)</button></div>)}</div>}</section>}
    <p className="demo-warning">هذه معاينة تصميمية فقط — الأرقام والأسماء الظاهرة أمثلة وليست سجلات حقيقية.</p>
   </section>
  </div>
 </main>;
}
