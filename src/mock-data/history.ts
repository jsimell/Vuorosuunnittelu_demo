import { recurring } from "./recurring";
import type { CleaningHistoryEntry } from "./types";

/** Compatibility index for UI sorting/cards; canonical history lives on each recurring location. */
export const history: Record<string, CleaningHistoryEntry[]> = Object.fromEntries(
  recurring.map((location) => [location.id, location.cleaningHistory]),
);
