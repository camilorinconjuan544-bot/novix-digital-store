import Link from "next/link";
import { Barcode } from "@/components/nvx/Bits";

type Tone = "paper" | "ink" | "butter";

const TONE_CLASS: Record<Tone, string> = {
  paper: "bg-[#F3EAD8]",
  ink: "bg-[#171310] text-[#F3EAD8]",
  butter: "bg-[#F2C14E]",
};

function Palette({ colors }: { colors: string[] }) {
  return (
    <div className="flex items-center gap-1.5" aria-label="Paleta de color">
      {colors.map((hex) => (
        <span
          key={hex}
          className="h-4 w-4 border border-[#171310]/20"
          style={{ backgroundColor: hex }}
          title={hex}
        />
      ))}
    </div>
  );
}

function SignalMark() {
  return (
    <div className="flex flex-col items-center gap-7 text-center sm:flex-row sm:text-left">
      <div className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full bg-[#2440D8] text-[#F3EAD8] shadow-[0_18px_36px_rgba(23,19,16,0.22)]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity="0.22" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeOpacity="0.34" strokeDasharray="2 3" />
          <path d="M50 4 A46 46 0 0 1 96 50" fill="none" stroke="#F2C14E" strokeWidth="2" />
          <path d="M50 12 A38 38 0 0 1 88 50" fill="none" stroke="#C8552F" strokeWidth="1.5" />
        </svg>
        <span className="ed-serif relative text-[4.6rem] font-black leading-none">N</span>
        <span className="absolute right-4 top-4 h-3 w-3 rounded-full bg-[#C8552F]" />
      </div>
      <div>
        <p className="ed-serif text-[clamp(3.6rem,7vw,5rem)] font-black leading-[0.78] tracking-[-0.07em]">NØVIX</p>
        <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.28em] text-[#6E6559]">Señal humana · Colombia</p>
        <p className="mt-1 font-mono text-[0.52rem] uppercase tracking-[0.22em] text-[#C8552F]">ON AIR · Edición 02</p>
      </div>
    </div>
  );
}

function SealMark() {
  return (
    <div className="flex flex-col items-center gap-6">
      <svg viewBox="0 0 200 200" className="h-48 w-48 text-[#C8552F]" aria-hidden="true">
        <defs>
          <path id="seal-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" fill="none" />
        </defs>
        <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
        <text className="fill-current text-[9px] uppercase tracking-[0.18em]">
          <textPath href="#seal-ring">NØVIX · SEÑAL HUMANA · COLOMBIA · EDICIÓN 02 · </textPath>
        </text>
        <text x="100" y="96" textAnchor="middle" className="ed-serif fill-current text-[48px] font-black">NØ</text>
        <text x="100" y="120" textAnchor="middle" className="fill-current text-[7px] uppercase tracking-[0.32em]">DIGITAL STORE</text>
        <text x="100" y="145" textAnchor="middle" className="fill-current text-[6.5px] uppercase tracking-[0.2em]">2024 · COLOMBIA</text>
      </svg>
      <div className="text-center">
        <p className="ed-serif text-[clamp(3.2rem,6vw,4.4rem)] font-black italic leading-none text-[#F3EAD8]">NØVIX</p>
        <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-[0.3em] text-white/55">Correo humano · respuesta real</p>
      </div>
    </div>
  );
}

function DialMark() {
  return (
    <div className="flex flex-col items-center gap-7 sm:flex-row">
      <div className="h-44 w-44 shrink-0 rounded-[2rem] border-2 border-[#2440D8] bg-[#FBF4E4] p-3 shadow-[8px_8px_0_#2440D8]">
        <div className="flex h-full w-full flex-col rounded-[1.4rem] border border-[#171310]/25 p-3">
          <div className="flex justify-between font-mono text-[0.45rem] uppercase tracking-[0.2em] text-[#6E6559]">
            <span>FM</span>
            <span>AM</span>
          </div>
          <div className="relative flex-1">
            <svg viewBox="0 0 100 100" className="absolute inset-x-0 top-1 h-[78%] w-full" aria-hidden="true">
              <path d="M12 70 A38 38 0 0 1 88 70" fill="none" stroke="#171310" strokeWidth="1.6" />
              {Array.from({ length: 9 }).map((_, index) => (
                <line
                  key={index}
                  x1="50"
                  y1="27"
                  x2="50"
                  y2="33"
                  transform={`rotate(${-135 + index * 33.75} 50 70)`}
                  stroke="#171310"
                  strokeWidth="1.4"
                />
              ))}
              <line x1="50" y1="70" x2="73" y2="34" stroke="#C8552F" strokeWidth="3" strokeLinecap="round" />
              <circle cx="50" cy="70" r="4" fill="#2440D8" />
            </svg>
            <span className="ed-serif absolute inset-x-0 bottom-0 text-center text-[2.6rem] font-black leading-none">NØ</span>
          </div>
          <div className="text-center font-mono text-[0.42rem] uppercase tracking-[0.26em] text-[#6E6559]">SINTONIZA</div>
        </div>
      </div>
      <div>
        <p className="ed text-[clamp(3.2rem,6vw,4.5rem)] font-extrabold leading-[0.82] tracking-[-0.06em]">NØVIX</p>
        <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.26em] text-[#6E6559]">Sintoniza tu señal</p>
        <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.22em] text-[#2440D8]">FM 02 · Colombia</p>
      </div>
    </div>
  );
}

function FileMark() {
  return (
    <div className="w-full max-w-[380px]">
      <div className="relative ml-5 w-28 rounded-t-md border border-b-0 border-[#171310]/30 bg-[#F2C14E] px-2 py-1 font-mono text-[0.45rem] uppercase tracking-[0.16em]">
        NØVIX / 02
      </div>
      <div className="border border-[#171310]/30 bg-[#FBF4E4] p-5 shadow-[7px_7px_0_#C8552F]">
        <div className="flex items-start justify-between gap-3">
          <p className="ed-serif text-[2.8rem] font-black leading-none">NØVIX</p>
          <span className="border-2 border-[#C8552F] px-1.5 py-0.5 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#C8552F]">
            Expediente
          </span>
        </div>
        <p className="mt-1 font-mono text-[0.48rem] uppercase tracking-[0.24em] text-[#6E6559]">Señal humana · Colombia</p>
        <div className="mt-7 flex items-end justify-between gap-4">
          <Barcode className="h-10 text-[#171310]" />
          <span className="font-mono text-[0.5rem] tracking-[0.12em]">NVX-8F2K</span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#171310]/15 pt-2 font-mono text-[0.45rem] uppercase tracking-[0.16em] text-[#6E6559]">
          <span>Digital Store</span>
          <span>2024</span>
        </div>
      </div>
    </div>
  );
}

function ConceptCard({
  index,
  name,
  tagline,
  description,
  mark,
  notes,
  usage,
  palette,
  tone,
}: {
  index: number;
  name: string;
  tagline: string;
  description: string;
  mark: React.ReactNode;
  notes: string[];
  usage: string[];
  palette: string[];
  tone: Tone;
}) {
  return (
    <article className="flex flex-col border border-[#171310]/20 bg-[#FBF4E4]">
      <header className="flex items-center justify-between gap-4 border-b border-[#171310]/15 px-5 py-4">
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#6E6559]">
          0{index} / {tagline}
        </span>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#171310]">{name}</span>
      </header>
      <div className={`flex min-h-[330px] items-center justify-center overflow-hidden px-6 py-9 ${TONE_CLASS[tone]}`}>
        {mark}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="ed-serif text-3xl font-black leading-none">{name}</h2>
          <Palette colors={palette} />
        </div>
        <p className="mt-3 text-[0.86rem] leading-relaxed text-[#6E6559]">{description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {usage.map((item) => (
            <span key={item} className="border border-[#171310]/20 px-2 py-1 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#6E6559]">
              {item}
            </span>
          ))}
        </div>
        <ul className="mt-5 space-y-2 border-t border-[#171310]/15 pt-4 text-[0.78rem] leading-relaxed text-[#171310]">
          {notes.map((note) => (
            <li key={note} className="flex gap-2">
              <span className="text-[#C8552F]">→</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function LogoReferencesPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171310]/15 pb-5">
        <Link href="/" className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#6E6559] transition hover:text-[#171310]">
          ← Volver a la tienda
        </Link>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#6E6559]">
          NØVIX · Edición 02 · Referencias de logo
        </span>
      </header>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#C8552F]">04 rutas / una marca</p>
          <h1 className="ed-serif mt-4 max-w-4xl text-[clamp(3.4rem,8vw,7.5rem)] font-black leading-[0.82] tracking-[-0.06em]">
            Cuatro formas de decir <span className="italic text-[#2440D8]">NØVIX</span>.
          </h1>
        </div>
        <div className="border-l border-[#171310]/15 pl-5 lg:pl-8">
          <p className="text-[0.95rem] leading-relaxed text-[#6E6559]">
            La base que ya tenemos: papel, tinta, cobalto, terracota y mantequilla. Fraunces para la voz,
            DM Sans para la señal y Caveat para el guiño humano. Estas son cuatro rutas de logo, no cuatro
            logos finales.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["#F3EAD8", "#171310", "#2440D8", "#C8552F", "#F2C14E"].map((hex) => (
              <span key={hex} className="flex items-center gap-2 border border-[#171310]/15 px-2 py-1 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#6E6559]">
                <span className="h-2.5 w-2.5 border border-[#171310]/20" style={{ backgroundColor: hex }} />
                {hex}
              </span>
            ))}
          </div>
          <p className="nvx-hand mt-6 text-2xl text-[#C8552F]">la señal no grita: sintoniza.</p>
        </div>
      </section>

      <div className="mt-12 grid gap-6 xl:grid-cols-2">
        <ConceptCard
          index={1}
          name="Señal"
          tagline="Marca principal"
          description="La evolución del isotipo actual: el NØ dentro de una señal que emite. Conserva lo que la gente ya reconoce y le suma el gesto de radio, sin volver al neón."
          mark={<SignalMark />}
          notes={[
            "Es la ruta más segura para no perder reconocimiento.",
            "El punto terracota es el pulso: la parte humana de la señal.",
            "Funciona en header, redes, bolsas y sello de agua.",
          ]}
          usage={["Header", "Redes", "Empaques"]}
          palette={["#2440D8", "#F3EAD8", "#C8552F", "#F2C14E"]}
          tone="paper"
        />
        <ConceptCard
          index={2}
          name="Sello"
          tagline="Sello de confianza"
          description="Un matasellos de correo humano. La marca se vuelve un sello que certifica: alguien revisó, alguien responde, alguien está del otro lado."
          mark={<SealMark />}
          notes={[
            "Ideal para recibos, stickers, historias y empaques.",
            "La tipografía itálica de Fraunces le da el aire de imprenta.",
            "El círculo permite versión en un solo color para sellos reales.",
          ]}
          usage={["Recibos", "Stickers", "Historias"]}
          palette={["#171310", "#C8552F", "#F3EAD8", "#F2C14E"]}
          tone="ink"
        />
        <ConceptCard
          index={3}
          name="Dial"
          tagline="Icono de app"
          description="La marca como objeto: un dial de radio que se sintoniza. Es la versión más geométrica y la que mejor reduce a un favicon o a un icono de app."
          mark={<DialMark />}
          notes={[
            "El NØ vive dentro del dial; la aguja marca la señal.",
            "La mantequilla y el cobalto lo hacen reconocible a 32 px.",
            "Puede tener versión animada: la aguja busca la frecuencia.",
          ]}
          usage={["Favicon", "App icon", "Avatar"]}
          palette={["#F2C14E", "#2440D8", "#FBF4E4", "#C8552F"]}
          tone="butter"
        />
        <ConceptCard
          index={4}
          name="Ficha"
          tagline="Etiqueta y recibo"
          description="La marca como expediente: una ficha con pestaña, código y sello. Conecta directo con el seguimiento y con la idea de que cada pedido tiene un folio real."
          mark={<FileMark />}
          notes={[
            "La pestaña y el código de barras lo hacen físico y verificable.",
            "Perfecta para etiquetas, empaques y la página de pedido.",
            "Puede convivir con la Señal como marca principal.",
          ]}
          usage={["Etiquetas", "Pedidos", "Empaques"]}
          palette={["#FBF4E4", "#171310", "#C8552F", "#F2C14E"]}
          tone="paper"
        />
      </div>

      <section className="mt-12 border border-[#171310]/20 bg-[#FBF4E4] p-6 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#C8552F]">Mi recomendación</p>
            <h2 className="ed-serif mt-3 text-4xl font-black leading-none md:text-5xl">Un sistema, no un solo logo.</h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-[#6E6559]">
              La marca puede tener una firma principal y tres variantes. No hay que elegir una sola: la
              Señal firma, el Dial reduce, el Sello certifica y la Ficha archiva.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["01", "Señal", "Marca principal: header, redes, bolsas."],
              ["03", "Dial", "Favicon, app icon, avatar."],
              ["02", "Sello", "Sello de confianza: recibos, stickers, historias."],
              ["04", "Ficha", "Etiquetas, expedientes, empaques."],
            ].map(([number, name, text]) => (
              <div key={name} className="border border-[#171310]/15 bg-[#F3EAD8] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[0.55rem] tracking-[0.16em] text-[#C8552F]">{number}</span>
                  <span className="ed-serif text-xl font-black">{name}</span>
                </div>
                <p className="mt-2 text-[0.76rem] leading-relaxed text-[#6E6559]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#171310]/15 pt-5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#6E6559]">
        <span>NØVIX · Referencias de logo · Edición 02</span>
        <span>Estas son rutas, no el logo final.</span>
      </footer>
    </main>
  );
}
