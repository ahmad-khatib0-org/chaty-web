import { useEffect } from "react"

import { useAppStore } from "@/state"
import { ObjString } from "@/types/shared"

type Props = {
  tr: ObjString
}

export function TranslationsDispatcher({ tr }: Props) {
  const setTranslations = useAppStore((state) => state.setTranslations)

  useEffect(() => {
    setTranslations(tr)
  }, [setTranslations])

  return null
}

