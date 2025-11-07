import { create } from 'zustand';

export const useUserStore = create((set) => ({
  username: '',
  theme: 'light',
  setUsername: (name) => set({ username: name }),
  toggleTheme: () =>
    set((state)=>({theme: state.theme==='light'?'dark':'light'})),
  logout: () => set({ username: '' }),
}));



