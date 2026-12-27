# Claude Snowroll

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · **日本語** · [한국어](../../docs/i18n/README.ko.md) · [简体中文](../../docs/i18n/README.zh-CN.md)

Chrome と Edge で claude.ai の雪をカスタマイズ。雪玉を転がして投げたり、積雪の高さを最大 1000% に設定したりできます。

**Claude 標準の降雪機能が必要です。** [claude.ai](https://claude.ai/)

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="高さ"> | <img src="../../docs/after.png" width="400" alt="高さ"> |

## インストール

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · リリースの ZIP を展開し、フォルダを保管します。
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. デベロッパーモードを有効にし、「パッケージ化されていない拡張機能を読み込む」で次のファイルを含むフォルダを選択します。 `manifest.json`
4. claude.ai で新しいチャットを開くか、タブを再読み込みしてください。

<details>
<summary>インストール (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="インストール">

<img src="../../docs/install-2.png" width="560" alt="インストール">

<img src="../../docs/install-4.png" width="560" alt="インストール">

</details>

## 試してみる

**高さ** → 300% · **地面の雪** → 80 px · **今すぐ積もらせる**

地面の雪の上でマウスをゆっくり動かすと雪玉ができます。つかんで上に投げてみましょう。

<img src="../../docs/ground-ball.png" width="400" alt="地面の雪">

| 設定を適用 | すべてランダム / すべてリセット |
| --- | --- |
| 雪玉 | 転がすときの増加量 0–500% · 最初の大きさ 30–250% · 最大サイズ 15–150 px · 最大サイズで崩れる |
| 積雪 | 高さ 10–1000% · 積もる速さ 0–30× · 地面の雪 0–1000 px · 地面の雪で入力欄を隠さない · 降雪量に合わせて積もる速度を上げる |
| 降雪 | 量 0–500% · 速さ 10–500% · 大きさ 50–300% |

取り消しとやり直しは入力欄の上の雪のみ · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## 更新 / トラブルシューティング

ファイルを置き換え、拡張機能と claude.ai を再読み込みします。

- 雪がありません。新しいチャットで雪の結晶ボタンをオンにしてください。
- Claude の雪の仕様が変わりました。更新を確認してください。 [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## プライバシー

設定はブラウザ内に保存されます。拡張機能は通信しません。 (`storage`, `https://claude.ai/*`)

[詳細ガイド (English)](../../docs/guide.md) · [MIT](../../LICENSE)
