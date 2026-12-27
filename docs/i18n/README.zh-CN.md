# Claude Snowroll：claude.ai 雪景效果扩展程序（Chrome 和 Edge）

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · 简体中文

[claude.ai](https://claude.ai/) 的新对话页面会下雪，有了这个扩展程序，你就可以玩这些雪。你可以滚出更大的雪球扔着玩，把积雪堆到正常高度的 1000%，让雪下得大一点或小一点。地面上也可以铺一层雪。免费开源，支持 Chrome 和 Edge。

需要 Claude 自带的降雪效果。

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="claude.ai 新对话页面上正常高度的积雪"> | <img src="../../docs/after.png" width="400" alt="积雪高度为 1000% 的同一页面"> |

## 安装

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · 解压发行版 ZIP 文件并保留文件夹。
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. 开启开发者模式，点击“加载已解压的扩展程序”，选择包含以下文件的文件夹。 `manifest.json`
4. 请在 claude.ai 打开新对话或刷新当前标签页。

<details>
<summary>安装截图 (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="已开启开发者模式的 Chrome 扩展程序页面">

<img src="../../docs/install-2.png" width="560" alt="点击“加载已解压的扩展程序”并选择 claude-snowroll 文件夹">

<img src="../../docs/install-4.png" width="560" alt="将 claude-snowroll 固定到 Chrome 工具栏">

</details>

## 在 claude.ai 上滚雪球、扔雪球

将“高度”设为 300%，“地面积雪”设为 80 px，然后点击“立即填满”。在地面积雪上缓慢移动鼠标滚出雪球，抓住它向上抛。

<img src="../../docs/ground-ball.png" width="400" alt="claude.ai 输入框下方，地面积雪上的一个雪球">

## 雪景设置

- 雪球：滚动时的增长量 0–500%、初始大小 30–250%、最大尺寸 15–150 px、达到最大尺寸时碎裂
- 积雪：高度 10–1000%、堆积速度 0–30×、地面积雪 0–1000 px、避免地面积雪遮挡输入框、雪越大，积雪越快
- 降雪：数量 0–500%、速度 10–500%、大小 50–300%
- 应用我的设置 / 全部随机 / 全部重置

撤销和重做仅适用于输入框上的积雪 · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## 更新 / 故障排除

替换文件，重新加载扩展程序并刷新 claude.ai。

- 没有雪。请打开新对话并开启雪花按钮。
- Claude 的降雪效果已更改，请检查更新。 [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## 隐私

设置保存在浏览器中。此扩展程序不会发送网络请求。 (`storage`, `https://claude.ai/*`)

[详细指南 (English)](../../docs/guide.md) · [MIT](../../LICENSE)
