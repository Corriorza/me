// 证书清单：图片放在 src/assets/certificates/，文件名需与下面的 files 完全一致。
// 还没放图片时不报错、也不出现破图，页面会显示占位框。
const modules = import.meta.glob('../assets/certificates/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

// 把 '/src/assets/certificates/cet4.jpg' 这类 key 归一成文件名，便于按名字查找
const urlByName = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.split('/').pop(), url]),
)

export const certificates = [
  { id: 'cet4', files: ['cet4.jpg'], nameKey: 'about.certificates.cet4' },
  { id: 'cet6', files: ['cet6.jpg'], nameKey: 'about.certificates.cet6' },
].map((item) => ({
  ...item,
  // 每条按 files 顺序解析：命中为打包后的地址，未命中为 null（渲染占位框）
  srcs: item.files.map((file) => urlByName[file] ?? null),
}))
