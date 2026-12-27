# Claude Snowroll : extension d’effet de neige pour claude.ai (Chrome et Edge)

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · Français · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [简体中文](../../docs/i18n/README.zh-CN.md)

Il neige sur la page de nouvelle discussion de [claude.ai](https://claude.ai/), et cette extension vous permet de jouer avec cette neige. Vous pouvez rouler de plus grosses boules et les lancer, faire monter la couche jusqu’à 1000 % de sa hauteur normale et faire neiger plus ou moins fort. Vous pouvez aussi ajouter une couche de neige au sol. L’extension est gratuite, open source et fonctionne dans Chrome et Edge.

L’effet de neige de Claude est nécessaire.

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="La neige de Claude dans une nouvelle discussion sur claude.ai, à sa hauteur normale"> | <img src="../../docs/after.png" width="400" alt="La même page avec la hauteur de neige à 1000 %"> |

## Installation

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · Décompressez le ZIP de la version et conservez le dossier.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. Activez le mode développeur, cliquez sur « Charger l’extension non empaquetée » et choisissez le dossier contenant `manifest.json`
4. Ouvrez une nouvelle discussion sur claude.ai ou actualisez l’onglet.

<details>
<summary>Captures d’écran de l’installation (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="Page des extensions de Chrome avec le mode développeur activé">

<img src="../../docs/install-2.png" width="560" alt="Clic sur « Charger l’extension non empaquetée » et choix du dossier claude-snowroll">

<img src="../../docs/install-4.png" width="560" alt="Épinglage de claude-snowroll à la barre d’outils de Chrome">

</details>

## Rouler et lancer des boules de neige sur claude.ai

Réglez Hauteur sur 300 % et Neige au sol sur 80 px, puis cliquez sur Remplir. Déplacez lentement la souris dans la neige au sol pour former une boule. Attrapez-la et lancez-la en l’air.

<img src="../../docs/ground-ball.png" width="400" alt="Une boule de neige posée sur la neige au sol, sous la zone de saisie de claude.ai">

## Réglages de la neige

- Boule de neige : Gain par tour 0–500%, Taille initiale 30–250%, Taille maximale 15–150 px, Éclater à la taille maximale
- Couche de neige : Hauteur 10–1000%, Vitesse d’accumulation 0–30×, Neige au sol 0–1000 px, Dégager la zone de saisie, Accumulation plus rapide quand il neige davantage
- Chute de neige : Quantité 0–500%, Vitesse 10–500%, Taille 50–300%
- Mes réglages / Tout aléatoire / Tout réinitialiser

Annuler et rétablir uniquement pour la neige sur la zone de saisie · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## Mise à jour / Dépannage

Remplacez les fichiers, rechargez l’extension puis actualisez claude.ai.

- Pas de neige. Ouvrez une nouvelle discussion et activez le flocon.
- La neige de Claude a changé. Vérifiez les mises à jour. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## Confidentialité

Les réglages restent dans le navigateur. L’extension n’envoie aucune requête réseau. (`storage`, `https://claude.ai/*`)

[Guide détaillé (English)](../../docs/guide.md) · [MIT](../../LICENSE)
