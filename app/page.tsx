"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, ArrowLeft, Star, Phone, Heart, Stethoscope, Wrench, Utensils, ShoppingBag, CarFront, Sparkles, Store, ShieldCheck, MapPinned } from "lucide-react";

const categories = [
  { name: "أطباء وعيادات", sub: "صحتك أولاً", icon: Stethoscope },
  { name: "صنايعية", sub: "خدمات منزلية", icon: Wrench },
  { name: "مطاعم وكافيهات", sub: "أكل ومشروبات", icon: Utensils },
  { name: "محلات", sub: "تسوق واحتياجات", icon: ShoppingBag },
  { name: "سيارات", sub: "صيانة وقطع غيار", icon: CarFront },
  { name: "خدمات متنوعة", sub: "كل ما تحتاجه", icon: Store }
];

const demoPlaces = [
  { id: 1, name: "مركز النور الطبي", category: "أطباء وعيادات", area: "وسط العياط", desc: "عيادات وتخصصات طبية متعددة", rating: "4.8", icon: "✚", status: "بيانات تجريبية" },
  { id: 2, name: "مطعم البيت المصري", category: "مطاعم وكافيهات", area: "شارع الجمهورية", desc: "وجبات شرقية ومشويات", rating: "4.6", icon: "🍽", status: "بيانات تجريبية" },
  { id: 3, name: "خدمات الصيانة المنزلية", category: "صنايعية", area: "العياط والمناطق المجاورة", desc: "سباكة وكهرباء وصيانة", rating: "4.9", icon: "🔧", status: "بيانات تجريبية" }
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("الكل");
  const filtered = useMemo(() => demoPlaces.filter((place) => {
    const matchesText = (place.name + place.category + place.area + place.desc).includes(query.trim());
    const matchesCategory = activeCategory === "الكل" || place.category === activeCategory;
    return matchesText && matchesCategory;
  }), [query, activeCategory]);

  return (
    <>
      <div className="topbar"><div className="container topbar-inner"><span>دليلك المحلي لخدمات العياط</span><span>قريب منك.. وأسهل في الوصول</span></div></div>
      <header className="nav"><div className="container nav-inner">
        <a className="brand" href="#"><span className="brand-mark">د</span><span>دليل بلدنا</span></a>
        <nav className="nav-links"><a href="#categories">الأقسام</a><a href="#places">استكشف الأماكن</a><a href="#about">عن المنصة</a></nav>
        <div className="nav-actions"><a className="btn btn-outline" href="#places">استكشف الدليل</a><a className="btn btn-primary" href="#about">اعرف المزيد <ArrowLeft size={16}/></a></div>
      </div></header>

      <main>
        <section className="hero"><div className="container hero-grid">
          <div>
            <span className="eyebrow"><MapPin size={14}/> نبدأ من العياط – الجيزة</span>
            <h1>كل خدمات بلدك<br/><span>في مكان واحد.</span></h1>
            <p>دور على دكتور، صنايعي، مطعم أو محل قريب منك. اكتشف الأماكن، شوف تفاصيلها، واتواصل معاها بسهولة.</p>
            <div className="hero-actions"><a className="btn btn-primary" href="#places">ابدأ الاستكشاف <ArrowLeft size={17}/></a><a className="btn btn-outline" href="#categories">تصفح الأقسام</a></div>
            <div className="hero-note">منصة محلية هدفها تسهّل عليك الوصول للخدمة المناسبة في بلدك.</div>
            <div className="search-panel"><div className="search-row">
              <div style={{display:"flex",alignItems:"center",gap:9,flex:1,minWidth:180}}><Search size={19} color="#087f70"/><input className="search-input" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="بتدور على إيه؟ دكتور، مطعم، سباك..." aria-label="ابحث عن خدمة أو مكان"/></div>
              <div className="search-location"><MapPin size={15} style={{display:"inline",verticalAlign:"middle"}}/> العياط</div>
              <button className="btn btn-primary" onClick={()=>document.getElementById("places")?.scrollIntoView({behavior:"smooth"})}>ابحث</button>
            </div></div>
          </div>
          <div className="hero-art">
            <div className="art-top"><span>اكتشف الخدمات القريبة</span><span style={{color:"#087f70",fontSize:11}}>العياط، الجيزة</span></div>
            <div className="map-art" aria-label="تصور توضيحي لخريطة الخدمات">
              <div className="road r1"/><div className="road r2"/><div className="road r3"/>
              <div className="map-search"><Search size={13} style={{display:"inline",verticalAlign:"middle"}}/> ابحث عن خدمة أو مكان قريب منك</div>
              <div className="pin" style={{top:"42%",right:"42%"}}><span>✚</span></div>
              <div className="pin" style={{top:"64%",right:"69%",background:"#d28a28"}}><span>⌂</span></div>
              <div className="pin" style={{top:"24%",right:"72%",background:"#315fba"}}><span>♨</span></div>
              <span className="map-label" style={{top:"18%",right:"13%"}}>وسط البلد</span><span className="map-label" style={{bottom:"13%",right:"40%"}}>العياط</span>
            </div>
            <div className="art-bottom"><div className="mini-stat"><strong>6</strong><small>أقسام رئيسية</small></div><div className="mini-stat"><strong>24/7</strong><small>الدليل متاح دائماً</small></div><div className="mini-stat"><strong>محلي</strong><small>من بلدك ولبلدك</small></div></div>
          </div>
        </div></section>

        <section className="section" id="categories"><div className="container">
          <div className="section-head"><div><h2 className="section-title">تصفح حسب القسم</h2><div className="section-sub">اختار نوع الخدمة اللي محتاجها</div></div><span className="eyebrow">الأقسام الرئيسية</span></div>
          <div className="categories">{categories.map(({name,sub,icon:Icon})=><button key={name} className="category" onClick={()=>{setActiveCategory(name);document.getElementById("places")?.scrollIntoView({behavior:"smooth"})}}><span className="cat-icon"><Icon size={22}/></span><strong>{name}</strong><small>{sub}</small></button>)}</div>
        </div></section>

        <section className="section" id="places"><div className="container">
          <div className="section-head"><div><h2 className="section-title">أماكن وخدمات مقترحة</h2><div className="section-sub">اكتشف خدمات في نطاق العياط</div></div><button className="btn btn-outline" onClick={()=>setActiveCategory("الكل")}>عرض الكل <ArrowLeft size={15}/></button></div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18}}>{["الكل",...categories.map(c=>c.name)].map(c=><button key={c} className={activeCategory===c?"btn btn-primary":"btn btn-outline"} style={{padding:"8px 13px",fontSize:12}} onClick={()=>setActiveCategory(c)}>{c}</button>)}</div>
          <div className="places">{filtered.map(place=><article className="place-card" key={place.id}>
            <div className="place-image"><span>{place.icon}</span><span className="place-tag">{place.status}</span></div>
            <div className="place-body"><h3>{place.name}</h3><p>{place.desc}</p><div className="card-meta"><span><MapPin size={13} style={{display:"inline",verticalAlign:"middle"}}/> {place.area}</span><span className="rating"><Star size={13} fill="currentColor" style={{display:"inline",verticalAlign:"middle"}}/> {place.rating}</span></div>
              <div style={{display:"flex",gap:8,marginTop:14}}><button className="btn btn-primary" style={{flex:1,fontSize:12}} disabled><Phone size={14}/> قريباً: اتصال</button><button className="btn btn-outline" aria-label="إضافة للمفضلة" disabled><Heart size={15}/></button></div>
            </div></article>)}</div>
          {filtered.length===0&&<div style={{textAlign:"center",padding:35,color:"#71817d"}}>مفيش نتائج مطابقة حالياً. جرّب كلمة بحث تانية.</div>}
          <p style={{fontSize:11,color:"#8a9691",marginTop:17}}>تنبيه: الأسماء والأنشطة المعروضة حالياً بيانات تجريبية لتوضيح شكل المنصة، وليست جهات تجارية مؤكدة.</p>
        </div></section>

        <section className="section" id="about"><div className="container"><div className="feature-band"><div><div style={{display:"flex",alignItems:"center",gap:9,fontSize:20,fontWeight:800}}><ShieldCheck/> دليل موثوق ومنظم</div><p>كل نشاط يُضاف ويُراجع من إدارة المنصة قبل ظهوره للجمهور.<br/>هدفنا نبني دليلاً محلياً مفيداً لأهالي العياط.</p></div><a className="btn" style={{background:"#fff",color:"#075f56"}} href="#categories">اكتشف الأقسام <ArrowLeft size={16}/></a></div></div></section>
      </main>
      <footer className="footer"><div className="container footer-inner"><a className="brand" href="#"><span className="brand-mark">د</span><span>دليل بلدنا</span></a><span>© {new Date().getFullYear()} دليل بلدنا – العياط، الجيزة</span><span>كل خدمات بلدك في مكان واحد</span></div></footer>
    </>
  );
}
