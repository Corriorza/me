// 项目图片资源注册表：通过 import.meta.glob 让 Vite 输出带哈希的 URL，配合 /assets/ 长缓存。
// key 与 src/data/projects.js 中的 media 字段对应；手机截图按 -480 / -960 两档提供 srcset。
const urls = import.meta.glob('../assets/projects/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const files = {}
for (const [path, url] of Object.entries(urls)) {
  const match = path.match(/projects\/(.+)\.webp$/)
  if (match) files[match[1]] = url
}

// 图表与桌面截图：固定尺寸用于 aspect-ratio 占位，避免加载时布局抖动
const charts = {
  'hydrogen/change-points': [1680, 1438],
  'hydrogen/regime-weights': [1680, 833],
  'hydrogen/production-fit': [1680, 833],
  'hydrogen/production-test': [1680, 665],
  'hydrogen/consumption-fit': [1680, 834],
  'erp/board': [1400, 1349],
  'erp/history': [1600, 433],
  'erp/trend': [1600, 998],
  'erp/sensitivity': [1600, 995],
}

// 手机截图：裁掉状态栏后的比例为 1224:2626，960 档即 960x2060
const phones = [
  'qhj/feed',
  'qhj/books',
  'qhj/event',
  'qhj/ambassador',
  'qhj/map',
  'qhj/profile',
  'lottery/wheel',
  'lottery/store-admin',
  'lottery/promo',
  'lottery/admin',
]

export const media = {}

for (const [key, [width, height]] of Object.entries(charts)) {
  if (files[key]) media[key] = { src: files[key], width, height }
}

for (const key of phones) {
  const small = files[`${key}-480`]
  const large = files[`${key}-960`]
  if (!small || !large) continue
  media[key] = {
    src: small,
    srcset: `${small} 480w, ${large} 960w`,
    width: 960,
    height: 2060,
  }
}
