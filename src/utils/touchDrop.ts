export function getDropIndex(
  clientX: number,
  clientY: number,
  ignoreIndex: number | null,
): number | null {
  const elements = document.elementsFromPoint(clientX, clientY);

  for (const el of elements) {
    const item = el.closest('[data-index]');
    if (!item) continue;

    const dropIndex = Number(item.getAttribute('data-index'));
    if (Number.isNaN(dropIndex)) continue;
    if (ignoreIndex !== null && dropIndex === ignoreIndex) continue;

    return dropIndex;
  }

  return null;
}
