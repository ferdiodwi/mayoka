import { ArrowDown, ArrowLeft, ArrowRight, MapPin, Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { photos, questions, services, type Photo, type Slide } from "../content/site";
import { Picture, VisitButton } from "./common";

function Controls({ label, move, start, end }: {
  label: string; move: (direction: number) => void; start?: boolean; end?: boolean;
}) {
  return <div className="controls">
    <button className="icon-button" aria-label={label + " sebelumnya"} disabled={start} onClick={() => move(-1)}><ArrowLeft /></button>
    <button className="icon-button" aria-label={label + " berikutnya"} disabled={end} onClick={() => move(1)}><ArrowRight /></button>
  </div>;
}

function Crossfade({ images, active, hero = false }: { images: readonly Photo[]; active: number; hero?: boolean }) {
  return <div className="crossfade" role="img" aria-label={photos[images[active]]}>
    {images.map((name, index) =>
      <div key={name} className={index === active ? "visible-photo" : ""} aria-hidden>
        <Picture name={name} priority={hero && !index} />
      </div>
    )}
  </div>;
}

const covers = ["cetak", "alat-tulis", "fotokopi"] as const;

export function Hero() {
  const [slide, setSlide] = useState(0);
  return <section className="wrap hero grid-page" id="beranda" aria-labelledby="headline">
    <div className="lead">
      <p className="eyebrow place"><MapPin size={16} strokeWidth={2} aria-hidden /> Grujugan, Bondowoso</p>
      <h1 id="headline">
        <span>Semua Kebutuhan </span>
        <span><em>Cetak<svg aria-hidden viewBox="0 0 244 21" preserveAspectRatio="none">
          <path fill="currentColor" d="M1 12Q88 -3 196 3L243 9L238 10L244 13Q145 7 55 16L4 21L7 17L0 17Z"/>
        </svg></em>, Dalam </span>
        <span>Satu Tempat.</span>
      </h1>
      <p className="intro">Layanan fotokopi, percetakan, dan alat tulis untuk kebutuhan sekolah, pekerjaan, bisnis, dan sehari-hari.</p>
      <div className="actions">
        <a className="button yellow" href="#layanan">Lihat Layanan <ArrowDown size={19} aria-hidden /></a>
        <a className="button bordered" href="#kontak"><MapPin size={18} aria-hidden /> Lokasi Kami</a>
      </div>
    </div>
    <div className="cover" role="group" aria-label="Ilustrasi layanan">
      <Crossfade images={covers} active={slide} hero />
      <div className="cover-nav">
        <span className="count" aria-live="polite"><span className="reader-text">{photos[covers[slide]]}, gambar </span>0{slide+1}<i/><span className="reader-text"> dari </span>0{covers.length}</span>
        <Controls label="Gambar" move={d => setSlide((slide + d + covers.length) % covers.length)} />
      </div>
    </div>
  </section>;
}

function Disclosure({ id, title, children, number, expanded, change }: {
  id: string; title: string; children: ReactNode; number?: number; expanded: boolean; change: () => void;
}) {
  return <div className="disclosure">
    <h3><button aria-expanded={expanded} aria-controls={id} onClick={change}>
      {number && <span className="number">0{number}</span>}
      {title}
      {expanded ? <Minus aria-hidden /> : <Plus aria-hidden />}
    </button></h3>
    <div className="panel" id={id} aria-hidden={!expanded}><div><p>{children}</p></div></div>
  </div>;
}

export function Services() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  return <section className="band services" id="layanan">
    <div className="wrap">
      <p className="eyebrow tag">Layanan Kami</p>
      <h2 data-reveal>Solusi untuk<br/> Setiap Kebutuhan Cetak.</h2>
      <div className="grid-page service-layout">
        <div className="service-image" data-reveal>
          <Crossfade images={services.map(item => item.image)} active={active} />
        </div>
        <div className="list">{services.map(({label, description}, i) =>
          <Disclosure title={label} id={`service-${i}`} key={label} number={i+1} expanded={expanded && active === i}
            change={() => { setActive(i); setExpanded(active !== i || !expanded); }}>
            {description}
          </Disclosure>
        )}</div>
      </div>
    </div>
  </section>;
}

export function FAQ() {
  const [active, setActive] = useState(-1);
  return <section className="wrap band grid-page faq" id="faq">
    <div>
      <p className="eyebrow tag">Tanya Jawab</p>
      <h2 data-reveal>Yang Sering<br/> Ditanyakan.</h2>
      <VisitButton />
    </div>
    <div className="list">{questions.map(([question, answer], i) =>
      <Disclosure title={question} key={question} id={`faq-${i}`} expanded={active === i} change={() => setActive(active === i ? -1 : i)}>
        {answer}
      </Disclosure>
    )}</div>
  </section>;
}

export function Carousel({ items, title, category, id, children }: {
  items: Slide[]; title: ReactNode; category: string; id: string; children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ start: number; left: number } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current!;
    const measure = () => {
      const start = el.scrollLeft <= 1;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure);
    return () => { observer.disconnect(); el.removeEventListener("scroll", measure); };
  }, []);

  function move(direction: number) {
    const el = track.current!;
    const starts = Array.from(el.children, child => (child as HTMLElement).offsetLeft);
    const next = direction > 0 ? starts.find(x => x > el.scrollLeft + 2) : starts.reverse().find(x => x < el.scrollLeft - 2);
    el.scrollTo({ left: next ?? 0 });
  }

  return <section className={`band ${id}`} id={id}>
    <div className="wrap">
      <div className="slider-head">
        <div><p className="eyebrow tag">{category}</p><h2 data-reveal>{title}</h2></div>
        <Controls label={category} move={move} {...edges} />
      </div>
      <div className="track" role="region" aria-label={category} tabIndex={0} ref={track}
        onPointerDown={e => {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          const el = e.currentTarget;
          drag.current = { start: e.clientX, left: el.scrollLeft };
          el.setPointerCapture(e.pointerId);
          el.classList.add("dragging");
        }}
        onPointerMove={e => {
          if (drag.current) e.currentTarget.scrollLeft = drag.current.left + drag.current.start - e.clientX;
        }}
        onLostPointerCapture={e => {
          e.currentTarget.classList.remove("dragging");
          drag.current = null;
        }}>
        {items.map(({image, label}) => <figure key={image}>
          <div className="zoom"><Picture name={image}/></div>
          <figcaption>{label}</figcaption>
        </figure>)}
      </div>
      {children}
    </div>
  </section>;
}
