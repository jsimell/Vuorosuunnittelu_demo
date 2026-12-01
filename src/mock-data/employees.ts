import type { Employee } from "./types";

/** Thirty fictional team members split evenly across the three employment categories. */
const names = [
  "Aino Laaksonen", "Mikael Virtanen", "Sofia Niemi", "Elias Korhonen", "Emilia Heikkinen",
  "Leo Mäkinen", "Olivia Hämäläinen", "Onni Laine", "Ella Koskinen", "Eetu Järvinen",
  "Venla Lehtonen", "Noah Saarinen", "Aada Salminen", "Oliver Lindholm", "Iida Rantanen",
  "Matias Kallio", "Helmi Karjalainen", "Aaro Jokinen", "Siiri Lehto", "Daniel Ahonen",
  "Lumi Niskanen", "Joel Turunen", "Eevi Seppälä", "Anton Niemelä", "Mila Kinnunen",
  "Rasmus Miettinen", "Sanni Mäkelä", "Arttu Peltonen", "Linnea Aaltonen", "Joonas Hiltunen",
  "Noora Vainio", "Samuel Salonen", "Anniina Tuomi", "Oskari Vuori", "Kerttu Halla",
  "Benjamin Korpela", "Alina Räsänen", "Vilho Peltola", "Sara Leppänen", "Isak Toivonen",
];
const homes = ["home-helsinki-kallio", "home-helsinki-pasila", "home-espoo-leppavaara", "home-espoo-tapiola", "home-vantaa-tikkurila", "home-helsinki-kontula", "home-espoo-matinkyla", "home-vantaa-myrmaki"];

// Permanent full-time staff tend toward the upper end of Kotova's post-training range.
const fullTimeWages = [16.30, 16.18, 16.12, 16.05, 16.00, 15.98, 15.94, 15.91, 15.88, 15.84, 15.80, 15.76, 15.70, 15.62];
const partTimeWages = [15.92, 15.85, 15.78, 15.72, 15.66, 15.60, 15.55, 15.50, 15.46, 15.42, 15.38, 15.34, 15.30, 15.26, 15.21, 12.50];
const gigWages = [16.00, 15.96, 15.91, 15.87, 15.82, 15.78, 15.69, 15.58, 15.43, 15.25];

export const employees: Employee[] = names.slice(0, 30).map((name, i) => {
  const employmentCategory = i < 10 ? "full-time" : i < 20 ? "part-time" : "gig-worker";
  const groupIndex = employmentCategory === "full-time" ? i : employmentCategory === "part-time" ? i - 10 : i - 20;
  const isInTraining = employmentCategory === "part-time" && groupIndex === 9;
  const wage = employmentCategory === "full-time" ? fullTimeWages[groupIndex] : employmentCategory === "part-time" ? partTimeWages[groupIndex] : gigWages[groupIndex];
  const weeklyHours = employmentCategory === "full-time" ? [37.5, 38, 40, 36, 39, 37, 40, 35, 38, 36, 39, 40, 34, 37][groupIndex] : employmentCategory === "part-time" ? [24, 20, 28, 16, 25, 18, 30, 22, 14, 26, 19, 23, 12, 27, 17, 20][groupIndex] : [12, 18, 10, 24, 16, 20, 14, 22, 11, 17][groupIndex];
  return { id: `e${String(i + 1).padStart(2, "0")}`, name, employmentCategory, weeklyHours, wage, isInTraining, startingLocationId: homes[(i * 3 + Math.floor(i / 5)) % homes.length] };
});

/** Fictional employee home/start nodes used by the deterministic local travel model. */
export const employeeStartingLocations = homes;
