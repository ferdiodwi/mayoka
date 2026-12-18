"use client";

import { useRef } from "react";
import { MapPin } from "lucide-react";
import { gallery, mapEmbed, products, site, steps } from "./content/site";
import { usePageMotion } from "./gsap/use-page-motion";
import { Header, Footer } from "./components/navigation";
import { FAQ, Services, Carousel, Hero } from "./components/showcase";
import { Hours, MapsButton, Picture, VisitButton, VisitProvider } from "./components/common";
import "./styles.css";

function About() {
  return <section id="tentang" className="band about">
    <div className="wrap grid-page">
      <figure data-reveal><div><Picture name="ruang" /></div><figcaption>Ilustrasi ruang fotokopi</figcaption></figure>
      <div className="story">
        <p className="eyebrow tag">Tentang Kami</p>
        <h2 data-reveal>Lebih dari Sekadar Tempat Fotokopi.</h2>
        <p>Di Foto Copy Mayoka, warga Grujugan dan sekitarnya bisa menggandakan dokumen, mencetak tugas atau laporan, dan mencari alat tulis dalam satu kunjungan.</p>
        <p className="location"><MapPin size={18} aria-hidden /> Grujugan, Bondowoso, Jawa Timur</p>
        <VisitButton className="button yellow" />
      </div>
    </div>
  </section>;
}

function Portfolio() {
  return <section className="band portfolio wrap grid-page">
    <div>
      <p className="eyebrow tag">Contoh Cetakan</p>
      <h2 data-reveal>Dari File<br/> Menjadi Karya.</h2>
      <figure data-reveal><div className="zoom"><Picture name="warna"/></div>
        <figcaption>Detail warna pada kertas</figcaption>
      </figure>
    </div>
    <figure data-reveal><div className="zoom"><Picture name="sampul"/></div>
      <figcaption>Ilustrasi sampul dokumen</figcaption>
    </figure>
  </section>;
}

function Ordering() {
  return <section className="band order">
    <div className="wrap">
      <p className="eyebrow tag">Cara Pesan</p>
      <h2 data-reveal>Cetak Jadi Lebih Mudah.</h2>
      <ol>{steps.map(([title, description], i) => <li key={title}>
        <span aria-hidden>0{i+1}</span>
        <div><h3>{title}</h3><p>{description}</p></div>
      </li>)}</ol>
    </div>
  </section>;
}

function Contact() {
  return <section id="kontak" className="band contact">
    <div className="wrap grid-page">
      <div>
        <p className="eyebrow">Kontak & Lokasi</p>
        <h2 data-reveal>Siap untuk Mencetak?</h2>
        <h3>{site.name}</h3>
        <address>{site.address}.</address>
        <Hours />
        <div className="actions"><MapsButton /><VisitButton className="button bordered" /></div>
      </div>
      <iframe loading="lazy" title="Pencarian Foto Copy Mayoka di Google Maps" src={mapEmbed}
        referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  </section>;
}

export function Landing() {
  const rootRef = useRef<HTMLElement>(null);
  usePageMotion(rootRef);
  return (
    <VisitProvider>
      <a className="skip" href="#main-content">Langsung ke konten</a>
      <Header />
      <main ref={rootRef} id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <About />
        <Carousel items={products} category="Produk ATK" title="Lengkapi Kebutuhan Anda." id="produk">
          <div className="stock">
            <p>Pilihan produk dan stok bisa berubah. Cek ketersediaan di toko.</p>
            <VisitButton intent="stock">Tanyakan Ketersediaan</VisitButton>
          </div>
        </Carousel>
        <Portfolio />
        <Ordering />
        <Carousel items={gallery} category="Galeri" title="Di Balik Setiap Lembar." id="galeri">
          <p className="note">Gambar di halaman ini merupakan ilustrasi, termasuk contoh cetakan dan suasana toko.</p>
        </Carousel>
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </VisitProvider>
  );
}
