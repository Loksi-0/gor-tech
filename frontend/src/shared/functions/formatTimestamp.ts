export const formatTimestamp = (ms: number) => {
  const date = new Date(ms)
  const formattedDate = date
    .toLocaleString('ru-RU')
    .replace(',', '')
    .slice(0, -3)

  return formattedDate
}
