import { forwardRef, useEffect, useState, useImperativeHandle } from "react"
import { Code } from "@connectrpc/connect"
import { Button, Loader } from "@mantine/core"
import { isValid } from "ulid"

import { Channel } from "chaty-client/models"

import { grpcClient, handleGrpcErr, useSmartParams } from "@/lib/client"
import { useClient } from "@/context/client"
import { useAppStore, useChannelsStore } from "@/state"

type Props = {
  /** a please retry message */
  tryAgainMsg: string
}

export type ChannelFetcherHandle = {
  triggerFetchChannel: (chanId: string) => void
  getChannel: () => Channel | null
}

export const ChannelFetcher = forwardRef<ChannelFetcherHandle, Props>(
  ({ tryAgainMsg }, ref) => {
    const [loading, setLoading] = useState(false)
    const [err, setErr] = useState("")
    const [errStatus, setErrStatus] = useState<number>()
    const { setCurrentChannel, currentChannel } = useChannelsStore((state) => state)

    const params = useSmartParams()
    const info = useAppStore((state) => state.clientInfo)
    const client = useClient()

    const fetchChannel = async (id: string) => {
      if (loading || !id || !isValid(id)) return
      setLoading(true)
      setErr("")

      try {
        const { response } = await grpcClient().channelsGet({ id })
        if (response.case === "error") {
          setErr(response.value.message)
          setErrStatus(response.value.statusCode)
        } else if (response.case === "data") {
          const channel = client.channels.getOrCreate(response.value.id, response.value)
          // `getOrCreate` returns an existing instance without applying a fresh
          // payload when the channel is already known (e.g. pre-populated from a
          // channel list or real-time update). Sync the fetched data onto the
          // underlying object so `channel.group`/`channel.name` are populated
          // immediately instead of only after an unrelated store update forces a
          // re-render.
          client.channels.updateUnderlyingObject(response.value.id, response.value as never)
          setCurrentChannel(channel)
        }
      } catch (err) {
        setErr(handleGrpcErr(err, info.languageSymbol))
        setErrStatus(Code.Internal)
      }
      setLoading(false)
    }

    // Expose the methods to the parent
    useImperativeHandle(ref, () => ({
      triggerFetchChannel: async (id: string) => await fetchChannel(id),
      getChannel: () => currentChannel,
    }))

    useEffect(() => {
      fetchChannel(params.channelId ?? '')
    }, [params.channelId])

    if (!params.channelId || !isValid(params.channelId)) return null

    if (loading) return <Loader size={400} />

    if (err) {
      const shouldRetry = errStatus === Code.Internal || errStatus === Code.Unavailable || errStatus === Code.ResourceExhausted

      return (
        <div className="flex flex-col">
          <p className="text-red-700">{err}</p>
          {shouldRetry && (
            <Button variant="outline" className="bg-red-600" onClick={() => fetchChannel(params.channelId ?? '')}>
              {tryAgainMsg}
            </Button>
          )}
        </div>
      )
    }

    return null
  }
)

ChannelFetcher.displayName = "ChannelFetcher"
