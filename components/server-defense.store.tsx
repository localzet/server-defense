import {persist} from 'zustand/middleware'
import {create} from 'zustand'

import type {ServerDefenseStore} from './interfaces/server-defense-store.interface'

const SERVER_DEFENSE_CLICK_THRESHOLD = 10

export const useServerDefenseStore = create<ServerDefenseStore>()(
    persist(
        (set, get) => ({
            clickCount: 0,
            isServerDefenseUnlocked: false,
            isGameModalOpen: false,

            incrementClick: () => {
                const currentCount = get().clickCount + 1
                const isUnlocked = currentCount >= SERVER_DEFENSE_CLICK_THRESHOLD

                set({
                    clickCount: currentCount,
                    isServerDefenseUnlocked: isUnlocked
                })

                // Если достигли порога - автоматически открываем игру
                if (isUnlocked && currentCount === SERVER_DEFENSE_CLICK_THRESHOLD) {
                    get().openGameModal()
                }
            },

            openGameModal: () => {
                set({isGameModalOpen: true})
            },

            closeGameModal: () => {
                set({isGameModalOpen: false})
            },

            resetClicks: () => {
                set({
                    clickCount: 0,
                    isServerDefenseUnlocked: false,
                    isGameModalOpen: false
                })
            }
        }),
        {
            name: 'server-defense-storage',
            version: 1
        }
    )
)
