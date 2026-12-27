# Claude Snowroll guide: install and customize the snow on claude.ai

The new chat page on claude.ai has snow. It falls, it settles on top of the text box, and you can roll it into snowballs with your mouse. claude-snowroll is a small Chrome/Edge extension that lets you play with how that snow behaves: bigger snowballs, taller piles, faster build-up, more or fewer flakes, and a layer of snow along the bottom of the page like the desktop app has.

| Claude's snow as it ships | With claude-snowroll, height at 1000% |
|---|---|
| <img src="before.png" alt="Claude's normal snow: a thin pile on the text box" width="420"> | <img src="after.png" alt="The same page with a tall pile of snow on the text box" width="420"> |

## Installing it

claude-snowroll isn't in the Chrome Web Store, so you load it into your browser yourself. It takes a couple of minutes and you only do it once. You need Chrome or Edge 111 or newer.

### 1. Get the files

You need a copy of the extension on your computer, as a normal folder. Any of these works.

From the Releases page (easiest): go to [Releases](https://github.com/Soheab/claude-snowroll/releases/latest) and download `claude-snowroll-<version>.zip` from the Assets list. Unzip it and you'll get a folder called `claude-snowroll` with just the extension in it.

With Git, if you have it:

```
git clone https://github.com/Soheab/claude-snowroll.git
```

This makes a folder called `claude-snowroll` wherever you ran the command.

Straight from the code: on the repository page, click the green Code button, then Download ZIP. Unzip it. You'll get a folder called `claude-snowroll-main`. You can rename it to `claude-snowroll` if you like; the name doesn't matter.

Whichever you pick, put that folder somewhere it can stay, like your Documents. Chrome loads the extension straight from it, so if you move or delete the folder later, claude-snowroll stops working.

The folder you want is the one that has `manifest.json` directly inside it, next to `hook.js`, `popup.html` and the rest. If you unzipped and see just one folder inside another, go one level in.

### 2. Turn on Developer mode

Open `chrome://extensions` in the address bar (in Edge, `edge://extensions`). In the top right corner, switch on Developer mode. This only lets you load extensions from a folder; it doesn't change anything else.

<img src="install-1.png" alt="The extensions page with the Developer mode switch turned on" width="600">

### 3. Load the folder

Click Load unpacked, which appears once Developer mode is on. Pick the `claude-snowroll` folder from step 1 and click Select Folder.

<img src="install-2.png" alt="Clicking Load unpacked and choosing the claude-snowroll folder" width="600">

claude-snowroll now shows up in your list of extensions.

### 4. Pin it

Click the puzzle-piece icon next to the address bar and pin claude-snowroll, so its icon stays in the toolbar where you can reach it.

<img src="install-4.png" alt="Pinning claude-snowroll from the puzzle-piece menu" width="600">

### 5. Try it

Go to claude.ai and open a new chat. If you already had claude.ai open, refresh the tab first. Then click the claude-snowroll icon to open its settings. Changes show up straight away; no need to reload.

### No snow on claude.ai?

claude-snowroll changes Claude's own snow, so that has to be on first. Open a new chat and check that the snowflake button at the top of the page is switched on. If the snow is there but your settings do nothing, refresh the tab.

If the popup says Claude's snow has changed, look for a newer version on the [Releases](https://github.com/Soheab/claude-snowroll/releases) page. If there isn't one yet, [open an issue](https://github.com/Soheab/claude-snowroll/issues).

### Updating

New versions are listed on the [Releases](https://github.com/Soheab/claude-snowroll/releases) page. When you get one (`git pull`, or a fresh download unzipped over the old folder), go back to `chrome://extensions` and click the round reload arrow on claude-snowroll's card. Then refresh any claude.ai tabs you have open.

<img src="install-3.png" alt="The reload arrow on claude-snowroll's card" width="600">

These pictures are simplified drawings of Chrome's pages, so yours may look a little different. The buttons are the same.

## The settings

<img src="popup-dark.png" alt="The claude-snowroll settings window in dark mode" width="280">

It follows your system's light or dark mode and your browser's language, if that's one of the nine it's translated into. Otherwise it's in English.

There are a few buttons next to the sliders and at the top:

- Dice: picks a random value for just that slider.
- Reset arrow: shows up once a slider isn't at its default. Click it to put that setting back.
- Randomise all: shuffles every slider, plus the "Falls apart at its biggest" and "Heavier snow builds it faster" switches. It leaves the other switches alone.
- Reset all: puts those same sliders and switches back to Claude's defaults in one go. It's greyed out when there's nothing to reset.
- Use my settings: switch this off to turn everything off at once without losing what you've set.

### Snowball

These apply to the balls you roll on the text box, and to the ones on the floor.

- Collects per roll: how much snow a ball picks up as it rolls. 100% is normal. At 0% a ball on the text box never grows, and you can't roll new ones from the ground snow.
- Starting size: how wide a ball is when it first forms.
- Biggest size: Claude stops balls at 65 px. You can go anywhere from 15 to 150.
- Falls apart at its biggest: normally a ball crumbles once it hits that size. Switch this off and it just stops growing.

### Pile

- Height: how tall the snow on the text box can get, from 10% to 1000%. There's more on this further down.
- Build-up speed: how quickly the pile fills back in after you've dug into it. 0 freezes it as it is.
- Snow on the ground: a layer of snow along the bottom of the page, from a thin strip up to 1000 px, which is enough to bury the whole screen. Off by default. It has its own section below.
- Keep the text box clear of ground snow: on by default. However deep the ground snow gets, it stays below the text box and the Project and model buttons under it, so you can still see and use them. Switch it off to let the snow bury those too.
- Heavier snow builds it faster: on by default. The pile grows in step with the falling snow, so 200% flakes fills it twice as fast and 0% flakes stops it altogether. At 100% flakes it makes no difference.
- Undo snow with Ctrl+Z: see below.
- Fill now: tops everything up at once.
- Clear: wipes the snow and any snowballs.

### Falling snow

- Amount, Speed and Size of the flakes. On their own these are just for looks, because Claude's flakes never actually land. With "Heavier snow builds it faster" on, Amount also decides how quickly the piles grow.

Leave everything at its default and the snow behaves exactly as Claude ships it. The only thing claude-snowroll adds then is undo.

## Undo

Ctrl+Z undoes your last touch to the snow and Ctrl+Shift+Z redoes it (Cmd on a Mac). Fill now and Clear can be undone too.

It only steps in when the snow was the last thing you touched. If you've typed in the message box since, Ctrl+Z undoes your typing like it always does. Search boxes and other text fields on the page are left alone. Undo covers the snow on the text box, not the floor.

## Snow on the ground

The desktop app has a strip of snow along the bottom of the window. The browser version doesn't, so claude-snowroll draws its own. Drag the "Snow on the ground" slider above Off to turn it on.

| A snowball rolled along the ground | At 1000 px, with the text box kept clear |
| --- | --- |
| <img src="ground-ball.png" alt="A snowball resting on the ground snow below the text box" width="420"> | <img src="ground-deep.png" alt="Ground snow filling the screen around the text box" width="420"> |

- It fills up slowly as snow settles on it in small clumps. How fast depends on the flake amount and build-up speed, just like the pile on the text box. Deeper settings take longer, roughly a minute and a half for every 80 px.
- Low settings give you rolling drifts. The higher you go, the flatter it gets, until at the top of the slider it fills the screen, apart from a gap below the text box and its buttons (see Keep the text box clear above).
- Move your mouse through it and you push the snow out of the way, like on the text box. It works at any depth: whatever is above your pointer gets shoved ahead and slides back down.
- Drag your mouse along it slowly and you'll roll up a snowball, the same way you do on the text box: it starts after a short sweep, stays against your pointer and stops when you stop. A quick swipe just pushes snow around without making a ball, as with Claude's. It grows at about the same pace as Claude's, so it takes a good long roll to get big. Moving over a ball pushes that one instead of starting another. Sweep through fresh snow somewhere else and you get another; there can be up to a dozen at once, and they bump into each other instead of overlapping.
- Hover over a ball and you'll see a grab cursor. Press and drag to pick it up, then throw it or let go to drop it. Drag a ball you're holding through the snow and it keeps growing. You can push it right down into the snow too: it cuts a path, picks up what it can and the rest falls aside. In your hand it stops at its biggest size instead of falling apart.
- Falling snow that lands on a ball sticks to it.
- A dropped ball can land on top of the text box and roll along it. If it rolls off the end, it falls back down.
- Hard landings knock chunks off. After a few rough ones the ball breaks apart, and a really hard throw bursts it straight away. The bits settle back into the floor.
- A ball left alone for a while melts back into the floor.
- When one of Claude's own snowballs drops off the text box, it lands on the floor and carries on there as a floor ball.

The floor only shows on pages that have Claude's snow, and it stays out of the way where the text box sits at the bottom of the page, like in an open chat. It never takes clicks, except while your pointer is right over a ball you could grab. Balls are drawn in front of everything else on the page, so the text box can't hide them.

## About tall piles

Claude splits the snow on the text box into two parts: a thin layer, about 10 px deep, that you can push around with the mouse, and bigger mounds that slowly grow on top of it, up to about 82 px.

Once the thin layer gets deeper than about 38 px, the mouse stops reaching it. So claude-snowroll never stretches it past 3×, and anything above 300% goes into the mounds instead.

On claude.ai, Claude only stops the mounds at the very top of its snow layer, which runs behind the page header. Normal-sized snow never gets near that, but a 1000% pile would. So above 100%, claude-snowroll holds the snow below the lowest button, link or header above the text box, with a gap kept free. Buttons off to the side don't count, because the snow never gets there. At 100% or less, Claude's own limit applies as usual.

Big piles can cover the greeting above the text box. That's expected. While your pointer is over snow you could grab, Claude's snow takes the clicks, which is why claude-snowroll keeps tall piles clear of the buttons up top.

## How it works

None of Claude's code is in this folder. Claude's class names change with every build, but the names of the fields inside its snow don't. So `hook.js` watches for a few unusual field names as Claude creates its snow objects, and once it spots them, it wraps a handful of their methods to change sizes, speeds and limits.

- `hook.js` runs inside the page, before Claude's own scripts load, and does everything above.
- `floor.js` draws the snow on the ground and its snowballs.
- `bridge.js` passes your settings and button presses between the extension and the page.
- `settings.js` holds every default and range in one place.
- `popup.html`, `popup.css` and `popup.js` are the settings window.
- `_locales` has its text in every language.

Every change claude-snowroll makes is wrapped so that if Claude's snow ever looks different from what it expects, claude-snowroll skips its part and Claude's snow carries on as normal. If claude-snowroll can't find the snow at all any more, the popup tells you Claude's snow has changed. The field names to update are the first arguments to `watch()` in `hook.js`.

## Privacy and offline use

claude-snowroll never sends anything anywhere. It makes no network requests, loads nothing from the internet, and asks for no permissions apart from storage, which is where your settings are kept, in this browser only. It only runs on claude.ai.

So claude-snowroll itself doesn't need a connection. claude.ai does, of course: without one the page won't load and there's no snow to change.

## Disclaimer

claude-snowroll is provided as it is, with no warranty of any kind. Use it at your own risk. I'm not responsible for any damage, data loss or other problems that come from installing or using it, including anything that happens if claude.ai changes and the extension stops working as described.

## License

MIT. See [LICENSE](../LICENSE).
