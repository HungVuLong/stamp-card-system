// js/checkout.js
// 担当: FE（Task 5）
// Checkout.mount(el, { onChange }) を公開する。

(function () {
  "use strict";

  function mount(el, options) {
    var onChange = options && typeof options.onChange === "function" ? options.onChange : null;
    var submitting = false;

    el.innerHTML =
      "<h2>会計・スタンプ付与</h2>" +
      '<form class="checkout-form" novalidate>' +
      '<label class="checkout-label">会計金額（円）' +
      '<input type="text" class="checkout-amount" inputmode="numeric" autocomplete="off" placeholder="例: 1200" />' +
      "</label>" +
      '<p class="checkout-preview">獲得予定スタンプ: <strong class="checkout-preview-count">0</strong>個</p>' +
      '<button type="submit" class="checkout-submit">スタンプを付与する</button>' +
      '<p class="checkout-error error-message" role="alert"></p>' +
      '<p class="checkout-message" role="status" aria-live="polite"></p>' +
      "</form>";

    var form = el.querySelector(".checkout-form");
    var input = el.querySelector(".checkout-amount");
    var countEl = el.querySelector(".checkout-preview-count");
    var button = el.querySelector(".checkout-submit");
    var errorEl = el.querySelector(".checkout-error");
    var messageEl = el.querySelector(".checkout-message");

    function showError(message) {
      errorEl.textContent = message;
    }

    function showMessage(message, kind) {
      messageEl.textContent = message;
      messageEl.className = "checkout-message" + (message && kind ? " checkout-message-" + kind : "");
    }

    function setPreview(count) {
      countEl.textContent = String(count);
    }

    function updatePreview() {
      var rawValue = input.value;
      showMessage("");
      if (rawValue.trim() === "") {
        showError("");
        setPreview(0);
        return;
      }
      try {
        setPreview(StampApi.previewStamps(rawValue));
        showError("");
      } catch (err) {
        showError(err.message);
        setPreview(0);
      }
    }

    function getAddedStamps(result, rawValue) {
      if (result && typeof result.addedStamps === "number") {
        return result.addedStamps;
      }
      if (result && typeof result.added === "number") {
        return result.added;
      }
      if (window.Rules && typeof window.Rules.parseAmount === "function" && typeof window.Rules.calcStamps === "function") {
        return window.Rules.calcStamps(window.Rules.parseAmount(rawValue));
      }
      return 0;
    }

    function submit() {
      if (submitting) {
        return;
      }
      submitting = true;
      var rawValue = input.value;
      var state = null;
      try {
        var result = StampApi.addStamps(rawValue);
        var addedStamps = getAddedStamps(result, rawValue);
        state = result && result.state ? result.state : StampApi.getState();
        input.value = "";
        showError("");
        setPreview(0);
        if (addedStamps > 0) {
          showMessage("スタンプを" + addedStamps + "個付与しました。", "success");
        } else {
          showMessage("500円未満のため、スタンプは付与されません。", "info");
        }
      } catch (err) {
        showMessage("");
        showError(err.message);
      }
      submitting = false;
      if (state && onChange) {
        onChange(state);
      }
    }

    input.addEventListener("input", updatePreview);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      submit();
    });
  }

  window.Checkout = { mount: mount };
})();
