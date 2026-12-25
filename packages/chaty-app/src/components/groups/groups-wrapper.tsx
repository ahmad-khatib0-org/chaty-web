'use client'

import { GroupsList } from '@/components/groups'
import { ChannelWrapper, ChannelSidebar } from '../common/channels'

type Props = {}

export function GroupsWrapper({}: Props) {
  return (
    <div className='grid grid-cols-[20%_1fr_20%] h-full max-h-screen'>
      <GroupsList />
      <ChannelWrapper />
      <ChannelSidebar />
    </div>
  )
}
