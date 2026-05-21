export type CheckResult = 'idle' | 'win' | 'wrong';

export type DragVisualState = {
  from: number;
  over: number | null;
  offsetY: number;
};
