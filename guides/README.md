# Nova's guides

These are the guides on Nova's **Account & Game Guides** tab. Each one is a Markdown file. Nova reads them when the game starts, shows them with icons, links and your own progress, and marks parts that may be out of date after a game update.

**Suggestions, not rules.** These guides are made from a mix of game data, community guides and AI. They can change, and they aren't necessarily the best way to play. Nova says so at the top of each one.

| | |
| --- | --- |
| **[Write and share a guide](writing/README.md)** | Step by step, with pictures: write in the game, share it, send it in. No git needed |
| **[Community guides](community/README.md)** | Guides by players, to copy into your Nova |
| **[The format](format/README.md)** | For mods and websites that want to read or write guides |

The rest of this page is for sending in a change to one of Nova's own, and the reference for every kind of line.

## Send a change

1. Edit a file here, or add a new one. Name a new file in small letters and dashes, like `my-first-dragon.md`.
2. Look at it in the game first: on **Your Guides**, press **New Guide** to write it there with a preview, or put your file in `mods\Nova\guides\mine` in your game folder. **Share Check** lists what to change before it can ship, line by line.
3. Open a pull request, or [send it with the form](https://github.com/Xmitty/melvor2-nova/issues/new?template=guide.yml). Say what's better now, and how you know. A plan, a test or a screenshot helps.
4. We check it against the game and tell you what to change, line by line. We may ask, shorten or say no.

By sending a change you agree that it may ship with Nova. Please write it in your own words: no text copied from other guides or wikis.

### What we check

These have to be right before it ships:

- **The head** has a `title`, a `by`, a `place` and a `help` line. A skill has one guide, and the fighting skills have one together: send changes to the one that's there.
- **Every link, number and goal** can be read from the game. A link says what it opens.
- **Nothing that Nova leaves out:** web addresses, pictures, HTML, and characters nobody can see.
- **It speaks to every player.** It says what a plan holds or what you do, not what Nova does for you.

These make it better:

- Numbers the game knows are read from it, not typed.
- Things of the game are links. A link opens the thing, and has the right name in every language.
- Lines stay under 500 letters, and sentences under 45 words.
- "The only", "the best" and "the fastest" come with a `{rests on …}` line, because the next update may change them.
- Tasks tick by themselves.

## How a file looks

You can write all of this in the game: type `/`, `[` or `{` and pick from the list.

```
---
title: Mining
summary: One line about it.
about: Mining
place: skill
with: Smithing
by: Your name
help: my own plans, the wiki
game: 0.11.9
---
A first paragraph: what this is for.

## Levels That Change Things

- {at Coal} **[Coal](Coal), and with it Steel.** Stockpile it now.

## While You Train

- Save [Coal](Coal). A [Dawnsteel Bar](DawnsteelBar) takes {Coal in ArtisanRecipe/DawnsteelBar}.

## Good Goals

1. [ ] **Get your first tool.** What it does for you. {goal Mining 25, buy SteelPickaxeHead}

> Something to know first.

{rests on SteelPickaxeHead, IronOre}
```

### The head

| Line | What it is |
| --- | --- |
| `title`, `summary`, `by` | Its name, one line about it, and who wrote it |
| `help` | What helped you write it: your own tests, plans, the wiki, an AI. Write `none` if nothing did. Players see it with your name, at the top of the guide |
| `game` | The version of the game you wrote it on |
| `about` | The skill or thing it's about (its picture) |
| `place` | `account`, `stage`, `astrology`, `skill` or `guides`. Your own guides are always under Your Guides |
| `order` | Where it stands in its list |
| `from` | Only for a stage: the level most skills have when it begins |
| `with` | Only for a skill: the skill it lives off, or trains side by side with. When that one falls five levels behind, the page says so. Leave it out for a skill that only uses what this one makes |

### Names

Write a thing as `[its name](its id)`. The id is the game's own: usually the name without spaces, as in `[Dawnsteel Bar](DawnsteelBar)`. When two things share an id, put the kind in front: `[Oak Trees](WoodcuttingRecipe/OakTree)`. The words may be your own, but not the name of something else:
Nova points out a link that says one thing and opens another. Link another guide with `[Astrology](guide:astrology)`, or one part of it with `(guide:astrology#the-order)`. Nova's own lists are `(page:best-gold)`, `(page:best-food)`, `(page:best-prayer)` and `(page:time-savers)`:
the list shows your part under In the Guides.

### Numbers from the game

Don't type a number the game knows. Write it like this, and it stays right:

| Write | You get |
| --- | --- |
| `{Coal in ArtisanRecipe/DawnsteelBar}` | How many it takes |
| `{HarvestFarm in CopperSlayerPermit}`, `{Golbin in Fletching}` | How many of something it asks for first: clears, tasks, kills, laps |
| `{Fishing in MQ3}`, `{Hunting in BlackFangCamoHat}` | The level it asks for in a skill, also to wear it |
| `{GoldPieces from MQ5, MQ6}` | What quests give, added up |
| `{level of DawnsteelBar}`, `{level of Thieving}` | The level it opens at, also a skill |
| `{price of AutoEat2}`, `{sale of WillowLog}` | What it costs, what it sells for |
| `{effect of JourneymanChef}` | What it gives |
| `{rate of YewBow}`, `{xp of YewBow}` | XP a second before bonuses at the level it opens, XP each time |
| `{rate of CookingRecipe/Lobster at 60}` | The same at another level, or `at` a thing: the level that opens. Only Cooking gets quicker with levels alone |
| `{chance of MapToDenseCave from BlackstoneGolem}` | The drop chance |
| `{success of CookingRecipe/Shark at 88}` | How often a dish or a pocket succeeds at that level, with nothing else |
| `{hit of Climb7}`, `{hit of Citizen}` | The hardest hit on an Agility course, or from a target in Thieving |
| `{difficulty of Climb7}` | A course's hardest obstacle |
| `{knowledge for 4 nodes}`, `{time for 4 nodes}` | The knowledge those nodes take in all, and the study time. The same in every constellation |
| `{time to Woodcutting 25}`, `{time to Iridan}` | The time from level 1 to that level |
| `{time of FarmingRecipe/Potato}` | How long one takes |
| `{share of level 55}` | How much of a 99 that is |
| `{your Strength}` | The reader's own level |

XP a second counts what fails (a burnt dish, an animal that got away). Farming, Herblore, Thieving, Agility and Ranching have no such number: it hangs on things the game doesn't tell. Times are worked out before any bonus, always at the best thing that's open and uses nothing up (a tree, a rock, a spot, a constellation). Study time counts the knowledge bonus each node adds. A skill that uses up materials has no such time.

Some numbers can't be read this way: what we measured in plans, and rules of thumb. Write those as "about", or without a number.

### Lines with a meaning

| Write | It becomes |
| --- | --- |
| `- [ ] words {goal …}` | A task that ticks itself |
| `- {at Coal} words` | A row with the level it opens at. The level may be another skill's: `{at AutoEat2}` shows Hitpoints. `{at 50}` is a level of the guide's own skill, `{at Prayer 50}` one of another |
| `- {for Levels} words` | One of several ways, side by side |
| `> words` | A note to read first |
| `{levels of Mining from 50}` | Everything that opens in a skill |
| `{majors of Terra}` | A constellation's major nodes |
| `{rests on Coal, IronOre}` | Not shown: things the advice depends on without naming them. More below |

Goals: `Mining 70`, `Mining at DenseCoal` (the level it opens at), `DawnsteelBar 100`, `buy AutoEat2`, `quest MQ8`, `dungeon VenomPit 2`, `dungeon HarvestFarm at CopperSlayerPermit` (as many as it asks for), `kill Golbin 5`, `node TerraMajor1`, `rank JourneymanChef`, `skills 20` (all skills but fighting). Put several with commas. A task of only a number and a link, like `- [ ] 200 [Coal](Coal)` or `- [ ] [Mining](Mining) 70`, needs no goal.

### What a part rests on

After a game update, Nova marks each part that rests on something that changed. A part rests on what it links to and on what its numbers were read from. For anything else, add a line at its end. "The only one", "the best" and "every" need one, because the next update may add another:

| Write | It rests on |
| --- | --- |
| `{rests on Coal}` | A thing: its numbers and conditions |
| `{rests on makers of MapToDenseCave}` | Everything that gives it |
| `{rests on users of Wool}`, `{rests on users of CopperSlayerPermit}` | Everything that uses it, or waits for it |
| `{rests on Smithing 58-72}` | Everything that opens at those levels, with its XP |
| `{rests on Mining}` | The skill's highest level and the XP each level takes |
| `{rests on skills}` | Which skills there are |
| `{rests on hit of Climb3}` | What that number is read from |

Keep it narrow: a part that rests on half the game is marked every time.

Web links, pictures and HTML are left out. Nova shows up to 1,000 lines of a guide, 150 of them in one part, and tables up to 8 columns wide. It reads 200 tasks, 30 goals in one task, and 120 letters of a title.

## Good guides

- Say what to do and why, in short sentences. One idea in each.
- Say when it's worth it, and when it isn't.
- If something needs the reader to watch the screen or eat by hand, say so in a `>` note.
- Say what a plan holds or what the player does, not what Nova does: some players use Nova only to plan.
- Advice, not orders. There is more than one good way to play.
