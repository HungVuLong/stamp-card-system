# Task list

Team: PM / テックリード / BE / FE / QA

前提: `docs/requirements.md` に従い、HTML・CSS・JavaScript のみ。`index.html` をダブルクリックして動く（ビルド・サーバーなし）。データは `localStorage` のみ。

## 役割

- 各タスクには担当する「役割」だけを書く。誰がどのタスクを担当するかは、タスクを GitHub Issue にするときに決める（このファイルでは個人に固定しない）
- テックリードと BE、FE と QA は同じ人が兼ねてもよい

| 役割 | やること | 担当タスク |
|---|---|---|
| PM | 画面への組み込み、README、通し確認、Task 1 の PR マージ | 8, 9 |
| テックリード | 土台と FE/BE の約束（`docs/api.md`）を作る | 1 |
| BE | データの保存、ルール、計算 | 2, 3, 4 |
| FE | 画面の部品と見た目 | 5, 6, 7 |
| QA | Task 1 の動作確認、Task 9 の通し確認への協力 | （1 の確認、9 への協力） |

## 担当ごとのファイル

| 役割 | ファイル |
|---|---|
| テックリード | `docs/api.md`、Task 1 で作る土台（`index.html`、`js/main.js`、各 JS/CSS の空ファイルと仮の `StampApi`） |
| BE | `js/store.js`, `js/rules.js`, `js/api.js` |
| FE | `js/checkout.js`, `js/card.js`, `css/style.css` |
| PM | `index.html`, `js/main.js`（Task 8 の組み込み）、`README.md`（Task 9） |
| QA | ファイルは変更しない（確認結果は PR のコメントに書く） |

- `index.html` と `js/main.js` は Task 1 が作り、Task 8 が編集する。Task 8 は Task 1 のマージ後なので、同じ箇所を同時に触らない
- `docs/api.md` を変更するのはテックリードだけ。FE と BE の間で変更が必要になったら、2人が合意してからテックリードが書き換える

## FE と BE の約束

- `docs/api.md` が FE と BE の約束
- FE は `StampApi`（`js/api.js` が公開する）の関数だけを呼ぶ。`localStorage` や `js/store.js` は直接触らない
- BE は画面（DOM）に触らない
- `<script type="module">` は `file://` では動かないので使わない。通常の `<script>` を次の順に読む: `store.js` → `rules.js` → `api.js` → `checkout.js` → `card.js` → `main.js`
- 拒否するときは `Error` を throw し、その `message` をそのまま画面に出す
- ブラウザのコンソール（F12 → Console）から `StampApi` を直接呼べる
- 2つのエリアの要素の id は `checkout-area`（会計・スタンプ付与）と `card-area`（スタンプカード・特典交換）。`Checkout.mount` と `Card.render` は、渡された要素の中身を置き換えて描く
- `localStorage` のキー名は `stampCard`、値は `{"stamps": 数, "coupons": 数}` の JSON。`js/store.js` だけがこれを読み書きする

## 確認用の共通手順（Task 5, 6, 7, 9）

Task 4 のマージ前は `js/api.js` に仮の `StampApi`、マージ後は本物の `StampApi` が入っている。Task 5〜7 の確認は、どちらでも次の手順でできる。PR には、仮と本物のどちらで確認したかを書く。

- どちらの `StampApi` か調べる: コンソールで `typeof StampApi.setMock`。`"function"` なら仮、`"undefined"` なら本物
- 状態を決める（スタンプ N 個、割引券 M 枚にする）:
  - 仮: `StampApi.setMock({ stamps: N, coupons: M })` を実行する。再読み込みはしない（再読み込みすると初期値のスタンプ 3 個、割引券 0 枚に戻る）
  - 本物: `localStorage.setItem("stampCard", JSON.stringify({ stamps: N, coupons: M }))` を実行し、ページを再読み込みする
- リセットする: 仮は再読み込み（スタンプ 3 個、割引券 0 枚）。本物は `localStorage.clear()` を実行して再読み込み（スタンプ 0 個、割引券 0 枚）
- 部品を表示する（再読み込みのあとは、状態を決めてから実行する）:
  - 会計エリア: `Checkout.mount(document.getElementById("checkout-area"), { onChange: () => console.log("changed") })`
  - カードエリア: `Card.render(document.getElementById("card-area"))`

