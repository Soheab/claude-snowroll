# Claude Snowroll：claude.ai の雪をカスタマイズする拡張機能（Chrome・Edge 対応）

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · 日本語 · [한국어](../../docs/i18n/README.ko.md) · [简体中文](../../docs/i18n/README.zh-CN.md)

[claude.ai](https://claude.ai/) の新しいチャット画面には雪が降ります。この拡張機能を使うと、その雪でもっと遊べます。大きな雪玉を転がして投げたり、雪を通常の 1000% の高さまで積もらせたり、降る量を増やしたり減らしたりできます。地面に雪を積もらせることもできます。無料のオープンソースで、Chrome と Edge で使えます。

Claude 標準の降雪機能が必要です。

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="claude.ai の新しいチャットに積もった、通常の高さの雪"> | <img src="../../docs/after.png" width="400" alt="積雪の高さを 1000% にした同じページ"> |

## インストール

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · リリースの ZIP を展開し、フォルダを保管します。
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. デベロッパーモードを有効にし、「パッケージ化されていない拡張機能を読み込む」で次のファイルを含むフォルダを選択します。 `manifest.json`
4. claude.ai で新しいチャットを開くか、タブを再読み込みしてください。

<details>
<summary>インストール画面のスクリーンショット (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="デベロッパーモードを有効にした Chrome の拡張機能ページ">

<img src="../../docs/install-2.png" width="560" alt="「パッケージ化されていない拡張機能を読み込む」をクリックして claude-snowroll フォルダを選択する画面">

<img src="../../docs/install-4.png" width="560" alt="claude-snowroll を Chrome のツールバーに固定する画面">

</details>

## claude.ai で雪玉を転がして投げる

「高さ」を 300%、「地面の雪」を 80 px にして、「今すぐ積もらせる」をクリックします。地面の雪の上でマウスをゆっくり動かすと雪玉ができます。つかんで上に投げてみましょう。

<img src="../../docs/ground-ball.png" width="400" alt="claude.ai の入力欄の下で、地面の雪の上にある雪玉">

## 雪の設定

- 雪玉：転がすときの増加量 0–500%、最初の大きさ 30–250%、最大サイズ 15–150 px、最大サイズで崩れる
- 積雪：高さ 10–1000%、積もる速さ 0–30×、地面の雪 0–1000 px、地面の雪で入力欄を隠さない、降雪量に合わせて積もる速度を上げる
- 降雪：量 0–500%、速さ 10–500%、大きさ 50–300%
- 設定を適用 / すべてランダム / すべてリセット

取り消しとやり直しは入力欄の上の雪のみ · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## 更新 / トラブルシューティング

ファイルを置き換え、拡張機能と claude.ai を再読み込みします。

- 雪がありません。新しいチャットで雪の結晶ボタンをオンにしてください。
- Claude の雪の仕様が変わりました。更新を確認してください。 [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## プライバシー

設定はブラウザ内に保存されます。拡張機能は通信しません。 (`storage`, `https://claude.ai/*`)

[詳細ガイド (English)](../../docs/guide.md) · [MIT](../../LICENSE)
