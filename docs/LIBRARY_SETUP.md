# Large libraries: sets, numbers, the helper

Everything here was found by testing; the reasons are in `PORTING.md` and `NO_BANKS_ROLLOUT.md`.

## 1. Sets and numbers
1. Build each set as exactly 12 flat patches in order: six for Layout 1, then six for Layout 2. At most 8 sets per concert.
2. Remove Bank Select from every patch (Attributes tab) and run **Reset Program Numbers...** from the Patch List "..." menu. Do **not** use "Set Bank and Program Numbers".
3. Check that program numbers run straight through with no duplicates (set 1 = P12-P23, and so on).

## 2. The Bridge
The Erae sends CC 106-117 for its pads. The Bridge turns them into real Program Changes (set x 12 + pad) on IAC Bus 2.
1. Open **Bridge_v2.27.tosc** in TouchOSC on the Mac. MIDI connections: 1 Erae 2 MIDI (send and receive), 2 TouchOSC Bridge (send), 3 IAC Driver Bus 1 (receive, optional), 4 IAC Driver Bus 2 (send), 5 Launch Control XL 3 (receive only; lets the iPad volume bar follow XL3 fader 1).
2. OSC tab: Connection 1 enabled, UDP, **Receive Port 9001**.
3. Run only one Bridge copy at a time.

## 3. The helper
1. Open `helper/PatchNameHelper_v13.applescript` in **Script Editor** and press Run (Stop to quit). Script Editor needs Accessibility permission (System Settings > Privacy & Security > Accessibility).
2. Edit `concertText` if your concert's name does not contain "CONSTELLATION".
3. On the iPad, TouchOSC OSC connection 1: UDP, receive port 9000. The helper sends to `iPad.local`.
4. Name patches `Name -P` (Pigments) or `Name -O` (Omnisphere) to get the right icon and colour on the cards.
5. The Patch List panel must stay open in Edit mode, with Inspectors closed.

## 4. Routine
- Put `scripter_v1_12.js` in every patch (save it as a Scripter preset named by its content).
- Set MainStage > Settings > General > On Patch Change to **Keep current value**.
- Next/Previous Set on the Erae runs CLEAR ALL first.
- See `START_OF_SESSION.md` for the sustain/first-patch routine.
