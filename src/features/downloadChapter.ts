export function downloadChapter() {
  const content = document.querySelector<HTMLElement>(
    '.reading-content.secured-content',
  )
  const text = content?.innerText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n')

  if (!text) return

  const link = document.createElement('a')
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  link.href = URL.createObjectURL(blob)
  link.download = `${document.title.replace(/[\\/:*?"<>|]/g, '').slice(0, 120) || 'aileen-chapter'}.txt`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(link.href)
}
