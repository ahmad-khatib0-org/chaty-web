import { Text } from '@mantine/core'

import { MessageSearchSidebar } from '../messaging'
import { useChannelsStore } from '@/state'
import { MessageSort } from '@chaty-app/proto/web-plain/service/v1/messages'
import { useAppStore } from '@/state'

export function ChannelPinedMessages() {
  const tr = useAppStore((state) => state.translations)
  const channel = useChannelsStore((state) => state.currentChannel)

  if (!channel) return null

  return (
    <div className='flex justify-center items-center'>
      <Text className='mb-2'>{tr.pinedMessages}</Text>
      <MessageSearchSidebar
        channel={channel}
        query={{ channelId: channel.id, sort: MessageSort.MESSAGE_SORT_LATEST }}
      />
    </div>
  )
}
