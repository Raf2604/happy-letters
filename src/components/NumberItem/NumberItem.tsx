import clsx from 'clsx';
import { memo, useCallback } from 'react';
import type { DragVisualState } from '../../types';
import styles from './NumberItem.module.scss';

type NumberItemProps = {
  value: number;
  index: number;
  selected: boolean;
  disabled: boolean;
  dragVisual: DragVisualState | null;
  onPointerDown: (index: number, clientY: number) => void;
  onClick: (index: number) => void;
};

export const NumberItem = memo(function NumberItem({
  value,
  index,
  selected,
  disabled,
  dragVisual,
  onPointerDown,
  onClick,
}: NumberItemProps) {
  const isDragging = dragVisual?.from === index;
  const isDragOver =
    dragVisual !== null &&
    dragVisual.over === index &&
    dragVisual.from !== index;

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (disabled || !e.isPrimary) return;
      onPointerDown(index, e.clientY);
    },
    [disabled, index, onPointerDown],
  );

  const handleClick = useCallback(() => {
    onClick(index);
  }, [index, onClick]);

  const style =
    isDragging && dragVisual
      ? { transform: `translateY(${dragVisual.offsetY}px)` }
      : undefined;

  return (
    <button
      type="button"
      className={clsx(
        styles.item,
        selected && styles.selected,
        disabled && styles.disabled,
        isDragging && styles.dragging,
        isDragOver && styles.dragOver,
      )}
      style={style}
      data-index={index}
      disabled={disabled}
      aria-pressed={selected}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    >
      {value}
    </button>
  );
});
