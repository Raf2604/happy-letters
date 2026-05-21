import clsx from 'clsx';
import { useCallback, useEffect, useRef, useState } from 'react';
import { NumberItem } from '../NumberItem/NumberItem';
import type { DragVisualState } from '../../types';
import { getDropIndex } from '../../utils/touchDrop';
import styles from './NumberList.module.scss';

const DRAG_MOVE_THRESHOLD = 8;

type NumberListProps = {
  items: number[];
  selectedIndex: number | null;
  disabled: boolean;
  onSelect: (index: number) => void;
  onReorder: (from: number, to: number) => void;
};

export function NumberList(props: NumberListProps) {
  const { items, selectedIndex, disabled, onSelect, onReorder } = props;

  const [dragVisual, setDragVisual] = useState<DragVisualState | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const dragVisualRef = useRef<DragVisualState | null>(null);
  const dragFrom = useRef<number | null>(null);
  const dragStartY = useRef(0);
  const dragMoved = useRef(false);

  useEffect(() => {
    dragVisualRef.current = dragVisual;
  }, [dragVisual]);

  const handleItemPointerDown = useCallback(
    (index: number, clientY: number) => {
      if (disabled) return;
      dragFrom.current = index;
      dragStartY.current = clientY;
      dragMoved.current = false;
      setDragActive(true);
    },
    [disabled],
  );

  useEffect(() => {
    if (!dragActive || disabled) return;

    const onPointerMove = (e: PointerEvent) => {
      const from = dragFrom.current;
      if (from === null) return;

      const offsetY = e.clientY - dragStartY.current;

      if (!dragMoved.current && Math.abs(offsetY) <= DRAG_MOVE_THRESHOLD) {
        return;
      }

      dragMoved.current = true;

      setDragVisual({
        from,
        over: getDropIndex(e.clientX, e.clientY, from),
        offsetY,
      });
    };

    const onPointerUp = (e: PointerEvent) => {
      const from = dragFrom.current;
      if (from === null) return;

      if (dragMoved.current) {
        let dropIndex =
          dragVisualRef.current?.from === from ? dragVisualRef.current.over : null;

        if (dropIndex === null || dropIndex === from) {
          dropIndex = getDropIndex(e.clientX, e.clientY, from);
        }

        if (dropIndex !== null && dropIndex !== from) {
          onReorder(from, dropIndex);
        }

      }

      dragFrom.current = null;
      dragMoved.current = false;
      setDragActive(false);
      setDragVisual(null);
    };

    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', onPointerUp);

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointercancel', onPointerUp);
    };
  }, [dragActive, disabled, onReorder]);

  const handleItemClick = useCallback(
    (index: number) => {
      onSelect(index);
    },
    [onSelect],
  );

  return (
    <div className={clsx(styles.list, dragVisual && styles.listDragging)}>
      {items.map((value, index) => (
        <NumberItem
          key={`${value}-${index}`}
          value={value}
          index={index}
          selected={selectedIndex === index}
          disabled={disabled}
          dragVisual={dragVisual}
          onPointerDown={handleItemPointerDown}
          onClick={handleItemClick}
        />
      ))}
    </div>
  );
}
