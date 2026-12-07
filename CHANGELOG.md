# Nova patch notes

The newest version first. Nova shows these on its Home page (Patch Notes). Each version is a `## version · date · title` heading,
with `### ` groups (New, Improved, Fixed, Known issues) and `- ` lines under it; a line can start with `**Name** (tag):`.

## 0.0.6 · 2026-12-07 · Memory Leak Fixed, Memory Guard and the Crafting Tree
### New
- **Crafting Tree:** on an item's page (beside Plan This) and a skill's action, everything it takes to make, all the way
  down: how many of each part for as many as you want, what your bank covers, and how the rest is had (the skill and level, the
  shop, a drop). A part with more than one way to get it says how many; pick another and the tree follows it. Search, fold
  branches, and a side list of everything at the bottom and the actions in an order you can do them.
- **Report A Bug** (Home, was Copy Report): copies the bug report and opens a new issue on Nova's GitHub to paste it in.
  When Nova runs into a real problem (fight simulation stopped by the fail-safe, the PC out of memory with the game holding much
  of it, a part of Nova that switched itself off), a banner across the top of Home says what went wrong, with the same button.
### Improved
- **A shorter tour:** the first-run tour is the essentials, 29 steps (it was 64); ? on any page still has all of that page's
  parts. The top bar's buttons are one step, left to right, and each button's tooltip says more. The open key it named was wrong.
- **Fewer stutters:** the Gold, Farming and Ranching helpers, the Prayer page and Combat → Upgrades read your actions' rates a
  little each frame instead of all at once (a quarter-second stall every few minutes is gone). Combat → Upgrades opens about
  three times faster.
### Fixed
- **The game could run out of memory** (a player's 0.0.5 went to swap and crashed). The cause: with the bank's layout Lock on
  (bank settings), every fight simulation failed to set up and its copy of your character stayed in memory, dozens a minute,
  until the PC ran out. Copies are now always let go, the Lock no longer gets in the way (your bank keeps it), and a fail-safe
  stops simulating after 8 fights in a row fail, trying again when your character changes or half an hour later (the Combat
  page says so). Thanks to the players who reported it. Nova also watches your PC's free memory.
  When it runs short, fight simulation drops to one thread or pauses and planning uses one thread, until it eases; after big jobs
  Nova hands the memory it no longer needs back to your PC (about 0.8 GB after a large plan). On a PC with 8 GB or less fight
  simulation starts at Light, and Full or Max shows a warning with your PC's memory. A simulation copy that failed to load could stay in memory; it's
  released now. The bug report includes Nova's and the game's memory, so a report shows where it went.
- **Melee training planned without melee gear while you held a bow:** a Strength goal now tries the melee gear
  tiers whatever weapon you wear (one test plan went from 165 days to 53).
- **A gear set's pieces couldn't be turned off one by one** (Plan → Upgrades): each piece of a set the plan takes is listed
  under it with its own Always / Never; Never on one leaves out the set that needs it.
- **Idle time could stop after its first task:** once an idle run finished, it took the action that run left going for one you
  started, and waited ("You're doing another action yourself") until you stopped it. It now goes on to the next task.
- **Offline progress stopped a plan part way:** a step that went faster or slower than planned (or a new unlock or gear reached)
  stopped the run until you came back, and the game did your idle action instead. Offline, the plan now carries on, and is
  re-planned from what you gained when you're back. Only a real problem (a step that can't start, inputs running out, danger)
  stops it.

## 0.0.5 · 2026-12-07 · Combat Gear Tiers and a New Combat Page
### New
- **Combat plans climb gear tiers:** a combat level goal (Attack, Strength, Defence, Ranged, Magic, Hitpoints, Prayer, Slayer) now
  plans the gear a player would work up through on the way: Bronze to Rune and past it for melee, bows and arrows for Ranged (ammo
  counted per shot), staves, wands and runes for Magic (runes counted per cast). It makes or buys each tier when it pays, wears it
  where that style trains fastest for your levels, and moves on when the next one is worth it. On our mid-game test character
  Attack, Strength and Defence 99 each plan in about four weeks of game time and Prayer 99 in a little over three months (was
  over a year).
- **Slayer plans its future tasks:** past your current task, a Slayer plan works with the average task each master gives (what you
  can fight safely is done, the rest rerolled when coins allow), and re-plans at every new task.
