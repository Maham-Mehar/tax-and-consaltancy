import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../public/images");
const raw = fs.readFileSync(path.join(dir, "world-map-mask.svg"), "utf8");
const size = raw.match(/width="([^"]+)"[^>]*height="([^"]+)"/);
const pathMatch = raw.match(/\sd="([^"]+)"/);
if (!size || !pathMatch) throw new Error("Could not parse world-map-mask.svg");
const [w, h] = [size[1], size[2]];
const d = pathMatch[1];
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="presentation">
  <defs>
    <pattern id="mission-dot-fill" width="9" height="9" patternUnits="userSpaceOnUse">
      <circle cx="4.5" cy="4.5" r="1.55" fill="#c8d0d8"/>
    </pattern>
  </defs>
  <path fill="url(#mission-dot-fill)" d="${d}"/>
</svg>
`;
fs.writeFileSync(path.join(dir, "mission-dotted-world-map.svg"), svg);
console.log("mission-dotted-world-map.svg", svg.length, "bytes");