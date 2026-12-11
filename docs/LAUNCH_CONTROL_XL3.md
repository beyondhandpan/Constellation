# Novation Launch Control XL 3 (optional)

Custom mode "Constellation 01": faders CC53-60 on Ch 3, buttons CC37-52 (Button 1 CC52 on Ch 3), knobs CC13-36.
After a power cycle the unit starts in Mode 16: press Mode, then select the Constellation slot.
Plug directly into the Mac, not a hub, and close Components when testing.
MainStage: hardware assignments are concert level; patch-level mappings override them.

## Faders (Ch 3)

| Fader | CC | Does |
|---|---|---|
| 1 | 53 | Patch volume (also moves the iPad volume bar) |
| 2 | 54 | Global volume |
| 3 | 55 | Global modulation wheel (CC1 to all patches) |
| 4-8 | 56-60 | Free |

Fader 3 is mapped at concert level: Screen Control "Modulation" > Map Parameter > Send to All > Keyboard 1 > 1 (Modulation). Patches receive it as CC1 on channel 3; the latch script passes it through. To see layout controls move, click **Workspace** and then **Perform**.

## Tempo and transport
Concert level, MainStage Actions: bottom-right knob CC36 Ch 1 = **Tempo / Tap Tempo** (range 60-120, set in the Screen Control Inspector in Edit mode; change it to taste); button above it CC44 Ch 1 = **Play/Stop**. See `MASTER_CLOCK.md`.
