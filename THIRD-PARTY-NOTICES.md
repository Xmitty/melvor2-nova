# Third-party notices

## melvor-idle-2-qol-mods (Springs-Tea), MIT License
https://github.com/Springs-Tea/melvor-idle-2-qol-mods

Nova adapts ideas and game-integration techniques from these mods (no files copied):
- **ItemEncyclopedia**: the Items page's filters (Show: owned / found / not found yet and "no spoilers"; Kind; Slot; Combat style;
  Weapon type; Comes from), sorting, Back history, "half the time within N tries"
  odds, and showing the game's own item panel (`res://Entities/Bank/item_info_panel.tscn`, `ItemInfoPanel.Bind(item, inventory)`).
- **RecipeRates / MiningRates**: early rate formulas (since replaced by Nova's decompiled models).
- **CombatSim** (`SimEngine.cs`): adapted code in `src/Nova/Combat/CombatSandbox.cs` and `SetupChanges.cs`: simulating a fight on a
  second, invisible `Game` loaded from the character's save data and ticked with `PropagateTick`; removing the copy's music handler
  and its subscriptions to the game's settings (`Unhook`/`BelongsTo`); stopping passive skills in the copy; the equip, stance, spell
  and top-up steps; counting kills, deaths, loot and supplies from the game's events. Nova serialises the save in memory instead of
  having the game write it to disk.

MIT License

Copyright (c) Springs-Tea

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files
(the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge,
publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE
FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Reference only (not adapted; licence not permissive / unstated)
- MelvorModLoader mods (falorfrozen-cmd): Action Queue, Combat Advisor etc. (D-004).
- CombatSimulator2 (Crashv0): "not licensed for redistribution or modified copies"; read for ideas only, no code taken.

## Inter (The Inter Project Authors), SIL Open Font License 1.1
https://github.com/rsms/inter (v4.1)

Nova's UI font. Shipped unmodified as `mods/Nova/fonts/Inter-{Regular,Medium,SemiBold,Bold}.ttf`, with its license as
`mods/Nova/fonts/Inter-LICENSE.txt` (source: `src/Nova/Assets/Fonts/`). Copyright (c) 2016 The Inter Project Authors.

## Fraunces, Marcellus and Chakra Petch, SIL Open Font License 1.1
https://github.com/google/fonts (ofl/fraunces, ofl/marcellus, ofl/chakrapetch)

The living themes' title faces (D-324): Fraunces on Haven, Marcellus on Gilded, Chakra Petch on Command. Shipped unmodified as
`mods/Nova/fonts/Fraunces.ttf` (the variable font), `Marcellus-Regular.ttf` and `ChakraPetch-SemiBold.ttf`, each with its license
beside it (`Fraunces-LICENSE.txt`, `Marcellus-LICENSE.txt`, `ChakraPetch-LICENSE.txt`; source: `src/Nova/Assets/Fonts/`).
Copyright 2018 The Fraunces Project Authors; Copyright (c) 2012 Brian J. Bonislawsky DBA Astigmatic (AOETI), Reserved Font Name
"Marcellus"; Copyright 2018 The Chakra Petch Project Authors.

## ActionQueue (MelvorModLoader repository): idea only, no code
https://github.com/falorfrozen-cmd/MelvorModLoader (Mods/ActionQueue/Offline.cs)

Nova's offline turns (src/Nova/Adapters/Acting/OfflineHeartbeat.cs) follow the approach ActionQueue takes: an item of the mod's own in the
game's tick list that gives the mod a turn while the game ticks off the main thread, and holding the fight's music handler while it
does. The code is Nova's own; nothing was copied.
