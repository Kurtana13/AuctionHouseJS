"use strict";
export class AuctionItem {
  constructor(id, title, price, active = true) {
    this.id = id;
    this.title = title;
    this.price = parseFloat(price);
    this.active = active;
    this.bids = [];
  }

  placeBid(amount) {
    amount = parseFloat(amount);

    if (!this.active) {
      throw new Error("This auction is closed!");
    }
    if (amount <= this.price) {
      throw new Error(`Bid must be higher than $${this.price}`);
    }

    this.price = amount;
    this.bids.push(amount);
    return this.price;
  }
}
