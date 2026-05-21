import { useCallback, useState } from 'react';
import styles from './App.module.scss';
import { Controls } from './components/Controls/Controls';
import { NumberList } from './components/NumberList/NumberList';
import { NumberListDndKit } from './components/NumberListDndKit/NumberListDndKit';
import { SolutionSwitcher } from './components/SolutionSwitcher/SolutionSwitcher';
import { TargetOrder } from './components/TargetOrder/TargetOrder';
import type { CheckResult } from './types';
import {
  arraysEqual,
  createGame,
  reorder,
  swapItems,
} from './utils/shuffle';

const BLOCK_COUNT = 6;

function App() {
  const [game, setGame] = useState(() => createGame(BLOCK_COUNT));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [checkResult, setCheckResult] = useState<CheckResult>('idle');
  const [won, setWon] = useState(false);
  const [useLibrarySolution, setUseLibrarySolution] = useState(false);

  const startNewGame = useCallback(() => {
    setGame(createGame(BLOCK_COUNT));
    setSelectedIndex(null);
    setCheckResult('idle');
    setWon(false);
  }, []);

  const handleSolutionChange = useCallback((useLibrary: boolean) => {
    setUseLibrarySolution(useLibrary);
    setSelectedIndex(null);
  }, []);

  const handleSelect = (index: number) => {
    if (won) return;

    if (selectedIndex === null) {
      setSelectedIndex(index);
      return;
    }

    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    setGame((prev) => ({
      ...prev,
      user: swapItems(prev.user, selectedIndex, index),
    }));
    setSelectedIndex(null);
  };

  const handleReorder = (from: number, to: number) => {
    if (won) return;
    setGame((prev) => ({
      ...prev,
      user: reorder(prev.user, from, to),
    }));
    setSelectedIndex(null);
  };

  const handleCheck = useCallback(() => {
    setGame((game) => {
      setWon((won) => {
        if (won) return won;

        if (arraysEqual(game.user, game.target)) {
          setCheckResult('win');
          setSelectedIndex(null);
          return true;
        }

        setCheckResult('wrong');
        return won;
      });

      return game;
    });
  }, []);

  return (
    <main className={styles.app}>
      <h1 className={styles.title}>Игра: упорядочивание чисел</h1>
      <TargetOrder items={game.target} />
      <SolutionSwitcher
        useLibrary={useLibrarySolution}
        disabled={won}
        onChange={handleSolutionChange}
      />
      <section className={styles.playArea}>
        <h2 className={styles.playAreaTitle}>Ваш порядок</h2>
        {useLibrarySolution ? (
          <NumberListDndKit
            items={game.user}
            selectedIndex={selectedIndex}
            disabled={won}
            onSelect={handleSelect}
            onReorder={handleReorder}
          />
        ) : (
          <NumberList
            items={game.user}
            selectedIndex={selectedIndex}
            disabled={won}
            onSelect={handleSelect}
            onReorder={handleReorder}
          />
        )}
      </section>
      <Controls
        checkResult={checkResult}
        disabled={won}
        onCheck={handleCheck}
        onNewGame={startNewGame}
      />
    </main>
  );
}

export default App;
