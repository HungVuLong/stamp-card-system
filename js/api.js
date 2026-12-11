// js/api.js
// 担当: BE（Task 4 で本物に置き換える）
// Task 1 では「仮の StampApi（モック）」だけを置く。
// メモリ上だけで動き、localStorage は使わない。再読み込みすると初期値に戻る。

(function () {
  "use strict";

  var STAMPS_PER_CARD = 10;
  var YEN_PER_STAMP = 500;
  var INVALID_AMOUNT_MESSAGE = "会計金額は1円以上の整数で入力してください";
  var NOT_ENOUGH_STAMPS_MESSAGE = "スタンプが足りません";

  // 仮の状態（モック専用）
  var state = { stamps: 3, coupons: 0 };

  function toAmount(text) {
    var text2 = typeof text === "string" ? text.trim() : String(text);
    if (!/^[0-9]+$/.test(text2)) {
      throw new Error(INVALID_AMOUNT_MESSAGE);
    }
    var amount = parseInt(text2, 10);
    if (!(amount >= 1)) {
      throw new Error(INVALID_AMOUNT_MESSAGE);
    }
    return amount;
  }

  function calcStamps(amount) {
    return Math.floor(amount / YEN_PER_STAMP);
  }

  function remaining(stamps) {
    return Math.max(0, STAMPS_PER_CARD - stamps);
  }

  function snapshot() {
    return {
      stamps: state.stamps,
      coupons: state.coupons,
      remaining: remaining(state.stamps),
    };
  }

  var StampApi = {
    // 現在の状態を返す（コピーを返すので、呼び出し側で書き換えても影響しない）
    getState: function () {
      return snapshot();
    },

    // 付与されるスタンプ数だけを返す。金額が不正なら Error を throw する
    previewStamps: function (amountText) {
      return calcStamps(toAmount(amountText));
    },

    // スタンプを付与して { added, state } を返す。付与数が 0 のときは増やさない
    addStamps: function (amountText) {
      var added = calcStamps(toAmount(amountText));
      if (added > 0) {
        state.stamps = state.stamps + added;
      }
      return { added: added, state: snapshot() };
    },

    // スタンプ 10 個を割引券 1 枚に交換する。10 個未満なら Error を throw する
    redeem: function () {
      if (state.stamps < STAMPS_PER_CARD) {
        throw new Error(NOT_ENOUGH_STAMPS_MESSAGE);
      }
      state.stamps = state.stamps - STAMPS_PER_CARD;
      state.coupons = state.coupons + 1;
      return snapshot();
    },
  };

  // モック専用: メモリ上の状態をその場で書き換える（FE の表示確認用）
  // Task 4 で本物に置き換えるときに削除する
  StampApi.setMock = function (next) {
    if (next && typeof next === "object") {
      if (typeof next.stamps === "number" && isFinite(next.stamps)) {
        state.stamps = Math.max(0, Math.trunc(next.stamps));
      }
      if (typeof next.coupons === "number" && isFinite(next.coupons)) {
        state.coupons = Math.max(0, Math.trunc(next.coupons));
      }
    }
    return snapshot();
  };

  window.StampApi = StampApi;
})();
