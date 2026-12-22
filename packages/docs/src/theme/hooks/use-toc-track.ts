import { useEffect, useRef, useState } from 'react'
import {
  buildTocTrackGeometry,
  type DocsTocTrackGeometry,
  type DocsTocTrackPosition,
} from '../utils/docs-toc-geometry'
import type { DocsTocHeading } from './use-docs-toc-state'

export interface TrackMeasurement extends DocsTocTrackGeometry {
  itemLineLengths: Array<[number, number]>
}

interface TrackRangeState {
  endIdx: number
  isUp: boolean
  startIdx: number
}

export interface TrackState {
  bottom: number
  offsetDistance: number
  top: number
}

const getNumberStyleValue = (value: string) => {
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const measureTrackMetrics = (
  list: HTMLOListElement,
  headings: DocsTocHeading[],
) => {
  const items = new Map(
    Array.from(
      list.querySelectorAll<HTMLAnchorElement>('a[data-heading-id]'),
    ).map((link) => [link.dataset.headingId ?? '', link]),
  )

  return headings.flatMap((heading) => {
    const link = items.get(heading.id)
    if (!link) return []

    const styles = getComputedStyle(link)
    return [
      {
        bottom:
          link.offsetTop +
          link.clientHeight -
          getNumberStyleValue(styles.paddingBottom),
        depth: heading.depth,
        id: heading.id,
        top: link.offsetTop + getNumberStyleValue(styles.paddingTop),
      },
    ]
  })
}

const measureItemLineLengths = (
  positions: DocsTocTrackPosition[],
  path: string,
) => {
  if (path.length === 0 || positions.length === 0) {
    return []
  }

  try {
    const pathElement = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'path',
    )
    pathElement.setAttribute('d', path)

    const itemLineLengths: Array<[number, number]> = []
    const totalLength = pathElement.getTotalLength()

    positions.forEach((position, index) => {
      let length =
        index > 0
          ? itemLineLengths[index - 1][1] +
            (position.top - positions[index - 1].bottom)
          : position.top

      while (
        length < totalLength &&
        pathElement.getPointAtLength(length).y < position.top
      ) {
        length += 1
      }

      itemLineLengths.push([length, length + (position.bottom - position.top)])
    })

    return itemLineLengths
  } catch {
    return positions.map(
      (position) => [position.top, position.bottom] as [number, number],
    )
  }
}

const sameTrackMeasurement = (
  left: TrackMeasurement | null,
  right: TrackMeasurement | null,
) => {
  if (!left || !right) {
    return left === right
  }

  if (
    left.height !== right.height ||
    left.path !== right.path ||
    left.width !== right.width ||
    left.positions.length !== right.positions.length ||
    left.itemLineLengths.length !== right.itemLineLengths.length
  ) {
    return false
  }

  for (let index = 0; index < left.positions.length; index += 1) {
    const leftPosition = left.positions[index]
    const rightPosition = right.positions[index]

    if (
      leftPosition.bottom !== rightPosition.bottom ||
      leftPosition.depth !== rightPosition.depth ||
      leftPosition.id !== rightPosition.id ||
      leftPosition.top !== rightPosition.top ||
      leftPosition.x !== rightPosition.x
    ) {
      return false
    }
  }

  for (let index = 0; index < left.itemLineLengths.length; index += 1) {
    const leftLine = left.itemLineLengths[index]
    const rightLine = right.itemLineLengths[index]

    if (leftLine[0] !== rightLine[0] || leftLine[1] !== rightLine[1]) {
      return false
    }
  }

  return true
}

const sameTrackState = (left: TrackState | null, right: TrackState | null) => {
  if (!left || !right) {
    return left === right
  }

  return (
    left.bottom === right.bottom &&
    left.offsetDistance === right.offsetDistance &&
    left.top === right.top
  )
}

const getTrackState = (
  activeIds: string[],
  measurement: TrackMeasurement,
  previous: TrackRangeState | null,
): [TrackState | null, TrackRangeState | null] => {
  const activeSet = new Set(activeIds)
  const startIdx = measurement.positions.findIndex((position) =>
    activeSet.has(position.id),
  )

  if (startIdx === -1) {
    return [null, null]
  }

  let endIdx = startIdx
  measurement.positions.forEach((position, index) => {
    if (activeSet.has(position.id)) {
      endIdx = index
    }
  })

  const isUp = previous
    ? previous.startIdx > startIdx ||
      previous.endIdx > endIdx ||
      (previous.startIdx === startIdx &&
        previous.endIdx === endIdx &&
        previous.isUp)
    : false

  const startLength =
    measurement.itemLineLengths[startIdx]?.[0] ??
    measurement.positions[startIdx].top
  const endLength =
    measurement.itemLineLengths[endIdx]?.[1] ??
    measurement.positions[endIdx].bottom

  return [
    {
      bottom: measurement.positions[endIdx].bottom,
      offsetDistance: isUp ? startLength : endLength,
      top: measurement.positions[startIdx].top,
    },
    {
      endIdx,
      isUp,
      startIdx,
    },
  ]
}

export const useTocTrack = (
  activeIds: string[],
  headings: DocsTocHeading[],
) => {
  const listRef = useRef<HTMLOListElement>(null)
  const [measurement, setMeasurement] = useState<TrackMeasurement | null>(null)
  const [track, setTrack] = useState<TrackState | null>(null)
  const previousRangeRef = useRef<TrackRangeState | null>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    let frame = 0

    const update = () => {
      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(() => {
        const metrics = measureTrackMetrics(list, headings)
        const geometry = buildTocTrackGeometry(metrics)
        const nextMeasurement = {
          ...geometry,
          itemLineLengths: measureItemLineLengths(
            geometry.positions,
            geometry.path,
          ),
        }

        setMeasurement((current) =>
          sameTrackMeasurement(current, nextMeasurement)
            ? current
            : nextMeasurement,
        )
      })
    }

    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update)
    observer?.observe(list)
    window.addEventListener('resize', update)
    update()

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [headings])

  useEffect(() => {
    let frame = 0

    frame = requestAnimationFrame(() => {
      if (!measurement || activeIds.length === 0) {
        previousRangeRef.current = null
        setTrack((current) => (current === null ? current : null))
        return
      }

      const [nextTrack, nextRange] = getTrackState(
        activeIds,
        measurement,
        previousRangeRef.current,
      )

      previousRangeRef.current = nextRange
      setTrack((current) =>
        sameTrackState(current, nextTrack) ? current : nextTrack,
      )
    })

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [activeIds, measurement])

  return [listRef, measurement, track] as const
}
