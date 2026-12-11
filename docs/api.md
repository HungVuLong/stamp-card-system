# FE と BE の約束（API）

このファイルは **FE と BE の約束**です。変更できるのはテックリードだけです。変更が必要になったら、FE と BE が合意してからテックリードが書き換えます。

- FE は `StampApi` の関数だけを呼びます。`localStorage` や `Store` を直接触りません
- BE は画面（DOM）を触りません
- 拒否するときは `Error` を throw し、その `message` をそのまま画面に出します
- ブラウザのコンソール（F12 → Console）から `StampApi` を直接呼べます
- Task 4 がマージされるまでは `js/api.js` の**仮の `StampApi`（モック）**が動きます。マージ後は本物に変わりますが、下の形は変わりません

## ファイルの読み込み順

`<script type="module">` は `file://` では動かないので使いません。`index.html` で通常の `<script>` を次の順に読みます。

`js/store.js` → `js/rules.js` → `js/api.js` → `js/checkout.js` → `js/card.js` → `js/main.js`

## 保存するデータ（localStorage）

- キー名: `stampCard`
- 値: `{"stamps": 数, "coupons": 数}` の JSON 文字列（例: `{"stamps":12,"coupons":1}`）
- `stamps` は現在のスタンプ数、`coupons` は交換済みの割引券の枚数。どちらも 0 以上の整数
- 読み書きするのは `js/store.js` だけです。FE は触りません
- 保存がないときは `{ stamps: 0, coupons: 0 }` として扱います
- スタンプ付与または特典交換が正常に完了するたびに、最新の値を保存します

## 画面の2つのエリア

`index.html` の要素の id は次の2つです。

- `checkout-area`: 会計・スタンプ付与エリア
- `card-area`: スタンプカード・特典交換エリア

`Checkout.mount` と `Card.render` は、渡された要素の中身を置き換えて描きます。

## FE が作る部品

### `Checkout.mount(el, { onChange })`

- `el`: 描き先の要素（`document.getElementById("checkout-area")`）
- `onChange`: スタンプ付与に成功したあとに呼ぶ関数。省略できます
- 会計金額の入力欄、付与予定のスタンプ数、スタンプ付与ボタン、処理結果のメッセージを描きます
- 付与に成功したら、入力欄を空に戻し、付与予定を 0 に戻してから `onChange()` を呼びます
- 金額が不正なとき・付与できなかったときは、`Error.message` を赤いメッセージで出します

### `Card.render(el)`

- `el`: 描き先の要素（`document.getElementById("card-area")`）
- 現在のスタンプ総数、特典交換までに必要なスタンプ数、10枠のスタンプカード、300円割引券への交換ボタン、交換済みの割引券の枚数を描きます
- 交換に成功したら、自分で表示を描き直します
- スタンプが 10 個未満のときは、交換ボタンをグレーにして押せなくします

## `StampApi`（`js/api.js` が公開する）

返す状態 `{ stamps, coupons, remaining }` の意味:

- `stamps`: 現在のスタンプ総数
- `coupons`: 交換済みの割引券の枚数
- `remaining`: 特典交換までに必要なスタンプ数。`10 - stamps`（`stamps` が 10 以上のときは `0`）

| 関数 | 引数 | 返す値 | エラー |
|---|---|---|---|
| `getState()` | なし | `{ stamps, coupons, remaining }`（コピー） | なし |
| `previewStamps(amountText)` | 会計金額の文字列（例: `"1200"`） | 付与予定のスタンプ数（数値） | 金額が不正なら `Error` |
| `addStamps(amountText)` | 会計金額の文字列 | `{ added, state }`。`added` は今回付与した数、`state` は付与後の状態 | 金額が不正なら `Error` |
| `redeem()` | なし | 交換後の `{ stamps, coupons, remaining }` | スタンプが 10 個未満なら `Error` |

### 計算のルール

- 500円ごとにスタンプ 1 個。端数は切り捨て、次回に繰り越さない（499円 → 0個、500円 → 1個、1,200円 → 2個）
- 1回の会計で付与するスタンプ数の上限はない
- `addStamps` の付与数が 0 のときは、スタンプを増やさず、保存もしない
- `redeem` は 1 回でスタンプを 10 個減らし、割引券を 1 枚増やす（一括交換はしない）。余ったスタンプは残る

### 金額が不正なとき

1円以上の整数だけが有効です。それ以外（空欄、`0`、負の数、小数、数字以外）は、次のメッセージの `Error` を throw します。

```text
会計金額は1円以上の整数で入力してください
```

`try { StampApi.previewStamps("abc") } catch (e) { console.log(e.message) }` で確認できます。

## エラーメッセージ

| 状況 | メッセージ |
|---|---|
| 会計金額が1円以上の整数でない | `会計金額は1円以上の整数で入力してください` |
| スタンプが 10 個未満で交換しようとした | `スタンプが足りません` |

FE はメッセージを書き換えず、`Error.message` をそのまま画面に出します。

## モック専用の `StampApi.setMock({ stamps, coupons })`（Task 1 だけ）

- 仮の `js/api.js` にだけあります。FE がスタンプ 0・9・10・12 個の表示を確認するために使います
- メモリ上の値をその場で書き換えます。`localStorage` も再読み込みも使いません
- **Task 4 で本物に置き換えるときに削除します。** 本物に `setMock` はありません（`typeof StampApi.setMock` が `"undefined"`）

## BE が作る中身（FE は呼びません）

| 関数 | 役割 | タスク |
|---|---|---|
| `Store.load()` / `Store.save({ stamps, coupons })` | `localStorage` キー `stampCard` の読み書き | Task 2 |
| `Rules.calcStamps(amount)` | 会計金額から付与スタンプ数を計算 | Task 3 |
| `Rules.remaining(stamps)` | `10 - stamps`（10 以上は 0） | Task 3 |
| `Rules.parseAmount(text)` | 会計金額を整数にする。不正なら `Error` を throw | Task 3 |
