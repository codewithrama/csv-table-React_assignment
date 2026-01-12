export function getPercentageDifference(
  estimated: number,
  actual: number
): string {
  if (estimated === 0) return "N/A";

  const diff = ((actual - estimated) / estimated) * 100;
  const rounded = diff.toFixed(1);

  return `${diff > 0 ? "+" : ""}${rounded}%`;
}
