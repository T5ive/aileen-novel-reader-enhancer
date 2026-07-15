import type { Settings } from '../types/settings'
import { downloadChapter } from './downloadChapter'

function important(element: Element, property: string, value: string) {
  ;(element as HTMLElement).style.setProperty(property, value, 'important')
}

function applyCustomFont(settings: Settings) {
  const id = 'aileen-reader-custom-font'
  const existing = document.getElementById(id)
  const fontUrl = settings.fontUrl.trim()

  if (!fontUrl) {
    existing?.remove()
    return settings.fontFamily
  }

  if (existing?.getAttribute('data-url') === fontUrl) {
    return settings.fontFamily
  }

  const style = document.createElement('style')
  existing?.remove()
  style.id = id
  style.setAttribute('data-url', fontUrl)
  style.textContent = `
    @font-face {
      font-family: CustomReaderFont;
      src: url(${JSON.stringify(fontUrl)});
      font-display: swap;
    }
  `
  document.head.appendChild(style)
  return `CustomReaderFont, ${settings.fontFamily}`
}

function applyFontStylesheet(settings: Settings) {
  const id = 'aileen-reader-font-stylesheet'
  const existing = document.getElementById(id)
  const fontCssUrl = settings.fontCssUrl.trim()

  if (!fontCssUrl) {
    existing?.remove()
    return
  }

  if (existing?.getAttribute('href') === fontCssUrl) return

  existing?.remove()
  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.href = fontCssUrl
  document.head.appendChild(link)
}

function hide(selector: string, hidden: boolean) {
  document.querySelectorAll(selector).forEach((element) => {
    important(element, 'display', hidden ? 'none' : '')
  })
}

function hideComments(hidden: boolean) {
  hide('.main-col-inner > .row', hidden)
}

function syncDownloadButton(enabled: boolean) {
  const id = 'aileen-reader-download'
  document.getElementById(id)?.remove()
  if (!enabled) return

  const actions = document.querySelector('.action_list_icon')
  if (!actions) return

  const li = document.createElement('li')
  li.id = id
  li.innerHTML = '<a href="#" title="Download chapter"><i class="icon ion-md-download"></i></a>'
  li.querySelector('a')?.addEventListener('click', (event) => {
    event.preventDefault()
    downloadChapter()
  })
  actions.appendChild(li)
}

const unicodeMap: Record<string, string> = {
  '\uE200': '\u0E01',
  '\uE201': '\u0E07',
  '\uE202': '\u0E08',
  '\uE203': '\u0E14',
  '\uE204': '\u0E04',
  '\uE205': '\u0E19',
  '\uE206': '\u0E21',
  '\uE207': '\u0E23',
}

function decodeSecuredContent() {
  document.querySelectorAll('.secured-content').forEach((container) => {
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)

    while (walker.nextNode()) {
      const node = walker.currentNode
      node.nodeValue = (node.nodeValue || '').replace(
        /[\uE200-\uE207]/g,
        (char) => unicodeMap[char] || char,
      )
    }
  })
}

let decodeTimers: number[] = []

function syncDecoder(enabled: boolean) {
  decodeTimers.forEach((timer) => window.clearTimeout(timer))
  decodeTimers = []

  if (!enabled) {
    return
  }

  decodeSecuredContent()
  decodeTimers = [300, 1000].map((delay) =>
    window.setTimeout(decodeSecuredContent, delay),
  )
}

function applyThemeChrome(settings: Settings) {
  const actionButtons = [
    '.btn.prev_page',
    '.btn.next_page',
    '.open-search-main-menu',
    '.btn-text-reading-increase',
    '.btn-text-reading-decrease',
    '.wp-manga-action-button',
    '#aileen-reader-download a',
    '#aileen-reader-settings a',
  ].join(', ')

  document.querySelectorAll(actionButtons).forEach((element) => {
    important(element, 'color', settings.textColor)
    important(element, 'border-color', settings.textColor)
  })

  document.querySelectorAll('.btn.prev_page, .btn.next_page').forEach((element) => {
    important(element, 'background', settings.backgroundColor)
    important(element, 'background-color', settings.backgroundColor)
  })

  document
    .querySelectorAll('.style-1, .site-header .c-sub-header-nav')
    .forEach((element) => {
      important(element, 'background', settings.backgroundColor)
      important(element, 'background-color', settings.backgroundColor)
      important(element, 'background-image', 'none')
    })

  document
    .querySelectorAll('.site-header .c-sub-header-nav.with-border')
    .forEach((element) =>
      important(
        element,
        'border-bottom',
        `1px solid ${settings.backgroundColor}`,
      ),
    )
}

export function applySettings(settings: Settings) {
  if (!document.querySelector('.secured-content')) {
    syncDecoder(false)
    syncDownloadButton(false)
    return false
  }

  const width =
    settings.contentWidth === 0 ? '100%' : `${settings.contentWidth}px`
  applyFontStylesheet(settings)
  const fontFamily = applyCustomFont(settings)
  const textBlocks = document.querySelectorAll(
    '.reading-content, .reading-content p, .secured-content, .secured-content p',
  )

  syncDecoder(settings.fontKey !== 'default')

  document.body.style.setProperty(
    'background',
    settings.backgroundColor,
    'important',
  )

  document
    .querySelectorAll('.content-area, .reading-content, .secured-content')
    .forEach((element) => important(element, 'background', settings.backgroundColor))

  document.querySelectorAll('.content-area .container').forEach((element) => {
    important(element, 'max-width', width)
    important(element, 'width', width)
  })

  textBlocks.forEach((element) => {
    ;(element as HTMLElement).lang = 'th'
    important(element, 'font-family', fontFamily)
    important(element, 'font-size', `${settings.fontSize}px`)
    important(element, 'font-weight', String(settings.fontWeight))
    important(element, 'line-height', String(settings.lineHeight))
    important(element, 'letter-spacing', `${settings.letterSpacing}px`)
    important(element, 'text-indent', `${settings.textIndent}px`)
    important(element, 'text-align', settings.justifyText ? 'justify' : 'left')
    important(element, 'color', settings.textColor)
    important(element, 'white-space', 'normal')
    important(element, 'word-break', 'normal')
    important(element, 'overflow-wrap', 'normal')
    important(element, 'word-wrap', 'normal')
    important(element, 'line-break', 'auto')
    important(element, 'hyphens', 'none')
    important(element, 'text-wrap', 'pretty')
    important(element, 'overflow', 'visible')
    important(element, 'padding-inline', `${settings.padding}px`)
  })

  document
    .querySelectorAll('.secured-content, .secured-content *')
    .forEach((element) => important(element, 'font-family', fontFamily))

  hide('.site-footer', settings.hideFooter)
  hide('.select-view', settings.hideSelectView)
  hide('#text-chapter-toolbar', settings.hideTextChapterToolbar)
  hideComments(settings.hideComment)
  syncDownloadButton(settings.download)
  applyThemeChrome(settings)
  return true
}
