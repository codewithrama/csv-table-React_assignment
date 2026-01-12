export function getHeatmapColor(
  value: number,
  min: number,
  max: number
): string {
  if (max === min) {
    return "rgb(200, 255, 200)"; // all same → light green
  }

  const ratio = (value - min) / (max - min);

  const red = Math.round(255 * ratio);
  const green = Math.round(255 * (1 - ratio));

  return `rgb(${red}, ${green}, 0)`;
}
