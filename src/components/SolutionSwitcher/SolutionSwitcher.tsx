import { memo } from 'react';
import styles from './SolutionSwitcher.module.scss';

type SolutionSwitcherProps = {
  useLibrary: boolean;
  onChange: (useLibrary: boolean) => void;
  disabled?: boolean;
};

export const SolutionSwitcher = memo(function SolutionSwitcher({
  useLibrary,
  onChange,
  disabled,
}: SolutionSwitcherProps) {

  return (
    <label className={styles.switcher}>
      <input
        type="checkbox"
        className={styles.input}
        checked={useLibrary}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className={styles.label}>
        Решение с использованием библиотеки
        <span className={styles.hint}> (dnd-kit)</span>
      </span>
    </label>
  );
});
