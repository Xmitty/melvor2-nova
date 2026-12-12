# Nova patch notes

The newest version first. Nova shows these on its Home page (Patch Notes). Each version is a `## version · date · title` heading,
with `### ` groups (New, Improved, Fixed, Known issues) and `- ` lines under it; a line can start with `**Name** (tag):`.

## 0.0.12 · 2026-12-11 · Notifications, Watches and More Guild Tasks
### New
- **Notifications, rebuilt (Settings → Notifications).** News that comes together arrives together ("3 things just now"), and the
  same drop again adds up ("Oak Log ×5") instead of a popup each. New things to hear about, each with its own switch: a goal of
  your plan reached, Autopilot moving to its next task, food running low by time left at the rate you eat it (and out of food),
  an action's supplies running low, a death in a fight, Mastery Guild tasks done and ranks reached (for the skills you pick), an
  item found for the first time, and one summary after offline catch-up instead of a burst. Urgent news (bank full, idle, out of
  food, a death) can skip the limits.
- **Watches.** Ask to hear when you have at least N of an item, when it's down to N, when N more came in or N were used, each
  time one drops, or when a skill reaches a level; once or every time. Each watch shows its progress and, when what you're
  doing moves it, about how long until it's there, in Settings and on the desktop widget. Watch on an item's Compendium page,
  or right-click it in the Bank, to start one; Edit changes one.
- **Nova popups.** Small cards in a corner of the screen you pick (any monitor), for as long as you set and as see-through as you
  like; a click brings the game forward. The idle one stays until you're back.
- **Phone notifications through ntfy (off unless you turn it on).** Set a topic (New Topic makes a private one) and the free
  ntfy app shows Nova's notifications on your phone. It's the only thing Nova ever sends from your computer: the notification's
  title and text, to ntfy.sh or your own ntfy server. Send everything there, or only what needs you (idle, a death, a full bank,
  out of food).
- **The desktop widget opens up.** ⌄ on the widget shows your goals, next steps, the helpers (plots ready, animals), food and
  supplies, your watches and recent notifications. Click it to bring the game forward.
- **Hunting guild tasks with bait or "without failing" are planned.** "Trap 120 Steppes Rabbits using bait" plans cooking the
  bait and trapping with it, and the run turns the animal's bait on for those catches (and off for plain ones, so the bait isn't
  used up elsewhere). "Without failing" counts catches whose first trap holds, so the plan traps enough for the misses.
- **More Mastery Guild tasks are planned.** Astrology's "unlock N major / minor nodes in total" (the cheapest nodes, counting
  the ones you have), Hunting's "find N unique rare species / collectables" (the likeliest animals, counting what you've found),
  and Ranching's "own 1 of an animal" and "pet N animals" (the Ranching helper's Pet animals setting does the petting). Owning 22
  or 44 of one animal at once isn't planned yet.
- **Slayer tasks from a master you haven't had a task from yet.** An unlock that needs "complete N tasks on an enemy" from a
  master you have no task from now plans the levels, then the master's tasks as they come, instead of stopping with "can't plan
  yet".
- **When Memory Is Low (Settings › Fight Simulation).** Pause (as before), or Keep Going on One Thread down to 512 MB free, with a
  warning that the PC can slow down and the game can crash if it runs out.

### Improved
- **Lighter planning on big goals.** Upgrade trials share more of their working data: a sixth less memory churned while planning
  (fewer garbage-collection pauses in game), the same plans.
- **Enemy drops have column headings.** The Compendium's drop table shows Amount, Chance, Half within and Per hour over their
  columns (hover one for what it means), instead of one line above the table. Gold Pieces shows its coin icon there.

### Fixed
- **Fight simulation paused with plenty of memory left on bigger PCs.** It paused under 8% of the PC's memory free (2.6 GB on a
  32 GB PC), though a fight copy needs the same few hundred MB on any PC. It now pauses under 1 GB free at most and drops to one
  thread under 2 GB at most; 8 GB PCs are unchanged. While paused, Home, Plan and Combat say so instead of a time left that
  never came, and the hover says how much the game uses and when simulation goes on.
- **The Skills page opened empty during a fight.** With a fight running it now opens on the first skill's overview.
- **Home's While You Were Away stayed empty after a launch.** What offline progress gave when you opened the game now shows.
- **The Plan page could be wider than a small window.** Its Bank Room line now fits.
- **A step made again what had already come.** When a later step's item turned up early (a lucky drop, a byproduct, an earlier
  step that made more than planned), Start Plan still ran that step for its full amount. It now passes a step whose items are
  already in the bank and makes only the rest of one that's partly covered, as Track Plan did. Crops planted early don't count.
