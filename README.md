# Scene-Locked: The Milo Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) [![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/syarifuddin14okt-svg/make-fun-milo-formula-01/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard) [![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/syarifuddin14okt-svg/make-fun-milo-formula-01/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

## Entry

MILO FORMULA—LOCK FIRST, ANIMATE SECOND. 1) LOCK: sheet: chubby orange tabby, cream muzzle/belly/tail-tip, green eyes, pink nose, 3 forehead stripes, blue scarf, brass bell; palette #F28C28/#FFF3D6/#2E6F8E. Reuse reference every scene; negative: extra limbs, color shift, scarf/bell loss, text. 2) TEMPLATE: "[Milo lock] in [scene], [one action], [camera], rainy night, warm lantern key vs teal rain fill, soft 3D fur, 16:9, same character, seed 4217." 3) WORKFLOW: 6-shot board → Flux/Midjourney keyframes (ref, weight 80, seed 4217) → Kling/Runway image-to-video 5s, motion 4, slow dolly → CapCut/Premiere 24fps, one LUT, rain -18dB, same meow+bell motif, upscale 1080p. 4) SCENES: 1 rainy street, shakes wet paw; 2 lantern flickers, ears lift; 3 tiptoes puddles, matching reflection; 4 noses lantern, glow warms fur; 5 light leads home; 6 doorstep, dripping scarf, bell chime, fade. 5) QC: check stripes/scarf/bell/eyes each cut; regenerate drift—never accept a new cat.

## Explanation

A studio-ready formula that locks Milo's design, palette, seed, lighting, and sound motif before animating, then applies a fixed prompt template and tool chain scene by scene from the rainy street to the lantern's glow, with a QC pass that rejects any character drift. The entry is 973 of 1000 characters.

## Run

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and logs the character count; fails if the entry exceeds 1000 characters.
