# Porting notes (Windows, Gig Performer or Ableton Live)

Nothing here has been tested by the original author. It is a plan.

**Carries over:** the Erae Lab layouts, the MIDI map, the latch logic (`mainstage/scripter_v1_12.js`), the iPad panel and the Bridge Lua (change port names and OSC addresses; use loopMIDI in place of the IAC Driver).

**Must be rebuilt:** the patch/set/program/bank structure, and the helper (macOS Accessibility has no Windows equivalent).

**Suggested host:** Gig Performer (rackspaces and variations resemble patches and sets; OSC and GPScript cover the iPad link and the latch). Ableton Live would need Max for Live for the latch and a different approach to browsing many sounds.

**Test in this order:** (1) MPE from the Erae into one instrument; (2) switching rackspaces with program changes; (3) the latch in the host's scripting language; (4) a TouchOSC panel over OSC showing the current rackspace name.

**MainStage lessons that may apply elsewhere:** duplicate program numbers across groups make selection ambiguous; Program Change and Bank Select can reach instruments and glitch them, so filter them; resetting mapped parameters on patch change can cause volume bursts.
