# Write and share a guide

Know something about Melvor Idle 2 that others should? Write it in the game, with a preview beside it, and share it with a friend, on Discord or with everyone here.

You need [Nova](../../README.md) 0.5.0 or newer. You don't need to know Markdown, git or how to code.

![Writing a guide in the game: a list opens as you type, and the preview fills in beside it](../../images/guide-editor.gif)

- [What a guide can do](#what-a-guide-can-do)
- [Write one](#write-one)
- [Share it](#share-it)
- [Send it in](#send-it-in)
- [What makes a good one](#what-makes-a-good-one)

## What a guide can do

A guide in Nova is more than text. It reads the player's own game:

| You write | The player sees |
| --- | --- |
| A link, `[Coal](Coal)` | Coal with its picture. Pointing at it shows its card, a click opens its page |
| A number from the game, `{level of Coal}` | The right number, also after a game update |
| A task with a goal, `{goal Mining 30}` | A box that ticks itself, how far along they are, and a Plan button |
| A row with a level, `{at Coal}` | What opens at that level, and whether they're there yet |

Any part of a guide can be pinned over the game as a note.

![A skill's guide in the game](../../images/32-skill-guide.png)

## Write one

1. In Nova, open **Account & Game Guides**, then **Your Guides** at the end of the list on the left.
2. Press **New Guide**. Give it a name and pick a start: **Blank**, **Skill Guide** or **Checklist**. To change one of Nova's instead, open it and press **Edit a Copy**.
3. Write. The preview is beside the text, and everything is saved as you go.
4. Press **Done** to read it like anyone else would.

Three keys do most of the work. Each opens a list to pick from:

| Type | To get |
| --- | --- |
| `/` on an empty line | A heading, a checklist, goals, a table, a note… |
| `[` and a name | A link to an item, enemy, skill, quest or another guide |
| `{` | A number read from the game, or a goal |

If Nova can't read something, it says so under the text. Click the line to go there.

## Share it

Open the menu (**⋯**) beside your guide:

- **Copy Guide Text** is for another player's Nova. They press **Paste a Guide** on Your Guides. Nova checks it first and shows it to them before anything is added.
- **Copy as Plain Markdown** is for Discord, Reddit or a website. Names and numbers are written out.

## Send it in

There are two places here for a guide:

| | Where it goes | Who it's for |
| --- | --- | --- |
| **In Nova** | It ships with the next version, for every player | A skill or topic Nova has no guide for, or a correction to one it has |
| **[Community guides](../community/README.md)** | Here on GitHub, for anyone to copy into their Nova | Everything else: your own route, a challenge account, one boss, your way to do it |

First press **Share Check** under your guide. It lists what to fix, line by line. For the community folder only the first part of the list, Fix First, matters.

**The easy way, with a form.** You only need a free GitHub account.

1. In the game, open the guide's menu and press **Send to GitHub**. Nova copies the text and opens the form in your browser. You can also open [the form](https://github.com/Xmitty/melvor2-nova/issues/new?template=guide.yml) yourself.
2. Paste the guide, say where it should go, and submit.

**With a pull request,** if you know git: add your file to `guides/` for Nova or to `guides/community/` for the community. Name it in small letters and dashes, like `my-first-dragon.md`.

Then we read it, check it against the game and answer on the same page. We may ask something, suggest a shorter wording, or say no and why.

**It stays yours.** Your name is on it. By sending it in you agree that it may be shown here and in Nova, and edited for that. You can ask us to take it down.

## What makes a good one

- **One question per guide.** "How do I start Ranching?" is easier to use than "Everything about Ranching".
- **Say why.** "Get Coal early, every bar from Steel up needs it" beats "Get Coal".
- **Use your own words.** Nothing copied from the wiki or from someone else's guide.
- **Say what you tested** and on what kind of account. A number you measured is worth more than one you heard.
- **Let the game fill in the numbers.** With `{` they stay right after an update.
- **Say what helped you.** The wiki, a calculator, an AI: it all goes under Made With. Players can see it.

Every kind of link, number and goal is listed in [the reference](../README.md#how-a-file-looks). Making a mod or a website? Guides are [an open format](../format/README.md), free to read and write.