- **Prayer plans pray the prayers that pay:** a Prayer goal prays the dearer prayers (Chivalry, Piety and their Ranged and Magic
  twins) where they train fastest, and burns the Blessed Logs or buries the bones its fights drop for points.
- **Live fight-simulation strip on the Plan page:** what is being simulated, how much is left, and when your plan will re-plan
  with the results. A previewed plan says when it's fine to start before the simulations finish.
- **New version notice:** Home shows a strip when a newer Nova is out, with a link to the download (Settings → General →
  New versions). Nova only asks GitHub for the latest version number; it never looks game data up online.
### Improved
- **Much faster gear ranking:** Nova reads each setup's damage and hit chances straight from the game before simulating, simulates
  only the best few, and works far-off tiers out from their stats (marked "estimated from its stats" until you get close).
- **Planning uses far less memory and time:** long combat plans plan in about half the time and churn a quarter of the memory
  they did, so the game stutters less while Nova plans. Ranking a round's gear tries each weapon on every fight before moving to
  the next weapon (changing weapons is what costs the game the most), so it takes about a third of the time and the game spends
  far less time collecting memory meanwhile.
- **Combat → Loadout** ranks every owned weapon, stance, spell, ammo and piece, tries owned sets whole (set bonuses), a second
  prayer, and potions you own.
- **Upgrade names for people:** "Dragon Dagger and Armour (Stab)", "Air Staff and Armour with Air Strike", "Prayers: A and B".
  A tier that only brings pieces a later tier wears says so, instead of "saves 0s".
- **Kill XP from armour and ward:** the game gives extra XP for each kill of an enemy with armour or ward (an Oak Treant is
  worth 1.72 times its health in XP). Plans now count it exactly for every enemy, including ones not simulated yet, and Slayer
  plans count it per enemy of a master's pool.
- **The arrows and runes you have count:** each new bow is also weighed with the best arrows already in your bank, and each
  staff or wand with the strongest spell you hold the runes for. The plan shoots and casts from stock when that's quicker than
  making better ones, and moves on to better ones when they pay (food already worked this way).
- **Combat → Fights, tidier:** one list of every enemy (safe first, the rest dimmed; no Can Fight / All), a search box for
  enemies and areas, the simulation settings behind ⚙, and one Loadout choice (in the gear column). Picking a style now shows every
  enemy with your best gear in that style: Nova tries the style on the rest the first time you pick it (Ranged listed 6 enemies before).
- **Try gear on a fight at a glance:** click a slot on Combat → Fights and the list shows every item for it with what it changes on that
  fight (your hit chance and max hit, its hits on you, kills an hour); click one to simulate it. Prayers and food, with suggestions, sit
  under your gear.
- **Combat → Simulation, redesigned:** your loadout's gear shows from the start and every slot can be changed (as on Fights), with
  the stance, spell, any food you own or can get (yours first) and prayers. Whatever you set up is simulated at once and shown per
  hour (XP, drops, gold, supplies) against your loadout as it is, with what hurts you: hit chances and max hits, the closest calls,
  the largest hit you took, its special attacks and the area's effect. Enemies are listed by area. Find Best Loadout sits under the
  gear and uses the same filters as Fights at the top: pick Magic and it finds the best Magic loadout alone. One line per style;
  click one to try it. No length to pick. The you-against-it rows on both tabs explain both sides when you hover them.
  Enemy, food (with its own bonus, such as Strawberry Cake's) and prayers sit in one row at the top. Drops are a table you can
  hover and click through to the Compendium, and Prayer Points show what burying the bones gives against what your prayer uses.
  Gear you can't wear yet is simulated at the levels it needs, with a warning.
- **Combat → Upgrades, redesigned around what to get next:** Put On Now lists gear you own that beats what you wear (measured on
  your fights, or a higher tier for its slot), Get Next the upgrades worth their time, weapon and armour together where that helps
  most. Each is a thin row that says how big an upgrade it is (Big, Good, Small, Opens a Fight) instead of a %; hover for the XP an
  hour before and after. The Progression Route (was Gear Route) has Weapons (with ammo for Ranged or each element's spells for
  Magic under them), Armour and Jewellery, with drops on it (a diamond) and an arrow from a piece into the one it upgrades into
  (Amulet of Melee → Elite Amulet of Melee), and shows each stop as Wearing, Have It, Available To Get, Plan To Get or Later.
- **Organize Bank and Tabs** (Bank page): a tab for each kind of item (gear by style, ammo and runes, potions, food, skilling gear,
  then resources by the skill that makes them), each in order: gear by slot and level, the rest by kind and value. You see the tabs
  first, and your layout is saved before anything changes, so one click puts it back. Give every item a home tab and items you don't
  have yet go straight to their tab when they come in (no placeholders: they would take bank slots), and Keep each tab in order
  slots new items into their place. Only items a game update adds need organizing again; the panel says how many there are.
- **Your own theme** (Settings → Appearance): start from any theme and pick the colours of its background, side rail, panels, cards,
  borders and accent. The theme cards are smaller.
- **Notifications that don't spam:** space them out, a cap an hour, a wait before the same kind again, how long you must be idle,
  whether they come while you're looking at the game, all level-ups or every tenth, chime volume, and a list of recent ones (with
  why any were held back).
