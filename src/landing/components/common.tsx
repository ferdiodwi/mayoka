import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { mapsLink, photos, services, site, type Photo } from "../content/site";

export function Picture({ name, priority = false }: { name: Photo; priority?: boolean }) {
  return <Image src={`/assets/${name}.webp`} alt={photos[name]} fill unoptimized
    loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}
    draggable={false} />;
}

export function Brand() {
  return (
    <a href="#beranda" className="brand" aria-label="Foto Copy Mayoka, beranda">
      <svg viewBox="0 0 46 44" width="42" height="41" fill="currentColor" aria-hidden="true">
        <path d="M0 31 7 27.5 23 35.5 39 27.5 46 31 23 43Z"/>
        <path d="M0 21 7 17.5 23 25.5 39 17.5 46 21 23 33Z"/>
        <path d="M0 11.5 23 0 46 11.5 23 23Z" fill="var(--yellow)"/>
      </svg>
      <span><small>Foto Copy</small>Mayoka</span>
    </a>
  );
}

export function Hours() {
  return <dl className="hours">{site.hours.map(([day, time]) =>
    <div key={day}><dt>{day}</dt><dd>{time}</dd></div>
  )}</dl>;
}

export function MapsButton() {
  return <a className="button ink" href={mapsLink} target="_blank" rel="noopener noreferrer">
    Buka Google Maps <ArrowUpRight size={19} aria-hidden />
  </a>;
}

type Intent = "order" | "stock" | "contact";
const VisitContext = createContext<(intent: Intent) => void>(() => {});

export function VisitButton({ intent = "contact", className = "text-link", children = "Hubungi Kami" }: {
  intent?: Intent; className?: string; children?: ReactNode;
}) {
  const open = useContext(VisitContext);
  if (site.whatsapp) {
    const message = { order: "Saya ingin memesan.", stock: "Saya ingin menanyakan ketersediaan ATK.", contact: "Saya ingin bertanya tentang layanan Mayoka." };
    return <a className={className} href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Halo Mayoka, " + message[intent])}`} target="_blank" rel="noopener noreferrer">{children}</a>;
  }
  return <button className={className} onClick={() => open(intent)} aria-haspopup="dialog">{children}</button>;
}

export function VisitProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [intent, setIntent] = useState<Intent>("order");
  const [selected, setSelected] = useState(0);
  function open(next: Intent) {
    setIntent(next);
    setSelected(next === "stock" ? 2 : 0);
    dialog.current?.showModal();
  }
  return (
    <VisitContext.Provider value={open}>
      {children}
      <dialog ref={dialog} aria-labelledby="visit-title" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="visit">
          <button className="icon-button close" aria-label="Tutup" onClick={() => dialog.current?.close()}><X /></button>
          <p className="eyebrow">Foto Copy Mayoka</p>
          <h2 id="visit-title">{{order: "Pesan di toko", stock: "Cek stok di toko", contact: "Temui kami di toko"}[intent]}</h2>
          {intent === "order" && <label>Pilih layanan
            <select value={selected} onChange={e => setSelected(Number(e.target.value))}>
              {services.map(({label}, index) => <option key={label} value={index}>{label}</option>)}
            </select>
          </label>}
          <p aria-live="polite">{intent === "contact" ? "Silakan datang saat jam buka untuk bertanya tentang layanan, harga, dan waktu pengerjaan." : services[selected].prepare}</p>
          <address>{site.address}.</address>
          <Hours />
          <MapsButton />
        </div>
      </dialog>
    </VisitContext.Provider>
  );
}
