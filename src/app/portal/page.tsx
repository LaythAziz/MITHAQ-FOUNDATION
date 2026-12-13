"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Landmark, ShieldCheck, LockKeyhole, UserRound, Eye, EyeOff } from "lucide-react";

export default function PortalPage() {
  const [memberNumber,setMemberNumber]=useState("");
  const [password,setPassword]=useState("");
  const [show,setShow]=useState(false);
  const [notice,setNotice]=useState("");
  function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setNotice("بوابة المصادقة لم تُربط بقاعدة البيانات بعد. هذه واجهة تجريبية فقط، ولم يتم إرسال بياناتك أو حفظها.");}
  return <main className="portal-shell" dir="rtl">
    <Link href="/" className="back-home"><ArrowRight size={17}/> العودة للموقع الرسمي</Link>
    <section className="login-card">
      <div className="portal-logo"><Landmark size={30}/></div>
      <div className="section-kicker">MITHAQ FOUNDATION</div>
      <h1>بوابة المنتسبين</h1>
      <p>أهلاً بك في مساحتك المؤسسية. سجّل الدخول باستخدام رقم المتابعة وكلمة المرور.</p>
      <form className="portal-form" onSubmit={submit}>
        <label htmlFor="member-number">رقم المتابعة</label>
        <div className="portal-input"><UserRound size={18}/><input id="member-number" inputMode="numeric" autoComplete="username" value={memberNumber} onChange={e=>setMemberNumber(e.target.value)} placeholder="أدخل رقم المتابعة" required maxLength={24}/></div>
        <label htmlFor="member-password">كلمة المرور</label>
        <div className="portal-input"><LockKeyhole size={18}/><input id="member-password" type={show?"text":"password"} autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="أدخل كلمة المرور" required/><button type="button" aria-label={show?"إخفاء كلمة المرور":"إظهار كلمة المرور"} onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
        <button className="portal-submit" type="submit">تسجيل الدخول <ArrowRight size={17}/></button>
        {notice&&<p className="portal-notice" role="status">{notice}</p>}
      </form>
      <div className="portal-preview-link"><span>للاطلاع على شكل لوحة المنتسب بعد تسجيل الدخول</span><Link href="/portal/preview">عرض نموذج توضيحي للملف <ArrowRight size={15}/></Link></div>
      <div className="secure-note"><ShieldCheck size={16}/> بيانات المنتسبين والوثائق لا تظهر للعامة.</div>
    </section>
    <p className="portal-foot">جميع الحقوق محفوظة لمؤسسة ميثاق © {new Date().getFullYear()}</p>
  </main>;
}
