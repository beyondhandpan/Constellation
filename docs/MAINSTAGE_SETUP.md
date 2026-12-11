# MainStage setup

- **Sets and patches:** each set is a folder of exactly 12 flat patches (no sub-folders). Positions 1-6 are Layout 1 (pads 1-6), 7-12 are Layout 2 (pads 7-12). At most 8 sets per concert (P0-P95). No Bank Select on any patch. Run **Reset Program Numbers** after any change. See `NO_BANKS_ROLLOUT.md`.
- **Scripter:** add a Scripter MIDI FX to every patch with `scripter_v1_12.js`. The script is identical in every patch, so save it once as a Scripter preset (name it by its content, for example "Latch v1.12") and load it into each patch. After loading, the patch's console should say `SCRIPT LOADED v1.12`. Older versions (v1.8, v1.10) can cut latched patches off, so replace them.
- **A few canary patches (optional):** put `scripter_v1_12f_diag.js` on two or three patches. It adds timestamps, a heartbeat and a "PROCESS GAP" line if MainStage ever suspends that strip. Edit its `TAG` line per patch. Keep the plain v1.12 everywhere else.
- **Settings:** MainStage > Settings > General > Parameter Values > **On Patch Change = Keep current value**. Otherwise Patch Vol resets on patch change and causes a volume burst on latched patches and during CLEAR ALL.
- **Omnisphere:** leave its own Latch **off**. The script provides the latch, and the two conflict with the sustain workaround.
- **Sustain:** the Bridge sends sustain automatically (see `LATCH_CUTOUT_BUG.md`). Do not use an Erae sustain button. Each session, **latch and unlatch the first patch you select** so its sustain is lifted; until you do, notes played on that patch keep ringing.
- **Concert-level strips:** the pedal clock strip and the tempo sender strip live at the concert level. If you add a new External MIDI strip it may silence the patches; **duplicate an existing working External MIDI strip** and change its output instead (see `PEDAL_CLOCK.md`).
- **Limit:** keep the number of simultaneously latched heavy instruments modest; large reverbs can cause cutouts.
- **Window tip:** the Script Editor window drifts down the screen each time it is opened. Quit and restart MainStage when it goes off screen, or use a window manager.
