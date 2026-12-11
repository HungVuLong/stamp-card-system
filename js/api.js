// js/api.js
// 担当: BE（Task 4）
// 本物の StampApi。Store（localStorage）と Rules（計算・チェック）を使う。
// 形は docs/api.md のとおり。モック専用の setMock はない。

(function () {
  "use strict";

  var STAMPS_PER_CARD = 10;
  var NOT_ENOUGH_STAMPS_MESSAGE = "スタンプが足りません";

  function toState(saved) {
    return {
      stamps: saved.stamps,
      coupons: saved.coupons,
      remaining: Rules.remaining(saved.stamps),
    };
  }

  // 現在の状態を返す
  function getState() {
    return toState(Store.load());
  }

  // 付与されるスタンプ数だけを返す。金額が不正なら Error を throw する
  function previewStamps(amountText) {
    return Rules.calcStamps(Rules.parseAmount(amountText));
  }

  // スタンプを付与して保存し、{ added, state } を返す
  // 付与数が 0 のときは増やさず、保存もしない
  function addStamps(amountText) {
    var added = previewStamps(amountText);
    var current = Store.load();

    if (added > 0) {
      Store.save({
        stamps: current.stamps + added,
        coupons: current.coupons,
      });
    }

    return { added: added, state: getState() };
  }

  // スタンプ 10 個を割引券 1 枚に交換して保存し、新しい状態を返す
  // 10 個未満なら Error を throw する（1 回 1 枚のみ）
  function redeem() {
    var current = Store.load();

    if (current.stamps < STAMPS_PER_CARD) {
      throw new Error(NOT_ENOUGH_STAMPS_MESSAGE);
    }

    Store.save({
      stamps: current.stamps - STAMPS_PER_CARD,
      coupons: current.coupons + 1,
    });

    return getState();
  }

  window.StampApi = {
    getState: getState,
    previewStamps: previewStamps,
    addStamps: addStamps,
    redeem: redeem,
  };
})();
