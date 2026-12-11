
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const verifyPrices = process.argv.includes("--verify-prices");

type SeedProduct = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  modality: string;
  duration: string;
  conditions: string;
  price: number;
  comparePrice?: number;
  availability?: string;
  badge?: string;
  accent: string;
  art: string;
  featured?: boolean;
};

const categories = [
  {
    slug: "streaming",
    name: "Streaming",
    tagline: "Series, estrenos y deporte en un solo lugar.",
    description:
      "Planes y activaciones de las plataformas de video que más se ven. Elige tu servicio, revisa la modalidad y confirma la disponibilidad con el equipo NØVIX.",
    accent: "#A020F0",
    art: "stream",
    sortOrder: 1,
  },
  {
    slug: "musica",
    name: "Música",
    tagline: "Audio sin anuncios, sin pausas.",
    description:
      "Suscripciones de música y video para escuchar completo, descargar y compartir. Activación sobre tu propia cuenta, sin compartir contraseñas.",
    accent: "#00D9FF",
    art: "wave",
    sortOrder: 2,
  },
  {
    slug: "anime",
    name: "Anime",
    tagline: "Temporadas completas, subtítulos y doblaje.",
    description:
      "Acceso a catálogos de anime con simulcast. Revisa la modalidad de activación y las condiciones antes de comprar.",
    accent: "#B7FF00",
    art: "ink",
    sortOrder: 3,
  },
  {
    slug: "digital",
    name: "Digital",
    tagline: "Herramientas que te hacen producir más.",
    description:
      "Licencias y suscripciones de herramientas digitales, IA y productividad. Cada ficha describe el alcance real del servicio.",
    accent: "#F5F3EE",
    art: "circuit",
    sortOrder: 4,
  },
];

const products: SeedProduct[] = [
  {
    slug: "netflix",
    name: "Netflix",
    category: "streaming",
    tagline: "El catálogo más grande del streaming.",
    description:
      "Activación de plan Netflix sobre una cuenta del cliente. Series originales, películas y documentales en HD o 4K según el plan que confirmes con el equipo.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "El servicio se activa sobre una cuenta del cliente. NØVIX no solicita ni almacena contraseñas. Sujeto a los Términos de Uso y a la disponibilidad de planes de Netflix.",
    price: 4200000,
    comparePrice: 5200000,
    availability: "available",
    badge: "Más vendido",
    accent: "#E50914",
    art: "grid",
    featured: true,
  },
  {
    slug: "prime-video",
    name: "Prime Video",
    category: "streaming",
    tagline: "Cine, series y deporte en vivo.",
    description:
      "Plan Prime Video con acceso a originales, estrenos de cine y eventos deportivos. Compatible con TV, móvil, tablet y navegador.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "Requiere una cuenta de Amazon activa del cliente. La disponibilidad de contenido depende de la región configurada en la cuenta.",
    price: 2000000,
    comparePrice: 2500000,
    availability: "available",
    accent: "#00A8E1",
    art: "scan",
    featured: true,
  },
  {
    slug: "disney-plus",
    name: "Disney+",
    category: "streaming",
    tagline: "Disney, Pixar, Marvel y Star Wars.",
    description:
      "Suscripción a Disney+ con perfiles para toda la familia. Incluye contenido de Star y estrenos exclusivos según el plan vigente.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "Se activa sobre la cuenta del cliente. El catálogo y la calidad de video dependen del plan contratado y de la región.",
    price: 3200000,
    availability: "available",
    accent: "#1F80E0",
    art: "prism",
    featured: true,
  },
  {
    slug: "hbo-max",
    name: "HBO Max",
    category: "streaming",
    tagline: "HBO, Warner y DC sin cortes.",
    description:
      "Acceso a HBO Max con series premium, cine de Warner Bros. y contenido de DC. Calidad hasta 4K si el plan lo permite.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "Activación sobre cuenta del cliente. La calidad de transmisión depende del plan y de la conexión del usuario.",
    price: 2800000,
    comparePrice: 3500000,
    availability: "limited",
    badge: "Cupo limitado",
    accent: "#8B2BE2",
    art: "orb",
    featured: true,
  },
  {
    slug: "paramount-plus",
    name: "Paramount+",
    category: "streaming",
    tagline: "Deportes, cine y series originales.",
    description:
      "Plan Paramount+ con ligas deportivas, películas de estreno y series exclusivas. Disponible en móvil, web y Smart TV.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "Requiere cuenta Paramount+ del cliente. Algunos eventos deportivos se transmiten solo en regiones específicas.",
    price: 2000000,
    availability: "available",
    accent: "#0064FF",
    art: "signal",
  },
  {
    slug: "vix-premium",
    name: "ViX Premium",
    category: "streaming",
    tagline: "Todo el contenido en español.",
    description:
      "Suscripción ViX Premium con novelas, deportes y cine en español, además del catálogo gratuito ampliado.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "Disponible para cuentas ViX. El catálogo puede variar por país y por acuerdos de distribución vigentes.",
    price: 1800000,
    availability: "available",
    accent: "#FF5A1F",
    art: "tower",
  },
  {
    slug: "spotify-premium",
    name: "Spotify Premium",
    category: "musica",
    tagline: "Música sin anuncios, descargas offline.",
    description:
      "Plan individual de Spotify Premium: audio de alta calidad, reproducción sin conexión y control total de la reproducción.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "Se aplica sobre la cuenta Spotify del cliente. No se comparten cuentas ni credenciales entre usuarios.",
    price: 2200000,
    comparePrice: 2590000,
    availability: "available",
    badge: "Popular",
    accent: "#1DB954",
    art: "wave",
    featured: true,
  },
  {
    slug: "youtube-premium",
    name: "YouTube Premium",
    category: "musica",
    tagline: "Video y música sin interrupciones.",
    description:
      "YouTube Premium con reproducción sin anuncios, reproducción en segundo plano y descargas para ver sin conexión.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "Requiere una cuenta de Google del cliente. Las funciones disponibles dependen del dispositivo y de la región.",
    price: 2400000,
    availability: "available",
    accent: "#FF0033",
    art: "scan",
  },
  {
    slug: "crunchyroll",
    name: "Crunchyroll Mega Fan",
    category: "anime",
    tagline: "Simulcast y catálogo completo.",
    description:
      "Suscripción Mega Fan con simulcast de temporada, catálogo completo, descargas offline y hasta cuatro dispositivos en simultáneo.",
    modality: "Activación en tu cuenta",
    duration: "30 días",
    conditions:
      "Activación sobre cuenta Crunchyroll del cliente. El simulcast depende del calendario de estrenos de cada temporada.",
    price: 1800000,
    comparePrice: 2300000,
    availability: "available",
    accent: "#F47521",
    art: "ink",
    featured: true,
  },
  {
    slug: "chatgpt-plus",
    name: "ChatGPT Plus",
    category: "digital",
    tagline: "El modelo premium para trabajar y crear.",
    description:
      "Licencia mensual de ChatGPT Plus con acceso a los modelos avanzados, herramientas de análisis y generación de contenido.",
    modality: "Licencia a tu nombre",
    duration: "30 días",
    conditions:
      "La licencia se asigna a la cuenta del cliente. NØVIX no accede a las conversaciones ni a los datos del usuario. Sujeto a las políticas de OpenAI.",
    price: 9500000,
    availability: "on_request",
    badge: "Bajo pedido",
    accent: "#10A37F",
    art: "circuit",
    featured: true,
  },
];

