# Start-of-session checklist

1. **Hardware on:** Erae 2 (USB to the Mac), Launch Control XL 3 (plugged straight into the Mac; press Mode and pick the Constellation slot after a power cycle), iPad on the same Wi-Fi as the Mac.
2. **MainStage:** open the Constellation concert. Click **Edit**, open the **Patch List** panel (toolbar), and close **Inspectors**. The patch list must show the sets and patches with "B#/P#".
3. **Bridge (Mac TouchOSC):** open `Bridge_v2.17.tosc`, check the connections (MIDI 1 Erae 2, 2 TouchOSC Bridge, 3 IAC Bus 1, 4 IAC Bus 2, 5 Launch Control XL 3 (receive); OSC 1 UDP receive 9001), press play. Log says "BRIDGE v2.17 initialized". Run only one copy.
4. **Helper:** open `PatchNameHelper_v9.applescript` in Script Editor and press **Run** (leave it running).
5. **iPad:** open the panel file `iPad_v1.22.tosc` and press play. OSC Connection 1: UDP, receive port 9000.
6. **Check:** click a patch in MainStage. The iPad shows its name and cards. Press an Erae patch pad and a set button.

Routine: latch as you like; the Erae Next/Previous Set buttons run CLEAR ALL first (about 8 seconds, do not play).

After adding, removing or reordering sets or patches: run **Set Bank and Program Numbers...** (Patch List "..." menu) before testing. Check each set has its own "B#" and P0 to P11.
