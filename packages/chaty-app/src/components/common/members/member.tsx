import { Tooltip } from '@mantine/core'

import { ServerMember, User } from 'chaty-client/models'

import { TextWithEmoji } from '@/components/markdown/emoji/text-with-emoji'
import { Avatar } from '@/components/ui'
import { userInformation } from '@/context'
import { useAppStore } from '@/state'

export function Member({ user, member }: { user?: User; member?: ServerMember }) {
  const tr = useAppStore((state) => state.translations)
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
          <div className='truncate text-sm font-medium text-white'>{userInfo.username}</div>
          {presence && (
            <Tooltip
              className='text-white'
              label={<TextWithEmoji content={getStatusText()} />}
              position='top-start'>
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
