import React from 'react'
import { createRoot } from 'react-dom/client'
import { Startup } from './Startup'
import { ControlsProvider } from './controls'
import './styles.css'
import { I18nProvider } from './i18n'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider>
      <ControlsProvider>
        <Startup />
      </ControlsProvider>
    </I18nProvider>
  </React.StrictMode>
)
