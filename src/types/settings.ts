export type Settings = {
  fontKey: string
  fontFamily: string
  fontCssUrl: string
  fontUrl: string
  fontSize: number
  fontWeight: number
  lineHeight: number
  letterSpacing: number
  textIndent: number
  justifyText: boolean
  contentWidth: number
  padding: number
  backgroundColor: string
  textColor: string
  hideComment: boolean
  hideFooter: boolean
  hideSelectView: boolean
  hideTextChapterToolbar: boolean
  download: boolean
}

export type ThemePreset = Pick<Settings, 'backgroundColor' | 'textColor'> & {
  name: string
}

export type SavedTheme = {
  id: string
  name: string
  settings: Settings
}
