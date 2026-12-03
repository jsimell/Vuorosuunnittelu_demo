import type { RecurringLocation } from "./types";

/** Recurring household and office accounts. Durations are minutes. */
export const recurring: RecurringLocation[] = [
  {
    id: "r01",
    address: "Hämeentie 3, Helsinki",
    subtitle: "Kehä Consulting Oy",
    kind: "recurring",
    duration: 60, // 1h
    locationId: "loc-r01",
    cleaningHistory: [
      { employeeId: "e01", date: "2026-11-27" },
      { employeeId: "e01", date: "2026-11-20" },
      { employeeId: "e01", date: "2026-11-13" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r02",
    address: "Mäkelänkatu 10, Helsinki",
    subtitle: "Kotisiivous, Antti Virtanen",
    kind: "recurring",
    duration: 390, // 6,5h
    locationId: "loc-r02",
    cleaningHistory: [
      { employeeId: "e12", date: "2026-11-26" },
      { employeeId: "e12", date: "2026-11-19" },
      { employeeId: "e12", date: "2026-11-12" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r03",
    address: "Runeberginkatu 17, Helsinki",
    subtitle: "Kotisiivous, Leena Koivisto",
    kind: "recurring",
    duration: 90, // 1,5h
    locationId: "loc-r03",
    cleaningHistory: [
      { employeeId: "e23", date: "2026-11-25" },
      { employeeId: "e23", date: "2026-11-18" },
      { employeeId: "e23", date: "2026-11-11" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r04",
    address: "Lauttasaarentie 24, Helsinki",
    subtitle: "Kotisiivous, Jari Salonen",
    kind: "recurring",
    duration: 360, // 6h
    locationId: "loc-r04",
    cleaningHistory: [
      { employeeId: "e04", date: "2026-11-24" },
      { employeeId: "e04", date: "2026-11-17" },
      { employeeId: "e04", date: "2026-11-10" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r05",
    address: "Kalliontie 31, Helsinki",
    subtitle: "Kehä Consulting Oy",
    kind: "recurring",
    duration: 120, // 2h
    locationId: "loc-r05",
    cleaningHistory: [
      { employeeId: "e15", date: "2026-11-23" },
      { employeeId: "e15", date: "2026-11-16" },
      { employeeId: "e15", date: "2026-11-09" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r06",
    address: "Pasilankatu 38, Helsinki",
    subtitle: "Pohjola Tilat Oy",
    kind: "recurring",
    duration: 330, // 5,5h
    locationId: "loc-r06",
    cleaningHistory: [
      { employeeId: "e27", date: "2026-11-20" },
      { employeeId: "e27", date: "2026-11-13" },
      { employeeId: "e27", date: "2026-11-06" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r07",
    address: "Sörnäisten rantatie 45, Helsinki",
    subtitle: "Kotisiivous, Satu Heikkilä",
    kind: "recurring",
    duration: 150, // 2,5h
    locationId: "loc-r07",
    cleaningHistory: [
      { employeeId: "e11", date: "2026-11-19" },
      { employeeId: "e11", date: "2026-11-12" },
      { employeeId: "e11", date: "2026-11-05" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r08",
    address: "Laajasalontie 52, Helsinki",
    subtitle: "Kotisiivous, Mikko Rantanen",
    kind: "recurring",
    duration: 300, // 5h
    locationId: "loc-r08",
    cleaningHistory: [
      { employeeId: "e22", date: "2026-11-18" },
      { employeeId: "e22", date: "2026-11-11" },
      { employeeId: "e22", date: "2026-11-04" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r09",
    address: "Kauppamiehentie 59, Espoo",
    subtitle: "Kotisiivous, Tuula Koski",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r09",
    cleaningHistory: [
      { employeeId: "e03", date: "2026-11-17" },
      { employeeId: "e03", date: "2026-11-10" },
      { employeeId: "e03", date: "2026-11-03" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r10",
    address: "Tapiolantie 66, Espoo",
    subtitle: "Pohjola Tilat Oy",
    kind: "recurring",
    duration: 270, // 4,5h
    locationId: "loc-r10",
    cleaningHistory: [
      { employeeId: "e14", date: "2026-11-16" },
      { employeeId: "e14", date: "2026-11-09" },
      { employeeId: "e14", date: "2026-11-02" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r11",
    address: "Leppävaarankatu 73, Espoo",
    subtitle: "Esimerkki Analytics Oy",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r11",
    cleaningHistory: [
      { employeeId: "e25", date: "2026-11-13" },
      { employeeId: "e14", date: "2026-11-06" },
      { employeeId: "e15", date: "2026-10-30" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r12",
    address: "Matinkatu 80, Espoo",
    subtitle: "Kotisiivous, Minna Hämäläinen",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r12",
    cleaningHistory: [
      { employeeId: "e06", date: "2026-11-12" },
      { employeeId: "e27", date: "2026-11-05" },
      { employeeId: "e01", date: "2026-10-29" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r13",
    address: "Soukankaari 87, Espoo",
    subtitle: "Kotisiivous, Eeva Kallio",
    kind: "recurring",
    duration: 90, // 1,5h
    locationId: "loc-r13",
    cleaningHistory: [
      { employeeId: "e21", date: "2026-11-11" },
      { employeeId: "e12", date: "2026-11-04" },
      { employeeId: "e13", date: "2026-10-28" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r14",
    address: "Kilonkartanontie 6, Espoo",
    subtitle: "Kotisiivous, Olli Saarinen",
    kind: "recurring",
    duration: 360, // 6h
    locationId: "loc-r14",
    cleaningHistory: [
      { employeeId: "e02", date: "2026-11-10" },
      { employeeId: "e24", date: "2026-11-03" },
      { employeeId: "e25", date: "2026-10-27" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r15",
    address: "Tikkurilantie 13, Vantaa",
    subtitle: "Kotisiivous, Hanna Miettinen",
    kind: "recurring",
    duration: 120, // 2h
    locationId: "loc-r15",
    cleaningHistory: [
      { employeeId: "e13", date: "2026-11-09" },
      { employeeId: "e06", date: "2026-11-02" },
      { employeeId: "e11", date: "2026-10-26" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r16",
    address: "Hakunilantie 20, Vantaa",
    subtitle: "Aava Lakipalvelut Oy",
    kind: "recurring",
    duration: 330, // 5,5h
    locationId: "loc-r16",
    cleaningHistory: [
      { employeeId: "e24", date: "2026-11-06" },
      { employeeId: "e22", date: "2026-10-30" },
      { employeeId: "e23", date: "2026-10-23" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r17",
    address: "Myyrmäentie 27, Vantaa",
    subtitle: "Aava Lakipalvelut Oy",
    kind: "recurring",
    duration: 150, // 2,5h
    locationId: "loc-r17",
    cleaningHistory: [
      { employeeId: "e05", date: "2026-11-05" },
      { employeeId: "e04", date: "2026-10-29" },
      { employeeId: "e06", date: "2026-10-22" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r18",
    address: "Asematie 34, Vantaa",
    subtitle: "Kotisiivous, Pekka Vuori",
    kind: "recurring",
    duration: 300, // 5h
    locationId: "loc-r18",
    cleaningHistory: [
      { employeeId: "e19", date: "2026-11-04" },
      { employeeId: "e21", date: "2026-10-28" },
      { employeeId: "e22", date: "2026-10-21" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r19",
    address: "Kielotie 41, Vantaa",
    subtitle: "Kotisiivous, Anu Kinnunen",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r19",
    cleaningHistory: [
      { employeeId: "e01", date: "2026-11-03" },
      { employeeId: "e03", date: "2026-10-27" },
      { employeeId: "e04", date: "2026-10-20" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r20",
    address: "Peltolantie 48, Vantaa",
    subtitle: "Kotisiivous, Timo Karjalainen",
    kind: "recurring",
    duration: 270, // 4,5h
    locationId: "loc-r20",
    cleaningHistory: [
      { employeeId: "e12", date: "2026-11-02" },
      { employeeId: "e15", date: "2026-10-26" },
      { employeeId: "e19", date: "2026-10-19" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r21",
    address: "Hämeentie 55, Helsinki",
    subtitle: "Kide Arkkitehdit Oy",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r21",
    cleaningHistory: [
      { employeeId: "e23", date: "2026-11-27" },
      { employeeId: "e23", date: "2026-11-20" },
      { employeeId: "e01", date: "2026-11-13" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r22",
    address: "Mäkelänkatu 62, Helsinki",
    subtitle: "Kotisiivous, Tapio Kettunen",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r22",
    cleaningHistory: [
      { employeeId: "e04", date: "2026-11-26" },
      { employeeId: "e04", date: "2026-11-19" },
      { employeeId: "e13", date: "2026-11-12" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r23",
    address: "Runeberginkatu 69, Helsinki",
    subtitle: "Kide Arkkitehdit Oy",
    kind: "recurring",
    duration: 120, // 2h
    locationId: "loc-r23",
    cleaningHistory: [
      { employeeId: "e15", date: "2026-11-25" },
      { employeeId: "e15", date: "2026-11-18" },
      { employeeId: "e25", date: "2026-11-11" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r24",
    address: "Lauttasaarentie 76, Helsinki",
    subtitle: "Kotisiivous, Rami Nyman",
    kind: "recurring",
    duration: 330, // 5,5h
    locationId: "loc-r24",
    cleaningHistory: [
      { employeeId: "e27", date: "2026-11-24" },
      { employeeId: "e27", date: "2026-11-17" },
      { employeeId: "e11", date: "2026-11-10" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r25",
    address: "Kalliontie 83, Helsinki",
    subtitle: "Kotisiivous, Sanna Aalto",
    kind: "recurring",
    duration: 150, // 2,5h
    locationId: "loc-r25",
    cleaningHistory: [
      { employeeId: "e11", date: "2026-11-23" },
      { employeeId: "e11", date: "2026-11-16" },
      { employeeId: "e23", date: "2026-11-09" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r26",
    address: "Pasilankatu 90, Helsinki",
    subtitle: "Lähde Media Oy",
    kind: "recurring",
    duration: 300, // 5h
    locationId: "loc-r26",
    cleaningHistory: [
      { employeeId: "e22", date: "2026-11-20" },
      { employeeId: "e22", date: "2026-11-13" },
      { employeeId: "e05", date: "2026-11-06" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r27",
    address: "Sörnäisten rantatie 9, Helsinki",
    subtitle: "Kotisiivous, Paula Korpela",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r27",
    cleaningHistory: [
      { employeeId: "e03", date: "2026-11-19" },
      { employeeId: "e03", date: "2026-11-12" },
      { employeeId: "e21", date: "2026-11-05" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r28",
    address: "Laajasalontie 16, Helsinki",
    subtitle: "Kotisiivous, Juhani Seppälä",
    kind: "recurring",
    duration: 270, // 4,5h
    locationId: "loc-r28",
    cleaningHistory: [
      { employeeId: "e14", date: "2026-11-18" },
      { employeeId: "e14", date: "2026-11-11" },
      { employeeId: "e03", date: "2026-11-04" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r29",
    address: "Kauppamiehentie 23, Espoo",
    subtitle: "Kotisiivous, Kirsi Räsänen",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r29",
    cleaningHistory: [
      { employeeId: "e25", date: "2026-11-17" },
      { employeeId: "e25", date: "2026-11-10" },
      { employeeId: "e15", date: "2026-11-03" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r30",
    address: "Tapiolantie 30, Espoo",
    subtitle: "Kotisiivous, Matti Peltonen",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r30",
    cleaningHistory: [
      { employeeId: "e06", date: "2026-11-16" },
      { employeeId: "e06", date: "2026-11-09" },
      { employeeId: "e01", date: "2026-11-02" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r31",
    address: "Leppävaarankatu 37, Espoo",
    subtitle: "Valo Isännöinti Oy",
    kind: "recurring",
    duration: 150, // 2,5h
    locationId: "loc-r31",
    cleaningHistory: [
      { employeeId: "e21", date: "2026-11-13" },
      { employeeId: "e21", date: "2026-11-06" },
      { employeeId: "e13", date: "2026-10-30" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r32",
    address: "Matinkatu 44, Espoo",
    subtitle: "Valo Isännöinti Oy",
    kind: "recurring",
    duration: 300, // 5h
    locationId: "loc-r32",
    cleaningHistory: [
      { employeeId: "e02", date: "2026-11-12" },
      { employeeId: "e02", date: "2026-11-05" },
      { employeeId: "e25", date: "2026-10-29" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r33",
    address: "Soukankaari 51, Espoo",
    subtitle: "Kotisiivous, Kari Ahonen",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r33",
    cleaningHistory: [
      { employeeId: "e13", date: "2026-11-11" },
      { employeeId: "e13", date: "2026-11-04" },
      { employeeId: "e11", date: "2026-10-28" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r34",
    address: "Kilonkartanontie 58, Espoo",
    subtitle: "Kotisiivous, Päivi Hiltunen",
    kind: "recurring",
    duration: 270, // 4,5h
    locationId: "loc-r34",
    cleaningHistory: [
      { employeeId: "e23", date: "2026-11-10" },
      { employeeId: "e24", date: "2026-11-03" },
      { employeeId: "e24", date: "2026-10-27" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r35",
    address: "Tikkurilantie 65, Vantaa",
    subtitle: "Kotisiivous, Jukka Koskinen",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r35",
    cleaningHistory: [
      { employeeId: "e06", date: "2026-11-09" },
      { employeeId: "e05", date: "2026-11-02" },
      { employeeId: "e05", date: "2026-10-26" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r36",
    address: "Hakunilantie 72, Vantaa",
    subtitle: "Ranta Talous Oy",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r36",
    cleaningHistory: [
      { employeeId: "e22", date: "2026-11-06" },
      { employeeId: "e19", date: "2026-10-30" },
      { employeeId: "e19", date: "2026-10-23" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r37",
    address: "Myyrmäentie 79, Vantaa",
    subtitle: "Kotisiivous, Risto Laitinen",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r37",
    cleaningHistory: [
      { employeeId: "e04", date: "2026-11-05" },
      { employeeId: "e01", date: "2026-10-29" },
      { employeeId: "e01", date: "2026-10-22" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r38",
    address: "Asematie 86, Vantaa",
    subtitle: "Ranta Talous Oy",
    kind: "recurring",
    duration: 270, // 4,5h
    locationId: "loc-r38",
    cleaningHistory: [
      { employeeId: "e19", date: "2026-11-04" },
      { employeeId: "e12", date: "2026-10-28" },
      { employeeId: "e12", date: "2026-10-21" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r39",
    address: "Kielotie 5, Vantaa",
    subtitle: "Kotisiivous, Seppo Ojala",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r39",
    cleaningHistory: [
      { employeeId: "e02", date: "2026-11-03" },
      { employeeId: "e23", date: "2026-10-27" },
      { employeeId: "e23", date: "2026-10-20" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r40",
    address: "Peltolantie 12, Vantaa",
    subtitle: "Kotisiivous, Tiina Rautio",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r40",
    cleaningHistory: [
      { employeeId: "e14", date: "2026-11-02" },
      { employeeId: "e04", date: "2026-10-26" },
      { employeeId: "e04", date: "2026-10-19" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r41",
    address: "Hämeentie 19, Helsinki",
    subtitle: "Silta Partners Oy",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r41",
    cleaningHistory: [
      { employeeId: "e27", date: "2026-11-27" },
      { employeeId: "e15", date: "2026-11-20" },
      { employeeId: "e15", date: "2026-11-13" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r42",
    address: "Mäkelänkatu 26, Helsinki",
    subtitle: "Kotisiivous, Sirpa Salo",
    kind: "recurring",
    duration: 270, // 4,5h
    locationId: "loc-r42",
    cleaningHistory: [
      { employeeId: "e12", date: "2026-11-26" },
      { employeeId: "e27", date: "2026-11-19" },
      { employeeId: "e27", date: "2026-11-12" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r43",
    address: "Runeberginkatu 33, Helsinki",
    subtitle: "Kotisiivous, Juha Peltola",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r43",
    cleaningHistory: [
      { employeeId: "e24", date: "2026-11-25" },
      { employeeId: "e11", date: "2026-11-18" },
      { employeeId: "e11", date: "2026-11-11" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r44",
    address: "Lauttasaarentie 40, Helsinki",
    subtitle: "Kotisiivous, Johanna Leppänen",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r44",
    cleaningHistory: [
      { employeeId: "e06", date: "2026-11-24" },
      { employeeId: "e22", date: "2026-11-17" },
      { employeeId: "e22", date: "2026-11-10" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r45",
    address: "Kalliontie 47, Helsinki",
    subtitle: "Silta Partners Oy",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r45",
    cleaningHistory: [
      { employeeId: "e22", date: "2026-11-23" },
      { employeeId: "e03", date: "2026-11-16" },
      { employeeId: "e03", date: "2026-11-09" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r46",
    address: "Pasilankatu 54, Helsinki",
    subtitle: "Kaarna Design Oy",
    kind: "recurring",
    duration: 270, // 4,5h
    locationId: "loc-r46",
    cleaningHistory: [
      { employeeId: "e04", date: "2026-11-20" },
      { employeeId: "e14", date: "2026-11-13" },
      { employeeId: "e14", date: "2026-11-06" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r47",
    address: "Sörnäisten rantatie 61, Helsinki",
    subtitle: "Kotisiivous, Erkki Mäkinen",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r47",
    cleaningHistory: [
      { employeeId: "e19", date: "2026-11-19" },
      { employeeId: "e25", date: "2026-11-12" },
      { employeeId: "e19", date: "2026-11-05" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r48",
    address: "Laajasalontie 68, Helsinki",
    subtitle: "Kotisiivous, Merja Nurmi",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r48",
    cleaningHistory: [
      { employeeId: "e02", date: "2026-11-18" },
      { employeeId: "e06", date: "2026-11-11" },
      { employeeId: "e02", date: "2026-11-04" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r49",
    address: "Kauppamiehentie 75, Espoo",
    subtitle: "Kotisiivous, Pentti Rinne",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r49",
    cleaningHistory: [
      { employeeId: "e14", date: "2026-11-17" },
      { employeeId: "e21", date: "2026-11-10" },
      { employeeId: "e14", date: "2026-11-03" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r50",
    address: "Tapiolantie 82, Espoo",
    subtitle: "Kotisiivous, Outi Vainio",
    kind: "recurring",
    duration: 270, // 4,5h
    locationId: "loc-r50",
    cleaningHistory: [
      { employeeId: "e27", date: "2026-11-16" },
      { employeeId: "e02", date: "2026-11-09" },
      { employeeId: "e27", date: "2026-11-02" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r51",
    address: "Leppävaarankatu 89, Espoo",
    subtitle: "Kehä Consulting Oy",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r51",
    cleaningHistory: [
      { employeeId: "e12", date: "2026-11-13" },
      { employeeId: "e13", date: "2026-11-06" },
      { employeeId: "e12", date: "2026-10-30" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r52",
    address: "Matinkatu 8, Espoo",
    subtitle: "Kehä Consulting Oy",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r52",
    cleaningHistory: [
      { employeeId: "e25", date: "2026-11-12" },
      { employeeId: "e24", date: "2026-11-05" },
      { employeeId: "e25", date: "2026-10-29" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r53",
    address: "Soukankaari 15, Espoo",
    subtitle: "Kotisiivous, Marika Hirvonen",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r53",
    cleaningHistory: [
      { employeeId: "e11", date: "2026-11-11" },
      { employeeId: "e05", date: "2026-11-04" },
      { employeeId: "e11", date: "2026-10-28" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r54",
    address: "Kilonkartanontie 22, Espoo",
    subtitle: "Kotisiivous, Sami Mattila",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r54",
    cleaningHistory: [
      { employeeId: "e23", date: "2026-11-10" },
      { employeeId: "e19", date: "2026-11-03" },
      { employeeId: "e23", date: "2026-10-27" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r55",
    address: "Tikkurilantie 29, Vantaa",
    subtitle: "Kotisiivous, Anja Hänninen",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r55",
    cleaningHistory: [
      { employeeId: "e05", date: "2026-11-09" },
      { employeeId: "e01", date: "2026-11-02" },
      { employeeId: "e05", date: "2026-10-26" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r56",
    address: "Hakunilantie 36, Vantaa",
    subtitle: "Pohjola Tilat Oy",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r56",
    cleaningHistory: [
      { employeeId: "e21", date: "2026-11-06" },
      { employeeId: "e12", date: "2026-10-30" },
      { employeeId: "e21", date: "2026-10-23" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r57",
    address: "Myyrmäentie 43, Vantaa",
    subtitle: "Kotisiivous, Nina Anttila",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r57",
    cleaningHistory: [
      { employeeId: "e03", date: "2026-11-05" },
      { employeeId: "e23", date: "2026-10-29" },
      { employeeId: "e03", date: "2026-10-22" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r58",
    address: "Asematie 50, Vantaa",
    subtitle: "Pohjola Tilat Oy",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r58",
    cleaningHistory: [
      { employeeId: "e15", date: "2026-11-04" },
      { employeeId: "e04", date: "2026-10-28" },
      { employeeId: "e15", date: "2026-10-21" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r59",
    address: "Kielotie 57, Vantaa",
    subtitle: "Kotisiivous, Paavo Kinnari",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r59",
    cleaningHistory: [
      { employeeId: "e01", date: "2026-11-03" },
      { employeeId: "e15", date: "2026-10-27" },
      { employeeId: "e01", date: "2026-10-20" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r60",
    address: "Peltolantie 64, Vantaa",
    subtitle: "Kotisiivous, Sari Tervo",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r60",
    cleaningHistory: [
      { employeeId: "e13", date: "2026-11-02" },
      { employeeId: "e27", date: "2026-10-26" },
      { employeeId: "e13", date: "2026-10-19" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r61",
    address: "Hämeentie 71, Helsinki",
    subtitle: "Esimerkki Analytics Oy",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r61",
    cleaningHistory: [
      { employeeId: "e11", date: "2026-11-27" },
      { employeeId: "e11", date: "2026-11-20" },
      { employeeId: "e25", date: "2026-11-13" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r62",
    address: "Mäkelänkatu 78, Helsinki",
    subtitle: "Kotisiivous, Elisa Mikkola",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r62",
    cleaningHistory: [
      { employeeId: "e22", date: "2026-11-26" },
      { employeeId: "e22", date: "2026-11-19" },
      { employeeId: "e11", date: "2026-11-12" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r63",
    address: "Runeberginkatu 85, Helsinki",
    subtitle: "Kotisiivous, Joonas Luoma",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r63",
    cleaningHistory: [
      { employeeId: "e23", date: "2026-11-25" },
      { employeeId: "e03", date: "2026-11-18" },
      { employeeId: "e03", date: "2026-11-11" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r64",
    address: "Lauttasaarentie 4, Helsinki",
    subtitle: "Kotisiivous, Riitta Paananen",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r64",
    cleaningHistory: [
      { employeeId: "e05", date: "2026-11-24" },
      { employeeId: "e14", date: "2026-11-17" },
      { employeeId: "e14", date: "2026-11-10" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r65",
    address: "Kalliontie 11, Helsinki",
    subtitle: "Kotisiivous, Tomi Väisänen",
    kind: "recurring",
    duration: 240, // 4h
    locationId: "loc-r65",
    cleaningHistory: [
      { employeeId: "e21", date: "2026-11-23" },
      { employeeId: "e25", date: "2026-11-16" },
      { employeeId: "e21", date: "2026-11-09" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r66",
    address: "Veturitie 12, Helsinki",
    subtitle: "Kotisiivous, Helena Mäkelä",
    kind: "recurring",
    duration: 120, // 2h
    locationId: "loc-r66",
    cleaningHistory: [
      { employeeId: "e03", date: "2026-11-27" },
      { employeeId: "e03", date: "2026-11-20" },
      { employeeId: "e03", date: "2026-11-13" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r67",
    address: "Kilonkartanontie 6, Espoo",
    subtitle: "Kotisiivous, Jukka Laine",
    kind: "recurring",
    duration: 210, // 3,5h
    locationId: "loc-r67",
    cleaningHistory: [
      { employeeId: "e14", date: "2026-11-26" },
      { employeeId: "e14", date: "2026-11-19" },
      { employeeId: "e14", date: "2026-11-12" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r68",
    address: "Koivukylänväylä 25, Vantaa",
    subtitle: "Kotisiivous, Mari Hämäläinen",
    kind: "recurring",
    duration: 90, // 1,5h
    locationId: "loc-r68",
    cleaningHistory: [
      { employeeId: "e13", date: "2026-11-25" },
      { employeeId: "e13", date: "2026-11-18" },
      { employeeId: "e13", date: "2026-11-11" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r69",
    address: "Pohjoisranta 8, Helsinki",
    subtitle: "Aava Toimistopalvelut Oy",
    kind: "recurring",
    duration: 180, // 3h
    locationId: "loc-r69",
    cleaningHistory: [
      { employeeId: "e05", date: "2026-11-24" },
      { employeeId: "e05", date: "2026-11-17" },
      { employeeId: "e05", date: "2026-11-10" },
    ],
    plannedCleaningDates: [],
  },
  {
    id: "r70",
    address: "Niittykummuntie 2, Espoo",
    subtitle: "Kotisiivous, Petri Kallio",
    kind: "recurring",
    duration: 150, // 2,5h
    locationId: "loc-r70",
    cleaningHistory: [
      { employeeId: "e22", date: "2026-11-23" },
      { employeeId: "e22", date: "2026-11-16" },
      { employeeId: "e22", date: "2026-11-09" },
    ],
    plannedCleaningDates: [],
  },
];
