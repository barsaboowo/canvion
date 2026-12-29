import { createInstance } from 'i18next'
import en from './locales/en.json'
import ko from './locales/ko.json'

const i18n = createInstance()
i18n.init({
  resources: { en: { translation: en }, ko: { translation: ko } },
  lng: 'en',
  fallbackLng: 'en',
  initAsync: false,
  interpolation: { escapeValue: false }
})

export function translate(locale) {
  return i18n.getFixedT(locale)
}

export function metadataFor(locale, page) {
  const t = translate(locale)
  return { title: t(page + '.title'), description: t(page + '.description') }
}
