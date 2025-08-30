// order.js — simple order confirmation page enhancements

document.addEventListener("DOMContentLoaded", () => {
  // If you stored a last order id or details, show them. Otherwise show thank-you message.
  // Clear cart (defensive)
  if (localStorage.getItem("cart")) localStorage.removeItem("cart");
  const el = document.getElementById("orderDetails");
  if (el) {
    el.innerHTML = `<p style="color:var(--muted)">Your order has been received. We'll email your receipt and tracking information shortly.</p>`;
  }
});
