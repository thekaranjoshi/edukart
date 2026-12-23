// The keys are prefixed because the demo shop and admin app share one origin.
const TOKEN = "edukart.admin.token";
const USER = "edukart.admin.user";

export const session = {
  token: () => localStorage.getItem(TOKEN),
  user: () => {
    try {
      return JSON.parse(localStorage.getItem(USER));
    } catch {
      return null;
    }
  },
  start(token, user) {
    localStorage.setItem(TOKEN, token);
    localStorage.setItem(USER, JSON.stringify(user));
  },
  clear() {
    localStorage.removeItem(TOKEN);
    localStorage.removeItem(USER);
  },
};
