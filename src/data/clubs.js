// 社团经历清单：活动照放在 src/assets/clubs/，文件名需与下面的 files 完全一致。
// 文案统一放在 src/locales/，这里只存 i18n key 与图片文件名。
const modules = import.meta.glob('../assets/clubs/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

const urlByName = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.split('/').pop(), url]),
)

// 调整某张图属于哪个阶段，只需把文件名在下面两个 files 数组之间移动
export const clubs = [
  {
    id: 'member',
    files: ['year1-sports-meet.jpg'],
    periodKey: 'about.clubs.member.period',
    roleKey: 'about.clubs.member.role',
    descKey: 'about.clubs.member.desc',
  },
  {
    id: 'leader',
    files: [
      'year2-appointment-letter.jpg',
      'org-training.jpg',
      'org-annual-assessment.jpg',
    ],
    periodKey: 'about.clubs.leader.period',
    roleKey: 'about.clubs.leader.role',
    descKey: 'about.clubs.leader.desc',
  },
].map((item) => ({
  ...item,
  srcs: item.files.map((file) => urlByName[file] ?? null),
}))
