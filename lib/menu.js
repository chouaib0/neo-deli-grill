// REAL menu of NÉO Deli Grill (Casablanca) — items & prices extracted from
// their printed menu (public source: Heerby, Dec 2026). Item names kept as
// printed on the carte (English). Prices in MAD (DH), may change.
// Images: real NÉO Deli photos where available (hero, interior, cold sandwiches,
// desserts); real deli-food presentation shots for the other categories.

export const TAGS = {
  bestseller: { fr: "Best-seller", en: "Best-seller" },
  healthy: { fr: "Healthy", en: "Healthy" },
  veggie: { fr: "Veggie", en: "Veggie" },
  signature: { fr: "Signature", en: "Signature" },
};

export const MENU = [
  {
    id: "starters",
    image: "/images/starters.jpg",
    name: { fr: "Entrées", en: "Starters" },
    tagline: { fr: "Pour bien démarrer", en: "To get started" },
    items: [
      {
        id: "st1",
        name: { fr: "Chicken Empanada", en: "Chicken Empanada" },
        desc: {
          fr: "Chausson croustillant au poulet, sauce maison",
          en: "Crispy chicken-filled pastry, house sauce",
        },
        price: 45,
        tag: null,
      },
      {
        id: "st2",
        name: { fr: "Beef Empanada", en: "Beef Empanada" },
        desc: {
          fr: "Chausson croustillant au bœuf assaisonné",
          en: "Crispy seasoned beef pastry",
        },
        price: 50,
        tag: null,
      },
      {
        id: "st3",
        name: { fr: "Chicken Avocado Tostada", en: "Chicken Avocado Tostada" },
        desc: {
          fr: "Tostada croustillante, poulet et avocat frais",
          en: "Crisp tostada topped with chicken and fresh avocado",
        },
        price: 50,
        tag: null,
      },
      {
        id: "st4",
        name: { fr: "Beef Arancini", en: "Beef Arancini" },
        desc: {
          fr: "Boulettes de riz panées au bœuf, cœur fondant",
          en: "Breaded rice balls filled with beef, molten center",
        },
        price: 50,
        tag: null,
      },
    ],
  },
  {
    id: "salads",
    image: "/images/salads.jpg",
    name: { fr: "Salades", en: "Salads" },
    tagline: { fr: "Fraîches et généreuses", en: "Fresh and generous" },
    items: [
      {
        id: "sa1",
        name: { fr: "Tahini Eggplant", en: "Tahini Eggplant" },
        desc: {
          fr: "Aubergine, crème de tahini, herbes fraîches",
          en: "Eggplant, tahini cream, fresh herbs",
        },
        price: 60,
        tag: "veggie",
      },
      {
        id: "sa2",
        name: { fr: "House Gravelax Salmon", en: "House Gravelax Salmon" },
        desc: {
          fr: "Saumon gravelax préparé maison, salade fraîcheur",
          en: "House-cured gravlax salmon, fresh greens",
        },
        price: 80,
        tag: "signature",
      },
      {
        id: "sa3",
        name: { fr: "Beef Thai Salad", en: "Beef Thai Salad" },
        desc: {
          fr: "Émincé de bœuf, notes thaï, vinaigrette légère",
          en: "Sliced beef, Thai flavors, light dressing",
        },
        price: 75,
        tag: null,
      },
      {
        id: "sa4",
        name: { fr: "Chicken Caesar Salad", en: "Chicken Caesar Salad" },
        desc: {
          fr: "Poulet, parmesan, sauce César",
          en: "Chicken, parmesan, Caesar dressing",
        },
        price: 85,
        tag: null,
      },
      {
        id: "sa5",
        name: { fr: "Shrimp Viet Salad", en: "Shrimp Viet Salad" },
        desc: {
          fr: "Crevettes, herbes vietnamiennes, vinaigrette citronnée",
          en: "Shrimp, Vietnamese herbs, citrus dressing",
        },
        price: 75,
        tag: null,
      },
    ],
  },
  {
    id: "cold",
    image: "/images/cold.jpg",
    name: { fr: "Sandwichs Froids", en: "Cold Sandwiches" },
    tagline: { fr: "Le deli dans toute sa splendeur", en: "The deli at its best" },
    items: [
      {
        id: "co1",
        name: { fr: "Chicken Roast", en: "Chicken Roast" },
        desc: {
          fr: "Poulet rôti, pain frais, garniture croquante",
          en: "Roast chicken, fresh bread, crisp garnish",
        },
        price: 80,
        tag: null,
      },
      {
        id: "co2",
        name: { fr: "Pastrami", en: "Pastrami" },
        desc: {
          fr: "Pastrami généreusement servi, sauce deli",
          en: "Generously served pastrami, deli sauce",
        },
        price: 90,
        tag: null,
      },
      {
        id: "co3",
        name: { fr: "Roastbeef", en: "Roastbeef" },
        desc: {
          fr: "Rosbeef tranché, sauce maison",
          en: "Thinly sliced roast beef, house sauce",
        },
        price: 95,
        tag: null,
      },
      {
        id: "co4",
        name: { fr: "Chicken Club", en: "Chicken Club" },
        desc: {
          fr: "Le club classique sur pain toasté",
          en: "The classic club on toasted bread",
        },
        price: 85,
        tag: null,
      },
    ],
  },
  {
    id: "hot",
    image: "/images/hot.jpg",
    name: { fr: "Sandwichs Chauds", en: "Hot Sandwiches" },
    tagline: { fr: "Chauds, fondants, généreux", en: "Hot, melty, generous" },
    items: [
      {
        id: "ho1",
        name: { fr: "Tacos Carnita", en: "Tacos Carnita" },
        desc: {
          fr: "Tacos façon maison, viande effilochée mijotée",
          en: "House-style tacos, slow-cooked shredded meat",
        },
        price: 85,
        tag: null,
      },
      {
        id: "ho2",
        name: { fr: "Philly Cheesy", en: "Philly Cheesy" },
        desc: {
          fr: "Steak, fromage fondant, oignons",
          en: "Steak, molten cheese, onions",
        },
        price: 95,
        tag: null,
      },
      {
        id: "ho3",
        name: { fr: "The Cheeseburger", en: "The Cheeseburger" },
        desc: {
          fr: "Burger maison, cheddar fondant",
          en: "House burger, melted cheddar",
        },
        price: 95,
        tag: null,
      },
      {
        id: "ho4",
        name: { fr: "Picanha Gaucho", en: "Picanha Gaucho" },
        desc: {
          fr: "Sandwich au bœuf picanha, façon gaucho",
          en: "Picanha beef sandwich, gaucho style",
        },
        price: 90,
        tag: "signature",
      },
    ],
  },
  {
    id: "grill",
    image: "/images/grill.jpg",
    name: { fr: "Au Grill !", en: "On the Grill!" },
    tagline: {
      fr: "Servis avec 2 accompagnements — sauce Chimichurri ou Béarnaise",
      en: "Served with 2 sides — chimichurri or béarnaise sauce",
    },
    items: [
      {
        id: "gr1",
        name: { fr: "Braised Picanha Beef", en: "Braised Picanha Beef" },
        desc: {
          fr: "Picanha de bœuf braisé, tendreté maximale",
          en: "Braised beef picanha, maximum tenderness",
        },
        price: 130,
        tag: "signature",
      },
      {
        id: "gr2",
        name: { fr: "Braised Salmon", en: "Braised Salmon" },
        desc: {
          fr: "Saumon braisé, servi avec 2 accompagnements",
          en: "Braised salmon, served with 2 sides",
        },
        price: 130,
        tag: "signature",
      },
    ],
  },
  {
    id: "sides",
    image: "/images/sides.jpg",
    name: { fr: "Accompagnements", en: "Sides" },
    tagline: { fr: "Le complément parfait", en: "The perfect complement" },
    items: [
      {
        id: "si1",
        name: { fr: "French Fries", en: "French Fries" },
        desc: {
          fr: "Frites croustillantes",
          en: "Crispy fries",
        },
        price: 35,
        tag: null,
      },
      {
        id: "si2",
        name: { fr: "Braised Cauliflower", en: "Braised Cauliflower" },
        desc: { fr: "Chou-fleur braisé", en: "Braised cauliflower" },
        price: 40,
        tag: "veggie",
      },
      {
        id: "si3",
        name: { fr: "Braised Asparagus", en: "Braised Asparagus" },
        desc: { fr: "Asperges braisées", en: "Braised asparagus" },
        price: 40,
        tag: "veggie",
      },
      {
        id: "si4",
        name: { fr: "Braised Corn", en: "Braised Corn" },
        desc: { fr: "Épi de maïs braisé", en: "Braised corn on the cob" },
        price: 35,
        tag: "veggie",
      },
    ],
  },
];

export const ALL_ITEMS = MENU.flatMap((c) =>
  c.items.map((i) => ({ ...i, category: c.name }))
);

export const findItem = (id) => ALL_ITEMS.find((i) => i.id === id);
