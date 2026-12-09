import Link from "next/link";
import { BrandArt, type BrandArtStyle } from "@/components/brand/BrandArt";
import { resolveBrand } from "@/lib/brands";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const dynamic = "force-dynamic";

const STYLES: { key: BrandArtStyle; label: string }[] = [
  { key: "caratula", label: "A · Carátula" },
  { key: "estuche", label: "B · Estuche" },
  { key: "neon", label: "C · Neón" },
  { key: "ui", label: "D · Interfaz" },
];

const DEMO = [
  { slug: "netflix", name: "Netflix Premium", accent: "#E50914", categorySlug: "streaming" },
  { slug: "prime-video", name: "Prime Video", accent: "#00A8E1", categorySlug: "streaming" },
  { slug: "disney-plus", name: "Disney+", accent: "#113CCF", categorySlug: "streaming" },
  { slug: "hbo-max", name: "HBO Max", accent: "#002BE7", categorySlug: "streaming" },
  { slug: "spotify-premium", name: "Spotify Premium", accent: "#1DB954", categorySlug: "musica" },
  { slug: "crunchyroll", name: "Crunchyroll Mega Fan", accent: "#F47521", categorySlug: "anime" },
  { slug: "chatgpt-plus", name: "ChatGPT Plus", accent: "#10A37F", categorySlug: "digital" },
  { slug: "gemini-advanced", name: "Gemini Advanced", accent: "#4285F4", categorySlug: "digital" },
  { slug: "canva-pro", name: "Canva Pro", accent: "#00C4CC", categorySlug: "digital" },
  { slug: "capcut-pro", name: "CapCut Pro", accent: "#111114", categorySlug: "digital" },
  { slug: "gta-6", name: "GTA 6 Deluxe", accent: "#A020F0", categorySlug: "digital" },
  { slug: "iptv-premium", name: "IPTV Premium", accent: "#A020F0", categorySlug: "streaming" },
];

export default async function PreviewImagenesPage({
  searchParams,
}: {
  searchParams: Promise<{ style?: string }>;
}) {
  const { style: raw } = await searchParams;
  const style = STYLES.find((item) => item.key === raw)?.key ?? "caratula";

  return (
    <section className="container-nx py-16">
      <div className="mb-8 flex flex-wrap gap-2">
        {STYLES.map((item) => (
          <Link
            key={item.key}
            href={`/preview/imagenes?style=${item.key}`}
            className={`border px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] ${
              item.key === style ? "border-acid bg-acid text-void" : "border-line text-bone/60"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <SectionHeading
        eyebrow="Imágenes automáticas"
        title={
          <>
            Cada app con su <span className="text-electric">marca</span>.
          </>
        }
        description="La imagen se elige sola según el nombre del producto. Abajo de cada tarjeta aparece la marca detectada."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {DEMO.map((item) => {
          const brand = resolveBrand(item.slug, item.name, item.accent);
          return (
            <article key={item.slug} className="border border-line bg-surface">
              <div className="aspect-[4/3] overflow-hidden border-b border-line">
                <BrandArt
                  slug={item.slug}
                  name={item.name}
                  accent={item.accent}
                  categorySlug={item.categorySlug}
                  style={style}
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-3 py-2">
                <span className="truncate font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/60">
                  {item.name}
                </span>
                <span className="flex shrink-0 items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-bone/30">
                  <span className="h-2 w-2" style={{ background: brand.color }} />
                  {brand.key}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
