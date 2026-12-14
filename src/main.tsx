import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/design-tokens.css'
import './styles/tokens.css'
import './styles/global.css'
import './styles/gallery.css'
import './styles/landing.css'
import './styles/yoyo-experience.css'
import './styles/hero-marquee.css'
import './styles/expansion.css'
import './styles/key-visual-stage.css'
import './styles/site-shell.css'
import './styles/display-modes.css'
import './styles/product-surfaces.css'
import './styles/creative-ornaments.css'
import './styles/experiment-detail.css'
import './styles/work-collection.css'
import './styles/creative-utilities.css'
import './styles/creative-studio.css'
import './styles/creative-viewer.css'
import './styles/creative-workbench.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
