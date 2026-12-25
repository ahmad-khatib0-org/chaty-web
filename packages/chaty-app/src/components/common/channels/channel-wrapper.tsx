import { ChannelContainer, ChannelFetcher } from '.'

export function ChannelWrapper() {
  return (
    <>
      <ChannelFetcher tryAgainMsg='Please try again' />
      <ChannelContainer />
    </>
  )
}
