import type { OneTimeLocation } from "./types";
import { householdCustomer } from "./household-customers";

/** Twenty unplanned jobs split evenly across the five main metropolitan areas. */
const jobs: Array<Pick<OneTimeLocation, "address" | "subtitle" | "duration" | "orderDate">> = [
  // Espoo: Tapiola, Leppävaara, Matinkylä, and Kauklahti.
  { address: "Tapiolantie 12, Espoo", subtitle: `Muuttosiivous, ${householdCustomer(60).replace("Kotisiivous, ", "")}`, duration: 300, orderDate: "2026-11-25" },
  { address: "Leppävaarankatu 8, Espoo", subtitle: `Muuttosiivous, ${householdCustomer(61).replace("Kotisiivous, ", "")}`, duration: 360, orderDate: "2026-11-23" },
  { address: "Matinkatu 4, Espoo", subtitle: householdCustomer(62), duration: 150, orderDate: "2026-11-27" },
  { address: "Kauppamiehentie 7, Espoo", subtitle: "Muuttosiivous, Keila Toimistopalvelut Oy", duration: 240, orderDate: "2026-11-20" },
  // Vantaa: Tikkurila, Myyrmäki, Koivukylä, and Kivistö.
  { address: "Asematie 6, Vantaa", subtitle: `Muuttosiivous, ${householdCustomer(63).replace("Kotisiivous, ", "")}`, duration: 330, orderDate: "2026-11-26" },
  { address: "Rautkallionkatu 3, Vantaa", subtitle: `Muuttosiivous, ${householdCustomer(64).replace("Kotisiivous, ", "")}`, duration: 300, orderDate: "2026-11-21" },
  { address: "Koivukylänväylä 22, Vantaa", subtitle: householdCustomer(65), duration: 120, orderDate: "2026-11-28" },
  { address: "Tikkurilantie 18, Vantaa", subtitle: "Muuttosiivous, Vantaan Muuttopalvelu Oy", duration: 420, orderDate: "2026-11-18" },
  // Northern Helsinki: Malmi, Oulunkylä, Pukinmäki, and Paloheinä.
  { address: "Malmin kauppatie 10, Helsinki", subtitle: `Muuttosiivous, ${householdCustomer(66).replace("Kotisiivous, ", "")}`, duration: 360, orderDate: "2026-11-24" },
  { address: "Oulunkyläntie 5, Helsinki", subtitle: `Muuttosiivous, ${householdCustomer(67).replace("Kotisiivous, ", "")}`, duration: 300, orderDate: "2026-11-22" },
  { address: "Pukinmäenkaari 6, Helsinki", subtitle: householdCustomer(68), duration: 180, orderDate: "2026-11-29" },
  { address: "Paloheinäntie 14, Helsinki", subtitle: "Toimistosiivous, Pohjoinen LVI-palvelut Oy", duration: 210, orderDate: "2026-11-19" },
  // Western Helsinki: Lauttasaari, Munkkiniemi, Haaga, and Pitäjänmäki.
  { address: "Lauttasaarentie 21, Helsinki", subtitle: `Muuttosiivous, ${householdCustomer(69).replace("Kotisiivous, ", "")}`, duration: 330, orderDate: "2026-11-27" },
  { address: "Munkkiniemen puistotie 9, Helsinki", subtitle: `Muuttosiivous, ${householdCustomer(70).replace("Kotisiivous, ", "")}`, duration: 390, orderDate: "2026-11-17" },
  { address: "Kauppalantie 15, Helsinki", subtitle: householdCustomer(71), duration: 135, orderDate: "2026-11-26" },
  { address: "Valimotie 21, Helsinki", subtitle: "Kertasiivous, Studio Valo Oy", duration: 240, orderDate: "2026-11-20" },
  // Eastern Helsinki: Herttoniemi, Kulosaari, Kontula, and Vuosaari.
  { address: "Herttoniemenranta 6, Helsinki", subtitle: `Muuttosiivous, ${householdCustomer(72).replace("Kotisiivous, ", "")}`, duration: 300, orderDate: "2026-11-24" },
  { address: "Kulosaarentie 12, Helsinki", subtitle: `Muuttosiivous, ${householdCustomer(73).replace("Kotisiivous, ", "")}`, duration: 360, orderDate: "2026-11-16" },
  { address: "Ostostie 4, Helsinki", subtitle: householdCustomer(74), duration: 150, orderDate: "2026-11-28" },
  { address: "Vuotie 45, Helsinki", subtitle: "Kertasiivous, Itä-Helsingin Huolto Oy", duration: 180, orderDate: "2026-11-21" },
];

export const oneTime: OneTimeLocation[] = jobs.map((job, i) => ({
  ...job,
  id: `o${String(i + 1).padStart(2, "0")}`,
  kind: "one-time",
  locationId: `loc-o${String(i + 1).padStart(2, "0")}`,
  // Assignment dates are derived from and persisted with the supervisor's weekly plan.
  plannedCleaningDate: null,
}));
