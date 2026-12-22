import { useEffect, useId, useMemo, useState } from 'react'
import { useTocTrack } from './use-toc-track'

export interface DocsTocHeading {
  depth: number
  id: string
  title: string
}

interface HeadingState {
  active: boolean
  fallback: boolean
  id: string
  t: number
}

const getActiveIds = (items: HeadingState[]) =>
  items
    .filter((item) => item.active)
    .sort((left, right) => left.t - right.t)
    .map((item) => item.id)

const getNearestHeadingId = (items: HeadingState[], viewTop: number) => {
  let closestId: string | null = null
  let closestDistance = Number.POSITIVE_INFINITY

  for (const item of items) {
    const element = document.getElementById(item.id)
    if (!element) continue

    const distance = Math.abs(element.getBoundingClientRect().top - viewTop)
    if (distance < closestDistance) {
      closestDistance = distance
      closestId = item.id
    }
  }

  return closestId
}

const useActiveHeadingIds = (headings: DocsTocHeading[]) => {
  const [activeIds, setActiveIds] = useState<string[]>([])

  useEffect(() => {
    if (
      headings.length === 0 ||
      typeof document === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return
    }

    const states = new Map<string, HeadingState>(
      headings.map((heading) => [
        heading.id,
        {
          active: false,
          fallback: false,
          id: heading.id,
          t: 0,
        },
      ]),
    )

    const emit = (viewTop = 0) => {
      for (const item of states.values()) {
        if (item.fallback) {
          item.active = false
          item.fallback = false
        }
      }

      let active = getActiveIds([...states.values()])

      if (active.length === 0) {
        const nearestId = getNearestHeadingId([...states.values()], viewTop)
        const nearest = nearestId ? states.get(nearestId) : undefined

        if (nearest) {
          nearest.active = true
          nearest.fallback = true
          nearest.t = Date.now()
          active = [nearest.id]
        }
      }

      setActiveIds(active)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const now = Date.now()

        for (const entry of entries) {
          const item = states.get(entry.target.id)
          if (!item) continue

          if (item.active !== entry.isIntersecting || item.fallback) {
            item.active = entry.isIntersecting
            item.fallback = false
            item.t = now
          }
        }

        emit(entries[0]?.rootBounds?.top ?? 0)
      },
      {
        threshold: 0.9,
      },
    )

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id)
      if (element) {
        observer.observe(element)
      }
    })

    emit()

    return () => {
      observer.disconnect()
    }
  }, [headings])

  return activeIds
}

export const useDocsTocState = (headings: DocsTocHeading[]) => {
  const activeIds = useActiveHeadingIds(headings)
  const [listRef, measurement, track] = useTocTrack(activeIds, headings)
  const activeIdSet = useMemo(() => new Set(activeIds), [activeIds])
  const listId = useId()
  const [scrollTop, setScrollTop] = useState(0)

  return {
    activeIds,
    activeIdSet,
    listId,
    listRef,
    measurement,
    scrollTop,
    setScrollTop,
    track,
  }
}

export type DocsTocState = ReturnType<typeof useDocsTocState>
