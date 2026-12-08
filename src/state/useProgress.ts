// streak, Ratitude, sulk hearts (saved on the phone)

import { PetId } from "@/pets/pets";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from 'zustand/middleware';

// a session has to be this long to count a streak + ratitude
export const MIN_REWARD_MIN = 5;
// focus min with 1 pet for 1 <3
export const MIN_PER_HEART = 15;
export const MAX_HEARTS = 5;

// dates: 'YYYY-MM-DD' in the phone's own time zone
export function dayKey(date: Date): string {
    const y = String(date.getFullYear());
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}
function yesterdayKey(): string {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return dayKey(d);
}

// hearts
export type PetBond = { minutes: number; sulk: number};
const EMPTY_BOND: PetBond = { minutes: 0, sulk: 0}

// how many <3s are earned
export const earnedHearts = (bond: PetBond) => Math.min(MAX_HEARTS, Math.floor(bond.minutes / MIN_PER_HEART));
// what to draw: pink, sulk, empty <3s
export function heartsView(bond: PetBond) {
    const earned = earnedHearts(bond);
    const sulk = Math.min(bond.sulk, earned);
    return {pink: earned - sulk, sulk, empty: MAX_HEARTS-earned}
}
// store 
export type FinishReward = {
    counted: boolean; 
    minutes: number; 
    streak: number; 
    healed: boolean;
};

interface Progress {
    streak: number;
    lastFocusDay: string | null;
    bonds: Partial<Record<PetId, PetBond>>;

    recordFinish: (petId: PetId, focusedSec: number) => FinishReward;

    recordGiveUp: (petId: PetId) => {sulked: boolean};
}


export const useProgress = create<Progress>()(
    persist(
        (set, get) => ({
            streak: 0,
            lastFocusDay: null,
            bonds: {},

            recordFinish: (petId, focusedSec) => {
                const minutes = Math.floor(focusedSec / 60);
                const { streak, lastFocusDay, bonds } = get();
                if (minutes < MIN_REWARD_MIN) return { 
                    counted: false, minutes, streak, healed: false 
                };

                const today = dayKey(new Date());
                let nextStreak = streak;
                if (lastFocusDay !== today) nextStreak = lastFocusDay === yesterdayKey() ? streak + 1 : 1;

                const bond = bonds[petId] ?? EMPTY_BOND;
                const healed = bond.sulk > 0;
                set({
                    streak: nextStreak,
                    lastFocusDay: today,
                    bonds: { ...bonds, [petId]: { minutes: bond.minutes + minutes, sulk: Math.max(0, bond.sulk - 1) } },
                });
                return { counted: true, minutes, streak: nextStreak, healed };
            },

            recordGiveUp: (petId) => {
                const { bonds } = get();
                const bond = bonds[petId] ?? EMPTY_BOND;
                const { pink } = heartsView(bond);
                if (pink === 0) return { sulked: false }; // nothing to sulk with yet
                set({ bonds: { ...bonds, [petId]: { ...bond, sulk: bond.sulk + 1 } } });
                return { sulked: true };
            },
        }),
        { name: 'ratito-progress', storage: createJSONStorage(() => AsyncStorage) },
    ),
);

export function useShownStreak(): number {
    const streak = useProgress((s) => s.streak);
    const last = useProgress((s) => s.lastFocusDay);
    return last === dayKey(new Date()) || last === yesterdayKey() ? streak : 0;
}

/** This pet's bond (minutes + sulk), or an empty one. */
export function useBond(petId: PetId): PetBond {
    return useProgress((s) => s.bonds[petId]) ?? EMPTY_BOND;
}