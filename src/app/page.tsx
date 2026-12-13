"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ShieldCheck, Users, HeartHandshake, Landmark, Menu, X, ChevronLeft, LockKeyhole, FileCheck2, Globe2 } from "lucide-react";

const links = [{label:"عن المؤسسة",href:"#about"},{label:"الرؤية والرسالة",href:"#vision"},{label:"المبادرات",href:"#initiatives"},{label:"الأخبار",href:"#news"},{label:"تواصل معنا",href:"#contact"}];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll(".hero-copy, .hero-art, .hero-index, .trust-strip, .section, .vision, .portal-banner, footer, .cards article");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) { targets.forEach((el) => el.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <main>
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark"><Landmark size={25}/></span><span><b>مؤسسة ميثاق</b><small>MITHAQ FOUNDATION</small></span></a>
      <nav className={menuOpen ? "nav open" : "nav"} aria-label="القائمة الرئيسية">
        <details className="nav-dropdown"><summary>المؤسسة <span className="dropdown-chevron">⌄</span></summary><div className="dropdown-panel">{links.slice(0,3).map(l=><a key={l.href} href={l.href} onClick={()=>setMenuOpen(false)}>{l.label}</a>)}</div></details>
        <a href="#initiatives" onClick={()=>setMenuOpen(false)}>مجالات العمل</a>
        <a href="#contact" onClick={()=>setMenuOpen(false)}>تواصل معنا</a>
      </nav>
      <a className="portal-link" href="/portal"><LockKeyhole size={16}/> بوابة المنتسبين <ArrowLeft size={16}/></a>
      <button className="menu-toggle" aria-label="القائمة" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero">
      <div className="hero-glow"/>
      <div className="hero-copy">
        <div className="eyebrow"><span/> مؤسسة ميثاق — العراق</div>
        <h1>نعمل من أجل<br/><em>مجتمعٍ أقوى</em></h1>
        <p>مؤسسة تجمع الطاقات وتدعم المبادرات، وتعمل بروح المسؤولية والشراكة لخدمة المجتمع وصناعة أثر مستدام.</p>
        <div className="hero-actions"><a className="btn-primary" href="#about">اكتشف المؤسسة <ArrowLeft size={18}/></a><a className="btn-quiet" href="/portal">دخول المنتسبين <ChevronLeft size={17}/></a></div>
        <div className="hero-note"><ShieldCheck size={17}/> بوابة داخلية محمية للمنتسبين والإدارة</div>
      </div>
      <div className="hero-art" aria-label="رمز بصري لمؤسسة ميثاق"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="seal"><Landmark size={66} strokeWidth={1.15}/><span>مِيثَاق</span><small>FOUNDATION</small></div><div className="float-card card-a"><Users size={18}/><span>طاقات تصنع الفرق</span></div><div className="float-card card-b"><HeartHandshake size={18}/><span>أثر يمتد للمجتمع</span></div></div>
      <div className="hero-index">01 <span/> 04</div>
    </section>

    <section className="trust-strip"><div><b>رؤية واضحة</b><span>أهداف تصنع مستقبلاً أفضل</span></div><div><b>عمل مؤسسي</b><span>تنظيم ومسؤولية وشفافية</span></div><div><b>شراكة مجتمعية</b><span>التعاون أساس الإنجاز</span></div></section>

    <section className="section about" id="about"><div className="section-kicker">من نحن</div><div className="section-grid"><h2>ميثاق يجمعنا<br/><em>والعمل يوحّدنا.</em></h2><div><p>مساحة مؤسسية للعمل المشترك، وتطوير المبادرات، وتمكين الأفراد من المساهمة في خدمة المجتمع.</p><p className="muted">سيتم تحديث هذا القسم بمعلومات المؤسسة المعتمدة ورسالتها الرسمية بعد تزويدنا بالنصوص والبيانات.</p></div></div></section>

    <section className="vision" id="vision"><div className="vision-icon"><Globe2 size={27}/></div><div><div className="section-kicker">رؤيتنا ورسالتنا</div><h2>نحو عملٍ مؤسسي<br/>يصنع فرقاً حقيقياً.</h2></div><p>نؤمن بأن التنظيم، والعمل الجماعي، والمسؤولية المجتمعية تشكّل أساس المبادرات الناجحة والأثر المستدام.</p></section>

    <section className="section" id="initiatives"><div className="section-kicker">مساحات العمل</div><div className="section-heading"><h2>من الفكرة إلى <em>الأثر</em></h2><p>مجالات قابلة للتحديث من لوحة الإدارة.</p></div><div className="cards"><article><span>01</span><HeartHandshake/><h3>المبادرات المجتمعية</h3><p>برامج وأنشطة تخدم المجتمع وتدعم المشاركة الفاعلة.</p></article><article><span>02</span><Users/><h3>تمكين الطاقات</h3><p>تنظيم الجهود وتطوير قدرات المنتسبين والمتطوعين.</p></article><article><span>03</span><FileCheck2/><h3>العمل المؤسسي</h3><p>إجراءات واضحة وبيانات منظمة ومتابعة مسؤولة.</p></article></div></section>

    <section className="portal-banner"><div><div className="section-kicker">مساحة المنتسبين</div><h2>ملفك المؤسسي،<br/><em>في مكان واحد.</em></h2><p>تابع بياناتك، أكمل ملفك، وارفع مستنداتك بأمان لمراجعتها من الإدارة.</p><a className="btn-primary" href="/portal">الدخول إلى البوابة <ArrowLeft size={18}/></a></div><div className="banner-shield"><ShieldCheck size={116} strokeWidth={1}/><span>PRIVATE<br/>MEMBERS AREA</span></div></section>

    <footer id="contact"><a className="brand" href="#"><span className="brand-mark"><Landmark size={23}/></span><span><b>مؤسسة ميثاق</b><small>MITHAQ FOUNDATION</small></span></a><p>موقع المؤسسة الرسمي — العراق</p><span>© {new Date().getFullYear()} MITHAQ FOUNDATION</span></footer>
  </main>;
}
