import { usePathname, useSearchParams } from 'next/navigation'
const RE_CHANNEL = /\/(channel|groups|saved-messages|direct)(?:\/|\?id=)([A-Z0-9]{26})/
const RE_SERVER = /\/server\/([A-Z0-9]{26})/
const RE_BOT_ID = /\/bot\/([A-Z0-9]{26})/

const RE_INVITE_EXACT = /^\/invite\/([\w\d]+)$/
const RE_MESSAGE_ID = /\/channel\/[A-Z0-9]{26}\/([A-Z0-9]{26})/
const RE_BOT_ID_EXACT = /^\/bot\/[A-Z0-9]{26}$/

const RE_SERVER_EXACT = /^\/server\/([A-Z0-9]{26})$/
const RE_CHANNEL_EXACT =
  /^(?:\/server\/[A-Z0-9]{26})?\/(channel|groups|saved-messages|direct)\/([A-Z0-9]{26})(?:\/[A-Z0-9]{26})?$/
const RE_MESSAGE_ID_EXACT = /^(?:\/server\/[A-Z0-9]{26})?\/channel\/[A-Z0-9]{26}\/([A-Z0-9]{26})$/

/**
 * Route parameters available globally
 */
type GlobalParams = {
  /**
   * Invite ID
   */
  inviteId?: string

  /**
   * Server ID
   */
  serverId?: string

  /**
   * Exact match for server?
   */
  exactServer: boolean

  /**
   * Channel ID
   */
  channelId?: string

  /**
   * Exact match for channel?
   */
  exactChannel: boolean

  /**
   * Message ID
   */
  messageId?: string

  /**
   * Exact match for message?
   */
  exactMessage: boolean

  /**
   * Bot ID
   */
  botId?: string

  /**
   * Exact match for bot?
   */
  exactBot: boolean
}

/**
 * Generate global params from path
 * @param pathname Path
 * @returns Params
 */
export function paramsFromPathname(pathname: string): GlobalParams {
  const params: GlobalParams = {
    exactServer: !!pathname.match(RE_SERVER_EXACT),
    exactChannel: !!pathname.match(RE_CHANNEL_EXACT),
    exactMessage: !!pathname.match(RE_MESSAGE_ID_EXACT),
    exactBot: !!pathname.match(RE_BOT_ID_EXACT),
  }

  // Check for invite ID
  const invite = pathname.match(RE_INVITE_EXACT)
  if (invite) {
    params.inviteId = invite[1]
  }

  // Check for server ID
  const server = pathname.match(RE_SERVER)
  if (server) {
    params.serverId = server[1]
  }

  // Check for channel ID
  const channel = pathname.match(RE_CHANNEL)
  if (channel) {
    params.channelId = channel[2]
  }

  // Check for message ID
  const message = pathname.match(RE_MESSAGE_ID)
  if (message) {
    params.messageId = message[1]
  }

  // Check for bot ID
  const bot = pathname.match(RE_BOT_ID)
  if (bot) {
    params.botId = bot[1]
  }

  return params
}

/**
 * Try to resolve route parameters regardless of the current position within component tree
 */
export function useSmartParams(): GlobalParams {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const fullPath = searchParams.toString() ? `${pathname}?${searchParams.toString()}` : pathname
  return paramsFromPathname(fullPath)
}
