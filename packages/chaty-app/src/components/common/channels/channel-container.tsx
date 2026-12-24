import { Channel, ChannelAgeRestricted } from "."
import { ObjString } from "@/types/shared"
import { useChannelsStore } from "@/state"

type Props = {
  tr: ObjString
}

export function ChannelContainer({ tr }: Props) {
  const channel = useChannelsStore((state) => state.currentChannel)

  if (!channel) return <div className="h-12 bg-(--primary-color)" />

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
      <Channel tr={tr} />
    </ChannelAgeRestricted>
  )
}
