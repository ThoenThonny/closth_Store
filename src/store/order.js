import { defineStore } from "pinia";
import api from "../api";
export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: [],
    currentOrder: null,
  }),

  actions: {
    async createOrder(orderData) {
      try {
        const response = await api.orders.create(orderData);
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    async fetchOrders() {
      try {
        const response = await api.orders.getAll();
        this.orders = response.data.data;
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      }
    },

    async fetchOrder(id) {
      try {
        const response = await api.orders.getById(id);
        this.currentOrder = response.data.data;
      } catch (error) {
        console.error('Failed to fetch order:', error);
      }
    },
  },
});