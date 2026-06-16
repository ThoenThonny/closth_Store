import { defineStore } from "pinia";
import api from "../api";
export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    total: 0,
  }),

  getters: {
    itemCount: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
  },

  actions: {
    async fetchCart() {
      try {
        const response = await api.cart.get();
        this.items = response.data.data.items;
        this.total = response.data.data.total;
      } catch (error) {
        console.error('Failed to fetch cart:', error);
      }
    },

    async addToCart(variantId, quantity = 1) {
      try {
        await api.cart.add({ variant_id: variantId, quantity });
        await this.fetchCart();
      } catch (error) {
        throw error;
      }
    },

    async updateQuantity(itemId, quantity) {
      try {
        await api.cart.update(itemId, { quantity });
        await this.fetchCart();
      } catch (error) {
        console.error('Failed to update cart:', error);
      }
    },

    async removeItem(itemId) {
      try {
        await api.cart.remove(itemId);
        await this.fetchCart();
      } catch (error) {
        console.error('Failed to remove item:', error);
      }
    },

    async clearCart() {
      try {
        await api.cart.clear();
        this.items = [];
        this.total = 0;
      } catch (error) {
        console.error('Failed to clear cart:', error);
      }
    },
  },
});