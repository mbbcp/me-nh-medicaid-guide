/* Inquiry form handling + calculator prefill. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(location.search);
    var form = document.getElementById("inquiry-form");
    if (!form) return;
    var st = params.get("state"), sit = params.get("situation");
    if (st && form.elements.state.querySelector('option[value="' + st + '"]')) form.elements.state.value = st;
    if (sit && form.elements.situation.querySelector('option[value="' + sit + '"]')) form.elements.situation.value = sit;
    var status = document.getElementById("form-status");
    var btn = form.querySelector('button[type="submit"]');
    function show(kind, msg) { status.className = "form-status show " + kind; status.textContent = msg; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var fd = new FormData(form);
      var payload = {};
      fd.forEach(function (v, k) { payload[k] = typeof v === "string" ? v.trim() : v; });
      payload.consent = form.elements.consent.checked;
      if (!payload.email && !payload.phone) { show("err", "Please enter a phone number or an email address so a planner can reach you."); return; }
      btn.disabled = true;
      show("ok", "Sending your request…");
      fetch(form.getAttribute("action"), { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { return { ok: res.ok && j.ok !== false, j: j, status: res.status }; }); })
        .then(function (r) {
          if (r.ok) { form.reset(); show("ok", "Thank you. Your request was received. A qualified elder-law attorney or licensed specialist may contact you using the details you provided. If this is a medical emergency, call 911."); }
          else if (r.status === 404 || r.status === 405 || r.status === 501) { show("err", "The inquiry form is not active on this hosting setup yet. Please try again later."); }
          else { show("err", (r.j && r.j.error) || "Sorry, we could not send your request. Please check your details and try again."); }
        })
        .catch(function () { show("err", "Sorry, we could not send your request right now. Please try again later."); })
        .finally(function () { btn.disabled = false; });
    });
  });
})();
