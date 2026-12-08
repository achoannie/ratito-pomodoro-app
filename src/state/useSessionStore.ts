import { create } from 'zustand';

/**
 * Is a focus session going on? While true, the menu is hidden:
 * all you see is your pet and the timer, until you finish or give up.
 */
interface SessionState {
    focusing: boolean;
    setFocusing: (focusing: boolean) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
    focusing: false,
    setFocusing: (focusing) => set({ focusing }),
}));