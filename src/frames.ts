import { asset } from './data'

/** Pre-rendered animation: scrolling only copies one ready image onto the canvas. */
export function createFrames(name: string, count: number) {
  let canvas: HTMLCanvasElement | null = null
  let wanted = 0
  let shown = ''
  let images: HTMLImageElement[] = []
  const paint = () => {
    const img = images[wanted]
    if (!canvas || !img?.complete || !img.naturalWidth) return
    const key = `${wanted}`
    if (key === shown) return
    shown = key
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  }
  return {
    load(el: HTMLCanvasElement) {
      canvas = el
      shown = ''
      if (!images.length) {
        images = Array.from({ length: count }, (_, i) => {
          const img = new Image()
          img.onload = () => { if (i === wanted) paint() }
          img.src = asset(`frames/${name}${String(i).padStart(2, '0')}.webp`)
          return img
        })
      }
      paint()
    },
    /** t goes 0..1 */
    seek(t: number) {
      wanted = Math.round(Math.min(1, Math.max(0, t)) * (count - 1))
      paint()
    },
  }
}
