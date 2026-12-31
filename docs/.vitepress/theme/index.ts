import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './custom.css'

const ZOOMABLE_SELECTOR = '.VPHero .image-src, .vp-doc img'

function installLightbox() {
  if (typeof window === 'undefined' || (window as any).__lbLightboxInstalled) {
    return
  }
  ;(window as any).__lbLightboxInstalled = true

  let overlay: HTMLDivElement | null = null

  const close = () => {
    if (!overlay) return
    overlay.remove()
    overlay = null
    document.body.style.overflow = ''
  }

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null
    if (!target || target.tagName !== 'IMG') return
    if (target.closest('.lb-showcase-card')) return
    if (!target.matches(ZOOMABLE_SELECTOR)) return

    const img = target as HTMLImageElement
    event.preventDefault()

    close()
    overlay = document.createElement('div')
    overlay.className = 'lb-lightbox'
    overlay.setAttribute('role', 'dialog')
    overlay.setAttribute('aria-modal', 'true')
    overlay.setAttribute('aria-label', img.alt || 'Screenshot preview')

    const closeBtn = document.createElement('button')
    closeBtn.className = 'lb-lightbox-close'
    closeBtn.type = 'button'
    closeBtn.setAttribute('aria-label', 'Close preview')
    closeBtn.textContent = '×'
    closeBtn.addEventListener('click', close)

    const fullImg = document.createElement('img')
    fullImg.src = img.currentSrc || img.src
    fullImg.alt = img.alt || ''
    fullImg.addEventListener('click', (e) => e.stopPropagation())

    overlay.addEventListener('click', close)
    overlay.appendChild(closeBtn)
    overlay.appendChild(fullImg)
    document.body.appendChild(overlay)
    document.body.style.overflow = 'hidden'
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      close()
    }
  })
}

export default {
  extends: DefaultTheme,
  enhanceApp() {
    installLightbox()
  }
} satisfies Theme
