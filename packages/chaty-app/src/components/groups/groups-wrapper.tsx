'use client'

import { ObjString } from '@/types/shared'
import { GroupsList } from '@/components/groups'
import { ChannelWrapper, ChannelSidebar } from '../common/channels'

type Props = {
  tr: ObjString
}

function GroupsWrapper({ tr }: Props) {

  return (
    <div className='grid grid-cols-[20%_1fr_20%] h-full max-h-screen'>
      <GroupsList tr={tr} />
      <ChannelWrapper tr={tr} />
      <ChannelSidebar tr={tr} />
    </div>
  )
}

export default GroupsWrapper
