# Claude Snowroll: extensión de efecto de nieve para claude.ai (Chrome y Edge)

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · Español · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [简体中文](../../docs/i18n/README.zh-CN.md)

En la página de chat nuevo de [claude.ai](https://claude.ai/) nieva, y con esta extensión puedes jugar con esa nieve. Puedes hacer bolas más grandes y lanzarlas, dejar que la nieve suba hasta el 1000 % de su altura normal y hacer que nieve más o menos. También puedes poner una capa de nieve en el suelo. Es gratis, de código abierto y funciona en Chrome y Edge.

Requiere el efecto de nieve de Claude.

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="La nieve de Claude en un chat nuevo de claude.ai, con su altura normal"> | <img src="../../docs/after.png" width="400" alt="La misma página con la altura de la nieve al 1000 %"> |

## Instalación

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · Extrae el ZIP de la versión y conserva la carpeta.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. Activa el modo de desarrollador, pulsa «Cargar descomprimida» y elige la carpeta con `manifest.json`
4. Abre un chat nuevo en claude.ai o recarga la pestaña.

<details>
<summary>Capturas de la instalación (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="Página de extensiones de Chrome con el modo de desarrollador activado">

<img src="../../docs/install-2.png" width="560" alt="Clic en «Cargar descomprimida» y selección de la carpeta claude-snowroll">

<img src="../../docs/install-4.png" width="560" alt="Fijar claude-snowroll en la barra de herramientas de Chrome">

</details>

## Haz rodar y lanza bolas de nieve en claude.ai

Pon Altura al 300 % y Nieve en el suelo a 80 px, y pulsa «Llenar ahora». Mueve el ratón despacio por la nieve del suelo para formar una bola. Agárrala y lánzala hacia arriba.

<img src="../../docs/ground-ball.png" width="400" alt="Una bola de nieve sobre la nieve del suelo, debajo del cuadro de texto de claude.ai">

## Ajustes de la nieve

- Bola de nieve: Crecimiento al rodar 0–500%, Tamaño inicial 30–250%, Tamaño máximo 15–150 px, Deshacerse al alcanzar el máximo
- Capa de nieve: Altura 10–1000%, Acumulación 0–30×, Nieve en el suelo 0–1000 px, Mantener despejado el cuadro de texto, Acumular más rápido si nieva más
- Nevada: Cantidad 0–500%, Velocidad 10–500%, Tamaño 50–300%
- Mis ajustes / Aleatorizar todo / Restablecer todo

Deshacer y rehacer solo para la nieve del cuadro de texto · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## Actualización / Solución de problemas

Reemplaza los archivos, vuelve a cargar la extensión y actualiza claude.ai.

- No hay nieve. Abre un chat nuevo y activa el copo de nieve.
- La nieve de Claude ha cambiado. Busca actualizaciones. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## Privacidad

Los ajustes se guardan en el navegador. La extensión no realiza solicitudes de red. (`storage`, `https://claude.ai/*`)

[Guía completa (English)](../../docs/guide.md) · [MIT](../../LICENSE)
