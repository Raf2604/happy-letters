import clsx from 'clsx';
import { memo } from 'react';
import type { CheckResult } from '../../types';
import styles from './Controls.module.scss';

type ControlsProps = {
  checkResult: CheckResult;
  disabled: boolean;
  onCheck: () => void;
  onNewGame: () => void;
};

export const Controls = memo(function Controls({
  checkResult,
  disabled,
  onCheck,
  onNewGame,
}: ControlsProps) {

  return (
    <section className={styles.section}>
      <div className={styles.buttons}>
        <button type="button" onClick={onCheck} disabled={disabled}>
          Проверить
        </button>
        <button type="button" onClick={onNewGame}>
          Новая игра
        </button>
      </div>
      {checkResult === 'win' && (
        <p className={clsx(styles.message, styles.win)}>Победа!</p>
      )}
      {checkResult === 'wrong' && (
        <p className={clsx(styles.message, styles.wrong)}>
          Порядок не соответствует заданному, попробуй еще раз!
        </p>
      )}
    </section>
  );
});
