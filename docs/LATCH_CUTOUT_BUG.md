# Intermittent cutout of latched patches (MainStage)

## Symptom
A latched sound stops by itself, usually after you select or play another patch. The latch light stays on. Pressing the patch's pad again brings the sound back, often as a burst.

## What is happening
MainStage suspends the patch's channel strip (its MIDI processing stops) while the Scripter still holds the notes. Evidence from the diagnostic script: the console shows `PROCESS GAP N s (strip was not running)` with `latch=true tracked=N` and no NoteOff or release, and the sound returns when the patch is reselected.

Ruled out by testing: the instrument (Omnisphere, Pigments and Alchemy all fail), a specific patch, CPU load or a heavy patch, first visit, Scripter Reset, Bank Select, memory pressure, App Nap, the "Silence Previous Patch" timer (max 60 s; tested at 5 s with no change), and the unlatch routine. An oscillator on a separate strip does not protect the strip that gets suspended; suspension is per strip. Apple's forums have threads reporting the same intermittent cutouts with every setting off.

Omnisphere's own Latch is probably affected too (burst notes appeared after CLEAR ALL in tests), so it is not an escape.

## Workaround in use
MainStage keeps playing a previous patch's notes only for notes still held or sustained as MainStage sees them. So the Bridge holds **sustain (CC64 127)** down at MainStage's input:

- Bridge v2.27 sends it automatically about 400 ms after the first pad press of a session, after CLEAR ALL completes, and 1.5 s after a set change (log: `Auto sustain: CC64 127 sent`). The setting is `SUSTAIN_AUTO` in the Bridge script.
- Scripter v1.12 sends CC64 0 to the instrument (script output only) before releasing notes on unlatch and CLEAR ALL, so sounds still end. It also sends All Notes Off on CLEAR ALL.

This made the cutouts much rarer in testing, with long clean runs, but it is a mitigation, not a fix.

## Rules that go with it
1. **Latch and unlatch the first patch you select each session.** Sustain is applied to the first selected patch, so notes played there keep ringing until its sustain is lifted. Latching then unlatching that patch lifts it. Patches selected afterwards behave normally.
2. Keep Omnisphere's own Latch **off** (toggle-off by replaying a note stops working with sustain down, and All Notes Off leaves notes ringing).
3. Do not use an Erae sustain button (it sends sustain off to MainStage).
4. An unlatched sound on a patch that still has sustain down rings until sustain lifts; CLEAR ALL does not change MainStage's sustain state.

## Recovery during a performance
Press the cut patch's pad. Its strip wakes and the sound returns.

## Diagnosing
Put `scripter_v1_12f_diag.js` on a few patches as canaries. After a failure, open the patch's Scripter console and the Bridge log and look for `PROCESS GAP` and the timestamps. Note what you did in the 15 seconds before (typical recipes: latch two patches then play a third unlatched patch; latch a patch then select another within about 6-13 s).

## Ideas not yet tried
Concert-level channel strips are available with every patch (Apple's docs) and might avoid the per-patch suspension, but that is a large redesign.