- **Skills: the items an action makes and uses open in the Compendium** when clicked.
- **On and off buttons are green and red,** so a setting's state reads at a glance.
- **Locked fights** are marked on Combat → Fights, and plans unlock the area first (a Slayer level, a permit).
- **Quests with kill steps plan in seconds** (one took almost a minute).
### Fixed
- **The progression route drew everything you had the levels for at level 1** ("No level needed" on a Stone Sword); stops now sit at
  the level they need.
- **Magic upgrades suggested leather armour** with a wand or staff: each tier's armour was the best for defence in any style. A
  style's tiers now wear only its own armour or armour that suits every style (robes for Magic).
- **Magic tiers wore no armour at all:** wool counted as fight-only (its sure source needs a rare seed), so no wizard robes were
  ever suggested. Gear made from Thieving and other skills' chance results now counts as made without fighting.
- **The progression route left out gear you upgrade from** (the Amulet of Melee under the Elite one), and names ran into each
  other or were cut off where stops sit close: they now alternate between two rows.
- **Most jewellery was missing from the route** (the Gold Emerald Ring, for its ammo kept): it kept only pieces worth more than the
  ones before. Jewellery now lists every amulet and ring you can get for the style, by where it comes from (crafted, from fights,
  other), with what each does in its hover.
- **Armour made for one style was missing from its route** (Basic Wizard Robes on Magic): its penalties to the other styles counted
  against it.
- **Armour pieces read "New Style"** on Combat → Upgrades when another style was picked; only a weapon brings a new style.
- **A crash from fight simulations** (copies of your character reaching into the Mastery Guild).
- **Fight simulations slowed down the longer the game ran:** the game slows down each time a weapon is changed on a copy; Nova now
  tries setups weapon by weapon and replaces a copy as soon as it slows (ranking a round's gear took up to 18 minutes late in a session; now 20 seconds to under two minutes per goal, even late in a session).
- **Combat plans made a better weapon and never used it:** an Attack plan made a Dawnsteel Dagger and kept fighting with its Rune Spear.
  Nova now also tries each new weapon with the armour you'd already have from the tier below, as a player would (Attack 99 on our
  test character: about 28 days → 23).
- **The top tabs showed only icons when Nova opened,** until the window was widened and shrunk back.
- **Combat plans depended on which plan you made first** in a session (Magic 99 read 59 days, then 80 after a Slayer plan).
- **The combat tab and opening Nova could stall the game for seconds** while gear trials ran (the upgrade list was rebuilt on
  every look; now kept and refreshed at most every 20 seconds).
- **Rings could be planned for the second ring slot,** which the game opens only at Crafting 150; a plan could fail to put a ring on.
- **A two-handed bow stayed shown in the offhand** after the fight's gear switched to a staff; a slot a two-handed weapon takes now
  shows dimmed and marked 2H.
- **Gear that needs levels you don't have looked far better than it is** in the slot list (an amulet needing Strength 75 showed
  +139%: the Strength levels did that). Each is now compared with your gear at the same levels.
- **Drop-only gear (Amulet of Melee) was missing from the slot list;** it's listed under From fights (drops).
- **Recipes, item upgrades and shop items didn't say what they take:** the Items page's sources now list what each uses up (with
  what you have), and item cards say how an item is made, upgraded or bought (Elite Amulet of Melee: 100 Amulets of Melee).
