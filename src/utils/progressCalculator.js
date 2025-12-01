export function calculateProgress(items) {
  if (items.length === 0) return 0;

  const completedCount = items.filter(
    (item) => item.status === 'completed'
  ).length;

  return (completedCount / items.length) * 100;
}
