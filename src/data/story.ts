export type TransportMode = "start" | "plane" | "car";

export interface MapStop {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coords: [number, number]; // [longitude, latitude]
  zoom: number;
  mode: TransportMode;
  // Chemin de ta photo dans public/images/stops/ (modifiable librement)
  image: string;
  polaroidCaption: string;
}

export const MAP_STOPS: MapStop[] = [
  {
    id: "provins-sourdun",
    title: "Provins & Sourdun",
    subtitle: "Cité médiévale",
    description:
      "Là où tout commence, entre les remparts de Provins et Sourdun. Entre les chevaliers et les troubadours.",
    coords: [3.31, 48.55],
    zoom: 8.5,
    mode: "start",
    image: "/images/stops/provins.jpg",
    polaroidCaption: "Sourdun",
  },
  {
    id: "australia",
    title: "Australie",
    subtitle: "Près d'un an d'aventure",
    description:
      "Cap à l'autre bout du monde, pour te découvrir sur les terres australiennes. Good day, mate !",
    coords: [134.5, -25.0],
    zoom: 2.6,
    mode: "plane",
    image: "/images/stops/australie.jpg",
    polaroidCaption: "Australie • 1 an",
  },
  {
    id: "thailand",
    title: "Thaïlande",
    subtitle: "Escale en Asie",
    description:
      "Entre plages, marchés et temples sous le soleil de Thaïlande. แม่แมว",
    coords: [101.0, 15.2],
    zoom: 3.6,
    mode: "plane",
    image: "/images/stops/thailande.jpg",
    polaroidCaption: "Thaïlande",
  },
  {
    id: "japan",
    title: "Japon",
    subtitle: "Cerisiers & Naruto",
    description:
      "Le pays que tu aimes tant, entre tradition japonaise et ta passion pour Naruto. Ou Naruta...",
    coords: [138.2, 36.2],
    zoom: 4.0,
    mode: "plane",
    image: "/images/stops/japon.jpg",
    polaroidCaption: "Japon ✦",
  },
  {
    id: "paris-pickup",
    title: "Paris",
    subtitle: "Kiyo & l'autostoppeur",
    description:
      "Retour en France. Tu récupères Kiyo, ton fils poilu, puis ton autostoppeur préféré en covoiturage.",
    coords: [2.35, 48.85],
    zoom: 7.5,
    mode: "car",
    image: "/images/stops/paris.jpg",
    polaroidCaption: "Kiyo & nous",
  },
  {
    id: "normandie",
    title: "Normandie",
    subtitle: "En voiture",
    description:
      "Cap à l'ouest, entre l'air marin et les routes sinueuses de Normandie. On a déjà épuisé nos crédits pour cette région.",
    coords: [-0.37, 49.18],
    zoom: 7.8,
    mode: "car",
    image: "/images/stops/normandie.jpg",
    polaroidCaption: "Normandie",
  },
  {
    id: "amsterdam",
    title: "Amsterdam",
    subtitle: "En voiture",
    description:
      "Escapade au nord, le long des canaux et des rues à vélo... ou pas. Mention spéciale au restaurant The Traveller.",
    coords: [4.9, 52.37],
    zoom: 7.5,
    mode: "car",
    image: "/images/stops/amsterdam.jpg",
    polaroidCaption: "Amsterdam",
  },
  {
    id: "toulouse",
    title: "Toulouse",
    subtitle: "En voiture",
    description:
      "Descente dans le sud pour profiter du soleil de la ville rose. Nos premières vraies vacances ensemble... que dire...",
    coords: [1.44, 43.6],
    zoom: 7.2,
    mode: "car",
    image: "/images/stops/toulouse.jpg",
    polaroidCaption: "Toulouse",
  },
  {
    id: "athis-mons",
    title: "Athis-Mons",
    subtitle: "Là où nos réfs commencent",
    description:
      "Retour à Athis-Mons. C'est ici que nos délires prennent vie. Entre une limace bien baveuse et ton petit pot de miel.",
    coords: [2.39, 48.71],
    zoom: 9.0,
    mode: "car",
    image: "/images/stops/athis-mons.jpg",
    polaroidCaption: "Athis-Mons ❤️",
  },
];

export const OPENING_CONTENT = {
  title: "Pour Sarah",
  subtitle: "Joyeux Noël",
  cta: "Ouvrir",
};

export const LETTER_CONTENT = {
  from: "Ton autostoppeur",
  to: "Sarah",
  sealText: "S",
  // =========================================================================
  // TON PETIT MOT PERSONNALISÉ (tu peux modifier ce texte librement)
  // =========================================================================
  paragraphs: [
    "Sarah, mon cœur,",
    "Tu as commencé ton trajet de la vie dans ton coin, tu as traversé monts et vallées, sillonné des routes dangereuses et semées d'embûches. Ton trajet n'était pas de tout repos.",
    "De mon côté, le chemin que j'ai emprunté était semblable à une route de campagne, lent et calme. Je croyais mon chemin tout tracé, rien n'aurait pu m'arrêter... Jusqu'à ce mauvais temps venu de l'Empire du Milieu. Tout était devenu flou autour de moi, je ne tenais que grâce à mes plus anciens soutiens.",
    "Puis un beau jour, nos chemins se sont croisés. Tu m'as proposé de faire un bout de chemin ensemble dans ton Aygo à l'E85. Tu m'as appris à prendre des chemins plus intenses, et je t'aide à trouver des routes plus stables. Grâce à toi, j'ai pu retrouver mon chemin, mais maintenant ce chemin, je le ferai à tes côtés.",
    "Merci pour nos fous rires sur les limaces bien baveuses, pour la douceur quand tu m'appelles ton petit pot de miel, et pour tout ce qu'on vit ensemble.",
    "Joyeux Noël mon cœur.",
  ],
  signature: "Ton autostoppeur ❤️",
};

export const TICKET_GIFT = {
  title: "Choisis ton cadeau",
  subtitle: "Budget max : 100 € — clique sur le ticket que tu veux.",
  options: [
    {
      id: "piercing" as const,
      kicker: "BON 1 • SARAH",
      line1: "JOURNÉE",
      line2: "PIERCING",
      details: "Choix du bijou + pose incluse",
      budget: "MAX 100 €",
      code: "NOEL-2026-PRC",
      accent: "#C84B31",
    },
    {
      id: "tattoo" as const,
      kicker: "BON 2 • SARAH",
      line1: "JOURNÉE",
      line2: "TATOUAGE",
      details: "Séance tatouage au choix",
      budget: "MAX 100 €",
      code: "NOEL-2026-TAT",
      accent: "#5F7A63",
    },
  ],
};
