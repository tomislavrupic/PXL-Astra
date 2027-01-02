# PXL ASTRA 0.8.0 and 0.8.1 Blood preview

[Listen to the library](https://tomislavrupic.github.io/PXL-Astra/#sounds) · [Download ASTRA](https://github.com/tomislavrupic/PXL-Astra/releases/tag/v0.8.0)

## Start with a chord

Put on headphones and turn down the volume. Click the preset name and select **21 Cinema Air** under **Binaural → Pads**. Hold a low D and add a chord above it. Let the sound fade before trying **24 Iris Strings** with the same notes. The first uses chorus on top of a square stack. The second gets its width from two independent saw stacks.

Use the standalone app or put ASTRA on a stereo instrument track in your DAW. Send MIDI, open **Keys** to play onscreen, or click the instrument and play the computer keyboard starting at **A**. **Space** toggles the drone and **Esc** silences the instrument. Some hosts intercept shortcuts. The buttons work directly.

## Install

Download the ZIP for your platform and extract it first. You can install just the formats you use. Quit your DAW before copying plug-ins, then reopen it and rescan instruments. Keep a backup of any older installation and projects you want to compare.

### Mac · Apple silicon · macOS 14.4 or newer

The stable 0.8.0 app and both plug-ins are signed and notarized. The separate [Blood preview](https://github.com/tomislavrupic/PXL-Astra/releases/tag/v0.8.1-blood.1) for Apple silicon is also Developer ID signed and notarized by Apple. Its plug-ins replace the stable formats if installed. In Finder press **Shift–Command–G** to open each destination. Create any missing plug-in folders.

| Item | Destination |
| --- | --- |
| PXL Astra.app | `/Applications/` |
| PXL Astra.component | `~/Library/Audio/Plug-Ins/Components/` |
| PXL Astra.vst3 | `~/Library/Audio/Plug-Ins/VST3/` |

Use a native Apple silicon host. The Mac build has no Intel slice.

### Windows · x64 · Windows 10 or 11

Run **PXL Astra.exe** from the extracted folder for standalone use. To install the plug-in, copy the **entire PXL Astra.vst3 folder** to `C:\Program Files\Common Files\VST3\`. Administrator permission may be needed. Use a 64-bit host.

The Windows build is unsigned. Windows may display an unknown publisher warning. Check the release origin and SHA-256 sum before opening it. If the runtime is missing, install the x64 Visual C++ Redistributable from Microsoft.

## Four things to try

| Choose | Try | Listen for |
| --- | --- | --- |
| 08 Plasma Tide | Move Colour on the coral deck and Partials on the mint deck. | Each ear changes independently. |
| 12 Mirror Fire | Press **X**. Toggle **Bypass Both**, then switch on just one direction. | Phase bends the partner's oscillators. Ring multiplies the two waveforms. Colour follows the sender's loudness. |
| 16 Blood Orbit | Press **R**. Toggle **Unlink** while the drone runs. | The two sources keep turning when you disconnect their steering. |
| 27 Night Ferry | Hold several keys. Change **Arp step** in the rack. | The arpeggiator plays the notes you supply. |

### Panel and paths

Click a deck name for Prism, Vocalis, Pulsar or Silica. Drag knobs vertically. Shift-drag for precision, right-click continuous controls for values and double-click to reset. **Zoom** enlarges the controls. Scroll or use Page Up and Page Down to reach the lower mixer.

Move across a matrix for Colour and upward for Partials. Press **M** to edit the path each engine follows while a note sounds. Try **10 Solar Weave**. Each path has its own direction, length, depth and timing.

### X-Mod

Each direction has its own switch and three amounts. Mute a sender to hear its influence alone. To remove the influence, disable the route. **Bypass Both** suspends both tone routes and remembers their settings.

**Binaural** sends one engine to each ear. **Stereo** pans them across both speakers. **Space** adds time, level and high-frequency differences between ears. **Split** sets the right carrier frequency minus the left in Hz. Try **07 Pure Pair** at a low level to hear the tuning alone.

### Orbits

Press **R** to open the radar, then enable **Start Orbits** if needed. The top of the radar is straight ahead. Drag either disc to set its bearing and radius. Each source can rotate in its own direction at up to 30 RPM. The hollow markers follow the underlying rotations. The filled discs show the positions after modulation.

**Steer** uses one source's position to move the other. **Env** uses its loudness. **Hold** stops a rotation clock while steering can still move the source. **Unlink** suspends the sends in both directions. **BLOOD** adds irregular motion that responds to level. The Mac uses the BLOOD kernel and Windows uses a native C++ implementation of the same motion model.

The headphone model uses a fixed listener with a far-ear delay up to 0.65 ms, head shadow and a softer rear response. Perceived direction depends on headphones and listener. There is no head tracking or individual calibration.

### Halo, analog colour and performance

Click either deck name and choose **Halo, envelope and arpeggio…** or press **Tab** to cycle racks. Use the left and right racks to shape each stack separately. **Halo stack** blends in seven oscillators. **Spread** detunes the six outer voices, **Bloom** animates the filter, and **Chorus** adds moving delays. Try the VC-03 circuit settings on the Orbits page for variations in pitch, filter and amplifier response.

Press **R** and click **VC-03** on each side to cycle through Off, Trim, Warm and Worn. Each note has separate pitch drift, filter variation and amplifier saturation for the left and right engines. In **16 Blood Orbit**, the left uses Warm and the right uses Worn. The rack's **Drift** control changes tone colour. It leaves oscillator tuning alone.

The bottom three rows are shared. Shape decay and sustain, add glide, choose Poly, Solo or Legato, adjust the main and twin sources, or turn on the arpeggiator. Click choices to step forward and right-click to go back. For the arpeggiator, play held notes instead of the drone.

## After Hours

[Download the 12 extra patches](https://github.com/tomislavrupic/PXL-Astra/releases/download/v0.8.1-blood.1/PXL-ASTRA-After-Hours.zip) for Mac or Windows. They also come in the notarized Mac preview ZIP. Extract the folder, click the preset name in ASTRA and choose **Open patch...** to load any of the files. Numbers 149 to 160 identify these examples on the website. They do not change the 148 built-in slots.

Try **149 Rubber Sole** on low keys, a held minor chord with **151 Fire Escape**, or overlapping notes with **152 Night Bus**. See the included Read Me for playing tips on all 12.

## Library and files

All 148 sounds are built in. The **Patches** folder supplies individual copies. Use the preset menu to save your own edits, open a .astra file or exchange the current sound with the previous one. Version 0.8 reads earlier ASTRA files. Sounds using the new shared controls save in format 5 and need 0.8 or later.

- **01–20** are the ASTRA originals.
- **21–148** are Constellation. Browse 110 binaural and 18 stereo patches by family or use **By bank and slot**. Bank.csv maps all 128 slots. The five pads and strings from 0.7 retain their numbers, 21–25.
- The [online demos](https://tomislavrupic.github.io/PXL-Astra/) include a 30-second panel walkthrough and a 50-second comparison of patches 21–25. The short previews are stereo renders from ASTRA, level adjusted for browsing.

Constellation draws on the control settings in [UDO's published Super 6 factory bank and Patch Pack 01](https://www.udo-audio.com/super-6-support), interpreted with the [Super 6 Inspector format notes](https://github.com/brentvatne/super6-inspector/blob/main/docs/FORMAT.md). Each slot has a new ASTRA name. Oscillator shapes, pitch ranges, modulation, envelopes, effects and timing are approximations using ASTRA's own synthesis. The library contains no UDO recordings, waves, sequences or original preset files. These sounds have not been compared against a physical Super 6. This is an independent Pixel Records project.

© Pixel Records. ASTRA is proprietary software built with JUCE under a commercial licence. See Notices in the download for third-party credits.
