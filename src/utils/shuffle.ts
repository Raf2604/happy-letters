export function shuffle(array: number[]): number[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function arraysEqual(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

export function reorder(list: number[], from: number, to: number): number[] {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function swapItems(list: number[], i: number, j: number): number[] {
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export function createGame(count: number): { target: number[]; user: number[] } {
  const numbers = Array.from({ length: count }, (_, i) => i + 1);
  const target = shuffle(numbers);
  let user = shuffle(numbers);

  return { target, user };
}
