import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Lang = 'en' | 'nl';

interface LanguageState { lang: Lang; setLang: (lang: Lang) => void }

export const useLanguageStore = create<LanguageState>()(
    persist(
        (set) => ({ lang: 'en', setLang: (lang) => set({ lang }) }),
        { name: 'ratito-language', storage: createJSONStorage(() => AsyncStorage) },
    ),
);