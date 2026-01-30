import { create } from 'zustand';

interface CreatorSidebarStore {
    onExpand: () => void;
    onCollapse: () => void;
    collapsed: boolean;
}

export const useCreatorSidebar = create<CreatorSidebarStore>((set) => ({
    onExpand: () => set(() => ({ collapsed: false })),
    onCollapse: () => set(() => ({ collapsed: true })),
    collapsed: false,
}));
