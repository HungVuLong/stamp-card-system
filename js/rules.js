// js/rules.js
// 担当: BE（Task 3）
// 会計金額のチェックとスタンプ数の計算だけを行う。DOM には触らない。
// 本物の StampApi（Task 4）から使う。FE は直接触らない。

(function () {
  "use strict";

  var YEN_PER_STAMP = 500;
  var STAMPS_PER_CARD = 10;
  var INVALID_AMOUNT_MESSAGE = "会計金額は1円以上の整数で入力してください";

  // 会計金額（1円以上の整数）を数値にする。不正なら Error を throw する
  function parseAmount(text) {
    var source = typeof text === "string" ? text.trim() : String(text);

    if (!/^[0-9]+$/.test(source)) {
      throw new Error(INVALID_AMOUNT_MESSAGE);
    }

    var amount = parseInt(source, 10);
    if (!(amount >= 1)) {
      throw new Error(INVALID_AMOUNT_MESSAGE);
    }

    return amount;
  }

  // 会計金額から付与するスタンプ数を計算する（500円ごとに1個、端数切り捨て、上限なし）
  function calcStamps(amount) {
    return Math.floor(amount / YEN_PER_STAMP);
  }

  // 特典交換までに必要なスタンプ数（10 - stamps。10個以上のときは 0）
  function remaining(stamps) {
    return Math.max(0, STAMPS_PER_CARD - stamps);
  }

  window.Rules = {
    parseAmount: parseAmount,
    calcStamps: calcStamps,
    remaining: remaining,
  };
})();
