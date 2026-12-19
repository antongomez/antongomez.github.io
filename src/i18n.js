// SPDX-FileCopyrightText: 2026 Antón Gómez López
//
// SPDX-License-Identifier: MIT

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import gl from './locales/gl.json'
import es from './locales/es.json'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      gl: { translation: gl },
      es: { translation: es },
    },
    // The prerendered HTML is always English; the stored choice applies in the browser
    lng: (typeof window !== 'undefined' && localStorage.getItem('lang')) || 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  })

// Keep <html lang> in sync so crawlers and screen readers see the real language
const syncHtmlLang = (lng) => {
  if (typeof document !== 'undefined') document.documentElement.setAttribute('lang', lng)
}
syncHtmlLang(i18n.language)
i18n.on('languageChanged', syncHtmlLang)

export default i18n
