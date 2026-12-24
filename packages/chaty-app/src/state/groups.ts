import { create, StateCreator } from 'zustand'
import { devtools } from 'zustand/middleware'

import { GroupsListItem } from '@chaty-app/proto/web/service/v1/groups_pb'
import { Channel } from '@chaty-app/proto/web/service/v1/channels_db_pb'

interface GroupsState {
  currentGroup: null | GroupsListItem
  setCurrentGroup: (group: GroupsListItem | null) => void
  channel: null | Channel
  setChannel: (channel: Channel) => void
}

const storeFn: StateCreator<GroupsState, [["zustand/devtools", never]]> = (set) => ({
  currentGroup: null,
  setCurrentGroup: (currentGroup) => set({ currentGroup }, undefined, "groups/setCurrentGroup"),
  channel: null,
  setChannel: (channel: Channel) => set({ channel }, undefined, "groups/setChannel"),
})

export const useGroupsStore = create<GroupsState>()(devtools(storeFn, { name: 'Groups Store', enabled: false }))
