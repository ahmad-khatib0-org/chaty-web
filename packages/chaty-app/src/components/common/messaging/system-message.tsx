import { ReactNode } from 'react'
import { Tooltip } from '@mantine/core'

import { MessageSystem as MessageSystemClass } from '@chaty-app/proto/web-plain/service/v1/messages_db'
import { User } from 'chaty-client/models'

import { UserMention } from '@/components/markdown/plugins/mentions'
import { RenderAnchor } from '@/components/markdown/plugins/anchors'
import { useAppStore } from '@/state'

interface Props {
  systemMessage: MessageSystemClass
  menuGenerator: (user?: User) => ReactNode
  isServer: boolean
  params: { serverId?: string; channelId?: string }
}

export function SystemMessage({ systemMessage, isServer, params }: Props) {
  const tr = useAppStore((state) => state.translations)
  // user_added
  if (systemMessage.userAdded) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.userAdded.id} /> {tr.user_added}{' '}
        <UserMention userId={systemMessage.userAdded.by} />
      </div>
    )
  }

  // user_remove
  if (systemMessage.userRemove) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.userRemove.id} /> {tr.user_remove}{' '}
        <UserMention userId={systemMessage.userRemove.by} />
      </div>
    )
  }

  // user_joined
  if (systemMessage.userJoined) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.userJoined.id} /> {tr.user_joined}
      </div>
    )
  }

  // user_left
  if (systemMessage.userLeft) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.userLeft.id} />{' '}
        {isServer ? tr.user_left_server : tr.user_left_group}
      </div>
    )
  }

  // user_kicked
  if (systemMessage.userKicked) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.userKicked.id} /> {tr.user_kicked}
      </div>
    )
  }

  // user_banned
  if (systemMessage.userBanned) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.userBanned.id} /> {tr.user_banned}
      </div>
    )
  }

  // channel_renamed
  if (systemMessage.channelRenamed) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.channelRenamed.by} /> {tr.channel_renamed}{' '}
        <strong>{systemMessage.channelRenamed.name}</strong>
      </div>
    )
  }

  // channel_description_changed
  if (systemMessage.channelDescriptionChanged) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.channelDescriptionChanged.by} /> {tr.channel_description_changed}
      </div>
    )
  }

  // channel_icon_changed
  if (systemMessage.channelIconChanged) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.channelIconChanged.by} /> {tr.channel_icon_changed}
      </div>
    )
  }

  // channel_ownership_changed
  if (systemMessage.channelOwnershipChanged) {
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.channelOwnershipChanged.from} /> {tr.channel_ownership_changed}{' '}
        <UserMention userId={systemMessage.channelOwnershipChanged.to} />
      </div>
    )
  }

  // message_pinned
  if (systemMessage.messagePinned) {
    const href = `${location.origin}${
      params.serverId ? `/server/${params.serverId}` : ''
    }/channel/${params.channelId}/${systemMessage.messagePinned.id}`
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.messagePinned.by} /> {tr.message_pinned}{' '}
        <RenderAnchor href={href} />
      </div>
    )
  }

  // message_unpinned
  if (systemMessage.messageUnpinned) {
    const href = `${location.origin}${
      params.serverId ? `/server/${params.serverId}` : ''
    }/channel/${params.channelId}/${systemMessage.messageUnpinned.id}`
    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.messageUnpinned.by} /> {tr.message_unpinned}{' '}
        <RenderAnchor href={href} />
      </div>
    )
  }

  // call_started
  if (systemMessage.callStarted) {
    const hasFinished = systemMessage.callStarted.finishedAt != null

    if (!hasFinished) {
      return (
        <div className='min-h-5 flex items-center'>
          <UserMention userId={systemMessage.callStarted.by} /> {tr.call_started}
        </div>
      )
    }

    return (
      <div className='min-h-5 flex items-center'>
        <UserMention userId={systemMessage.callStarted.by} /> {tr.call_started_with_duration}{' '}
        <Tooltip label={systemMessage.callStarted.finishedAt.toLocaleString()} position='top'>
          <span className='cursor-help'>{systemMessage.callStarted.finishedAt}</span>
        </Tooltip>
      </div>
    )
  }

  // text
  if (systemMessage.text) {
    return <div className='min-h-5 flex items-center'>{systemMessage.text.content}</div>
  }

  return null
}
