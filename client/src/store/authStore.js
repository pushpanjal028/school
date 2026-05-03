import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  token: localStorage.getItem('token'),
  admin: null,
  isAuthenticated: !!localStorage.getItem('token'),

  login: (token, admin) => {
    localStorage.setItem('token', token);
    set({ token, admin, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ token: null, admin: null, isAuthenticated: false });
  },

  setAdmin: (admin) => set({ admin }),
}));