import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Silently swallow the Leaflet "Invalid LatLng (NaN, NaN)" error that fires when
// the map container has zero pixel dimensions (hidden via CSS during split/map/list
// view transitions). This is a known Leaflet animation-frame bug, not a data error.
window.addEventListener('error', (e) => {
  if (e.message && e.message.includes('Invalid LatLng')) {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
});
window.addEventListener('unhandledrejection', (e) => {
  if (e.reason && String(e.reason).includes('Invalid LatLng')) {
    e.preventDefault();
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
