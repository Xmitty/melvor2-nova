# Nova: Planner, Tracker & Compendium for Melvor Idle 2

> ⚠️ **Beta release.** Nova's features are in place and it has been tested on long hands-off runs, but expect some bugs: estimates
> will sometimes be off, and settings or saved plans may still reset between versions. **Use it at your own risk** (see [Disclaimer](#disclaimer)), and please
> [report what you find](#reporting-a-problem).

**Pick a goal. Nova works out the rest, from your own game.**

Tell Nova what you want (500 Oak Logs, Woodcutting 50, a quest, the next Mastery rank) and it plans everything it takes: the items, the
levels, the unlocks and the gear worth getting on the way, with how long each step will take *you*. Then press **Start Plan** and Nova
plays it, or **Track Plan** and play it yourself while Nova follows your progress.

![The Plan page](images/02-plan.png)

## Download
Get the latest from **[Nexus Mods](https://www.nexusmods.com/melvoridle2/mods/87)** or **[GitHub Releases](https://github.com/Xmitty/melvor2-nova/releases)**:
`Nova-<version>.zip` (everything) or `Nova-Planner-<version>.zip` (never acts on your game). Then follow [Install](#install).

## Two editions

| | **Nova** | **Nova Planner** |
|---|---|---|
| Plans, Compendium, Skills, Masteries, Combat simulations, every page | ✓ | ✓ |
| **Track Plan**: you play the plan, Nova follows your progress | ✓ | ✓ |
| **Start Plan**: Nova plays the plan for you | ✓ | — |
| **Automation**: Farming, Ranching, bank, selling, gold, Prayer Points, Autopilot | ✓ | — |
| Can act in your game | Only when you start a plan or turn a helper on | **Never**: the code isn't in this download, and every release is checked for that |

Want Nova to do things for you? Get **Nova**. Want advice and tracking only? Get **Nova Planner**. Install one or the other: both use the
same `Nova` folder.

## Nova never modifies your game
- It **reads** everything from your running game: items, rates, drop tables, requirements, your bank and levels. No wiki, no website,
  no game data from online (the only requests are a check for a newer Nova, which Settings turns off, and phone notifications
  through ntfy if you turn them on). That's also why it keeps working when the game updates, and tells you when an update breaks something.
- It **never writes your save file**, and it doesn't patch or change any game file. The Saves page keeps copies in Nova's own folder, or one you pick, and
  restoring one goes through the game's own import, as a new character.
- When the full edition acts, it uses **the game's own actions**, the same buttons a player would press: start an action, buy, sell,
  equip. Nothing happens until you start a plan or turn a helper on, and **Pause All** stops everything.
- Fights are tested on a **separate copy** of your character first, never on the real one.

## Light on your PC
- **CPU:** planning and fight simulations run in the background, off the game's own frame. A plan you're waiting on comes first:
  other background work waits its turn and simulations drop to one thread until it's done. Fight simulation has **Off / Light / Standard / Full**
  (Light: one thread; Standard: one per 4 cores, at most 3; Full: one per 2 cores, at most 6), and planning has **Quick / Balanced / Thorough**, with a time limit on the
  longest plans.
- **Memory:** everything Nova keeps in memory has a size limit, so a long session doesn't keep adding to it.
- **Disk:** about 35 MB in `mods\Nova` (Nova's copy of the game's data, rebuilt after a game update, and its fight results), and up to 20 MB for each further
  character. Every
  file it writes has a limit: the newest 50 plans, 10 update reports, 20 share pictures, and as many saves per character as you choose
  (20, 100 to 200 KB each). Plans you save are yours and never deleted.
- **Log:** events and failures only, and a repeated line at most every 10 minutes.
- **Offline progress:** Nova's turns while the game catches up are a quick check once a game second (Nova Planner: none at all).

## Features

### Planner: Start it, Track it, or just read it
- Any mix of goals: items, skill levels, quests, shop purchases, Mastery Guild ranks, enemy kills, dungeon runs, "run this action 20 times". Or
  **type them**: "70 fishing, 500 yew logs".
- Works backwards through every input and unlock, picks the fastest source for each item at **your** rates, and weighs the upgrades
  worth getting first (tools, gear, shop purchases, Astrology nodes, potions).
- Every step and every upgrade says **why**: what it's for, how long it takes, what it saves.
- **Combat potions only where they're worth it**: a step says how much faster a potion makes the fight, or why it goes without. Never, When Worth It or
  Always is your choice, and so is whether plans may brew more.
- **Don't Use This Method**: the × on a step makes the plan again without that way to play. **Never Get** lists the upgrades no plan may buy.
- **Your order or the fastest**: Nova finds the quickest order for your goals, or keeps the one you drag them into.
- **Future You**: drag along a plan's timeline to see your levels, your bank and what you'll be doing by then.
- **Plans adapt**: they re-plan on level-ups, gear you come to own, unlocks, and when a step runs far off its estimate.
- **Offline progress** (Nova): the plan keeps going while you're away, also with the game closed, Slayer tasks with a safe fight included; each plan says in green or red whether it can.
- **Start Plan** (Nova): Nova does each step in the game and tops up what it needs. Start something yourself and it pauses.
- **Track Plan** (both editions): you play, and the sidebar shows the step you're on, its progress and the time left. It moves on as the
  game shows each step done, even when you do them out of order. **Mark Done** covers the few the game can't show, like a sale.

![Track Plan on the sidebar](images/03-track-sidebar.png)

![Planning](images/plan.gif)


### Plan Library: save, pin, share
- **Save** any plan with a name, as **more each time** (food, bars: every run gets that much more) or **totals** (a guide that stops at its goals).
- **Pinned plans**: keep the ones you use most on top of Saved Plans, one click to run or track.
- **Share codes**: copy a plan as one line of text. **Import Code** checks the route against your account (as written, with what you
  lack added in front, or not possible) and shows Nova's own route beside it, so you choose. Codes carry no character data.

![Plan Library](images/21-plan-library.png)

![Import a plan code](images/22-import-check.png)

### Automation (Nova only)
Optional helpers, each with its own settings, off until you turn them on:
- **Farming**: keeps your plots growing your own crops (per plot type or per plot) or by the focus you pick, composts and waters, and buys plots that pay
  for themselves. It never uproots bonus crops or crops it didn't plant. The **Grain Mill** can run itself too, down to the crops you want to keep.
- **Ranching**: keeps your enclosures stocked by your focus, repaired and petted.
- **Containers**: opens chests, nests and geodes, and buries bones for Prayer Points, as they arrive.
- **Auto-Sell**: sells the game's junk items as they arrive, never anything on your keep list.
- **Gold making**: the best ways to make gold over a long run (Net GP/H once running, every skill, all loot), and a run that
  makes the amount you ask for. Pick your own way and plans use it too.
- **Prayer Points**: gathers a stockpile of Prayer Points the best way you can, or the way you pick.
- **Autopilot**: when no plan runs, works through your list (a skill to train, gold, account progress), and fills a plan's waits. The list says what
  each task does now and what it does if you close the game.
- **Pause All** stops every helper and the plan at once, and stays paused after a restart.

![Automation](images/04-automation.png)

### Compendium: the whole game, from your point of view
Every item, enemy, area, dungeon, skill action, shop purchase, pet, quest and game rule, each showing what it means for **you**: what
you have, what's open, what's safe for you to fight, and the quickest way for you to get something. Names are links, with Back and
Forward across the whole Compendium, and pins for what you keep coming back to.

![Compendium](images/05-compendium.png)
![An item: every way to get it, at your rates](images/06-item.png)
![An enemy: simulated against you](images/07-enemy.png)
![Clicking through the Compendium](images/compendium.gif)

### Account & Game Guides
- **Written guides** for your account and every skill: what to do first, what is worth rushing, what can wait, and goals for each stage.
- They **read your game**: steps tick themselves, names open their page, and **Plan** starts a step. Pin any part as a note over the game.
- **Write your own in the game**, with a preview as you type: from nothing, from one of Nova's, or from one a friend sent you. Export it for another player's Nova, or as plain Markdown for Discord or a website. [How to write one and send it in](guides/writing/README.md), with [community guides](guides/community/README.md) to copy. The file format is [open to other tools](guides/format/README.md). When a game update changes something a guide rests on, that part says so.
- **Best Gold, Best Food, Best Prayer Points and Time Savers**: the best ways from your levels, gear and bank, with everything each one needs counted.
- **Game Rules**: how the game works, read from the game, with every food and everything that gives Prayer Points in a table each.
- **Heists**: the stages each one takes, which your bonuses took off, and what the missing ones need, with a **Plan** button.

![A stage of the account guide](images/33-account-guide.png)
![A skill's guide, with your next steps](images/32-skill-guide.png)
![Writing a guide in the game](images/guide-editor.gif)
![Time Savers](images/34-time-savers.png)

### Ctrl+S: search everything, from anywhere
Type part of any name. Results show your status beside each one: *you have 212*, *safe for you*, *open*, *not found yet*.
It finds Nova's own pages and settings too, and goals: type *70 fishing* or *500 yew logs* and press Enter.

![Searching](images/search.gif)

Straight from the game too: Ctrl+S over any game screen, then follow the links to where something comes from.

![Searching from the game's Woodcutting screen: Raw Lobster, then where it comes from](images/search-in-game.gif)

### Skills, Loadouts and Masteries
- Every skill's actions with **your real XP and items an hour**, as you are now, and what each needs and gives.
- **Loadout**: the best item for every slot of a skill, measured on your rates: what you own, what to get, and Pick to keep your choice.
- **Ranching enclosures**: every tier with what it needs, what it costs and the pack bonuses its room reaches.
- **Masteries**: every Mastery Guild task and rank, priced in time. Plan your next rank with one click, or tick tasks from several guilds and plan them together.

![Skills](images/09-skills.png)
![Skill loadout](images/10-skill-loadout.png)
![Masteries](images/12-masteries.png)

### Combat simulation and loadouts *(work in progress)*
Every fight you can reach is simulated on a copy of your character to find where you're safe, the gear worth getting, and the best
loadout for an enemy. Combat level goals plan the gear tiers a player works up through (melee metals, bows and arrows, staves, wands
and runes) and wear each where that style trains fastest. **Fights** tries any piece on a fight at a glance, **Simulation** runs one
fight set up your way (the best loadout for XP, gold, kills, or **Efficient**, which counts the time to make its food, runes and Prayer Points again), and **Upgrades** says what to put on now and what to get next, with a progression route for weapons, ammo,
spells, armour and jewellery. **Slayer** shows your task, every enemy your master can give with its XP and coins an hour, whether a reroll is worth
it, and which enemy to block. Food, prayers, toolbelt and auto-eat are slots under your gear, each option simulated on the fight,
and **What Makes It Safe** lists the single changes that would make an unsafe fight safe. **Dungeons** are simulated as whole runs, monster by monster, and plans can
change gear between monsters where that's faster and just as safe. Still **the roughest part of Nova**: estimates can be off, and a new character's fights take a
few minutes in the background. After that Nova only tests what's new. It's improving release by release.

**Loadout Library**: loadouts you name and keep. Start from what you wear, another loadout or your setup in Simulation, change a slot and see its
numbers against what it was, compare two side by side or several in a table, and, in Nova, equip one to any of your loadouts in the game.

**Current Loadout** shows what a plan wears for the step it's on, and why.

![Combat](images/13-combat-fights.png)
![Loadout Library: loadouts you name and keep](images/41-loadout-library.png)
![Efficient: what a loadout uses up, counted](images/39-efficient.png)
![Current Loadout: what a plan wears, and why](images/40-current-loadout.png)

### And also
- **No Spoilers**: hides what you haven't come across yet on every page, search included, with Show It Anyway for one at a time.
- **Saves**: Nova keeps saves of your character (by hand, before a plan, before a long catch-up, on a timer, at milestones). See what changed since, compare two,
  or restore one as a new character. Keep them in a folder of your choice, on another drive for instance, or in both places.
- **Stealth Mode** (Settings › Visuals): hides everything Nova adds to the game's screen, for clean screenshots.
- **Home**: your session at a glance, where your time went (the game's own statistics), and a picture of your progress to share.
- **Shop, Quests, Pets**: every purchase and what its bonus does for you, and quests planned in full.
- **Interactive tour**: two minutes on first launch; **?** at the top right shows any page's part of it again.
- **Patch Notes** on Home: what changed in each version (also in [CHANGELOG.md](CHANGELOG.md)).
- **Bank**: sell, lock and move items, let plans sell above an amount you set, share layouts, and **Organize Bank and Tabs**: a tab
  for each kind of item, everything in order, previewed first. Beside the list: **Map** (your bank as tiles sized by worth), **Flow**
  (what came in and where it went), **Worth over time** with your plans marked, and **Plan needs**.
- **Notifications** (the bell): what came in lately, popups in a screen corner you pick that can wait until you click them, watches on items and skill levels ("tell me at 1,000 Oak Logs"),
  one summary of what came in while you were away, a desktop widget that opens up, and phone notifications through ntfy (off unless
  you turn them on).
- **Settings** (the gear): fifteen themes, seven of them living scenes (a black hole and galaxy, frosted glass, a lake at
  sunset, northern lights, a forge, a gold sunburst, a neon city) with Full, Gentle or Still motion, two light ones, or your own from any of them, offline progress, No Spoilers,
  fight simulation, compact mode (only Nova's mark on the game screen), notifications, and **Keys** (change any of Nova's keys).
- **Notes**: press **Ctrl+N** anywhere for your own notes, checklists and tasks. A task like "5k coal" or "Smithing 85" counts by itself and ticks
  when it's done; pin a note to the game's screen, or sort everything on a task board.
- **Quick calculator and Luck Board**: press **=** anywhere and type a sum (5+5, 1.2m/3, 3(4+5)). Below it, the odds of any drop or pet and how
  lucky you've been: every drop you've had a go at, from the unluckiest or the luckiest, or only what you're still missing.
- **You're playing**: Home and the sidebar show what you're doing yourself and how long your supplies last.

![Settings and themes](images/24-settings-themes.png)

![The seven living themes](images/themes.gif)

![Your bank as a map](images/35-bank-map.png)

![Notes that tick themselves](images/37-notes.png)

![Quick calculator](images/25-calculator.png)

![Home](images/01-home.png)

## Requirements
- Melvor Idle 2 (alpha) on Windows.
- [Melvor Mod Loader](https://www.nexusmods.com/melvoridle2/mods/2) **0.3.0 or newer**, and **0.3.2 or newer** on game 0.11.9 (0.3.1 closes the game at start there).

## Install
1. Install Melvor Mod Loader.
2. Unzip **Nova** or **Nova Planner** into the game's `mods` folder, so you have `Melvor Idle 2\mods\Nova\Nova.dll` with the `fonts`
   folder beside it.
3. Start the game and load a character. Nova reads the game's data the first time (about a minute); later starts take seconds.
4. Open Nova from its button at the top right, or press **Ctrl+E** (change it in Nova's Settings → Keys, or the Mod Loader's Mods menu, F1).

**Updating:** close the game and unzip the new version over the old one. Don't delete the old `Nova` folder: your settings, pins and saved plans are in it.
**Uninstalling:** delete `mods\Nova`.

**"This mod did not start: Nova"**: the reason is in `MelvorModLoader.log`, next to `Melvor2.exe` in the game's folder, on the line with
"Mod FAILED to load". The file is written again at every start.
- **"An Application Control policy has blocked this file"**: Windows Smart App Control blocks mod DLLs that aren't signed yet. Turn it
  off under Windows Security → App & browser control → Smart App Control, or wait for a signed release.
- **Anything else**: update the game in Steam and unzip Nova again over the old one (your settings and plans stay). If it still doesn't
  start, [open an issue](https://github.com/Xmitty/melvor2-nova/issues) with that file.

## Known issues (beta)
- **Combat** estimates can be off, and fight simulations use some CPU for a few minutes on a new character or after big changes. You can pause them, or turn them down
  or off, on the Combat page (plans won't fight while they're off).
- **Long plans** (weeks of game time, many upgrades) can take a while to plan.
- Chance-based goals (pets, rare drops) are planned on the odds; luck can make them much faster or slower.
- A Mastery Guild rank that needs a fight you can't win safely yet says how many points short a plan falls.
- The game itself is in alpha: after a game update Nova rebuilds what it knows on first start, and says if something it relies on changed.

## FAQ
**Does Nova change my save or game files?** No. It never writes your save and doesn't modify any game file. It reads the game while it
runs, and the full edition acts only through the game's own actions.

**Are mods allowed?** Yes: Melvor Idle 2 allows mods, and Nova loads through the community Mod Loader. Nova sits on top of the game: it
reads it and interacts with it the way you would, and doesn't modify the game, its files or your save, or touch the game's online services.

**Will it slow my game down?** Planning and fight simulations run in the background (see [Light on your PC](#light-on-your-pc)). On a
modest PC, set fight simulation to Light and planning to Quick.

**What happens while I'm offline?** With Nova (Settings → Offline progress, on by default), your plan and the automations keep going
step by step while the game works out your time away, also with the game closed: a plan running when you closed it is picked up at
launch. If bad luck leaves a step short, Nova gets what's missing and goes on. A step that needs you waits until you're back. New plans wait
too: Autopilot's Advance My Account finishes the upgrade it's on, then Train A Skill or Make Gold from your list fills the rest. The Plan
page says in green or red whether a plan runs offline. Nova Planner does nothing offline.

**Can I have both editions?** One at a time: both use the `Nova` folder.

## Roadmap
- Better combat accuracy and faster simulations.
- Signed releases (no Smart App Control step).
- Whatever you report: issues and ideas decide what comes next.

## Translations
Nova's own words can be translated by players ([issue #28](https://github.com/Xmitty/melvor2-nova/issues/28)). Item, skill and place
names already come from the game in its language.
- **Included:** Simplified Chinese (简体中文) by LIN24420 and GodofTheFallen, and Traditional Chinese (繁體中文) by kaoru0429, from Nova 0.3.1.
- **Translate:** copy [lang/en.json](lang/en.json) (every line Nova shows) to your language's code, such as `zh-CN.json` or `de.json`,
  and translate the right side of each line. [lang/README.md](lang/README.md) explains how, and how to try it in your game.
- **Send it in:** open an issue with the file attached, or a pull request.
- **Use one** (Nova 0.2.3 or newer): put the file in `mods\Nova\lang\` and pick it under Settings → Language. Nova follows the game's
  language when there's a translation for it.

A line without a translation yet shows in English.

## Reporting a problem
Open an issue: [github.com/Xmitty/melvor2-nova/issues](https://github.com/Xmitty/melvor2-nova/issues) (**New issue → Bug report**),
or use the Bugs tab on [Nexus](https://www.nexusmods.com/melvoridle2/mods/87).
Press **Report A Bug** on Nova's Home page: it shows a report, already copied, and how to send it. Add what you did and what you expected. The report holds Nova's and the
game's versions, your Nova settings, the plan being run and Nova's recent activity, and nothing from your save beyond item and skill
names. Ideas are welcome too.

## Made with AI
Nova is made with AI assistance. Most of its code, and these pages, are written with Anthropic's Claude, an AI coding assistant,
under the author's direction: the author decides what Nova does, tests it in the game and reviews each release. AI-written code can
have mistakes like any other: please report what you find.

## Disclaimer
Nova is an **unofficial** mod. It isn't made by, endorsed by or affiliated with Games by Malcs or the makers of Melvor Idle 2.

Nova is in **beta** and is provided **as is, without warranty of any kind**. **You use it at your own risk.** The author isn't
responsible for anything that happens to your character, your save, your game or your computer from using it, including lost progress,
items, gold or time. **Back up your save** before trying a new version.

## Support Nova
Nova is free. If it saves you time, you can [buy me a coffee](https://www.buymeacoffee.com/xmitty) (also on Nova's Home page).

## Licence and credits
Nova is free to use but not open source: please don't re-upload it or reuse its code without permission (see `LICENSE`).
Fight simulation adapts code from Springs-Tea's [QoL mods](https://github.com/Springs-Tea/melvor-idle-2-qol-mods) (MIT).
The UI font is [Inter](https://github.com/rsms/inter) (SIL Open Font License). See `THIRD-PARTY-NOTICES.md`.
