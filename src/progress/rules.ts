import type { PetId } from '@/pets/pets';
import type { TimerMode } from '@/state/useTimerSettings';

/* ---- rules ---- */
/** A session has to be at least this long to count (streak + Ratitude). */
export const MIN_REWARD_MIN = 5;
/** Focused minutes with one pet for one heart. */
export const MIN_PER_HEART = 15;
export const MAX_HEARTS = 5;

/* ---- types ---- */
export type Outcome = 'finished' | 'gave_up';

/** One focus session, exactly like a row in `focus_sessions`. */
export type SessionRecord = {
    id: string;
    petId: PetId;
    name: string;
    mode: TimerMode;
    focusedSec: number;
    outcome: Outcome;
    endedAt: string; // ISO time
    localDay: string; // 'YYYY-MM-DD' on the phone
};

export type PetBond = { minutes: number; sulk: number };
export const EMPTY_BOND: PetBond = { minutes: 0, sulk: 0 };

export type ProgressSnapshot = {
    /** strawberry streak: days in a row with at least one counted session */
    streak: number;
    lastFocusDay: string | null;
    bonds: Partial<Record<PetId, PetBond>>;
};
export const EMPTY_PROGRESS: ProgressSnapshot = { streak: 0, lastFocusDay: null, bonds: {} };

/** What one session did, so the pet can say it out loud. */
export type SessionEffect = { counted: boolean; minutes: number; streak: number; healed: boolean; sulked: boolean };

/* ---- dates ---- */
/** 'YYYY-MM-DD' in the phone's own time zone (toISOString would be UTC). */
export function dayKey(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

/** The day before a 'YYYY-MM-DD' key. */
export function previousDay(key: string): string {
    const [y, m, d] = key.split('-').map(Number);
    return dayKey(new Date(y, m - 1, d - 1)); // JS fixes day 0 -> last day of the month
}

/* ---- hearts ---- */
/** How many hearts are earned (pink + sulking together). */
export const earnedHearts = (bond: PetBond) => Math.min(MAX_HEARTS, Math.floor(bond.minutes / MIN_PER_HEART));

/** What to draw: pink hearts, then sulk (gray) hearts, then empty ones. */
export function heartsView(bond: PetBond) {
    const earned = earnedHearts(bond);
    const sulk = Math.min(bond.sulk, earned);
    return { pink: earned - sulk, sulk, empty: MAX_HEARTS - earned };
}

/* ---- the one rule function ---- */
/**
 * Apply one session to the progress. Pure: same input -> same output,
 * so it works for a brand-new session AND for replaying everything from Supabase.
 */
export function applySession(p: ProgressSnapshot, s: SessionRecord): { next: ProgressSnapshot; effect: SessionEffect } {
    const bond = p.bonds[s.petId] ?? EMPTY_BOND;
    const minutes = Math.floor(s.focusedSec / 60);

    if (s.outcome === 'gave_up') {
        // one pink heart starts sulking (minutes are kept); no pink hearts -> nothing happens
        if (heartsView(bond).pink === 0) return { next: p, effect: { counted: false, minutes, streak: p.streak, healed: false, sulked: false } };
        return {
            next: { ...p, bonds: { ...p.bonds, [s.petId]: { ...bond, sulk: bond.sulk + 1 } } },
            effect: { counted: false, minutes, streak: p.streak, healed: false, sulked: true },
        };
    }

    // finished, but too short -> no rewards
    if (minutes < MIN_REWARD_MIN) return { next: p, effect: { counted: false, minutes, streak: p.streak, healed: false, sulked: false } };

    let streak = p.streak;
    if (p.lastFocusDay !== s.localDay) streak = p.lastFocusDay === previousDay(s.localDay) ? p.streak + 1 : 1;

    const healed = bond.sulk > 0;
    return {
        next: {
            streak,
            lastFocusDay: s.localDay,
            bonds: { ...p.bonds, [s.petId]: { minutes: bond.minutes + minutes, sulk: Math.max(0, bond.sulk - 1) } },
        },
        effect: { counted: true, minutes, streak, healed, sulked: false },
    };
}

/** Rebuild streak + hearts from a list of sessions (oldest first). */
export function replay(sessions: SessionRecord[]): ProgressSnapshot {
    return [...sessions]
        .sort((a, b) => a.endedAt.localeCompare(b.endedAt))
        .reduce((p, s) => applySession(p, s).next, EMPTY_PROGRESS);
}

/** Streak to SHOW: last counted session before yesterday -> the streak is broken -> 0. */
export function shownStreak(p: Pick<ProgressSnapshot, 'streak' | 'lastFocusDay'>, today = dayKey(new Date())): number {
    return p.lastFocusDay === today || p.lastFocusDay === previousDay(today) ? p.streak : 0;
}

/** Random v4 UUID (Hermes has no crypto.randomUUID). Good enough for row ids. */
export function newId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
}
