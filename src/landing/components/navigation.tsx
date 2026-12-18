import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowUp, Menu, X } from "lucide-react";
import { mapsLink, navigation, site } from "../content/site";
import { Brand, Hours, VisitButton } from "./common";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id));
    const update = () => {
      const visible = sections.filter(el => el && el.getBoundingClientRect().top <= window.innerHeight * .36);
      setActive(visible.at(-1)?.id ?? "beranda");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className="masthead" onKeyDown={e => {
      if (e.key === "Escape" && open) { setOpen(false); menu.current?.focus(); }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="wrap nav-bar" onClick={e => {
        if ((e.target as Element).closest("a,button") !== menu.current) setOpen(false);
      }}>
        <Brand />
        <button ref={menu} className="icon-button menu-toggle" aria-controls="menu" aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav id="menu" aria-label="Utama" className={open ? "open" : ""}>
          {navigation.map(([id, label]) =>
            <a key={id} aria-current={active === id ? "location" : undefined} href={`#${id}`}>{label}</a>
          )}
        </nav>
        <VisitButton intent="order" className="button ink">Pesan Sekarang <ArrowUpRight size={18} aria-hidden /></VisitButton>
      </div>
    </header>
  );
}

export function Footer() {
  return <footer>
    <div className="wrap">
      <div className="footer-grid">
        <div><Brand /><p>Fotokopi, percetakan, dan alat tulis di Grujugan, Bondowoso.</p></div>
        <nav aria-label="Navigasi bawah">{navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div><h3>Lokasi & jam buka</h3><address>{site.address}.</address><Hours /></div>
        <div><h3>Kontak</h3><VisitButton className="footer-link" />
          <a className="footer-link" href={mapsLink} target="_blank" rel="noopener noreferrer">Google Maps <ArrowUpRight size={16} aria-hidden/></a>
        </div>
      </div>
      <svg className="poster" viewBox="0 0 1000 195" aria-label="Mayoka" role="img">
        <text x="500" textAnchor="middle" y="181" textLength="995" lengthAdjust="spacingAndGlyphs" fill="currentColor">MAYOKA</text>
      </svg>
      <div className="copyright"><span>© {site.name}</span><a href="#beranda">Kembali ke atas <ArrowUp size={16} aria-hidden /></a></div>
    </div>
  </footer>;
}
