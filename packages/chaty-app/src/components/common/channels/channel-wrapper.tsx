import { ObjString } from '@/types/shared'
import { ChannelContainer, ChannelFetcher } from '.'

interface Props {
  tr: ObjString
}

export function ChannelWrapper({ tr }: Props) {

  return (
    <>
      <ChannelFetcher tryAgainMsg="Please try again" />
      <ChannelContainer tr={tr} />
    </>
  )
}
