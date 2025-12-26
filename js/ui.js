"use strict";

export const renderAuctions = (items, containerId, onBid) => {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = `card ${item.active ? "" : "closed"}`;

    card.innerHTML = `
            <h3>${item.title}</h3>
            <p>Current Price: <strong>$${item.price}</strong></p>
            <p>Status: ${item.active ? "Active" : "Closed"}</p>
            ${
              item.active
                ? '<input type="number" placeholder="Bid Amount" class="bid-input">'
                : ""
            }
            ${item.active ? '<button class="bid-btn">Place Bid</button>' : ""}
        `;

    if (item.active) {
      const btn = card.querySelector(".bid-btn");
      const input = card.querySelector(".bid-input");

      btn.addEventListener("click", () => {
        onBid(item.id, input.value);
      });
    }

    container.appendChild(card);
  });
};

export const showStatus = (msg, isError = false) => {
  const el = document.getElementById("error-msg");
  el.textContent = msg;
  el.className = isError ? "visible error" : "visible success";
  setTimeout(() => (el.className = "hidden"), 3000);
};
