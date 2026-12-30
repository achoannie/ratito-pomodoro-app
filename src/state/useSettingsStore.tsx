import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
    muted: boolean;
    volume: number; // 0-1
    notificationsOn: boolean;
    toggleMute: () => void;
    setVolume: (v: number) => void;
    toggleNotifications: () => void;
}

/** App settings, remembered on the phone (they used to reset on every restart). */
export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            muted: false,
            volume: 0.6,
            notificationsOn: true,
            toggleMute: () => set((s) => ({ muted: !s.muted })),
            setVolume: (v) => set({ volume: Math.min(1, Math.max(0, v)) }),
            toggleNotifications: () => set((s) => ({ notificationsOn: !s.notificationsOn })),
        }),
        { name: 'ratito-settings', storage: createJSONStorage(() => AsyncStorage) },
    ),
);
