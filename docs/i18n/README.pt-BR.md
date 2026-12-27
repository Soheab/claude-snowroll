# Claude Snowroll: extensão de efeito de neve para o claude.ai (Chrome e Edge)

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · Português (Brasil) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [简体中文](../../docs/i18n/README.zh-CN.md)

A página de nova conversa do [claude.ai](https://claude.ai/) tem neve, e com esta extensão você pode brincar com ela. Dá para rolar bolas de neve maiores e jogá-las, deixar a neve chegar a 1000% da altura normal e fazer nevar mais ou menos. Também dá para colocar uma camada de neve no chão. A extensão é grátis, tem código aberto e funciona no Chrome e no Edge.

Requer o efeito de neve do Claude.

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="A neve do Claude em uma nova conversa no claude.ai, na altura normal"> | <img src="../../docs/after.png" width="400" alt="A mesma página com a altura da neve em 1000%"> |

## Instalação

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · Extraia o ZIP da versão e mantenha a pasta.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. Ative o modo do desenvolvedor, clique em “Carregar sem compactação” e selecione a pasta com `manifest.json`
4. Abra uma nova conversa em claude.ai ou recarregue a guia.

<details>
<summary>Capturas de tela da instalação (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="Página de extensões do Chrome com o modo do desenvolvedor ativado">

<img src="../../docs/install-2.png" width="560" alt="Clique em “Carregar sem compactação” e seleção da pasta claude-snowroll">

<img src="../../docs/install-4.png" width="560" alt="Fixando claude-snowroll na barra de ferramentas do Chrome">

</details>

## Role e jogue bolas de neve no claude.ai

Coloque Altura em 300% e Neve no chão em 80 px e clique em Preencher. Passe o mouse devagar pela neve no chão para fazer uma bola. Pegue a bola e jogue para cima.

<img src="../../docs/ground-ball.png" width="400" alt="Uma bola de neve sobre a neve do chão, abaixo da caixa de texto do claude.ai">

## Ajustes da neve

- Bola de neve: Ganho ao rolar 0–500%, Tamanho inicial 30–250%, Tamanho máximo 15–150 px, Desmanchar no tamanho máximo
- Camada de neve: Altura 10–1000%, Acúmulo 0–30×, Neve no chão 0–1000 px, Manter a caixa de texto livre de neve, Acumular mais rápido quando nevar mais
- Neve caindo: Quantidade 0–500%, Velocidade 10–500%, Tamanho 50–300%
- Meus ajustes / Tudo aleatório / Restaurar tudo

Desfazer e refazer apenas para a neve da caixa de texto · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## Atualização / Solução de problemas

Substitua os arquivos, recarregue a extensão e atualize o claude.ai.

- Sem neve. Abra uma nova conversa e ative o floco de neve.
- A neve do Claude mudou. Verifique se há atualizações. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## Privacidade

Os ajustes ficam no navegador. A extensão não faz solicitações de rede. (`storage`, `https://claude.ai/*`)

[Guia completo (English)](../../docs/guide.md) · [MIT](../../LICENSE)
