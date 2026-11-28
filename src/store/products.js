import { defineStore } from "pinia";
import { api } from "@/lib/api";
import { compressImage } from "@/lib/images";

export const PRODUCT_CATEGORIES = [
  { id: "health", label: "Health & Wellbeing" },
  { id: "events", label: "Events & Occasions" },
  { id: "corporate", label: "Corporate" },
  { id: "kids", label: "Kids" },
  { id: "edibles", label: "Edibles" },
  { id: "household", label: "Household" },
  { id: "garden", label: "Garden" },
];

const REFRESH_MS = 60_000;
let timer = null;
let onFocus = null;

export const useProductsStore = defineStore("products", {
  state: () => ({
    items: [],
    loaded: false,
    error: null,
    // True while showing every product (admin), not just visible ones (shop).
    includeHidden: false,
  }),

  getters: {
    visible: (state) => state.items.filter((p) => p.visible !== false),
    byId: (state) => (id) => state.items.find((p) => p.id === id),
    byTheme: (state) => (theme) => state.items.filter((p) => p.visible !== false && p.theme === theme),
  },

  actions: {
    async fetch() {
      try {
        const { products } = this.includeHidden ? await api("/admin/products", { admin: true }) : await api("/products");
        this.items = products;
        this.error = null;
      } catch (err) {
        console.error("Loading products failed", err);
        this.error = err.message;
      } finally {
        this.loaded = true;
      }
    },

    // Loads the catalogue and keeps it fresh (every minute and when the tab regains focus).
    subscribe({ includeHidden = false } = {}) {
      const changed = this.includeHidden !== includeHidden;
      this.includeHidden = includeHidden;
      if (timer && !changed) return;
      clearInterval(timer);
      timer = setInterval(() => this.fetch(), REFRESH_MS);
      if (!onFocus) {
        onFocus = () => document.visibilityState === "visible" && this.fetch();
        document.addEventListener("visibilitychange", onFocus);
      }
      this.fetch();
    },

    async save(id, data) {
      const { product } = id
        ? await api(`/admin/products/${encodeURIComponent(id)}`, { method: "PATCH", body: data, admin: true })
        : await api("/admin/products", { method: "POST", body: data, admin: true });
      await this.fetch();
      return product.id;
    },

    async setVisible(id, visible) {
      await api(`/admin/products/${encodeURIComponent(id)}`, { method: "PATCH", body: { visible }, admin: true });
      await this.fetch();
    },

    async setStock(id, stock) {
      await api(`/admin/products/${encodeURIComponent(id)}`, { method: "PATCH", body: { stock }, admin: true });
      await this.fetch();
    },

    async remove(id) {
      await api(`/admin/products/${encodeURIComponent(id)}`, { method: "DELETE", admin: true });
      await this.fetch();
    },

    // Compresses in the browser, then uploads through the backend to Cloudinary.
    // Returns { url, publicId } to save on the product.
    async uploadImage(file) {
      const small = await compressImage(file);
      const form = new FormData();
      form.append("file", small, (file.name || "photo").replace(/\.[^.]+$/, "") + ".webp");
      return api("/admin/uploads", { method: "POST", form, admin: true });
    },
  },
});
