export type Product = {
  slug: string;
  name: string;
  note: string;
  price: string;
  color: string;
  mark: string;
  text: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "netflix",
    name: "Netflix",
    note: "Series y películas",
    price: "desde $12.900",
    color: "#E50914",
    mark: "N",
    text: "#FFFFFF",
  },
  {
    slug: "disney-plus",
    name: "Disney+",
    note: "Infantil y sagas",
    price: "desde $11.900",
    color: "#113CCF",
    mark: "D+",
    text: "#FFFFFF",
  },
  {
    slug: "max",
    name: "Max",
    note: "HBO y estrenos",
    price: "desde $13.900",
    color: "#002BE7",
    mark: "max",
    text: "#FFFFFF",
  },
  {
    slug: "spotify",
    name: "Spotify",
    note: "Música sin pausas",
    price: "desde $9.900",
    color: "#1DB954",
    mark: "♫",
    text: "#0B0B0B",
  },
  {
    slug: "prime-video",
    name: "Prime Video",
    note: "Cine y deporte",
    price: "desde $8.900",
    color: "#00A8E1",
    mark: "prime",
    text: "#FFFFFF",
  },
  {
    slug: "crunchyroll",
    name: "Crunchyroll",
    note: "Anime al día",
    price: "desde $10.900",
    color: "#F47521",
    mark: "CR",
    text: "#FFFFFF",
  },
];

export const PLANS = [
  {
    name: "1 mes",
    price: "$18.900",
    note: "Para probar",
    perks: ["Activación el mismo día", "Soporte por WhatsApp", "Sin contraseñas"],
  },
  {
    name: "3 meses",
    price: "$49.900",
    note: "El más elegido",
    perks: ["Ahorras 12%", "Prioridad en soporte", "Renovación flexible"],
  },
  {
    name: "6 meses",
    price: "$89.900",
    note: "Mejor precio",
    perks: ["Ahorras 21%", "Gestor dedicado", "Cambio de plan gratis"],
  },
];

export const NAV = ["Planes", "Catálogo", "Cómo funciona", "Marca", "Preguntas"];

export const TRUST = [
  "Pago validado por una persona",
  "Nunca pedimos contraseñas",
  "Soporte real por WhatsApp",
];
