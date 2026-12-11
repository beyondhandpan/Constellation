# Start-of-session checklist

1. **Hardware on:** Erae 2 (USB to the Mac), Launch Control XL 3 (plugged straight into the Mac; press Mode and pick the Constellation slot after a power cycle), iPad on the same Wi-Fi as the Mac. If you use the delay pedal clock, the UM-ONE is plugged in and set to COMPUTER.
2. **MainStage:** open the Constellation concert. Click **Edit**, open the **Patch List** panel (toolbar), and close **Inspectors**. The patch list must show the sets and patches with plain "P#" labels (no "B#/").
3. **Bridge (Mac TouchOSC):** open `Bridge_v2.27.tosc`, check the connections (MIDI 1 Erae 2, 2 TouchOSC Bridge, 3 IAC Bus 1, 4 IAC Bus 2, 5 Launch Control XL 3 (receive); OSC 1 UDP receive 9001), press play. Log says "BRIDGE v2.27 initialized". Run only one copy.
4. **Helper:** open `PatchNameHelper_v13.applescript` in Script Editor and press **Run** (leave it running).
5. **iPad:** open `iPad_v1.23.tosc` and press play. OSC Connection 1: UDP, receive port 9000.
6. **Clock (if used):** press **Play** in MainStage before the first song. It briefly interrupts audio.
7. **Check:** click a patch in MainStage. The iPad shows its name and cards. Press an Erae patch pad and a set button.
8. **Press CLEAR ALL once** so the session starts clean. The Bridge then sends sustain automatically (log: "Auto sustain: CC64 127 sent").
9. **Latch and unlatch the first patch.** Sustain goes down on the first patch you select, so notes played on it keep ringing, and it can be hard to stop. Press its latch pad once (latch on) and again (latch off). The script lifts sustain from that patch, and every patch you select afterwards behaves normally. Do this once per session, right after CLEAR ALL and your first pad press.

## Routine

- Latch as you like. Next/Previous Set on the Erae runs CLEAR ALL first (about 8 seconds, do not play).
- Select patches with the Erae pads when you can. Selecting with the mouse is fine, but the Bridge only learns the set from the helper about every 15 seconds.
- Do **not** use the Erae's sustain button; it sends sustain off to MainStage and defeats the workaround.
- Keep Omnisphere's own Latch off.
- If a latched patch goes silent: press its pad to reselect it. The sound returns.
- Solo (for hearing one patch alone): use the mouse on the Solo button in the patch's channel strip; click again to bring everything back.

## After changes

- After adding, removing, copying or reordering sets or patches: **Patch List "..." > Reset Program Numbers...** Check labels run P0, P1, P2... straight through with no duplicates.
- After an Erae or Erae Lab update: check that the Erae's built-in sound (Erae Sound) is still off and that the two layouts and the MPE settings are intact.
