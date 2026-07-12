export type FontOption = {
  key: string
  label: string
  family: string
  cssUrl: string
  url: string
}

const googleThaiCss =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@100..900&family=Sarabun:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap'

export const fontOptions: FontOption[] = [
  {
    key: 'default',
    label: 'Default',
    family: 'K2D, K2D-Regulaar, sans-serif',
    cssUrl: '',
    url: '',
  },
  {
    key: 'noto-sans-thai',
    label: 'Noto Sans Thai (Google)',
    family: "'Noto Sans Thai', sans-serif",
    cssUrl: googleThaiCss,
    url: '',
  },
  {
    key: 'system',
    label: 'System',
    family: 'system-ui, sans-serif',
    cssUrl: '',
    url: '',
  },
  {
    key: 'custom',
    label: 'Custom URL',
    family: "'Noto Sans Thai', sans-serif",
    cssUrl: '',
    url: '',
  },
]
