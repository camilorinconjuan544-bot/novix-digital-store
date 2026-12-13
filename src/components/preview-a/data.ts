export type MockProduct = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  tagline: string;
  price: number;
  comparePrice?: number;
  duration: string;
  modality: string;
  accent: string;
  art: string;
  featured?: boolean;
};

export const MOCK_PRODUCTS: MockProduct[] = [
  {
    slug: "netflix",
    name: "Netflix",
    category: "Streaming",
    categorySlug: "streaming",
    tagline: "Series, películas y documentales.",
    price: 4200000,
    comparePrice: 5200000,
    duration: "30 días",
    modality: "Activación en tu cuenta",
    accent: "#E50914",
    art: "neon",
    featured: true,
  },
  {
    slug: "disney-plus",
    name: "Disney+",
    category: "Streaming",
    categorySlug: "streaming",
    tagline: "Disney, Pixar, Marvel y Star Wars.",
    price: 3200000,
    duration: "30 días",
    modality: "Activación en tu cuenta",
    accent: "#113CCF",
    art: "neon",
  },
  {
    slug: "hbo-max",
    name: "HBO Max",
    category: "Streaming",
    categorySlug: "streaming",
    tagline: "HBO, Warner y DC en un solo lugar.",
    price: 2800000,
    comparePrice: 3500000,
    duration: "30 días",
    modality: "Activación en tu cuenta",
    accent: "#5B0EE6",
    art: "neon",
  },
  {
    slug: "prime-video",
    name: "Prime Video",
    category: "Streaming",
    categorySlug: "streaming",
    tagline: "Cine, series y deporte en vivo.",
    price: 2000000,
    comparePrice: 2500000,
    duration: "30 días",
    modality: "Activación en tu cuenta",
    accent: "#00A8E1",
    art: "neon",
  },
  {
    slug: "spotify-premium",
    name: "Spotify Premium",
    category: "Música",
    categorySlug: "musica",
    tagline: "Música sin anuncios y sin límites.",
    price: 2200000,
    comparePrice: 2590000,
    duration: "30 días",
    modality: "Activación en tu cuenta",
    accent: "#1DB954",
    art: "neon",
  },
  {
    slug: "crunchyroll",
    name: "Crunchyroll Mega Fan",
    category: "Anime",
    categorySlug: "anime",
    tagline: "Anime simulcast y catálogo completo.",
    price: 1800000,
    comparePrice: 2300000,
    duration: "30 días",
    modality: "Activación en tu cuenta",
    accent: "#F47521",
    art: "neon",
  },
];
