import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Foto Copy Mayoka | Fotokopi, Percetakan & ATK di Grujugan",
  description: "Layanan fotokopi, print dokumen, dan alat tulis di Dadapan, Grujugan, Bondowoso. Temukan layanan, jam buka, dan petunjuk jalan ke Foto Copy Mayoka.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
