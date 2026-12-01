/** Unique fictional household customers shared by both location datasets. */
// The sequence covers every household in both datasets without repeating a first name.
const firstNames = [
  "Mervi", "Antti", "Leena", "Jari", "Riikka", "Petri", "Satu", "Mikko", "Tuula", "Laura",
  "Janne", "Minna", "Eeva", "Olli", "Hanna", "Markus", "Kaisa", "Pekka", "Anu", "Timo",
  "Marja", "Tapio", "Elina", "Rami", "Sanna", "Vesa", "Paula", "Juhani", "Kirsi", "Matti",
  "Antero", "Maarit", "Kari", "Päivi", "Jukka", "Liisa", "Risto", "Helena", "Seppo", "Tiina",
  "Ari", "Sirpa", "Juha", "Johanna", "Heikki", "Kati", "Erkki", "Merja", "Pentti", "Outi",
  "Ritva", "Eero", "Marika", "Sami", "Anja", "Kalle", "Nina", "Tero", "Paavo", "Sari",
  "Veikko", "Elisa", "Joonas", "Riitta", "Tomi", "Sirkka", "Ilkka", "Kristiina", "Arto", "Vilma",
  "Lauri", "Mira", "Simo", "Aila", "Elias", "Noora", "Kimi", "Saara", "Jere", "Maija",
  "Roope", "Anni", "Tuomas", "Irene", "Aleksi", "Kerttu", "Niko", "Helmi", "Mika", "Venla",
];
const surnames = [
  "Pakkala", "Virtanen", "Koivisto", "Salonen", "Niemi", "Laakso", "Heikkilä", "Rantanen", "Koski", "Mäkelä",
  "Lehto", "Hämäläinen", "Kallio", "Saarinen", "Miettinen", "Laine", "Jokinen", "Vuori", "Kinnunen", "Karjalainen",
  "Voutilainen", "Kettunen", "Halla", "Nyman", "Aalto", "Lindholm", "Korpela", "Seppälä", "Räsänen", "Peltonen",
  "Niskanen", "Turunen", "Ahonen", "Hiltunen", "Koskinen", "Järvinen", "Laitinen", "Manninen", "Ojala", "Rautio",
  "Kangas", "Salo", "Peltola", "Leppänen", "Toivonen", "Hakala", "Mäkinen", "Nurmi", "Rinne", "Vainio",
  "Holm", "Kauppinen", "Hirvonen", "Mattila", "Hänninen", "Kokkonen", "Anttila", "Laiho", "Kinnari", "Tervo",
  "Ranta", "Mikkola", "Luoma", "Paananen", "Väisänen", "Kärkkäinen", "Repo", "Sundqvist", "Ruuska", "Takala",
  "Kivinen", "Rissanen", "Poutanen", "Kallunki", "Hietala", "Aro", "Lepistö", "Moisio", "Suominen", "Kuusela",
  "Eronen", "Kivelä", "Kujala", "Puro", "Kumpulainen", "Hovi", "Pihlaja", "Sihvonen", "Jalonen", "Tammela",
];

/** Produces a distinct name for each address; offsets let separate datasets share one unique sequence. */
export function householdCustomer(index: number): string {
  const first = firstNames[index % firstNames.length];
  const surname = surnames[index % surnames.length];
  return `Kotisiivous, ${first} ${surname}`;
}
