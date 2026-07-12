import { styles } from './styles'

export function Range(props: {
  label: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
}) {
  return (
    <label style={styles.row}>
      <span>
        {props.label}: {props.value}
      </span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        style={{ width: '100%', accentColor: '#1e90ff' }}
        onChange={(event) =>
          props.onChange(Number.parseFloat(event.target.value))
        }
      />
    </label>
  )
}

export function Color(props: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <input
        type="color"
        value={props.value}
        style={{ width: 36, height: 34, border: 'none', background: 'transparent' }}
        onChange={(event) => props.onChange(event.target.value)}
      />
      <input
        value={props.value}
        style={styles.input}
        onChange={(event) => props.onChange(event.target.value)}
      />
    </div>
  )
}
