# Claude Snowroll: snow effect extension for claude.ai (Chrome & Edge) 

English · [Nederlands](docs/i18n/README.nl.md) · [Deutsch](docs/i18n/README.de.md) · [Français](docs/i18n/README.fr.md) · [Español](docs/i18n/README.es.md) · [Português (Brasil)](docs/i18n/README.pt-BR.md) · [日本語](docs/i18n/README.ja.md) · [한국어](docs/i18n/README.ko.md) · [简体中文](docs/i18n/README.zh-CN.md)

The new chat page on [claude.ai](https://claude.ai/) has snow, and this extension lets you play with it. You can roll bigger snowballs and throw them around, pile the snow up to 1000% of its normal height, and make it snow more or less. You can also put a layer of snow on the ground. It’s free, open source and works in Chrome and Edge.

Requires Claude’s own snow effect.

| 100% | 1000% |
| --- | --- |
| <img src="docs/before.png" width="400" alt="Claude’s snow on a new claude.ai chat at its normal height"> | <img src="docs/after.png" width="400" alt="The same page with the snow height at 1000%"> |

## Install

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · Extract the release ZIP and keep the folder.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. Enable Developer mode, click Load unpacked and select the folder containing `manifest.json`
4. Open a new chat on claude.ai or refresh the existing tab.

<details>
<summary>Install screenshots (Chrome)</summary>

<img src="docs/install-1.png" width="560" alt="Chrome extensions page with Developer mode turned on">

<img src="docs/install-2.png" width="560" alt="Clicking Load unpacked and choosing the claude-snowroll folder">

<img src="docs/install-4.png" width="560" alt="Pinning claude-snowroll to the Chrome toolbar">

</details>

## Roll and throw snowballs on claude.ai

Set Height to 300% and Snow on the ground to 80 px, then click Fill now. Move slowly through the ground snow to roll a ball. Grab it and flick it upwards.

<img src="docs/ground-ball.png" width="400" alt="A snowball on the ground snow below the claude.ai message box">

## Snow settings

- Snowball: Collects per roll 0–500%, Starting size 30–250%, Biggest size 15–150 px, Falls apart at its biggest
- Pile: Height 10–1000%, Build-up speed 0–30×, Snow on the ground 0–1000 px, Keep the text box clear of ground snow, Heavier snow builds it faster
- Falling snow: Amount 0–500%, Speed 10–500%, Size 50–300%
- Use my settings / Randomise all / Reset all

Undo / redo on the message box only · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## Update / Troubleshooting

Replace the files, reload the extension and refresh claude.ai.

- No snow here. Open a new chat and enable the snowflake button.
- Claude’s snow has changed. Check for a Snowroll update. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## Privacy

Settings stay in your browser. The extension makes no network requests. (`storage`, `https://claude.ai/*`)

[Full guide (English)](docs/guide.md) · [MIT](LICENSE)
