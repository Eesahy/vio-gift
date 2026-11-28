import { defineStore } from "pinia";
import { api, refreshSession, setAccessToken } from "@/lib/api";
import { useProductsStore } from "@/store/products";

// Only a hint that this browser has signed in before, so ordinary visitors don't call /refresh.
// It holds no secret; the real session is the httpOnly refresh cookie.
const HINT = "vgs_admin_hint";
let ready = null;

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    isAdmin: false,
    initialized: false,
  }),

  actions: {
    // Resolves once any existing admin session has been restored.
    init() {
      ready ??= (async () => {
        if (localStorage.getItem(HINT)) {
          try {
            this.setUser(await refreshSession());
          } catch {
            localStorage.removeItem(HINT);
          }
        }
        this.initialized = true;
      })();
      return ready;
    },

    setUser(user) {
      this.user = user;
      this.isAdmin = user?.role === "admin";
      // Admins see hidden products too; everyone else only gets the public catalogue.
      useProductsStore().subscribe({ includeHidden: this.isAdmin });
    },

    async signIn(email, password) {
      const { accessToken, user } = await api("/auth/login", { method: "POST", body: { email, password } });
      setAccessToken(accessToken);
      localStorage.setItem(HINT, "1");
      this.setUser(user);
    },

    async signOut() {
      try {
        await api("/auth/logout", { method: "POST" });
      } finally {
        setAccessToken(null);
        localStorage.removeItem(HINT);
        this.user = null;
        this.isAdmin = false;
        useProductsStore().subscribe({ includeHidden: false });
      }
    },
  },
});