- **54 items said "No known way" though the game gives them.** A goal Nova can't plan now says where the item comes from:
  Sacrificial Anvil collectables and Hunting trophies with their odds ("Golden Egg (c) is a rare find when trapping Wild Chicken,
  about 1 in 4,500 traps"; Dragon Platelegs (c) about 1 in 3,000,000 Anvil crafts), and anything else by its source ("comes from
  Deep Mine"), such as Thieving targets that hit harder than your auto-eat covers and Agility course reward boxes.
- **Steps waited for a crop they didn't need.** A step selling or using logs the plan had just cut waited until a tree crop that
  also gives logs was harvested (Farming 99 waited 25 days for Hard Oak Trees). A step now waits only for the harvest its stock
  doesn't already cover: Farming 99 is 22 days shorter (172 → 150 days).
- **Plans that pick up an upgrade midway lost count of what they had done.** Guild task counts ("gain N", "run N") and the first
  craft of a new item started over after that point, so Prime Smith made "the first Dragon Dagger" twice. They carry on now.
- **Seeds sold, then gathered again.** A level plan could sell stock it would need for its own training later (Farming 99 sold
  2,467 Cauliflower Seeds for a tree plot, then spent 10 days cutting Yew Trees for nests to get them back). What a level goal
  trains with is kept now.
- **A shared plan's check came out shorter than the plan.** Reading a plan code back counted its shop buys as free (Smithing +25:
  58 minutes under the plan for 5,865 Buckets of Sand). It times them as the plan does now, and its notes name items by their game
  names ("28 Mahogany Log").

## 0.0.11 · 2026-12-10 · Auras, Saved Plans in Autopilot and Your Animals
### New
- **Auras helper** (issue #17, Automation, off until you turn it on): auras wait until you activate them, and while you hold one no
  other of its kind rolls. With Auras on, Nova activates a held aura once it pays: each skill's own Aurora (the game's Rare Events
  panel: Smithing Aurora and the rest, 3 hours of that skill) when you train that skill; Astrology's Aurora when you start an action,
  Blue Moon and Blood Moon when you fight. An aura you pause stays paused. The page lists each aura with what it gives and what uses
  its charges.
- **Gold in Account Rules** (both editions): Spend only gold Nova earns, Sell spare gear I already have and Copies to keep, the same
  settings as the Gold page. The Nova Planner edition had no way to set them before.
- **Sacrificial Anvil in Account Rules** (on the Gold line): "Use the Sacrificial Anvil", on by default. The first of any item you
  haven't found yet is still made normally, so Completion counts it.
  Untick it to keep every item a plan crafts (Completion, selling later).
- **Your animals** (Ranching): pick what each land keeps, like Farming's crops, so different lands can keep different animals.
  Nova fills its free room with your pick, feeds and pets it, and a plan never sells it; "Don't stock it" leaves the room empty.
  Can't feed or afford your pick? The land stocks by what you stock for until you can. The enclosure list shows each land's pick.
- **Buy animals** (Ranching, on by default): off, Nova buys no animals for idle time and still feeds, repairs and pets what's there.
  A plan that needs an animal still buys it.
- **Run a saved plan** (Autopilot): add any Plan Library plan to the list. A plan saved with totals runs until you have them, and
  again once you've used some. One saved to get more each time takes one turn a pass: it runs once, then the next one gets its
  turn, so a list of them is worked through in turn instead of the first one holding Autopilot. "Edit in Plan Library" opens it.