## 1. 動く土台を作る

- Role: テックリード
- What to do: `index.html`（「会計・スタンプ付与」と「スタンプカード・特典交換」の2エリアの枠。要素の id は `checkout-area` と `card-area`）、空の各 JS/CSS ファイル、`docs/api.md` を作る。`docs/api.md` には `localStorage` のキー名（`stampCard`）と値の形も書く。`StampApi` の全関数（`getState()` / `previewStamps(amountText)` / `addStamps(amountText)` / `redeem()`）と、返す値・投げるエラーを `docs/api.md` に書く。FE の部品の呼び出し方（`Checkout.mount(el, { onChange })` と `Card.render(el)`）も `docs/api.md` に書く。`js/api.js` には、下の「仮の StampApi の動作」どおりに動くモックを置く（この1回だけ他の担当のファイルを作る例外）
- 仮の StampApi の動作（`js/api.js`。メモリ上だけで動き、`localStorage` は使わない。再読み込みすると初期値に戻る）:
  - 初期値は `stamps: 3`、`coupons: 0`
  - `getState()` は `{ stamps, coupons, remaining }` を返す。`remaining` は 10 − `stamps`（10個以上は 0）
  - `previewStamps(text)` は、1円以上の整数なら 500円ごとに1個（端数切り捨て）の数を返す。それ以外は `会計金額は1円以上の整数で入力してください` を throw する
  - `addStamps(text)` は `previewStamps` と同じチェックをし、スタンプを増やして `{ added, state }` を返す。付与数が 0 のときは増やさない
  - `redeem()` は、スタンプが10個未満なら `スタンプが足りません` を throw する。10個以上なら `stamps` を 10 減らし `coupons` を 1 増やして、新しい状態を返す
  - 確認用に、モックだけの `StampApi.setMock({ stamps, coupons })` を置く。メモリ上の値をその場で書き換える。FE がスタンプ 0・9・10・12 個の表示を確認するために使う。Task 4 で本物に置き換えるときに削除する
- Done when:
  - 作成者の確認: `index.html` をダブルクリックすると2つのエリアの枠が表示され、コンソールにエラーが出ない
  - コンソールで `StampApi.getState()` を実行すると `{ stamps: 3, coupons: 0, remaining: 7 }` が表示される
  - コンソールで `StampApi.previewStamps("1200")` が `2` を表示し、`try { StampApi.previewStamps("abc") } catch (e) { console.log(e.message) }` が `会計金額は1円以上の整数で入力してください` を表示する
  - コンソールで `StampApi.setMock({ stamps: 12, coupons: 0 })` のあと `StampApi.redeem()` を実行すると `stamps: 2`、`coupons: 1`、`remaining: 8` の状態が表示される。続けて `try { StampApi.redeem() } catch (e) { console.log(e.message) }` が `スタンプが足りません` を表示する
  - QA の動作確認: QA がこのブランチを手元で開いて上の4点を確認し、PR に「確認OK」とコメントする
  - PM が、QA の「確認OK」を見たうえで PR をマージする
- Files touched: `index.html`, `js/main.js`, `docs/api.md`, `js/store.js`, `js/rules.js`, `js/api.js`, `js/checkout.js`, `js/card.js`, `css/style.css`
- Depends on: none

## 2. データの保存と読み込み（localStorage）

- Role: BE
- What to do: スタンプ数と割引券の枚数を、キー `stampCard`（値は `{"stamps": 数, "coupons": 数}` の JSON）で `localStorage` に保存・読み込みする。保存がなければ両方 0 を返す
- Done when: 初回（`localStorage.clear()` 後）にコンソールで `Store.load()` を実行すると `{ stamps: 0, coupons: 0 }` が表示される。`Store.save({ stamps: 12, coupons: 1 })` のあと `localStorage.getItem("stampCard")` が `{"stamps":12,"coupons":1}` を表示する。再読み込みして `Store.load()` を実行すると `{ stamps: 12, coupons: 1 }` が表示される。`localStorage.setItem("stampCard", JSON.stringify({ stamps: 9, coupons: 2 }))` のあと再読み込みして `Store.load()` を実行すると `{ stamps: 9, coupons: 2 }` が表示される（FE が本物の `StampApi` で状態を決めるときに使うため）。コンソールにエラーが出ない
- Files touched: `js/store.js`
- Depends on: 1（マージ済み）

