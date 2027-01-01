import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PetId } from '@/pets/pets';

interface PetState {
    petId: PetId;
    setPetId: (id: PetId) => void;
}

export const usePetStore = create<PetState>()(
    persist(
        (set) => ({
            petId: 'michi',
            setPetId: (petId) => set({ petId }),
        }),
        { name: 'ratito-pet', storage: createJSONStorage(() => AsyncStorage) },
    ),
);
