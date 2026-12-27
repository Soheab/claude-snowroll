# Claude Snowroll

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · **Español** · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [简体中文](../../docs/i18n/README.zh-CN.md)

Personaliza la nieve de claude.ai en Chrome y Edge. Lanza bolas de nieve o aumenta la altura hasta el 1000 %.

**Requiere el efecto de nieve de Claude.** [claude.ai](https://claude.ai/)

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="Altura"> | <img src="../../docs/after.png" width="400" alt="Altura"> |

## Instalación

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · Extrae el ZIP de la versión y conserva la carpeta.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. Activa el modo de desarrollador, pulsa «Cargar descomprimida» y elige la carpeta con `manifest.json`
4. Abre un chat nuevo en claude.ai o recarga la pestaña.

<details>
<summary>Instalación (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="Instalación">

<img src="../../docs/install-2.png" width="560" alt="Instalación">

<img src="../../docs/install-4.png" width="560" alt="Instalación">

</details>

## Pruébalo

**Altura** → 300% · **Nieve en el suelo** → 80 px · **Llenar ahora**

Mueve el ratón despacio por la nieve del suelo para formar una bola. Agárrala y lánzala hacia arriba.

<img src="../../docs/ground-ball.png" width="400" alt="Nieve en el suelo">

| Mis ajustes | Aleatorizar todo / Restablecer todo |
| --- | --- |
| Bola de nieve | Crecimiento al rodar 0–500% · Tamaño inicial 30–250% · Tamaño máximo 15–150 px · Deshacerse al alcanzar el máximo |
| Capa de nieve | Altura 10–1000% · Acumulación 0–30× · Nieve en el suelo 0–1000 px · Mantener despejado el cuadro de texto · Acumular más rápido si nieva más |
| Nevada | Cantidad 0–500% · Velocidad 10–500% · Tamaño 50–300% |

Deshacer y rehacer solo para la nieve del cuadro de texto · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## Actualización / Solución de problemas

Reemplaza los archivos, vuelve a cargar la extensión y actualiza claude.ai.

- No hay nieve. Abre un chat nuevo y activa el copo de nieve.
- La nieve de Claude ha cambiado. Busca actualizaciones. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## Privacidad

Los ajustes se guardan en el navegador. La extensión no realiza solicitudes de red. (`storage`, `https://claude.ai/*`)

[Guía completa (English)](../../docs/guide.md) · [MIT](../../LICENSE)
