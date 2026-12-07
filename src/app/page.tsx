import { ArrowUpRight, CalendarDays, MapPin, Phone, Sparkles, UtensilsCrossed } from "lucide-react";
import { formatPhoneLink, restaurantProfile } from "@/lib/restaurant";
import { supabase } from "@/lib/supabase";
import { Reveal } from "./reveal";
import { ScrollStory } from "./scroll-story";
import { ReservationForm } from "./reservation-form";

const services = [
  { number: "01", title: "Restaurant", text: "Un cadre accueillant pour partager un repas et profiter d’un moment de convivialité.", icon: UtensilsCrossed },
  { number: "02", title: "Cuisine & grillades", text: "Une offre de cuisine locale et internationale à découvrir selon la carte du jour.", icon: Sparkles },
  { number: "03", title: "Événements & traiteur", text: "Un accompagnement pour vos rencontres, réceptions et occasions à célébrer.", icon: CalendarDays },
];
const gallery = [
  { label: "L’art de recevoir", image: "/images/verger-table.webp", className: "gallery-tall" },
  { label: "À partager", image: "/images/verger-cuisine.webp", className: "" },
  { label: "Le plaisir de la table", image: "/images/verger-ambiance.webp", className: "" },
];

export default async function HomePage() {
  const { data: menuItems } = supabase
    ? await supabase.from("menu_items").select("id,name,description,category,price,image_url").eq("is_available", true).order("sort_order", { ascending: true }).limit(12)
    : { data: null };

  return (
    <main>
      <header className="site-header"><div className="container nav">
        <a className="brand" href="#accueil" aria-label="LE VERGER, accueil"><span className="brand-mark">V.</span><span className="brand-copy"><strong>LE VERGER</strong><small>Restaurant · Ngaoundéré</small></span></a>
        <nav className="nav-links" aria-label="Navigation principale"><a href="#maison">La maison</a><a href="#carte">La carte</a><a href="#galerie">Ambiance</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>
        <a className="btn btn-nav" href="#reservation">Réserver <ArrowUpRight size={16}/></a>
      </div></header>

      <ScrollStory />

      <section className="intro-section section" id="maison"><div className="container intro-layout">
        <Reveal><div className="intro-kicker"><span className="eyebrow">Notre maison</span><span className="kicker-line"/></div></Reveal>
        <Reveal delay={100}><div className="intro-copy"><h2 className="display-heading">Plus qu’une table,<br/><em>un lieu de vie.</em></h2><p>Au centre-ville de Ngaoundéré, LE VERGER vous accueille dans un esprit de simplicité, de générosité et de convivialité. Pour un repas, des retrouvailles ou une occasion à célébrer, prenez le temps de savourer l’instant.</p><a className="text-link" href="#contact">Découvrir notre adresse <ArrowUpRight size={16}/></a></div></Reveal>
        <Reveal delay={180}><div className="intro-note"><span className="note-symbol">“</span><p>Les meilleurs souvenirs commencent souvent autour d’une belle table.</p><span className="eyebrow">L’esprit du Verger</span></div></Reveal>
      </div></section>

      <section className="menu-section section" id="carte"><div className="container">
        <Reveal><div className="section-topline"><span className="eyebrow">À table</span><span className="section-index">01 — LA CARTE</span></div><div className="section-heading-row"><h2 className="display-heading">La carte<br/><em>du Verger.</em></h2><p>Des propositions à découvrir sur place. La carte et les tarifs affichés sont ceux validés par l’établissement.</p></div></Reveal>
        {menuItems?.length ? <div className="menu-grid">{menuItems.map((item, index) => <Reveal key={item.id} delay={index * 70}><article className="menu-card"><div className="menu-card-image" style={item.image_url ? { backgroundImage: `url("${item.image_url}")` } : undefined}><span>{String(index + 1).padStart(2, "0")}</span></div><div className="menu-card-body"><span className="eyebrow">{item.category || "À découvrir"}</span><h3>{item.name}</h3>{item.description && <p>{item.description}</p>}{item.price !== null && <strong>{Number(item.price).toLocaleString("fr-FR")} FCFA</strong>}</div></article></Reveal>)}</div> : <Reveal><div className="menu-empty"><div className="empty-mark">V.</div><div><span className="eyebrow">La carte arrive bientôt</span><h3>Les bonnes choses<br/><em>se préparent.</em></h3><p>La carte est en cours de validation. Les plats et leurs tarifs seront publiés ici dès confirmation par l’établissement.</p></div><span className="empty-number">01 / 01</span></div></Reveal>}
      </div></section>

      <section className="gallery-section section" id="galerie"><div className="container">
        <Reveal><div className="section-topline"><span className="eyebrow">L’atmosphère</span><span className="section-index">02 — L’EXPÉRIENCE</span></div><div className="section-heading-row"><h2 className="display-heading">Le plaisir<br/><em>d’être ensemble.</em></h2><p>Un cadre pour ralentir, échanger et profiter pleinement du moment.</p></div></Reveal>
        <div className="gallery-grid">{gallery.map((item,index)=><Reveal key={item.label} delay={index*90} className={item.className}><figure className="gallery-item"><div className="gallery-image" style={{backgroundImage:`url("${item.image}")`}}/><figcaption><span>{item.label}</span><span>0{index+1}</span></figcaption></figure></Reveal>)}</div>
        <p className="image-disclaimer">Visuels d’ambiance illustratifs, à remplacer par les photographies officielles du restaurant.</p>
      </div></section>

      <section className="services-section section" id="services"><div className="container">
        <Reveal><div className="section-topline"><span className="eyebrow">Nos attentions</span><span className="section-index">03 — NOS SERVICES</span></div><div className="section-heading-row"><h2 className="display-heading">À chaque moment,<br/><em>sa place.</em></h2><p>Un accueil pensé pour vos repas, vos rencontres et vos occasions particulières.</p></div></Reveal>
        <div className="services-list">{services.map((item,index)=>{const Icon=item.icon;return <Reveal key={item.number} delay={index*80}><article className="service-row"><span className="service-number">{item.number}</span><div className="service-icon"><Icon size={22} strokeWidth={1.4}/></div><div className="service-copy"><h3>{item.title}</h3><p>{item.text}</p></div><ArrowUpRight className="service-arrow" size={22}/></article></Reveal>})}</div>
      </div></section>

      <section className="reservation-section section" id="reservation"><div className="reservation-backdrop" aria-hidden="true">RÉSERVER</div><div className="container reservation-layout">
        <Reveal><div className="reservation-intro"><span className="eyebrow eyebrow-light">Votre moment au Verger</span><h2 className="display-heading">Votre table<br/><em>vous attend.</em></h2><p>Envoyez une demande de réservation. Notre équipe vous contactera pour confirmer la disponibilité.</p><div className="reservation-direct"><Phone size={17}/><div><small>Une question ? Appelez-nous</small><a href={formatPhoneLink(restaurantProfile.phone)}>{restaurantProfile.phone}</a></div></div></div></Reveal>
        <Reveal delay={140}><div className="booking-panel"><div className="booking-panel-head"><span className="eyebrow eyebrow-light">Réservation</span><span>01 — 03</span></div><ReservationForm/></div></Reveal>
      </div></section>

      <section className="contact-section section" id="contact"><div className="container contact-layout">
        <Reveal><div><span className="eyebrow">Nous trouver</span><h2 className="display-heading">À bientôt<br/><em>au Verger.</em></h2><p className="contact-lead">Nous serons heureux de vous accueillir au cœur de Ngaoundéré.</p><a className="btn btn-primary" href="https://www.google.com/maps/dir/?api=1&destination=7.320592%2C13.5768681" target="_blank" rel="noreferrer">Préparer mon itinéraire <ArrowUpRight size={16}/></a></div></Reveal>
        <Reveal delay={120}><div className="contact-details"><div className="contact-detail"><span className="eyebrow">Adresse</span><strong>{restaurantProfile.address}</strong><small>En face de la Maison Orange</small></div><div className="contact-detail"><span className="eyebrow">Téléphone</span><a href={formatPhoneLink(restaurantProfile.phone)}>{restaurantProfile.phone}</a><small>Contact direct</small></div><div className="contact-detail"><span className="eyebrow">Localisation</span><strong>{restaurantProfile.city}, {restaurantProfile.country}</strong><small>Centre-ville</small></div><div className="contact-landmark"><MapPin size={19}/><span>Centre commercial<br/>Ngaoundéré · Cameroun</span></div><div className="contact-map"><div className="contact-map-heading"><span className="eyebrow">Nous localiser</span><span>Restaurant LE VERGER · Ngaoundéré</span></div><div className="map-frame"><iframe title="Localisation de LE VERGER sur Google Maps" src="https://maps.google.com/maps?q=7.320592%2C13.5768681&z=19&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div><a className="map-open-link" href="https://maps.app.goo.gl/UM1q2R3B4jijnWDf9" target="_blank" rel="noreferrer">Ouvrir dans Google Maps <ArrowUpRight size={15}/></a></div></div></Reveal>
      </div></section>

      <footer className="site-footer"><div className="container"><div className="footer-main"><a className="brand footer-brand" href="#accueil"><span className="brand-mark">V.</span><span className="brand-copy"><strong>LE VERGER</strong><small>Restaurant · Ngaoundéré</small></span></a><p>Le goût du partage,<br/><em>au cœur de Ngaoundéré.</em></p><a className="footer-top" href="#accueil">Retour en haut ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} LE VERGER. Tous droits réservés.</span><span>Centre-ville · Ngaoundéré · Cameroun</span><a href={formatPhoneLink(restaurantProfile.phone)}>{restaurantProfile.phone}</a></div></div></footer>
    </main>
  );
}
