import { useMemo } from "react"

import { Channel, ChannelAgeRestricted } from "."
import { ObjString } from "@/types/shared"
import { useClient } from "@/context/client"
import { useObservable, useSmartParams } from "@/lib/client"

type Props = {
  tr: ObjString
}

export function ChannelContainer({ tr }: Props) {
  const client = useClient()
  const params = useSmartParams()
  const channelsSize = useObservable(client.channels.getSize$(), 0)

  const channel = useMemo(() => {
    return client.channels.get(params.channelId ?? '')
  }, [channelsSize])

  if (!channel) return null

  return (
    <ChannelAgeRestricted
      enabled={channel.mature}
      contentId={channel.id}
      contentName={'#' + channel.id}
      tr={{
        confirmAge: tr.confirmAge,
        enterChannel: tr.enterChannel,
        back: tr.back,
        matureChannel: tr.chanMarkedMature,
        chanNotAvailable: tr.chanNotAvailable,
        chanNotAvailableRegion: tr.chanNotAvailableRegion,
      }}>
      <Channel tr={tr} channel={channel} />
    </ChannelAgeRestricted>
  )
}
