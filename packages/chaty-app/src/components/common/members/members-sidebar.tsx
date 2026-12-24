import { useEffect, useState } from 'react'
import { Loader } from '@mantine/core'

import { Channel } from 'chaty-client/models'

import { useClient } from '@/context/client'
import { useAppStore, useChannelsStore } from '@/state'
import { grpcClient, handleGrpcErr } from '@/lib/client'
import { GroupMembersSidebar, ServerMemberSidebar } from '.'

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

// TODO: handle fetching error
export function MembersSidebar({ channel, tr, scrollTargetElement }: Props) {
  const client = useClient()
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const setFetchedIDs = useChannelsStore((state) => state.setFetchedChannelsMembersOrGroupsIDS)
  const fetchedIDs = useChannelsStore((state) => state.fetchedChannelsMembersOrGroupsIDS)

  const info = useAppStore((state) => state.clientInfo)

  const fetchServerMembers = async () => {
    if (loading || !channel.text || fetchedIDs.includes(channel.id)) return
    setLoading(true)

    try {
      const { response } = await grpcClient().serverMembersGet({ serverId: channel.text.serverId })
      if (response.case === 'error') {
        setErr(response.value.message)
      } else {
        const members = response.value?.members
        const users = response.value?.users
        members?.forEach((member) => client.serverMembers.getOrCreate(member.userId, member))
        users?.forEach((user) => client.users.getOrCreate(user.id, user))
        setFetchedIDs(channel.id)
      }
    } catch (err) {
      setErr(handleGrpcErr(err, info.languageSymbol))
    } finally {
      setLoading(false)
    }
  }

  const fetchGroupRecipientsGet = async () => {
    if (loading || !channel.group || fetchedIDs.includes(channel.id)) return
    setLoading(true)

    try {
      const { response } = await grpcClient().groupsRecipientsGet({ channelId: channel.id })
      if (response.case === 'error') {
        setErr(response.value.message)
      } else {
        response.value?.users?.forEach((user) => client.users.getOrCreate(user.id, user))
        setFetchedIDs(channel.id)
      }
    } catch (err) {
      setErr(handleGrpcErr(err, info.languageSymbol))
    } finally {
      setLoading(false)
    }

  }

  useEffect(() => {
    channel.text ? fetchServerMembers() : fetchGroupRecipientsGet()
  }, [channel.id])

  if (!channel.group && !channel.text) return null

  if (loading) return <Loader
    color="white"
    style={{ width: '100%' }}
    className='flex! items-center justify-center pr-4 w-(--layout-width-channel-sidebar) min-h-full h-full overflow-y-scroll bg-(--primary-color)'
  />

  if (channel.group) {
    return <GroupMembersSidebar channel={channel} tr={tr} scrollTargetElement={scrollTargetElement} />
  }
  if (channel.text) {
    return <ServerMemberSidebar channel={channel} tr={tr} scrollTargetElement={scrollTargetElement} />
  }
}

