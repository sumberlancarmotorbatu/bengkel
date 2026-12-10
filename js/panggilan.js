(function () {
  "use strict";

  var WA_NUMBER  = (window.SL_CONFIG && window.SL_CONFIG.WA_NUMBER) || "6285804600649";

  var form    = document.querySelector(".call-form");
  var btnSend = form ? form.querySelector(".btn-send") : null;
  if (!form || !btnSend) return;

  var config = null;

  SLApi.getAppConfig()
    .then(function (data) { config = data; })
    .catch(function () { config = { wa_number: WA_NUMBER, format_panggilan: null }; });

  function setError(input, msg) {
    var id    = input.id + "-error";
    var errEl = document.getElementById(id);
    var describedBy = (input.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter(function (value) { return value && value !== id; });
    if (!errEl) return;
    if (msg) {
      input.setAttribute("aria-invalid", "true");
      describedBy.push(id);
      input.setAttribute("aria-describedby", describedBy.join(" "));
      errEl.textContent = msg;
      errEl.hidden = false;
    } else {
      input.removeAttribute("aria-invalid");
      if (describedBy.length) input.setAttribute("aria-describedby", describedBy.join(" "));
      else input.removeAttribute("aria-describedby");
      errEl.hidden = true;
    }
  }

  function clearAllErrors() {
    ["nama", "alamat", "kendaraan", "keluhan"].forEach(function (name) {
      var el = form.elements[name];
      if (el) setError(el, "");
    });
  }

  ["nama", "alamat", "kendaraan", "keluhan"].forEach(function (name) {
    var el = form.elements[name];
    if (el) {
      el.addEventListener("input", function () { setError(el, ""); });
    }
  });

  function validate() {
    var first = null;

    function check(name, msg) {
      var el = form.elements[name];
      setError(el, msg);
      if (msg && !first) first = el;
    }

    check("nama",    form.elements.nama.value.trim()    ? "" : "Nama lengkap wajib diisi.");
    check("alamat",  form.elements.alamat.value.trim()  ? "" : "Alamat / lokasi wajib diisi.");
    check("kendaraan", form.elements.kendaraan.value.trim() ? "" : "Kendaraan wajib diisi.");
    check("keluhan", form.elements.keluhan.value.trim() ? "" : "Keluhan wajib diisi.");

    if (first) first.focus();
    return !first;
  }

  function buildMessage() {
    var nama    = form.elements.nama.value.trim();
    var alamat  = form.elements.alamat.value.trim();
    var kendaraan = form.elements.kendaraan.value.trim();
    var keluhan = form.elements.keluhan.value.trim();

    var template = (config && config.format_panggilan)
      ? config.format_panggilan
      : "Halo Admin Sumber Lancar, saya ingin memanggil montir:\n\nNama: {nama}\nLokasi: {alamat}\nKendaraan: {kendaraan}\nKeluhan: {keluhan}\n\nMohon segera dibantu. Terima kasih.";

    return template
      .replace(/\{nama\}/g,    nama)
      .replace(/\{alamat\}/g,  alamat)
      .replace(/\{kendaraan\}/g, kendaraan)
      .replace(/\{motor\}/g,   kendaraan)
      .replace(/\{keluhan\}/g, keluhan)
      .replace(/Jenis Kendaraan:/gi, "Kendaraan:") +
      "\n\nSetelah mengirim pesan pemanggilan ini, silakan bagikan lokasi Anda lewat Share location atau Live location di WhatsApp.";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearAllErrors();
    if (!validate()) return;

    var number  = (config && config.wa_number) ? config.wa_number : "6285804600649";
    var message = buildMessage();
    var url     = "https://wa.me/" + number + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank", "noopener");
  });
})();
