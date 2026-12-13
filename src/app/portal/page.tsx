"use client";

import Link from "next/link";
import {
  ArrowRight,
  Landmark,
  ShieldCheck,
  LockKeyhole,
  UserRound,
  Smartphone,
  Monitor,
  ShieldAlert,
} from "lucide-react";

export default function PortalPage() {
  return (
    <main className="portal-shell portal-login-page" dir="rtl">
      <div className="portal-backdrop portal-backdrop-one" aria-hidden="true" />
      <div className="portal-backdrop portal-backdrop-two" aria-hidden="true" />

      <header className="portal-header portal-login-header">
        <Link href="/" className="portal-brand" aria-label="مؤسسة ميثاق - الصفحة الرئيسية">
          <span className="portal-brand-mark"><Landmark size={25} strokeWidth={1.65} /></span>
          <span className="portal-brand-copy">
            <b>مؤسسة ميثاق</b>
            <small>MITHAQ FOUNDATION</small>
          </span>
        </Link>
        <Link href="/" className="back-home"><ArrowRight size={16} /> <span>العودة للموقع الرسمي</span></Link>
      </header>

      <section className="portal-login-stage" aria-labelledby="login-title">
        <div className="portal-login-heading">
          <span className="portal-eyebrow"><span /> بوابة المنتسبين</span>
          <h1>مرحباً بك في <em>ميثاق</em></h1>
          <p>مساحتك الخاصة لمتابعة ملفك وبياناتك ووثائقك وأنشطتك.</p>
        </div>

        <section className="login-card portal-login-card" aria-label="تسجيل دخول المنتسب">
          <div className="portal-login-emblem" aria-hidden="true">
            <span><Landmark size={31} strokeWidth={1.5} /></span>
            <i />
          </div>

          <div className="portal-login-card-title">
            <span className="section-kicker">MITHAQ FOUNDATION</span>
            <h2 id="login-title">تسجيل الدخول</h2>
            <p>أدخل بيانات الدخول التي زودتك بها إدارة المؤسسة.</p>
          </div>

          <div className="auth-unavailable" role="status">
            <span className="auth-unavailable-icon"><ShieldAlert size={19} /></span>
            <div>
              <b>البوابة قيد التفعيل</b>
              <p>نعمل على إكمال الربط الآمن للحسابات. سيصبح تسجيل الدخول متاحاً فور جاهزية الخدمة.</p>
            </div>
          </div>

          <form className="portal-form portal-login-form" aria-label="بيانات دخول المنتسب">
            <label htmlFor="member-number">رقم المتابعة</label>
            <div className="portal-input portal-login-input" aria-disabled="true">
              <UserRound size={18} aria-hidden="true" />
              <input id="member-number" disabled placeholder="أدخل رقم المتابعة" autoComplete="username" />
            </div>

            <label htmlFor="member-password">كلمة المرور</label>
            <div className="portal-input portal-login-input" aria-disabled="true">
              <LockKeyhole size={18} aria-hidden="true" />
              <input id="member-password" disabled type="password" placeholder="أدخل كلمة المرور" autoComplete="current-password" />
            </div>

            <button className="portal-submit" type="button" disabled>
              تسجيل الدخول <ArrowRight size={17} />
            </button>
          </form>

          <div className="portal-login-help">
            <ShieldCheck size={16} />
            <span>بياناتك ووثائقك الشخصية تبقى ضمن مساحة خاصة ومحمية.</span>
          </div>

          <div className="portal-preview-link portal-login-preview">
            <span>هل ترغب بالتعرّف على البوابة؟</span>
            <Link href="/portal/preview">عرض معاينة توضيحية <ArrowRight size={15} /></Link>
            <small>المعاينة تعرض بيانات افتراضية فقط.</small>
          </div>
        </section>

        <div className="portal-login-platforms">
          <span><Smartphone size={15} /> الهواتف</span>
          <i />
          <span><Monitor size={15} /> الحواسيب</span>
          <i />
          <span>جميع المتصفحات الحديثة</span>
        </div>
      </section>

      <footer className="portal-footer portal-login-footer">
        <span>© {new Date().getFullYear()} MITHAQ FOUNDATION</span>
        <span>بوابة المنتسبين الرسمية</span>
        <Link href="/">الموقع الرسمي</Link>
      </footer>
    </main>
  );
}
