export interface ServerDefenseStore {
    clickCount: number
    closeGameModal: () => void
    incrementClick: () => void
    isServerDefenseUnlocked: boolean
    isGameModalOpen: boolean
    openGameModal: () => void
    resetClicks: () => void
}
