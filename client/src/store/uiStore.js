import { create } from 'zustand';

export const useUIStore = create((set) => ({
  darkMode: localStorage.getItem('darkMode') === 'true',
  showAdmissionBanner: true,
  
  toggleDarkMode: () => set((state) => {
    const newDarkMode = !state.darkMode;
    localStorage.setItem('darkMode', newDarkMode);
    return { darkMode: newDarkMode };
  }),

  closeBanner: () => set({ showAdmissionBanner: false }),
}));