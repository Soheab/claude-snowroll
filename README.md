# Claude Snowroll

**English** · [Nederlands](docs/i18n/README.nl.md) · [Deutsch](docs/i18n/README.de.md) · [Français](docs/i18n/README.fr.md) · [Español](docs/i18n/README.es.md) · [Português (Brasil)](docs/i18n/README.pt-BR.md) · [日本語](docs/i18n/README.ja.md) · [한국어](docs/i18n/README.ko.md) · [简体中文](docs/i18n/README.zh-CN.md)

Customize Claude’s built-in snow effect on claude.ai in Chrome and Edge. Roll and throw snowballs or raise the pile height to 1000%.

**Requires Claude’s own snow effect.** [claude.ai](https://claude.ai/)

| 100% | 1000% |
| --- | --- |
| <img src="docs/before.png" width="400" alt="Height"> | <img src="docs/after.png" width="400" alt="Height"> |

## Install

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · Extract the release ZIP and keep the folder.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. Enable Developer mode, click Load unpacked and select the folder containing `manifest.json`
4. Open a new chat on claude.ai or refresh the existing tab.

<details>
<summary>Install (Chrome)</summary>

<img src="docs/install-1.png" width="560" alt="Install">

<img src="docs/install-2.png" width="560" alt="Install">

<img src="docs/install-4.png" width="560" alt="Install">

</details>

## Try it

**Height** → 300% · **Snow on the ground** → 80 px · **Fill now**

Move slowly through the ground snow to roll a ball. Grab it and flick it upwards.

<img src="docs/ground-ball.png" width="400" alt="Snow on the ground">

| Use my settings | Randomise all / Reset all |
| --- | --- |
| Snowball | Collects per roll 0–500% · Starting size 30–250% · Biggest size 15–150 px · Falls apart at its biggest |
| Pile | Height 10–1000% · Build-up speed 0–30× · Snow on the ground 0–1000 px · Keep the text box clear of ground snow · Heavier snow builds it faster |
| Falling snow | Amount 0–500% · Speed 10–500% · Size 50–300% |

Undo / redo on the message box only · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## Update / Troubleshooting

Replace the files, reload the extension and refresh claude.ai.

- No snow here. Open a new chat and enable the snowflake button.
- Claude’s snow has changed. Check for a Snowroll update. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## Privacy

Settings stay in your browser. The extension makes no network requests. (`storage`, `https://claude.ai/*`)

[Full guide (English)](docs/guide.md) · [MIT](LICENSE)
