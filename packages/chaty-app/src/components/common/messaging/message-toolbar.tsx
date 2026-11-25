import { Message } from 'chaty-client/models'

import { useUser } from '@/context/client'

interface Props {
  message?: Message
}

export function MessageToolbar({ message }: Props) {
  const user = useUser()

  return <></>
}
