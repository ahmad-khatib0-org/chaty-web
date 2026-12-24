import { ActionIcon, Tooltip } from '@mantine/core'
import {
  IconGrid3x3,
  IconMail,
  IconNote,
  IconPin,
  IconSettings,
  IconUserPlus,
  IconUsers,
} from '@tabler/icons-react'

import { HeaderIcon, OverflowingText, UserStatus } from '@/components/ui'
import { TextWithEmoji } from '@/components/markdown/emoji/text-with-emoji'
import { LAYOUT_SECTIONS, useChannelsStore, useLayoutStore } from '@/state'
import { Keybind, KeybindAction } from '@/lib/client/keybinds'

interface Props {
  tr: {
    clickToShowChanInfo: string
    savedNotes: string
    channelSettings: string
    addFriendsToGrp: string
    viewPinned: string
    searchMessages: string
  }
}

/**
 * Common channel header component
 */
export function ChannelHeader({ tr }: Props) {
  const { sidebarState, setSidebarState } = useChannelsStore((state) => state)
  const channel = useChannelsStore((state) => state.currentChannel)
  const { toggleSectionState, setOpenSection } = useLayoutStore()

  if (!channel || (!channel.group && !channel.text && !channel.saved && !channel.direct)) return null

  return (
    <div className='flex items-center justify-between gap-2 bg-(--primary-color) h-12'>
      {(channel.group || channel.text) && (
        <div className='flex items-center gap-x-2'>
          <div className='flex items-center justify-center w-8 h-8'>
            <HeaderIcon>
              <IconGrid3x3 size={20} color="white" />
            </HeaderIcon>
          </div>
          <Tooltip label={tr.clickToShowChanInfo} position='bottom'>
            <div
              className='text-nowrap *:text-nowrap text-white font-semibold text-base cursor-pointer hover:underline'
              onClick={() => { } /*  TODO: open a channel info model */}>
              <TextWithEmoji content={channel.name} />
            </div>
          </Tooltip>
          {channel.description && (
            <Tooltip label='Click to show full description' position='bottom'>
              <a
                className='min-w-0 cursor-pointer text-white'
                onClick={() => { } /*  TODO: open a channel info model */}>
                <OverflowingText>
                  <TextWithEmoji content={channel.description!.split('\n').shift() ?? ''} />
                </OverflowingText>
              </a>
            </Tooltip>
          )}
        </div>
      )}

      <div className='flex items-center justify-between gap-x-4 pr-3'>
        {channel.direct && (
          <div className='flex items-center'>
            <HeaderIcon>
              <IconMail size={28} color="white" />
            </HeaderIcon>
            <TextWithEmoji content={channel.recipient?.username ?? ''} />
            <UserStatus status={channel.recipient?.presence} size='8px' />
          </div>
        )}

        {channel.saved && (
          <div className='flex items-center'>
            <HeaderIcon>
              <IconNote size={28} color="white" />
            </HeaderIcon>
            <span>{tr.savedNotes}</span>
          </div>
        )}

        {(channel.group || channel.serverId) && channel.orPermission('ManageChannel', 'ManagePermissions') &&
          <Tooltip label={tr.channelSettings}>
            <ActionIcon
              variant='subtle'
              onClick={() => {
                /* TODO: open channel settings */
              }}>
              <IconSettings size={28} color="white" />
            </ActionIcon>
          </Tooltip>}

        {channel.group && (
          <Tooltip label={tr.addFriendsToGrp} position='bottom'>
            <ActionIcon
              variant='subtle'
              onClick={() => {
                /* TODO: add the model */
              }}>
              <IconUserPlus size={28} color="white" />
            </ActionIcon>
          </Tooltip>
        )}

        <Tooltip label={tr.viewPinned} position='bottom'>
          <ActionIcon
            variant='subtle'
            onClick={() =>
              setSidebarState(sidebarState.state === 'pins' ? { state: 'default' } : { state: 'pins' })
            }>
            <IconPin size={28} color="white" />
          </ActionIcon>
        </Tooltip>

        {(channel.group || channel.text) && <Tooltip label='View members' position='bottom'>
          <ActionIcon
            variant='subtle'
            onClick={() => {
              if (sidebarState?.state === 'default') {
                toggleSectionState(LAYOUT_SECTIONS.MEMBER_SIDEBAR, true)
              } else {
                setOpenSection(LAYOUT_SECTIONS.MEMBER_SIDEBAR, true, true)
                setSidebarState?.({ state: 'default' })
              }
            }}>
            <IconUsers size={28} color="white" />
          </ActionIcon>
        </Tooltip>}
      </div>

      {sidebarState.state !== 'default' && (
        <Keybind
          keybind={KeybindAction.CLOSE_SIDEBAR}
          onPressed={() => setSidebarState({ state: 'default' })}
        />
      )}
    </div>
  )
}
