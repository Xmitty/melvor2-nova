# The guide format

Nova's guides are plain Markdown files with a few additions for Melvor Idle 2: links by the game's own ids, numbers read from the game, and tasks that tick themselves. Any mod or website can read and write them. This page is all you need, and the files beside it are free to use ([MIT](LICENSE)).

| File | What it is |
| --- | --- |
| [example.md](example.md) | A guide with one of each thing the format has |
| [example.json](example.json) | The same guide as data: what a reader should make of it |
| [reader.js](reader.js) | A small reader for Node and the browser, without dependencies. It also makes plain HTML |

For how to write a guide, see [the folder above](../README.md). This page is version 1 of the format.

## Start here

**A website**, with the reader as it is:

```js
import { read, html } from "./reader.js";

const guide = read(text);
page.innerHTML = html(guide, {
  link: id => id.includes(":") ? null : "https://my-wiki.example/" + id,   // where a thing's page is
  value: asked => null,                                                    // a number from the game, if you know it
});
```

**A mod** in another language: follow the rules below, and compare what you get with `example.json`.

**No reader at all:** a guide is Markdown, so any Markdown page shows it. In Nova, **Copy as Plain Markdown** in a guide's menu writes out the names and numbers first.

## A file

UTF-8 text. First an optional head between two `---` lines, then the guide.

### The head

One `name: value` a line, names in small letters. Skip lines you don't know: a later version may add some.

| Line | What it is |
| --- | --- |
| `title`, `summary`, `by`, `help` | Its name, one line about it, who wrote it, and what helped them. Please show `by` |
| `about` | The id of the skill or thing it's about |
| `game` | The version of the game it was written on |
| `format` | The version of this format. Not there: 1. Higher than you know: show it anyway, and say that some of it may be missing |
| `place`, `order`, `from`, `with` | Where Nova lists it. You can ignore them |

A guide without a `title` takes it from its first `# ` line.

### Lines

Leading and trailing spaces don't count. The first rule that fits a line wins:

| A line | `kind` in the data | What it is |
| --- | --- | --- |
| `## Title` | a new part | A part of the guide. Text before the first one is a part without a title |
| `### Title` | `text` | A small heading: the words in bold |
| `---` | | Left out |
| `{rests on Coal, IronOre}` | the part's `restsOn` | Not shown: ids the advice depends on |
| `{levels of Mining from 50}` | `levels` | Everything that opens in a skill, from a level on (1 when it doesn't say) |
| `{majors of Terra}` | `majors` | The major nodes of a constellation |
| `- {at Coal} words` | `level` | A row with the level `of` opens at. `{at 50}` is that level of the guide's skill, `{at Prayer 50}` one of another |
| `- {for Speed} words` | `choice` | One of several ways: `of` is what you're after |
| `- [ ] words {goal …}` | `task` | A task. `goals` holds what it waits for |
| `1. [ ] words {goal …}` | `task` with a `number` | The same, numbered |
| `\| a \| b \|` | `table` | A row. The first one is the heading, and a row of dashes is skipped |
| `> words` | `note` | Something to know first |
| `- words` | `bullet` | |
| `1. words` | `number` | |
| anything else | `text` | A paragraph |

A plain line right after a paragraph, a list line or a note goes on with it. An empty line ends it. Tasks, tables and lists from the game are always one line. Numbers count up by themselves, whatever the file says.

### Inside a line

| Written | What it is |
| --- | --- |
| `**words**` | Bold. There may be links and values in it |
| `[Coal](Coal)` | A link: the words, and the id of what it opens |
| `{Coal in DawnsteelBar}` | A number from the game. The [table of them](../README.md#numbers-from-the-game) says what each means. If you can't work one out, show `?` |

**Never show anything else from the text as code.** Web links and pictures become their words, bare web addresses and HTML are left out. Guides come from anybody, so escape what you show.

### Ids

An id is the game's own, without `MelvorBase:` in front: `Coal` is `MelvorBase:Coal`. A thing of an expansion has its full id. When several things share an id, the first of these is meant: a skill, an item, an enemy or quest, a dungeon or area, a shop purchase, then the rest. `WoodcuttingRecipe/OakTree` names the kind too, by the game's own name for it.

`guide:mining#good-goals` opens a part of another guide, `rule:…` and `page:…` something of Nova's. Without those, show the words.

A part's name in a link is its title in small letters, with a dash for anything that isn't a letter or digit. A second part of the same name ends in `-2`.

### Goals

A task's goals, all of which have to hold: `Mining 70` (a level), `Coal 100` (an amount), `buy AutoEat2`, `quest MQ8`, `dungeon VenomPit 2`, `kill Golbin 5`, `node TerraMajor1`, `rank JourneymanChef`, `skills 20` (all skills but fighting). A task without goals is ticked by hand. If its words are only a number and a link, like `200 [Coal](Coal)`, they are the goal.

## Limits

Nova reads 200,000 characters, 60 parts, 1,000 lines (150 in one part), 200 tasks and 8 columns of a table. What's over is left out, and the writer is told. You may read more, but a guide for Nova should stay under them.

## Getting a guide into Nova

- **By hand:** copy the text, then **Paste a Guide** on Your Guides. Nova checks it and shows what it found before anything is added. A button on your page that copies the guide's text is all it takes.
- **From a mod:** put the file into `mods\Nova\guides\mine`, named in small letters and dashes. It shows up under Your Guides. Ask the player first, and never write over a file that's there.

Links keep working when both use the same ids, so a guide written on your site or in your mod opens in Nova with pictures, progress and Plan buttons, and the other way round.

## Questions, and changes to the format

Open an issue on [Nova's GitHub page](https://github.com/Xmitty/melvor2-nova/issues). New kinds of lines come with a new version number only if an older reader would show them wrongly. The guides in the folder above are Nova's and their writers': link to them or ask, please don't copy them to another site.
