"use client";

import Link from "next/link";
import { ArrowRight, Landmark, ShieldCheck, LockKeyhole, UserRound, Eye, EyeOff, Sparkles, Smartphone, Monitor, Globe2, ShieldAlert } from "lucide-react";
import { useState } from "react";

export default function PortalPage() {
  const [show, setShow] = useState(false);

  return (
    <main className="portal-shell" dir="rtl">
      <div className="portal-backdrop portal-backdrop-one" aria-hidden="true" />
      <div className="portal-backdrop portal-backdrop-two" aria-hidden="true" />

      <header className="portal-header">
        <Link href="/" className="portal-brand" aria-label="العودة إلى الموقع الرسمي لمؤسسة ميثاق">
          <span className="portal-brand-mark"><Landmark size={23} strokeWidth={1.6} /></span>
          <span><b>مؤسسة ميثاق</b><small>MITHAQ FOUNDATION</small></span>
        </Link>
        <Link href="/" className="back-home"><ArrowRight size={16}/> العودة للموقع الرسمي</Link>
      </header>

      <div className="portal-layout">
        <section className="portal-intro">
          <span className="portal-eyebrow"><span/> مساحة المنتسبين الخاصة</span>
          <h1>كل ما يخص<br/><em>مسيرتك معنا.</em></h1>
          <p className="portal-intro-copy">بوابتك المؤسسية لمتابعة ملفك وبياناتك ووثائقك وأنشطتك، ضمن مساحة رقمية خاصة وآمنة.</p>
          <div className="portal-benefits">
            <div><span><ShieldCheck size={18}/></span><p><b>خصوصية محمية</b><small>بياناتك لا تظهر للمنتسبين الآخرين.</small></p></div>
            <div><span><UserRound size={18}/></span><p><b>ملف موحد</b><small>تابع معلوماتك وطلباتك من مكان واحد.</small></p></div>
            <div><span><Sparkles size={18}/></span><p><b>تجربة سهلة</b><small>واجهة مرنة وواضحة على مختلف الأجهزة.</small></p></div>
          </div>
          <div className="portal-device-note"><Smartphone size={17}/><Monitor size={17}/><Globe2 size={17}/><span>مصممة للهاتف والكمبيوتر وجميع المتصفحات الحديثة</span></div>
        </section>

        <section className="login-card" aria-labelledby="login-title">
          <div className="login-card-top">
            <div className="portal-logo"><Landmark size={27}/></div>
            <span className="portal-status"><span/> بوابة المنتسبين</span>
          </div>
          <div className="section-kicker">MITHAQ FOUNDATION</div>
          <h2 id="login-title">مرحباً بعودتك</h2>
          <p className="login-description">سجّل الدخول إلى مساحتك الخاصة باستخدام بيانات الدخول التي زودتك بها الإدارة.</p>

          <div className="auth-unavailable" role="status">
            <span className="auth-unavailable-icon"><ShieldAlert size={19}/></span>
            <div><b>تفعيل تسجيل الدخول قيد الإكمال</b><p>واجهة الدخول أصبحت جاهزة، لكن المصادقة لم تُربط بعد بخدمة الحسابات وقاعدة البيانات. لن نطلب منك إدخال كلمة مرور قبل اكتمال الربط الآمن.</p></div>
          </div>

          <form className="portal-form" aria-label="نموذج تسجيل دخول المنتسب">
            <label htmlFor="member-number">رقم المتابعة</label>
            <div className="portal-input is-disabled"><UserRound size={18}/><input id="member-number" disabled placeholder="سيظهر هنا رقم المتابعة" autoComplete="username"/></div>
            <label htmlFor="member-password">كلمة المرور</label>
            <div className="portal-input is-disabled"><LockKeyhole size={18}/><input id="member-password" disabled type={show?"text":"password"} placeholder="أدخل كلمة المرور بعد تفعيل الخدمة" autoComplete="current-password"/><button type="button" disabled aria-label={show?"إخفاء كلمة المرور":"إظهار كلمة المرور"} onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
            <button className="portal-submit" type="button" disabled>تسجيل الدخول <ArrowRight size={17}/></button>
          </form>

          <div className="portal-preview-link"><span>تريد التعرف على شكل لوحة المنتسب؟</span><Link href="/portal/preview">عرض معاينة توضيحية <ArrowRight size={15}/></Link><small>المعاينة تحتوي بيانات افتراضية وليست سجلات حقيقية.</small></div>
          <div className="secure-note"><ShieldCheck size={16}/> لا تُدخل وثائقك أو بياناتك الحساسة قبل إعلان تفعيل البوابة.</div>
        </section>
      </div>

      <footer className="portal-footer"><span>© {new Date().getFullYear()} MITHAQ FOUNDATION</span><span>بوابة رقمية خاصة بالمنتسبين</span><Link href="/">الموقع الرسمي</Link></footer>
    </main>
  );
}
