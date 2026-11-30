# MainStage setup

- Sets of 12 patches P0–P11 (Layout 1 = P0–P5, Layout 2 = P6–P11). Add a Scripter MIDI FX to each patch with `scripter_v1_8.js`, changing only the `TAG` line. The `TAG` is only a label in the console.
- Only the selected set is reachable from the Erae. CC28 on Ch 1 toggles the latch on the selected patch.
- With more than one set, give each set its own bank: see `LIBRARY_SETUP.md`.
- Keep three or fewer latched heavy instruments to avoid cutouts with big reverbs.
- MainStage > Settings > General > Parameter Values > **On Patch Change = Keep current value**. Otherwise Patch Vol resets to its saved value when you change patches, which causes a full-volume burst on latched patches and during CLEAR ALL.
