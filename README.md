# Nova: Planner & Compendium for Melvor Idle 2

**Pick a goal. Nova works out the rest, from your own game.**

Tell Nova what you want: 500 Oak Logs, Woodcutting 50, a quest, the next Mastery rank. It plans everything it takes (the items, the
levels, the unlocks and the gear worth getting on the way) and shows how long each step will take you. Nova can also run the plan for
you, showing progress and time left as it goes.

Nova is also a **Compendium**: the whole game as an in-game wiki. Every item, enemy, area, dungeon, skill action, shop purchase, pet,
quest and rule is one search away, each showing what it means for you: what you have, what's safe for you to fight, what's open,
and the quickest way for *you* to get something.

Everything Nova knows comes from your running game: items, rates, drop tables, fights. It never looks anything up online, so it
stays right when the game updates.

**Alpha.** Expect rough edges, and please report them (see [Reporting a problem](#reporting-a-problem)).

## What it does
- **Plans**: any mix of items, skill levels, quests, purchases and Mastery ranks. Nova finds the fastest route with what you have
  now, weighs the upgrades worth getting first, and re-plans as you level.
- **Compendium**: press **Ctrl+S** in Nova's window to search everything, from any tab.
  - **Items:** where each comes from, ranked quickest for you first; what uses it; what it does when worn, eaten, buried or opened.
  - **Enemies:** drops with real odds ("half the time within 28 kills") and what they give per hour at your kill speed; their
    defences and where they're weak; your simulated fight.
  - **Areas and dungeons:** who lives where, what opens them, your verdict on each enemy, everything that drops there and what you
    haven't found yet.
  - **Links everywhere**, with Back and Forward across the whole Compendium, and pins for what you keep coming back to.
  - **No spoilers** (on Home) keeps what you haven't come across hidden.
- **Combat**: every fight you can reach is simulated on a copy of your character (your game is never touched) to find safe fights,
  the gear worth getting and the best loadout for an enemy.
- **Skills, Masteries, Shop, Quests, Pets**: your real rates and odds, every Mastery Guild task and rank with the time to reach it,
  every purchase and what its bonus does for you.
- **Home**: your session at a glance, where your time went (the game's own statistics), and a picture of your progress to share.
- **Runs plans and automation** (Nova only, not Nova Planner): Nova carries out the plan step by step and tops up what each step needs.
  Optional keepers look after Farming, Ranching and your bank, and something useful runs when no plan is running.

## Which edition?
| | Nova | Nova Planner |
|---|---|---|
| Plans, Compendium, Combat simulations, every page | ✓ | ✓ |
| Runs your plan in the game | ✓ | — |
| Keepers for Farming, Ranching and the bank | ✓ | — |
| Can act on your game | Only when you press Run or turn a keeper on | **Never**: the code isn't in this download, and every release is checked for that |

Want Nova to play the plan for you? Get **Nova**. Want advice only? Get **Nova Planner**. Install one or the other: both use the same
`Nova` folder.

## Install
1. Install [Melvor Mod Loader](https://www.nexusmods.com/melvoridle2/mods/2) (0.3.0 or newer).
2. Unzip this download into the game's `mods` folder, so you have `Melvor Idle 2\mods\Nova\Nova.dll` with the `fonts` folder beside it.
3. Start the game and load a character. Nova reads the game's data the first time (about a minute); later starts take seconds.
4. Open Nova from its button at the top right of the screen.

**Updating:** unzip the new version over the old one (close the game first). Your settings, pins and saved plans carry over; Home
says once what changed, and a saved plan from an older version is planned again when you open it.

**"An Application Control policy has blocked this file"**: Windows Smart App Control blocks mod DLLs that aren't signed yet. Turn it
off under Windows Security → App & browser control → Smart App Control, or wait for a signed release.

## Your first plan
Open the **Plan** tab, add a goal (an item, a skill level, a quest, or a skill's next Mastery rank), and press **Plan**. Read the steps and the
time each one takes, then press **Run** (Nova) or follow the steps yourself (Nova Planner). You can pause, stop or change the plan at
any time. If you start something else in the game while a plan runs, Nova pauses and says so; **Resume** picks the plan back up.
**Pause All** (Automation) stops Nova acting on anything until you resume.

## Looking something up
Press **Ctrl+S** (or the magnifier at the top right of Nova's window) and type part of a name. Results show your status beside each:
*you have 212*, *safe for you*, *open*, *not found yet*. Click one to open its page. On any page, names are links. Back and Forward
beside the title retrace your steps, and **Pin** keeps an entry on the Compendium's front page. The Compendium tab also has the
full lists of items, enemies, areas and pets, with filters.

## Safety
- Nova never writes your save file. It acts on the game only through the game's own actions, as a player would.
- Nothing runs until you start a plan or turn a keeper on, and **Nova Planner** never acts on your game.
- **Pause All** stays paused after a restart.
- Nova does nothing during offline progress. Plans pick up where they left off when you're back.
- Fights are tested on a copy of your character first. A plan only fights where you stay above 15% health for 4 hours of game time.

## Known limits (alpha)
- Chance-based goals (pets, rare drops) are planned on the average. Luck can make them much faster or slower.
- Combat gear tiers are projected a few tiers ahead. Plans find more as you level.
- Simulating fights uses some CPU in the background. Turn it down or off on the Combat page if your PC struggles (plans then won't
  fight).
- The game itself is in alpha. After a game update, Nova rebuilds what it knows on first start.

## Reporting a problem
Open an issue on GitHub: [github.com/Xmitty/melvor2-nova/issues](https://github.com/Xmitty/melvor2-nova/issues) (**New issue → Bug
report**). Paste the text from **Copy Report** on Nova's Home page, with what you did and what you expected. The report holds Nova's
and the game's versions, your Nova settings, the plan being run and Nova's recent activity. It contains nothing from your save beyond
item and skill names. Ideas are welcome there too.

## Support Nova
Nova is free. If it saves you time, you can [buy me a coffee](https://www.buymeacoffee.com/xmitty) (also on Nova's Home page).

## Licence
Nova is free to use but not open source: please don't re-upload it or reuse its code elsewhere without permission.
See `LICENSE`.

## Credits
Fight simulation adapts techniques from Springs-Tea's [QoL mods](https://github.com/Springs-Tea/melvor-idle-2-qol-mods) (MIT).
The UI font is [Inter](https://github.com/rsms/inter) (SIL Open Font License). See `THIRD-PARTY-NOTICES.md`.
