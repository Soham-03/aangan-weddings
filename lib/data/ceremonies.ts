import { photos, type Photo } from "@/lib/images";

export type Swatch = { name: string; hex: string };

export type Ceremony = {
  slug: string;
  order: string;
  name: string;
  devanagari: string;
  tagline: string;
  when: string;
  mood: string;
  intro: string[];
  palette: Swatch[];
  keyElements: string[];
  rituals: { title: string; text: string }[];
  regional: { region: string; name: string }[];
  weHandle: string[];
  hero: Photo;
  cover: Photo;
  gallery: Photo[];
};

export const ceremonies: Ceremony[] = [
  {
    slug: "roka",
    order: "01",
    name: "Roka & Sagai",
    devanagari: "रोका",
    tagline: "Two families, one promise.",
    when: "Months before · Intimate evening",
    mood: "Warm, close, quietly celebratory",
    intro: [
      "The Roka is where it all begins — the moment two families formally accept each other, often with blessings, sweets, gifts and a shagun of dry fruits and silver.",
      "We keep it intimate and deeply personal: a well-dressed home or a private dining room, soft florals, a thoughtful menu, and a ring exchange framed the way you will want to remember it.",
    ],
    palette: [
      { name: "Blush", hex: "#E8C9C1" },
      { name: "Ivory", hex: "#F4ECE1" },
      { name: "Antique gold", hex: "#B8925A" },
      { name: "Sage", hex: "#8C9374" },
    ],
    keyElements: ["Shagun thaals", "Ring exchange", "Low florals", "Family seating", "Candlelit dinner"],
    rituals: [
      { title: "Shagun", text: "Gifts, sweets and blessings exchanged between families, often with a red chunni draped over the bride." },
      { title: "Ring exchange", text: "The sagai itself — we style the moment, the backdrop and the light so the photographs feel effortless." },
      { title: "Ardaas or puja", text: "A short prayer to begin auspiciously, arranged with the family priest or granthi." },
    ],
    regional: [
      { region: "Gujarati", name: "Gol Dhana" },
      { region: "Marathi", name: "Sakhar Puda" },
      { region: "Bengali", name: "Aashirbaad" },
      { region: "Tamil", name: "Nichayathartham" },
    ],
    weHandle: ["Venue & home styling", "Shagun thaal design", "Invitations", "Menu & mithai", "Photography brief"],
    hero: photos.ringHenna,
    cover: photos.ringOutdoor,
    gallery: [photos.ringColour, photos.ringExchange, photos.mehendiRed],
  },
  {
    slug: "haldi",
    order: "02",
    name: "Haldi",
    devanagari: "हल्दी",
    tagline: "Sunlight, turmeric and laughter.",
    when: "Morning of, or day before",
    mood: "Golden, playful, sun-washed",
    intro: [
      "Turmeric paste — blended with sandalwood, rosewater and love — is smoothed onto the couple by the people who raised them. It is meant to bless, to protect, and to give that famous pre-wedding glow.",
      "We design Haldi as a morning in bloom: marigold strings, low floor seating, brass urlis of flowers, phoolon ki chaadar and a playlist that turns messy into magic.",
    ],
    palette: [
      { name: "Haldi", hex: "#E8A72C" },
      { name: "Marigold", hex: "#D9822B" },
      { name: "Cream", hex: "#F3E7CF" },
      { name: "Leaf", hex: "#6E7B3A" },
    ],
    keyElements: ["Marigold canopies", "Floral umbrellas", "Brass urlis", "Phoolon ki chaadar", "Flower-petal showers"],
    rituals: [
      { title: "Ubtan", text: "The paste is prepared by the women of the family, often with a song, from turmeric, gram flour, sandalwood and milk." },
      { title: "Application", text: "Elders go first, then siblings and friends. Old clothes, bright colours, no rules after the first stroke." },
      { title: "Mangal snan", text: "A ceremonial bath to close — in many homes the turmeric water is carried from the groom's side to the bride's." },
    ],
    regional: [
      { region: "Bengali", name: "Gaye Holud" },
      { region: "Gujarati", name: "Pithi" },
      { region: "Marathi", name: "Halad" },
      { region: "Tamil", name: "Mangala Snanam" },
      { region: "Punjabi", name: "Vatna / Maiyan" },
    ],
    weHandle: ["Marigold & genda décor", "Organic haldi & ubtan", "Dhol & live music", "Breakfast menu", "Outfit & palette guidance"],
    hero: photos.haldiMarigold,
    cover: photos.haldiFriends,
    gallery: [photos.haldiVaranasi, photos.haldiDecor, photos.haldiCouple, photos.haldiHands],
  },
  {
    slug: "mehendi",
    order: "03",
    name: "Mehendi",
    devanagari: "मेहंदी",
    tagline: "Stories drawn in henna.",
    when: "Afternoon, a day or two before",
    mood: "Earthy, bohemian, unhurried",
    intro: [
      "Hours of fine henna work on the bride's hands and feet — with the groom's initials hidden somewhere in the pattern for him to find. The deeper the colour, the old saying goes, the deeper the love.",
      "We build Mehendi like a long, lazy afternoon in a courtyard: gaddas and bolsters, kantha throws, chaat counters, fortune-tellers and parrot readers, and an artist for every guest who wants one.",
    ],
    palette: [
      { name: "Henna", hex: "#5F6B32" },
      { name: "Rust", hex: "#A4512E" },
      { name: "Rani pink", hex: "#C4567A" },
      { name: "Mustard", hex: "#D6A23B" },
    ],
    keyElements: ["Floor seating & bolsters", "Hanging parasols", "Mehendi artists", "Chaat & chai counters", "Folk musicians"],
    rituals: [
      { title: "Bridal mehendi", text: "The bride's design can take four to six hours — we plan the day around her comfort, with snacks and shade." },
      { title: "The hidden name", text: "A playful tradition: the groom searches the bride's henna for his name, sometimes before he's allowed to eat." },
      { title: "Songs & dholak", text: "Traditional mehendi songs led by the women of the family keep the afternoon alive while the henna dries." },
    ],
    regional: [
      { region: "Punjabi", name: "Mehndi di raat" },
      { region: "Rajasthani", name: "Mehandi" },
      { region: "Muslim", name: "Mehndi / Rasm-e-Hina" },
      { region: "Gujarati", name: "Mehndi raas" },
    ],
    weHandle: ["Lounge & courtyard décor", "Artist booking & scheduling", "Folk acts & dhol", "Street-food menu", "Guest favours"],
    hero: photos.mehendiWide,
    cover: photos.mehendiJewel,
    gallery: [photos.mehendiGujarat, photos.mehendiClasp, photos.mehendiBangles, photos.mehendiPortrait],
  },
  {
    slug: "sangeet",
    order: "04",
    name: "Sangeet",
    devanagari: "संगीत",
    tagline: "A night of music, family and dance.",
    when: "Evening, before the wedding",
    mood: "Glamorous, electric, joyful",
    intro: [
      "Once a gathering of women singing folk songs, the Sangeet is now the big night where both families take the stage — choreographed performances, the parents' surprise number, and a dance floor that refuses to empty.",
      "We produce it like a show: stage and lighting design, sound, a running order that flows, rehearsals with choreographers, and a bar and late-night menu worth staying up for.",
    ],
    palette: [
      { name: "Midnight", hex: "#2B2235" },
      { name: "Champagne", hex: "#D8BE8F" },
      { name: "Rose", hex: "#B9707A" },
      { name: "Emerald", hex: "#2F5D50" },
    ],
    keyElements: ["Stage & lighting", "Chandelier installations", "Family performances", "Live band & DJ", "Late-night bites"],
    rituals: [
      { title: "Performances", text: "Each family brings a set. We coordinate choreographers, rehearsals, costumes and cues so no one misses their moment." },
      { title: "Ladies sangeet", text: "The traditional heart — dholak, folk songs and teasing verses (sithniyan) sung between the two sides." },
      { title: "The after-party", text: "Once the stage is done, the floor opens — DJ, dhol entry and a midnight menu." },
    ],
    regional: [
      { region: "Punjabi", name: "Jaago" },
      { region: "Gujarati", name: "Garba & Dandiya Raas" },
      { region: "Rajasthani", name: "Mehfil" },
      { region: "Marathi", name: "Sangeet sandhya" },
    ],
    weHandle: ["Stage, sound & lighting", "Choreographer coordination", "Run-of-show & emcee", "Entertainment booking", "Bar & menu"],
    hero: photos.sangeetLights,
    cover: photos.sangeetStrings,
    gallery: [photos.sangeetDance, photos.sangeetCouple, photos.stageDrapes],
  },
  {
    slug: "vivah",
    order: "05",
    name: "The Wedding",
    devanagari: "विवाह",
    tagline: "Seven steps around the sacred fire.",
    when: "At the muhurat — dawn, day or night",
    mood: "Sacred, regal, timeless",
    intro: [
      "Under the mandap, before Agni and the gathered families, two people become one household. Kanyadaan, the tying of the knot, the saat phere, sindoor and mangalsutra — every ritual carries centuries of meaning.",
      "Our job is to make the sacred feel serene: a mandap built around your traditions, a priest who explains each step to your guests, the baraat timed to the minute, and a vidaai handled with tenderness.",
    ],
    palette: [
      { name: "Sindoor", hex: "#7B1E22" },
      { name: "Dusty rose", hex: "#C9908A" },
      { name: "Blush", hex: "#E6C7BF" },
      { name: "Olive", hex: "#575B3B" },
      { name: "Gold", hex: "#C19A5B" },
    ],
    keyElements: ["Floral canopy mandap", "Hanging bells & jasmine", "Elegant drapes", "Carved seating", "Ambient lighting"],
    rituals: [
      { title: "Baraat & milni", text: "The groom's procession arrives with dhol and dance; the families meet and embrace at the entrance." },
      { title: "Jaimala & kanyadaan", text: "Garlands are exchanged, then the bride's parents place her hand in the groom's — the most emotional moment of the day." },
      { title: "Saat phere", text: "Seven rounds of the sacred fire, each a vow — nourishment, strength, prosperity, happiness, family, harmony and lifelong friendship." },
      { title: "Sindoor, mangalsutra & vidaai", text: "The marks of a married woman, and finally the bride's farewell to her family home." },
    ],
    regional: [
      { region: "Sikh", name: "Anand Karaj" },
      { region: "Tamil", name: "Muhurtham" },
      { region: "Bengali", name: "Biye" },
      { region: "Marathi", name: "Lagna" },
      { region: "Gujarati", name: "Lagna & Mangal Fera" },
    ],
    weHandle: ["Mandap design & build", "Priest & muhurat coordination", "Baraat logistics", "Ritual kits & samagri", "Vidaai planning"],
    hero: photos.mandapCoast,
    cover: photos.brideGold,
    gallery: [photos.mandapGarden, photos.brideWindow, photos.decorCoconut, photos.brideArch],
  },
  {
    slug: "reception",
    order: "06",
    name: "Reception",
    devanagari: "स्वागत",
    tagline: "Your first evening as a couple.",
    when: "Evening, after the wedding",
    mood: "Refined, luminous, celebratory",
    intro: [
      "After the rituals comes the welcome — an evening where the newlyweds greet everyone they love, often joined by colleagues and friends who couldn't be part of the ceremonies.",
      "We like receptions that feel like a beautifully lit dinner party at scale: a graceful entrance, a stage that isn't a throne, long tables, a curated band, and a menu that travels across your two families' kitchens.",
    ],
    palette: [
      { name: "Ivory", hex: "#F4ECE1" },
      { name: "Champagne", hex: "#D9C3A0" },
      { name: "Smoke", hex: "#8A817A" },
      { name: "Espresso", hex: "#2A1C16" },
    ],
    keyElements: ["Grand entrance", "Long candlelit tables", "Couple's stage", "Live band", "Multi-cuisine dinner"],
    rituals: [
      { title: "The entrance", text: "A choreographed walk-in, a first dance, or simply a well-lit doorway — we design what feels like you." },
      { title: "Greetings", text: "We manage the stage queue so you actually get to eat, and your guests get their photograph." },
      { title: "Dinner & dance", text: "Toasts, a band, a DJ to close. The night belongs to you both." },
    ],
    regional: [
      { region: "Bengali", name: "Bou Bhaat" },
      { region: "Kerala", name: "Reception & sadya" },
      { region: "Punjabi", name: "Reception party" },
    ],
    weHandle: ["Venue & table design", "Lighting & florals", "Entertainment", "Catering curation", "Guest hospitality"],
    hero: photos.receptionChandelier,
    cover: photos.receptionNight,
    gallery: [photos.receptionIndoor, photos.decorSunset, photos.coupleGreen],
  },
];

export const getCeremony = (slug: string) => ceremonies.find((c) => c.slug === slug);
