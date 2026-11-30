# Large libraries: sets, banks, the helper

Written after building a library of hundreds of patches in many sets of 12. Everything here was found by testing; the reasons are in `PORTING.md`.

## 1. Sets and numbers
1. Build each set as exactly 12 patches in order: six for Layout 1, then six for Layout 2.
2. In MainStage's Patch List action menu (the "..." button) choose **Set Bank and Program Numbers...**. It gives each set its own bank and numbers each patch by position (P0–P11 inside every set). Do **not** use "Reset Program Numbers".
3. Check in Patch Settings > Attributes that each set has a different Bank and the numbers read 0–11.

## 2. Bank Select from the Bridge
The Erae can only send program numbers, and MainStage applies a Bank Select to one program change only. So:
1. Open **Bridge_v2.17.tosc** in TouchOSC on the Mac. MIDI connections: 1 Erae 2 MIDI (send and receive), 2 TouchOSC Bridge (send), 3 IAC Driver Bus 1 (receive, optional), 4 IAC Driver Bus 2 (send), 5 Launch Control XL 3 (receive only; lets the iPad volume bar follow XL3 fader 1).
2. OSC tab: Connection 1 enabled, UDP, **Receive Port 9001**.
3. Run only one Bridge copy at a time.

## 3. The helper
1. Open `helper/PatchNameHelper_v9.applescript` in **Script Editor** and press Run (Stop to quit). Script Editor needs Accessibility permission (System Settings > Privacy & Security > Accessibility).
2. Edit `concertText` if your concert's name does not contain "CONSTELLATION".
3. On the iPad, TouchOSC OSC connection 1: UDP, receive port 9000. The helper sends to `iPad.local`.
4. Name patches `Name -P` (Pigments) or `Name -O` (Omnisphere) to get the right icon and colour on the cards.

## 4. Routine
- Press **CLEAR ALL before Next or Previous Set**.
- Put `scripter_v1_8.js` in every patch (save it as a Scripter preset to make this quick).
- Set MainStage > Settings > General > On Patch Change to **Keep current value**.
