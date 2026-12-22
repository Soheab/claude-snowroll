# Snowroll for Claude

An unofficial Chrome/Edge extension that tunes the snow built into claude.ai: how much the snowball collects, how high the pile gets, how fast it builds up, and the falling flakes. It isn't made or endorsed by Anthropic.

## Install

1. Unzip this folder somewhere it can stay.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and pick the `snowroll` folder.
4. Refresh claude.ai, open a new chat, and check the snowflake button at the top is on.

## Settings

| Setting | What it does |
|---|---|
| Collects per roll | How much snow a ball gains as it moves. 100% is normal, 0% stops it growing |
| Starting size | Width of a newly rolled ball |
| Biggest size | 65 px is Claude's own limit |
| Falls apart at its biggest | Turn off to make balls stop growing instead of collapsing |
| Height, Build-up speed | The pile on the text bar. Speed 0 freezes it |
| Amount, Speed, Size | The falling flakes |

**Ctrl+Z** undoes your last touch to the snow and **Ctrl+Shift+Z** redoes it (Cmd on a Mac). Your last action decides: if you typed more recently than you touched the snow, Ctrl+Z undoes your text as usual. **Fill now** and **Clear** can be undone too.

The default settings leave the snow as Claude ships it, apart from undo.

## How it works

`hook.js` runs in the page before Claude's code. It contains none of that code. It spots the snow objects as they're created by watching for a few distinctive field names, then wraps some of their methods. Settings are applied live.

If Claude changes those names, the snow keeps working normally and the popup says Snowroll can't hook in any more. The field names to update are the first arguments to `watch()` in `hook.js`.

Settings stay in this browser. The extension only runs on claude.ai and makes no network requests.
