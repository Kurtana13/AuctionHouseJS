"use strict";

import { AuctionItem } from "./AuctionItem.js";

let db = [
  new AuctionItem(1, "Vintage Camera", 150),
  new AuctionItem(2, "Oil Painting", 500),
  new AuctionItem(3, "Rare Coins", 50, false),
];

export const api = {
  getItems: () => {
    return Promise.resolve([...db]);
  },

  addItem: (title, price) => {
    const newItem = new AuctionItem(Date.now(), title, price);
    db.push(newItem);
    return Promise.resolve(newItem);
  },
};
