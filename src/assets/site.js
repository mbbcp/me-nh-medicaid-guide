/* Lead-magnet / inquiry forms: submit to /api/inquiry and show the state checklist summary. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var dataEl = document.getElementById("checklist-data");
    var CHECKLISTS = {};
    try { CHECKLISTS = JSON.parse(dataEl ? dataEl.textContent : "{}"); } catch (e) { CHECKLISTS = {}; }
    var NAMES = { ME: "Maine", NH: "New Hampshire", VT: "Vermont" };
    var params = new URLSearchParams(location.search);

    function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

    Array.prototype.forEach.call(document.querySelectorAll("form.lead-form"), function (form) {
      var stateSel = form.querySelector('select[name="state"]');
      var st = params.get("state");
      if (st && stateSel && stateSel.querySelector('option[value="' + st + '"]')) stateSel.value = st;
      var status = form.querySelector(".form-status");
      var result = form.querySelector(".checklist-result");
      var btn = form.querySelector('button[type="submit"]');
      function show(kind, msg) { status.className = "form-status show " + kind; status.textContent = msg; }

      function renderChecklist(state, intro) {
        var c = CHECKLISTS[state];
        if (!c) { result.hidden = true; return; }
        result.innerHTML = "<h3>" + esc(c.title) + "</h3><ol>" + c.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ol>" +
          "<p class=\"meta\">Educational summary, not legal or financial advice. Figures last verified Dec 22, 2026. You can print this page to keep a copy.</p>" +
          (intro ? "<p><strong>Introduction requested:</strong> if a licensed " + esc(NAMES[state]) + " professional is available, they may contact you using the details you provided. You may decline any service.</p>" : "");
        result.hidden = false;
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        var fd = new FormData(form);
        var payload = {};
        fd.forEach(function (v, k) { payload[k] = typeof v === "string" ? v.trim() : v; });
        var introEl = form.elements.request_intro;
        payload.request_intro = !!(introEl && introEl.checked);
        payload.lead_magnet = form.getAttribute("data-magnet") || payload.lead_magnet || "";
        payload.page = location.pathname;
        btn.disabled = true;
        show("ok", "Preparing your checklist\u2026");
        fetch(form.getAttribute("action"), { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
          .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { return { ok: res.ok && j.ok !== false, j: j, status: res.status }; }); })
          .then(function (r) {
            var state = payload.state;
            if (r.ok) {
              renderChecklist(state, payload.request_intro);
              if (r.j && r.j.delivered === false) show("ok", "Thank you. Your " + NAMES[state] + " checklist summary is below. We could not record your request just now, but you can use the checklist right away.");
              else show("ok", "Thank you. Your request was received, and your " + NAMES[state] + " checklist summary is below.");
            } else if (r.status === 400) {
              show("err", (r.j && r.j.error) || "Please check your details and try again.");
            } else {
              renderChecklist(state, false);
              show("ok", "Your " + NAMES[state] + " checklist summary is below. We could not record your request right now" + (payload.request_intro ? ", so please try the introduction request again later." : "."));
            }
          })
          .catch(function () {
            renderChecklist(payload.state, false);
            show("ok", "Your " + (NAMES[payload.state] || "state") + " checklist summary is below. We could not record your request right now.");
          })
          .finally(function () { btn.disabled = false; });
      });
    });
  });
})();
