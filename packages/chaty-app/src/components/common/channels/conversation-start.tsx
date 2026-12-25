import { ChannelType } from 'chaty-client/models'

import { useAppStore, useChannelsStore } from '@/state'

interface Props {}

/**
 * Mark the beginning of a conversation
 */
export function ConversationStart({}: Props) {
  const channel = useChannelsStore((state) => state.currentChannel)
  const tr = useAppStore((state) => state.translations)

  if (!channel) return null

  return (
    <div className='select-none flex flex-col mt-12 ms-4'>
      {channel.type !== ChannelType.SavedMessages && (
        <h1>
          {channel.text
            ? channel.text.name
            : channel.group
              ? channel.group.name
              : channel.direct
                ? channel.recipient?.username
                : ''}
        </h1>
      )}
      <h2 className='mt-6'>
        {channel.type === ChannelType.SavedMessages ? tr.startOfNotes : tr.startOfConversation}
      </h2>
    </div>
  )
}
