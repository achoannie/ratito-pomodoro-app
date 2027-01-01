import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { THEMES, type Theme, type ThemeId } from '@/theme/themes';

interface ThemeState { themeId: ThemeId; setTheme: (id: ThemeId) => void;}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ( {themeId: 'mint', setTheme: (themeId) => set({ themeId })} ),
        { name: 'ratito-theme', storage: createJSONStorage(() => AsyncStorage) },
    ),
);

export function useTheme(): Theme {
    return THEMES[useThemeStore((s) => s.themeId)] ?? THEMES.mint;
}
