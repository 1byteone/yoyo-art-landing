import { Undo2, Redo2, RotateCcw } from 'lucide-react'

interface Props {
  history: { canUndo: boolean; canRedo: boolean; undo: () => void; redo: () => void }
  onReset: () => void
  atDefault: boolean
}

export function EditControls({ history, onReset, atDefault }: Props) {
  return (
    <div className="edit-controls" role="group" aria-label="编辑历史">
      <button type="button" disabled={!history.canUndo} onClick={history.undo}>
        <Undo2 aria-hidden="true" />
        撤销
      </button>
      <button type="button" disabled={!history.canRedo} onClick={history.redo}>
        <Redo2 aria-hidden="true" />
        重做
      </button>
      <button type="button" disabled={atDefault} onClick={onReset}>
        <RotateCcw aria-hidden="true" />
        重置构图
      </button>
    </div>
  )
}
