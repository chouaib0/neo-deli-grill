// Verified business data for Neo Deli Grill (public sources, Dec 2026 research)
export const BIZ = {
  name: "Neo Deli Grill",
  address: "215 Boulevard d'Anfa, Casablanca",
  addressShort: "215 Bd d'Anfa",
  phoneDisplay: "+212 650 63 05 45",
  phoneHref: "tel:+212650630545",
  whatsapp: "https://wa.me/212650630545",
  instagramHandle: "@neodeligrill",
  instagram: "https://www.instagram.com/neodeligrill/",
  rating: 4.8,
  reviews: 1651,
  placeId: "ChIJn95mLj_Tpw0RBzEVokzuuWc",
  maps: "https://www.google.com/maps/search/?api=1&query=Neo%20Deli%20Grill%20215%20Boulevard%20d%27Anfa%20Casablanca",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Neo%20Deli%20Grill%2C%20215%20Boulevard%20d%27Anfa%2C%20Casablanca&destination_place_id=ChIJn95mLj_Tpw0RBzEVokzuuWc",
  reviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJn95mLj_Tpw0RBzEVokzuuWc",
  osm: "https://www.openstreetmap.org/export/embed.html?bbox=-7.6425%2C33.5843%2C-7.6225%2C33.5953&layer=mapnik&marker=33.5898%2C-7.6325",
  glovo: "https://glovoapp.com/",
};

export function waLink(message) {
  return `${BIZ.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE = {
  fr: "Salam Neo Deli ! Je souhaite passer une commande.",
  en: "Hi Neo Deli! I would like to place an order.",
};

export const formatReviews = (n) =>
  n.toLocaleString("fr-FR").replace(/\u202f/g, " ");
