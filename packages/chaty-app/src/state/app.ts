import 'client-only'
import { create, StateCreator } from 'zustand'
import { devtools } from 'zustand/middleware'

import { ClientEssentialInformation, ClientInformation, createDefaultClientInformation } from '@/types/client'
import { ConnectionState } from 'chaty-client/events'
import { ObjString } from '@/types/shared'

interface AppState {
  clientInfo: ClientInformation & { email?: string }
  setClientInfo: (info: ClientInformation & { email?: string }) => void
  clientEssentialInfo: { languageName: string; languageSymbol: string; currency: string; country: string }
  setClientEssentialInfo: (info: ClientEssentialInformation) => void
  updateClientInfo: (updates: Partial<ClientInformation> & { email?: string }) => void

  clientConnState: ConnectionState
  setClientConnState: (state: ConnectionState) => void
  translations: ObjString,
  setTranslations: (tr: ObjString) => void,
}

const storeFn: StateCreator<AppState, [["zustand/devtools", never]]> = (set) => ({
  clientInfo: createDefaultClientInformation(),
  setClientInfo: (clientInfo: ClientInformation) =>
    set({ clientInfo }, undefined, "app/setClientInfo"),
  clientEssentialInfo: { languageName: '', languageSymbol: '', currency: '', country: '' },
  setClientEssentialInfo: (info) =>
    set((state) => ({ clientInfo: state.clientInfo, ...info }), undefined, "app/setClientEssentialInfo"),
  updateClientInfo: (updates) =>
    set(
      (state) => ({
        clientInfo: { ...state.clientInfo, ...updates },
      }),
      undefined,
      "app/updateClientInfo"
    ),
  clientConnState: ConnectionState.Disconnected,
  setClientConnState: (clientConnState) =>
    set({ clientConnState }, undefined, "app/setClientConnState"),
  translations: {},
  setTranslations: (translations) => set({ translations }, undefined, 'app/setTranslations')
})

export const useAppStore = create<AppState>()(devtools(storeFn, { name: 'App Store' }))
