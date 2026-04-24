import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '浙大心理系课程资料',
  description: '浙江大学心理与行为科学系课程资料共享平台，涵盖必修与选修课程的学习资源、历年真题与参考资料。',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['meta', { name: 'keywords', content: '浙江大学,心理学,心理与行为科学系,课程资料,学习资源' }],
  ],

  themeConfig: {
    siteTitle: '浙大心理系课程资料',

    // ── 顶部导航栏 ────────────────────────────────────────────
    nav: [
      { text: '🏠 首页', link: '/' },
      {
        text: '📚 课程资料',
        items: [
          { text: '课程总览', link: '/courses/' },
          { text: '📌 必修课程', link: '/courses/required/' },
          { text: '🔖 选修课程', link: '/courses/elective/' },
        ],
      },
      { text: 'ℹ️ 关于本站', link: '/about' },
    ],

    // ── 左侧侧边栏（按路径分组）──────────────────────────────
    sidebar: {
      '/courses/': [
        {
          text: '📋 课程导航',
          items: [
            { text: '全部课程总览', link: '/courses/' },
          ],
        },
        {
          text: '📌 必修课程',
          collapsed: false,
          items: [
            { text: '必修课程列表', link: '/courses/required/' },
            { text: '普通心理学', link: '/courses/required/general-psychology' },
            { text: '实验心理学', link: '/courses/required/experimental-psychology' },
            { text: '统计学（心理）', link: '/courses/required/statistics' },
            { text: '发展心理学', link: '/courses/required/developmental-psychology' },
            { text: '社会心理学', link: '/courses/required/social-psychology' },
            { text: '心理测量学', link: '/courses/required/psychometrics' },
            { text: '认知心理学', link: '/courses/required/cognitive-psychology' },
            { text: '生理心理学', link: '/courses/required/physiological-psychology' },
          ],
        },
        {
          text: '🔖 选修课程',
          collapsed: false,
          items: [
            { text: '选修课程列表', link: '/courses/elective/' },
            { text: '临床心理学', link: '/courses/elective/clinical-psychology' },
            { text: '健康心理学', link: '/courses/elective/health-psychology' },
            { text: '工业与组织心理学', link: '/courses/elective/io-psychology' },
            { text: '神经科学导论', link: '/courses/elective/neuroscience' },
            { text: '积极心理学', link: '/courses/elective/positive-psychology' },
          ],
        },
      ],
      '/about': [
        {
          text: '关于',
          items: [
            { text: '关于本站', link: '/about' },
          ],
        },
      ],
    },

    // ── 本地搜索（内置，无需额外依赖）──────────────────────
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索课程',
                buttonAriaLabel: '搜索课程资料',
              },
              modal: {
                noResultsText: '未找到相关结果',
                resetButtonTitle: '清除搜索内容',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },

    // ── 页脚 ──────────────────────────────────────────────────
    footer: {
      message: '本站资料由同学自发整理，仅供学习交流，请尊重版权。',
      copyright: '© 2024 浙江大学心理与行为科学系课程资料共享平台',
    },

    // ── 页面元素汉化 ──────────────────────────────────────────
    outline: {
      label: '本页目录',
      level: [2, 3],
    },
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short',
      },
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',

    // ── 社交链接 ──────────────────────────────────────────────
    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-org/zju-pbs-courses' },
    ],
  },
})
