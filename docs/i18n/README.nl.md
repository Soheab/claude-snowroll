# Claude Snowroll: sneeuweffect-extensie voor claude.ai (Chrome & Edge)

[English](../../README.md) · Nederlands · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [简体中文](../../docs/i18n/README.zh-CN.md)

Op de pagina voor een nieuwe chat op [claude.ai](https://claude.ai/) ligt sneeuw, en met deze extensie kun je ermee spelen. Je kunt grotere sneeuwballen rollen en ermee gooien, de sneeuwlaag tot 1000% van de normale hoogte laten groeien en het harder of zachter laten sneeuwen. Ook kun je een laag sneeuw op de grond leggen. De extensie is gratis, open source en werkt in Chrome en Edge.

Vereist het sneeuweffect van Claude zelf.

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="De sneeuw van Claude in een nieuwe chat op claude.ai, op normale hoogte"> | <img src="../../docs/after.png" width="400" alt="Dezelfde pagina met de sneeuwhoogte op 1000%"> |

## Installeren

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · Pak de ZIP van de release uit en bewaar de map.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. Zet Ontwikkelaarsmodus aan, klik op Uitgepakte extensie laden en kies de map met `manifest.json`
4. Open een nieuwe chat op claude.ai of vernieuw het tabblad.

<details>
<summary>Screenshots van de installatie (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="Extensiepagina van Chrome met Ontwikkelaarsmodus ingeschakeld">

<img src="../../docs/install-2.png" width="560" alt="Op Uitgepakte extensie laden klikken en de map claude-snowroll kiezen">

<img src="../../docs/install-4.png" width="560" alt="claude-snowroll vastzetten op de werkbalk van Chrome">

</details>

## Sneeuwballen rollen en gooien op claude.ai

Zet Hoogte op 300% en Sneeuw op de grond op 80 px en klik op Nu vullen. Beweeg langzaam door de sneeuw op de grond om een bal te rollen. Pak hem vast en gooi hem omhoog.

<img src="../../docs/ground-ball.png" width="400" alt="Een sneeuwbal op de sneeuw op de grond, onder het tekstvak van claude.ai">

## Sneeuwinstellingen

- Sneeuwbal: Groei per rol 0–500%, Begingrootte 30–250%, Maximale grootte 15–150 px, Valt uiteen bij maximale grootte
- Sneeuwlaag: Hoogte 10–1000%, Groeisnelheid 0–30×, Sneeuw op de grond 0–1000 px, Houd het tekstvak vrij van sneeuw op de grond, Snellere groei bij hevige sneeuwval
- Sneeuwval: Hoeveelheid 0–500%, Snelheid 10–500%, Grootte 50–300%
- Mijn instellingen / Alles willekeurig / Alles herstellen

Ongedaan maken en opnieuw uitvoeren werkt alleen voor sneeuw op het tekstvak · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## Bijwerken / Problemen oplossen

Vervang de bestanden, laad de extensie opnieuw en vernieuw claude.ai.

- Geen sneeuw. Open een nieuwe chat en schakel het sneeuwvlokje in.
- Claude heeft het sneeuweffect gewijzigd. Controleer of er een update is. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## Privacy

Je instellingen blijven in je browser. De extensie doet geen netwerkverzoeken. (`storage`, `https://claude.ai/*`)

[Uitgebreide handleiding (English)](../../docs/guide.md) · [MIT](../../LICENSE)
