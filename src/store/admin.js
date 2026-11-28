import { defineStore } from "pinia";
import { api, newIdempotencyKey } from "@/lib/api";

export const ORDER_STATUSES = ["Pending", "Processing", "Dispatched", "Delivered", "Cancelled"];
export const ENQUIRY_STATUSES = ["New", "Contacted", "Quoted", "Won", "Lost"];
export const LOW_STOCK_THRESHOLD = 8;

// Booking dates are stored as local "YYYY-MM-DD" keys so they compare as strings
// and don't shift across time zones.
export function toDateKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function todayKey(offsetDays = 0) {
  return toDateKey(Date.now() + offsetDays * 86400000);
}

export function formatDateKey(key, opts = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) {
  if (!key) return "";
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", opts);
}

// Payment state shown to admins: Paid, Unpaid (pay later, not yet due), Overdue,
// Awaiting (pay-now checkout not completed) or Void (cancelled before payment).
export function paymentState(order) {
  if (order.paymentStatus === "Paid") return "Paid";
  if (order.status === "Cancelled") return "Void";
  if (order.paymentOption !== "later") return "Awaiting";
  return order.scheduledFor && order.scheduledFor < todayKey() ? "Overdue" : "Unpaid";
}

// The API already returns ISO dates; fill defaults for older orders.
function normalizeOrder(o) {
  return { scheduledFor: null, scheduledTime: "", paymentOption: "now", ...o };
}

const POLL_MS = 30_000;
const MAX_ORDERS = 3000;
let timer = null;

export const useAdminStore = defineStore("admin", {
  state: () => ({
    orders: [],
    enquiries: [],
    loaded: false,
    error: null,
  }),

  actions: {
    async fetchAll() {
      try {
        const orders = [];
        let before;
        do {
          const page = await api(`/admin/orders?limit=500${before ? `&before=${encodeURIComponent(before)}` : ""}`, { admin: true });
          orders.push(...page.orders);
          before = page.next;
        } while (before && orders.length < MAX_ORDERS);
        const { enquiries } = await api("/admin/enquiries?limit=500", { admin: true });
        this.orders = orders.map(normalizeOrder);
        this.enquiries = enquiries;
        this.error = null;
      } catch (err) {
        console.error("Admin data failed to load", err);
        this.error = err.message;
      } finally {
        this.loaded = true;
      }
    },

    // Loads orders and enquiries, then refreshes every 30 seconds while the dashboard is open.
    subscribe() {
      if (timer) return;
      this.fetchAll();
      timer = setInterval(() => document.visibilityState === "visible" && this.fetchAll(), POLL_MS);
    },

    unsubscribe() {
      clearInterval(timer);
      timer = null;
      this.$reset();
    },

    async markPaid(orderNumber, method) {
      await api(`/admin/orders/${orderNumber}/mark-paid`, { method: "POST", body: { method }, admin: true, idempotencyKey: newIdempotencyKey() });
      await this.fetchAll();
    },

    async markUnpaid(orderNumber) {
      await api(`/admin/orders/${orderNumber}/mark-unpaid`, { method: "POST", body: {}, admin: true });
      await this.fetchAll();
    },

    // Stock is released or retaken on the server together with the status change.
    async setOrderStatus(orderNumber, status) {
      await api(`/admin/orders/${orderNumber}/status`, { method: "POST", body: { status }, admin: true, idempotencyKey: newIdempotencyKey() });
      await this.fetchAll();
    },

    async setEnquiryStatus(id, status) {
      await api(`/admin/enquiries/${id}/status`, { method: "POST", body: { status }, admin: true });
      await this.fetchAll();
    },

    // Public: used by the corporate enquiry form.
    recordEnquiry(enquiry) {
      return api("/enquiries", { method: "POST", body: enquiry });
    },
  },
});