## 3. スタンプ数の計算と金額チェック

- Role: BE
- What to do: 会計金額から付与スタンプ数を計算する（500円ごとに1個、端数切り捨て、上限なし）。会計金額が1円以上の整数かを調べ、不正なら `docs/api.md` で決めたメッセージの `Error` を投げる。10 − 現在のスタンプ数（10個以上は 0）を計算する
- Done when:
  - コンソールで `Rules.calcStamps(499)` が 0、`Rules.calcStamps(500)` が 1、`Rules.calcStamps(1200)` が 2 を表示する
  - コンソールで `Rules.remaining(7)` が 3、`Rules.remaining(12)` が 0 を表示する
  - コンソールで `Rules.parseAmount("1200")` が `1200` を返す
  - 次のコードを実行すると、5つの入力すべてで `Error` が `try-catch` で捕まり、`docs/api.md` のメッセージが表示される。`エラーにならなかった` は1つも表示されない
    ```js
    ["", "0", "-100", "12.5", "abc"].forEach(v => {
      try { Rules.parseAmount(v); console.log(JSON.stringify(v), "エラーにならなかった"); }
      catch (e) { console.log(JSON.stringify(v), e.message); }
    });
    ```
  - 予期しないエラー（`TypeError` など、`try-catch` で捕まえたメッセージが `docs/api.md` のものと違うエラーや、捕まえられずにコンソールに赤く出るエラー）が出ない
- Files touched: `js/rules.js`
- Depends on: 1（マージ済み）

## 4. スタンプ付与と特典交換を本物にする

- Role: BE
- What to do: 仮の `StampApi` を、`Store` と `Rules` を使った本物に置き換える（`docs/api.md` の形は変えない。モック専用の `setMock` は削除する）。`addStamps` は付与して保存する（付与数が 0 のときは増やさず保存もしない）。`redeem` はスタンプ10個未満なら「スタンプが足りません」を投げて拒否し、足りていればスタンプを10個減らして割引券を1枚増やして保存する（1回1枚のみ）
- Done when: `localStorage.clear()` 後、コンソールで `StampApi.addStamps("1200")` を実行すると `stamps` が 2 になる。続けて `StampApi.addStamps("5000")` で 12 になり、再読み込み後も `StampApi.getState()` が 12 を表示する。`StampApi.redeem()` で `{ stamps: 2, coupons: 1, remaining: 8 }` になる。もう一度 `StampApi.redeem()` を `try-catch` で実行すると `スタンプが足りません` が表示され、数字は変わらない。`StampApi.addStamps("abc")` を `try-catch` で実行すると `docs/api.md` のメッセージが表示され、数字は変わらない。`StampApi.setMock` が存在しない（`typeof StampApi.setMock` が `"undefined"`）。コンソールに予期しないエラーが出ない
- Files touched: `js/api.js`
- Depends on: 2, 3

## 5. 会計・スタンプ付与エリアの部品

- Role: FE
- What to do: `Checkout.mount(el, { onChange })` を作る。会計金額の入力欄、付与予定のスタンプ数（入力するたびに `previewStamps` で更新）、スタンプ付与ボタン、処理結果のメッセージを出す。付与に成功したら入力欄を空にして付与予定を 0 に戻し、`onChange()` を呼ぶ。エラーは赤いメッセージで出す。Task 1 の仮の `StampApi` で動かして作る
- Done when: 「確認用の共通手順」で、仮と本物のどちらの `StampApi` でも次を確認できる（PM の Task 8 で組み込まれるまでは、この手順で部品を表示する）。コンソールにエラーが出ない
  - 初期状態: 共通手順でスタンプ 3 個、割引券 0 枚にしてから、会計エリアを表示する
  - 入力欄に `1200` と打つと、付与予定が「2個」になる
  - 入力欄を空にして付与ボタンを押すと、赤字でエラーが出る
  - `1200` で付与ボタンを押すと、入力欄が空に戻り、付与予定が 0 になり、コンソールに `changed` が出力され、`StampApi.getState().stamps` が `5`（3 + 2）になる
