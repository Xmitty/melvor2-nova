# Nova

Nova is a planning and automation mod for Melvor Idle 2. You pick a goal, like 500 Oak Logs, Woodcutting 50 or a quest. Nova works
out everything it takes (the items, the levels, the unlocks and the gear worth getting on the way), then runs the plan and shows
progress and time left as it goes.

Everything Nova knows comes from your running game: items, rates, drop chances and fights. It never looks anything up online, so it
stays right when the game updates.

**Alpha.** Expect rough edges and please report them (see [Reporting a problem](#reporting-a-problem)).

## What it does
- **Plans**: any mix of items, skill levels, quests and purchases. Nova finds the fastest route with what you have now and keeps
  re-planning as you level.
- **Runs plans** (Nova, not Nova Planner) step by step, and tops up what each step needs.
- **Combat**: every fight you can reach is simulated on a copy of your character (your game is never touched) to find safe fights,
  the gear worth getting and the best loadout for an enemy.
- **Skills, Items, Enemies, Shop, Quests, Pets**: your real rates and drop chances, before and after your gear, potions and levels.
- **Automation** (Nova): optional keepers for Farming, Ranching and your bank, and something useful to do when no plan is running.

## Two editions
- **Nova** plans and runs: it carries out a plan in your game, and can keep Farming, Ranching and your bank going.
- **Nova Planner** only plans and shows. The code that acts on the game isn't in it at all, so it can't start actions, equip, buy or
  sell anything: you play the plan yourself. Each release checks this automatically.

Install one or the other (both use the same `Nova` folder).

## Install
1. Install [Melvor Mod Loader](https://www.nexusmods.com/melvoridle2/mods/2) (0.3.0 or newer).
2. Unzip this download into the game's `mods` folder, so you have `Melvor Idle 2\mods\Nova\Nova.dll` with the `fonts` folder beside it.
3. Start the game and load a character. Nova reads the game's data the first time (about a minute); later starts take seconds.
4. Open Nova from its button at the top right of the screen.

**"An Application Control policy has blocked this file"**: Windows Smart App Control blocks mod DLLs that aren't signed yet. Turn it
off under Windows Security → App & browser control → Smart App Control, or wait for a signed release.

## Your first plan
Open the **Plan** tab, add a goal (search for an item, a skill or a quest), and press **Plan**. Read the steps and the time each one
takes, then press **Run**. You can pause, stop or change the plan at any time. While a plan runs, Nova keeps its step going: if
you start something else in the game, it switches back. Pause the plan (or press Pause All) to play by hand.
With Nova Planner there is no Run: follow the steps yourself and plan again whenever you like.

## Safety
- Nova never writes your save file. It acts on the game only through the game's own actions, as a player would.
- Nothing runs until you start a plan or turn a keeper on.
- **Nova Planner** never acts on your game.
- **Pause All** (Automation, Nova) stops Nova from acting on anything until you resume, and it stays paused after a restart.
- Nova does nothing during offline progress. Plans pick up where they left off when you're back.
- Fights are tested on a copy of your character first. A plan only fights where it stays above 15% health for 4 hours of game time.

## Known limits (alpha)
- Chance-based goals (pets, rare drops) are planned on the average. Luck can make them much faster or slower.
- Combat gear tiers are projected a few tiers ahead. Plans find more as you level.
- Simulating fights uses some CPU in the background. Turn it off on the Combat page if your PC struggles (plans then won't fight).
- The game itself is in alpha. After a game update, Nova rebuilds what it knows on first start.

## Reporting a problem
Open an issue on GitHub (**Issues → New issue → Bug report**) and paste the text from **Copy Report** on Nova's Home page, with
what you did and what you expected. Ideas are welcome there too. The report holds Nova's and the
game's versions, your Nova settings, the plan being run and Nova's recent activity. It contains nothing from your save beyond
item and skill names.

## Licence
Nova is source-available: you may use it, read its code and change it for yourself, but not re-upload it or reuse its
code elsewhere without permission. See `LICENSE`.

## Credits
Fight simulation adapts techniques from Springs-Tea's [QoL mods](https://github.com/Springs-Tea/melvor-idle-2-qol-mods) (MIT).
The UI font is [Inter](https://github.com/rsms/inter) (SIL Open Font License). See `THIRD-PARTY-NOTICES.md`.
