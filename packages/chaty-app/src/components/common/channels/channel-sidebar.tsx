import { useRef } from "react"
import { TextInput } from "@mantine/core"

import { MembersSidebar } from "../members"
import { ObjString } from "@/types/shared"
import { useChannelsStore } from "@/state"

type Props = {
  tr: ObjString
}

export function ChannelSidebar({ tr }: Props) {
  const sidebarScrollTargetRef = useRef(null)
  const channel = useChannelsStore((state) => state.currentChannel)
  const { sidebarState, setSidebarState } = useChannelsStore((state) => state)

  const searchValue = sidebarState?.state === 'search' ? sidebarState.query : ''

  if (!channel) return <div className="h-12 bg-(--primary-color)" />

  return <div
    ref={sidebarScrollTargetRef}
    className={`
      ${sidebarState.state !== 'default' ? '' : 'w-(--layout-width-channel-sidebar)'} 
      flex flex-col
     `}
    style={{ scrollbarWidth: 'thin' }}
  >
    {sidebarState !== undefined && (
      <div className="bg-(--primary-color)">
        <TextInput
          placeholder={tr.searchMessages}
          value={searchValue}
          className="m-1.5"
          radius={"lg"}
          onChange={(e) =>
            e.currentTarget.value
              ? setSidebarState?.({ state: 'search', query: e.currentTarget.value })
              : setSidebarState?.({ state: 'default' })
          }
        />
      </div>
    )}

    {sidebarState.state === 'default' && sidebarScrollTargetRef.current && (
      <MembersSidebar
        channel={channel}
        scrollTargetElement={sidebarScrollTargetRef.current}
        tr={{
          busy: tr.busy,
          focus: tr.focus,
          idle: tr.idle,
          members: tr.members,
          membersOnline: tr.membersOnline,
          offline: tr.offline,
          online: tr.online,
        }}
      />
    )}
  </div>
}