- Files touched: `js/checkout.js`
- Depends on: 1（マージ済み）

## 6. スタンプカード・特典交換エリアの部品

- Role: FE
- What to do: `Card.render(el)` を作る。10個の枠に付与済みの数だけ 🍞 を出す（10個以上は全枠を埋める）、現在のスタンプ総数（別表示）、特典交換までに必要なスタンプ数、交換済みの割引券の枚数、300円割引券への交換ボタンを出す。スタンプが10個未満のとき交換ボタンはグレーで押せない。交換ボタンを押したら `StampApi.redeem()` を呼び、成功したら自分で表示を描き直す。エラーが返ったときはメッセージを出す。Task 1 の仮の `StampApi` で動かして作る
- Done when: 「確認用の共通手順」で、仮と本物のどちらの `StampApi` でも次を確認できる。`N` を 0、9、10、12 に変えて、そのたびに共通手順で「スタンプ N 個、割引券 0 枚」の状態を決めてからカードエリアを表示し、次の表示になる。コンソールにエラーが出ない
  - スタンプ 0 個: 🍞 が 0 個（10枠すべて空）、総数 0、必要数 10、交換ボタンがグレーで押せない
  - スタンプ 9 個: 🍞 が 9 個、総数 9、必要数 1、交換ボタンがグレーで押せない
  - スタンプ 10 個: 🍞 が 10 個（全枠が埋まる）、総数 10、必要数 0、交換ボタンが押せる
  - スタンプ 12 個: 🍞 は 10 個（全枠が埋まる）、総数は別に「12」と表示、必要数 0、交換ボタンが押せる
  - 特典交換後（スタンプ 12 個、割引券 0 枚から交換ボタンを1回押す）: 🍞 が 2 個、総数 2、必要数 8、割引券 1 枚、交換ボタンがグレーに変わる。さらに押そうとしても何も起きない
  - 特典交換後（スタンプ 10 個、割引券 0 枚から交換ボタンを1回押す）: 🍞 が 0 個、総数 0、必要数 10、割引券 1 枚、交換ボタンがグレーに変わる
- Files touched: `js/card.js`
- Depends on: 1（マージ済み）

## 7. 見た目を整える（色・絵文字・ボタン）

- Role: FE
- What to do: 2つのエリアを見やすく配置し、色で整える。画像は使わず、絵文字と色だけで表現する。押せないボタンはグレー、エラーは赤、🍞 の枠は空の枠と見分けがつくようにする
- Done when: Task 8 の組み込み前でも、「確認用の共通手順」だけで、仮と本物のどちらの `StampApi` でも次を確認できる。コンソールにエラーが出ない
  - 表示の準備: `Checkout.mount(document.getElementById("checkout-area"), { onChange: () => Card.render(document.getElementById("card-area")) })` と `Card.render(document.getElementById("card-area"))` の2行を実行し、2つのエリアに部品を表示する（`onChange` でカードが描き直される）
  - 2つのエリアが縦または横に並んで読みやすく表示される
  - 共通手順でスタンプ 9 個にしてカードエリアを表示すると、交換ボタンがグレーで、埋まった枠 9 個と空の枠 1 個が見分けられる
  - 共通手順でスタンプ 12 個にしてカードエリアを表示すると、交換ボタンが押せる色になり、10 枠すべてが埋まって見える
  - 会計エリアで入力欄を空にして付与ボタンを押すと、エラーメッセージが赤で表示される
- Files touched: `css/style.css`
- Depends on: 5, 6

## 8. FE の部品を画面に組み込む

