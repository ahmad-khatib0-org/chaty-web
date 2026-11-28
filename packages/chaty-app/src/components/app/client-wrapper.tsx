'use client'
import { useEffect, useState } from 'react'
import { Loader } from '@mantine/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { StateProvider, useAppStore } from '@/state'
import { trackClient } from '@/lib/client'
import { useClient } from '@/context/client'

type Props = {
  children: React.ReactNode
  clientInfo: {
    languageSymbol: string
    languageName: string
    country: string
    currency: string
  }
}

function ClientWrapper({ clientInfo, children }: Props) {
  // Ensure the QueryClient is only created once per app
  const [queryClient] = useState(() => new QueryClient())

  const { setClientEssentialInfo, setClientInfo, setClientConnState } = useAppStore()
  const [loading, setLoading] = useState(false)
  const client = useClient()

  // TODO: add it again when you setup the ws on the backend
  const initConnectionStateObservable = () => {
    // client.events.on.state.subscribe((state) => setClientConnState(state))
  }

  const initInfo = async () => {
    setClientEssentialInfo(clientInfo)
    try {
      const enhancedClientInfo = await trackClient({}, { enableFingerprinting: true })
      setClientInfo({ ...enhancedClientInfo })
    } catch (err) {
      console.error(err)
    }
  }

  const init = async () => {
    if (loading) return
    setLoading(true)

    await initInfo()
    initConnectionStateObservable()
    setLoading(false)
  }

  useEffect(() => {
    init()
  }, [])

  if (loading) return <Loader />

  return <StateProvider><QueryClientProvider client={queryClient}>{children}</QueryClientProvider></StateProvider>
}

export default ClientWrapper
