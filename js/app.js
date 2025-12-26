"use strict";

import { api } from "./database.js";
import { renderAuctions, showStatus } from "./ui.js";

let auctions = [];

async function init() {
  try {
    auctions = await api.getItems();
    refreshUI();
  } catch (error) {
    showStatus(error, true);
  }
}

function refreshUI() {
  renderAuctions(auctions, "auction-grid", handleBid);
}

function handleBid(id, amount) {
  const item = auctions.find((a) => a.id === id);

  try {
    if (item) {
      const newPrice = item.placeBid(amount);
      showStatus(`Bid accepted! New price: $${newPrice}`);
      refreshUI();
    }
  } catch (err) {
    showStatus(err.message, true);
  }
}

document.getElementById("listingForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("itemTitle").value;
  const price = document.getElementById("startPrice").value;

  await api.addItem(title, price);
  auctions = await api.getItems();
  refreshUI();
  e.target.reset();
});

document.getElementById("sortPriceBtn").addEventListener("click", () => {
  auctions.sort((a, b) => b.price - a.price);
  refreshUI();
});

document.getElementById("filterActiveBtn").addEventListener("click", () => {
  const activeItems = auctions.filter((item) => item.active === true);
  renderAuctions(activeItems, "auction-grid", handleBid);
});

init();
