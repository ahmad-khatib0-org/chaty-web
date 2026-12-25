import { Channel, ChannelAgeRestricted } from "."
import { useChannelsStore } from "@/state"

export function ChannelContainer() {
  const channel = useChannelsStore((state) => state.currentChannel)

  if (!channel) return <div className="h-12 bg-(--primary-color)" />

  return (
    <ChannelAgeRestricted
      enabled={channel.mature}
      contentId={channel.id}
      contentName={'#' + channel.id}         >
      <Channel />
    </ChannelAgeRestricted>
  )
}
