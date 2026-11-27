document.addEventListener("DOMContentLoaded", function () {
  var ft = document.getElementById("filter-toggle");
  var fp = document.getElementById("filter-panel");
  if (ft && fp) ft.addEventListener("click", function () {
    var open = fp.classList.toggle("is-open");
    ft.setAttribute("aria-expanded", open ? "true" : "false");
  });
  var btn = document.getElementById("sale-modal-close-footer");
  if (btn) btn.addEventListener("click", function () {
    var m = document.getElementById("sale-modal");
    if (m) m.hidden = true;
  });
  var purchaseBtn = document.getElementById("purchase-modal-close-footer");
  if (purchaseBtn) purchaseBtn.addEventListener("click", function () {
    var m = document.getElementById("purchase-modal");
    if (m) m.hidden = true;
  });
});
  
