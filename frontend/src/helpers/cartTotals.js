export const cartTotals = (cartItems) =>
  Object.values(cartItems).reduce(
    (totals, { price, qty }) => ({ totalItem: totals.totalItem + qty, totalPrice: totals.totalPrice + price * qty }),
    { totalItem: 0, totalPrice: 0 }
  );
