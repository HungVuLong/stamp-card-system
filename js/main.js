// js/main.js
// 担当: PM（Task 8 で部品を組み込む）

(function () {
  "use strict";

  var checkoutEl = document.getElementById("checkout-area");
  var cardEl = document.getElementById("card-area");

  Card.render(cardEl);

  Checkout.mount(checkoutEl, {
    onChange: function () {
      Card.render(cardEl);
    },
  });
})();
