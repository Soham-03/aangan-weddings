// Every photo on the site lives here, so swapping in your own work is one file.
// Current images are free-to-use photos from Pexels (pexels.com/license).

export type Photo = {
  src: string;
  alt: string;
  place?: string;
};

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;

const photo = (id: number, alt: string, place?: string): Photo => ({
  src: px(id),
  alt,
  place,
});

export const photos = {
  // Mandap & décor
  mandapGarden: photo(41628620, "Floral mandap and carved chairs set in a green garden", "Garden mandap"),
  mandapCoast: photo(39797465, "Indian wedding mandap dressed in flowers and drapes", "Coastal mandap"),
  mandapSea: photo(39797467, "Mandap with floral arrangements beside the sea", "By the sea"),
  decorCoconut: photo(39797460, "Floral garlands and coconuts arranged for a ceremony", "Ritual décor"),
  decorSunset: photo(39797458, "Ornate seating and florals at a beachfront setup at sunset", "Sunset setup"),
  stageMarigold: photo(39820649, "Wedding stage with marigold flowers and lanterns", "Marigold stage"),
  stageDrapes: photo(39820645, "Stage with flowers and warm-toned drapery", "Warm drapery"),
  stageOutdoor: photo(34303528, "Bright outdoor stage with floral décor and seating", "Outdoor stage"),
  haldiDecor: photo(31002035, "Haldi décor of marigolds and ornate pots", "Haldi décor"),

  // Haldi
  haldiFriends: photo(33786308, "Bride surrounded by friends, covered in turmeric and petals", "Haldi"),
  haldiVaranasi: photo(30706032, "Bride and friends in yellow at a Haldi in Varanasi", "Varanasi"),
  haldiScene: photo(29496276, "A joyful, colourful Haldi ceremony", "Haldi"),
  haldiFamily: photo(33885298, "Family applying haldi during the ceremony", "Haldi"),
  haldiMarigold: photo(35508972, "Haldi ceremony with bright marigold décor", "Haldi"),
  haldiHands: photo(35816221, "Bride surrounded by turmeric-covered hands", "Haldi"),
  haldiCouple: photo(35872910, "Couple covered in turmeric, laughing", "Haldi"),

  // Mehendi
  mehendiJewel: photo(34245192, "Bride's henna-adorned hands with traditional jewellery", "Mehendi"),
  mehendiClasp: photo(6197905, "Clasped hands with henna and colourful bangles", "Mehendi"),
  mehendiPortrait: photo(38147800, "Close-up of mehendi on a bride's hands", "Mehendi"),
  mehendiGujarat: photo(38147796, "Intricate mehendi on a bride's hands in Dhari, Gujarat", "Dhari, Gujarat"),
  mehendiWide: photo(40994337, "Detailed bridal mehendi designs on both hands", "Mehendi"),
  mehendiRibbons: photo(30840087, "Traditional mehendi with vibrant attire in Gujarat", "Gujarat"),
  mehendiBangles: photo(14825258, "Mehendi patterns on hands with traditional bangles", "Mehendi"),
  mehendiRed: photo(27164132, "Bride's hand with henna against red fabric", "Mehendi"),

  // Sangeet & celebration
  sangeetLights: photo(26558731, "Couple dancing among guests under glowing lights", "Chandigarh"),
  sangeetStrings: photo(30992968, "Couple dancing under string lights at night", "Sangeet night"),
  sangeetCouple: photo(15582307, "Couple dancing at a vibrant Indian wedding", "Sangeet"),
  sangeetDance: photo(35328204, "Guests dancing in traditional attire", "Sangeet"),

  // Bridal portraits
  brideWindow: photo(36721897, "Bride in a red lehenga by a soft-lit window", "Bridal portrait"),
  brideArch: photo(12411105, "Bride in a red lehenga in a historic archway", "Bridal portrait"),
  brideSeated: photo(35327129, "Bride in an ornate red lehenga seated outdoors", "Bridal portrait"),
  bridePose: photo(33088132, "Bride in an embroidered red lehenga", "Bridal portrait"),
  brideRed: photo(33318113, "Traditional bride in an elaborate red lehenga", "Bridal portrait"),
  brideGold: photo(18428774, "Bride in red lehenga and gold jewellery at her ceremony", "Bridal portrait"),

  // Engagement
  ringHenna: photo(1456613, "Rings exchanged over henna-adorned hands", "Roka"),
  ringColour: photo(3865895, "Ring offered during a traditional ceremony in Mumbai", "Mumbai"),
  ringExchange: photo(19201996, "Close-up of a ring exchange", "Sagai"),
  ringOutdoor: photo(28411908, "Couple showing an engagement ring and henna outdoors", "Sagai"),

  // South
  southTelangana: photo(33608798, "South Indian couple on their wedding day in Telangana", "Telangana"),
  southPortrait: photo(33608792, "South Indian couple in traditional wedding attire", "Telangana"),
  southJoy: photo(33608797, "Joyful South Indian couple during their wedding", "Telangana"),
  southGreen: photo(33608795, "Couple against a lush backdrop on their wedding day", "Telangana"),
  southFamily: photo(38817990, "South Indian wedding ceremony with family around the couple", "South India"),
  chennai: photo(35441107, "Couple embracing at a South Indian wedding in Chennai", "Chennai"),
  keralaCouple: photo(7694286, "South Indian couple in traditional wedding attire", "Kerala"),
  keralaGarland: photo(7669989, "Bride and groom in floral garlands at a Kerala wedding", "Kerala"),
  keralaRitual: photo(7669987, "Wedding ritual with family gathered indoors", "Kerala"),
  southBride: photo(12708653, "Bride in a traditional sari with temple jewellery", "South Indian bride"),

  // North, East, West
  sikhGurdwara: photo(38781222, "Sikh wedding ceremony inside a decorated Gurdwara", "Anand Karaj"),
  sikhBW: photo(36438695, "Black and white moment from a Sikh wedding ceremony", "Anand Karaj"),
  sikhCouple: photo(5491253, "Sikh couple embracing outdoors", "Punjab"),
  bengali: photo(38628722, "Bengali couple in traditional attire at their Kolkata wedding", "Kolkata"),
  westCouple: photo(21319621, "Couple in vibrant traditional wedding attire", "Pune"),
  gujaratRitual: photo(38780843, "Wedding ritual with decorated shoes and petals in Gujarat", "Dhari, Gujarat"),

  // Reception
  receptionChandelier: photo(41392799, "Couple under grand chandeliers at their reception", "Hubballi"),
  receptionNight: photo(35635700, "Couple under glowing lights at night", "Reception"),
  receptionIndoor: photo(35635687, "Couple portrait at an indoor reception", "Reception"),
  coupleGreen: photo(30762751, "Couple embracing amid lush green décor", "Ceremony"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
