import { create, StateCreator } from "zustand";
import { devtools } from "zustand/middleware";

import { Channel } from "chaty-client/models";

export type ChannelsSidebarState =
  | {
    state: 'search'
    query: string
  }
  | {
    state: 'pins'
  }
  | {
    state: 'default'
  }

interface ChannelsState {
  currentChannel: Channel | null
  setCurrentChannel: (channel: Channel) => void
  sidebarState: ChannelsSidebarState
  setSidebarState: (state: ChannelsSidebarState) => void

  /**
   * IDS of channels (text or groups) that we fetched members of, used to 
   * avoid refetching again when a member sidebar toggles on and off
   */
  fetchedChannelsMembersOrGroupsIDS: string[]
  setFetchedChannelsMembersOrGroupsIDS: (id: string) => void
}

const storeFn: StateCreator<ChannelsState, [["zustand/devtools", never]]> = (set) => ({
  currentChannel: null,
  setCurrentChannel: (channel) =>
    set({ currentChannel: channel }, undefined, "channels/setCurrentChannel"),

  sidebarState: { state: "default" },
  setSidebarState: (sidebarState) =>
    set({ sidebarState }, undefined, "channels/setSidebarState"),

  fetchedChannelsMembersOrGroupsIDS: [],
  setFetchedChannelsMembersOrGroupsIDS: (id) =>
    set(
      (state) => ({
        fetchedChannelsMembersOrGroupsIDS: state.fetchedChannelsMembersOrGroupsIDS.includes(id)
          ? state.fetchedChannelsMembersOrGroupsIDS
          : [...state.fetchedChannelsMembersOrGroupsIDS, id],
      }),
      undefined,
      "channels/setFetchedChannelsMembersOrGroupsIDS"
    ),
});

export const useChannelsStore =
  create<ChannelsState>()(devtools(storeFn, { name: 'Channels Store' }))