const combos = [
  {
    slug: "novix-duo",
    name: "NØVIX DUO",
    tagline: "Dos plataformas. Un solo pago.",
    description:
      "Combina una plataforma de streaming con una de música. El ahorro se calcula sobre los precios de referencia publicados y se confirma al momento de la compra.",
    productSlugs: JSON.stringify(["netflix", "spotify-premium"]),
    discountPercent: 12,
    accent: "#A020F0",
    art: "stack",
    sortOrder: 1,
  },
  {
    slug: "novix-triple",
    name: "NØVIX TRIPLE",
    tagline: "Streaming, música y anime.",
    description:
      "Tres servicios en un mismo pedido: entretenimiento para ver, escuchar y maratonear. Sujeto a disponibilidad de cada plataforma.",
    productSlugs: JSON.stringify(["netflix", "spotify-premium", "crunchyroll"]),
    discountPercent: 15,
    accent: "#00D9FF",
    art: "trio",
    sortOrder: 2,
  },
  {
    slug: "novix-max",
    name: "NØVIX MAX",
    tagline: "El ecosistema completo.",
    description:
      "Cuatro servicios: dos plataformas de video, música y anime. El paquete con mayor ahorro del catálogo, con seguimiento personalizado de cada activación.",
    productSlugs: JSON.stringify(["netflix", "disney-plus", "spotify-premium", "crunchyroll"]),
    discountPercent: 20,
    accent: "#B7FF00",
    art: "burst",
    sortOrder: 3,
  },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { ...category },
      create: { ...category },
    });
  }

  for (const [index, product] of products.entries()) {
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: product.category },
    });
    const data = {
      slug: product.slug,
      name: product.name,
      categoryId: category.id,
      tagline: product.tagline,
      description: product.description,
      modality: product.modality,
      duration: product.duration,
      conditions: product.conditions,
      price: product.price,
      comparePrice: product.comparePrice ?? null,
      currency: "COP",
      availability: product.availability ?? "available",
      badge: product.badge ?? null,
      accent: product.accent,
      art: product.art,
      featured: product.featured ?? false,
      active: true,
      priceVerified: verifyPrices,
      sortOrder: index + 1,
    };
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: data,
      create: data,
    });
  }

  for (const combo of combos) {
    await prisma.combo.upsert({
      where: { slug: combo.slug },
      update: { ...combo },
      create: { ...combo },
    });
  }

  const email = (process.env.SEED_ADMIN_EMAIL || "admin@novix.store").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "";
  if (password.length < 10) {
    console.warn("SEED_ADMIN_PASSWORD no definido o demasiado corto: no se creó el administrador.");
  } else {
    const existing = await prisma.adminUser.findUnique({ where: { email } });
    if (existing) {
      console.log(`Administrador existente: ${email} (sin cambios)`);
    } else {
      await prisma.adminUser.create({
        data: {
          email,
          name: process.env.SEED_ADMIN_NAME || "NØVIX Owner",
          passwordHash: await bcrypt.hash(password, 12),
          role: "owner",
        },
      });
      console.log(`Administrador creado: ${email}`);
    }
  }

  const settings = [
    { key: "store.whatsapp", value: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "" },
    { key: "store.email", value: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "" },
    { key: "store.pricesVerified", value: String(verifyPrices) },
  ];
  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }

  console.log(
    `Seed listo: ${categories.length} categorías, ${products.length} productos, ${combos.length} combos.`,
  );
  console.log(
    verifyPrices
      ? "Precios marcados como verificados."
      : "Precios marcados como REFERENCIA. Verifícalos en el panel antes de publicar.",
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
