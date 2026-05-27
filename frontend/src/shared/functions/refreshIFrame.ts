export const refreshIFrame = (id: string) => {
  const iframe = document.getElementById(id)

  if (!iframe) {
    return
  }

  iframe.src = iframe.src
}