- **Items with only a bonus (Silver Jadestone Amulet's min hit) showed no stats** on the Items page and in hover cards.
### Known issues
- **Working out a combat plan keeps the game busy:** while Nova tries gear on copies of your character, around a third of that time
  goes to the game's memory cleanup, so the game can stutter until the plan is ready (20 seconds to two minutes a goal). It's much
  better than 0.0.4, and memory no longer grows over a session. Most of it is the game copying its modifier lists each time a weapon
  is changed on a copy; we've reported it to the developers and are working on a way around it.

## 0.0.4 · 2026-12-04 · Notifications and the Desktop Widget
### New
- **Notifications** (Settings → Notifications, off unless you turn them on): hear when the game goes idle (and what stopped), a skill
  levels up, your plan finishes or needs you, or the bank fills, while you are in another window. Pick each kind, and how: a taskbar
  flash, a chime, a Windows notification. Send a Test shows you what each looks like.
- **Desktop widget** (Settings → Notifications, or Ctrl+W): a small borderless window that stays on top of your others, like Home's
  Now card: your plan's progress ring, step and time left, or what you're doing yourself. Drag it by its top bar; × closes it.
  When the game goes idle it turns amber, says what stopped and how long ago, and (Flash when idle, on by default) pulses.
- **Fight simulation, two clear choices** (Combat page, and Settings): **Speed** (Off, Light, Full, and new **Max**: all your cores
  but 2) and **Fights plans may use**: Checked Only, or new **Start Before Checking**: a plan may fight once a fight passes a
  30-minute test while the 4-hour safety check runs in the background (faster to start, but you can die; you confirm it first).
### Improved
- **Bank: "Plans may sell above"** on an item's page (and its right-click menu): plans may sell, or craft from for gold, what
  you have past an amount you set, while the rest stays yours. A locked item shows Locked there, and its sell buttons are greyed.
- **Gold counts rare loot:** a gold method's rare drops (under 2% a try, like a Thug Armband from the Locked Thug Chest) now
  count at their average where a plan needs gold for a while, so chests and fights with valuable rare loot rank where they belong.
  Quick gold still uses a steadier method. The Gold page marks these methods with how much of the rate is rare loot.
- **Gold per run starts at 100,000** (was 10,000) for new settings: the Gold page ranks methods at an amount worth running.
- **Plans that fight start sooner:** the fights your plan needs are simulated first (the enemy you want to kill, the monster that
  drops your item, the best fights for a combat skill), the rest carry on in the background. Pressing Run moves them up too.
- **Settings has tabs:** General, Notifications and Keys.
- **Combat → Loadout picks the better item on a tie:** an item no better for your weapon's style than what's in its slot isn't
  tried (a plain Leather Cowl against a Hard Leather Cowl for Ranged), and near-equal setups go to the safer one, then the one using
  fewer supplies. Hover a changed slot to see its stats against what it replaces.
- **Beastcrafting's Astral Offerings is planned:** a plan that needs a Gift of Ceedyr crafts Beast Weapons or Armour in that
  mode (once Ceedyr Major 4 is unlocked, or with it planned first).
### Fixed
- **Gold page: a fight's food counted one food only:** how long your food lasts now adds up every food you hold, as a run
  switches to your next best when one runs low.
- **Training ignored what was already in your bank:** a plan training Cooking with a bank full of Grain, Milk and Seaweed
  fished instead of making sandwiches. Training (every skill) now counts the inputs you have.
- **Idle time replaced what you were doing yourself:** it now steps in only when the game is idle. Start something yourself and
  idle time waits (an idle run you interrupt stops and leaves your action alone), then carries on once nothing is running.
- **"Fight check done" three times in a row:** a scan finishes once (it also re-planned three times).

## 0.0.3 · 2026-12-04 · The Bank
### New
- **Bank tab:** your bank as a list, with the game's own tabs, locks and placeholders. Search by name, skill or kind, sort by
  value or quantity, and views across tabs: locked, placeholders, what your plan uses, what nothing uses, recently added. Bank
  value, space, gold and where the value is, at the top.
- **Bank actions:** pick several with Ctrl-click and Shift-click; right-click for Sell… (keep what your plan uses, 1, or none),
  Sell All but 1 and Sell All in one click, Enable / Disable Lock and Placeholder with a pill showing which is on, move to a tab,
  equip, open, bury. Rename, reorder and delete tabs. Both editions: they're your own clicks, as in the game's bank.
- **Bank layouts:** copy your tabs, order, locks and placeholders as the game's own layout code, save them, and preview someone
  else's before applying it. Your layout is saved first, so it's one click back, and it stays unlocked after.
- **Performance** (Home): frame drops? Turn recording on and play as usual, even with Nova closed. It shows your frame rate,
  slow frames, CPU and memory over time, a table of what in Nova uses them (fight simulation, planning, helpers, its window),
  what to change, and your PC's hardware. Copy Report and Report on GitHub send it in; Copy Report always includes the last five
  minutes of frames now.
- **Plan from the game's screens:** Ctrl+D over a tree, an item, an enemy or a recipe opens Nova's Plan tab on it (over nothing:
  the skill of the page you're on).
- **Nova's icon on game buttons:** a small Nova mark in the corner of the game's start buttons (Cut, Mine, Start Fishing,
  Create…): click it to plan that action. Settings turns it off.
- **Quests:** Plan Through This Step on any step plans the quest up to there and stops (no claim). Quest-only enemies offer
  Plan Quest Step instead of 100 kills.
- **Wear line on steps:** a step done in gear (skilling gloves, a Lockpick on the toolbelt) says "Wear: …" under it on the Plan
  page, in its card and in the sidebar. Nova Planner: put these on yourself, the plan's time counts on them.
- **Follow the plan** (Settings): the game shows the page of your plan's step each time the step changes.
- **Collectibles** in the Items list: the game's "(c)" items.
### Improved
- **Share cards** carry Nova's mark beside "made with Nova".
- **Plan Library is easy to find:** the Plan page opens with Current Plan and Plan Library at the top; with no plan up it shows
  your saved and pinned plans and Import Code, and a finished run offers Open Plan Library for the next one.
- **Action goals that can fail:** the goal picker's Action tab says what the runs will make (Cooking burns: 100 cooks at 81%
  make about 81 Shrimp) and that the Item tab plans an exact number.
- **One-handed keys:** Ctrl+E opens Nova (was Ctrl+N; a key you set yourself in the Mods menu stays), Ctrl+S searches, Ctrl+D
  plans what's under the mouse. Settings → Keys lists every key and warns if the game uses one of them too.
- **Skip Onboarding:** characters made with it (or skipped later) plan with every skill, Combat and the Quests page open.
- **Sidebar hover cards:** the plan's time strip, steps, groups, the step running now, Quick Run and the buttons each show a card.
- **Offline Idle time:** when your plan stops while you're away, Idle time's Make gold now runs too (the Gold page's best
  method that needs nothing, what it makes sold as it comes), and so does Stockpile; Advance my account and keeper needs still
  wait for you (they need a plan).
- **Locked items are never sold by plans:** gold runs and bank top-ups leave anything you've locked in the bank.
- **Plan check:** an imported route is timed the way its plan was (rare finds, training split over plots, background steps).
- **Shop:** Thieving's location distractions are grouped by location, each row showing its real bonus there (read from the game).
### Fixed
- **Quest-only actions** (Fort Gate, Wood Debris, quest thieving targets and the like) are no longer planned or started outside
  their quest step: Nova now reads the game's "shown only during the quest" conditions.
- **Locked recipe groups:** a recipe whose whole group is locked is no longer planned or started as if it were open: Astral
  Jewellery (Hyden's major node 2), Ironsteel and Dragonrune Gear and the Star Forge (Iridan's major node 2), Super potions, Night
  Sprints. Nova plans the unlock first, or picks something else.
- **Astrology node levels:** unlocking minor and major nodes now plans their level requirements first, so a Mastery rank that
  needs nodes isn't shown as reachable straight away.
- **Levels to wear an item:** an action that needs an item worn also needs the level to wear it: the Astrologer's Mage Tower
  wants the Fire Wizard Hat and Robe on the Thieving toolbelt, and Magic 30 to put them on.
- **Hidden Shop purchases:** purchases the Shop doesn't show yet (the Grain Mill's upgrades before the Mill) or never shows are no
  longer planned.
