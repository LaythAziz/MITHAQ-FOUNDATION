import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { Mail, Globe2, ExternalLink } from "lucide-react";

export const metadata = { title: "تواصل معنا | مؤسسة الميثاق", description: "قنوات التواصل الرسمية ومصادر الاتصال بمؤسسة الميثاق." };
export default function ContactPage(){return <main className="mithaq-site" dir="rtl"><SiteHeader/><section className="page-hero"><span className="eyebrow">نحن هنا للاستماع</span><h1>تواصل معنا</h1><p>للاستفسارات المتعلقة بالتيار، استخدم قنوات الاتصال المنشورة على موقعه الرسمي.</p></section><section className="content-section"><div className="info-grid"><article><Globe2/><h3>الموقع الرسمي للتيار</h3><p>للاطلاع على بيانات الاتصال والأخبار والمعلومات الرسمية.</p><a href="https://www.alhikmae.net/" target="_blank" rel="noreferrer">زيارة الموقع <ExternalLink size={14}/></a></article><article><Mail/><h3>البريد المنشور</h3><p>البريد العام الظاهر في الموقع الرسمي لتيار الحكمة الوطني.</p><a href="mailto:info@alhikmae.net">info@alhikmae.net</a></article></div><p className="source-note">سيتم إضافة بيانات التواصل المباشرة الخاصة بمؤسسة الميثاق بعد اعتمادها رسمياً.</p></section><SiteFooter/></main>}
