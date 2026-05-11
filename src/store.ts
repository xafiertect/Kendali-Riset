import { create } from 'zustand';

type Role = 'ADMIN' | 'MEMBER' | 'VALIDATOR' | 'KEUANGAN';

interface User {
  id: string;
  name: string;
  role: Role;
  workspace: string;
}

interface AppState {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: {
    id: '1',
    name: 'Dr. Aris Setiawan',
    role: 'ADMIN',
    workspace: 'LAB-INF-04',
  },
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));
