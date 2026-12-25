import { useMemo } from 'react'

import { Channel } from 'chaty-client/models'

import { DraftMessage } from '@/components/common/messaging'
import { useDraftsStore } from '@/state'

interface Props {
  channel: Channel
  tail: boolean
  sentIds: string[]
}

/**
 * Draft Messages component
 */
export function MessagesDraft({ channel, sentIds, tail }: Props) {
  const { getPendingMessages } = useDraftsStore()

  const pendingMessages = getPendingMessages(channel.id)

  const unsent = useMemo(
    () =>
      pendingMessages
        .filter((draft) => draft.status === 'sending')
        .filter((draft) => !sentIds.includes(draft.idempotencyKey)),
    [pendingMessages, sentIds]
  )

  const failed = useMemo(
    () => pendingMessages.filter((draft) => draft.status !== 'sending'),
    [pendingMessages]
  )

  return (
    <>
      {unsent.map((draft, index) => (
        <DraftMessage key={draft.idempotencyKey} draft={draft} channel={channel} tail={index !== 0 || tail} />
      ))}
      {failed.map((draft) => (
        <DraftMessage key={draft.idempotencyKey} draft={draft} channel={channel} />
      ))}
    </>
  )
}
