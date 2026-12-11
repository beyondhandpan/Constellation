# MIDI clock from MainStage to pedals

Working with a Chase Bliss Big Time delay: its delay time follows MainStage's tempo. Verified Dec 10 2026 (clock steady, tempo changes followed, latches unaffected).

## Gear
Mac USB > **Roland UM-ONE** (single DIN out, switch set to COMPUTER) > 5-pin MIDI cable > Big Time MIDI IN. No MIDIBox needed for the Big Time.

## Big Time
- Ships on MIDI channel 2.
- Scale = OCTAVE with TIME centered locks to clock. Turning MOD on disables clock.
- It is a delay: audio must pass through it. MIDI carries only the clock and settings.

## MainStage: build the strip by DUPLICATING a working one
A brand-new External MIDI strip silenced all patches (no notes reached the patch strips), at concert level and at set level. A plain Audio strip did not. A **duplicate** of an existing External MIDI strip works.

1. In the concert-level Channel Strips list, duplicate an existing External MIDI strip that has no Scripter (the Erae one, Chan 15). Not the TouchOSC one: it carries the tempo-sender Scripter.
2. On the copy set **MIDI Output = UM-ONE, channel 1**.
3. Inspectors > the strip's **MIDI Output** tab, "On Patch Change": tick **Start Sending MIDI Clock**, **Send Start Message**, **Send Stop Message**. Untick **Send Expression**.
4. Select a patch and confirm sound still plays.
5. Press **Play** in the toolbar. The UM-ONE light should flicker steadily. Change the tempo and listen to the delay time follow.

Keep this strip at the **concert** level, so the clock runs whichever patch is selected.

## Notes
- Pressing Play briefly interrupts audio. Start the clock before the first song.
- The copied strip may still receive keyboard notes and send them out the UM-ONE. Harmless for the Big Time. To tidy: set the strip's MIDI Input to None.
- The strips at the concert level: Erae (Chan 15), TouchOSC tempo sender (Chan 14, leave alone), UM-ONE clock (ch 1).

## Other pedals (planned, untested)
A multi-output MIDI interface (for example Erica Synths MIDI Dispatch) > MIDIBox > MOOD MKII (TRS, ring-active), Microcosm (TRS type to confirm), Whether (3.5 mm TRS, probably Type A). Confirm each pedal's TRS wiring type before buying cables.