- **New characters (onboarding on):** plans gain 3 Normal Logs to open the Bank before selling anything, and don't buy from the
  Shop until it opens (250 gold from item sales); the blocked step says so.
- **A fight stopping two seconds after every start:** with no food left, a fight that isn't hurting you now carries on even
  when your health was already under 60% from before; it stops when health keeps falling (or under 30%). It used to loop
  re-planning the same fight until the run paused.
- **Fight supplies:** the last stretch of a combat-training plan gets the same spare ammo, runes and food as the others, so a
  slower-than-simulated run doesn't run dry just before the level.
- **Quest-only enemies** (Tainted Treant): a kill goal says where and during which quest step the enemy appears, instead of
  "no safe fight".
- **"Can't plan: Kill ×1" now says why:** no fight against that enemy is safe for you yet (the simulations tried what you own),
  and better gear or a few combat levels make it plannable. Nova plans it again when new fights are simulated.
- **Settings shown in two places** (No Spoilers on Home, fight simulation on Combat) now always show the same, current setting.
- **Best gear swaps that were luck:** Combat → Loadout compares against your setup over the full fight length, and keeps your
  setup when a swap doesn't really beat it (a plain Leather Cowl looked 12% better than a Hard Leather Cowl for Ranged).
- **Rare catches judged too slow:** a step for a rare item (a Lost Fishing Ring) no longer re-plans after ten minutes for having
  none yet; until a few were due, its XP shows whether it runs at pace.
