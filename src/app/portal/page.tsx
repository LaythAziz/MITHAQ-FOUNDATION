import Link from "next/link";
import "./portal.css";
import { Landmark, ShieldCheck, LockKeyhole, ArrowRight } from "lucide-react";
export default function PortalPage() {
  return <main className="portal-shell"><Link href="/" className="back-home"><ArrowRight size={17}/> العودة للموقع الرسمي</Link><section className="login-card"><div className="portal-logo"><Landmark size={30}/></div><div className="section-kicker">MITHAQ FOUNDATION</div><h1>بوابة المنتسبين</h1><p>الدخول الآمن إلى الملف المؤسسي والخدمات الداخلية.</p><div className="portal-placeholder"><LockKeyhole size={21}/><div><b>نظام الدخول قيد الإعداد</b><span>سيتم تفعيل تسجيل الدخول برقم المتابعة وكلمة المرور بعد إعداد خدمة المصادقة وقاعدة البيانات.</span></div></div><div className="secure-note"><ShieldCheck size={16}/> بيانات المنتسبين والوثائق لا تظهر للعامة.</div></section></main>;
}
