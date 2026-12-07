"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const chapters = [
  {
    number: "01",
    label: "Bienvenue",
    title: <>Le goût du<br /><em>partage.</em></>,
    text: "Au cœur de Ngaoundéré, LE VERGER vous accueille dans une atmosphère chaleureuse, propice aux belles rencontres.",
    image: "/images/verger-ambiance.webp",
    note: "Une adresse au cœur de Ngaoundéré",
  },
  {
    number: "02",
    label: "Cuisine locale",
    title: <>Les saveurs<br /><em>d’ici.</em></>,
    text: "Une cuisine inspirée des goûts et des habitudes de la région, à découvrir à travers la carte proposée par la maison.",
    image: "/images/verger-cuisine.webp",
    note: "La générosité dans chaque assiette",
  },
  {
    number: "03",
    label: "Grillades",
    title: <>Le plaisir<br /><em>du feu.</em></>,
    text: "Pour les amateurs de grillades et de repas généreux, une invitation à prendre le temps et à savourer.",
    image: "/images/verger-grillades.webp",
    note: "Un moment gourmand à partager",
  },
  {
    number: "04",
    label: "Moments partagés",
    title: <>Autour d’une<br /><em>belle table.</em></>,
    text: "Un déjeuner, un dîner ou des retrouvailles : le plaisir est aussi dans les conversations et les souvenirs que l’on crée.",
    image: "/images/verger-table.webp",
    note: "L’art de recevoir",
  },
  {
    number: "05",
    label: "Événements",
    title: <>Vos instants<br /><em>à célébrer.</em></>,
    text: "Pour vos rencontres et occasions particulières, découvrez les possibilités d’accueil et de service traiteur proposées par LE VERGER.",
    image: "/images/verger-evenements.webp",
    note: "Des moments qui comptent",
  },
  {
    number: "06",
    label: "Réservation",
    title: <>Votre table<br /><em>vous attend.</em></>,
    text: "Préparez votre visite ou envoyez une demande de réservation. Notre équipe vous recontactera pour confirmer la disponibilité.",
    image: "/images/verger-dessert.jpg",
    note: "Centre-ville · Ngaoundéré · Cameroun",
  },
];

const ticketItems = [
  "Bienvenue chez LE VERGER",
  "Découvrir la cuisine",
  "Les grillades",
  "Les moments partagés",
  "Vos événements",
];

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const targetProgress = useRef(0);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const distance = Math.max(1, section.offsetHeight - window.innerHeight);
    const rect = section.getBoundingClientRect();
    targetProgress.current = Math.min(1, Math.max(0, -rect.top / distance));
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let current = 0;

    const updateImmediately = () => {
      measure();
      current = targetProgress.current;
      setProgress(current);
      setActive(Math.min(chapters.length - 1, Math.floor(current * chapters.length)));
    };

    if (reducedMotion) {
      updateImmediately();
      window.addEventListener("scroll", updateImmediately, { passive: true });
      window.addEventListener("resize", updateImmediately);
      return () => {
        window.removeEventListener("scroll", updateImmediately);
        window.removeEventListener("resize", updateImmediately);
      };
    }

    const animate = () => {
      const difference = targetProgress.current - current;
      current += difference * 0.16;
      if (Math.abs(difference) < 0.0007) current = targetProgress.current;
      setProgress(current);
      const nextActive = Math.min(chapters.length - 1, Math.floor(current * chapters.length));
      setActive((previous) => previous === nextActive ? previous : nextActive);
      if (Math.abs(targetProgress.current - current) > 0.0007) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    const onScroll = () => {
      measure();
      if (!frame) frame = requestAnimationFrame(animate);
    };

    updateImmediately();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [measure]);

  const jumpTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const distance = section.offsetHeight - window.innerHeight;
    const fraction = index / (chapters.length - 1);
    const top = window.scrollY + section.getBoundingClientRect().top + distance * fraction;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const current = chapters[active];
  const revealedItems = Math.min(ticketItems.length, Math.max(0, Math.floor(progress * 6)));

  return (
    <section className="verger-film" id="accueil" ref={sectionRef} aria-label="Découvrir LE VERGER au fil du défilement">
      <link rel="preload" as="image" href={chapters[0].image} fetchPriority="high" />
      <div className="verger-stage" data-chapter={current.number}>
        <div className="verger-visual" aria-hidden="true">
          {chapters.map((chapter, index) => (
            <div
              key={chapter.number}
              className={`verger-visual-layer ${active === index ? "is-active" : ""}`}
              style={{ backgroundImage: `url("${chapter.image}")` }}
            />
          ))}
          <div className="verger-visual-shade" />
          <div className="verger-watermark">VERGER</div>
        </div>

        <div className="verger-chapter-wrap">
          {chapters.map((chapter, index) => (
            <article className={`verger-chapter ${active === index ? "is-active" : ""}`} key={chapter.number} aria-hidden={active !== index}>
              <span className="eyebrow eyebrow-light"><i /> {chapter.label}</span>
              <h1>{chapter.title}</h1>
              <p>{chapter.text}</p>
              {index === 0 ? (
                <div className="verger-chapter-actions">
                  <a className="verger-action" href="#carte">Découvrir la carte <ArrowRight size={16} /></a>
                  <a className="verger-text-link" href="#maison">Notre maison <ArrowDown size={14} /></a>
                </div>
              ) : index === 5 ? (
                <div className="verger-chapter-actions">
                  <a className="verger-action" href="#reservation">Réserver une table <ArrowUpRight size={16} /></a>
                  <a className="verger-text-link" href="#contact">Nous trouver <MapPin size={14} /></a>
                </div>
              ) : null}
              <div className="verger-chapter-note">{chapter.note}</div>
            </article>
          ))}
        </div>

        <aside className="verger-story-ticket" aria-live="polite">
          <div className="verger-ticket-top"><span>LE VERGER · L’EXPÉRIENCE</span><span>{current.number} / 06</span></div>
          <ol>
            {ticketItems.map((item, index) => (
              <li className={index < revealedItems ? "is-in" : ""} key={item}>
                <span>{item}</span><i />
              </li>
            ))}
          </ol>
          <div className="verger-ticket-bottom"><span>Votre moment commence ici</span><strong>{String(Math.round(progress * 100)).padStart(2, "0")}%</strong></div>
        </aside>

        <nav className="verger-rail" aria-label="Étapes de découverte">
          {chapters.map((chapter, index) => (
            <button key={chapter.number} type="button" className={active === index ? "is-active" : ""} onClick={() => jumpTo(index)} aria-label={`Afficher : ${chapter.label}`} aria-current={active === index ? "step" : undefined}>
              <span>{chapter.label}</span><i />
            </button>
          ))}
        </nav>
        <div className="verger-scroll-cue" style={{ opacity: progress > 0.025 ? 0 : 1 }}>
          <span>Défiler pour découvrir</span><i />
        </div>
        <div className="verger-film-footer"><span>UNE ADRESSE À DÉCOUVRIR</span><span>CENTRE-VILLE · NGAOUNDÉRÉ · CAMEROUN</span></div>
      </div>
    </section>
  );
}
