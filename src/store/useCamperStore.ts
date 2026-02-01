import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Camper, FetchCampersParams } from '@/types';

interface CamperState {
  campers: Camper[];
  favorites: string[];
  isLoading: boolean;
  error: string | null;
  currentFilters: FetchCampersParams;

  setCampers: (campers: Camper[], append?: boolean) => void;
  setLoading: (status: boolean) => void;
  setError: (message: string | null) => void;
  setFilters: (filters: FetchCampersParams) => void;
  toggleFavorite: (id: string) => void;
}

export const useCamperStore = create<CamperState>()(
  persist(
    (set) => ({
      campers: [],
      favorites: [],
      isLoading: false,
      error: null,
      currentFilters: { page: 1, limit: 4 },

      setCampers: (newCampers, append = false) =>
        set((state) => ({
          campers: append ? [...state.campers, ...newCampers] : newCampers,
        })),

      setLoading: (status) => set({ isLoading: status }),
      
      setError: (message) => set({ error: message }),

      setFilters: (filters) => set({ currentFilters: filters }),

      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((favId) => favId !== id)
            : [...state.favorites, id],
        })),
    }),
    {
      name: 'camper-favorites',
      partialize: (state) => ({ favorites: state.favorites }),
    }
  )
);