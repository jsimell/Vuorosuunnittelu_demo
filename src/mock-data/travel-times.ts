import { oneTime } from "./one-time-locations";
import { recurring } from "./recurring-locations";

/**
 * Stable mock routing nodes cover all customer sites.
 * Coordinates are fictional kilometer offsets around Helsinki, Espoo, and Vantaa centers;
 * the model estimates a road journey with a modest urban-road factor and baseline time.
 */
export const travelLocationIds = [
  ...recurring.map(({ locationId }) => locationId),
  ...oneTime.map(({ locationId }) => locationId),
];

type Point = { x: number; y: number };
const cityCenters: Point[] = [
  { x: 0, y: 0 },
  { x: -8, y: -4 },
  { x: 13, y: 6 },
];
const coordinates = new Map<string, Point>(
  travelLocationIds.map((id, index) => {
    // Interleave the three metro areas so every dataset generation uses a balanced service area.
    const city = index % 3;
    const sequence = Math.floor(index / 3);
    const center = cityCenters[city];
    const x = center.x + ((sequence * 7) % 19) * 0.55 - 4.95;
    const y = center.y + ((sequence * 11) % 17) * 0.48 - 3.84;
    return [id, { x, y }];
  }),
);

/** Symmetric deterministic estimate; returning the same minutes in both directions is intentional. */
export function getTravelTime(fromLocationId: string, toLocationId: string): number | undefined {
  if (fromLocationId === toLocationId) return 0;
  const from = coordinates.get(fromLocationId);
  const to = coordinates.get(toLocationId);
  if (!from || !to) return undefined;
  const distanceKm = Math.hypot(from.x - to.x, from.y - to.y);
  // Keep the mock focused on typical metro-area trips, with a small deterministic variation.
  const estimate = 12 + distanceKm * 0.45 + ((fromLocationId.length + toLocationId.length) % 4);
  // Travel estimates are intentionally coarse: 15-minute increments avoid false precision and match the timetable timing block sizes.
  const roundedEstimate = Math.round(estimate / 15) * 15;
  return Math.min(45, Math.max(15, roundedEstimate));
}
