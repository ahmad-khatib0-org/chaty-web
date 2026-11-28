import { ObjString } from '@/types/shared'
import { ChannelContainer, ChannelFetcher } from '.'

interface Props {
  tr: ObjString
}

export function ChannelWrapper({ tr }: Props) {

  return (
    <div className='min-w-0 flex-1 flex relative flex-col'>
      <ChannelFetcher tryAgainMsg="Please try again" />
      <ChannelContainer tr={tr} />
    </div>
  )
}
