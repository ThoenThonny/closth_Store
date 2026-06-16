import { defineStore } from "pinia";
import api from "../api";
export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    currentProduct: null,
    categories: [],
    loading: false,
  }),

  actions: {
    async fetchProducts(filters = {}) {
      try {
        this.loading = true;
        const response = await api.products.getAll(filters);
        this.products = response.data.data;
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        this.loading = false;
      }
    },

    async fetchProduct(id) {
      try {
        this.loading = true;
        const response = await api.products.getById(id);
        this.currentProduct = response.data.data;
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        this.loading = false;
      }
    },

    async fetchCategories() {
      try {
        const response = await api.categories.getAll();
        this.categories = response.data.data;
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    },
  },
});