- **Tour moving on by itself:** a step that doesn't apply right now is passed over before its card shows.

## 0.0.2 · 2026-12-03 · Offline progress and the Plan Library
### New
- **Offline progress** (Nova edition): your plan and the automations keep going while you're away, also with the game closed. A
  plan running when you close the game is picked up at launch and runs through the time you were away; the Plan page shows in
  green or red whether each plan can.
- **Plan Library:** save plans with a name, as "more each time" (food, bars: every run gets more) or totals (a guide), pin them to
  Quick Run on the Plan page and the sidebar, and run or track them in one click.
- **Share codes:** copy any saved plan as a one-line code. Import Code checks someone's route against your account (as written,
  with what you lack added, or not possible) and shows Nova's own route beside it, so you pick.
- **Included Plans:** a few ready-made plans come with Nova: Overnight Shrimp, Gathering Basics and Early Agility 1 to 12.
- **Settings** (the gear): eight themes including two light ones, offline progress, No Spoilers, fight simulation and the
  calculator key.
- **Quick calculator:** press = anywhere, or the calculator in the top bar: type a sum (5+5, 1.2m/3, 3(4+5)) and the answer shows below.
- **You're playing:** Home and the sidebar show what you're doing yourself, with how long your supplies last.
### Improved
- **Planner:** Smithing's Sacrificial Anvil, Astrology nodes tried in fights, rare-drop upgrades on long goals, and a small luck
  cushion for items you only get by chance.
- **Patch Notes** as release cards, and proper hover cards for fight simulation and the Plan Library.
- **Tabs** keep their names in the default window size, beside search, calculator, settings and help.
### Fixed
- Bank space bought late in planning could spend gold the plan needed later: the run stopped short of gold at a purchase.
- The skill share card cut long skill names short.
- The Skills page could run wider than a narrow window; its detail column now scrolls sideways instead.
### Known issues
- Gold making and Prayer Points don't run while the game works out time away; everything else does.
- Combat estimates can be off, and fight simulations use some CPU for a few minutes after loading.
- Long plans can take a while to plan.

## 0.0.1 · 2026-12-03 · First alpha
### New
- **Planner:** any mix of goals (items, skill levels, quests, shop purchases, Mastery Guild ranks, enemy kills, "run this action N
  times"), planned backwards through every input and unlock at your own rates, with the upgrades worth getting first and why.
- **Start Plan** (Nova edition): Nova plays the plan in the game, re-planning on level-ups, new gear and unlocks.
- **Track Plan** (both editions): you play the plan yourself and the sidebar follows your progress, even out of order. Mark Done
  covers the few steps the game can't show.
- **Automation** (Nova edition): Farming, Ranching, Bank, Auto-Sell, Gold making, Prayer Points and Idle time, each off until you turn
  it on. Pause All stops everything.
- **Compendium:** every item, enemy, area, dungeon, skill action, shop purchase, pet, quest and game rule, from your point of view, with
  Back, Forward and pins.
- **Ctrl+S search** over everything, in Nova or straight from the game screen.
- **Skills:** your real XP and items an hour for every action, skill Loadouts (the best item for every slot) and Ranching enclosures.
- **Masteries:** every Mastery Guild task and rank, priced in time.
- **Combat:** every fight you can reach simulated on a copy of your character: safe fights, gear worth getting, best loadouts.
- **No Spoilers**, the Home dashboard, a share card for your progress, and a two-minute tour.
### Known issues
- Combat estimates can be off, and fight simulations use some CPU for a few minutes after loading.
- Long plans can take a while to plan.
