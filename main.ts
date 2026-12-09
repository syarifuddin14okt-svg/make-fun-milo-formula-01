// Scene-Locked: The Milo Animation Formula — make.fun text entry (limit 1000 chars)
// Revision: first draft listed scenes only; revised to lock character reference, seed, palette, sound motif, and QC checks before animating, so Milo stays identical across every cut.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;
const entry = `MILO FORMULA—LOCK FIRST, ANIMATE SECOND. 1) LOCK: sheet: chubby orange tabby, cream muzzle/belly/tail-tip, green eyes, pink nose, 3 forehead stripes, blue scarf, brass bell; palette #F28C28/#FFF3D6/#2E6F8E. Reuse reference every scene; negative: extra limbs, color shift, scarf/bell loss, text. 2) TEMPLATE: "[Milo lock] in [scene], [one action], [camera], rainy night, warm lantern key vs teal rain fill, soft 3D fur, 16:9, same character, seed 4217." 3) WORKFLOW: 6-shot board → Flux/Midjourney keyframes (ref, weight 80, seed 4217) → Kling/Runway image-to-video 5s, motion 4, slow dolly → CapCut/Premiere 24fps, one LUT, rain -18dB, same meow+bell motif, upscale 1080p. 4) SCENES: 1 rainy street, shakes wet paw; 2 lantern flickers, ears lift; 3 tiptoes puddles, matching reflection; 4 noses lantern, glow warms fur; 5 light leads home; 6 doorstep, dripping scarf, bell chime, fade. 5) QC: check stripes/scarf/bell/eyes each cut; regenerate drift—never accept a new cat.`;

if (entry.length > LIMIT) throw new Error(`Entry ${entry.length} exceeds ${LIMIT}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length}/${LIMIT} chars)`);
