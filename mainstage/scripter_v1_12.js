/*
BEYOND HANDPAN — MainStage Scripter
Latch v1.12 (Reset ignored, NO per-patch edit)

PURPOSE:
- Preserve CC28 musical latching (toggle).
- Track notes by MIDI channel and pitch.
- Prevent overlapping latched notes of the same pitch on the same channel.
- Release all tracked notes on LATCH OFF.
- Preserve MPE channel information.
- Provide concise diagnostic logging.

NEW IN v1.10:
- Reset() no longer releases notes or turns the latch off. MainStage calls
  Reset() on a patch when another patch is selected; releasing there cut
  the latched sound of the patch you just left, and caused the burst of
  released notes on CLEAR ALL. Release now happens only on LATCH OFF (CC28)
  or CLEAR ALL (CC29).
- No TAG line to edit: the script is IDENTICAL in every patch, so it can be
  saved once as a Scripter preset and loaded in each patch.

KEPT FROM v1.8:
Program Change and Bank Select (CC0, CC32) are not passed to the
instrument (they are for MainStage's patch switching only).

KEPT FROM v1.4:
CC29 (Channel 1, value >= 64) = FORCE LATCH OFF. Not a toggle, safe at
any time. Used by the CLEAR ALL resync.

KEPT FROM v1.3:
If a Note On arrives for a note already latched, send a matching Note Off
before retriggering.

SAFETY:
- No MIDI sent to TouchOSC or IAC.
- No changes to other MainStage patches.
*/

var TAG = "LATCH";

var latchEnabled = false;
var latchedNotes = {};

Trace(TAG + " SCRIPT LOADED v1.12 (Reset ignored, sustain released on unlatch)");

// Unique key: MIDI channel + pitch
function noteKey(event) {
    return event.channel + ":" + event.pitch;
}

// Count tracked notes
function countLatched() {

    var count = 0;

    for (var key in latchedNotes) {

        if (latchedNotes.hasOwnProperty(key)) {
            count++;
        }

    }

    return count;
}

// Send Note Off for a stored note
function sendStoredNoteOff(note) {

    var off = new NoteOff();

    off.pitch = note.pitch;
    off.channel = note.channel;
    off.velocity = 0;

    off.send();
}

// v1.12: ALL NOTES OFF on CLEAR ALL (CC29), for patches whose notes are held
// by the instrument's own latch (Omnisphere LATCH) and not by this script.
// CC123 (All Notes Off) makes the notes go into their normal release (fade).
// If Omnisphere ignores it for latched notes, set ALL_SOUND_OFF_TOO to true:
// CC120 (All Sound Off) stops everything at once (abrupt, no release tail).
var ALL_NOTES_OFF_ON_CLEAR = true;
var ALL_SOUND_OFF_TOO = false;

function sendAllNotesOff() {

    if (!ALL_NOTES_OFF_ON_CLEAR) {
        return;
    }

    for (var ch = 1; ch <= 16; ch++) {

        var an = new ControlChange();
        an.number = 123;
        an.value = 0;
        an.channel = ch;
        an.send();

        if (ALL_SOUND_OFF_TOO) {
            var so = new ControlChange();
            so.number = 120;
            so.value = 0;
            so.channel = ch;
            so.send();
        }
    }

    Trace(TAG + " ALL NOTES OFF sent on 16 channels" +
        (ALL_SOUND_OFF_TOO ? " (+ ALL SOUND OFF)" : ""));
}

// v1.12: send Sustain Pedal OFF (CC64 = 0) to the instrument.
// With the hardware sustain on, a released latched note (or any note
// played by hand) keeps ringing until sustain lifts. Sending CC64 0 from
// the script before the Note Offs lets the sound end. It goes to channel 1
// and to every channel that has a tracked note (MPE member channels).
function releaseSustain() {

    var chans = {};
    chans[1] = true;

    for (var key in latchedNotes) {
        if (latchedNotes.hasOwnProperty(key)) {
            chans[latchedNotes[key].channel] = true;
        }
    }

    for (var ch in chans) {
        if (chans.hasOwnProperty(ch)) {
            var cc = new ControlChange();
            cc.number = 64;
            cc.value = 0;
            cc.channel = parseInt(ch, 10);
            cc.send();
        }
    }

    Trace(TAG + " SUSTAIN RELEASED (CC64 0 sent)");
}

// Release all latched notes
function stopAllLatchedNotes() {

    releaseSustain();

    Trace(
        TAG + " RELEASE START tracked=" +
        countLatched()
    );

    for (var key in latchedNotes) {

        if (latchedNotes.hasOwnProperty(key)) {

            var note = latchedNotes[key];

            Trace(
                TAG + " RELEASE " +
                note.channel + ":" + note.pitch
            );

            sendStoredNoteOff(note);

        }

    }

    latchedNotes = {};

    Trace(TAG + " RELEASE COMPLETE");

}

// Called by MainStage on reset (also when another patch is selected).
// v1.10: deliberately does nothing to the latch, so the sound of the
// patch you just left keeps going. Use LATCH OFF or CLEAR ALL to release.
function Reset() {

    Trace(
        TAG + " RESET (ignored) latch=" +
        latchEnabled +
        " tracked=" + countLatched()
    );

}


function HandleMIDI(event) {

    if (event === null ||
        event === undefined) {
        return;
    }

    // CC28: Musical latch toggle
    if (event instanceof ControlChange &&
        event.number === 28 &&
        event.channel === 1) {

        // Respond only to button press
        if (event.value >= 64) {

            latchEnabled = !latchEnabled;

            Trace(
                TAG + " LATCH " +
                (latchEnabled ? "ON" : "OFF") +
                " tracked=" + countLatched()
            );

            if (!latchEnabled) {
                stopAllLatchedNotes();
            }

        }

        return;
    }

    // CC29: FORCE LATCH OFF (idempotent, not a toggle)
    if (event instanceof ControlChange &&
        event.number === 29 &&
        event.channel === 1) {

        if (event.value >= 64) {

            Trace(
                TAG + " FORCE OFF latch=" +
                latchEnabled +
                " tracked=" + countLatched()
            );

            latchEnabled = false;

            if (countLatched() > 0) {
                stopAllLatchedNotes();
            } else {
                // v1.12: CLEAR ALL must also end sounds held only by sustain
                releaseSustain();
            }

            // v1.12: also end notes held by the instrument's own latch
            sendAllNotesOff();

        }

        return;
    }

    // NOTE ON
    if (event instanceof NoteOn) {

        if (latchEnabled) {

            var key = noteKey(event);

            // Release previous latched
            // instance before retriggering.
            if (latchedNotes[key]) {

                Trace(
                    TAG + " RETRIGGER " + key +
                    " - releasing previous note"
                );

                sendStoredNoteOff(
                    latchedNotes[key]
                );

            }

            // Track the new note
            latchedNotes[key] = {
                pitch: event.pitch,
                channel: event.channel
            };

            Trace(
                TAG + " NOTE LATCHED " + key +
                " tracked=" + countLatched()
            );

        }

        event.send();
        return;
    }

    // NOTE OFF
    if (event instanceof NoteOff) {

        var key = noteKey(event);

        if (latchEnabled &&
            latchedNotes[key]) {

            // Sustain this note
            return;

        }

        event.send();
        return;
    }

    // v1.8: block patch-switching messages from reaching the instrument
    if (event instanceof ProgramChange) {
        return;
    }

    if (event instanceof ControlChange &&
        (event.number === 0 || event.number === 32)) {
        return;
    }

    // Pass other MIDI messages through
    event.send();
}
