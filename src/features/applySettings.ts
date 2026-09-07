import type { Settings } from '../types/settings'

function important(element: Element, property: string, value: string) {
  ;(element as HTMLElement).style.setProperty(property, value, 'important')
}

function hide(selector: string, hidden: boolean) {
  document.querySelectorAll(selector).forEach((element) => {
    important(element, 'display', hidden ? 'none' : '')
  })
}

function hideComments(hidden: boolean) {
  hide('.main-col-inner > .row', hidden)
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
  if (!document.querySelector('.entry-content')) {
    return false
  }

  const width =
    settings.contentWidth === 0 ? '100%' : `${settings.contentWidth}px`
  const textBlocks = document.querySelectorAll(
    '.reading-content, .reading-content p, .entry-content, .entry-content p',
  )

  document.body.style.setProperty(
    'background',
    settings.backgroundColor,
    'important',
  )

  document
    .querySelectorAll('.content-area, .reading-content, .entry-content')
    .forEach((element) => important(element, 'background', settings.backgroundColor))

  document.querySelectorAll('.content-area .container').forEach((element) => {
    important(element, 'max-width', width)
    important(element, 'width', width)
  })

  textBlocks.forEach((element) => {
    ;(element as HTMLElement).lang = 'th'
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

  hide('.site-footer', settings.hideFooter)
  hide('.select-view', settings.hideSelectView)
  hide('#text-chapter-toolbar', settings.hideTextChapterToolbar)
  hideComments(settings.hideComment)  
  applyThemeChrome(settings)
  return true
}