- **See where a plan uses the Sacrificial Anvil.** A violet Anvil badge marks each Anvil step (and the group it's in), named by its
  recipe ("Rune Defender ×250") with the gold it pays. A line under the plan's numbers says how many recipes use it, with how many
  steps and how long, and a button to Account Rules; hover a step for what you get instead of the items.

### Improved
- **Potions fit the step.** When a step starts, a potion you wear that does nothing for that action (a Mining Potion P1-A on Rune
  Essence, a Smithing potion meant for smithing while smelting) is swapped for one in your bank that helps, or taken off so it isn't
  used up for nothing. A slot you left empty stays empty, potions a plan needs later are never put on, and your potions go back on
  when the run ends. The log says each swap.
- **Smithing guild tasks use the Sacrificial Anvil.** The game counts Anvil crafts for "Create Recipe ×N" tasks, so once the Anvil is
  unlocked plans do those tasks with it: gold and a little more XP instead of thousands of items nothing needs. Items a plan needs
  are still made normally.
- **Guild gear from fights** ("Find and equip"): locked dungeons whose unlock a plan can reach (kills, Slayer tasks) are now simulated,
  and fights that drop guild gear but aren't safe yet are tried with more Hitpoints and Defence, so a rank plan can train for them.
- **A guild rank out of reach says so up front**, with how many points can be planned and what's missing, instead of planning a long
  route and blocking at the end. The Masteries task list shows "not yet" (hover for why: often gear from a fight not safe yet) or
  "by hand" where it showed "—".

### Fixed
- **Ranged and Magic on Slayer tasks** (issue #18): a Ranged or Magic goal trained on a master's Slayer tasks judged your current
  task by its Slayer XP against the tasks' Ranged XP, so nearly every task looked slow: Nova rerolled it again and again while your
  Slayer Coins lasted, then fought the task it kept in melee. The task is now fought in the style the goal trains (your bow) and kept
  or rerolled by that style's XP. A task with no safe fight known in that style yet is left alone, not rerolled.
- **A potion you wear** (issue #16): its bonus counted for the whole plan though each use takes a potion, so a plan with one worn
  looked faster than it was (3,000 Stardust: 2h 35m with a Mining Potion worn, against 3h 26m without). Plans now weigh a worn potion
  as they do one in your bank: kept when it's worth its potions, including just the ones you have.
- **Held auras:** the Astrology events card said a new aura replaces the one you hold. The game rolls no other aura while you hold one;
  the card says so now.
- **Fights with an aura active:** an active Blue Moon, Blood Moon or Combat Aurora went into the combat simulations (for part of the
  fight only) and changed what they were keyed on, so turning one on or off re-ran every fight test. Fights are now simulated without auras.
- **Selling potions you wear** (issue #8): a gold run planned while another plan ran counted potions worn on a toolbelt (or gear in a
  loadout) as made by that plan, so it planned to sell them; the sale found none in the bank and the run looped. Worn and loadout
  copies are now yours from the start and never sold.
- **Idle crops cleared again and again** (issue #8): a plan step waiting for seeds a later step makes cleared Nova's idle crops every
  few seconds, without planting its own, and idle time replanted them (losing the seeds each time). Idle crops are now cleared only
  when the plan's crop can go in their place.
- **Ranching ran out of food:** "Only animals I can feed" added an animal when the bank held one feeding's worth, so the food could
  run out long before the animal's life ended. It now adds one only when the bank holds its food for its whole life (up to a week),
  after what the animals already there will eat.
- Bug reports now say your gold settings (sell spare gear, spend only earned).

## 0.0.10 · 2026-12-10 · Account Rules, Spend Only Earned Gold and Your Reports Fixed
### New
- **Copies to keep** (Automation › Gold, under "Sell spare gear I already have"): choose how many of each spare item Nova keeps
  when it sells spares. It starts at 1, as before.
- **Account Rules** (Home and the Plan page): a window for this character's rules. Untick skills that must never gain XP and combat
  styles never to fight with (a 1 Defence pure, Ranged only, a skiller), or pick a preset. It shows which stances are left and why a
  skill can't be trained any more; every plan, Autopilot and the helpers go around the rules, and a goal they rule out says which rule, with a button to open them. Presets: Melee Only, Ranged Only, Magic Only, 1 Defence Pure, Skiller.
- **Spend only gold Nova earns** (Automation › Gold): the gold you have when a plan starts stays put, so savings aren't spent on easy
  upgrades. Plans, Autopilot and goals to buy something make the gold they spend first, and so do Farming plots and Ranching land and
  enclosures. Upkeep that keeps Farming and Ranching going still spends, down to their own Gold to keep. Off by default.
- **Zoom the Crafting Tree:** − and + beside Compact zoom the tree out and in (50% to 150%); click the number for 100%.

### Improved
- **Used in shows what you make:** on an item's Compendium page, each recipe that uses it now reads "uses → makes" (Raw Glowfin:
  1 → 6 Glowfin Bait), with both rates an hour and a "Makes" line naming the product and anything else it takes. Before, the row
  showed only how many of this item one action uses, which looked like it made just one.
- **Requirements, ticked once you have them:** what an action, purchase or piece of gear needs now shows the same way everywhere
  (Skills, Compendium items, Shop, Ranching, hover cards): ✓ once you meet it, ✗ with your level while you don't. Before, most pages
  only said "Needs …" while it was locked, and a shop purchase's need (Achieve Veteran Crafter) never said whether you had it.
- **Your own gear tried sooner:** when Nova tries the gear in your bank on your fights, it now tests each weapon on every fight
  before moving to the next, so the game has fewer weapon swaps to process. On a 30-fight account it finishes in 24 s instead of
  29 s, with the same picks.

### Fixed
- **Sell above amounts win:** an item you let plans sell above an amount on the Bank page (say, sell Adamant Platelegs above 5) now
  keeps that amount with "Sell spare gear I already have" on too. Before, the switch could sell it down to 1.
- **Gear in your loadouts:** copies in your combat loadouts count toward the copies kept and are never sold. Before, a plan could count
  on selling a spare that was really in a loadout, and the sale didn't happen.
- **Times Found:** an item's page said "Never" for everything, and Found counted only what's in your bank. It reads the game's own
  count again (Coal: 1,993 all time).
- **No spoilers:** pets you have stayed hidden and quests not unlocked yet showed; both were never read from the game.
- **Quest fights that kill you first** (issue #13): a quest kill like Tree Trimming's Tainted Treant blocked with "no fight is safe"
  without Nova ever trying it with more Hitpoints and Defence or eating by hand, because you died before the first kill. It's tried
  now, and the Simulator lists the quests' story enemies too.
- **What Nova works toward, in the Log** (issue #11): "Advancing your account: working toward …" never reached the Log, though 0.0.9
  wrote it. It now shows under Plan. So do the Grain Mill's "making …", the offline summary when no plan ran, a plan's background
  steps and "Tried on … for its guild task", which were left out the same way.
- **Astrology majors that need levels first** (issue #14): a plan for a second or later major node (Hyden Major 2) now trains the
  levels its remaining minor nodes need (Prayer 20 for Hyden A2 and B2) and counts that in the time. Before, it only looked at the
  easiest minor nodes, which you usually have already, so the run paused at "not enough minor nodes" on every re-plan. Nova's node
  picks now choose the nodes the plan trains for.
- **Imported plans that fight in your own gear:** a shared plan code for a combat goal could read "can't be followed" on the very account
  that made it, when the plan fought in gear you already own (Fight Magic Cow in Stone Boots). Such fights are found now.
- **Stance in the Simulator** (issue #15): the Stance choice under Your Setup showed only with a magic weapon. It shows for every
  weapon now, so you can compare the same gear in each stance.
- **Stacks you wear on a toolbelt count** (issue #16): Starfall Sightings Logs, potions and bait worn on a skill's toolbelt now count
  as yours, so a plan gathers only what it's short of. Before, a plan asked for 505 more logs with 187,000 on the Mining toolbelt. Logs
  a plan gathers later go onto the worn stack when the step that uses them starts.
- **Why nothing took over** (issue #9): when a plan finished and Autopilot didn't take over, the Log said "Autopilot is off" even
  when Autopilot was on but held because you had stopped one of its runs (Resume on Automation → Autopilot), or Nova was paused. It
  names the real reason now.

## 0.0.9 · 2026-12-09 · Compact Mode, Safer Selling and Your Reports Fixed
### New
- **Compact mode** (Settings › General): Nova's bar at the bottom of the game shrinks to just Nova's mark, which opens Nova, and
  the small Nova icons on the game's start buttons are hidden. Everything else works the same.

### Improved
- **Rare-drop farming keeps going:** a level-up or new gear during a long fight no longer stops it to cook a full supply of food again:
  Nova keeps fighting with the food on hand and makes more when it runs low (issue #6).
- **Food you already have:** a fight now eats the food in your bank that heals at least as much as the one it would cook (Trout and
  Perch before more Mackerel) before making any more. Weaker food is left alone, and so is your stock in fights that earn gold (like
  every gold-making step, they don't spend what you already had).
- **Faster:** plans are made with about 5% less work (same plans), and the Combat page opens quicker the first time.
- **Farming: grow what you have fewest of:** a new "Grow for" choice, Fewest in bank, plants in each plot type the crop you hold
  least of among those you have seeds for, so low and high level herbs and food stay stocked (issue #10).
- **What Autopilot works toward:** while advancing your account, the log says which upgrade Nova chose and why, when the run
  starts and whenever it switches to another (issue #11).
- **Selling things you already have is now safe:** the Make Gold switch is now called "Sell spare gear I already have". It sells only
  spare copies of gear and tools you need one of (extra drops from fights and Thieving), and keeps one of each. Food, ammo, runes,
  potions, stardust, permits, and anything a recipe, an upgrade or a shop purchase you haven't bought yet uses are never sold this way.
  Before, turning it on let plans sell anything in your bank (issue #8). Plans May Sell Above on the Bank page still frees a single item.

### Fixed
- **Selling with placeholders:** with the game's Automatic Item Placeholder on, selling drops, plan sell steps, Auto-Sell and Auto
  open/bury did nothing, as every stack counted as a placeholder. A placeholder now keeps its slot and the items sell; locked stacks
  are still never touched. A sale that fails is now said in the log (issue #7).
- **Autopilot through a closed game:** a run Autopilot started now carries on through the time the game is closed, as your own plans
  do (issue #9).
- **Memory-leak warning on Full simulation:** the "fight-simulation copies weren't let go" warning could show while nothing was held,
  when copies were released faster than memory was cleaned up (issue #12).
- **Training a combat style you don't wear:** with a sword on and a bow in your bank, a Ranged goal below level 20 could say "No way to
  train Ranged": Nova only tried your bow on fights when the Combat page asked. A plan that names a combat skill now has your own gear
  in that style tried on every enemy, and re-plans with it.
- **No spoilers and worn gear:** gear you wear (arrows fired down from the bank, say) could be hidden as "not found yet".
- **Games in other languages:** Nova recognised the shop's bank space, global bonuses and Auto Eat tiers by their English wording, so in a
  game set to another language (Chinese, say) plans didn't see those upgrades and Nova held its automation, reporting that "the game's
  wording changed". It now reads them from the game's data, in any language (issue #4).
- **Upgrade steps said "Goal":** the steps that get an upgrade (gear for a fight, say) read "Goal: Attack level 10" or "1 Copper Boots ·
  Goal: 1 Copper Boots", as if you had asked for them. They now say what they're for ("Attack level 10 · for Copper Scimitar and Armour").

## 0.0.8 · 2026-12-08 · Skill Overviews, Compendium Hunting and Your Own Crops
### New
- **Skill overviews:** picking a skill opens its own page first: your level and the XP to the next, how long that takes at your best
  action, the best action, what's running and what unlocks next, its Mastery Guild and XP an hour by action. Pick an action in the
  middle column for its details; Overview, the list's first row, brings you back.
- **Action pages, slimmer:** an action keeps what is about it: Plan This and Crafting Tree in its header, its rates, and the Mastery Guild tasks it counts towards (progress, points, Plan for the runs left). Plan a Level, Advance, Find My Next Three, the guild and the XP chart are on the skill's Overview.
- **Your plots and enclosures:** Farming's overview shows each plot type with what grows in it and how long it has left; Ranching's
  shows your enclosures: a day's products and food at sell price, what the game's auto-rebuy spends, and each enclosure's animals.
- **Compendium › Hunting:** your journal as a wiki with your numbers: every animal by place with its journal level and your main product an hour, filters (not caught yet, journal 25, rare species to find, trapless ready), and each animal's page: trapped, biggest and heaviest, the 24 journal levels with each bonus, what a catch gives now and at journal 25, its rare species with your odds and whether you've found them, trapless, and Plan Journal 25.
- **Compendium › Collectables:** every collectable, found or missing, by where it comes from (rare species trophies, the Sacrificial Anvil, Thieving, a geode), the Hunting guild's unique collectables and rare species tasks, and for each one how to get it, your chance a try, the expected time at your speed, the quickest one you're missing (★) and a plan for even odds.
- **Compendium › Best Ways:** every way to make gold or get Prayer Points, planned from your levels, gear and bank now and ranked by the
  average over the amount you set, with Plan It. In both editions; the Gold, Prayer Points and Autopilot pages link to it.
- **Ranching: Auto-rebuy priced:** Automation › Ranching shows the same enclosures card as Ranching's overview: products, food and the game's auto-rebuy a day, each animal's price, life and next death, and a warning when the next rebuy can't be paid (the game only notes that in its log).
- **Hunting: At journal 25:** an animal's page shows its time a catch, XP and each product now and with its journal at 25, and how long on that animal it takes to get there, so you can compare animals by where they end up (Bushland against Steppes Rabbit fur).
- **Hunting: trapless:** animals the game lets you hunt without a trap show each requirement ticked or not, what trapless gives, and the rates with a trap against without. Plans count trapless from the Hunting level where it's met (other requirements as they are now) when it's about as fast, so no traps get made for those catches, and a run turns it on when it's met.
- **Autopilot (was Idle Time):** the helper that runs your account between plans has a new name and comes first on the
  Automation page. It can also **Gather Prayer Points**, a round at a time (1,000 by default), the fastest way.
- **Automation pages, redesigned:** every helper page has a one-line header with its on/off switch and offline pill, then two
  columns: what it's doing and its lists on the left, its options on the right. The helper cards on top are one thin line each
  (icon, name, switch); hover one for what it's doing.
- **Autopilot, reworked:** each list entry is a card that says what it's doing, or why it's skipped and when it tries again
  (Try now retries at once). An entry with no plan, or a blocked one, is skipped for 30 minutes and the next one runs, instead of
  holding up the whole list (Skip an entry that fails, on by default).
- **Offline pills:** ✓ works offline, ~ varies, ✕ doesn't, on every Autopilot entry, on Farming, Ranching, Bank, Auto-Sell and Gold,
  and on each gold method. Hover one for why.
- **If you close the game now:** Autopilot shows what offline catch-up would do, in order: your plan up to the first step that needs
  you, then what stands in until you're back.
- **Only what catch-up can finish:** with Offline Progress on, an Autopilot entry whose plan would stop offline (a fight that eats by
  hand) gives way to the next one whose plan wouldn't. On by default; when every entry would stop, the first runs.
- **While you were away:** Autopilot lists what Nova did through the last catch-up: plan steps, gold made and helper actions, a log with
  when each line came, and where your plan stopped, with what would take it further. Earlier catch-ups get a line each.
- **Gold per round** is set in Make gold's card with step buttons (−1M to +1M), and starts at 100,000 on a new list (was 10,000). Changing it no
  longer restarts the round that's going.
- **Farming: your own crops:** Automation › Farming › What to grow has a pick for each plot type (Allotments, Herbs, Trees…), and
  each type opens to a pick per plot, so one type can grow several crops. Nova plants your picks with your compost, waters and
  harvests them, also while you're away. Out of a pick's seeds, the plot grows its type's pick, then the best for what you grow
  for, until you have more, so no plot stands empty. Plots you haven't bought are greyed, with their price or Locked.
### Improved
- **Fight simulation does less in the background:** gear from your bank and upgrades you could get are tested only while
  a plan fights or the Combat page is open (fights in what you wear are always tested). Prefer to decide yourself? Combat's ⚙ (or
  Settings) → Gear Tests → **When I Ask**: they then run only when you click **Check Gear** on Combat › Upgrades, and a running plan
  doesn't switch your gear to something a test found by itself. After you change gear, the fights in what you now wear are checked first: gear tests wait their turn,
  and an upgrade round starts only once those fights are back.
- **Fight simulation, several times faster and smoother:** a round of gear tests that took about 6 minutes takes about 1¼, and the
  game no longer stutters while it runs. Nova now reuses its fight copies instead of making a new one for each test.
- **Faster planning:** plans take about a fifth less work to build and half the memory churn (the same plans, sooner), most on long goals like Herblore 99.
- **Farming 99 sells less it needs again:** a seed sold for a plot and grown again later is now kept.
- **Agility and Thieving pages:** the damage a failure does is one line now, and the input reads "Damage taken (food pays for it)"
  instead of Hitpoints.
- **Compendium header:** its sections are tabs now, larger, the open one underlined; Back and Forward are a small pair beside the title, and the catalog counts line is gone (it shows only while the catalog builds).
- **Hunting links:** Hunting's overview has Hunting Compendium ›, and each animal In the Compendium ›.
- **Compendium › Hunting trapless** says what trapless does (no traps used up, the trap's bonuses swapped for the animal's own), lists those bonuses and compares a catch with your trap against trapless.
- **Plan steps read as what they do:** a fight is tagged Fight and named as one ("Fight Giant Chicken ×120 → 230 Feathers"), the food for it is tagged Food, and step purposes use whole counts ("59 Basic Snare", not "59.12").
- **Pages open on something:** Skills opens the first skill when nothing is running, and Items and Shop open their first entry, instead of an empty half page.
- **Compendium › Search** has Hunting, Collectables and Best Ways cards, and the Shop card counts what the Shop page lists.
- **Compendium › Areas** leaves out the game's placeholder areas (no enemies yet) and lists each kind under one heading.
- **Compendium › Hunting** lists places from the lowest Hunting level up, and tiny chances read "1 in N" instead of 0%.
- **Plan Library:** included plans whose levels you're already past say so and go last.
- **Quests:** a hand-over you have enough for shows its count in green, and a goal's count isn't repeated in its text.
- **Automation:** Helpers On counts the four Always On helpers, and Pause All is red only when something is running.
- **Wording:** enemy fights say "Died after 12s" and "simulated 4h" instead of "0 min" and "0 h"; upgrades Nova can't get yet say so instead of "takes roughly ∞"; Best Ways and Home lines are shorter so they don't cut off; "Collectibles" is "Collectables" everywhere.
- **Bank:** the item panel explains itself before you pick an item, instead of a blank pane.
- **Skill charts** show the actions you can do first (the top 12 by XP), then the next ones to unlock.
- **Quests:** the first step of a quest you haven't started is marked First.
- **Snappier pages:** Combat opens in about half the time (the upgrade list it reads is worked out in the background now, also while a plan is made), and the Guide works out its articles in the background instead of holding a frame every 5 seconds.
- **Narrow windows:** Automation's helper pages put their options under the list when the window is too narrow for both columns (and switch back when it's widened), and an animal's page in Compendium › Hunting wraps its buttons and its rare species and trapless cards instead of running off the right edge.
- **Slayer masters** on the Skills page say their tasks are planned from your fights, instead of "Timing not modelled yet".
### Fixed
- **Equip to Loadout takes off what you emptied:** a slot you emptied in Fights & Loadouts' gear column (a ring, say) was
  simulated empty but put back on when you equipped; it now goes into the bank, as tested.
- **A bow with no arrows says so:** Fights & Loadouts warns when your weapon needs ammo and none is worn, instead of every fight
  showing 0.
- **Ranged plans use the arrows they make:** arrows a plan made stayed in the bank when you were already wearing that kind, and a quiver that ran dry mid-fight stayed empty. Fights now top up the worn arrows from the bank as they start and while they run (an empty quiver gets the fight's own arrows back), and plans count the arrows you wear, so they aren't made again.
- **Plans don't make gear you already have:** a weapon, bolts or armour you wear, or keep in another loadout, could be made again when a plan picked it as an upgrade. Plans now count all your gear, worn and in every loadout, as owned.
- **Upgrades that save nothing:** an upgrade that saves no time on a plan is fetched after the goal, not before it (Plan Library's Ceedyr A3 read Takes 4h 7m; it's 36s).
- **Plan step names:** a step names the item it's there for. A Giant Chicken fight for Feathers read "Make 311 Gold Pieces", its coin drops, and looked like combat training.
- **Rates after a gear change:** Hunting's Journal 25 and trapless figures (Skills page and Compendium) were kept from before a gear, potion or bonus change; they follow it now, and Compendium › Hunting redraws when your stats change.
- **Home › Recently and the activity log** show only what a player follows: the memory readout every few minutes and other developer lines (simulation passes, gear trials in progress) stay in the log file.
- **Train my lowest skill offline:** when your lowest skill needs inputs (Prayer, Slayer), nothing stood in for it through catch-up;
  the next lowest skill with an action that needs no inputs now does.
- **Selling stock a plan needs again:** a plan could sell what it had to make again later, for example Runite Ore sold while getting
  an upgrade and then mined again. A limit on such sales also got counted twice, so the plan gathered everything it sold all over
  again. Plans now keep that stock (Farming 99 on a test character: 177 → 174 days).
- **Compendium lists** (Items, Enemies, Areas): the entry you open, from the list or from a link, is now the one lit in the list and
  scrolled into view.
- The Plan page's buttons wrap on a narrow window instead of running past its edge.
- **Automation › Farming › Right now:** a plot type with nothing to plant no longer shows the teal dot of one that's growing.

## 0.0.7 · 2026-12-08 · Astrology Events, One-Style Enemies and Smarter Farming
### New
- **Enemies only one style can hurt:** the Archery Target and the Wind Drifter (Windy Plains) take damage from Ranged only, and The Sunken
  Tower's Amalgamations each from one style. Nova now reads this from the game: their page says "Only Ranged can hurt it" (the other
  styles' columns marked immune), Find Best Loadout tries only the styles that can, plans try a weapon of that style when yours can't
  hurt it, and "Fight with: Melee" no longer limits a Wind Drifter task to a
  few kills. When there's no safe setup, the plan says which style it needs.
- **Astrology events:** Skills → Astrology → a constellation now has an Events section. It shows every observation a study can turn up,
  including the rare discoveries that open a fishing spot, a combat area, prayers or the Astral spells: what each opens, its chance, about
  how many studies and how long at your speed, and how many times you've seen it. It also covers the sightings (logs at your level), the
  rare moons (their bonuses and charges, and the one you're holding) and quest events. Plan makes a spot a discovery opens a goal. No
  spoilers hides discoveries you haven't made.
- **Plans use observations:** a goal behind an observation (Moonlit Stream, Crescent Lake, Radiance) plans the studies to see it.
- **Slayer tasks and coins:** goals that need Slayer tasks on an enemy plan them, and a new setting chooses whether plans may spend Slayer
  Coins rerolling tasks or keep your coins.
- **Protection against enemy effects:** Best Loadout and Your Next Steps now try gear, prayers and potions that protect against what an
  enemy or its area does (a burn, a stun, poison), the shop's area-effect removals, and gear whose own bonuses help in combat (more loot).
### Improved
- **Thieving at a busy location:** with Astrology's Ko Major 2, a successful pickpocket can also pickpocket the other people
  there (a Farmer's neighbour, the Herbalist, drops herb seeds). Nova now counts that loot in rates and plans, lists it under its own
  heading in Skills → Chances, and says what the node would add when you don't have it. Plans can now weigh Ko Major 2 as an upgrade.
- **Farming crops:** long Farming plans now also try growing, on each plot kind, the crop worth its seeds rather than the fastest
  one, and skipping crops whose seeds need another skill trained first (Nightreed). The plan keeps whichever is fastest: Farming 99 on a
  test character went from 203 to 191 days.
- **Early combat gear:** a low-level combat plan now gets its first weapon when it pays (Attack 30 starts with a Copper Dagger, 2h 40m
  instead of 2h 53m), and the next tier's weapon is tried on its own when that tier's armour needs levels you don't have yet.
- **Slayer task extensions:** plans extend a Slayer task when its enemy gives more Slayer XP than the master's usual tasks and
  the goal needs more kills than are left (half a reroll's coins for another full task length), as a player does.
- **Courses and actions above the Hitpoints cap:** an action whose failures hit harder than 99 Hitpoints survives (Climb 7 needs
  Hitpoints 125) is no longer simply blocked. Nova now plans the Auto Eat tiers that bring it under the cap (Auto Eat 3: Hitpoints 89),
  with everything those tiers need first. The plan's Upgrades list says it "gets the plan past a block".
- **Items only a monster drops:** when a step waits on an item from a monster you can't fight safely yet (an Agility course's map, say),
  Nova now tries gear on that monster straight away, and the plan names it.
- **Flowers as goals:** a plan for a flower (Marigold) now says why it can't be planned (a flower gives Farming a bonus while grown, not items) and points to Grow
  flowers.
- **Crafting Tree: Compact:** a toggle beside Count My Bank shows the tree as icons, each with how many it needs in a round pill on its
  corner (what's left to get when your bank counts, a check when it covers it), so a big tree fits at a glance. Point at an icon for its
  details, click to fold it, right-click to open it or pick another way to get it.
- **Dungeon runs and kills in Statistics:** Home → Statistics → Combat now lists how many times you've completed each dungeon and how many
  of each enemy you've killed, most first. The game counts both but its own Statistics window doesn't show them.
- **Kill goals get gear tried for them:** a goal like "50 Wind Drifters" now has upgrades tried on that enemy straight away, instead of
  only after a first plan blocked on it.
- **Crafting Tree side column:** a Highest Levels table above In Order lists, per skill, the highest level the tree needs and yours
  (ticked when you have it). In Order is now a table: step, where, item and how many.
- **Skills page, one list of drops:** drops that come by chance (a pickpocket's loot, a tree's nests) are listed once, in Chances with
  how many an hour; Output per hour keeps what every action gives. Click a drop there to open it in the Compendium.
### Fixed
- **Never on one piece of a gear set:** setting Elite Fishing Body to Never left out the whole set, so Hat, Pants and Boots weren't
  bought either. The set bonus needs 3 of its 4 pieces: Nova now makes it from the pieces you haven't set Never. In Plan → Upgrades a
  set now lists all its pieces in a card under it (in the set, or a spare), each with its own Auto / Always / Never; Never on the set
  itself turns off only the set bonus.
- **"Where it comes from" speed bars:** a source you can't use yet (a stall behind a higher Thieving level) no longer shows the full
  "quickest" bar. The quickest source open to you sets the scale, and a locked one's bar is grey, with a tooltip saying whether it would
  be quicker once you meet its requirements.
- **Advance My Account overrated combat gear:** a late-game account could be offered Stone Boots "saving ~687 days". Nova looks only a
  few dozen levels ahead for skills that fights train, since better areas and gear will change those rates. Fights that also sell their
  loot weren't recognised as fights, though, so every combat skill was priced all the way to its level cap at today's rates, and any
  cheap piece of combat gear looked worth months. They're recognised now, so combat skills look ahead only those few dozen levels. Fights that sell their loot also get their
  spare food and ammo and their stretch breaks, as other fights do.
- **Hidden unlock requirements:** some actions are locked by the place they're in, not by the action itself. The Wizard's Mage Tower
  needs Thieving 28 and the Fire Wizard Hat and Robe on your Thieving toolbelt. Skill pages and the Crafting Tree now show these
  requirements too (the Wizard said only "Thieving 53" before), and the tree lists what else a step needs when you point at it.
- **Ranching:** an enclosure that still needs its first animals listed their cost as a raw id under "Output per hour". It's now a line
  of its own: "Once, to stock it: …".
- **No Spoilers in requirements:** a requirement that names an item you haven't found (a toolbelt item, say) now says "an item you
  haven't found" instead.
- **Places you've already unlocked:** an Astrology observation you've made (Midnight Cove's) no longer reads as a lock, so Midnight Cove,
  Striped Mullet and Mullet Stew are planned.
- **Combat plans made while Nova was still testing gear:** a plan that started before the gear tests for its goal finished, but
  ended after, wasn't re-made with their results (a first Magic 99 plan could read 82 days instead of about 53). It's now re-made
  as soon as they finish, like a plan made while they're still running.
- **Guild "Find X" tasks after a re-plan:** tasks like "Find Lemon Chest ×5 by Fishing" are counted by the game in a way Nova
  didn't read, so every re-plan asked for all 5 again, however many you had found. Plans now count the ones already found, and the
  Masteries page shows them ("4 of 5").
- **Ranged gear in plans:** Nova tried each bow's fights as if you also had Strength at the bow's level, though Strength does nothing
  for Ranged. Plans then had to train Strength before using better bows, and Ranged plans stopped at the Maple Bow. Bows are now
  tried at the levels Ranged fights actually use (Ranged, Defence, Hitpoints).
- **Grain Mill:** plans that buy the Grain Mill now also buy what it needs first, and weigh it against the other ways to cut what a
  skill uses (a Cookstation cuts the fish each Cooking XP needs). A Cooking 99 plan is about a day and a half shorter.
- **Rare drops in plans:** a step that waits on a rare drop said "Luck: 0.0% per action". Chances under 1% now read as the game shows
  them: "Luck: 1 in 1,250 (0.08%) per action".
- **Runes and arrows stay in your bank:** plans no longer sell runes or ammo, made or dropped (Magic 99 sold 443 Fire Runes for 885
  gold, then made them again), and no longer use a bank full of runes to train another skill (Runecrafting turning your runes into
  staves). Fights still use them. To let plans sell some anyway, set Sell above for that item on the Bank page.
- **Account Progress makes runes and ammo:** when training that makes runes or arrows is within 10% of the fastest way, Account Progress
  plans use it, and the step says what it gave up. Fastest plans are unchanged.
- **Food cooked for later:** a plan that stopped mid-way for an upgrade could sell the food it had cooked for a later step, then cook
  it again (Ranged 60 sold its Perch). It now keeps what the rest of the plan will use.
- **Upgrades got first say what they save:** an upgrade a plan gets early because it speeds up the upgrades after it said "saves 0s"
  (Cooking 99's Cooking Potion). It now shows how much faster the whole plan is with it (here 15h 43m).
- **Prayer plans:** burying bones is one click in the bank, and plans now count it that way (a Prayer 99 plan spent 8 days "burying").

## 0.0.6.1 · 2026-12-07 · Toolbelt fix
### Fixed
- **Toolbelt items could go missing:** when Nova swapped a toolbelt item (or a piece of skilling gear) for another, the item taken
  off could rarely fail to return to your bank. Nova now puts items on and takes them off through your bank, the same way the game does.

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
