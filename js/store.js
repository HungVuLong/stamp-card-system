// js/store.js
// 担当: BE（Task 2）
// localStorage（キー: stampCard）の読み書きだけを行う。
// FE は直接触らない。本物の StampApi（Task 4）から使う。
//
// 保存する値: {"stamps": 数, "coupons": 数} の JSON 文字列
// 保存がないとき・値が壊れているときは { stamps: 0, coupons: 0 } として扱う。

(function () {
  "use strict";

  var STORAGE_KEY = "stampCard";

  // 0 以上の整数だけを保存・読み込みする
  function toCount(value) {
    if (typeof value !== "number" || !isFinite(value)) {
      return 0;
    }
    return Math.max(0, Math.trunc(value));
  }

  function emptyState() {
    return { stamps: 0, coupons: 0 };
  }

  // localStorage から読み込む。保存がないときは { stamps: 0, coupons: 0 }
  function load() {
    var raw;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      // localStorage が使えない環境でも画面を止めない
      return emptyState();
    }

    if (raw === null) {
      return emptyState();
    }

    var data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return emptyState();
    }

    if (data === null || typeof data !== "object") {
      return emptyState();
    }

    return { stamps: toCount(data.stamps), coupons: toCount(data.coupons) };
  }

  // localStorage に保存する。保存した値を返す
  function save(state) {
    var next = {
      stamps: toCount(state ? state.stamps : 0),
      coupons: toCount(state ? state.coupons : 0),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  }

  window.Store = {
    load: load,
    save: save,
  };
})();
