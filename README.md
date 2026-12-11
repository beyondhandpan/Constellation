# Constellation: Hold space for every sound

Play hundreds of MainStage instruments from an Embodme Erae 2 with MPE, per-patch note latching, and synced latch-indicator lights on the Erae surface.

**Demo video:** https://youtu.be/xQWb0LF4U4I

**Status:** working prototype, in regular use. Shared for feedback from Embodme and other Erae 2 / MainStage users.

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

- **No banks.** Every patch has a unique program number across the concert. Set N holds patches N*12 to N*12+11 (set 0 = P0-P11, set 1 = P12-P23, and so on). Up to 8 sets per concert.
- **Pads:** the 12 Erae pads send CC 106-117 (Ch 1) to the Bridge. The Bridge sends the real Program Change (set x 12 + pad) to MainStage on IAC Bus 2 and tells the iPad.
- **Layout 1** = pads 1-6, **Layout 2** = pads 7-12 (two halves of the pad grid in Erae Lab; both address the current set).
- **Latch:** Ch 1 CC28 = 127 toggles latch on the selected patch (goes from the Erae straight to MainStage). CC29 >= 64 forces latch off (used by CLEAR ALL).
- **Indicators:** the Bridge sends Ch 4, CC 70 + patch number (127 = on, 0 = off) to the Erae only. Layout switch is CC102-109 on Ch 16.
- **Automatic sustain:** the Bridge sends sustain (CC64 127) to MainStage shortly after the first pad press of a session, and again after CLEAR ALL and set changes. This keeps latched patches alive. **Start of every session: latch and unlatch the first patch you select**, so its sustain is lifted. See `docs/START_OF_SESSION.md` and `docs/LATCH_CUTOUT_BUG.md`.
- **Tempo and clock:** MainStage's tempo drives the Erae looper, the iPad BPM display and (optionally) delay pedals over MIDI clock. See `docs/MASTER_CLOCK.md` and `docs/PEDAL_CLOCK.md`.

## Current versions

| What | File |
|---|---|
| Scripter latch (every patch, identical, no edits) | `mainstage/scripter_v1_12.js` |
| Scripter latch with timestamps and a heartbeat (a few "canary" patches, optional) | `mainstage/scripter_v1_12f_diag.js` |
| Tempo to the iPad | `mainstage/tempo_sender.js` |
| Mac Bridge | `touchosc/Bridge_v2.27.tosc` |
| iPad panel | `touchosc/iPad_v1.23.tosc` |
| Patch name helper (Mac, Script Editor) | `helper/PatchNameHelper_v13.applescript` |
| Erae layouts | `erae/` |

## Docs

| Doc | What |
|---|---|
| `docs/START_OF_SESSION.md` | The checklist to run every time |
| `docs/MAINSTAGE_SETUP.md` | MainStage settings and patch setup |
| `docs/ERAE_LAB_SETUP.md` | Pad CCs, latch dots, layout switching |
| `docs/NO_BANKS_ROLLOUT.md` | The no-banks structure and its rules (including renumbering after copying sets) |
| `docs/LIBRARY_SETUP.md` | Building big libraries: sets, helper, Bridge connections |
| `docs/MOVING_PATCHES.md` | Moving patches between concerts |
| `docs/LATCH_CUTOUT_BUG.md` | The intermittent MainStage cutout, the workaround, how to recover |
| `docs/MASTER_CLOCK.md` | Tempo knob, Play/Stop, Erae clock, iPad BPM |
| `docs/PEDAL_CLOCK.md` | MIDI clock from MainStage to pedals (Big Time first) |
| `docs/LAUNCH_CONTROL_XL3.md` | Novation Launch Control XL 3 assignments |
| `docs/LOOPER.md`, `docs/PORTING.md` | Looper notes, porting plan |
| `docs/APPLE_FEEDBACK_DRAFT.md` | Draft bug report for Apple |
| `tests/` | Offline tests (run from `tests/`): `node scripter_test.js`, `node tempo_test.js` |

## Requirements

Embodme Erae 2 (firmware 2.1.3 recommended), Erae Lab, macOS, MainStage 4.3.1, Arturia Pigments, Spectrasonics Omnisphere, TouchOSC (Mac and iPad), IAC Driver enabled (Bus 1 and Bus 2). The helper needs Accessibility permission for Script Editor. Instrument patches are not included.

## Known issues

- **Intermittent cutout of latched patches (MainStage).** MainStage sometimes suspends a latched patch's channel strip while the script still holds the notes. The automatic sustain makes it rare, not impossible. Reselecting the patch with its pad brings the sound back. Details and workaround: `docs/LATCH_CUTOUT_BUG.md`.
- Keep Omnisphere's own Latch **off**; it conflicts with the sustain workaround.
- Erae Lab cannot copy/paste elements or reuse presets between layouts, so each indicator dot is built by hand.
- The BPM shown on the Erae screen does not update when following an external MainStage clock (the tempo itself follows).
- CLEAR ALL reaches only the currently selected set.
- After copying or reordering sets, run **Reset Program Numbers** (see `docs/NO_BANKS_ROLLOUT.md`), or CLEAR ALL will jump to the wrong set.
- Starting MainStage's clock (pressing Play) briefly interrupts audio. Press it before the first song.

## License

MIT. See `LICENSE`.
