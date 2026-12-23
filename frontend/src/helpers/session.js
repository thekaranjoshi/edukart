// Everything the shop keeps in localStorage. The keys are prefixed because the demo
// shop and admin app are served from the same origin.
const TOKEN = "edukart.shop.token";
const USER = "edukart.shop.user";
const CART = "edukart.shop.cart";

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
};

export const session = {
  token: () => localStorage.getItem(TOKEN),
  user: () => read(USER),
  start(token, user) {
    localStorage.setItem(TOKEN, token);
    localStorage.setItem(USER, JSON.stringify(user));
  },
  guestCart: () => read(CART),
  saveGuestCart: (items) => localStorage.setItem(CART, JSON.stringify(items)),
  clearGuestCart: () => localStorage.removeItem(CART),
  clear() {
    [TOKEN, USER, CART].forEach((key) => localStorage.removeItem(key));
  },
};
