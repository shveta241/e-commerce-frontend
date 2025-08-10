import { defineStore } from 'pinia';
import API from '../services/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null, token: localStorage.getItem('token') || null }),
  actions: {
    async login(email, password) {
      const { data } = await API.post('/login', { email, password });
      this.token = data.token;
      localStorage.setItem('token', data.token);
      this.user = data.user || null;
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('token');
    }
  }
});
