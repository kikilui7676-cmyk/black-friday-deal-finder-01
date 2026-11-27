// HTML for the deal cards, the list page and the deal detail page.
// Every value from the data is escaped before it goes into the page.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saveAmount = (d) => d.was - d.price;

export const checkedLabel = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";

const SIGNAL_CLASS = {
  "NEW LOW": "sig-new",
  "STRONG DEAL": "sig-strong",
  "SOLID DEAL": "sig-solid",
  "ROUTINE SALE": "sig-routine",
};

export function signalChip(d) {
  return `<span class="signal ${SIGNAL_CLASS[d.signal] || "sig-solid"}">${escape(d.signal)}</span>`;
}

export function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="prices"><span class="price">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saveAmount(d))}</p>
  <p class="card-signal">${signalChip(d)}</p>
  <p class="checked">Checked ${checkedLabel(d.checked)}</p>
  <p class="card-actions"><a class="btn-store" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a> <a class="btn-detail" href="#/deal/${encodeURIComponent(d.id)}">Why it's a deal →</a></p>
</article>`;
}

export function dealRows(list) {
  if (list.length === 0)
    return `<p class="empty">No deal matches those filters. Clear the search or lower the minimum discount.</p>`;
  return `<div class="grid">${list.map(card).join("")}</div>`;
}

export function detail(d, sameStore) {
  const others =
    sameStore.length > 0
      ? `<section class="related"><h2>More at ${escape(d.store)}</h2><div class="grid">${sameStore.map(card).join("")}</div></section>`
      : "";
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><span class="price">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save big">You save ${usd(saveAmount(d))} (${percentOff(d)}% off the usual price)</p>
  <p>${signalChip(d)}</p>
  <section class="verdict"><h2>Is it really a deal?</h2><p>${escape(d.note)}</p></section>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off — save ${usd(saveAmount(d))}</dd>
    <dt>Price checked</dt><dd>${checkedLabel(d.checked)} (27 Nov 2026)</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="btn-store big" href="${escape(d.url)}" target="_blank" rel="noopener">Buy it at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices move during Black Friday week. Check the price on the store page before you buy; the link opens the store's search for this exact product.</p>
</article>
${others}`;
}

export function missing() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
