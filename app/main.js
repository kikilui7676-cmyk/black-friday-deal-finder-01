// DealCheck: the deal finder app. Hash routes:
//
//   #/                 the finder: hero, best deals, search + filters, grid
//   #/deal/<id>        one deal, with its verdict and evidence
//   #/method           how every price was checked
//
// The filter state also lives in the URL query (#/?q=lego&cat=Toys...), so a
// filtered view is a real, shareable view — and a screenshot of one shows
// the filters visibly working. window.__shotReady is false while a page
// renders and true once it is on screen, so a screenshot script knows
// when to capture.

import { deals, categories, stores, CHECKED_AT } from "./data.js";
import { applyFilters, applySort, totals } from "./filters.js";
import { card, dealRows, detail, missing, usd, percentOff, checkedLabel } from "./views.js";

const app = document.getElementById("app");
const t = totals(deals);

const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  sort: "discount",
  newLowsOnly: false,
};

function readHash() {
  const [path, query] = location.hash.slice(1).split("?");
  const params = new URLSearchParams(query || "");
  state.query = params.get("q") || "";
  state.category = params.get("cat") || "All";
  state.store = params.get("store") || "All";
  state.minOff = Number(params.get("off") || 0);
  state.sort = params.get("sort") || "discount";
  state.newLowsOnly = params.get("new") === "1";
  return path || "/";
}

function writeHash() {
  const p = new URLSearchParams();
  if (state.query) p.set("q", state.query);
  if (state.category !== "All") p.set("cat", state.category);
  if (state.store !== "All") p.set("store", state.store);
  if (state.minOff) p.set("off", String(state.minOff));
  if (state.sort !== "discount") p.set("sort", state.sort);
  if (state.newLowsOnly) p.set("new", "1");
  const q = p.toString();
  history.replaceState(null, "", "#/" + (q ? "?" + q : ""));
}

function options(values, current) {
  return values
    .map((v) => `<option value="${v}"${v === current ? " selected" : ""}>${v}</option>`)
    .join("");
}

