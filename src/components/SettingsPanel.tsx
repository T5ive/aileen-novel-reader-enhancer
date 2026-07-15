import { useState } from 'react'
import { fontOptions } from '../config/fontOptions'
import { themePresets } from '../config/themePresets'
import type { SavedTheme, Settings } from '../types/settings'
import { Color, Range } from './controls'
import { styles } from './styles'

type Tab = 'general' | 'text' | 'layout' | 'theme'

type SettingsPanelProps = {
  settings: Settings
  themes: SavedTheme[]
  themeName: string
  setThemeName: (value: string) => void
  updateSettings: (patch: Partial<Settings>) => void
  loadTheme: (settings: Settings) => void
  saveTheme: () => void
  resetToDefault: () => void
  onClose: () => void
}

export function SettingsPanel({
  settings,
  themes,
  themeName,
  setThemeName,
  updateSettings,
  loadTheme,
  saveTheme,
  resetToDefault,
  onClose,
}: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>('general')

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <strong style={{ fontSize: 16 }}>Reader settings</strong>
        <button type="button" onClick={onClose} style={styles.button}>
          x
        </button>
      </div>

      <div style={styles.tabs}>
        {(['general', 'text', 'layout', 'theme'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '8px 6px',
              border: 0,
              borderRadius: 6,
              background: activeTab === tab ? '#fff' : 'transparent',
              color: activeTab === tab ? '#1e40af' : '#475569',
              boxShadow: activeTab === tab ? '0 1px 3px rgba(15,23,42,.14)' : 'none',
              cursor: 'pointer',
              textTransform: 'capitalize',
              fontWeight: activeTab === tab ? 700 : 500,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'general' && (
        <div style={styles.section}>
          <p style={styles.sectionTitle}>Page</p>
          <Checkbox checked={settings.hideComment} label="Hide comments" onChange={(hideComment) => updateSettings({ hideComment })} />
          <Checkbox checked={settings.hideFooter} label="Hide footer" onChange={(hideFooter) => updateSettings({ hideFooter })} />
          <Checkbox checked={settings.hideSelectView} label="Hide chapter select" onChange={(hideSelectView) => updateSettings({ hideSelectView })} />
          <Checkbox checked={settings.hideTextChapterToolbar} label="Hide text chapter toolbar" onChange={(hideTextChapterToolbar) => updateSettings({ hideTextChapterToolbar })} />
          <Checkbox checked={settings.download} label="Download button" onChange={(download) => updateSettings({ download })} />
          <button type="button" onClick={resetToDefault} style={{ ...styles.button, background: '#fee2e2', borderColor: '#fecaca', color: '#991b1b' }}>
            Reset default
          </button>
        </div>
      )}

      {activeTab === 'text' && (
        <div style={styles.section}>
          <p style={styles.sectionTitle}>Typography</p>
          <div style={styles.row}>
            <label>Font</label>
            <select
              value={settings.fontKey}
              style={styles.input}
              onChange={(event) => {
                const font = fontOptions.find((option) => option.key === event.target.value)
                if (!font) return
                updateSettings({
                  fontKey: font.key,
                  fontFamily: font.family,
                  fontCssUrl: font.cssUrl,
                  fontUrl: font.url,
                })
              }}
            >
              {fontOptions.map((font) => (
                <option key={font.key} value={font.key}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>
          {settings.fontKey === 'custom' && (
            <>
              <div style={styles.row}>
                <label>Font family</label>
                <input
                  value={settings.fontFamily}
                  placeholder="'Noto Sans Thai', sans-serif"
                  style={styles.input}
                  onChange={(event) => updateSettings({ fontFamily: event.target.value })}
                />
              </div>
              <div style={styles.row}>
                <label>Google/CSS URL</label>
                <input
                  value={settings.fontCssUrl}
                  placeholder="https://fonts.googleapis.com/css2?family=..."
                  style={styles.input}
                  onChange={(event) => updateSettings({ fontCssUrl: event.target.value })}
                />
              </div>
              <div style={styles.row}>
                <label>Font file URL</label>
                <input
                  value={settings.fontUrl}
                  placeholder="https://example.com/font.woff2"
                  style={styles.input}
                  onChange={(event) => updateSettings({ fontUrl: event.target.value })}
                />
              </div>
            </>
          )}
          <Range label="Size" min={12} max={80} step={1} value={settings.fontSize} onChange={(fontSize) => updateSettings({ fontSize })} />
          <Range label="Weight" min={300} max={900} step={100} value={settings.fontWeight} onChange={(fontWeight) => updateSettings({ fontWeight })} />
          <Range label="Line height" min={1} max={3} step={0.1} value={settings.lineHeight} onChange={(lineHeight) => updateSettings({ lineHeight })} />
          <Range label="Letter spacing" min={0} max={4} step={0.1} value={settings.letterSpacing} onChange={(letterSpacing) => updateSettings({ letterSpacing })} />
          <Range label="Text indent" min={0} max={80} step={1} value={settings.textIndent} onChange={(textIndent) => updateSettings({ textIndent })} />
          <Checkbox checked={settings.justifyText} label="Justify text" onChange={(justifyText) => updateSettings({ justifyText })} />
        </div>
      )}

      {activeTab === 'layout' && (
        <div style={styles.section}>
          <p style={styles.sectionTitle}>Reader frame</p>
          <Range label="Width" min={0} max={1600} step={10} value={settings.contentWidth} onChange={(contentWidth) => updateSettings({ contentWidth })} />
          <Range label="Padding" min={0} max={64} step={1} value={settings.padding} onChange={(padding) => updateSettings({ padding })} />
        </div>
      )}

      {activeTab === 'theme' && (
        <div style={styles.section}>
          <p style={styles.sectionTitle}>Preset</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 12 }}>
            {themePresets.map((theme) => (
              <button
                key={theme.name}
                type="button"
                title={theme.name}
                onClick={() => updateSettings(theme)}
                style={{
                  ...styles.button,
                  height: 38,
                  background: theme.backgroundColor,
                  color: theme.textColor,
                }}
              >
                {theme.name}
              </button>
            ))}
          </div>

          <div style={styles.row}>
            <label>Background</label>
            <Color value={settings.backgroundColor} onChange={(backgroundColor) => updateSettings({ backgroundColor })} />
          </div>
          <div style={styles.row}>
            <label>Text</label>
            <Color value={settings.textColor} onChange={(textColor) => updateSettings({ textColor })} />
          </div>

          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            <input
              value={themeName}
              placeholder="Theme name"
              style={{ ...styles.input, flex: 1 }}
              onChange={(event) => setThemeName(event.target.value)}
            />
            <button type="button" onClick={saveTheme} style={styles.button}>
              Save theme
            </button>
          </div>

          <div style={{ display: 'grid', gap: 6 }}>
            {themes.map((theme) => (
              <button key={theme.id} type="button" onClick={() => loadTheme(theme.settings)} style={styles.button}>
                {theme.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function Checkbox(props: {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}) {
  return (
    <label style={styles.checkbox}>
      <input
        type="checkbox"
        checked={props.checked}
        onChange={(event) => props.onChange(event.target.checked)}
      />
      {props.label}
    </label>
  )
}
