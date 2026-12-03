import type { OneTimeLocation } from "./types";

/** One-time cleaning jobs awaiting assignment. Durations are minutes. */
export const oneTime: OneTimeLocation[] = [
  {
    id: "o01",
    address: "Tapiolantie 12, Espoo",
    subtitle: "Muuttosiivous, Veikko Ranta",
    kind: "one-time",
    duration: 60, // 1h
    locationId: "loc-o01",
    orderDate: "2026-11-25",
    plannedCleaningDate: null,
  },
  {
    id: "o02",
    address: "Leppävaarankatu 8, Espoo",
    subtitle: "Muuttosiivous, Elisa Mikkola",
    kind: "one-time",
    duration: 390, // 6,5h
    locationId: "loc-o02",
    orderDate: "2026-11-23",
    plannedCleaningDate: null,
  },
  {
    id: "o03",
    address: "Matinkatu 4, Espoo",
    subtitle: "Kotisiivous, Joonas Luoma",
    kind: "one-time",
    duration: 90, // 1,5h
    locationId: "loc-o03",
    orderDate: "2026-11-27",
    plannedCleaningDate: null,
  },
  {
    id: "o04",
    address: "Kauppamiehentie 7, Espoo",
    subtitle: "Muuttosiivous, Keila Toimistopalvelut Oy",
    kind: "one-time",
    duration: 360, // 6h
    locationId: "loc-o04",
    orderDate: "2026-11-20",
    plannedCleaningDate: null,
  },
  {
    id: "o05",
    address: "Olarinluoma 4, Espoo",
    subtitle: "Muuttosiivous, Noora Aro",
    kind: "one-time",
    duration: 120, // 2h
    locationId: "loc-o05",
    orderDate: "2026-11-22",
    plannedCleaningDate: null,
  },
  {
    id: "o06",
    address: "Asematie 6, Vantaa",
    subtitle: "Muuttosiivous, Riitta Paananen",
    kind: "one-time",
    duration: 330, // 5,5h
    locationId: "loc-o06",
    orderDate: "2026-11-26",
    plannedCleaningDate: null,
  },
  {
    id: "o07",
    address: "Rautkallionkatu 3, Vantaa",
    subtitle: "Muuttosiivous, Tomi Väisänen",
    kind: "one-time",
    duration: 150, // 2,5h
    locationId: "loc-o07",
    orderDate: "2026-11-21",
    plannedCleaningDate: null,
  },
  {
    id: "o08",
    address: "Koivukylänväylä 22, Vantaa",
    subtitle: "Kotisiivous, Sirkka Kärkkäinen",
    kind: "one-time",
    duration: 300, // 5h
    locationId: "loc-o08",
    orderDate: "2026-11-28",
    plannedCleaningDate: null,
  },
  {
    id: "o09",
    address: "Tikkurilantie 18, Vantaa",
    subtitle: "Muuttosiivous, Vantaan Muuttopalvelu Oy",
    kind: "one-time",
    duration: 180, // 3h
    locationId: "loc-o09",
    orderDate: "2026-11-18",
    plannedCleaningDate: null,
  },
  {
    id: "o10",
    address: "Korsontie 18, Vantaa",
    subtitle: "Kotisiivous, Kimi Lepistö",
    kind: "one-time",
    duration: 270, // 4,5h
    locationId: "loc-o10",
    orderDate: "2026-11-25",
    plannedCleaningDate: null,
  },
  {
    id: "o11",
    address: "Malmin kauppatie 10, Helsinki",
    subtitle: "Muuttosiivous, Ilkka Repo",
    kind: "one-time",
    duration: 210, // 3,5h
    locationId: "loc-o11",
    orderDate: "2026-11-24",
    plannedCleaningDate: null,
  },
  {
    id: "o12",
    address: "Oulunkyläntie 5, Helsinki",
    subtitle: "Muuttosiivous, Kristiina Sundqvist",
    kind: "one-time",
    duration: 240, // 4h
    locationId: "loc-o12",
    orderDate: "2026-11-22",
    plannedCleaningDate: null,
  },
  {
    id: "o13",
    address: "Pukinmäenkaari 6, Helsinki",
    subtitle: "Kotisiivous, Arto Ruuska",
    kind: "one-time",
    duration: 60, // 1h
    locationId: "loc-o13",
    orderDate: "2026-11-29",
    plannedCleaningDate: null,
  },
  {
    id: "o14",
    address: "Paloheinäntie 14, Helsinki",
    subtitle: "Toimistosiivous, Pohjoinen LVI-palvelut Oy",
    kind: "one-time",
    duration: 390, // 6,5h
    locationId: "loc-o14",
    orderDate: "2026-11-19",
    plannedCleaningDate: null,
  },
  {
    id: "o15",
    address: "Malminkaari 11, Helsinki",
    subtitle: "Muuttosiivous, Saara Moisio",
    kind: "one-time",
    duration: 90, // 1,5h
    locationId: "loc-o15",
    orderDate: "2026-11-23",
    plannedCleaningDate: null,
  },
  {
    id: "o16",
    address: "Lauttasaarentie 21, Helsinki",
    subtitle: "Muuttosiivous, Vilma Takala",
    kind: "one-time",
    duration: 360, // 6h
    locationId: "loc-o16",
    orderDate: "2026-11-27",
    plannedCleaningDate: null,
  },
  {
    id: "o17",
    address: "Munkkiniemen puistotie 9, Helsinki",
    subtitle: "Muuttosiivous, Lauri Kivinen",
    kind: "one-time",
    duration: 150, // 2,5h
    locationId: "loc-o17",
    orderDate: "2026-11-17",
    plannedCleaningDate: null,
  },
  {
    id: "o18",
    address: "Kauppalantie 15, Helsinki",
    subtitle: "Kotisiivous, Mira Rissanen",
    kind: "one-time",
    duration: 300, // 5h
    locationId: "loc-o18",
    orderDate: "2026-11-26",
    plannedCleaningDate: null,
  },
  {
    id: "o19",
    address: "Valimotie 21, Helsinki",
    subtitle: "Kertasiivous, Studio Valo Oy",
    kind: "one-time",
    duration: 180, // 3h
    locationId: "loc-o19",
    orderDate: "2026-11-20",
    plannedCleaningDate: null,
  },
  {
    id: "o20",
    address: "Haagan urheilutie 3, Helsinki",
    subtitle: "Kotisiivous, Jere Suominen",
    kind: "one-time",
    duration: 270, // 4,5h
    locationId: "loc-o20",
    orderDate: "2026-11-26",
    plannedCleaningDate: null,
  },
  {
    id: "o21",
    address: "Herttoniemenranta 6, Helsinki",
    subtitle: "Muuttosiivous, Simo Poutanen",
    kind: "one-time",
    duration: 210, // 3,5h
    locationId: "loc-o21",
    orderDate: "2026-11-24",
    plannedCleaningDate: null,
  },
  {
    id: "o22",
    address: "Kulosaarentie 12, Helsinki",
    subtitle: "Muuttosiivous, Aila Kallunki",
    kind: "one-time",
    duration: 240, // 4h
    locationId: "loc-o22",
    orderDate: "2026-11-16",
    plannedCleaningDate: null,
  },
  {
    id: "o23",
    address: "Ostostie 4, Helsinki",
    subtitle: "Kotisiivous, Elias Hietala",
    kind: "one-time",
    duration: 210, // 3,5h
    locationId: "loc-o23",
    orderDate: "2026-11-28",
    plannedCleaningDate: null,
  },
  {
    id: "o24",
    address: "Vuotie 45, Helsinki",
    subtitle: "Kertasiivous, Itä-Helsingin Huolto Oy",
    kind: "one-time",
    duration: 210, // 3,5h
    locationId: "loc-o24",
    orderDate: "2026-11-21",
    plannedCleaningDate: null,
  },
  {
    id: "o25",
    address: "Vuotie 27, Helsinki",
    subtitle: "Muuttosiivous, Maija Kuusela",
    kind: "one-time",
    duration: 450, // 7,5h
    locationId: "loc-o25",
    orderDate: "2026-11-24",
    plannedCleaningDate: null,
  },
];
