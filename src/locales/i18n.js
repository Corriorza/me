import { createI18n } from 'vue-i18n'
import zhCN from './zh-CN'
import en from './en'

const savedLocale = localStorage.getItem('locale')
const locale = savedLocale === 'en' ? 'en' : 'zh-CN'
document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN'

export default createI18n({
  legacy: false,
  globalInjection: true,
  locale,
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': zhCN,
    en,
  },
})
