// streak, Ratitude, sulk hearts: saved on the phone first, then synced with Supabase (RAT-02)

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PetId } from '@/pets/pets';
import type { TimerMode } from '@/state/useTimerSettings';
import {
    applySession, dayKey, EMPTY_BOND, EMPTY_PROGRESS, newId, replay, shownStreak,
    type Outcome, type PetBond, type ProgressSnapshot, type SessionRecord,
} from '@/progress/rules';
import { fetchSessions, saveSessions } from '@/services/sessionService';

// old imports keep working (Hearts, PetPicker, TimerSettingsSheet)
export { MIN_REWARD_MIN, MIN_PER_HEART, MAX_HEARTS, heartsView, type PetBond } from '@/progress/rules';

export type FinishReward = { counted: boolean; minutes: number; streak: number; healed: boolean };
export type SessionInfo = { focusedSec: number; mode: TimerMode; name: string };

const DEMO_ID = 'demo';

interface Progress extends ProgressSnapshot {
    /** whose progress this is (another account logs in -> start clean) */
    ownerId: string | null;
    /** saved on the phone but not in Supabase yet (offline, error...) */
    pending: SessionRecord[];
    syncing: boolean;

    recordFinish: (petId: PetId, info: SessionInfo) => FinishReward;
    recordGiveUp: (petId: PetId, info: SessionInfo) => { sulked: boolean };
    /** call after login: switch account if needed, then load from Supabase */
    syncFor: (userId: string) => Promise<void>;
    /** try to upload the pending sessions */
    flush: () => Promise<void>;
}

export const useProgress = create<Progress>()(
    persist(
        (set, get) => {
            /** apply locally right away (works offline), then try to upload */
            const record = (petId: PetId, info: SessionInfo, outcome: Outcome) => {
                const now = new Date();
                const session: SessionRecord = {
                    id: newId(),
                    petId,
                    name: info.name,
                    mode: info.mode,
                    focusedSec: Math.max(0, Math.round(info.focusedSec)),
                    outcome,
                    endedAt: now.toISOString(),
                    localDay: dayKey(now),
                };
                const { next, effect } = applySession(get(), session);
                set({ ...next, pending: [...get().pending, session] });
                void get().flush();
                return effect;
            };

            return {
                ...EMPTY_PROGRESS,
                ownerId: null,
                pending: [],
                syncing: false,

                recordFinish: (petId, info) => {
                    const { counted, minutes, streak, healed } = record(petId, info, 'finished');
                    return { counted, minutes, streak, healed };
                },
                recordGiveUp: (petId, info) => ({ sulked: record(petId, info, 'gave_up').sulked }),

                flush: async () => {
                    const { pending, ownerId } = get();
                    if (pending.length === 0 || !ownerId || ownerId === DEMO_ID) return;
                    try {
                        await saveSessions(pending);
                        // only remove what we uploaded (a new session may have arrived meanwhile)
                        const sent = new Set(pending.map((s) => s.id));
                        set({ pending: get().pending.filter((s) => !sent.has(s.id)) });
                    } catch {
                        // stays pending, the next flush/sync tries again
                    }
                },

                syncFor: async (userId) => {
                    if (get().ownerId !== userId) {
                        // different account on this phone -> don't mix their progress
                        set({ ...EMPTY_PROGRESS, ownerId: userId, pending: [] });
                    }
                    if (userId === DEMO_ID || get().syncing) return;
                    set({ syncing: true });
                    try {
                        await get().flush();
                        const remote = await fetchSessions();
                        const known = new Set(remote.map((s) => s.id));
                        const stillPending = get().pending.filter((s) => !known.has(s.id));
                        // Supabase is the truth; pending sessions are added on top
                        set({ ...replay([...remote, ...stillPending]), pending: stillPending });
                    } catch {
                        // offline: keep what's on the phone
                    } finally {
                        set({ syncing: false });
                    }
                },
            };
        },
        {
            name: 'ratito-progress',
            version: 1,
            storage: createJSONStorage(() => AsyncStorage),
            // syncing is not saved
            partialize: ({ streak, lastFocusDay, bonds, ownerId, pending }) => ({ streak, lastFocusDay, bonds, ownerId, pending }),
            // v0 (before RAT-02) had no owner/pending: keep the numbers, the first sync fixes the rest
            migrate: (old) => ({ ...EMPTY_PROGRESS, ownerId: null, pending: [], ...(old as object) }),
        },
    ),
);

/** Streak to SHOW: last session before yesterday -> the streak is broken -> 0. */
export function useShownStreak(): number {
    const streak = useProgress((s) => s.streak);
    const lastFocusDay = useProgress((s) => s.lastFocusDay);
    return shownStreak({ streak, lastFocusDay });
}

/** This pet's bond (minutes + sulk), or an empty one. */
export function useBond(petId: PetId): PetBond {
    return useProgress((s) => s.bonds[petId]) ?? EMPTY_BOND;
}
