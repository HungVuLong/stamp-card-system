# パン屋のスタンプカード

- チーム：チーム7
  - ゴー・カック・クオン（NGÔ KHẮC CƯỜNG）：PM
  - フン・ヴー・ロン（HUNG VU LONG）：BE・テックリード
  - グエン・グエン・フイ（NGUYEN NGUYEN HUY）：FE・QA
- テーマ：スタンプカード
- 依頼主：パン屋
- 発表で見せる操作：500円の会計でスタンプを1個付与し、スタンプが10個貯まったら300円割引券と交換できることを確認する。

## 起動方法

`index.html` をダブルクリックして、ブラウザで開く。

インストールやビルドは不要。Node.js もサーバーも使わない。

動作確認のときは、ブラウザのコンソール（F12 → Console）にエラーが出ていないことも確かめる。

サーバーやデータベースはない。データはブラウザの `localStorage` に保存する。

## 役割と担当ファイル

アプリは HTML・CSS・JavaScript だけで作る（React、TypeScript、Vite、Node.js は使わない）。各役割は自分のファイルだけを変更する。こうすると、3人が同時に作業しても衝突しにくい。

| 役割 | やること | 担当ファイル |
|---|---|---|
| PM | 画面への組み込み、README、通し確認、Task 1 の PR マージ | `index.html`、`js/main.js`（Task 8 の組み込み）、`README.md` |
| テックリード | 土台と FE/BE の約束（`docs/api.md`）を作る | `docs/api.md`、Task 1 で作る土台（`index.html`、`js/main.js`、各 JS/CSS の空ファイルと仮の `StampApi`） |
| BE | データの保存、ルール、計算（画面には触らない） | `js/store.js`、`js/rules.js`、`js/api.js` |
| FE | 画面の部品と見た目 | `js/checkout.js`、`js/card.js`、`css/style.css` |
| QA | Task 1 の動作確認、Task 9 の通し確認への協力 | ファイルは変更しない（確認結果は PR のコメントに書く） |

- テックリードと BE、FE と QA は同じ人が兼ねる
- `docs/api.md` が FE と BE の約束。変更できるのはテックリードだけ。変えたいときは FE と BE が合意してから、テックリードが書き換える
- FE は `StampApi`（`js/api.js` が公開する）の関数だけを呼ぶ。`localStorage` や `js/store.js` は直接触らない
- BE の関数が拒否するときは `Error` を throw し、その `message` をそのまま画面に出す
- `<script type="module">` は `file://` では動かないので使わない。通常の `<script>` を `store.js` → `rules.js` → `api.js` → `checkout.js` → `card.js` → `main.js` の順に読む
- 外部ライブラリと画像は使わない。表示には絵文字と色を使う

## 進め方

1. 要件は `docs/requirements.md`、タスクは `docs/tasks.md` にある（全9タスク）
2. `/create-issues` で、タスクを GitHub の Issue にする
3. **タスクを始めるときは `/start-task <役割>` を使う**（例：`/start-task FE`）。その Issue の担当者になり、新しいブランチが作られる。一度に取り組むタスクは1つだけで、終わったら止まる
4. Task 1（テックリード）を先に行う。Task 1 がマージされたあと、FE と BE が同時に始める
5. PR の説明に `Closes #番号` を書く。PR が main にマージされると、Issue は自動で閉じる
6. **PR を作った人は自分でマージしない。** 別のメンバーがそのブランチに切り替え、`index.html` をダブルクリックして開き、「完了の条件」を確認する。コンソールにエラーが出ていないことも確かめてから、マージする
