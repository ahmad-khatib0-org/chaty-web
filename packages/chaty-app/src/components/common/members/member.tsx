import { Tooltip } from '@mantine/core';

import { Channel, ServerMember, User } from 'chaty-client/models'

import { TextWithEmoji } from '@/components/markdown/emoji/text-with-emoji';
import { Avatar } from '@/components/ui';
import { userInformation } from '@/context';

interface Props {
  channel: Channel
  scrollTargetElement: HTMLDivElement
  tr: {
    membersOnline: string
    members: string
    online: string
    busy: string
    focus: string
    idle: string
    offline: string
  }
}

export function Member({ user, member, tr }: { user?: User; member?: ServerMember; tr: Props['tr'] }) {
  const userInfo = userInformation((user ?? member?.user)!, member)
  const presence = (user ?? member?.user)?.presence

  const getStatusText = () => {
    const presenceLc = presence?.toLowerCase()
    if (!presenceLc) return tr.offline
    switch (presenceLc) {
      case 'online':
        return tr.online
      case 'busy':
        return tr.busy
      case 'focus':
        return tr.focus
      case 'idle':
        return tr.idle
      default:
        return tr.offline
    }
  }

  return (
    <div className='cursor-pointer hover:bg-(--md-sys-color-surface-hover) rounded-lg'>
      <div className='flex items-center justify-center gap-3 px-3 py-1.5 h-10.5'>
        <div className='relative'>
          <Avatar src={userInfo.avatar} size={32} holepunch='bottom-right' />
          <div className='absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-(--md-sys-color-surface)'>
            <div
              className={`w-full h-full rounded-full bg-[var(--brand-presence-${presence?.toLowerCase() || 'invisible'})]`}
            />
          </div>
        </div>

        <div className='flex flex-col justify-center h-full min-w-0 flex-1'>
          <div className='truncate text-sm font-medium text-white text-(--md-sys-color-on-surface)'>
            {userInfo.username}
          </div>
          {presence && (
            <Tooltip className='text-white' label={<TextWithEmoji content={getStatusText()} />} position='top-start'>
              <div className='truncate text-xs text-(--md-sys-color-on-surface-variant)'>
                <TextWithEmoji content={getStatusText()} />
              </div>
            </Tooltip>
          )}
        </div>
      </div>
    </div>
  )
}
