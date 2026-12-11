# No banks: how patches and sets are numbered

NOTE: do not use CC 96-101 (RPN/NRPN/data controllers). CC 106-117 are undefined controllers, so they are safe.

## Why
Bank Select on patches breaks latch layering in MainStage (older latched patches get muted, and one latch press can reach two patches). With no banks and unique program numbers, layering works.

## How it works
- Every patch has a **unique** program number across the concert. Each set holds exactly 12 patches: set 0 = P0-P11, set 1 = P12-P23, set 2 = P24-P35 ...
- The Erae pads send CC 106-117 (Ch 1) to the Bridge, not Program Changes.
- The Bridge sends the real Program Change (set x 12 + pad) to MainStage on IAC Bus 2.
- Helper v13 tells the Bridge which set is selected (about every 15 s, and on change).
- A set is one folder of 12 FLAT patches (no sub-folders). "Layout 1" and "Layout 2" exist only in Erae Lab (pads 1-6 and 7-12).
- Limit: 8 sets per concert (P0-P95). P96-P127 stay free (100-104 reserved for category markers).
- Labels read P1, P2 ... in the Patch List (1-indexed in the UI, so "P10" is pad 9 in the logs).

## Un-banking a concert
Save a copy first (File > Save As).

1. In the Patch List click the first patch, Shift-click the last patch, Cmd-click each set folder to deselect it (patches only stay selected).
2. Attributes tab: untick Bank Select (click until the box is empty).
3. Patch List "..." > **Reset Program Numbers...**
4. Check labels run straight through with no B#/ prefixes, 12 patches per set, at most 8 sets.

## Rules
- After adding, removing, copying or reordering patches or sets: run **Reset Program Numbers**. Do **not** run Set Bank and Program Numbers.
- A copied set keeps the original's program numbers. Until you renumber, CLEAR ALL (which selects each pad of the "current set" by number) jumps to the original set. Symptom: after copying set C to set C-A, CLEAR ALL traverses set C. Fix: Reset Program Numbers.
- Exactly 12 patches per set, at most 8 sets.

## Troubleshooting
- Bridge log says (set nil): the helper is not running or the Patch List is hidden. Fix the helper, press a pad again. CLEAR ALL is ignored while the set is unknown (v2.26+) and a pad press logs "WARNING: set number not known, assuming set 0".
- Pad selects the wrong patch: Reset Program Numbers again and check every set has exactly 12 patches.
- Nothing happens when a pad is pressed: the Erae pad must send CC (not PC) and the project must be sent to the Erae.
- Random set switching: duplicate program numbers. Reset Program Numbers.
