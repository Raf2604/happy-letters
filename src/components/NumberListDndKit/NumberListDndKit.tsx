import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import clsx from 'clsx';
import { useCallback, useMemo, useState } from 'react';
import { SortableNumberItem } from './SortableNumberItem';
import styles from './NumberListDndKit.module.scss';

const DRAG_ACTIVATION_DISTANCE = 8;

type NumberListDndKitProps = {
  items: number[];
  selectedIndex: number | null;
  disabled: boolean;
  onSelect: (index: number) => void;
  onReorder: (from: number, to: number) => void;
};

export function NumberListDndKit(props: NumberListDndKitProps) {
  const { items, selectedIndex, disabled, onSelect, onReorder } = props;
  const [activeId, setActiveId] = useState<string | null>(null);

  const sortableIds = useMemo(
    () => items.map((value) => value.toString()),
    [items],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: DRAG_ACTIVATION_DISTANCE },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragStart = useCallback(
    (event: { active: { id: string | number } }) => {
      setActiveId(String(event.active.id));
    },
    [],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveId(null);
      const { active, over } = event;
      if (!over || active.id === over.id) return;

      const from = items.findIndex((value) => value.toString() === String(active.id));
      const to = items.findIndex((value) => value.toString() === String(over.id));
      if (from === -1 || to === -1) return;
      onReorder(from, to);
    },
    [items, onReorder],
  );

  const handleDragCancel = useCallback(() => {
    setActiveId(null);
  }, []);

  const handleItemClick = useCallback(
    (index: number) => {
      onSelect(index);
    },
    [onSelect],
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <SortableContext
        items={sortableIds}
        strategy={verticalListSortingStrategy}
        disabled={disabled}
      >
        <div
          className={clsx(styles.list, activeId !== null && styles.listDragging)}
        >
          {items.map((value, index) => (
            <SortableNumberItem
              key={value}
              id={value.toString()}
              value={value}
              index={index}
              selected={selectedIndex === index}
              disabled={disabled}
              onClick={handleItemClick}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
