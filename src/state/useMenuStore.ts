import { create } from 'zustand';

interface MenuState {
    open: boolean;
    setOpen: (open: boolean) => void;
}

/** Whether the side menu is open, so every page can open it with its own button. */
export const useMenuStore = create<MenuState>((set) => ({
    open: false,
    setOpen: (open) => set({ open }),
}));
