# Claude Snowroll

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · **简体中文**

在 Chrome 和 Edge 中自定义 claude.ai 的降雪效果。滚雪球、扔雪球，或将积雪高度调到 1000%。

**需要 Claude 自带的降雪效果。** [claude.ai](https://claude.ai/)

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="高度"> | <img src="../../docs/after.png" width="400" alt="高度"> |

## 安装

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · 解压发行版 ZIP 文件并保留文件夹。
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. 开启开发者模式，点击“加载已解压的扩展程序”，选择包含以下文件的文件夹。 `manifest.json`
4. 请在 claude.ai 打开新对话或刷新当前标签页。

<details>
<summary>安装 (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="安装">

<img src="../../docs/install-2.png" width="560" alt="安装">

<img src="../../docs/install-4.png" width="560" alt="安装">

</details>

## 试一试

**高度** → 300% · **地面积雪** → 80 px · **立即填满**

在地面积雪上缓慢移动鼠标滚出雪球，抓住它向上抛。

<img src="../../docs/ground-ball.png" width="400" alt="地面积雪">

| 应用我的设置 | 全部随机 / 全部重置 |
| --- | --- |
| 雪球 | 滚动时的增长量 0–500% · 初始大小 30–250% · 最大尺寸 15–150 px · 达到最大尺寸时碎裂 |
| 积雪 | 高度 10–1000% · 堆积速度 0–30× · 地面积雪 0–1000 px · 避免地面积雪遮挡输入框 · 雪越大，积雪越快 |
| 降雪 | 数量 0–500% · 速度 10–500% · 大小 50–300% |

撤销和重做仅适用于输入框上的积雪 · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## 更新 / 故障排除

替换文件，重新加载扩展程序并刷新 claude.ai。

- 没有雪。请打开新对话并开启雪花按钮。
- Claude 的降雪效果已更改，请检查更新。 [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## 隐私

设置保存在浏览器中。此扩展程序不会发送网络请求。 (`storage`, `https://claude.ai/*`)

[详细指南 (English)](../../docs/guide.md) · [MIT](../../LICENSE)
