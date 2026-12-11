# Draft: Feedback Assistant report for Apple (MainStage)

Fill in the bracketed items. Attach a Scripter console log from a failing patch (diag script v1.12f) and the Bridge log if you wish.

**Title:** MainStage suspends a patch's channel strip (MIDI processing stops) while its notes are held by a Scripter latch; reselecting the patch revives the sound

**Product / version:** MainStage 4.3.1 on macOS [version], [Mac model]

**Summary:** With several patches selected in turn, a patch whose notes are held by a Scripter MIDI FX (a note latch) can stop sounding after a few seconds to minutes. The Scripter's state is intact (held notes tracked, no Note Off sent), but the strip's ProcessMIDI stops being called. Reselecting the patch resumes processing and the held notes sound again.

**Steps to reproduce (intermittent, roughly a few attempts):**
1. Concert with several patches, each with Scripter MIDI FX that latches notes (holds NoteOns, suppresses NoteOffs until toggled off by CC28). "Silence Previous Patch" set to a long time (also fails at the default).
2. Select patch A, play a note, latch it. Select patch B, latch a note. Select patch C and play a note unlatched (or select another patch within about 6-13 seconds).
3. Listen to A and B.

**Expected:** Notes held by a patch's Scripter continue until released, or until the "Silence Previous Patch" time expires.

**Actual:** A and/or B go silent. The diagnostic script logs `PROCESS GAP N s (strip was not running)` with `latch=true tracked=N` when the patch is reselected, and the sound bursts back.

**What was ruled out:** instrument (Omnisphere, Pigments, Alchemy), CPU load, memory pressure, App Nap, Bank Select (none used), Scripter Reset, Silence Previous Patch timer (5 s and 60 s), patch order. A separate oscillator strip in the same patch does not keep the suspended strip alive.

**Workaround:** holding sustain (CC64 127) at MainStage's input makes this much rarer, since MainStage keeps notes it sees as held or sustained. This suggests the suspension logic does not count notes held inside a Scripter, which MainStage cannot see.

**Request:** Treat a patch whose MIDI FX hold notes as active (or provide a way to mark a strip as "do not suspend"). Related user reports: discussions.apple.com/thread/8273534 and /3585837.
