// Site-wide settings live here; page copy stays in src/content/.
export const siteConfig = {
  brand: { name: '木漏日', roman: 'KOMOREBI / JAPAN', mark: '木' },
  navigation: [
    { label: '首页', target: '' },
    { label: '日语 / 升学', target: 'directions' },
    { label: '教学名师', target: 'teachers-preview' },
    { label: '先辈有话说', target: 'stories-preview' },
    { label: '清晰日本', target: 'resources-preview' },
    { label: '喜物', target: 'shop-preview' },
  ],
  contactLabel: '预约咨询',
  tagline: ['从学好日语，到走向日本。', '用清楚的路径，陪你走向下一程。'],
  conceptNote: '概念展示 · 品牌与服务信息待确认',
  footerNotice: '正式经营主体、地址及隐私政策将在上线前补充。',
  wechat: {
    label: '点击头像复制微信',
    copiedLabel: '已复制微信',
    errorLabel: '复制失败，请重试',
    contacts: [
      { name: '咨询微信 01', id: 'asd2602367295', initials: '一', tone: 'sage', placeholder: false },
      { name: '咨询微信 02', id: 'Zes4u2', initials: '二', tone: 'clay', placeholder: false },
      // Third slot is a clearly marked placeholder until the real account is confirmed.
      { name: '综合咨询（示例）', id: 'komorebi_demo', initials: '木', tone: 'cream', placeholder: true },
    ],
  },
} as const;
