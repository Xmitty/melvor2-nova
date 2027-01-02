# Nova patch notes

The newest version first. Nova shows these on its Home page (Patch Notes). Each version is a `## version · date · title` heading,
with `### ` groups (New, Improved, Fixed, Known issues) and `- ` lines under it; a line can start with `**Name** (tag):`.

## 0.6.2 · 2027-01-01 · Heists and Shorter Plans
### New
- **Notifications have a page of their own.** A bell in the top bar shows how many came since you last looked. Recent keeps the last 100, and says why one was held back. Settings keeps a button to it.
- **More to be told about.** Potions running low in a skill, and Mastery Guild tasks a quarter or halfway done. You pick how many free bank slots count as nearly full.
- **Notifications can stay until you click them**, both Nova's popup and the Windows one. Nova's popup can be made smaller or bigger, from 75% to 250%.
- **Heists have a page of their own.** It shows the stages a heist takes, which ones your bonuses took off and which a bonus can still take off. Each bonus says what it needs, how far you are, and the time and XP/H with it, with a Plan button. Plans get a bonus first when it pays. Loot is split into what each success rolls and what finishing it does.
- **Thieving is sorted by type.** Pick it on the Skills page and NPCs, Stalls, Locked Chests and Heists sit under it. Thieving itself still lists everything.
- **Everything that gives Prayer Points in one table.** The Prayers page in Game Rules lists every bone, ash and blessed log with its points, how many you have and what they're worth. Best Prayer Points links to it, and searching "prayer", "bury" or "burn" finds the items with their points.
- **A Food page in Game Rules.** Every food with what it heals, its buff, the slot that buff counts in and how many you have. Best Food links to it.
### Improved
- **Shorter plans.** Nova now looks twice: for the fastest plan, and then for one that also picks up lasting upgrades. Fastest takes the shorter of the two. Account Progress takes the one worth most, and measures its extra time from the real fastest plan. On one new account, Farming 50 takes 10 days 6 hours instead of 13 days 20, and Defence 20 takes 1 hour 52 minutes instead of 4 hours 3. Planning takes longer for it, about two to three times as much work on most goals. Quick planning effort still looks once.
- **Small upgrades get their turn.** With hundreds of upgrades to weigh, a cheap one that pays for itself in minutes could be left out by bigger ones. A few cheap ones are now always tried.
- **Tables are easier to read.** In Game Rules, a cell with several items lines them up in even columns, and bonuses, costs and needs get a line each. Each piece of a set opens its own page.
- **Game Rules is easier to look through.** The combat pages are sorted under five topics that fold open, as the skills are.
- **Value tasks use the Sacrificial Anvil.** Guild tasks that ask for items of a certain value are now planned on the Anvil when it's quicker, and it never was before. On one saved account, Veteran Smith takes 8 days 7 hours instead of 9 days 4.
- **The Masteries search looks everywhere.** It finds tasks by their words or by the items they use, in every guild at once. The guild list shows how many each has, and the rest dim.
- **Some combat goals plan much quicker.** Nova no longer works out gear that takes far longer to get than the whole plan. On one new account, Ranged 20 is planned in 28 seconds instead of 78, with the same plan.
- **Time Savers lists every upgrade.** Ones that don't make your best action any faster were left out without a word. They are behind Show All now, and a search finds them, with the reason and no time claimed.
### Fixed
- **Account Progress keeps to its limit.** The last step of planning could add a purchase the search had turned down, and make a plan days longer than you allow.
- **Plans make the food a fight eats.** A fight planned with a bonus food, such as a sushi, now gets that food cooked for all of it, and its cooking time counts. Before, the plan cooked whatever heals cheapest, so some combat plans looked shorter than they were. A bonus that takes longer to cook than it saves is left out.
- **No spare of every food you eat.** With a bonus that sometimes keeps food, each plan made one or two more of everything it ate from your bank, with the fishing, baking and buying that takes, and again at each new plan (#65).
- **Changing food no longer simulates your fights again.** When a plan goes from one food to the next, your results stay, unless the new food heals less.
- **Slayer tasks no longer simulate your fights again.** From Journeyman Slayer on, starting or leaving your task's monster counted as a change of gear, because of the guild's bonus against tasks. Star bonuses for one stance did the same when a plan changed stance.
- **A plan uses up its supplies before making more.** With throwing hammers, arrows, runes or potions, a new plan could stop the fight every ten minutes to make the few it was short of. It now fights on with what you have, and makes more when that runs low (#65).
- **Smithing on a new character is planned right.** From level 1, plans went for the Sacrificial Anvil first: hours of Farming, Hunting and Astrology, and a step that couldn't run. They now count that time and wait for the right level.
- **New characters reach Astrology sooner.** Some constellations ask for one of two levels, such as Woodcutting 8 or Farming 6. Plans took the one with less XP, which meant hours of potatoes; now they take the quickest. On one new account, Astrology 20 takes 1 hour 5 minutes instead of 2 hours 19.
- **A new character's first safe fight comes sooner.** When no fight for the goal was safe yet, a plan could go straight for the strongest weapon, weeks away. It now compares the quicker ways, such as better food.
- **Bank slots no longer cost a new character days.** A plan short of bank room could go for the 50 slots that ask for 10 runs of Hobgolbin Camp. It now counts those runs, and buys cheaper slots once the bank is about to fill. On one new account, 10 Herblore Potions (2B) take 6 days 7 hours instead of 7 days 12.
- **Feathers no longer send a new character after a guild rank.** With Quick planning effort, a plan that needed a few feathers for arrows could spend days on the Skilled Hunter rank for a bird trap. It now hunts chickens.
- **No pasture for a handful of rope.** When choosing how to get an item, Nova now counts what its ingredients need first: land and sheep behind wool, or a guild rank behind a net from the shop. Plans for a new character are often shorter for it. On one new account, 10 Snake Fangs take 6 hours 24 minutes instead of 10 hours 47, and 10 Basic Wizard Robes 6 hours 49 minutes instead of 9 hours 14.
- **Slayer guild tasks use the style they ask for.** "Deal damage while using Magic" was read as enemies that use Magic, so a plan could fight in melee and the task never moved. Plans now fight in that style, also on the Slayer task you already have.
- **The plan sidebar stays in the window.** A step that needs several pieces of gear, such as the warm clothes in Cold Plunge, could push its buttons off the screen.
- **Your last copy stays.** When a plan added bank slots at the end, it could sell the last copy of a piece of gear to pay for them. It now keeps one, as every other sale does.
- **Spare Prayer Points are used more steadily.** With Prayer on With Spare Points, a fight could go without because one simulation came out a little slower by chance. When your points are kept for later fights in the plan, the step now says so (#66).
- **The notification chime can be heard.** It played through the game's sound, which the game mutes while you're in another window, so most players never heard it. On Windows it now plays by itself, even with the game muted.
- **Watches count what you have equipped.** Putting arrows on could set off "running low".

## 0.6.1 · 2026-12-31 · The Loadout Library
### New
- **Loadout Library.** A new Combat tab for loadouts you name and keep. Start from what you wear, another loadout or your setup in Simulation, click a slot to change it, and see its numbers against what it was. Hold two side by side on any enemy, tick more for one table, and equip one to any of your loadouts in the game: Nova says first what you don't have.
- **Keep your saves where you want.** Save Manager, Save Folder: pick a folder on another drive, or keep each save in both places. Copy, move or leave the saves you have. If the folder isn't there, Nova's own folder stands in, and what it kept is copied over once yours is back.
### Improved
- **Plans leave Astral Offerings on when they don't need the items.** Beastcrafting for XP or for tasks now gives you gifts along the way. The first of an item you've never found is still made normally, and it's off where the plan needs what you craft.
- **Ctrl-click a Plan button to add its goal and stay where you are.** Pick several things in a row, then open the Plan page once. Each one is noted at the bottom of the window.
- **Farming has "Best I have" for compost.** For each plot type, Nova uses the compost you own that its crop does best with, and moves up as you get better ones.
- **The guide explains the whole damage formula.** Damage, Armour and Ward follows one hit from your level to the enemy's health bar, says what Power and Protection do, and lists how much of your hits each enemy resists.
- **Mastery Guild ranks of combat skills are planned faster.** Planning Veteran Prayer took about a fifth less time in our test, for the same plan.
- **The game no longer stutters as much when a plan starts.** With thousands of simulated fights, two of the longest pauses took about half a second and a quarter. One is gone, the other is down to a tenth.
- **Upgrades in a plan: the line with the colours stands above the table,** not between its headings and its rows.
### Fixed
- **Plans no longer craft too much for "complete steps" guild tasks.** The game counts steps you skip as well; Nova left them out and gathered materials for extra crafts.
- **Find Best tries special shields even when your best weapon takes both hands.** One that ignores a dragon's Burn was put with a two-handed weapon, which can't be fought, and so never counted. Now it goes with your best one-handed weapon.
- **A fight where you hit nothing is no longer called Not Safe.** Simulation says No Kills and why: how few of your attacks land, and which pieces cost you accuracy (plate under a magic staff). What Makes It Safe lists each prayer once.
- **The Ranching helper asks for feed and repair materials when your bank runs short.** Before, it only asked for the cost of land and enclosures. It keeps to your limit for how long earning may take, and an enclosure's line says when its feed runs low and why Nova isn't getting it.
- **Earn the Cost Within is counted by the clock.** Farming and Ranching took crops for half their growing time and forgot purchases a recipe still needs, so a 30-minute errand could turn into hours. They also count what your bank already has.
- **Prayers, spells and imbuements the game has no picture for no longer show a blank slot.**
- **Disease Protection from plots and Sunflower says when it counts.** The guide reads When Watered and When Grown; it looked like something they always give.
- **Sharp text at every size.** Dropdowns were blurry at any scale but 100%, and all of Nova's text was soft on small screens in a window or with the game's UI Scale changed.
- **Plans no longer buy an upgrade for a recipe they hardly use.** A plan for 120 Grain could make 2,000 Mithril Bars for a Quality Hopper first.
- **Plans no longer make traps that take longer than they save.** On a new test character with Hunting 70, 1,500 Swamp Snakeskins went from 37 hours to 33.
- **Time Savers no longer says "Now, you have it all" for an upgrade you don't have the level for.** It names the level, and that nothing else is missing.

## 0.6.0 · 2026-12-31 · A New Look
### New
- **A new look for every page.** One line parts one thing from the next instead of boxes in boxes, each page leads with what matters most, and everything that opens another page has a small arrow. Home lists every page of Nova with where you are on it.
- **Efficient: a loadout that counts its supplies.** A new choice beside XP, Gold and Kills on Combat, Simulation. It ranks loadouts by what is left of an hour after the time to make the food, Prayer Points, ammo, runes and potions again, each by your cheapest way. Every card says how much work an hour of it takes.
- **Choose what counts.** Have a million Prayer Points or runes? Untick them under Count the Work For, and Efficient takes them as free and looks for the best mix of the rest. Your choice is kept per character.
- **Current Loadout: what a plan wears, and why.** A button on Home and on the running plan, and a part of the sidebar. It shows a fight's gear, food, prayers and potions, or a skill's gear, beside the reason: the XP, the time to make the supplies, and what Nova passed on with what it would cost.
- **Don't Use This Method.** The × on a plan step makes the plan again without that way to play. What the plan does without stands under its numbers, one click each to put back. It holds for that plan only, also while it runs.
- **Search finds Nova too.** Ctrl+S finds any page, tab or setting beside the game's items and enemies, and a goal: type 70 fishing, or 500 yew logs, and press Enter.
- **All plan settings in one window.** The Plan page keeps the three that matter most. All Settings has the rest, with a search, a Reset on each, and your Never Get list.
### Improved
- **Plans use the Prayer Points you have, even when they don't last the whole goal.** With enough for most of the kills, a plan used to price every point as if you had none, and fought without prayers. On our test save, 8,000 Dire Wolves take 30½ hours instead of 32.
- **Plans count what a loadout uses up when they pick one.** Where the hardest-hitting loadout eats and shoots through hours of work, a plan now also looks for one that needs less. On our test save, Magic 99 went from 202 hours to 115. Plans that were already lean stay as they are.
- **Efficient says why.** The mark beside a loadout's number compares it with the quickest one, supply by supply, by the supplies you count.
- **Plans say why a fight doesn't use your Find Best loadout.** The step has a line for it: click it to see both side by side, with the fighting and the time to make the supplies your bank does not have. On our test save, Attack 72 to 75 takes 8 hours in the plan's loadout, and 12½ in the Find Best one once its supplies are made.
- **Pick how Nova gets Prayer Points.** The Prayer Points page and Best Prayer Points show the Current Prayer Method: Nova's choice, or the way you pick. Autopilot and plans for Prayer Points use it.
- **Autopilot is one list, in the order Nova works.** Your plan first, then your tasks, each with what it does now and what it does if you close the game. Click a task for its settings.
- **Automation, Bank is now called Containers, and shows what you locked.** Containers and bones you locked in your bank are left alone, as before, and are now listed with an Unlock button, so a forgotten lock doesn't look like a broken helper.
- **A plan says when one guild rank takes most of the time,** and which tasks it does for it, so you can decide if that rank can wait.
- **A mastery task's step counts the task.** Burning Willow Logs for a guild task reads 600 / 1,000 of the task, the game's own count, instead of the ash it makes. Gold you sell meanwhile no longer counts for a Thieving task.
- **Report A Bug shows you the report.** A window with the text to send, already copied, and the steps for sending it on GitHub, Discord or Nexus.
- **Best Gold ranks by the gold you get.** Seeds and unused things that stay in your bank no longer raise a method's place. With them, its worth stands in brackets, and in grey on the bar.
- **Skills, Loadout shows what your own gear would add,** on its tab and on the Suggest button, before you open either.
- **A running plan says when the next level comes.** Home, Automation and the sidebar show it while a step trains several levels. More Details is now short rows: why, pace, up next and just done.
### Fixed
- **Order: Mine puts your first goal first.** Upgrades came before all your goals, also those that only helped a later one, so 10,000 Coal at the top of the list waited 7 hours for two Cooking upgrades. An upgrade now waits for the first goal it speeds up.
- **Compost Bins no longer wait for coal you don't have.** Nova looked only at the first ingredient. With Carrots but too little Coal it kept picking Coalmpost, and the bins stayed empty. It now grows the next best compost you have everything for.
- **Slayer guild ranks no longer send a plan to level 99.** The guild's tasks to deal damage on a Slayer task were planned only while your current task happened to fit, so a plan could jump by weeks from one re-plan to the next. They now count from the tasks each master gives. On our test save, Skilled Slayer went from 53 days to 4.
- **Slayer plans no longer promise too much.** One loadout that did well on one enemy was taken to be as quick on every enemy a master gives. A hammer found for Stone Elementals sped up all of Galan's tasks, though it is slower on wolves. On our test save, Slayer 52 to 55 now says 5 hours, where it said 2½.
- **Earning Slayer Coins starts with the task you have.** A plan could go straight to a master's next tasks, and then wait for a new one while you still had one.
- **Skills, Loadout no longer puts one item in two slots.** Suggest could pick the same utility for both of a skill's slots and count its bonus twice, but the game lets you wear only one of each.
- **Combat, Simulation finds every enemy.** The search only knew the areas you had open. Enemies of locked areas are listed too, marked Locked, unless No Spoilers is on.
- **Skills, Loadout shows every effect in full.** Long names and effects were cut off at the edge of the row.
- **Best Gold no longer counts what training brings in.** Dragon Spear showed 592,533 GP/H on our test save, most of it Craftman's Monocles and bird nests picked up while training for it. It now shows 75,672.
- **Gold plans buy cheap materials.** While making gold, a plan gathered everything the shop sells, even sand at 5 GP a bucket. It now buys what your gold covers: Dragon Spear's training fell from 29 to 22 days.
- **Hunting with bait picks the best trap too.** A step with bait always used the trap selected in the game, usually the basic one, so a plan could catch Thornback Lizards on Basic Nets for hours. It now weighs every trap, as steps without bait already did, and your own trap is selected again afterwards.
- **A guild rank you passed counts as reached.** Nova knew only your current rank. A Veteran Angler saw a week of training for Skilled Angler in Best Gold before picking a priority fish, and the same went for anything else that asks for a lower rank than yours.
- **What you did to open an area counts before you have the level.** Kraken's Domain, Crescent Lake and Moonscarred Crater ask for Slayer tasks or a sighting beside a level. With those done and the level missing, a plan did them again.
- **Auto Eat you bought counts with no food picked.** With no food selected in Thieving or Agility, Nova took auto-eat to start at 25%, also with Auto Eat II or III. A plan could train Hitpoints first for a target that was safe already.

## 0.5.0 · 2026-12-30 · Account & Game Guides
### New
- **Account & Game Guides: written guides for your account and every skill.** What to do on a new account, what is worth rushing and what can wait, goals for each stage, the order to open Astrology in, and a guide for each skill. They read your game: steps tick themselves, words show their card and open their page, and Plan starts a step. Pin any part and it becomes a note over the game.
- **Guides know when the game changed.** Names, levels and amounts come from your game. If an update changes something a guide's advice rests on, that part says so and shows what changed.
- **Write your own guides, in the game.** Start from nothing, from one of Nova's, or from one a friend sent you, with a preview beside the text as you type. Lists help you: `/` for a kind of line, `[` for a link to an item, enemy, quest or skill, `{` for a number read from the game. Goals tick themselves, and it's saved as you go.
- **Share a guide anywhere.** Export copies it for another player's Nova, or as plain Markdown for Discord, Reddit or a website. Share Check lists what it still needs, and Send to GitHub copies it and opens a form, so other players can find it there.
- **A guide format other mods and websites can use.** It's described on GitHub with an example and a small free reader, so guides can move between tools.
- **Combat potions only where they're worth it.** Nova now tests every fight without a potion first, and plans one only where the fight isn't safe without it or it clearly helps, after the time it takes to make. Two new choices on the Plan page, under How Nova Plans: Combat Potions (Never, When Worth It, Always) and Potion Supply (From Bank Only, Brew More). They cover everything a fight uses up from your toolbelt. Potions you already have are used up first where they help. Your own potion comes off for fights that don't need it, and goes back on when the plan ends.
- **Never Get: a list of upgrades Nova must leave alone.** Plan page, How Nova Plans, Advanced Options: search any upgrade and add it, and no plan gets it, Let Nova Choose and Autopilot included. What you set as a goal yourself is still planned.
- **Best Gold, Best Food, Best Prayer Points and Time Savers moved** to Account & Game Guides, next to the old Guide, now called Game Rules. The Compendium's Best Ways tab shows you the way.
- **No Spoilers covers the guides.** With it on, the guides are blurred until you click Show Guides.
- **Night Sprints: their reward boxes are counted and planned.** The boxes come for finishing in time, so Nova works out how many of your runs make each limit. Gilded Marks, and the Gilded Agility outfits made with them, can now be a goal.
- **"Running low" news for a fight's ammo, runes and potions.** Notifications say how long they last at the rate you use them, what happens without them, and when they run out. Same switch as other supplies.
- **Rare drops come with their odds.** News of a first-ever item or a drop you watch says the chance it had, like 1 in 250 a kill.
### Improved
- **Next Best Move names what really saves the most.** It now adds up the training time an upgrade takes off all your remaining levels, starting from the gear you have. On our test save it used to suggest a rank worth 59 days of work; now it leads with one that takes seconds and saves over two days. Upgrades you can get in under a minute say so, and every card shows what it saves and what it takes. The star nodes you could unlock now are one row that says what they save together.
- **Fight steps say why they use a potion, or why not:** "6% faster here, worth the time to make", or "2% faster here, not worth the time to make". A long fight planned without prayers says why too.
- **Bank tabs can be deleted with items in them,** with a right-click: the items go to a tab called General, and your layout is saved first. No middle mouse button needed.
- **A Combat Level page says how combat level works:** the formula for each combat style, and yours in each (Game Rules, Combat).
- **The Prayers page says how Prayer XP works:** the formula, and what a hit gives at each damage and prayer cost (Game Rules, Combat).
- **Training plans count the XP you get from making the materials.** Where one skill makes its own materials, like Smithing's bars or Cooking's bases, Nova picks the method that is fastest with both. Cooking 35 to 45 on our test save went from 3h 57m to 3h 36m.
- **Plans can open areas behind an Agility technique,** like Sea of Sand or Storm Valley: the technique is trained first. Their fights and dungeons are simulated ahead, as for other locked areas.
- **Plans with six goals or more find a better order.** They were done as listed. Three more levels in every skill on our test save take 118 hours instead of 127, and five more in six combat skills 49 instead of 51.
- **Plans say how far your bank reaches:** "Your bank lasts until level 69; from there the plan gets more Coal", on the first step of a skill's training. It counts what is made from your materials too.
- **Fewer repeated steps.** Training one thing over several levels is one step, with its materials made once before it.
- **Plans pick the best trap for Hunting.** They always used the one selected in the game, usually the basic one. Better traps catch faster and last longer, so plans now use them where that beats the time to make them, starting with those in your bank.
- **Plans on a far-along account come sooner,** and Cancel and Use This Plan Now answer at once. Both used to wait for the round of upgrades being tried.
- **A new character starts fresh, even with a name you used before.** Settings, automations and account rules of the old one stay with the old one.
- **Better weapons get a fair test.** A new weapon of the style you fight in is now tried with your prayers and potions, so plans no longer pass over it.
- **No Spoilers covers more.** Next Best Move, Time Savers, the upgrades a plan weighed and what a helper needs no longer name items you haven't found.
- **Combat: whose XP it is.** The XP column shows the skill's picture beside each number, and all of a fight's XP when you hover.
- **If Nova has to stop, it says so.** Its window used to vanish without a word when something went badly wrong, most likely after a game update.
- **Fewer repeated fight simulations.** Nova no longer tests the same upgrade twice on one fight. A level that only lets you wear something you own looks for your best gear, without checking every fight again. After a restart all your saved fights are kept.
- **Better Ranged and Magic gear from a big bank.** Find Best and plans used up their tries on weapons before they got to the armour of every style.
- **Autopilot moves on when something fails.** An entry it can't plan or finish steps aside for a while, its row says why, and the rest of the list goes on. It used to plan the same one again every minute.
- **"Train my lowest skill" while you're away** goes on to the next lowest skill, instead of training one all night.
- **Automatic saves leave room for yours.** Autopilot's no longer push out the ones from before your own plans, and a save that can't be read back never takes a good one's place.
- **Mac: simulations no longer wait for memory that isn't short.** macOS reports little free memory on purpose, and Nova paused for it.
- **Traditional Chinese covers nearly all of Nova.** The half that still showed English was made from the Simplified lines, in the words players used before. Corrections are welcome.
### Fixed
- **Below Prayer 50, plans no longer stop on "couldn't turn on" a prayer.** Fights saved by an older version could still pray two prayers with one slot open, and gear upgrades were tried on them, so a plan could pick a fight the game refused to start.
- **Training plans weigh everything a method needs first.** Some went for a faster method with weeks of unlocks before it. A new character gains most: Crafting 5 takes 19 minutes instead of 6 hours, and Hunting 30 under 3 hours instead of 8½.
- **An upgrade no longer counts where you can't wear it.** The Forbidden Library needs a Fire Wizard Hat on your Thieving toolbelt, but plans still counted a Balaclava's Stealth there, in the same slot. The same for every action that needs an item of its own. After such a step, what you wore before goes back on.
- **Slayer plans no longer reroll task after task.** A plan could become a single reroll, repeated until your Slayer Coins ran out, on enemies you kill with ease. Nova now rerolls only for a task it could do, and the step says so when it is your "Fight With" setting that rules one out.
- **A potion you wear in combat no longer rules out every fight.** If Nova had no way to get more of it, it called every enemy unsafe: no Slayer task, no combat training.
- **Advance My Account says why it picked an upgrade.** A plan for 200 throw hammers looked like it had no reason. The plan sidebar and the Plan page now say which skill it speeds up, and by how much.
- **A fight where one hit can kill you is never called safe.** A few fights looked fine for hours because the big hit hadn't landed at a bad moment yet.
- **More of a plan goes on while you're away:** quest steps, extending a Slayer task, and a master's first task. When a step runs short of something only a fight drops, the plan's own safe fight gets more, and a fight low on food gets more made. Long Herblore and Ranching plans could stand still for the rest of the night.
- **Long Slayer plans no longer stop while you're away when Prayer Points run out.** Nova gets more, also from a fight the plan had for later, if that one is known to be safe for you now.
- **Combat training on Slayer tasks goes on all night.** A task with no safe fight, and no coins to reroll it, stopped the plan until you were back. It now trains on its other safe fights.
- **Bad luck no longer ends a night.** A step short of the same thing for the fourth time stopped the plan, even when it was nearly done. It now goes on for as long as it gets closer.
- **A missing potion no longer stops a night.** When the herbs for a skill's potion run out, the plan goes on without it, only slower.
- **Woodcutting plans no longer count Overgrowth.** Its bonus on a bush runs out as you cut, but a plan made at that moment counted on it to the end.
- **A fight near its end no longer pauses over your last food.** With 1 or 2 left, Nova stopped and planned the same fight again until the run paused, even when that was plenty for the last kills.
- **A plan picked up after a restart goes on where it was.** It keeps the kills it had counted, doesn't grow a crop twice, and what it made stays its own to sell.
- **Paused means paused.** An Autopilot run you paused started again a minute later. Pause All could end by itself when a fight simulation finished, and changing a rule restarted a plan that had stopped because you died.
- **Plans with crops wait less.** A step waited for a whole harvest even when your bank and the steps before it covered what it needs, and crops and animals now start as early as the plan shows.
- **A fight that turns out unsafe is left at once,** and the plan looks for another way.
- **Nova no longer takes your armour off for a fight in another style.** For a Magic fight it swapped your weapon, took off the armour that didn't fit, and put on only what lay in your bank. It now fills every slot from all the gear you own, your other loadouts too.
- **Fights for a stance task use that stance.** A stance left on by an earlier step could send the XP to another skill, and the kills didn't count.
- **Kill goals count the food and Prayer Points you already have.** Plans picked a fight as if all of it still had to be made. On our test save, 2,000 Harpies take 6h 20m instead of 7h 5m.
- **Food no longer comes from something you'd need that food to unlock.** A plan for 30,000 Sand Scorpions said it was blocked and took a 10 day detour.
- **Fights in a plan start in the gear they were tested in.** After a fight that needed another set, your plan's own gear goes back on, without a new plan. A fight that's only safe with its potion now stops when that potion runs out.
- **A step slower than planned** no longer makes a new plan every ten minutes.
- **Agility plans counted too many failed tries,** on some courses six times too many. They are shorter now and need less food.
- **Arenas, night sprints and trails: a better technique counts there too.** Plans didn't see that you fail less on them with a higher technique, so they never trained one first. On one of our test saves, 20,000 Arena Reward Tokens take 15 hours instead of 25.
- **An upgrade for an empty second slot says so.** A plan that made Tracker's Band I while you wore III looked like a step back. It now says it goes in your empty slot, and what stays on.
- **Requirements no longer show another character's progress.** A plan on a new character could say "Gain 200 / 200 Normal Logs" with none cut yet. It now just says what is asked.
- **Slayer plans count the real length of a master's tasks.** Rank goals read too short, some by half.
- **New characters: Ranching plans.** A plan that needed gold first could come out blocked, or ask for a shop count again from the start when you already had part of it.
- **A new plan starts fresh.** One with other goals no longer leaves out upgrades the last plan got stuck on.
- **Thieving and Agility: only the game's auto-eat eats.** Nova no longer eats by hand to push through a course or a target. It keeps food selected, eats once before starting a step where a single failure could kill you, and stops in time.
- **Dying in Thieving or Agility pauses your plan too,** and says what you lost.
- **Farming for Guild Tasks also works at load and while you're away** (#54). Nova didn't know the tasks yet at that moment and planted the best XP crop everywhere. A plot type with no task you have seeds for now says it goes by XP. Ranching has the same fix, and each land says why when another animal would be the better pick: the game's auto-rebuy, feed or gold.
- **Your own spell comes back** after a fight that used another one.
- **Two-handed weapons come back too.** After a fight with a weapon and shield, a two-handed weapon of yours could stay off.
- **No step for an upgrade the plan never uses.** A plan could start by putting on a Mining Potion and never mine.
- **Best Loadouts no longer shows old results under a new name.** Changing XP to Kills or Gold with the cards open kept the old cards, so XP an hour read as kills an hour. It now asks for a new search.
- **Next Best Move sees upgrades that add to gear you have.** One that gave less than a piece you already hold counted for nothing, and Pest Control could be worth days without ever being named.
- **Potions are tried by what they do.** Nova picked the few it tests by sale price, and they all sell for about the same, so the strongest were often left out.
- **Spare Prayer Points are used in every fight they can be.** In a fight that started in new gear, the prayer sometimes never went on.
- **Your Plan Library keeps every plan.** One saved by an older Nova could vanish from the list; it now opens by its goals.
- **Helpers leave your plan's things alone.** Autopilot's fillers and the helpers no longer spend the gold, seeds or items a running plan is saving up.
- **Your account rules hold everywhere,** in suggestions and helpers too, and a plan code from another player is checked before it runs.
- **Your plan goes first, also before the lists.** Best Gold, Food, Prayer Points and Time Savers now step aside while Nova makes a plan you're waiting for, and fight simulations wait while the game works out your time away.
- **Fight simulation makes way at once** when you click a fight, make a plan or pause it.
- **Best Gold rates a way by its own work.** A way that needs training first had that training counted in its GP an hour. The time the training takes now stands beside it.
- **A Slayer task on an enemy you block** never comes, however often you reroll. A plan that needs one kept rerolling; it now says to unblock the enemy.
- **Quest fights you must train for first** could read as never safe after a big round of gear tests. Nova had dropped its own tries with more levels.
- **Combat upgrades from the shop or Astrology:** some showed the fight's old result instead of their own. They are now tested.
- **Re-simulate tests the gear you own again too.** It checked your fights but skipped your own gear until a level or a new piece, and so did a game update.
- **Combat counts the Prayer Points your bones really give,** with your bonuses. It showed the plain amount.
- **Gear sets go by the game's own groups.** Hard Leather is no longer mixed with Hard Elk Leather, and sets work in every language.
- **Upgrades that change nothing** are no longer suggested. A rounding in the game's numbers made them look useful.
- **Collectables: the right odds.** A collectable from the Sacrificial Anvil read 1 in 12, its share among the anvil's collectables. It now shows the real chance, such as 1 in 600,000. Thieving collectables count your own bonuses. Rewards from the anvil, Astral Offerings, Starfall and rare catches say which skill they belong to and what a try is.
- **One way to say a drop's chance:** a percentage from 10% up, "1 in N" below, and never 100% for something that can miss.
- **Luck Board: fairer.** Kills in dungeon runs you lost or left no longer count as tries, since those enemies drop nothing, and a catch's loot is counted by its size.
- **Skills: Measured vs Estimate waits before it judges.** A rare drop read a red -100% until the first one came. It now says Too Early until enough were due.
- **Worth Over Time says what it counts:** your bank and gold, not the gear you wear.
- **Scroll bars no longer touch the column beside them.**
- **If your character's settings or your account rules can't be read, Nova starts paused,** with its helpers off. A damaged list of saves never makes it delete anything.
- **Two games open at once** no longer overwrite each other's watches, account rules and sell allowances for different characters.
- **What you reveal with Show It Anyway** no longer shows on your other characters.
- **Playing in another language:** plans no longer count on a shop item only the game's testers can buy.
- **After a game update, one broken part stays one broken part.** If the game changed something Nova uses, only that part is missing, Home says which, and the rest keeps working until a newer Nova is out.
- **Fights measured before a game update are never taken for new ones,** on any character. Nova treats them as estimates and measures them again.
- **After a game update, fewer false changes.** Requirements were listed as changed when only your own progress had moved.
- **A plan that runs out of a crop while you're away grows more of it.** Long Slayer and Prayer plans could stand still all night for want of herbs.
- **A plan from another player gets what you lack first.** A star node, key, tool or guild rank they had and you don't, or kills and runs they had done, are added before the step that needs them. It used to start and stop there.
- **Slayer plans go by your choices and blocks.** With Auto-Eat Only, a plan no longer counts tasks eaten through by hand, but the coins to reroll them. Enemies you block aren't counted as tasks.
- **An Autopilot run you paused stays paused** when you close the game, and comes back with Resume.
- **A mill that waits for the next harvest** is no longer taken for one that has stopped.
- **Playing in another language:** about a hundred sentences that were put together from pieces are whole now, so they can be translated. Wrong Traditional Chinese words, like the one on the Saves tab, are corrected.

## 0.4.2 · 2026-12-27 · The Mac fix, faster plans, and Masteries rebuilt
### New
- **Masteries: a new page.** Pick a task and it opens beside the list: its work, what it needs first, the other tasks the same runs count for, and Plan This Task. Your next rank stays on top with Plan Rank. With Select you can tick tasks from as many guilds as you like and plan them all with one button.
- **Automation: leave plots empty.** Every crop list on Automation › Farming has "Leave empty", for a plot type or a single plot, so Nova can look after your crops and stay out of the compost bins. Plans may still use the plots when they need them.
- **Pets: the drop rate.** Each pet says its chance per XP, and per run and per hour of the best way you can train its skill now. Its odds show the whole climb to 99 next to what's left from your level.
### Improved
- **Every page cleaned up.** Numbers say what they are, headings and rates read the same everywhere, and long hover texts are a line per choice. Automation's settings are one plain line each, and the Guide explains rules in words and examples instead of formulas.
- **Every page fits the smallest window.** Saves and Home ran off the right edge there, an action's details on Skills were cut off, and some names were cut to a few letters.
- **Shop, Areas, Time Savers and Saves.** Worth Buying has room, Areas has one strip of filters and a menu for the kind of place, and Time Savers and Saves have striped rows. On Time Savers, click a heading to sort.
- **Time Savers and the Shop count an upgrade from the level you can buy it at.** One that needs level 95 no longer claims the time of every level before it, or gets charged for training them.
- **Best Ways: Food and Prayer Points say what's best right now.** Both led with the best way over a long run, which can need a day of training first. Best Long Run no longer asks for weeks of training to gain 1%.
- **A long plan says the day it will be done.** A plan of 23 days said "Done around Mon 14:05"; it now says the date.
- **Astrology picks right under Start.** A plan that waits for your node picks shows them at the top instead of far down the page.
- **Skills: a Hunting animal shows its journal level and rare species.** The journal level is at the top, next to actions an hour, and Chances lists each rare species with its base chance, yours and how many an hour. The rare species on Compendium › Hunting now say they use your chance.
- **Skills: the chart shows what opens next.** Its dashed bars are the next actions by level. One huge locked action used to squash all the others.
### Fixed
- **Mac: the crash since 0.3.3.** Nova asked .NET to hold off its memory clean-ups while fights are simulated, and a bug in .NET on Macs could damage the game's memory when it did. Nova no longer does that on a Mac. Windows is unchanged.
- **Long plans make the game stutter far less.** The planner built the same fights over and over, and the game stood still for up to a second at a time to clean up after it. On our test save, planning Herblore 52 to 77 takes 20 seconds instead of 52, and the longest freeze went from about a second to a tenth of one.
- **No more frozen second after your character loads.** Nova now reads nearly all of the game's rules while the game is still starting.
- **Your plan goes first.** While Nova makes a plan you're waiting for, fight simulations and gear checks you didn't click wait until it's done. After a potion on your combat toolbelt ran out, fights that were done already are no longer simulated again.
- **Below Prayer 50, sets no longer pray two prayers at once.** The second prayer slot opens at Prayer 50, but Find Best and plans could pick a set with two before that, and the fight would not start. Nova also said a potion had run out when it was on your toolbelt; a fight that will not start now says the real reason.
- **Account Progress stays close to the fastest plan.** It could spend days on upgrades that didn't help the plan: Herblore 52 to 77 took 7 days 17 hours on our test save, with Fastest at 3 days 16 hours. Nova now finds the fastest plan first, then adds lasting upgrades within your limit, and the same goal takes 4 days 12 hours. Hover the Upgrades tile to see the difference.
- **Plans know your rare species chance.** A goal that needs a rare Hunting species, like a Tame Elk or the Dreamtail for Unfortunate Teller, was timed at the game's base chance. Plans now use yours, and count that it grows as the catches level the animal's journal.
- **Limited gold methods use what you have.** With one picked on Best Ways, a gold run left your Sightings Logs in the bank and went to Astrology to find new ones first. It now uses everything the method needs from your bank, then makes the rest of the gold the fastest other way. A 2 million gold run with 258 logs went from 6 days 12 hours to 5 hours 39 minutes on our test save. Plans still never use a limited method for gold unless you pick it. (Thanks Clam!)
- **No more plans that never finish.** Planning a Mastery Guild rank, like Apprentice Mage, could go on forever and keep part of your CPU busy until you closed the game. The one we found now takes 8 seconds.
- **A new character's first Crafting levels.** The plan got Leather for 27 crafts and needed 35, so it stopped there while you were away.
- **Plans count what a source needs before it can start.** Coal from Dense Cave was priced as if you could go there today, though it takes a map and 50 laps of a trail first. Plans also no longer count on chests they can't get, or on a second star node being free.
- **Plans weigh an auto-eat upgrade against the Hitpoints it spares you.** A plan could train Hitpoints for days without looking at Auto Eat 2 a few minutes away. On our test save The Ivory Athenaeum went from 11 days 20 hours to 2 days 14 hours.
- **One blocked fight no longer spoils the whole plan.** While one fight had no safe setup yet, a plan took no upgrades at all. Right after a launch, the quest Cold Plunge read 16 days 20 hours on our test save, and now reads 2 days 22 hours. The fights a plan waits for are also tested first, and Nova plans again as soon as one can be won.
- **Fights count the food you own.** They were priced as if all their food had to be cooked first, even with thousands in the bank, so plans passed over the better one. On our test save, 20 million gold went from 6 days 16 hours to 4 days 4 hours.
- **Gold runs sell the right things.** A run that swapped your gear for its own could sell what it took off you as if it had made it. And a plan from Your Bank Can Make stopped selling once it had made the extra gold; it now sells everything it made.
- **Plan 100 Kills plans 100 more.** The buttons on Enemies, Areas and Combat asked for a total, so with 100 kills behind you the plan had nothing to do. Plan 1 Run did the same.
- **Typing an amount works.** 5,000,000 in Gold per run could turn into 1,000 or into 10 billion. Every number field now takes 5000000, 5,000,000 or 5m.
- **Numbers look the same on every PC.** On PCs set to German, French, Swedish and other regions, Nova mixed "1.234" with "2.5k" on one page, and amounts in a copied note could come back wrong.
- **One thing, one number.** GP/H left out an enemy's loot on Enemies and Areas, the tiles on Best Ways left out what a way uses up, and the time left on a step differed between Home and the plan. Enemies and Areas could also show a fight in another of your setups than Combat, even call an enemy not safe that Combat had a safe setup for. They now agree on every page.
- **A skill's best action is one you can keep doing.** Skills, Time Savers and the Guide could call a one-off the best, like a repair that uses up a rare drop, and measured everything else against it. One-offs now carry a Limited tag.
- **Best Ways ranks what you can make.** Food and bones already in your bank counted as made, so one you had thousands of could top the list. Nova's Choice is the best way you can start now, and names what makes the gold.
- **Plan steps say what they are for.** A sale shows what that sale brings, a guild task names its task, and a Slayer task counts kills instead of the gold its enemy drops. A group shows its real time when steps run side by side, and the plan drawer's bar follows time, not steps. While Autopilot runs the plan on the page, its button is Make It Yours, not Start Plan.
- **"This session" is the whole session.** XP and gold only went back 4 hours, and gear a plan put on or took off counted as used or gained.
- **Bank Flow and Plan Needs show what really came in and went out.** Gear a plan put on counted as sold, and Plan Needs said 0 of 7,997 Prayer Points with 79,000 in hand.
- **Combat:** the food list says Same when a difference is only luck, throwing weapons in your hand count as yours, and a slot's list names what the fight wears.
- **Skill loadouts don't count a shop tier twice.** Including two tiers of the same upgrade added the lower one's bonus again.
- **Masteries: a task's time counts what you own.** 30 laps of Arena 1 read 3 hours 20 minutes for a plan of 29 minutes. A course that is easy to fail now says the chance of getting through it on one try.
- **The Crafting Tree picks the right source.** It suggested opening Black Dragon Chests for one Dragon Bone when the dragon itself always drops one.
- **Locked things say why.** Animals and recipes the game shows only during a quest now name the quest and its step, a locked Agility course says its level (and Skills names the right one as next), and Quests no longer says "Not Possible yet from Here" when a plan can do it.
- **Smaller ones:** nothing says 100% before it's done, Farming counts plots instead of kinds of plot, Statistics names your currencies, and the Guide's enemy list shows each enemy's style again.

## 0.4.1 · 2026-12-26 · Honest plan times, safer selling, and four pages rebuilt
### Improved
- **Pets is a wall of portraits.** Every pet at once, each in a ring that fills with the share of players who have it at your XP, the one you're closest to first. Pick one for its odds at any level, how far even odds
  are from where you are, and the best way to train for it right now. The top says how your luck compares.
- **Quests shows the whole way.** Every task has its picture, what's left, how long it takes and what takes most of it. Read the story again with who said it, see everything a quest opens, and plan up to any step.
- **The Shop puts what's worth buying first.** The purchases that save you the most time, less what they take to get, with Buy or Plan It on each. Categories show how much of them you've bought, and a purchase says how much time
  it saves in each skill.
- **Combat areas show who lives there.** Your numbers against every enemy, then what each one drops: your chance a kill and how much an hour. Click an enemy or a drop for its own page.
- **Plans train an Agility technique first when it pays.** Jumping adds an extra Agility Mark to every obstacle it's good enough for, Evading speeds them up, and a course stops failing once you know its technique.
  A plan now sees that coming: on our test save 3,000 Agility Marks went from 17 hours to under 15, and Agility 72 to 95 is 19 hours shorter.
- **Every Mastery Guild task can be planned now.** Pets (Nova trains to where the pet is found on average, past level 99 if that's what it takes), herds of the same animal, star events, the last thieving targets and Agility courses,
  and fights you have no safe gear for yet. A task you can't start yet says what's in the way: which purchase, dungeon or item.
  Tasks you have no chance at yet, like instantly cutting trees or preserving ingredients, buy the shop upgrade that gives the first chance. Guide › Mastery Guild shows how much of each guild that is for your own character.
- **Plans buy the next Auto Eat when it's what makes something safe.** Palace Citizens hit harder than your Auto Eat covers, so Nova left them out. Now it buys Auto Eat 2 first when a plan needs them.
- **Less simulating for the same plans.** A plan's upgrade tests now wait for the plan and its gear searches, and only cover the fights it spends real time on. Plans for a few kills used to test upgrades for every combat skill,
  and other styles' weapons on quest fights the plan never goes near.
  In our test a kill goal on a fresh check went from 326 to 53 seconds of simulation, and eight goals in a row from 1,180 to 773.
  Plans came out shorter too: six combat goals took 0.4.0 9 days 18 hours in total, and 8 days 17 hours now, even with the honest plan times (see Fixed).
- **Bosses at the end of a dungeon are really tried.** "Kill 5 King Black Dragon" said no fight was safe without ever simulating one. Nova now tests runs of its dungeon, says where the boss lives,
  and a goal that's still too hard only tests what could make that one fight safe: 25 seconds instead of over 2 minutes in our test.
- **Prayer goals share the fights of your other combat goals.** Add a Prayer level beside Attack, Ranged, Magic or Slayer, and Nova also tests your best setups with a cheap prayer on, so one fight can train both.
  When no attack stance in the game trains two of your goals together, like Attack and Defence, the plan says so and trains them one after the other.
- **Combat plans weigh what prayers cost.** Every setup Nova finds is also offered with one prayer less, and without any, so a plan no longer trains days for Prayer Points it hardly needs.
- **The Guide says when it may be out of date.** Its tables and numbers already came from your game. Now every page that explains a rule is also checked against the game's code, and if an update changed
  that code, the page tells you until Nova catches up.

### Fixed
- **Plans with several upgrades promised times nobody could reach.** Nova multiplied bonuses that the game adds up: stealth and cooking success went past 100%, a better Cookstation, reel or anvil counted
  the ones below it twice, and rocks broke too fast. Long plans can show more time than before, and that's the real time. We checked it against the game itself: with up to 12 upgrades on at once,
  Nova's rates for 1,295 actions in 17 skills are at most 1.5% above the game's.
  The plans are better for it too, since they no longer chase upgrades that don't pay. On our test save Smithing 99 said 10 days for a route that really takes almost 19. The new plan goes another way, in 16.
- **Fights no longer go missing after a few level-ups.** If you gained a level, made a goal and gained another level, Nova could forget most of your safe fights until its next full check.
  Plans called goals blocked that weren't. On our test character 349 safe fights had become 44.
- **Gold plans leave your Meteorite Sightings Logs alone.** From around Astrology 72, a plan that needed gold could turn them into gear for the Sacrificial Anvil, then study Deedree for more and re-plan every ten minutes
  because none came. A sighting brings hundreds of logs, but only about once in 15,000 studies, and Nova read that as a steady 64 an hour. Drops that come many at a time now count by how often they really drop,
  in every skill and fight. If you pick such a method yourself, it still runs. Thanks to miyu for the report.
- **Farming plans use your spare tree seeds, and buy only the plots that pay off.** A plan could skip trees because their seeds are a lucky find, even with seeds in your bank and other crops still growing,
  and still buy tree plots as if trees were all you grew. Now spare seeds go in beside your other crops when that's faster, and a plot has to earn its price over the levels left to your goal.
  Seeds a plan needs by the hundred are no longer priced as a gamble either. On our test save Farming 99 went from 136 to 121 days, and Herblore 99 from 49 to 46. Thanks to miyu for this one too.
- **Plans keep your seeds, and any nest or chest that's worth more opened.** To pay for an upgrade, a plan could sell Eagle Nests closed. The empty nest sells for exactly as much, so the seeds
  were thrown away for nothing. Now it opens them, sells the empty nests and keeps the seeds, and so for every container that holds more than its own price. Nova already did this when it chose how to make gold; now every plan does.
  A gold method you pick yourself keeps them too now. Its rate still counts them, so you see what it's worth, and a small bank marks what stays.
  Things the game has no use for yet stay too, like Black Grape Seeds and Drake Nests. Set Sell Above on an item on the Bank page if you do want plans to sell it. Thanks to miyu, who caught it before it happened.
- **Best Ways shows small stacks that pay well.** Your Bank listed only the five stacks that make the most gold in all, so a few bars for the Sacrificial Anvil stayed hidden. The best an hour are listed now too, from ten minutes of work on.
- **What you already wear is no longer a "detour".** With Rabbit Oven Mitts or a potion on, plans that count on them started with a detour to equip them, again at every re-plan, and an automatic re-plan could plan twice because of it. The plan still counts
  what they save and how many it uses, and Upgrades on the Plan page says you wear them. When a step that uses them starts, spares from your bank go on too, also ones the plan made on the way. Thanks to miyu again.
- **More of Nova in your language.** Dates and weekdays follow it, a technique's bonuses read right outside English, and a few labels that stayed in English don't any more. Thanks to GodofTheFallen for the list.
- **Time Saved.** The column Saves on Time Savers and the upgrade review is called Time Saved now, so nobody mixes it up with the Saves page. Its rows line up again, and its names follow when you change the language.

## 0.4.0 · 2026-12-25 · A set for every monster, saves to go back to, and goals you type
### New
- **Gear per monster in dungeons.** Some dungeons go faster when you don't fight every monster in the same gear. Plans now find that out and change gear, stance, spell and prayers in the gaps between
  monsters, only where it's faster and just as safe, and put your own gear back on at the end. On our test character Blackstone Gauntlet went from 20.6 to 24.9 runs an hour. Find Best shows it as its own
  card, with what's worn against each monster. Prefer one loadout? Plan settings › Dungeon Gear. (Nova
  only: Nova Planner never changes your gear.)
- **Saves**, a new page. Nova keeps saves of your character: by hand, before a plan runs, before a long catch-up, on a timer, at milestones and before a game update. Pick one to see what's in it and what changed since,
  compare two of them skill by skill, or see your account over time on a chart. Restoring adds it as a new character, so nothing you have is overwritten. You choose how many to keep, a star keeps one forever, and each is
  100 to 200 KB. The game's own backups are there as well, with how many loads each has left.
- **Type your goals** (Plan › Add a Goal): "70 fishing, 500 yew logs, 3 murkwood lair". What Nova reads shows as you type, and Enter adds them all. Half a name or a typo is fine.
- **Future You** (Plan): drag along a plan's timeline to see your levels, your bank and what you'll be doing by then.
- **Stealth Mode** (Settings › Visuals): hides everything Nova adds to the game's screen, and the Mods tab, for clean screenshots. Your keys still open Nova, plans carry on, and it's off again when you relaunch.
- **The Run** (Combat): pick a dungeon and see every monster on the way, with the time you spend on it, its hardest hit and how low it leaves you. Dungeons now count runs an hour, not kills.
- **Your loadouts are kept** (Plan settings › Combat Loadout). Choose what happens when a plan with fights ends: the plan's gear stays on, or your loadout gets back the gear, spell and
  prayers it had before.
- **Ten new pages in the Guide:** Crafting Modes, Elements, Heists, Distractions, Animal Variants, Enclosure Upgrades, Journal Levels, Techniques, Burning Events and Overgrowth. What each one gives,
  what it needs, and your own numbers where there are any. Did you know an Agility technique helps on every obstacle it's good enough for, not only its own kind?
- **Catch ranks explained** (Guide › Hunting): what makes a catch a B, an S+ or a P, how often each comes at your animal's journal level, and what a better rank gives you: more loot and more Hunting XP.
  Journal Levels lists your own animals with your best catch of each and the chance to beat it.
- **Agility Marks explained** (Guide › Agility): when the game rolls for them, how you can lose a win and what stops that, what Jumping adds, and what every course gives, with your own marks an hour.
  Hover an obstacle on a course's page for the sum behind its pass chance and the bonuses you get there.
- **Seeds say what growing them is like** (Items): the chance of pests and disease in one growth, and what a compost or a trap gives.

### Improved
- **Far fewer fight simulations.** Nova now tests fights when something really changed. Opening the game goes on from where it was, instead of testing everything again. A level or two, a swapped loadout, a plan putting its
  gear on, or a Bronze Dagger from a monster no longer start a new round either. What's left is mostly fights it hasn't seen. On our test character, opening the game during a plan's fight went from over a minute of
  simulation to none, and the check after several levels takes about a third of the work.
  - Each character keeps its own results. Before, playing a second character pushed the first one's out, and switching back started from nothing.
  - Running plans re-plan once per round of tests, when all results are in. Before, they could re-plan after each part and then miss the last and best results for ten minutes.
  - Each simulated fight is up to twice as fast on accounts with many open guild tasks, and pauses the game less.
- **Better gear for dungeons.** Find Best and plans now pick gear for the whole run. Before, they picked what was best against the hardest monster, also where most of the time goes on the others.
  On our test character that's 3 to 6% more runs in most dungeons, and 23% more in Blackstone Gauntlet.
- **Plans get you ready for hard fights.** When no gear you own makes a dungeon or an enemy safe, Nova now tries what would: Auto Eat 2 and 3 (also when you still have to earn them), Astrology nodes, better food, and
  more Hitpoints and Defence. On our test character Blackstone Gauntlet and Abyssal Vault went from "can't plan" to a plan of 9 and 17 hours.
  - What opens a dungeon is planned. A dungeon that opens after kills gets those kills first, in your best gear, and so does a Shop item behind dungeon clears (the Slayer Permits).
  - More fights with prayers. A fight that only prayers make safe now counts for plans too.
  - Slayer plans get unstuck. With a task you can't fight and too few coins to change it, the plan earns the coins with an easier master's tasks.
  - Shop items that a quest unlocks (six of them) can be planned: Nova does the quest first. They used to read as locked, also after the quest was done.
  - Plans say more when they can't go on. An item only a quest gives names the quest step, and an obstacle that hits too hard names the Auto Eat upgrades that make it safe. A fight that's only safe with Nova
    eating by hand says how long that would keep the game open, and how many kills fit in one plan.
- **Ranged plans use arrows you can make.** Plans took the strongest ammo there is, even when making it meant weeks of training first. They now also weigh the best ammo you can make today, which is often nearly as
  good. On our test character, Ranged 85 to 90 went from about 9 days to 5.
- **Magic plans use runes you can get.** When the strongest spell needs runes you don't have and can't make yet, plans now also weigh the best spell you can keep casting. On our test character a Magic dungeon plan went from
  5 days to under 3 hours.
- **Plans look at more fights in your best gear.** Before searching gear for a fight in full, Nova now tries it in the best gear it has already found, not only in what you wear. On our test character Magic 85 to 90 went
  from 6d 10h to 5d 23h.
- **Safety looks further ahead.** A fight that came within 5% of its food running short used to count as risky, however long it had held. It now has to hold for longer the closer it came, up to a full day, and is then
  safe. A fight that drops below 2.5% stays risky. More fights and gear become usable, and Find Best gives the same answer each time you ask.
- **Find Best always has an answer.** When nothing you own makes a fight safe, it shows the loadout that comes closest and how long it holds, with what would help above the list.
- **A dungeon's page in the Compendium shows the run**: runs, XP, gold and food an hour, and for each monster its time, its largest hit and how low it leaves you. It used to list each monster's fight outside the dungeon.
  - Dungeons look like what they are. They show their last monster's picture everywhere, food and time read per run, and a plan or a fight says Dungeon.
- **Progression Route shows whole sets.** When one piece of a set with a bonus is on the route, the other pieces are shown with it.
- **Astrology bonuses name their constellation** ("Deedree: Major 1", it was "Major 1"), and the same bonus from several nodes is one row.
- **Astral Offerings** are counted at every step of a recipe, as the game rolls them: a five-step recipe has five chances (Compendium › Collectables, plans and the Guide).
- **Journal levels have names in the Guide**, next to their numbers.
- **Simplified Chinese** has all of 0.3.5's lines, thanks to GodofTheFallen (#50). What's new in 0.4 shows in English until it's translated.

### Fixed
- **Gear you wear, or keep in another loadout, counts for a plan** (#49). A plan that needed the ring on your finger as an ingredient or in another loadout made a new one each time. It now takes it off, uses it, and
  gives back what it borrowed.
- **Plans keep to a style you turned off or picked.** With Melee off in your account rules, or Fight With on one style, the gear search for a goal's fight could still come back with another style, and the plan then had no
  fight to use. It now searches only the styles you allow.
- **Kill goals are planned on the enemy you picked.** "Kill 200 Savage Dire Wolves" could be planned as 200 kills of a Slayer master's mixed tasks, most of them other enemies: the time shown was too
  short and the fights didn't finish the goal. The same went for things that unlock after a number of kills.
- **Plans no longer drop good gear over a potion.** When the best setup for a fight came with a potion that was too costly for the plan, the plan left out the whole setup. It now weighs the same gear and prayers
  without the potion too. On our test character, 200 Savage Dire Wolves went from 1h 4m to 49m.
- **Agility Marks an hour were twice what you get.** The game rolls for marks once each time you finish a course. Nova counted that roll twice, and didn't count that failing an obstacle loses what you won. Plans that need
  marks now allow the right time, and the tooltips say how it works.
- **Every number on Skills › Actions shows its sum on hover**: the time an action takes, XP, chances and every item an hour, line by line, with
  the bonuses in it and what gives them. Herblore, farm plots and Ranching had no sum before, and some lines used words from inside Nova.
- **Each Agility path is listed once** (Skills › Actions). Courses with two paths also had a third row, a copy of the path you had picked. Climb 1 and the others with one path now say its name too.
- **Hunting counts how big your catches are.** The game multiplies a catch's XP and loot by its size, which grows with the animal's journal level, and Nova left that out. XP now shows up to 15% higher for animals
  at a high journal level and 9% lower for new ones, and loot of two or three at a time is no longer shown up to a third too high for a new animal. Plans use the same numbers.
- **Fight With holds for dungeons and drops too.** With Fight With on Magic, a dungeon goal could still be run in melee. Where the style you picked can do a fight safely, plans now use it for its runs, kills and loot. Other
  styles are left for skills only they train, and for a few quick kills.
- **Upgrade tests use only what fits.** A tested prayer takes another prayer's place when your slots are full, and a tested weapon casts only spells it can cast. Some upgrades looked better than they were.
- **Worn arrows no longer run out in a simulated fight**, which could make a Ranged fight look worse than it is.
- **Fights are simulated without the prayers you have on.** With Piety on in the game, the first simulated fights could read a little too safe, and a burn or poison on you could carry into one.
- **Home fits its window.** While You Were Away could push the page past the right edge.
- **A plan's fight keeps the combat toolbelt items it was planned with.** Named slots got lost on the way, so the fight ran without them.
- **A second ring goes into the second ring slot.** Nova put it over the first.
- **Best Loadouts could show another fight's cards** after you picked a different enemy on Fights. It now asks you to search again.
- **A combat plan looked at after a few others could plan in the gear you wear** and miss better gear in your bank. On our test character a Magic 85 to 90 plan went from 10d 14h to 9d 3h.
- **A running Account Progress plan could keep picks that took longer than you allow.** When its estimate grew past your limit, it stayed as it was. It now switches to a plan that fits.
- **Dungeons get faster as you level** in plan times. Plans took a dungeon to go no faster at any level.
- **Hunting plans no longer get stuck near Hunting 90.** At some levels Nova took trapped animals, and everything they drop, as impossible to get. That could stop a Ranged or Hunting plan altogether.
- **Switching combat styles often no longer slows the game down.** The game keeps something behind at every change of stance, and after a few hundred each change took longer. Nova clears it at quiet moments.

## 0.3.5 · 2026-12-24 · The mill runs itself, and nights away go further
### New
- **The Grain Mill runs itself** (Automation › Farming). Switch it on, pick what it makes or let it make whichever you have fewest of, and set how many of each crop to keep.
  Nova keeps it filled and collected until you switch it off, also while you're away. Short of crops, it waits for more.
- **Your way to make gold counts for plans too** (Automation › Gold, or Compendium › Best Ways). Pick a way with Use, and plans make the gold they need with it, as gold runs and
  Autopilot's Make Gold do. A way that needs training first joins in once you can run it, and one that runs out stays for gold runs.
  - Change your pick and a running plan is made again with it. If you had already picked a way, your plans use it from this version on. Let Nova Choose goes back to the fastest.
- **Slayer training goes on while you're away.** A plan used to wait for you at every new Slayer task. It now goes from task to task as long as Nova knows a safe fight for the one it gets,
  and the plan page says how many of the master's enemies have one. A task without a safe fight is rerolled, as with the game open, while your Slayer Coins last
  (Plan settings › Slayer Coins › Keep My Coins turns that off).
- **Pause for combat simulations** (Combat, next to Re-simulate). Stops testing fights and gear in the background when you want your whole PC. The results so far stay in use, and
  Resume goes on where it stopped. It also ends when you ask for a test or restart the game.
- **Thank you, Laxx and Kat&Rat!** Nova's first two Hypernova supporters, now at the top of the Supporters page (the star at the top right). Each has a moving banner with a hypernova of their own:
  a star gathers, bursts, lights up the name and leaves a black hole.

### Improved
- **Plans stand still far less often while you're away.** In 1,300 simulated plans to levels 40, 60 and 80, the only thing left that stopped one was a Slayer task without a safe fight.
  - A step short of food, seeds, bars or materials makes enough for all it has left, the fastest way, and goes on where it stopped. It used to take the first way that worked and could count from zero again.
  - A crop, some compost or a step that can't start no longer holds up the others, or the plots they need.
  - Out of food, Nova cooks any of the plan's foods it has the ingredients for. It eats what the plan doesn't need first: before, it could eat the Beef a later potion was waiting for.
  - Building several pastures, feeding several kinds of animal and buying many things at once gather or earn the rest when they come up short.
  - A plan that has reached its goal finishes, instead of gathering seeds for a crop nobody needs any more.
- **Plans run out of things less often.** Nova makes a little more of what is quick to make (food, bars, logs, seeds) to cover bad luck, and doesn't overdo it for what takes long.
  In simulated runs, 91 of 100 finish without a top-up or re-plan (88 before), and plans take no longer for it.
- **Bonuses against Slayer tasks count for Slayer.** Beastslayer gear, the Mastery Guild's rank 3 bonus and about 90 other items only work against your Slayer task. Slayer plans, the Slayer tab
  and Find Best for Slayer now use your speed on the task, so that gear is picked when it's the fastest and plan times include it.
- **Simplified Chinese covers about nine lines in ten again**, thanks to GodofTheFallen (#48), who also listed the lines that couldn't be translated at all. About 600 of them now can:
  notifications, gear tests, bonus and stat names, skill facts in the Guide, step details and the Activity Log. Traditional Chinese has just over half. Lines without a translation show in English.
- **Big plans take less work and memory.** The search does the same job in fewer steps and with about 40% less memory allocated.
- **Find Best and Upgrades** no longer try potions of another combat style: a Melee Potion does nothing in a Ranged fight. Potions and lights have groups of their own on the Upgrades page.

### Fixed
- **Dark areas.** Find Best and plans now start from your best light and look for gear that fights with it, so Ranged and Magic find fights in the Murkwoods, and lanterns, rings
  and helmets are tried together. When nothing works, it says how much of your attacks land and how much light you have.
  - Light that is never used up comes first: with a Will o' Wisp Lantern on, Nova leaves the lit lanterns alone unless it's still too dark. Plans can also go and get one (1 in 42 kills).
  - A lit lantern is counted as used up in the simulation, topped up from the bank while you fight, and the fight stops when you run out.
- **Plans no longer lose their fights** after your gear changes a few times in a row (Autopilot putting on new pieces, say). Testing gear upgrades could push the results of the fights
  themselves out of memory, and combat plans then saw almost nothing safe to fight until your gear or levels changed again.
- **Grain Mill:** when a plan uses the mill, it gives it back as you had it: your recipe, your grain, and running if it was. Before, the mill stayed off after the plan's step.
- **Crops in a plan take a whole growth.** Plots planted together ripen together, so 3 harvests from 5 plots were planned too short (3h 18m where the crop needs 5h 31m). Plans with many crops
  show longer times than before for the same work: the old ones couldn't be met. Nova also stops buying plots once there is one for every harvest it needs.
- **Plans with crops no longer run short of the harvest or seeds they count on.** A crop planted to train Farming stopped at its level even when a later step needed the rest of its harvest,
  and gathering seeds could stop too early, because it counted seeds that a crop still growing had yet to plant.
- **Best Ways to Make Gold on newer accounts:** fishing spots with a priority fish were rated far too high or far too low while you didn't have the Skilled Angler rank yet (Glowing Rift could read
  3.4M gold an hour, Deep Blue 19k). They now show what they make once you can fish them, and the training before it is counted once.
- **Progression Route:** pieces stand at the level they need again. Rows with many pieces were spread evenly and ran up to ten levels ahead of the numbers on top, so gear could look wearable
  before it was. Jewellery rows by another skill now have level numbers of their own.
- **Ceedyr's Hat, Cape, Gloves and Knife can be planned** before Ceedyr Major 4 is unlocked. They only come from Astral Offerings gifts, and Nova said there was no usable source.

## 0.3.4 · 2026-12-23 · Your own notes, and shorter plans
### New
- **Notes: a notepad, checklist and task manager of your own.** Press **Ctrl+N** or the pencil in Nova's top bar, over the game or in Nova.
  - Write notes, lists and headings, share them as a code or text, and get deleted ones back from the Trash for 30 days.
  - Type a task like "5k coal", "Smithing 85" or "Kill 200 Golbins" and it counts by itself and ticks when it's done.
  - Pin a note to the game's screen: all of it, the next three tasks, or folded to one line.
  - The big window has all your notes and a task board, and any live task can go onto the Plan tab.
- **Luck Board: how lucky are you?** Press **=** for the calculator. The sum box is as before, and under it:
  - **Your Luck** ranks every drop you've had a go at, and pets, from the unluckiest or the luckiest: "None in 1,900 kills, 1 in 1,262". **Still Missing** lists only
    what you have none of yet, and the search box finds any drop, pet or enemy, also one you haven't tried for.
  - **Odds** says where you stand on one: how many of 100 players would have it by now and when most do, or how your count compares with everyone else's.
    Search any drop or pet, click one of yours, or type the odds, the tries and what you got.
  - It counts your own kills, pickpockets, chests opened and animals caught, not what you bought or made. Thieving bonuses change the odds, so it shows yours as they are now too.
- **What uses up a consumable.** The Guide has a Consumables page (under General): every potion, lantern, charm, ammo, bait and tool that gets used up, and
  whether one goes per turn, per hit or per enemy. An item's page in the Compendium says it at the top too.
- **Auto-eat explained.** The Guide has an Auto-Eat page (under Combat): when you eat and how much, what efficiency does, what each tier gives, costs and needs,
  and everything else in the game that changes it, with your own numbers for combat, Thieving and Agility.
  - Search finds it, and any search now finds words that aren't next to each other, such as "auto eat efficiency".
- **Imbuements and combat effects.** The Guide has a page for imbuements: what each does, its chance and its runes. Combat Effects says what every effect does and what gives it
  (most of it was blank), and that resistance cuts poison, burns and stings once but Bleed twice. Item pages, the item search and enemy pages name the effects gear and passives put on somebody, such as poison, burn or stun.
- **Imbuements in Magic fights.** Find Best, plans and the Simulation page now use them: Nova tries the strongest one you've unlocked for your wand or staff, counts its runes
  and switches it on where it helps. Before, only the one you had selected counted, and its runes weren't planned.
  - The Simulation page has a Spell and an Imbuement row under your stance: click one for every choice your weapon allows, each simulated on that fight,
    with the ones a few Magic levels away as what-ifs.
- **Spells with an attack of their own.** Hypnosis, Lightning Shock, the Astral spells and the rest hit up to four times a turn, and most need one staff or
  sceptre in hand. Find Best and plans now know which weapon casts what, and try the strongest one next to the strongest plain spell. Before, Nova went by
  max hit alone and saw such a spell only while you already held its staff.
- **What opens an enemy or area.** The Compendium shows each requirement with a ✓ or ✗, your level beside the ones you're short of, and counts that are up to date,
  such as "✗ Slayer Level 80 (you have 15)". An enemy you can't reach yet is marked Locked.
- **What an enemy attacks with.** Its Compendium page and the Simulation page's right side list each attack, the normal one too: how many of its turns it takes, its damage
  and the effects it can put on you, with what those do.
- **Progression Route shows what upgrades into what.** A ring or amulet made from another one stands right after it with an arrow, such as Silver Ruby Ring → Royal Bee Ring.
  Hover any piece for its stats next to what you wear, and click it for its page in the Compendium.
- **Supporters.** The star at the top right of Nova opens a page that thanks the players who help keep Nova free. New names arrive with each update.
  Any supporter who would rather not be listed only has to say so.
- **Use This Plan Now.** While Nova looks for a shorter plan it says what the best one so far takes, and one click takes it.

### Improved
- **Autopilot says when it stops picking.** With the game closed Nova can't make new plans, so Advance My Account finishes the upgrade it's on and
  picks the next one when you're back. Its pill said "Works offline". Now it says "current plan only", and a line under it names what takes over.
- **Mastery Guild ranks take less time.** Over the 56 ranks Nova can plan for one test character, plans are 12% shorter on average: Journeyman Rancher
  34 days → 11, Skilled Rancher 51 → 23, Prime Astrologer 28 → 17, Skilled Chef nearly 6 days → just over 3. The times on the Masteries page follow.
  - Nova counts everything a task needs first: the levels, the shop purchase, the first animal to trap, the land and enclosure, or another rank.
    Before, a task that looked like minutes could take days.
  - Tasks that need the same training or purchase share it, and different animals and crops count as growing at the same time.
  - A finished plan's tasks are looked at again, and the ones that cost more than they give are swapped out.
- **Shorter long plans.** Nova tries its upgrades in more than one order, starts with the ones that save the most, and counts that you go on while crops
  grow. For the same character Smithing 99 comes 18% sooner, Cooking 99 16% and Crafting 99 7%.
- **Plans speak your language.** Steps, reasons, warnings, upgrades and what Nova says while it runs were English only; they are in the language
  files now, and so are the last lines around the game that stayed English: the rings on Home and the desktop widget, the plan's offline line, Autopilot's
  list, what Nova did while you were away, how a rate is worked out, Collectables and the Guide's combat stats. Lines a translator hasn't reached yet
  still show in English. Simplified Chinese is up to date with 0.3.3's lines, thanks to GodofTheFallen (#47).
- **A lucky drop can shorten the plan you're on.** When a tool, a piece of gear or half a chest key that would speed up the work ahead turns up, Nova plans again
  and uses it. On one save the Rancher's Belt went from 21h 42m to 1h 7m once both halves of the chest's key had dropped.
- **Plans get through a night away more often.** When a step couldn't start while you were away (a full bank, say), the plan stopped until you came
  back. Now Nova tries it again after a while, and Autopilot fills the time between.
- **The plan panel no longer hides the game's icons at the right edge.** Toolbelt, Mastery Guild tasks and Rare Events move out beside it while it's open.
- **More upgrades are tried on your fights.** Astrology nodes and shop purchases for accuracy, enemy respawn time, ammo, prayer points and protection
  were missed, and more of them when the game isn't in English.
- **Fights with armoured enemies are guessed much better.** An enemy's armour breaks when one hit is twice the armour, not when a hit reaches it. Nova's quick
  guesses, which pick what gets simulated and stand in for gear you're far from, were typically 18% too fast there and are now within 5%. The Guide says it
  right too.
- **Plans of a few levels are made with a quarter less work for your processor**, combat ones with nearly half less. Long ones can take a minute or two
  more to make, for a shorter plan: Use This Plan Now ends the wait. Planning Effort now says how long a plan can take in all.

### Fixed
- **The food or potion you had on could make a plan choose a worse one.** With Cod Sushi selected for Thieving, a plan wanted to make Salmon Sushi, and
  without it Cod. Nova now weighs what you're using and what you aren't in the same way.
- **Bonuses that count only sometimes didn't say so.** Green Dragonhide's extra protection counts only against Slayer tasks, for one. Item pages, cards and tooltips say when
  now, and a fight whose Slayer task runs out is judged without it.
- **Slayer XP on the Fights and Simulation tabs, and Find Best for Slayer.** With Slayer picked, the XP an hour could be far too low when your task had few kills left, and Find
  Best often said what you wear is already the best. Both now count the kills: on one fight it found 30% more Slayer XP an hour.
- **Trying a wand or staff of another element failed.** The Simulation page kept the spell of the old one; it now takes the strongest you can cast with it.
- **Autopilot could wait for you to stop its own action.** After a restart, a Nova update or a night away it could take what it had started itself for
  yours, and do nothing until you stopped it. It now remembers what it started, and says which action it waits for.
- **A plan's progress ring said 100% with hours to go.** The ring and bars now follow the plan's time, and the time left counts what is already growing,
  by each plot's own clock.
- **Small fixes on the Plan and Automation pages.** On the living themes the running plan's box had no background and Automation's side panel sat off-center. On the
  timeline, crops that grow side by side had their names written over each other.
- **Detours for materials a plan didn't need.** Nova held materials against bad luck even where one craft was sure to be enough: 11 hours of Silver Ore
  for a second pickaxe nobody asked for.
- **Recipes behind an Astrology node.** Nova left out the levels the node itself needs, so a plan could train Astrology for days to use one recipe.
- **A fight could come before the last piece of the set it is fought in.** Magic 99 had three steps with a shield that wasn't made yet.
- **Tested gear could read up to 1% too good.** A simulated copy of your character could win a pet and keep its bonus for the next test.
- **A plan forgot what it had already done in the middle.** After an upgrade it could lose sight of guild ranks and tasks it had finished.
- **Long plans that came up a little short of materials.** When Nova moved an upgrade to an earlier point of a plan, the steps after it still counted on
  what buying it later would have left over (Smithing 99 was 48 coal short).
- **The tour was wrong about what a safe fight is.** Your health never went under 5% (not 15%) in up to 4 hours of game time, tested on a copy of your character.
- **A cheap upgrade could be passed over.** Tools that fit two slots, like scarecrows, were judged by the slot that takes 60 days to open.
- **Astrology nodes with a combat effect say what they do.** Seven major nodes, like "On Hit: Gain 1 stack of Melee Chaining", had no description where you pick nodes,
  and Nova also tested them on fights in a style they do nothing for.
- **Why Nova can't plan an item yet.** It could name levels to train when the real stop was something else: Super Slow Potion read "needs Herblore 85", but its Sandstone
  only comes from two dungeons you may not be able to fight safely yet. Nova names what's in the way now.
- **A plan could stop at an Astrology node you already had.** A Mastery Guild rank can want both a number of nodes and one by name; when the first step took
  that node, the next one said there weren't enough minor nodes, and offline the plan ended there.
- **Gear with a level to wear it, in a skill's own slots.** 47 pieces ask for one: the Agility outfits, Hunting's camo and satchels, Fire Wizard Robes for Thieving. A plan could
  make one before you could put it on. Plans reach the level first now, the loadout page says "Needs Agility 60", and trying it early no longer blames a full bank.
- **"Your weapon has no stance that trains Defence".** Nova meant to say this when a combat skill can't be trained with the weapon you hold, and never did.

## 0.3.3 · 2026-12-22 · Faster everywhere, and plans that shrug off bad luck
### New
- **Compendium › Best Ways › Food.** Every food you can make, ranked by the healing it makes an hour with the whole chain counted
  (the fishing, the farming, the grain, the cooking) from your levels, gear and bank. Pick a buff beside the title to see only the
  foods that give it, open a food to see where its time goes, and plan a count of it from its card. The best food for each food slot
  is on the right.

### Improved
- **Fight simulations run about two and a half times as fast**, and gear comparisons ten times or more: Find Best, the Combat page's lists and the
  first plans after loading are ready sooner, with less work for your PC. A full Find Best over every style now takes about ten seconds,
  where it took half a minute, and the game no longer stutters along with it.
- **Find Best picks better.** The closest setups now fight eight more hours against each other before one is chosen, so lucky short tests no
  longer decide it, and plans use the very same numbers.
- **XP rates of simulated fights are what you get at your level now.** They ran a few percent high before, and much higher for low levels,
  because the simulated character levelled up along the way. Your saved fights are simulated again in the background once.
- **Plans are ready much sooner, and the game stays smooth while they're made.** A small goal now takes half a second to a second, where it
  took two to five, and a long one about a third less. The screen barely stutters meanwhile.
- **Plans hold up better against bad luck.** A step now makes enough of its materials for an unlucky run, not only an average one, and a
  plan never counts on gold or items it won't have by then. In tests, plans played from start to end without a hitch went from about 65 in
  100 to 94 in 100, and take the same time. In the rest, Nova gets what's missing and goes on.
- **Offline, a plan that runs short gets more and goes on.** Offline a plan can't be worked out again, so bad luck used to leave it waiting for
  you. Now it makes, gathers or buys what's missing itself. In 880 test runs offline, 6 stopped early, where 87 did before. A plan that
  needs a new Slayer task still waits for you, and says so up front.
- **Simulation speed is now Off, Light, Standard or Full.** Max is gone: with that many threads the game spent its time cleaning up memory, and
  short runs took twice as long as on Standard. If you had Max, you're on Full. Plans use more threads than before on Standard and Full, so
  they're ready sooner.
- **Goals you can't finish yet are answered in seconds.** A quest or guild rank with parts out of reach could plan for well over a minute; now
  it takes a few seconds and says what is missing. Long guild rank plans are quicker too.
- **Plans open what you have first.** Geodes, chests and nests in your bank are opened before Nova sends you to gather the same things.
- The game no longer stands still for a second or more when Nova plans in the background while fights are simulated.
- When a plan waits for fight simulations, Home and the plan drawer show how far they are and how long is left.
- Skill loadouts measure their gains again when your gear or levels change, and their pages and Home answer a click at once.
- The Bank, Home and the plan drawer do less work each second, and Nova hands memory back only while your mouse is still.

- **Nova can be translated in full lines.** About 1,500 more lines go through the language files: lines with names or numbers in them, the Guide,
  tooltips and the included plans. Simplified Chinese is updated by LIN24420 and GodofTheFallen (#28, #43, #44, #45). Many lines are new, so
  parts show in English until translators get to them, and a plan's own reasons and warnings are still English only.

### Fixed
- **"Run this N times" goals could go on for ever.** With bait on, an Anvil recipe, or a goal from Best Ways › Your Bank Can Make, the count
  never went down. It does now, and a run that ever repeats a step without getting anywhere pauses and tells you.
- **A plan could wait for fight simulations that had already finished.** Mostly with Ranged and Magic goals: "Testing combat upgrades: N to go"
  stopped counting and the plan never got its upgrades.
- **A crop could be planted again and again.** When the rest of a plan used a harvest right away, the crop never counted as done: the plan
  planted it again and waited for it.
- **Autopilot no longer stands idle while its own plan waits for a crop.** It filled your plans' waits with something else, but not its own: a
  Mastery Guild rank that only needed herbs to grow meant over an hour of nothing (#46). With "Advance your account" on the list, your
  lowest skill trains meanwhile. It also no longer tries to fill a wait with the Grain Mill, which runs beside everything else anyway.
- **Autopilot could take its own action for one of yours.** What it had started to fill a wait counted as something you were doing, and Autopilot
  stood back until you stopped it.
- **A plan could stop overnight in the middle of a training fight.** If the gold the fight had earned was spent meanwhile, Nova read the fight as
  making no progress and left the rest of the plan waiting for you. Training steps are measured by their XP now, and the step shows it.
- **A paused or waiting plan no longer leaves its fight running unwatched.** When a plan paused by itself, re-planned, or waited for you while
  you were away, the game carried on with the fight and Nova's checks for food, prayer points and ammo had stopped. They go on now.
- **If you ever die in a plan's fight, the plan stops and tells you what you lost.** It used to start the same fight again. Autopilot skips that
  entry until you press Try Now and goes on with the rest of its list.
- **Seeds gathered for a crop that's already growing were gathered twice.** Farming planted them as they came in, so the gathering step saw none
  in your bank and kept going. Planted seeds count now.
- The tour's Best Ways cards point at the right things whichever list you left open.
- Gear a plan takes for its fights says how long the plan fights with it, where it could read "saves nothing".
- Step times and "time left" no longer count your PC's sleep twice.
- A run that hits an error several times in a row pauses and says why, instead of trying again for ever.
- A run no longer keeps the last character's plan, picks or readings after you switch characters.
- Clicks in the plan drawer could be lost while the run moved on a step.
- If another program (a backup or a virus scanner) held one of Nova's files at the wrong moment, your settings could be replaced with new ones.
- Mastery Guild combat tasks that finish partway through a fight read as slower than they are.
- Farm plots are only bought when their requirements are met.
- Astrology picks for one skill no longer count a bonus that belongs to another (Beastcrafting XP was counted for Crafting).
- A plan no longer waits for one more lucky drop when your bank already holds enough.
- In other languages, some of Nova's lines were missing from the Log.
- A few places showed the game's internal names ("SunlitStretch", "Brew Potion Category") instead of words.
- The Automation page fits the narrowest window on the living themes.

## 0.3.2 · 2026-12-21 · Slayer page and sharper fights
### New
- **Combat › Slayer is a full page.** Your task with its time left and what it's worth an hour, every enemy your master can give
  with Slayer XP, coins and your training skill's XP an hour at its best safe fight, whether the task is worth a reroll, your block
  slots with the enemy worth blocking first, and how far the next masters are.

### Improved
- **Find Best Loadouts is faster and gives the same answer each time.** Two of its searches run side by side, each setup is tried
  for the full 4 hours once instead of a quick hour first, and a search you've run before answers at once. While it runs, "Trying
  gear from your bank" waits for it instead of slowing it down. In testing, all eight cards came in about 40% sooner, and a search
  asked again took under a tenth of a second.
- **Each card is compared with your setup as you have it, prayers on.** When nothing beats what you have on, the card is your setup
  and says "nothing to change", with no percentage. A card that loses to your setup because yours isn't safe says so.
- **The Simulation page names your stance** (and a magic weapon's spell) instead of "As in game".
- **"Trying gear from your bank" shows its first step's progress** ("your weapons on 43 fights first: 1,204 of 4,128") instead of
  sitting at "0 of 43 fights" for most of a minute.
- **Simplified and Traditional Chinese updated** for 0.3.1's new text (490 lines), by kaoru0429.

### Fixed
- **A quest could stop at a step it was on ("The Path to Melvor (Step 3) is active").** After a game update, a recipe or spot shown
  only during a quest step read as locked by something Nova can't plan, so The Path to Melvor stopped at its Stonehopper Smoke-Out
  until the game was restarted. Quest steps now read the same before and after a restart (#42).
- **Buttons could need a second click while fights were being simulated.** New results rebuild the page every few seconds, and a
  rebuild between pressing and releasing the mouse lost the click. Nova now waits for the button to come up before it rebuilds.
- **A plan could train Ranged in melee armour at one kill an hour.** Melee armour all but zeroes Ranged accuracy, so a crossbow tried
  over it killed one Golbin Scout an hour: "safe", and a plan took it, needing thousands of days and 64 million bolts. A fight where you
  land under 3% of your attacks is no longer one Nova uses.
- **Combat upgrades and gear tiers are measured in the gear your plans fight in.** Before, a weapon or armour piece was tried with
  the rest of what you were wearing, so with skilling gear on, a Rune Mallet was tried with no armour and valued at about half.
- **"Let Nova choose" could pick cheap combat gear that saves nothing** (Stone Boots "saving ~75 days" on a high-level account). It now
  checks your best owned gear for every combat skill before weighing combat upgrades, and an upgrade that opens a skill you can't
  train yet is valued by how fast it trains it.
- **Two-handed weapon tiers were left unmeasured when your fighting gear had a shield.** The trial kept the shield, the game took it
  off, and the trial was thrown away. A two-handed tier now drops the shield (and a shield drops a two-handed weapon) as the game does.
- **Switching a prayer on or off made every fight be simulated again.** The fights behind Find Best, the Combat page and your plans
  were thrown away each time, so putting a card's prayers on and searching again could take over a minute. A prayer you have on
  doesn't change any simulated fight (each prays only its own setup's prayers), so the fights are kept: that search now answers at once.
- **Find Best offered a weaker prayer than the one you had on.** A quick hour of a slow fight read Powerful Strength 10% low, so
  Piercing Light with Strength won the card while your Piercing Light with Powerful Strength was better (14,442 against 13,249
  Strength XP an hour on a Spirit Stag).
- **Use This listed your own stance and prayers as changes,** and the card said your own setup was 20% better than itself.
- **The Simulation page could show the numbers of the stance you had before** after you changed stance in the game.
- **A card could promise 0 XP** (the best safe setup trained none of that skill): it now says none is safe yet.

## 0.3.1 · 2026-12-20 · Best Loadouts, Quests and Gold
### New
- **Find Best Loadouts, a card per style and stance.** The button sits beside the enemy's name. Each card is one skill a style trains
  (Melee: Attack, Strength, Defence; Ranged: Ranged, Defence; Magic: Magic, Defence), measured against what you wear now in that
  stance: XP an hour and the change, kills, lowest health and its main supply. Click one to compare it with your setup, then Use This
  or Plan It.
- **Plans fight in what Find Best finds.** For the fights a plan uses, and each combat skill's best few, Nova runs the same search as
  Find Best (gear, weapon, stance, spell, prayers, potions) in the background, and the plan can fight in the result. It pays for what
  that setup uses (Prayer Points, arrows, runes, potions), so a setup that burns Prayer Points or eats a lot is only taken when it's
  faster overall. Other fights close to the best get a quick try with prayers, and a full search when that comes close too, so a fight
  that only wins with prayers isn't missed. Dungeons are searched like any fight. A setup that fires ammo is also tried with the
  ammo you hold most of.
- **Dungeons are planned and geared like any fight.** Kills inside a dungeon count toward kill tasks: Mastery Guild tasks for a
  dungeon's boss (the Venom Queen, the King Black Dragon), quest kills and "kill N" goals plan the runs they need. Quest dungeons
  (Stonehopper Cave, the Abyssal Vault) are simulated and planned, with the gear their entry needs kept on.
- **Combat has a Slayer tab:** your tasks, the kills left, the time at your best safe fight, and Reroll. Click a task to open its fight.
- **Every way to make gold, ranked.** Best Ways and Automation › Gold list every spot and setting Nova can plan (the best 50 spots, the
  best fights and each skill's best), with a skill filter. An opened way lists everything it sells: each stage, what's sold on the
  way, nests and chests opened, rare drops at their average. The list is planned again every 30 minutes.
- **Agility techniques on the Skills page.** Pick Agility and its techniques sit under it. Pick one and the courses rank by its XP an
  hour, with the best course, the time to its next level, the obstacles you meet and what it opens, and Plan.
- **Simplified and Traditional Chinese (简体中文, 繁體中文)**, translated by LIN24420 and kaoru0429. Pick one under Settings › Language,
  or Nova follows the game's language. The Guide's own text can now be translated too.

### Improved
- **Hunting, Areas and Agility as lined-up tables.** A dungeon's waves end with its Whole Run (runs, XP, gold and food an hour, or how
  far you got). Enemies that only live in a dungeon read "In the dungeon run".
- **Drop Table column:** where an action rolls several loot tables (Thieving's common, rare and completion loot; Fishing's fish, junk
  and specials), Chances says which one each item comes from.
- **Rates an hour show their working:** hover a Per Hour on the Skills page for the sum (918 attempts × 51.3% success × 1.8% common
  loot × … = 38.1 Lockpicks).
- **A stuck upgrade doesn't stop your plan.** When a step of an optional upgrade can't be done, the run leaves that upgrade out and
  carries on, and Home asks for a bug report. A step your goal needs still stops the plan.
- **Report A Bug is easier to find:** red, and at the top of Plan and Settings too.
- **Find Best Loadout is more thorough.** It finds Ranged and Magic setups while you wear melee armour (Ranged on a Golbin: 10,000 XP an
  hour, was 66). Its top picks are checked over a longer fight, so a +11% prayer or food makes it in, and a setup as fast but clearly
  safer wins. Its prayers reach your loadout, and prayers that can't act in the fight are skipped.
- **Plans use your best gear from the bank** for every combat skill and in every area they open (a quest plan farmed bare-handed for
  3 days with an Iron Mallet in the bank, now 19 hours; Defence on Magic Cows 3,100 → 9,900 XP an hour with the sword you own).
- **Quest bosses get better gear tried on them:** your best gear from the bank, heavy hitters on armoured enemies, and short fights
  you eat through by hand, instead of days of training.
- **Gold ways count all they bring in:** nests and chests opened and sold (Yew Tree 36.9k GP/H, was 26.8k), whole chains (cooked Whale
  188k, was 80k) and rare drops. Small gold goals stop at the goal (500k by cooked Whale 3h 4m, was 5h 57m).
- **Plans for account progress pick upgrades that really save time** (Thieving +10 levels about a third faster, Hunting and Mining a quarter).
- **Less memory churn while idle.**

### Fixed
- **Quests:** The Path to Melvor, Rocky Rumble and Dungeon Breakout plan through. Pointy Preparation's first steps take seconds, not
  hours (your own bow and arrows). A single craft gets its whole recipe (Stonehopper Gloves wanted 25 Mithril Bars, the plan had 24).
  No re-plan for gloves the plan puts on itself. A quest boss you can't beat yet names its enemy, so gear gets tried on it (#36).
- **A guild task step ends on the game's own count (#35):** doubled catches stopped "catch 4,000 fish" at 3,998.
- **Fishing for a special catch uses the bait that helps it** (Glowfin Bait for Lemon Chests) (#37). Fishing steps don't stall on a
  bait the game won't take off.
- **Gold (#34):** Glowing Rift lists its best setup, a chest key in your bank counts, and gold ways read Ready or Needs Training by
  their own plan.
- **Find Best's style cards are of their style**, and a fight with no kill says why ("only Ranged can hurt it", "the area is dark").
- **Fights:** food switches before it runs out, a fight with throwing hammers doesn't go on bare-handed when they run out, "Fight
  with" holds for Slayer tasks, safety checks count armour the way the game does, and each enemy's simulation starts without the
  last enemy's effects.
- **Plans don't buy a shop upgrade just to use an equally good recipe** (The Path to Melvor bought the Quality Hopper for 2,500
  Mithril Bars).
- **Items used up per action:** the Rabbit Oven Mitts and 11 potions and tools are used once per action, not 2-3 times, and items
  used up only sometimes (Seaweed, Soot: 10% of items gained) say so.
- **Several seeds from one Thieving stall don't take a run each.** Agility plans count every technique's Difficulty Met bonus.
- **Find My Next Three shows it's working** when you ask again (#33).
- **Upgrades:** ones got inside another's chain are ready when bought, one moved after your goal still unlocks, and notes say what
  an upgrade really does.
- **Translations:** a line may leave out the English plural `{1}` (no more stray "s"), and the Guide's table headers translate
  (#38, #39).
- **Layout:** Home and Hunting fit the narrowest window, Home's plan strip fits long plans, number boxes fit their numbers, a rate's hover stays on Hunting, the Bank's
  next space names an item cost, and the Compendium counts the game's 17 quests.

## 0.3.0 · 2026-12-19 · Living Themes, Gold and Safer Fights
### New
- **Living themes** (Settings › Theme): Nova (a black hole, a galaxy and drifting stars), Glass (frosted panels over drifting colour),
  Haven (sunset over hills and a lake), Aurora (northern lights over mountains), Forge (embers rising from a furnace glow), Gilded
  (a slow gold sunburst) and Command (a neon city in the rain). Sections, cards and bars are frosted over the scene, each look has its own hover light and display face, and a goal reached plays a burst.
  Motion (under Theme): Full, Gentle or Still (a still picture, the lightest). The look you know is now called Nova Classic and stays the default.
- **Food, prayers, toolbelt and auto-eat as slots** on Combat › Fights & Loadouts and Simulation: under your gear, on the game's own tiles.
  Click one to see every option for it, each simulated on the fight with only that slot changed, then pick one like an item. Things you
  don't have yet (an auto-eat tier you haven't bought, a better food) show as what-ifs: Plan gets them.
- **What Makes It Safe:** for a fight that isn't safe, the single changes that would make it safe (a food, a prayer, a toolbelt item,
  the next auto-eat tier, a few more Hitpoints or Defence levels), each simulated, with Try. A slim strip on Fights, the full card on Simulation.
- **Combat Simulation tries anything:** full lists for every slot, things you don't own as what-ifs, undo per change (the × on its pill),
  locked slots, and the enemy picked on Fights carries over.
- **Guide stat pages:** each skill opens into Overview, Stats and Actions. Every stat a skill's actions use has its own page, read from the game.
- **Gold Runs panel** (Best Ways › Gold, Automation › Gold): what gold runs use apart from plans, with Let Nova Choose.
### Improved
- **Shop filters by status:** a chip each for Can Buy, Too Costly, Locked and Bought hides or shows those purchases, and Nova remembers it,
  so you can browse everything except what you've bought (hidden to start). Above them, how much of the shop you own.
- **Bank and Shop lists shade every other row**, like the tables elsewhere.
- **Calmer orange buttons** on every theme: a softer orange and a smaller glow.
- **Best Ways › Gold lists the best ways to make gold over a long run**, not ways to make one amount: Net GP/H once running, the training
  first, all loot (rare drops at their average), every skill's best method, methods behind a guild rank. Rows open into a stacked panel:
  where the gold comes from, the other ways at that spot (bait and priority fish), selling or making, what it takes. Prayer Points work the same way.
- **Find Best Loadout tries your toolbelt**: each combat toolbelt slot in turn, from everything you own that fits it (a player's Desert
  Hat on Sand Nomad Mage: 78 kills an hour instead of 59, never tried before).
- **Opening Combat no longer starts upgrade tests**; Upgrades has a Test Upgrades button for when you want them.
- **Quicker gear tests on short climbs:** a plan's combat climb of a day or less only tries gear it can wear on the way (Defence 35 → 46:
  958 simulations instead of 3,160).
- **No more +% on every gear slot**: a slot shows a +% only once you change it, and then it's what your change did.
- **Narrow windows:** Best Ways stacks its side column under the list, and the Compendium's tabs turn compact, so nothing runs past the edge.
- **Your loadout shows whole on Combat:** on Fights & Loadouts and Simulation the filters sit over the fights and details, so your gear
  column starts at the top with food, prayers and toolbelt in view.
### Fixed
- Equip on Fights & Loadouts no longer turns off the prayers you pray.
- **A plan's food is what your fights eat.** A plan that made Strawberry Cakes for a fight said so, but the fight ate the food you had
  picked: the plan's food went only to Thieving's and Agility's slots. It now goes in Combat's too (when it heals at least as much as yours).
- **Nova keeps a priority fish when it trains Fishing.** It used to turn your priority fish off on every Fishing step. A priority fish never
  changes XP or time, only what you catch, so with Skilled Angler a plan now trains with the priority fish worth most (Raw Whale at Deep Blue).
- **A paused plan stays paused when you restart.** Starting an action yourself pauses your plan; after a restart the plan used to carry on
  through the closed time and take the game back from you. Now it waits for Resume on the Plan tab.
- **Slayer task goals fight the task you have.** "Complete 10 tasks from Hans" used to wait on every task but one kind ("Step 2 waits for a
  Slayer task"). The plan now fights your current task first (or rerolls it when it's much slower and you have the coins), then the rest.
- **Advance my account wears what it gets.** It farmed gear like Beekeeper Coveralls and left it in the bank. Its plan now ends by putting it on.
- **Offline, Nova makes up what a step comes up short of.** A plan a little short (2 Stone, a Silver Bar, Thieving's food, nest seeds) used
  to stop for the rest of the night. Now it makes the rest again the way the plan did (fish and cook more food, chop and open more nests)
  and carries on. A crop or a fight's drop still waits for you.
- **An action you start while a plan waits stays yours.** Autopilot's filler, working ahead and the offline fallback leave it alone, and the
  plan pauses when its wait ends instead of taking the game back.
- **Nova puts your settings back when a plan ends:** priority fish, fishing and Hunting bait, and reward modes like the Anvil's.
- **Crops survive a restart.** A plan picked up at launch keeps its growing and queued crops and its compost.
- **Fresh Runecrafting plans no longer stop at step 1.** A guild rank needed to train a skill no longer takes a task that needs that training.
- **A plan with many goals fits.** The strip under the game and the widgets show its first two goals and "+ N more" (the whole list
  on hover); a long list used to stretch the strip across the screen.
- An empty offhand after a two-handed weapon no longer stops a simulation ("couldn't be put on").
- A style's first gear tier also tries the easiest enemies at its level (a Magic 3 climb could miss its wand).

## 0.2.3 · 2026-12-18 · Languages, Guild Tasks and Smoother Max
### New
- **Grow for / Stock for: Guild Tasks** on Automation › Farming and Ranching (issue #29): plots grow and enclosures stock what earns your open
  Mastery Guild tasks the most points an hour, such as the crop closest to its "Find ×N" or a tree's first harvest. With no task left, by XP.
- **Languages** (issue #28): Settings › Language. Nova follows the game's language when there's a translation for it. Translations are
  made by players: copy `mods\Nova\lang\en.json` (every line Nova shows) to your language's code, translate, and send it in (see
  Translations on Nova's GitHub page). Item, skill and place names already come from the game in its language, and now follow it when you switch
  (the game added Simplified and Traditional Chinese in alpha.6).

### Improved
- **Fights & Loadouts:** a slot the best gear you own leaves empty shows Off and what you wear there now. Armour costs the other
  styles accuracy (an Iron Platebody −30 Ranged and Magic accuracy), so an easy fight can be faster without it.
- **Swapping food** no longer re-simulates fights where you never ate and never died: they are the same fight with any plain food
  (a food with bonuses still re-checks them).
- **Bug reports** include where the last gear tests' time went.
- **Planning uses less memory:** about 10% less memory allocated and 3% less CPU on long plans (most with fishing), with the same plans.

### Fixed
- **Training a combat style you've never used.** With Magic at 3 beside strong melee, a Magic plan could stop at "No way to train Magic
  at level 3 yet": the wand was only tried on the enemies you fight now, which it couldn't kill. A style you don't train yet now gets
  its own gear tried on enemies at its level (Magic 3 → 28: blocked → about 16 hours).
- **The Compendium fits a narrow window.** Its title and nine tabs ran past the right edge of the smallest window, cutting off the close
  button. When the line doesn't fit, the page title now steps aside (the lit tabs still name the page).
- **Gear tests with a full bank.** With every bank slot used, the fight copies couldn't swap gear, so a round of upgrade tests
  kept everything and could take hours. The copies now set plain materials aside in their own bank first (your bank isn't touched).
- **Slayer tasks from a master.** Purchases that ask for tasks from one Slayer master (Copper Slayer Permit: 5 from Satsgar) and
  other count requirements (Harvest Farm ×10) are planned, and ones the game already counts as done are skipped. A goal can be
  "Complete 5 Slayer tasks from Satsgar", and it counts down as you finish them.
- **"No way to train Defence" with a dagger.** When your weapon has no stance for a skill a plan needs (no Block on daggers and
  spears, no melee on bows), Nova now tries a weapon that has one even with Gear Tests on When I Ask, and the step says what's missing.
- **Frame drops on Max fight simulation.** On PCs with many cores, Max ran so many game copies that the game kept pausing to clean
  up memory (one report: paused most of the time, 9 fps). Past about three workers the game's memory clean-up is the limit, so more
  only add pauses. Simulation now hands back workers while that happens (tested: just as many fights a minute, half the pauses) and
  takes them again once it eases; the Combat status shows "N of M threads" meanwhile. Nova also no longer pauses the game to hand memory back when
  your PC has plenty free.
- **Performance window:** names memory clean-up when that's what drops your frames, instead of blaming Nova's screens.
- **No false "memory leak" warning** on Max (issue #31): fight copies waiting for the game's memory clean-up were counted as held. A
  copy now counts only when it's still in memory five minutes after Nova let it go.
- **Time Savers in a narrow window:** a row wider than the window (an In Your Bank badge) kept the page in its wide layout, cut off
  at the side. It now switches to the narrow layout by the window's width.

## 0.2.2 · 2026-12-17 · Planning fix
### Fixed
- **"Planning failed" with a fishing bait or priority fish selected.** Plans that weighed fishing upgrades on the way (often
  Herblore, Runecrafting guild ranks or anything needing gold) could fail with "a concurrent update was performed", "value cannot
  be null" or "GoldPieces was not present". Plans now finish as they should.

## 0.2.1 · 2026-12-17 · Bank Items and Gold
### New
- **Bank Items** (Plan › How Nova Plans): Use Freely, At Gold Value or Keep. Use Freely plans with what's in your bank as if it were
  free; At Gold Value counts each item at what it sells for; Keep leaves your stock alone. Fastest plans start on Use Freely, Advance
  plans on At Gold Value, and each remembers your pick. A plan that uses an hour or more of gold's worth of your items says so, with
  the items on hover and a button to plan At Gold Value instead.
- **Select several and plan them together.** Compendium › Items and Masteries › All Tasks have Select: tick rows, then Plan N adds
  them all as goals, in the order you ticked them.
- **Skills › Loadout: Suggest.** What I Own, Within Reach and Best Overall fill the loadout in one click, each with what it gains and
  what's left to get; every piece says Owned or how long it takes to get. Reset puts it back to what you wear.

### Improved
- **Gold methods reworked.** Fishing counts bait and priority fish (with the Skilled Angler rank) for every area; methods that need a
  rare item (Golden Fallen Star and the like) are only used when you pick them; every row on the Gold view is a real plan, with what it
  costs an hour, its stages and XP, and what your bank can turn into gold right now.
- **Plans use stock behind a recipe too** (ore in the bank counts for bars you'd smelt), and recipes behind an Astrology node or guild
  rank you own can be trained on.
- **A wait for a harvest isn't idle time any more.** When a step waits for bees, crops or animals, the plan works on one of its
  next steps meanwhile and takes the harvest as soon as it's in. Buying something a harvest pays for waits for it the same way,
  instead of stopping the plan.
- **"Mine" goal order holds.** A later goal that is also an upgrade (a guild rank, a tool) is no longer done first as a detour.
- **Re-plan on the plan that's going updates it.** Always and Never in the Upgrades list, then Re-plan, now change the running plan
  directly (it used to make a separate plan you had to start, so the running one kept its old picks).
- **Fight checks wait for your gear to settle.** After a gear change Nova waits 30 seconds (with a countdown and Check Now) before
  checking fights, so trying a few pieces doesn't start a check for each.
- **Gear you pick up on the way gets put on early.** An item a plan's other upgrades drop for you (Bandit Gloves while thieving
  for a guild task) is now tried first, where it speeds up everything after it: a Thieving +10 Account Progress plan went from 2 days
  to 1 day 11 hours with more lasting upgrades.
- **Account Rules** has a new layout: styles as cards, skills in three columns with switches, gold and items at the bottom.
- **Back to Running Plan.** Looking at another plan while one goes says so, with a button back; Home's Open Plan shows the run.

### Fixed
- **Never on a potion you own sticks.** It's listed twice (the normal one and "your N"), and Never only covered the one you clicked.
- **Time Savers no longer lists a tool you already have** in your bank: it says In Your Bank, put it in its toolbelt slot.
- **A plan waiting for Beeswax (or any harvest) to buy something** no longer stops with "re-planning failed".
- **Fight results stay right after gear changes in a long session:** a fight check could be recorded for gear you weren't wearing.
- **Plans come out the same on a busy PC:** how fast your computer was could change which upgrades a plan weighed.
- **See Every Upgrade while a plan runs** no longer loses the running plan or cancels its re-plan (issue #25).
- **Gold methods say what they need.** A method behind an Astrology node or guild rank (the Sacrificial Anvil needs Iridan Major 1)
  now names it, Autopilot no longer picks one you can't use yet to make gold, and its row shows its own gold, not a side step's.
- **Material sets** on an item's page list the pieces of the same tier (issue #26).
- **Catalysts and other used-up toolbelt items** go on with as many as the plan uses (plus a few spare), not your whole bank
  stack, so the rest is still there for anything else that needs it (Mealworms eat Spikemoss Leaf too).

## 0.2.0 · 2026-12-16 · Each Character Its Own Nova
### New
- **Each character has its own Nova settings.** Plan options, Pause All, Offline Progress, No Spoilers and the first-plan check are
  kept per character, so turning something on for one never carries over to another, and a new save starts Nova fresh. Characters
  you already used keep the settings you had. Your theme, keys, notifications and fight simulation speed stay the same everywhere.
- **Planner Mode** (Settings › This Character): Nova only plans and tracks for this character, as the Nova Planner download does.
  Run, Autopilot, the Automation helpers and offline turns are off for it, and Track Plan follows you as you play. Handy when you
  play one character yourself and let Nova run another. Turning it on stops a running plan; off again, everything is as you left it.
- **Pray with spare points** (Plan › How Nova Plans › Prayer). Off by default. When on, fights that don't need a prayer pray anyway
  with the Prayer Points your plan doesn't need, for the Prayer XP. Nova picks the prayer that gives the most XP per point (one the
  fight never pays for comes first), never makes points for it, and stops praying when only the plan's own points are left.

### Improved
- **Ready for game update 0.11.9.** Fights keep going through offline progress again (the game moved its fight music), and adding
  a bank tab stops cleanly at the game's new limit of 50 tabs (older Nova versions show an error there on 0.11.9).
- **Game updates keep your fight results.** After an update Nova used to throw away every simulated fight, so combat plans could
  wait a long time for them all to be checked again. It now keeps the ones whose enemy, area and gear the update didn't change and
  plans with them meanwhile; each is simulated again on the new version before Nova fights it.
- **Ranching enclosures skip the tiers you don't need.** The game lets you build any tier on an empty land, or upgrade straight to any
  higher tier, paying that tier's price alone. Nova now plans and buys enclosures that way instead of buying every tier on the way
  (Cows & Sheep Pasture VII no longer buys Pastures I to VI first). The Ranching helper does the same, and Skills › Ranching ›
  Enclosures has Plan It on every tier above yours.
- **New page heads.** Every page has a title band with its tabs on it (Home, Plan, Compendium, Combat, Skills, Bank, Settings), so
  you see at once where you are and what else the page holds.
- **A shorter tour** that never stalls: only steps that are always there, tabs and helpers open as you go, and Settings has its own.
- **Best Ways:** a way your bank already covers says Ready Now instead of an hourly rate, and Prayer's best way shows Points an hour.
- **Quest items say so.** An item you can only get during a quest step says which quest and step under
  its name, with Open Quest, and a recipe the game shows only during a quest says "Quest only". Quest steps in requirements are
  numbered from 1, as on the Quests page (the game's own text counts from 0).

### Fixed
- **A running plan no longer turns much slower right after it puts on new gear.** The new gear meant new fights to simulate, and a
  re-plan could come before they were in and pick a slow fight (one case went from 14 minutes to an hour). Nova now keeps the running
  plan while those fights are simulated and looks again a couple of minutes later.
- **A combat plan made right after you change gear or prayers waits for its fights.** It could read "No way to train Ranged yet"
  before the fights for the new setup were checked; it now says fights are being simulated and re-plans when they're in.
- **A fight that runs out of ammo, runes or its planned prayer now stops and re-plans.** The game doesn't stop the fight: it skips
  your attacks (or turns the prayer off) while the enemy keeps hitting. Nova now stops it and plans the supplies first.
- **A re-plan onto the fight you're already in now changes your gear.** When fight checks finished mid-fight and the plan picked
  better gear for the same enemy, Nova kept fighting in the old gear. It now puts the new gear on without leaving the fight.
- **A slow Slayer task no longer holds up another skill.** A Magic or Ranged plan on a master's tasks could start with a slow task
  it couldn't reroll (and make thousands of runes for it); it now trains on other fights and says why.
- **Time Savers no longer shows old numbers** after a level-up while it was working them out.
- **Guild tasks read right after switching character** (the items a task wants were kept from the first character).
- **Ammo and thrown weapons you wear count as supplies** on the Combat page: a fight said "none left" with a stack worn and none
  in the bank.
- **Ranching plans skip animals whose Slayer task you can't do yet:** a plan for Ranching 70 and up could pick the Wolf, then
  block on "Complete 1 Wolf Slayer Task" when the only safe Wolf fights needed eating by hand. It trains another animal instead.
- **Plan Library fits narrow windows:** a long plan name wraps or shortens (hover shows it whole) instead of pushing the page wider.

### Known issues
- **Game 0.11.9 needs Melvor Mod Loader 0.3.2.** With 0.3.1 the game closes right after it starts on 0.11.9, before any mod
  loads. Update the loader first; Nova itself is ready for 0.11.9.
- **Magic from very low levels** plans slowly: below about Magic 20, Nova tries magic gear only on the enemies the melee climb uses,
  so it can pick a slow fight (Magic 3 → 28 can show days). Combat is still marked work in progress.

## 0.1.1 · 2026-12-14 · Your Saved Gold Stays Put
### Fixed
- **"Spend only gold Nova earns" now holds after a re-plan.** It kept your gold only in the plan a run started with; a re-plan
  (turning the setting on mid-run, a new upgrade, a fight check) could spend it on an upgrade. Every re-plan now keeps the gold
  you had when the run started. Account Rules' gold checkboxes also save the moment you tick them, as on Automation › Gold.
  The window before your first plan now has the gold rules too: whether plans may spend the gold in your bank, and whether they
  may sell spare gear.
- **Guild "Skip steps" and "Preserve" tasks use the Sacrificial Anvil** like the Create Recipe tasks do. The game counts
  skipped steps and kept ingredients on Anvil crafts too, so you get gold and a little more XP instead of a bank full of
  Stone Platebodies.

### Improved
- **Plans work on your Mastery Guild tasks along the way.** Under Account Progress (Plan page › How Nova Plans › Guild Tasks: Along
  The Way, on by default), training may pick a slightly slower recipe whose actions also count for your open guild tasks, and its
  ingredients' tasks too. The step says which task. Only If Not Slower keeps to the fastest recipe.
- **Guild tasks on the Bank and Gold pages.** The bank has a "Used by Guild Tasks" view: what your open tasks use up, wear or need
  as an ingredient (hover for the tasks and their progress), and selling one from Nova asks first. Gold methods that work on a task
  have a Guild Task badge; Auto takes one within 10% of the best, and Prefer Guild Tasks takes the best of them outright.
- **Search finds items by their bonuses.** Type lifesteal, "chance to bleed" or "ignore burn" in the Compendium, Ctrl+S or the
  Items list for every item that gives it, with the bonus shown on its row. Weapons are found by their special attacks too: a
  weapon's page now says what its special can leave on the enemy ("15% chance to apply Bleed").
- **Skills has three tabs: Overview, Actions and Loadout.** The overview sums up your loadout (now, with your picks, with
  upgrades). The Loadout lists each slot in a row (click one for its items) and the shop, Astrology and Mastery Guild upgrades
  you don't have yet, measured on your rates: Include one to see the loadout with it. Hover Now for what it already counts.
- **Nova opens on the page you left**, after a restart too: the bottom bar button and the key take you back to where you were.
- **Compendium › Time Savers.** Every lasting upgrade you don't have yet (shop, Astrology, Mastery Guild, gear) with the training
  time it saves, what it takes to get, and the net. Pick a skill on the side for its own numbers, count to 99, the next ten levels or
  100 hours of training, and hover a row for how it's worked out. Plan adds it to your plan.
- **A game update no longer pauses Nova.** When the game changes something this Nova wasn't built for, Home and Automation show a
  warning (red when a newer Nova is needed) and Nova keeps going. Got It puts the warning away; Pause All still stops everything.

## 0.1.0 · 2026-12-13 · Beta: Your Own Keys, Bank Views and Steadier Plans
### New
- **Nova is in beta.** For this release, a hands-off overnight run with offline time and restarts, and plans and runs on a modest
  PC setup, were tested on a real account. From here new features wait while your reports get fixed.
- **Change Nova's keys.** Settings → Keys is redone: each key with what it does, drawn as keycaps. Click one and press the new key
  (Esc cancels, Backspace turns it off, ↺ puts it back). Open Nova, Search, Plan What's Under the Mouse, the Desktop Widget and
  the Quick Calculator can all be changed, and Nova won't let two of them share a key.
- **A check of how Nova works for you, before your first plan.** The first time you press Plan It, Nova shows the settings that
  decide how hard it works your PC (fight simulation speed, what happens when memory runs low, gear tests) and how plans are made
  (optimise for, effort, risk, Astrology nodes), with what each does on this PC. Change any, then Plan It With These. It shows
  once; Settings › General › Plan Setup opens it again.
- **Your own goal order.** With several goals, drag one by its ≡ to put it earlier or later. The goal list's Order switches to
  Mine: Nova plans the goals top to bottom as you listed them (still sharing what one makes with the next), and the plan says what
  its fastest order would have saved. Fastest goes back to Nova trying every order.
- **Bank views: Map, Flow, Worth over time, Plan needs.** Beside the bank's list. **Map** draws what's shown as tiles, each
  stack as big as what it sells for (or, with Count, as how many you have), grouped by tab, by the skill that makes it, by kind,
  or by plan use (what your plan uses, what nothing uses, what's locked). Hover, click and right-click work as on the list.
  **Flow** shows what came into the bank over the last 10 minutes, hour or day and where it went: bands from skills, fight drops
  and sales into the bank, and out to the skills that used it, food eaten and sales. A crop harvested while you fish counts as
  Farming. Hover a band for its items. **Worth over time** charts your bank's worth (items and gold) over a day, a week, a month
  or all time, with the plans you started and finished marked. Nova records it every 10 minutes while it runs. **Plan needs**
  lists what your running plan still uses from the bank: what you have of each, and which step makes or buys the rest.
### Improved
- **The Plan sidebar has the new look.** The plan's ring beside the goal, time left, when it's done and the step in one strip,
  where the time goes with your pace so far (on pace, ahead or behind), the step now with its progress against the plan, and the
  skill you're working on faded into the corner. When the plan waits for your Astrology node picks, the sidebar asks for them,
  with Choose Nodes and Pick For Me. Detours say how much time they save.
- **The desktop widget matches Home:** the same card colour and light, with the skill you're working on faded in on the right.
- **Organize Bank and Tabs puts each tab in a sensible order:** the way the skill lists things (ores, then gems; bars, then the
  arrowtips and javelin heads made from them; logs, then what trees drop), not by gold value. Seeds go to Farming & Herbs, and
  bones sit together in Drops & Treasure.
- **The bank's layout lock and Share or Import a Layout are at the top of the right column.** The lock is a pill you click; when
  locked it says what it stops (changes by hand) and what still happens (new items still go to their tab and get sorted in).
- **Auto-sort shows on the Organize button:** a slowly turning arrow while the game sorts new items into place. Organize's choices
  now say what each does, and organizing works with the layout locked (Nova locks it again after).
- **Mastery Guild fight tasks count the fights an upgrade gives.** A task measured in simulated fights (evade attacks, big single
  hits, wards, effects) now counts every fight that advances it, including the fights a gear upgrade makes possible. A task only
  an upgrade's fights advance is now plannable, so a blocked rank can be planned through getting that upgrade.
- **Farming compost per plot type, beside the crop.** Automation › Farming › Your crops now has a Compost column next to Crop, for
  each plot type and each single plot: No compost, Most I have, or a compost. Each list holds only the composts that boost that
  plot type; hover one for its bonus. Your old compost setting is where every type starts. Water crops and the compost stock moved
  into the same section.
- **Light simulation is quiet for plans too.** On Light, making a plan also uses one thread (it used up to half your CPU's
  threads), so a laptop's fans stay down. Plans take a little longer to make; Full and Max are unchanged.
- **A fight's food from your bank is one line.** The foods a fight eats from your bank show as one row inside the fight's step
  group ("9 Cheeseburger, 35 Cherry Pie, 282 Sea Bream … heals 172,324 HP") instead of a group each.
- **Autopilot keeps working while your plan waits for your Astrology node picks.** With "Fill your plan's waits" on, a plan paused
  to ask which nodes to unlock no longer leaves your character idle until you answer: Autopilot runs the first entry on its list
  that fits, and the plan carries on once you confirm. Something you start yourself is left alone.
- **A fifth simulation speed.** Fight simulation now has Off, Light, Standard, Full and Max. Standard is what Full used to be (a
  few threads, where Nova starts; if you had Full picked, you are on Standard now). The new Full uses half your PC's threads, a
  middle step between Standard and Max for PCs with many cores.
- **Your plan doesn't keep swapping its picks.** When new fight results or a level-up re-plan a running plan, Nova now keeps the
  upgrades it already picked unless a change saves a clear margin (2% of the time left). Small re-pricings used to swap an upgrade
  in and out several times in an hour.
- **Re-plans keep to the Astrology nodes you chose.** With Astrology Nodes on Ask Me, a re-plan Nova makes by itself no longer
  adds nodes you haven't picked (a plan used to stop at them hours later and wait for you). Home tells you when it left a faster
  node out, and Re-plan & Choose plans it in and lets you pick its nodes right away.
### Fixed
- The bank's Lock Layout button now unlocks again, and its words change with it.
- Right-clicking another item while the bank's menu is open moves the menu there on the first click.
- **A step that runs out of something a background step is still making now waits for it** (issue #19). Sushi Rice running out of
  the Grain Mill's grain partway used to re-plan, and the new plan could drop the sushi it was for. Now the step waits for the
  next grain and carries on, as the plan's timing already assumed. Autopilot fills the wait with training from your list when
  "fill waits" is on.
- **A purchase that needs a level a growing crop will bring now waits for the harvest.** Greener Fields I (Farming 33) right after
  a crop that gives that level used to fail, re-plan four times and pause.
- **Plans with a Grain Mill step keep going through offline time.** Nova runs the mill in its offline turns like Farming, but the
  Plan page and Autopilot still said such plans stop there, so Autopilot skipped them.
- **Bonus food you already have counts while it lasts.** After a re-plan, leftover sushi was priced as if its Stealth didn't
  apply. Now Nova can plan "while your N last": the bonus for the share of the step that stock covers, the plain rate after that.
- **Studying a constellation for a node now studies.** A plan that needed more knowledge before unlocking an Astrology node
  skipped the study step as already done, so the unlock failed and the plan paused after four re-plans.
- **Gold goals no longer re-plan in a loop** (issue #21). A plan for gold read the gold you already had as 0, so its gold steps
  counted as done at once, the run said "step 5 of 4", and Autopilot planned the same thing again every few seconds. Gold and
  other currencies now count from what you hold when the plan starts.
- **A chest key you have equipped counts as yours** (issue #23). With the Thug Chest Key on your Thieving toolbelt, a plan for the
  Locked Thug Chest set out to make the key again from Thug Chief halves. Single items on a toolbelt that nothing uses up now
  count as owned, as stacks already did.
- **No needless re-plan after you restart the game.** A step that was mostly done when you closed the game looked quick when it
  finished after you came back, so Nova re-planned the rest for no reason.
- **A debuff from an enemy no longer counts as a change of gear.** Being Ensnared mid-fight made Nova think your gear had changed,
  re-check every fight and re-plan, sometimes several times in a few minutes, swapping detours in and out. Effects on you from a
  fight are now left out.
- **Bait works with trapless hunting.** Once you can hunt an animal without a trap, plans couldn't use bait on it. Now a bait step
  sets the trap and bait (turning trapless off) and counts the trap as an input.
- **Quests that need another combat style plan again after a level-up brings stronger weapons into reach.** At Ranged 15, Nova
  tried only the strongest Ranged weapon a few levels away (an Iron 2H Crossbow), found no bolts you could use yet, and dropped
  Ranged altogether, so Pointy Preparation's Archery Targets read "no safe fight". Now it picks a weapon you can wear now with
  ammo you can get (an Oak Bow with Copper Arrows).
- **The fight check counts enemies, not their variants.** "Fight check done: 111 enemies are safe" counted each stance and gear
  variant of an enemy; it now says 21, as Home does.
- **Watch on an item opens Settings on the Notifications tab with that tab lit;** the tab pills stayed on General.
- **A Mastery Guild rank plan with a free pick-up after it ends with the rank.** When Nova moved an upgrade that saves nothing to
  after the goal, the plan's end lost the rank, so a goal after it in the same plan would have worked for the rank again.
### Known issues
- **Chance goals** (pets, rare drops) are planned by what you'd expect to get, so a real run can take longer or shorter.
- **Mastery Guild ranks** that need Slayer-task or chance tasks say how many points short a plan falls.
- **Combat gear is simulated a few tiers ahead,** so a long climb or a Slayer-coin grind is priced on the last tier; re-plans find
  more as you level.
- **Combat Utility items** are used only in slots you've unlocked.
- **A sale made while getting an upgrade and made again after it isn't repaired** (a few minutes in long plans).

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
