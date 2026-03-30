import { cart } from "../data/cart.js";
import { renderOrderSummary } from "./checkout/orderSummery.js";
import { renderPaymentSummary } from "./checkout/payment.js";

// ✅ calculate total items
let totalItems = 0;

cart.forEach((item) => {
  totalItems += item.quantity;
});

// ✅ update header
document.querySelector('.return-to-home-link')
  .innerHTML = `${totalItems} items`;

// existing functions
renderOrderSummary();
renderPaymentSummary();