export const refreshIFrame = (id: string) => {
  const iframe = document.querySelector<HTMLIFrameElement>(`[id=${id}]`)

  if (!iframe) {
    return
  }

  // eslint-disable-next-line no-self-assign
  iframe.src = iframe.src
}
