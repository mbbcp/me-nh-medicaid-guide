/* Maine, NH & Vermont Medicaid Spend-Down & Penalty Period Estimator (client-side, illustrative only). */
(function (root) {
  "use strict";

  // 2026 published figures (see /spend-down-calculator/ sources). Keep in sync with src/data/figures.json.
  var FIGURES = {
    ME: {
      name: "Maine",
      singleAllowance: 2000 + 8000, // $2,000 base limit + up to $8,000 savings exclusion
      singleNote: "Maine's $2,000 base limit plus up to $8,000 of excluded savings, if the savings exclusion applies.",
      csraModel: "ceiling",
      csraMax: 162660,
      applicantMarriedAllowance: 2000,
      incomeCap: 2982,
      penaltyDivisorMonthly: 13339
    },
    VT: {
      name: "Vermont",
      singleAllowance: 2000,
      singleNote: "Vermont's $2,000 resource maximum for a long-term care Medicaid applicant.",
      csraModel: "ceiling",
      csraMax: 162660,
      applicantMarriedAllowance: 2000,
      incomeCap: 2982,
      penaltyDivisorMonthly: 12535.13
    },
    NH: {
      name: "New Hampshire",
      singleAllowance: 7500, // $2,500 limit with amounts between $2,500 and $7,500 disregarded (nursing-home applicants 18+)
      singleNote: "New Hampshire's $2,500 limit, with amounts between $2,500 and $7,500 disregarded for nursing-home applicants age 18 or older.",
      csraModel: "half",
      csraMin: 32532,
      csraMax: 162660,
      applicantMarriedAllowance: 2500,
      incomeCap: 2982,
      penaltyDivisorMonthly: 12892.6
    }
  };

  function num(v) {
    var n = typeof v === "number" ? v : parseFloat(String(v == null ? "" : v).replace(/[^0-9.\-]/g, ""));
    return isFinite(n) && n > 0 ? n : 0;
  }

  function estimate(input) {
    var state = FIGURES[input.state] ? input.state : "ME";
    var f = FIGURES[state];
    var married = input.marital === "married";
    var assets = num(input.assets);
    var income = num(input.income);
    var gifts = num(input.gifts);
    var out = { state: state, stateName: f.name, married: married, assets: assets, income: income, gifts: gifts, notes: [] };

    if (married) {
      var csra;
      if (f.csraModel === "ceiling") {
        csra = Math.min(assets, f.csraMax);
        out.csraLabel = "Illustrative amount the at-home spouse may keep (" + f.name + " maximum-allowance rule)";
        out.notes.push(f.name + " lets the at-home (community) spouse keep the couple's countable assets up to $" + f.csraMax.toLocaleString("en-US") + (state === "ME" ? "; Maine's chart states no minimum." : "; Vermont deducts the greatest of this maximum, a fair-hearing amount, or a court-ordered amount."));
      } else {
        csra = Math.min(Math.max(assets / 2, f.csraMin), f.csraMax);
        out.csraLabel = "Illustrative protected resource amount for the at-home spouse (half of assets, between $" + f.csraMin.toLocaleString("en-US") + " and $" + f.csraMax.toLocaleString("en-US") + ")";
        out.notes.push("New Hampshire protects the greatest of half the couple's countable resources, the $" + f.csraMin.toLocaleString("en-US") + " minimum, or a court or appeals amount, up to $" + f.csraMax.toLocaleString("en-US") + ".");
      }
      out.csra = csra;
      out.applicantAllowance = f.applicantMarriedAllowance;
      out.protectedTotal = csra + f.applicantMarriedAllowance;
      out.excess = Math.max(0, assets - out.protectedTotal);
      out.notes.push("Also assumes the nursing-home spouse may keep about $" + f.applicantMarriedAllowance.toLocaleString("en-US") + ". Exempt assets such as the home (while a spouse lives there), one vehicle, and household goods are not included in countable assets.");
    } else {
      out.csra = 0;
      out.csraLabel = "Community spouse allowance (not applicable to a single applicant)";
      out.applicantAllowance = f.singleAllowance;
      out.protectedTotal = f.singleAllowance;
      out.excess = Math.max(0, assets - f.singleAllowance);
      out.notes.push("Single-applicant allowance used: $" + f.singleAllowance.toLocaleString("en-US") + ". " + f.singleNote);
    }

    out.incomeCap = f.incomeCap;
    out.incomeOverCap = income > f.incomeCap;
    if (income > 0) {
      out.notes.push(out.incomeOverCap
        ? "Monthly income is above the $" + f.incomeCap.toLocaleString("en-US") + " nursing-home income standard. " + (state === "NH" ? "New Hampshire uses a medically needy route above the cap; a Miller trust is generally not required." : f.name + " has a medically needy route.")
        : "Monthly income is at or below the $" + f.incomeCap.toLocaleString("en-US") + " nursing-home income standard.");
    }

    out.penaltyDivisor = f.penaltyDivisorMonthly;
    out.penaltyMonths = gifts > 0 ? gifts / f.penaltyDivisorMonthly : 0;
    return out;
  }

  function money(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  function init() {
    var form = document.getElementById("calc-form");
    if (!form) return;
    var results = document.getElementById("calc-results");
    function run(e) {
      if (e) e.preventDefault();
      var data = {
        state: form.elements.state.value,
        marital: form.elements.marital.value,
        assets: form.elements.assets.value,
        income: form.elements.income.value,
        gifts: form.elements.gifts ? form.elements.gifts.value : 0
      };
      var r = estimate(data);
      var rows = [];
      rows.push(["State", r.stateName]);
      if (r.married) {
        rows.push([r.csraLabel, money(r.csra)]);
        rows.push(["Approximate amount the nursing-home spouse may keep", money(r.applicantAllowance)]);
      } else {
        rows.push(["Illustrative countable-asset allowance for a single applicant", money(r.applicantAllowance)]);
      }
      rows.push(["Approximate excess countable assets to plan around", money(r.excess)]);
      if (r.income > 0) rows.push(["Income compared with the $" + r.incomeCap.toLocaleString("en-US") + "/month standard", r.incomeOverCap ? "Above the standard" : "At or below the standard"]);
      if (r.gifts > 0) rows.push(["Illustrative penalty period for " + money(r.gifts) + " in gifts (divisor " + money(r.penaltyDivisor) + "/month)", (Math.round(r.penaltyMonths * 10) / 10).toLocaleString("en-US") + " months"]);
      var html = "<h2>Your illustrative estimate</h2><dl>";
      rows.forEach(function (row) { html += "<dt>" + row[0] + "</dt><dd>" + row[1] + "</dd>"; });
      html += "</dl><ul class=\"note\">" + r.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>";
      html += "<p class=\"note\"><strong>This is an educational estimate, not an eligibility determination or legal advice.</strong> Actual results depend on exempt assets, the snapshot date, income allocation, and agency decisions.</p>";
      html += "<div class=\"cta-row\"><a class=\"btn btn-primary\" href=\"" + (window.NNEMG_ROOT || "") + "contact/?state=" + r.state + "#inquiry\">Ask about a licensed planner introduction</a><a class=\"btn btn-secondary\" href=\"" + (window.NNEMG_ROOT || "") + "crisis-checklist/\">Get a free state checklist</a></div>";
      results.innerHTML = html;
      results.hidden = false;
      results.setAttribute("tabindex", "-1");
      results.focus();
    }
    form.addEventListener("submit", run);
  }

  root.NNEMGCalc = { estimate: estimate, FIGURES: FIGURES };
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  }
})(typeof window !== "undefined" ? window : globalThis);
