# Moving patches between concerts

1. **Prepare the destination.** Make it with Save As from your working concert (so the layout, Erae/XL3 assignments and set buttons match), then delete the old sets.
2. **Give the patches unique names** in the source concert (exported files are named after the patch; "Omni -O" ten times will collide). End names with -P (Pigments) or -O (Omnisphere).
3. **Export.** In Edit mode, drag each patch (or select several) from the Patch List to a new Finder folder. Use one folder per destination set.
4. **Open the destination concert** (quit MainStage first if you want a clean memory reading).
5. **Make the sets.** Add a set for each group of 12.
6. **Import.** Drag the .patch files from the Finder onto the set folder in the Patch List.
7. **Order the patches.** Exactly 12 per set. Positions 1 to 6 = Layout 1 (P0 to P5), 7 to 12 = Layout 2 (P6 to P11).
8. **Run Reset Program Numbers...** (Patch List "..." menu). Check the numbers run straight through with no duplicates and no B#/ prefixes.
9. **Test one patch per set.** It plays; console says "SCRIPT LOADED v1.12"; latch works; Erae slider and XL3 fader 1 change the volume.
10. **Check memory.** Activity Monitor > Memory: pressure should stay green. If yellow, move sets to another concert.
11. **Restart the helper** in Script Editor (Stop, then Run), with the Patch List panel open.
