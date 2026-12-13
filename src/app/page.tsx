"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft, ArrowUpLeft, ChevronDown, ShieldCheck, Users, HeartHandshake,
  Landmark, Menu, X, ChevronLeft, LockKeyhole, FileCheck2, Globe2,
  Target, Sparkles, Handshake, Building2
} from "lucide-react";

const menuGroups = [
  { title: "المؤسسة", items: [{ label: "من نحن", href: "#about" }, { label: "الرؤية والرسالة", href: "#vision" }] },
  { title: "مجالات العمل", items: [{ label: "المبادرات المجتمعية", href: "#initiatives" }, { label: "تمكين الطاقات", href: "#initiatives" }, { label: "العمل المؤسسي", href: "#initiatives" }] },
];

const initiatives = [
  { number: "01", title: "المبادرات المجتمعية", description: "دعم الأفكار والمبادرات التي تستجيب لاحتياجات المجتمع وتترك أثراً إيجابياً.", icon: HeartHandshake },
  { number: "02", title: "تمكين الطاقات", description: "جمع الجهود وتطوير القدرات وفتح مساحات للمشاركة والعمل الجماعي.", icon: Users },
  { number: "03", title: "العمل المؤسسي", description: "ترسيخ التنظيم والوضوح والمتابعة المسؤولة في مختلف أعمال المؤسسة.", icon: FileCheck2 },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenus = () => { setMenuOpen(false); setDropdownOpen(null); };

  return (
    <main className="mithaq-home" dir="rtl">
      <header className="mh-header">
        <a className="mh-brand" href="#" aria-label="مؤسسة ميثاق - الرئيسية">
          <span className="mh-brand-mark"><Landmark size={25} strokeWidth={1.6} /></span>
          <span className="mh-brand-text"><b>مؤسسة ميثاق</b><small>MITHAQ FOUNDATION</small></span>
        </a>

        <nav className={menuOpen ? "mh-nav is-open" : "mh-nav"} aria-label="القائمة الرئيسية">
          {menuGroups.map((group) => (
            <div className="mh-nav-group" key={group.title}>
              <button type="button" className={dropdownOpen === group.title ? "mh-nav-trigger active" : "mh-nav-trigger"} onClick={() => setDropdownOpen(dropdownOpen === group.title ? null : group.title)} aria-expanded={dropdownOpen === group.title}>
                {group.title}<ChevronDown size={14} className={dropdownOpen === group.title ? "rotated" : ""} />
              </button>
              {dropdownOpen === group.title && (
                <div className="mh-dropdown">
                  {group.items.map((item) => <a key={item.label} href={item.href} onClick={closeMenus}>{item.label}<ArrowUpLeft size={14} /></a>)}
                </div>
              )}
            </div>
          ))}
          <a href="#contact" onClick={closeMenus}>تواصل معنا</a>
        </nav>

        <a className="mh-login-link" href="/portal"><LockKeyhole size={16} /> بوابة المنتسبين <ArrowLeft size={16} /></a>
        <button className="mh-menu-button" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="mh-hero">
        <div className="mh-hero-glow" aria-hidden="true" />
        <div className="mh-hero-content" data-reveal>
          <span className="mh-eyebrow"><i /> مؤسسة ميثاق · العراق</span>
          <h1>معاً نصنع<br /><em>أثراً يستمر.</em></h1>
          <p>مؤسسة تجمع الطاقات وتدعم المبادرات، وتعمل بروح المسؤولية والشراكة لخدمة المجتمع وصناعة أثر مستدام.</p>
          <div className="mh-hero-actions">
            <a className="mh-button-primary" href="#about">اكتشف المؤسسة <ArrowLeft size={17} /></a>
            <a className="mh-text-link" href="/portal">مساحة المنتسبين <ChevronLeft size={17} /></a>
          </div>
          <div className="mh-trust-note"><ShieldCheck size={17} /> عمل مؤسسي قائم على الثقة والمسؤولية</div>
        </div>

        <div className="mh-hero-visual" data-reveal aria-label="شعار مؤسسة ميثاق">
          <div className="mh-orbit mh-orbit-a" /><div className="mh-orbit mh-orbit-b" />
          <div className="mh-seal">
            <span className="mh-seal-icon"><Landmark size={58} strokeWidth={1.25} /></span>
            <b>مِيثَاق</b><small>MITHAQ FOUNDATION</small>
          </div>
          <div className="mh-float mh-float-top"><Users size={17} /><span>طاقات تتكاتف</span></div>
          <div className="mh-float mh-float-bottom"><HeartHandshake size={17} /><span>أثر يخدم المجتمع</span></div>
        </div>
        <div className="mh-hero-index">01 <i /> 03</div>
      </section>

      <section className="mh-pillars" data-reveal aria-label="قيم المؤسسة">
        <article><span>01</span><div><b>رؤية واضحة</b><small>أهداف تصنع مستقبلاً أفضل</small></div></article>
        <article><span>02</span><div><b>عمل مؤسسي</b><small>تنظيم ومسؤولية وشفافية</small></div></article>
        <article><span>03</span><div><b>شراكة مجتمعية</b><small>التعاون أساس الإنجاز</small></div></article>
      </section>

      <section className="mh-section mh-about" id="about" data-reveal>
        <div className="mh-section-label"><i /> من نحن</div>
        <div className="mh-about-grid">
          <h2>ميثاق يجمعنا،<br /><em>والعمل يوحّدنا.</em></h2>
          <div className="mh-about-copy">
            <p>مساحة مؤسسية للعمل المشترك، وتطوير المبادرات، وتمكين الأفراد من المساهمة في خدمة المجتمع.</p>
            <p className="mh-secondary-copy">نؤمن بأن الأثر الحقيقي يبدأ من رؤية واضحة، وجهود منظمة، وشراكة تضع الإنسان والمجتمع في مقدمة الأولويات.</p>
          </div>
        </div>
      </section>

      <section className="mh-vision" id="vision" data-reveal>
        <div className="mh-vision-icon"><Globe2 size={29} /></div>
        <div className="mh-vision-heading"><span className="mh-section-label"><i /> رؤيتنا ورسالتنا</span><h2>نحو عملٍ مؤسسي<br />يصنع فرقاً حقيقياً.</h2></div>
        <p>نسعى إلى بناء بيئة تجمع المبادرة بالمسؤولية، وتحوّل الأفكار إلى أعمال منظمة ذات أثر إيجابي ومستدام.</p>
      </section>

      <section className="mh-section mh-work" id="initiatives" data-reveal>
        <div className="mh-section-label"><i /> مجالات العمل</div>
        <div className="mh-work-heading"><h2>من الفكرة إلى <em>الأثر</em></h2><p>مسارات نعمل من خلالها على خدمة المجتمع.</p></div>
        <div className="mh-cards">
          {initiatives.map((item) => {
            const Icon = item.icon;
            return <article className="mh-card" key={item.number}>
              <span className="mh-card-number">{item.number}</span>
              <span className="mh-card-icon"><Icon size={25} /></span>
              <h3>{item.title}</h3><p>{item.description}</p>
              <span className="mh-card-line" />
            </article>;
          })}
        </div>
      </section>

      <section className="mh-portal-cta" data-reveal>
        <div className="mh-cta-copy">
          <span className="mh-section-label"><i /> مساحة المنتسبين</span>
          <h2>ملفك المؤسسي،<br /><em>في مكان واحد.</em></h2>
          <p>تابع بياناتك، أكمل ملفك، وارفع مستنداتك لمراجعتها من إدارة المؤسسة ضمن بوابة مخصصة للمنتسبين.</p>
          <a className="mh-button-primary" href="/portal">الدخول إلى البوابة <ArrowLeft size={17} /></a>
        </div>
        <div className="mh-cta-emblem" aria-hidden="true"><ShieldCheck size={78} strokeWidth={1.1} /><span>MITHAQ<br />MEMBERS AREA</span></div>
      </section>

      <footer className="mh-footer" id="contact">
        <a className="mh-brand" href="#"><span className="mh-brand-mark"><Landmark size={23} /></span><span className="mh-brand-text"><b>مؤسسة ميثاق</b><small>MITHAQ FOUNDATION</small></span></a>
        <p>الموقع الرسمي لمؤسسة ميثاق — العراق</p>
        <span>© {new Date().getFullYear()} MITHAQ FOUNDATION</span>
      </footer>
    </main>
  );
}
