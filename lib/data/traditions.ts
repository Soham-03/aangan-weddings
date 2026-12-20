import { photos, type Photo } from "@/lib/images";

export type Community = {
  name: string;
  attire: string;
  rituals: { title: string; text: string }[];
};

export type Tradition = {
  slug: string;
  region: string;
  title: string;
  devanagari: string;
  summary: string;
  intro: string;
  signatures: string[];
  communities: Community[];
  hero: Photo;
  cover: Photo;
  gallery: Photo[];
};

export const traditions: Tradition[] = [
  {
    slug: "north-indian",
    region: "North",
    title: "North Indian",
    devanagari: "उत्तर",
    summary: "Punjabi, Sikh, Rajasthani and Hindustani weddings — big baraats, red and gold, and nights that go on till dawn.",
    intro:
      "From the courtyards of Amritsar to the palaces of Udaipur, North Indian weddings are generous by nature: many days, many people, and a great deal of music. We balance the scale with calm planning and a careful eye.",
    signatures: ["Baraat on a ghodi", "Jaimala", "Chooda & kaleere", "Joota chupai", "Doli & vidaai"],
    communities: [
      {
        name: "Punjabi Hindu",
        attire: "Red or pastel lehenga, chooda; sherwani and safa",
        rituals: [
          { title: "Chooda", text: "The maternal uncle gifts the bride red and ivory bangles, purified in milk, the morning of the wedding." },
          { title: "Kaleere", text: "Gold umbrella-shaped ornaments tied to the chooda; the bride shakes them over her unmarried friends." },
          { title: "Jaago", text: "A late-night procession with a decorated pot of lamps, singing through the neighbourhood." },
        ],
      },
      {
        name: "Sikh",
        attire: "Lehenga or salwar suit with chunni; achkan and pagri",
        rituals: [
          { title: "Anand Karaj", text: "A morning ceremony in the Gurdwara. The couple walk four laavan around the Guru Granth Sahib as hymns are sung." },
          { title: "Milni", text: "Elders from both families meet and embrace, exchanging garlands before the ceremony." },
          { title: "Palla", text: "The bride's father places one end of the groom's scarf in her hand, joining them for the laavan." },
        ],
      },
      {
        name: "Rajasthani & Marwari",
        attire: "Poshak or lehenga, borla and rakhdi; bandhgala and safa",
        rituals: [
          { title: "Pithi dastoor", text: "The Rajasthani haldi, with turmeric and sandalwood, followed by folk songs." },
          { title: "Mahira dastoor", text: "The maternal uncle's family arrives with gifts and clothes for the bride." },
          { title: "Palace & fort venues", text: "Udaipur, Jaipur and Jodhpur — we handle heritage permits, logistics and the drama of a desert sunset." },
        ],
      },
    ],
    hero: photos.brideRed,
    cover: photos.sikhGurdwara,
    gallery: [photos.sangeetLights, photos.sikhBW, photos.brideArch, photos.sikhCouple],
  },
  {
    slug: "south-indian",
    region: "South",
    title: "South Indian",
    devanagari: "दक्षिण",
    summary: "Tamil, Telugu, Malayali and Kannadiga weddings — temple gold, jasmine, banana leaves and the auspicious morning muhurtham.",
    intro:
      "South Indian weddings move to the rhythm of the nadaswaram and the clock of the muhurtham. They are often shorter, earlier and deeply ritual — kanjeevaram silk, jasmine in the hair, and a feast served on banana leaves.",
    signatures: ["Morning muhurtham", "Jasmine & kanjeevaram", "Nadaswaram & thavil", "Banana-leaf feast", "Thaali tying"],
    communities: [
      {
        name: "Tamil",
        attire: "Kanjeevaram silk (or the nine-yard madisar); veshti and angavastram",
        rituals: [
          { title: "Kashi Yatra", text: "The groom playfully sets off for a life of study in Kashi, until the bride's father persuades him to marry instead." },
          { title: "Oonjal", text: "The couple sit on a swing while women sing and circle them with coloured rice balls to ward off the evil eye." },
          { title: "Thaali kattu", text: "At the muhurtham, the groom ties the thaali with three knots as the nadaswaram plays loudest." },
        ],
      },
      {
        name: "Telugu",
        attire: "Silk sari, often white and red; panche and kanduva",
        rituals: [
          { title: "Jeelakarra Bellam", text: "Cumin and jaggery paste placed on each other's heads — a promise to stay together through bitter and sweet." },
          { title: "Talambralu", text: "The couple shower each other with turmeric-coloured rice, a joyful, competitive moment." },
          { title: "The basket", text: "The bride's maternal uncles carry her to the mandap in a decorated bamboo basket." },
        ],
      },
      {
        name: "Malayali",
        attire: "Kasavu sari in ivory and gold; mundu and neriyathu",
        rituals: [
          { title: "Thalikettu", text: "A beautifully brief ceremony — often under half an hour — at the auspicious moment." },
          { title: "Pudava koda", text: "The groom presents the bride with a new sari, symbolising that he will provide for her." },
          { title: "Sadya", text: "A vegetarian feast of twenty-plus dishes served on banana leaves, eaten by hand." },
        ],
      },
    ],
    hero: photos.southTelangana,
    cover: photos.keralaGarland,
    gallery: [photos.chennai, photos.southBride, photos.decorCoconut, photos.southFamily],
  },
  {
    slug: "east-indian",
    region: "East",
    title: "East Indian",
    devanagari: "पूर्व",
    summary: "Bengali, Odia and Assamese weddings — alta-red feet, shola crowns, conch shells and poetry in every ritual.",
    intro:
      "Eastern weddings are among the most lyrical in India. The bride hides her face behind betel leaves, the conch is blown, and the whole affair is lit by lamps and a love for good food.",
    signatures: ["Topor & mukut", "Shankha-pola bangles", "Conch & ulu-dhwani", "Alta & chandan art", "Fish & mishti feast"],
    communities: [
      {
        name: "Bengali",
        attire: "Red Banarasi with shola mukut; dhoti, panjabi and topor",
        rituals: [
          { title: "Shubho Drishti", text: "Carried in on a low wooden stool by her brothers, the bride lowers the betel leaves to look at the groom for the first time." },
          { title: "Mala Badal & Saat Paak", text: "Garlands are exchanged and the bride is carried around the groom seven times." },
          { title: "Sindoor Daan", text: "The groom applies vermilion to the bride's parting, often under a new sari held over her head." },
        ],
      },
      {
        name: "Odia",
        attire: "Red and gold silk sari; dhoti and kurta",
        rituals: [
          { title: "Jwain Anukula", text: "The bride's brother welcomes the groom's procession at the door." },
          { title: "Hatha Ganthi", text: "The bride's hands are placed in the groom's and tied with a sacred thread." },
          { title: "Saptapadi", text: "Seven mounds of rice, each stepped upon — a vow for every step." },
        ],
      },
      {
        name: "Assamese",
        attire: "Mekhela chador in muga silk; dhoti and gamosa",
        rituals: [
          { title: "Juroon", text: "The groom's mother visits with gifts and applies sindoor to the bride." },
          { title: "Pani Tola", text: "Women bring water from a river or pond for the bride's ceremonial bath." },
          { title: "Bihu songs", text: "Wedding songs, biya naam, are sung throughout by the women of the family." },
        ],
      },
    ],
    hero: photos.bengali,
    cover: photos.haldiScene,
    gallery: [photos.brideSeated, photos.mehendiRed, photos.haldiDecor],
  },
  {
    slug: "west-indian",
    region: "West",
    title: "West Indian",
    devanagari: "पश्चिम",
    summary: "Marathi, Gujarati and Goan weddings — nauvari drapes, garba nights, mundavalya and panetar.",
    intro:
      "Western weddings are warm, organised and full of song — Mangalashtak verses in Maharashtra, garba circles in Gujarat, and a love of feeding everyone twice. We keep the rituals precise and the energy high.",
    signatures: ["Garba & dandiya", "Antarpat", "Mangalashtak", "Mameru", "Panetar & gharchola"],
    communities: [
      {
        name: "Marathi",
        attire: "Nauvari or Paithani sari with mundavalya; dhoti, kurta and pheta",
        rituals: [
          { title: "Antarpat", text: "A silk cloth held between the couple while the priest recites the Mangalashtak; it drops, and they see each other." },
          { title: "Akshata", text: "Guests shower the couple with unbroken rice coloured with turmeric — a blessing from everyone present." },
          { title: "Sunmukh", text: "The bride's mother-in-law sees her new daughter-in-law's face and welcomes her with gifts." },
        ],
      },
      {
        name: "Gujarati",
        attire: "Panetar and gharchola saris; kurta or sherwani with a safo",
        rituals: [
          { title: "Mameru", text: "The maternal uncle brings the bride's panetar sari, jewellery and gifts." },
          { title: "Ponkhvu", text: "The bride's mother welcomes the groom at the mandap, playfully trying to catch his nose." },
          { title: "Hasta Milap & Mangal Fera", text: "Hands joined with a cloth, then four rounds of the fire — dharma, artha, kama and moksha." },
        ],
      },
      {
        name: "Goan Hindu & Catholic",
        attire: "Saree or white gown; kurta or suit",
        rituals: [
          { title: "Chuddo", text: "The Goan bride is given green glass bangles — a cherished symbol of marriage." },
          { title: "Ros ceremony", text: "In Catholic homes, coconut milk is applied to the couple before the church wedding." },
          { title: "Beach & villa venues", text: "Sunsets, Portuguese villas and long dinners — we manage the coastal logistics." },
        ],
      },
    ],
    hero: photos.westCouple,
    cover: photos.gujaratRitual,
    gallery: [photos.mehendiRibbons, photos.mehendiGujarat, photos.stageMarigold],
  },
];

export const getTradition = (slug: string) => traditions.find((t) => t.slug === slug);
