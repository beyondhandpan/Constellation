/*
BEYOND HANDPAN — MainStage Scripter
Latch v1.12f DIAGNOSTIC (use only in the few patches you test, not for production)

Same behaviour as v1.10, plus:
- every console line starts with a time stamp (hh:mm:ss.mmm)
- logs every CC1 and CC11 it sees (MainStage sends these when a patch
  is selected), every Program Change, and CC0/CC32
- logs Reset() with the latch state
- prints a HEARTBEAT line every 60 seconds while a note is latched, so
  you can see when the script stopped getting events

How to use: paste into patch 1's Scripter, Run Script, open the console,
latch a note, then work as normal. When the sound stops, copy the console.
*/

var TAG = "LATCH";

function two(n) { return (n < 10 ? "0" : "") + n; }
function stamp() {
    var d = new Date();
    var ms = d.getMilliseconds();
    var m3 = (ms < 10 ? "00" : (ms < 100 ? "0" : "")) + ms;
    return two(d.getHours()) + ":" + two(d.getMinutes()) + ":" + two(d.getSeconds()) + "." + m3;
}
function T(msg) { Trace(stamp() + " " + msg); }


var latchEnabled = false;
var latchedNotes = {};

T(TAG + " SCRIPT LOADED v1.12f DIAG (time stamps)");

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

    T(TAG + " ALL NOTES OFF sent on 16 channels" +
        (ALL_SOUND_OFF_TOO ? " (+ ALL SOUND OFF)" : ""));
}

// v1.12f: send Sustain Pedal OFF (CC64 = 0) to the instrument.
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

    T(TAG + " SUSTAIN RELEASED (CC64 0 sent)");
}

// Release all latched notes
function stopAllLatchedNotes() {

    releaseSustain();

    T(
        TAG + " RELEASE START tracked=" +
        countLatched()
    );

    for (var key in latchedNotes) {

        if (latchedNotes.hasOwnProperty(key)) {

            var note = latchedNotes[key];

            T(
                TAG + " RELEASE " +
                note.channel + ":" + note.pitch
            );

            sendStoredNoteOff(note);

        }

    }

    latchedNotes = {};

    T(TAG + " RELEASE COMPLETE");

}

// Called by MainStage on reset (also when another patch is selected).
// v1.10: deliberately does nothing to the latch, so the sound of the
// patch you just left keeps going. Use LATCH OFF or CLEAR ALL to release.
function Reset() {

    T(
        TAG + " RESET (ignored) latch=" +
        latchEnabled +
        " tracked=" + countLatched()
    );

}


var ccLastLog = {};
var ccSkipped = {};

function HandleMIDI(event) {

    // DIAG: log the signals MainStage uses around patch changes
    if (event instanceof ProgramChange) {
        T(TAG + " SEES ProgramChange " + event.number);
    } else if (event instanceof ControlChange) {
        var dn = event.number;
        if (dn === 1 || dn === 11) {
            // v1.12f: a moving fader sends hundreds of CC1 per second, which
            // overflows the console ("console bandwidth exceeded"). Log at most
            // one line per second per controller and count the rest.
            var nowT = new Date().getTime();
            if (ccLastLog[dn] === undefined || nowT - ccLastLog[dn] >= 1000) {
                T(TAG + " SEES CC" + dn + " val " + event.value + " ch " + event.channel +
                  (ccSkipped[dn] ? " (+" + ccSkipped[dn] + " more)" : ""));
                ccLastLog[dn] = nowT;
                ccSkipped[dn] = 0;
            } else {
                ccSkipped[dn] = (ccSkipped[dn] || 0) + 1;
            }
        } else if (dn === 0 || dn === 32 || dn === 120 || dn === 123) {
            T(TAG + " SEES CC" + dn + " val " + event.value + " ch " + event.channel);
        }
    }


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

            T(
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

            T(
                TAG + " FORCE OFF latch=" +
                latchEnabled +
                " tracked=" + countLatched()
            );

            latchEnabled = false;

            if (countLatched() > 0) {
                stopAllLatchedNotes();
            } else {
                // v1.12f: CLEAR ALL must also end sounds held only by sustain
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

                T(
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

            T(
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


// DIAG heartbeat + gap detector (v1.10e)
// Scripter calls ProcessMIDI continuously while the patch is active.
// If MainStage suspends the patch, calls stop; when they resume we print
// how long the strip was not being processed.
var hbLast = 0;
var pmLast = 0;
function ProcessMIDI() {
    var now = new Date().getTime();
    if (pmLast > 0 && now - pmLast >= 3000) {
        T(TAG + " PROCESS GAP " + Math.round((now - pmLast) / 1000) + " s (strip was not running) latch=" + latchEnabled + " tracked=" + countLatched());
    }
    pmLast = now;
    if (now - hbLast >= 60000) {
        hbLast = now;
        if (countLatched() > 0 || latchEnabled) {
            T(TAG + " HEARTBEAT latch=" + latchEnabled + " tracked=" + countLatched());
        }
    }
}
