import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.tsx'
import { applyTheme, initialTheme } from './theme'

import { createDashboardStore, syncDashboardHistory } from './store'

applyTheme(initialTheme())

const store = createDashboardStore(window.location.search)
const disconnectHistory = syncDashboardHistory(store, window)
import.meta.hot?.dispose(disconnectHistory)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
