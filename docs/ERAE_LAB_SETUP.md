# Erae Lab setup

## Pads
Each of the 12 pads: Type = Control Change, **Channel 1**, ON = CC n value 127, OFF = same CC n value 0, both enabled. Send the layout to the Erae after any edit.

| Layout 1 | Pad 1 | Pad 2 | Pad 3 | Pad 4 | Pad 5 | Pad 6 |
|---|---|---|---|---|---|---|
| CC | 106 | 107 | 108 | 109 | 110 | 111 |

| Layout 2 | Pad 7 | Pad 8 | Pad 9 | Pad 10 | Pad 11 | Pad 12 |
|---|---|---|---|---|---|---|
| CC | 112 | 113 | 114 | 115 | 116 | 117 |

Do not use CC 96-101 (RPN/NRPN/data controllers). The Bridge turns each pad into the real Program Change.

## Latch control
A latch pad sends CC28 = 127 on Channel 1 to MainStage (toggle). CC29 = 127 forces latch off.

## Latch indicator dots
Button Control Change, Type Control Change, **Channel 4, Latched on**, ON: CC n value 127, Enable Off: same CC n value 0, MIDI Output: USB Device.

- Layout 1 dots: CC70-75
- Layout 2 dots: CC76-81

Common mistake: leaving Channel 1 / Latched off, which makes the dot never light.

## Layout switching
The Erae sends CC102 + layout index on Ch 16 (127 on entering, 0 on leaving) over the main USB port. The Bridge resends all 12 dots about 300 ms after a layout change.

## Clock
For the Erae looper to follow MainStage: Parameter > Clock Source > **USB Device**. See `MASTER_CLOCK.md`.

## Sustain
Do not assign a sustain button on the Erae. The Bridge manages sustain.
