import { throttle } from '@bassist/utils'
import React from 'react'

export type UseKeywordEvent =
  | React.FormEvent<HTMLInputElement>
  | React.ChangeEvent<HTMLInputElement>
  | React.KeyboardEvent<HTMLInputElement>

export interface UseKeywordOptions {
  defaultValue?: string

  /**
   * The number of milliseconds to throttle
   *
   * @default 10
   */
  throttleWait?: number
}

/** Throttles onKeywordUpdate (default 10 ms). setKeyword updates directly; the caller runs the search. */
export const useKeyword = ({
  defaultValue = '',
  throttleWait = 10,
}: UseKeywordOptions = {}) => {
  const [keyword, setKeyword] = React.useState(defaultValue)

  const throttledUpdate = React.useMemo(() => {
    return throttle((value: string) => {
      setKeyword(value)
    }, throttleWait)
  }, [throttleWait])

  const onKeywordUpdate = React.useCallback(
    (e: UseKeywordEvent) => {
      const { value } = e.target as HTMLInputElement
      throttledUpdate(value)
    },
    [throttledUpdate],
  )

  return {
    keyword,
    setKeyword,
    onKeywordUpdate,
  }
}
