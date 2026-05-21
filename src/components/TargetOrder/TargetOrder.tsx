import { memo } from 'react';
import styles from './TargetOrder.module.scss';

type TargetOrderProps = {
  items: number[];
};

export const TargetOrder = memo(function TargetOrder({ items }: TargetOrderProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Целевой порядок</h2>
      <div className={styles.row}>
        {items.map((value) => (
          <div key={value} className={styles.item}>
            {value}
          </div>
        ))}
      </div>
    </section>
  );
});