- Role: PM
- What to do: `js/main.js` で、`Checkout.mount` と `Card.render` を2つのエリアに組み込む。会計エリアで付与に成功（`onChange`）したら、カードエリアを描き直す。特典交換のあともカードエリアが最新になるようにする
- Done when: `localStorage.clear()` 後に `index.html` を開き、BE の本物の `StampApi` で次を画面だけで確認できる。コンソールにエラーが出ない
  - `1200` を入力して付与すると、カードエリアの 🍞 が 2 個になり、総数 2、必要数 8 に更新される
  - 続けて `5000` を付与すると、🍞 が 10 個（全枠が埋まる）、総数 12、必要数 0 になり、交換ボタンが押せるようになる
  - 交換ボタンを押すと、🍞 が 2 個、総数 2、必要数 8、割引券 1 枚に更新され、交換ボタンがグレーに戻る（付与後だけでなく、交換後も更新される）
- Files touched: `js/main.js`, `index.html`
- Depends on: 4, 5, 6

## 9. README と通し確認

- Role: PM（QA が通し確認に協力する）
- What to do: PM が `README.md` に「ダブルクリックで動かす方法」と「デモで見せる1つの操作」を書く。PM と QA が一緒に、`docs/requirements.md` の全項目を通しで操作し、まだ動かない点を一覧にして PR に書く（直すのは担当のタスクとして別に起こす）。QA は確認の手順と結果を PR のコメントに残す
- Done when: Task 8 のあとなので、本物の `StampApi` で `index.html` を開き、画面だけを使って次がすべて確認できる。コンソールにエラーが出ない
  - 各ケースは前のケースの結果を引き継がない。**ケースの最初に必ずリセットする**（コンソールで `localStorage.clear()` を実行し、ページを再読み込みして、スタンプ 0 個、割引券 0 枚にする）。リセット後の最初の画面でスタンプ 0 個、割引券 0 枚になっていることを見てから始める
  - ケース1 基本の流れ（リセット後: スタンプ 0、割引券 0）: `1200` を付与するとスタンプ 2 個 → `5000` を付与するとスタンプ 12 個 → 交換ボタンを1回押すとスタンプ 2 個、割引券 1 枚 → 再読み込みしても同じ数字
  - ケース2 500円ちょうど（リセット後: スタンプ 0、割引券 0）: `500` を入力すると付与予定が 1 個になり、付与するとスタンプが 0 個から 1 個になる
  - ケース3 不正な金額（リセット後: スタンプ 0、割引券 0）: 空欄、`0`、`-100`、`12.5`、`abc` の順に付与ボタンを押すと、そのたびに赤いエラーが出て、スタンプは 0 個のまま
  - ケース4 499円を2回（リセット後: スタンプ 0、割引券 0）: `499` で付与ボタンを押してもスタンプは 0 個のまま。もう一度 `499` で押しても 0 個のまま（端数は繰り越されず、合計 998 円でも付与されない）。割引券も 0 枚のまま
  - ケース5 スタンプ 20 個からの交換（リセット後: スタンプ 0、割引券 0）: `10000` を付与してスタンプ 20 個にする。交換ボタンを1回押すと、スタンプ 10 個、割引券 1 枚になる（一括交換にならない）。交換ボタンはまだ押せる
  - ケース6 10個未満（リセット後: スタンプ 0、割引券 0）: スタンプ 0 個で交換ボタンがグレーで押せない。`4500` を付与してスタンプ 9 個にしても、交換ボタンはグレーで押せない
  - ケース7 ブラウザを閉じて開き直す（リセット後: スタンプ 0、割引券 0）: `5000` を付与して交換し（スタンプ 0 個、割引券 1 枚）、続けて `1200` を付与する（スタンプ 2 個、割引券 1 枚）。この数字を控えてブラウザを完全に閉じ、もう一度 `index.html` を開くと、スタンプ 2 個、割引券 1 枚、必要数 8 が表示される
  - QA が上のケース1〜7を、それぞれリセットしてから自分でも通して、PR に「確認OK」とコメントしている
  - 動かない点の一覧が PR に書かれている
- Files touched: `README.md`
- Depends on: 4, 7, 8

---

## 担当ごとの数

- PM: 2（8, 9）、加えて Task 1 の PR マージ
- テックリード: 1（1）
- BE: 3（2, 3, 4）
- FE: 3（5, 6, 7）
- QA: ファイル変更を伴うタスクなし。Task 1 の動作確認と Task 9 の通し確認に協力
- 合計: 9
