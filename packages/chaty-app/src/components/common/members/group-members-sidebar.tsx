import { useEffect, useMemo, useRef, useState } from 'react'
import { CellComponentProps, Grid } from 'react-window'

import { Channel, User } from 'chaty-client/models'
import { Member } from './member'

interface Props {
  channel: Channel
  scrollTargetElement: HTMLDivElement
  tr: {
    membersOnline: string
    members: string
    online: string
    busy: string
    focus: string
    idle: string
    offline: string
  }
}

export function GroupMembersSidebar({ channel, tr, scrollTargetElement }: Props) {
  const containerRef = useRef<HTMLDivElement>(scrollTargetElement)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    if (!containerRef.current) return
    const resizeObserver = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      setDimensions({ width, height })
    })
    resizeObserver.observe(containerRef.current)
    return () => resizeObserver.disconnect()
  }, [])

  const recipients = useMemo(() => {
    return channel.recipients.toSorted((a, b) => a.displayName.localeCompare(b.displayName))
  }, [channel.recipients])

  const CellComponent = ({ columnIndex, rowIndex, style, data }: CellComponentProps<{ data: User[] }>) => {
    const index = rowIndex * 1 + columnIndex
    if (index >= data.length) return null
    return (
      <div style={{ ...style, width: '100%' }}>
        <Member user={data[index]} tr={tr} />
      </div>
    )
  }

  return (
    <div ref={containerRef} className='pr-4 w-(--layout-width-channel-sidebar) min-h-full h-full overflow-y-scroll bg-(--primary-color)'>
      <div className='mt-3 ml-3.5 text-(--md-sys-color-on-surface) text-white text-xs font-medium'>
        {channel.recipientIds.size} {tr.members}
      </div>

      {dimensions.width > 0 && (
        <Grid
          columnCount={1}
          columnWidth={dimensions.width}
          rowCount={recipients.length}
          rowHeight={42}
          cellComponent={CellComponent}
          cellProps={{ data: recipients }}
        />
      )}
    </div>
  )
}
