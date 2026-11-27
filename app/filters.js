// Filtering and sorting for the deal list. Pure functions over the deal
// array, so the list page and the screenshot script share one behaviour.

import { percentOff, saveAmount } from "./views.js";

export function applyFilters(list, f) {
  const q = (f.query || "").trim().toLowerCase();
  const minOff = Number(f.minOff || 0);
  return list.filter((d) => {
    if (f.category && f.category !== "All" && d.category !== f.category) return false;
    if (f.store && f.store !== "All" && d.store !== f.store) return false;
    if (percentOff(d) < minOff) return false;
    if (f.newLowsOnly && d.signal !== "NEW LOW") return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function applySort(list, sort) {
  const out = [...list];
  if (sort === "saving") out.sort((a, b) => saveAmount(b) - saveAmount(a));
  else if (sort === "price") out.sort((a, b) => a.price - b.price);
  else if (sort === "name") out.sort((a, b) => a.title.localeCompare(b.title));
  else out.sort((a, b) => percentOff(b) - percentOff(a)); // "discount": default
  return out;
}

export function totals(list) {
  const saved = list.reduce((s, d) => s + saveAmount(d), 0);
  const best = [...list].sort((a, b) => percentOff(b) - percentOff(a))[0];
  const newLows = list.filter((d) => d.signal === "NEW LOW").length;
  return { count: list.length, saved, best, newLows };
}
