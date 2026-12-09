'use client'

import { ObjString } from '@/types/shared'
import { GroupsList, GroupsSidebar, GroupsTopBar } from '@/components/groups'
import { ChannelWrapper } from '../common/channels'

type Props = {
  tr: ObjString
}

function GroupsWrapper({ tr }: Props) {
  return (
    <div className='grid grid-cols-[20%_1fr_20%] h-full max-h-screen'>
      <GroupsList tr={tr} />
      <div className='flex flex-col'>
        <GroupsTopBar tr={tr} />
        <ChannelWrapper tr={tr} />
      </div>
      <GroupsSidebar tr={tr} />
    </div>
  )
}

export default GroupsWrapper
