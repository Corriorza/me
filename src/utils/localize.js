// 项目内容同时保存中英文；界面通过当前 locale 选择对应文案。
export function localize(value, locale) {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number') return value
  return value[locale === 'en' ? 'en' : 'zh']
}
