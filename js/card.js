// js/card.js
// 担当: FE（Task 6）
// Card.render(el) を公開する。docs/api.md の仕様どおり、el の中身を置き換えて描く。
// FE は StampApi の関数だけを呼ぶ（localStorage / Store は触らない）。

(function () {
  "use strict";

  var SLOT_COUNT = 10;
  var FILLED_SLOT = "🍞";
  var EMPTY_SLOT = "⬜";

  // 交換処理中の要素（二重送信防止）
  var busyElements = [];

  function create(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function createRow(label, value, valueClass) {
    var row = create("p", "card-row");
    row.appendChild(create("span", "card-label", label));
    row.appendChild(create("strong", valueClass, String(value)));
    return row;
  }

  function draw(el, errorMessage) {
    var state = StampApi.getState();
    var canRedeem = state.stamps >= SLOT_COUNT;
    var filled = Math.min(state.stamps, SLOT_COUNT);

    el.textContent = "";
    el.appendChild(create("h2", "", "スタンプカード・特典交換"));

    el.appendChild(createRow("スタンプ総数：", state.stamps, "card-total"));
    el.appendChild(
      createRow("特典交換までに必要なスタンプ数：", state.remaining, "card-remaining")
    );

    var slots = create("div", "stamp-slots");
    for (var i = 0; i < SLOT_COUNT; i++) {
      var isFilled = i < filled;
      slots.appendChild(
        create("span", isFilled ? "stamp-slot filled" : "stamp-slot empty", isFilled ? FILLED_SLOT : EMPTY_SLOT)
      );
    }
    el.appendChild(slots);

    el.appendChild(createRow("交換済みの割引券：", state.coupons + "枚", "card-coupons"));

    var button = create("button", "redeem-button", "300円割引券に交換する");
    button.type = "button";
    button.disabled = !canRedeem;
    button.addEventListener("click", function () {
      redeem(el);
    });
    el.appendChild(button);

    var message = create("p", "card-message error-message", errorMessage || "");
    message.setAttribute("role", "alert");
    el.appendChild(message);
  }

  function redeem(el) {
    if (busyElements.indexOf(el) !== -1) {
      return;
    }
    busyElements.push(el);

    var button = el.querySelector(".redeem-button");
    if (button) {
      button.disabled = true;
    }

    var errorMessage = "";
    try {
      StampApi.redeem();
    } catch (e) {
      errorMessage = e && e.message ? e.message : String(e);
    }

    try {
      draw(el, errorMessage);
    } finally {
      busyElements.splice(busyElements.indexOf(el), 1);
    }
  }

  var Card = {
    render: function (el) {
      if (!el) {
        throw new Error("Card.render: 描き先の要素がありません");
      }
      draw(el, "");
    },
  };

  window.Card = Card;
})();
