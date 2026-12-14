import { useState } from 'react'

interface Entry<T> {
  value: T
  action: string
  gesture?: symbol
}

export function useEditHistory<T>(initial: T) {
  const [history, setHistory] = useState({
    entries: [{ value: initial, action: '' }] as Entry<T>[],
    index: 0,
    message: '',
  })
  const { entries, index, message } = history
  function commit(value: T, action: string, gesture?: symbol) {
    setHistory((previous) => {
      const { entries, index } = previous
      const merge = gesture && entries[index].gesture === gesture
      const past = entries.slice(0, merge ? index : index + 1).slice(-40)
      return { entries: [...past, { value, action, gesture }], index: past.length, message: action }
    })
  }
  function move(direction: -1 | 1) {
    setHistory((previous) => {
      const { entries, index } = previous
      const next = index + direction
      if (!entries[next]) return previous
      const message =
        (direction < 0 ? '已撤销 · ' : '已重做 · ') + entries[Math.max(index, next)].action
      return { entries, index: next, message }
    })
  }
  return {
    value: entries[index].value,
    commit,
    message,
    undo: () => move(-1),
    redo: () => move(1),
    canUndo: index > 0,
    canRedo: index < entries.length - 1,
  }
}
