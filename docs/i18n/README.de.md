# Claude Snowroll

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · **Deutsch** · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [简体中文](../../docs/i18n/README.zh-CN.md)

Passe den Schnee auf claude.ai in Chrome und Edge an. Rolle und wirf Schneebälle oder erhöhe die Schneehöhe auf 1000%.

**Erfordert den Schneeeffekt von Claude.** [claude.ai](https://claude.ai/)

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="Höhe"> | <img src="../../docs/after.png" width="400" alt="Höhe"> |

## Installation

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · Entpacke die ZIP-Datei des Releases und behalte den Ordner.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. Aktiviere den Entwicklermodus, klicke auf „Entpackte Erweiterung laden“ und wähle den Ordner mit `manifest.json`
4. Öffne einen neuen Chat auf claude.ai oder lade den Tab neu.

<details>
<summary>Installation (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="Installation">

<img src="../../docs/install-2.png" width="560" alt="Installation">

<img src="../../docs/install-4.png" width="560" alt="Installation">

</details>

## Ausprobieren

**Höhe** → 300% · **Schnee am Boden** → 80 px · **Jetzt füllen**

Bewege die Maus langsam durch den Schnee am Boden. Greife den Schneeball und wirf ihn nach oben.

<img src="../../docs/ground-ball.png" width="400" alt="Schnee am Boden">

| Meine Einstellungen | Alle zufällig / Alle zurücksetzen |
| --- | --- |
| Schneeball | Zuwachs beim Rollen 0–500% · Anfangsgröße 30–250% · Maximale Größe 15–150 px · Bei maximaler Größe zerfallen |
| Schneedecke | Höhe 10–1000% · Wachstumstempo 0–30× · Schnee am Boden 0–1000 px · Eingabefeld von Bodenschnee freihalten · Bei stärkerem Schneefall schneller wachsen |
| Schneefall | Menge 0–500% · Tempo 10–500% · Größe 50–300% |

Rückgängig und Wiederholen nur für Schnee am Eingabefeld · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## Aktualisieren / Fehlerbehebung

Ersetze die Dateien, lade die Erweiterung und claude.ai neu.

- Kein Schnee. Öffne einen neuen Chat und aktiviere die Schneeflocke.
- Claude hat den Schnee geändert. Suche nach einem Update. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## Datenschutz

Einstellungen bleiben im Browser. Die Erweiterung sendet keine Netzwerkanfragen. (`storage`, `https://claude.ai/*`)

[Ausführliche Anleitung (English)](../../docs/guide.md) · [MIT](../../LICENSE)
