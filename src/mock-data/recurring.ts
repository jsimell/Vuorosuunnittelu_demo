import { employees } from "./employees";
import { householdCustomer } from "./household-customers";
import type { RecurringLocation } from "./types";

/** Recurring household and office accounts. Durations are cleaning minutes only. */
const streets = [
  ["Helsinki", "Hämeentie"], ["Helsinki", "Mäkelänkatu"], ["Helsinki", "Runeberginkatu"], ["Helsinki", "Lauttasaarentie"],
  ["Helsinki", "Kalliontie"], ["Helsinki", "Pasilankatu"], ["Helsinki", "Sörnäisten rantatie"], ["Helsinki", "Laajasalontie"],
  ["Espoo", "Kauppamiehentie"], ["Espoo", "Tapiolantie"], ["Espoo", "Leppävaarankatu"], ["Espoo", "Matinkatu"],
  ["Espoo", "Soukankaari"], ["Espoo", "Kilonkartanontie"], ["Vantaa", "Tikkurilantie"], ["Vantaa", "Hakunilantie"],
  ["Vantaa", "Myyrmäentie"], ["Vantaa", "Asematie"], ["Vantaa", "Kielotie"], ["Vantaa", "Peltolantie"],
];
const companies = ["Kehä Consulting Oy", "Pohjola Tilat Oy", "Esimerkki Analytics Oy", "Aava Lakipalvelut Oy", "Kide Arkkitehdit Oy", "Lähde Media Oy", "Valo Isännöinti Oy", "Ranta Talous Oy", "Silta Partners Oy", "Kaarna Design Oy"];
const longOfficeMinutes: Record<number, number> = { 4: 360, 9: 420, 16: 390, 22: 330, 31: 420, 37: 360, 44: 405, 51: 420, 57: 375 };
const recentDates = ["2026-11-27", "2026-11-26", "2026-11-25", "2026-11-24", "2026-11-23", "2026-11-20", "2026-11-19", "2026-11-18", "2026-11-17", "2026-11-16", "2026-11-13", "2026-11-12", "2026-11-11", "2026-11-10", "2026-11-09", "2026-11-06", "2026-11-05", "2026-11-04", "2026-11-03", "2026-11-02"];

export const recurring: RecurringLocation[] = Array.from({ length: 60 }, (_, i) => {
  const [city, street] = streets[i % streets.length];
  const office = i % 5 === 0 || Object.hasOwn(longOfficeMinutes, i);
  const customer = office ? companies[Math.floor(i / 5) % companies.length] : householdCustomer(i);
  // A weekday cadence is reflected by three older, descending history dates and real cleaner IDs.
  const base = new Date(`${recentDates[i % recentDates.length]}T00:00:00`);
  const cleaningHistory = [0, 7, 14].map((daysAgo, visitIndex) => {
    const date = new Date(base);
    date.setDate(date.getDate() - daysAgo);
    const cleaner = employees[(i * 7 + visitIndex * 11) % employees.length];
    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    return { employeeId: cleaner.id, date: dateString };
  });
  return {
    id: `r${String(i + 1).padStart(2, "0")}`,
    address: `${street} ${3 + ((i * 7) % 88)}, ${city}`,
    subtitle: customer,
    kind: "recurring",
    duration: longOfficeMinutes[i] ?? (office ? [150, 180, 210, 240, 270][i % 5] : [90, 120, 150, 180, 210, 240, 270][i % 7]),
    locationId: `loc-r${String(i + 1).padStart(2, "0")}`,
    cleaningHistory,
    // The demo opens with no visits planned; confirmed week-plan assignments provide dates in the UI.
    plannedCleaningDates: [],
  };
});
