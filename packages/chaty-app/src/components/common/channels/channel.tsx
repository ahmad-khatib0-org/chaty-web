import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { decodeTime, ulid } from 'ulid'

import { ChannelHeader } from '.'
import { main } from '@/components/ui'
import { Messages, MessagesDraft, NewMessages } from '@/components/common/messaging'
import { MessageComposition, TypingIndicator } from '@/components/common/messaging/composition'
import { VoiceChannelCallCardMount } from '@/components/common/messaging/voice'

import { useSmartParams } from '@/lib/client'
import { useClient } from '@/context/client'
import { KeybindAction, useKeybind } from '@/lib/client/keybinds'
import { useChannelsStore } from '@/state'

export type SidebarState =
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

export function Channel() {
  const router = useRouter()
  const [lastId, setLastId] = useState<undefined | string>()
  // Get a reference to the message box's load latest function
  const jumpToBottomRef = useRef<() => void | null>(null)
  // Get a reference to the message list's "end status"
  const atEndRef = useRef<(() => boolean) | null>(null)

  const { setSidebarState, currentChannel: channel } = useChannelsStore((state) => state)
  const client = useClient()
  const params = useSmartParams()

  /**
   * Message id to be highlighted
   * @returns Message Id
   */
  const highlightMessageId = () => params.messageId

  // Reset sidebar state when channel changes
  useEffect(() => {
    setSidebarState({ state: 'default' })
  }, [channel?.id])

  // Store last unread message id
  useEffect(() => {
    setLastId(channel?.unread ? client.channelUnreads.get(channel.id)?.lastMessageId : undefined)
  }, [channel?.id, channel?.unread])

  // Mark channel as read whenever it is marked as unread
  useEffect(() => {
    if (channel?.unread && (atEndRef.current ? atEndRef.current : true)) {
      if (document.hasFocus()) {
        channel.ack()
      } else {
        if (!lastId) setLastId(ulid(decodeTime(channel.lastMessageId ?? '') - 1))
      }
    }
  }, [channel?.unread, channel?.lastMessageId, lastId])

  const onFocus = useCallback(() => {
    if (channel?.unread && (atEndRef.current ? atEndRef.current : true)) {
      channel.ack()
    }
  }, [channel])

  useEffect(() => {
    document.addEventListener('focus', onFocus)
    return () => document.removeEventListener('focus', onFocus)
  }, [onFocus])

  useKeybind(KeybindAction.CHAT_JUMP_END, () => {
    // Mark channel as read if not already
    if (channel?.unread) channel.ack()

    // Clear the last unread id
    if (lastId) setLastId(undefined)

    // Scroll to the bottom
    jumpToBottomRef?.current?.()
  })

  if (!channel) return null

  return (
    <div>
      <ChannelHeader />
      <main className={`${main()} min-h-[calc(100vh-4rem)]`}>
        {channel.isVoice && <VoiceChannelCallCardMount channel={channel} />}
        {!channel.isVoice && (
          <div className='relative z-10 [&>div]:w-full [&>div]:absolute [&>div]:top-(--gap-md)'>
            <NewMessages
              lastId={lastId}
              jumpBack={() => (lastId ? router.push(lastId) : null)}
              dismiss={() => setLastId(undefined)}
            />
          </div>
        )}
        <Messages
          channel={channel}
          limit={150}
          lastReadId={lastId}
          pendingMessages={(props) => (
            <MessagesDraft tail={props.tail} sentIds={props.ids} channel={channel} />
          )}
          typingIndicator={<TypingIndicator users={channel.typing} ownId={client.user?.id ?? ''} />}
          highlightedMessageId={highlightMessageId()}
          clearHighlightedMessage={() => router.back()}
          atEndRef={(ref) => (atEndRef.current = ref)}
          jumpToBottomRef={(ref) => (jumpToBottomRef.current = ref)}
        />
        <MessageComposition channel={channel} onMessageSend={() => jumpToBottomRef.current?.()} />
      </main>
    </div>
  )
}
