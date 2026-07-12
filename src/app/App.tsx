import { useEffect, useState } from 'react'
import { defaultSettings } from '../config/defaultSettings'
import { fontOptions } from '../config/fontOptions'
import { SettingsPanel } from '../components/SettingsPanel'
import { applySettings } from '../features/applySettings'
import type { SavedTheme, Settings } from '../types/settings'
import { loadList, loadObject, saveObject } from '../utils/storage'

const SETTINGS_KEY = 'aileen-reader-settings'
const THEMES_KEY = 'aileen-reader-themes'

function loadSettings() {
  const settings = loadObject(SETTINGS_KEY, defaultSettings)
  return normalizeSettings(settings)
}

function normalizeSettings(settings: Settings) {
  const font = fontOptions.find((option) => option.key === settings.fontKey)
  if (font) return { ...defaultSettings, ...settings }

  return {
    ...defaultSettings,
    ...settings,
    fontKey: 'default',
    fontFamily: defaultSettings.fontFamily,
    fontCssUrl: '',
    fontUrl: '',
  }
}

function retryUntilDone(action: () => boolean) {
  if (action()) return undefined

  let attempts = 0
  const timer = window.setInterval(() => {
    attempts += 1
    if (action() || attempts >= 40) {
      window.clearInterval(timer)
    }
  }, 250)

  return () => window.clearInterval(timer)
}

export function App() {
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState(loadSettings)
  const [themes, setThemes] = useState(() => loadList<SavedTheme>(THEMES_KEY))
  const [themeName, setThemeName] = useState('')

  useEffect(() => {
    saveObject(SETTINGS_KEY, settings)
    return retryUntilDone(() => applySettings(settings))
  }, [settings])

  useEffect(() => {
    return retryUntilDone(() => {
      const actions = document.querySelector('.action_list_icon')
      if (!actions) return false
      if (document.getElementById('aileen-reader-settings')) return true

      const li = document.createElement('li')
      li.id = 'aileen-reader-settings'
      li.innerHTML = '<a href="#" title="Reader settings"><i class="icon ion-md-settings"></i></a>'
      li.querySelector('a')?.addEventListener('click', (event) => {
        event.preventDefault()
        setOpen((value) => !value)
      })
      actions.appendChild(li)
      return true
    })
  }, [])

  const updateSettings = (patch: Partial<Settings>) => {
    setSettings((value) => ({ ...value, ...patch }))
  }

  const saveTheme = () => {
    const name = themeName.trim()
    if (!name) return

    const next = [
      ...themes.filter((theme) => theme.name !== name),
      { id: crypto.randomUUID(), name, settings },
    ]
    setThemes(next)
    saveObject(THEMES_KEY, next)
    setThemeName('')
  }

  return open ? (
    <SettingsPanel
      settings={settings}
      themes={themes}
      themeName={themeName}
      setThemeName={setThemeName}
      updateSettings={updateSettings}
      loadTheme={(themeSettings) => setSettings(normalizeSettings(themeSettings))}
      saveTheme={saveTheme}
      resetToDefault={() => setSettings(defaultSettings)}
      onClose={() => setOpen(false)}
    />
  ) : null
}
