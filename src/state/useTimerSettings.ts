import { create } from 'zustand';

export type TimerMode = 'countdown' | 'countup' | 'pomodoro';

/** Session name used when the user leaves the name empty. */
export const DEFAULT_SESSION_NAME = 'study';

export type Range = { min: number; max: number; step: number };
/** Timer mode ruler */
export const TIMER_RANGE: Range = { min: 5, max: 180, step: 5 };
/** Pomodoro number boxes */
export const FOCUS_RANGE: Range = { min: 5, max: 180, step: 1 };
export const SHORT_BREAK_RANGE: Range = { min: 1, max: 30, step: 1 };
export const LONG_BREAK_RANGE: Range = { min: 5, max: 60, step: 1 };
export const LONG_EVERY_RANGE: Range = { min: 2, max: 10, step: 1 };

export const inRange = (n: number, r: Range) => Number.isInteger(n) && n >= r.min && n <= r.max;
const clamp = (n: number, r: Range) => Math.min(r.max, Math.max(r.min, Math.round(n)));

interface TimerSettings {
    mode: TimerMode;
    /** Timer mode length (minutes) */
    timerMin: number;
    /** Pomodoro */
    focusMin: number;
    shortBreakMin: number;
    longBreakMin: number;
    /** a long break after every N focus rounds */
    longEvery: number;
    /** true = wait for the user before switching focus <-> break */
    askBeforeNext: boolean;
    /** number boxes that hold an invalid value -> Start is blocked */
    badInputs: string[];
    /** what this session is for, e.g. "chapter 4 biology" (never empty) */
    sessionName: string;

    setMode: (mode: TimerMode) => void;
    setTimerMin: (min: number) => void;
    setFocusMin: (min: number) => void;
    setShortBreakMin: (min: number) => void;
    setLongBreakMin: (min: number) => void;
    setLongEvery: (n: number) => void;
    setAskBeforeNext: (value: boolean) => void;
    setInputError: (id: string, bad: boolean) => void;
    setSessionName: (name: string) => void;
}

export const useTimerSettings = create<TimerSettings>((set) => ({
    mode: 'countdown',
    timerMin: 30,
    focusMin: 30,
    shortBreakMin: 5,
    longBreakMin: 15,
    longEvery: 3,
    askBeforeNext: false,
    badInputs: [],
    sessionName: DEFAULT_SESSION_NAME,

    setMode: (mode) => set({ mode, badInputs: [] }),
    setTimerMin: (min) => set({ timerMin: clamp(min, TIMER_RANGE) }),
    setFocusMin: (min) => set({ focusMin: clamp(min, FOCUS_RANGE) }),
    setShortBreakMin: (min) => set({ shortBreakMin: clamp(min, SHORT_BREAK_RANGE) }),
    setLongBreakMin: (min) => set({ longBreakMin: clamp(min, LONG_BREAK_RANGE) }),
    setLongEvery: (n) => set({ longEvery: clamp(n, LONG_EVERY_RANGE) }),
    setAskBeforeNext: (askBeforeNext) => set({ askBeforeNext }),
    setInputError: (id, bad) =>
        set((state) => {
            const others = state.badInputs.filter((x) => x !== id);
            return { badInputs: bad ? [...others, id] : others };
        }),
    // empty (or only spaces) -> back to the default
    setSessionName: (name) => set({ sessionName: name.trim() || DEFAULT_SESSION_NAME }),
}));