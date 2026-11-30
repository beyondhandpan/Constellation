# Constellation — Hold space for every sound

Play 12 MainStage instruments from an Embodme Erae 2 with MPE, per-patch note latching, and synced latch-indicator lights on the Erae surface.

**Demo video:** https://youtu.be/xQWb0LF4U4I

**Status:** working prototype, shared for feedback from Embodme and other Erae 2 / MainStage users.

## How it fits together

```
Erae 2 (MPE, 2 layouts) ──► MainStage 4.3.1 (sets of 12 patches, Scripter latch on each)
        ▲                           ▲  │
        │ indicator CCs             │  │ patch changes / latch state
Mac TouchOSC "Bridge" ◄──► iPad TouchOSC panel
        ▲                           ▲
        │ /bank (OSC)               │ /patchname, /cards (OSC)
        └──── Patch name helper (AppleScript, reads MainStage's patch list) ────┘
```

- **Layout 1** pages: Pigments 1, 2, 3 / Omnisphere 1, 2, 3 (patches P0, P1, P4 / P2, P3, P5).
- **Layout 2**: patches P6–P11, in order.
- **Latch:** Ch 1 CC28 = 127 toggles latch on the active patch. CC29 >= 64 forces latch off (safe any time; used by CLEAR ALL).
- **Big libraries:** each set holds 12 patches (P0–P11) and has its own MainStage bank. The Bridge sends Bank Select so the Erae's program changes land in the right set. See `docs/LIBRARY_SETUP.md`.
- **Indicators:** the Bridge sends Ch 4, CC 70 + patch number (127 = on, 0 = off) to the Erae only. It resends all 12 about 300 ms after a layout change (CC102–109 on Ch 16) and after CLEAR ALL.

## Contents

| Path | What |
|---|---|
| `mainstage/scripter_v1_8.js` | Current Scripter latch script. Paste into each patch's Scripter; change only the `TAG` line. Blocks Program Change and Bank Select from reaching the instrument. |
| `touchosc/Bridge_v2.17.tosc` | Current Mac TouchOSC bridge (MIDI: 1 Erae, 2 iPad, 3 IAC Bus 1, 4 IAC Bus 2; OSC connection 1 UDP receive 9001). Sends Bank Select and runs CLEAR ALL. |
| `touchosc/iPad_v1.22.tosc` | Current iPad panel: live set/patch name, six patch cards with synth icons, latch marks, BPM readout. |
| `helper/PatchNameHelper_v9.applescript` | Mac only. Reads MainStage's patch list and sends names, cards and the bank. Run it inside Script Editor. |
| `mainstage/tempo_sender.js` | Scripter that sends the MainStage tempo and play/stop state to the iPad. |
| `erae/` | Erae Lab layout exports (Layout 1 and 2). |
| `docs/` | START_OF_SESSION.md checklist, Erae Lab setup, MainStage setup, library setup, porting notes, Launch Control XL 3 notes, master clock/tempo, looper. |
| `tests/` | Offline tests (run from `tests/`): `node scripter_test.js`, `node tempo_test.js` |
| `mainstage/scripter_v1_4.js`, `touchosc/Bridge_v2.7.tosc`, `touchosc/Bridge_v2.11.tosc`, `touchosc/iPad_v1.13.tosc` | Older versions, kept for reference. Do not use with the files above. |

## Requirements

Embodme Erae 2 (firmware 2.1.3 recommended), Erae Lab, macOS, MainStage 4.3.1, Arturia Pigments, Spectrasonics Omnisphere, TouchOSC (Mac and iPad), IAC Driver enabled (Bus 1 and Bus 2). The helper needs Accessibility permission for Script Editor. Instrument patches are not included.

## Known issues

- Latching more than about three patches' notes at once can cause audio cutouts with heavy reverbs. Keep three or fewer latched instruments.
- Erae Lab cannot copy/paste elements or reuse presets between layouts, so each indicator dot is built by hand.
- Erae looper tested with Constellation; see `docs/LOOPER.md`. CLEAR ALL with five latched patches did not finish cleanly.
- The BPM shown on the Erae screen does not update when following an external MainStage clock (the tempo itself follows).
- A patch can come back still latched after a set change (MainStage does not tell the script when a patch is selected). Press CLEAR ALL before Next/Previous Set.
- CLEAR ALL reaches only the currently selected set.
- Use Bridge v2.17 with helper v9 and iPad v1.22. Older bridges do not send the bank or the latch lights.

## License

MIT. See `LICENSE`.
