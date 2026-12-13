import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { buildRewrites } from './sidebar.mts'
import { buildSidebar, buildTopicTabs } from './menu.mts'

export default withMermaid(
  defineConfig({
    lang: 'vi-VN',
    title: 'Cyberk Handbook',
    description: 'Cách Cyberk làm việc — quy trình, cẩm nang và tri thức vận hành',
    cleanUrls: true,
    lastUpdated: true,

    head: [
      ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
      ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
      ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
      [
        'link',
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Manrope:wght@300;400;500;600;700;800&display=swap',
        },
      ],
    ],

    srcExclude: [
      '**/node_modules/**',
      'solution.md',
      'metadata.md',
      'workflow/**',
      'archived/**',
    ],

    vite: {
      build: {
        chunkSizeWarningLimit: 2000,
      },
    },

    rewrites: buildRewrites(),

    markdown: {
      config(md) {
        // Bỏ icon/emoji trong mọi tiêu đề (# ... ######) khi dựng web — file Markdown giữ nguyên
        const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu
        // Ẩn 3 dòng metadata đầu trang trên web — ngày cập nhật đã có ở chân trang (lấy từ Git)
        md.core.ruler.before('normalize', 'hide_page_meta', (state) => {
          state.src = state.src.replace(
            /^\*\*(Người chịu trách nhiệm|Cập nhật lần cuối|Trạng thái):\*\*.*(?:\r?\n|$)/gm,
            '',
          )
        })
        // Sơ đồ Mermaid: bỏ lệnh tô màu riêng (style/classDef/linkStyle) để mọi Flow cùng bộ màu Cyberk (xem theme/custom.css)
        md.core.ruler.push('mono_mermaid', (state) => {
          for (const tk of state.tokens) {
            if (tk.type === 'fence' && tk.info.trim() === 'mermaid') {
              tk.content = tk.content
                .split('\n')
                .filter((line) => !/^\s*(style|classDef|linkStyle|class)\s/.test(line))
                .join('\n')
            }
          }
        })
        md.core.ruler.push('strip_heading_emoji', (state) => {
          const t = state.tokens
          for (let i = 0; i < t.length; i++) {
            if (t[i].type !== 'heading_open' || !t[i + 1]?.children) continue
            for (const child of t[i + 1].children) {
              if (child.type === 'text') child.content = child.content.replace(EMOJI, '')
            }
            const first = t[i + 1].children.find((c) => c.type === 'text')
            if (first) first.content = first.content.replace(/^\s+/, '')
            t[i + 1].content = t[i + 1].content.replace(EMOJI, '').trim()
          }
        })

        const defaultCodeInline = md.renderer.rules.code_inline
        md.renderer.rules.code_inline = (tokens, idx, options, env, self) => {
          tokens[idx].attrSet('v-pre', '')
          return defaultCodeInline
            ? defaultCodeInline(tokens, idx, options, env, self)
            : self.renderToken(tokens, idx, options)
        }
      },
    },

    themeConfig: {
      logo: {
        light: '/logo-light.png',
        dark: '/logo-dark.png',
        alt: 'Cyberk',
      },
      siteTitle: 'Handbook',

      nav: [
        { text: 'Cyberk Way', link: '/01-cyberk-way/' },
        { text: 'Developer', link: '/04-developer/' },
        { text: 'PO', link: '/05-product-owner/' },
        { text: 'QA', link: '/06-qa/' },
        { text: 'HR', link: '/07-hr/' },
        { text: 'COO', link: '/12-coo/' },
      ],

      sidebar: buildSidebar(),
      // @ts-ignore — khoá riêng của Cyberk, đọc trong theme/TopicTabs.vue
      topicTabs: buildTopicTabs(),

      search: {
        provider: 'local',
        options: {
          translations: {
            button: {
              buttonText: 'Tìm kiếm',
              buttonAriaLabel: 'Tìm kiếm',
            },
            modal: {
              noResultsText: 'Không tìm thấy kết quả cho',
              resetButtonTitle: 'Xoá từ khoá',
              footer: {
                selectText: 'chọn',
                navigateText: 'di chuyển',
                closeText: 'đóng',
              },
            },
          },
        },
      },

      outline: {
        level: [2, 3],
        label: 'Trên trang này',
      },

      editLink: {
        pattern: 'https://github.com/cyberk-io/gitbook/edit/main/:path',
        text: 'Đề xuất sửa trang này',
      },

      lastUpdated: {
        text: 'Cập nhật lần cuối',
        formatOptions: { dateStyle: 'long', forceLocale: true },
      },

      docFooter: {
        prev: 'Trang trước',
        next: 'Trang sau',
      },

      sidebarMenuLabel: 'Danh mục',
      returnToTopLabel: 'Lên đầu trang',
      darkModeSwitchLabel: 'Giao diện',
      lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
      darkModeSwitchTitle: 'Chuyển sang giao diện tối',

      socialLinks: [
        { icon: 'github', link: 'https://github.com/cyberk-io/gitbook' },
      ],
    },

    mermaid: {
      theme: 'neutral',
      themeVariables: { fontFamily: 'Manrope, system-ui, sans-serif' },
    },

    mermaidPlugin: {
      class: 'mermaid cyberk-mermaid',
    },
  }),
)
