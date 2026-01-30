import { create } from 'zustand';

interface SidebarStore {
    onExpand: () => void;
    onCollapse: () => void;
    collapsed: boolean;
}

export const useSidebar = create<SidebarStore>((set) => ({
    onExpand: () => set(() => ({ collapsed: false })),
    onCollapse: () => set(() => ({ collapsed: true })),
    collapsed: false,
}));
