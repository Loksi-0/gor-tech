export const scaleColor = (
  value: number,
  { min, max }: { min: number; max: number }
) => {
  const top = max - min
  const formattedValue = value - min

  const persentage = top ? formattedValue / top : 0

  const hue = (1 - persentage) * 120

  return `hsl(${String(hue)}, 100%, 35%)`
}
