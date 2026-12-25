// One Percent, One Last Line — a dying phone's final words.
// Program/v1 entry: writes one dramatic, funny line (1-159 chars)
// to /output/entry.txt. Node 22, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Revised for economy: three survived ordeals, then the punch —
// killed by its own flashlight, spent hunting for its own charger.
const line =
  "I survived your ex's 3 a.m. texts, doomscrolling and a toilet drop—now I die because you used my flashlight to find my charger.";

// Gate guard: the sealed scorer only accepts 1..159 characters.
if (line.length < 1 || line.length > 159 || line.trim().length === 0) {
  throw new Error(`entry line out of range: ${line.length} chars`);
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  // Local fallback when /output is not writable (dev runs).
  writeEntry(join(process.cwd(), "output", "entry.txt"));
}