function home() {
  const filtered = applySort(applyFilters(deals, state), state.sort);
  const best = applySort(deals, "discount").slice(0, 6);
  const offOptions = [0, 25, 40, 50]
    .map((v) => `<option value="${v}"${state.minOff === v ? " selected" : ""}>${v === 0 ? "Any discount" : v + "% off or more"}</option>`)
    .join("");
  const sortOptions = [
    ["discount", "Biggest % off first"],
    ["saving", "Biggest $ saving first"],
    ["price", "Lowest price first"],
    ["name", "Name A–Z"],
  ]
    .map(([v, l]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${l}</option>`)
    .join("");
  return `<section class="hero">
  <p class="kicker">BLACK FRIDAY 2026 · PRICES CHECKED ${checkedLabel(CHECKED_AT)}</p>
  <h1>Real Black Friday deals, <span>checked today.</span></h1>
  <p class="lede">Every price on this page was read by our checker on Black Friday itself, 27 November 2026, from a deals source that names the store — with the usual price, the discount, and an honest verdict on whether it is really a deal.</p>
  <ul class="stats">
    <li><strong>${t.count}</strong> deals checked</li>
    <li><strong>${stores.length}</strong> stores</li>
    <li><strong>${categories.length}</strong> categories</li>
    <li><strong>${t.newLows}</strong> new lows</li>
    <li><strong>${usd(t.saved)}</strong> total savings</li>
  </ul>
</section>
<section class="best">
  <h2>Biggest discounts right now</h2>
  <div class="grid best-grid">${best.map(card).join("")}</div>
</section>
<section class="finder" id="finder">
  <h2>Find your deal</h2>
  <form class="controls" id="controls">
    <label>Search <input type="search" id="q" value="${state.query.replace(/"/g, "&quot;")}" placeholder="Try “lego”, “dyson”, “tv”…"></label>
    <label>Category <select id="cat">${options(["All", ...categories], state.category)}</select></label>
    <label>Store <select id="store">${options(["All", ...stores], state.store)}</select></label>
    <label>Discount <select id="off">${offOptions}</select></label>
    <label>Sort by <select id="sort">${sortOptions}</select></label>
    <label class="check"><input type="checkbox" id="new" ${state.newLowsOnly ? "checked" : ""}> New lows only</label>
  </form>
  <p class="count" id="count">Showing ${filtered.length} of ${deals.length} deals · sorted by ${state.sort === "discount" ? "biggest % off" : state.sort === "saving" ? "biggest $ saving" : state.sort === "price" ? "lowest price" : "name"}</p>
  <div id="results">${dealRows(filtered)}</div>
</section>
<section class="method-teaser">
  <h2>How we know a deal is real</h2>
  <p>We read the sale price and the store's own list price in a named deals source, check the discount adds up, and mark each deal <strong>NEW LOW</strong>, <strong>STRONG DEAL</strong>, <strong>SOLID DEAL</strong> or <strong>ROUTINE SALE</strong> on that evidence. A big percentage off an inflated list price never earns a strong verdict. <a href="#/method">Read the full method →</a></p>
</section>`;
}

function method() {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<section class="method">
  <h1>How every price was checked</h1>
  <p>All ${deals.length} deals were found and checked on Black Friday, 27 November 2026, between 09:58 and 10:25 UTC (16:58–17:25 WIB), by reading prices in published Black Friday roundups that name the store — TechRadar's live blog, TradingView/Benzinga, Popular Science, DealNews, Product Bible, BuzzFeed and others — and cross-checking the headline prices against a second roundup wherever one existed.</p>
  <h2>The rules we applied</h2>
  <ol>
    <li><strong>The usual price must be the store's own list price</strong> before the sale — never a made-up anchor. Where two roundups disagreed on a price, we took the one corroborated by a second source or dropped the deal.</li>
    <li><strong>The discount must add up:</strong> (usual − sale) ÷ usual, rounded to a whole percent. Every card shows the same maths.</li>
    <li><strong>The verdict is honest:</strong> NEW LOW means the sources have never tracked it cheaper; STRONG DEAL means a deep cut on a real list price; SOLID DEAL means a fair cut; ROUTINE SALE means a small cut, or a price that is only a deal because the item almost never discounts (the Switch 2 bundle).</li>
    <li><strong>Every deal links to its store</strong> — the link opens the store's search for that exact product, so you can verify the price yourself before buying.</li>
    <li><strong>Nothing here is a guess:</strong> no product, store, price or link appears that no store or deals source showed when we checked it. Prices move during Black Friday week; the check time on each card is when we read it.</li>
  </ol>
  <h2>What we left out</h2>
  <p>Deals whose usual price we could not verify, prices that only one thin source reported, and any deal that needed a coupon code, a membership or a trade-in to reach its headline price. The one exception is the Switch 2 bundle, flagged ROUTINE SALE and explained on its page.</p>
  <p><a href="#/">← Back to all ${deals.length} deals</a></p>
</section>`;
}

function render() {
  window.__shotReady = false;
  const path = readHash();
  const match = path.match(/^\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealCheck`;
    app.innerHTML = found
      ? detail(found, deals.filter((d) => d.store === found.store && d.id !== found.id).slice(0, 3))
      : missing();
  } else if (path === "/method") {
    document.title = "How prices were checked | DealCheck";
    app.innerHTML = method();
  } else {
    document.title = "DealCheck — Real Black Friday deals, checked today";
    app.innerHTML = home();
    const form = document.getElementById("controls");
    const rerender = () => {
      state.query = document.getElementById("q").value;
      state.category = document.getElementById("cat").value;
      state.store = document.getElementById("store").value;
      state.minOff = Number(document.getElementById("off").value);
      state.sort = document.getElementById("sort").value;
      state.newLowsOnly = document.getElementById("new").checked;
      writeHash();
      const filtered = applySort(applyFilters(deals, state), state.sort);
      document.getElementById("results").innerHTML = dealRows(filtered);
      document.getElementById("count").textContent =
        `Showing ${filtered.length} of ${deals.length} deals · sorted by ${state.sort === "discount" ? "biggest % off" : state.sort === "saving" ? "biggest $ saving" : state.sort === "price" ? "lowest price" : "name"}`;
    };
    form.addEventListener("input", rerender);
    form.addEventListener("submit", (e) => e.preventDefault());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
