var buttons = { monthly: document.getElementById("monthly"), yearly: document.getElementById("yearly") };
var prices = document.querySelectorAll(".price");
var unit = document.querySelectorAll(".unit");

function setPeriod(period) {
  prices.forEach(function (p) { p.textContent = p.dataset[period]; });
  unit.forEach(function (u) { u.textContent = period === "monthly" ? "per month" : "per year"; });
  Object.keys(buttons).forEach(function (key) {
    buttons[key].setAttribute("aria-pressed", String(key === period));
    buttons[key].classList.toggle("active", key === period);
  });
}
buttons.monthly.addEventListener("click", function () { setPeriod("monthly"); });
buttons.yearly.addEventListener("click", function () { setPeriod("yearly"); });
setPeriod("monthly");