import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import clsx from 'clsx';
import { memo, useCallback } from 'react';
import itemStyles from '../NumberItem/NumberItem.module.scss';

type SortableNumberItemProps = {
  id: string;
  value: number;
  index: number;
  selected: boolean;
  disabled: boolean;
  onClick: (index: number) => void;
};

export const SortableNumberItem = memo(function SortableNumberItem({
  id,
  value,
  index,
  selected,
  disabled,
  onClick,
}: SortableNumberItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled });

  const handleClick = useCallback(() => {
    onClick(index);
  }, [index, onClick]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={clsx(
        itemStyles.item,
        selected && itemStyles.selected,
        disabled && itemStyles.disabled,
        isDragging && itemStyles.dragging,
      )}
      style={style}
      data-index={index}
      disabled={disabled}
      aria-label={`Число ${value}`}
      {...attributes}
      {...listeners}
      aria-pressed={selected}
      onClick={handleClick}
    >
      {value}
    </button>
  );
});
