import { createRoot } from 'react-dom/client'
import { App } from './app/App'

function init() {
  const rootElement = document.createElement('div')
  rootElement.id = 'aileen-reader-enhancer-root'
  document.body.appendChild(rootElement)
  createRoot(rootElement).render(<App />)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
