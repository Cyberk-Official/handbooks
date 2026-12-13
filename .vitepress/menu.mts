/**
 * Menu trái đọc từ .vitepress/menu.json — một nơi duy nhất quyết định tên và thứ tự trên menu.
 * Lúc build, đối chiếu menu với file .md thật:
 *   - link trỏ tới file không tồn tại  → DỪNG build (lỗi)
 *   - trang .md chưa có trong menu      → CẢNH BÁO (trừ khi khớp danh sách "hidden")
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'
import { iconSvg } from './icons.mts'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const MENU_FILE = path.join(ROOT, '.vitepress', 'menu.json')

/** Trang không lên web — khớp với srcExclude trong config.mts */
const NOT_PUBLISHED = [/^node_modules\//, /^\.vitepress\//, /^workflow\//, /^archived\//, /^solution\.md$/, /^metadata\.md$/, /^README\.md$/]

type Tab = { text: string; link: string }
type MenuItem = DefaultTheme.SidebarItem & { icon?: string; desc?: string; tabs?: Tab[]; items?: MenuItem[] }
type Menu = { hidden?: string[]; sidebar: MenuItem[] }

/** Thanh tab của một chủ đề, theo đường dẫn trang (không đuôi .md) */
export type TopicTabs = Record<string, Tab[]>

function globToRegExp(glob: string): RegExp {
  const re = glob
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*\//g, '\u0001')
    .replace(/\*\*/g, '\u0002')
    .replace(/\*/g, '[^/]*')
    .replace(/\u0001/g, '(?:.*/)?')
    .replace(/\u0002/g, '.*')
  return new RegExp(`^${re}$`)
}

function linkToFile(link: string): string {
  const clean = link.replace(/^\//, '').replace(/#.*$/, '')
  return clean === '' || clean.endsWith('/') ? `${clean}README.md` : `${clean}.md`
}

function listMarkdown(dir: string, rel = ''): string[] {
  const out: string[] = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name
    if (e.name.startsWith('.') && e.name !== '.vitepress') continue
    if (e.isDirectory()) out.push(...listMarkdown(path.join(dir, e.name), r))
    else if (e.name.endsWith('.md')) out.push(r)
  }
  return out
}

function collectLinks(items: MenuItem[], acc: string[] = []): string[] {
  for (const it of items) {
    if (it.link) acc.push(it.link)
    if (it.tabs) acc.push(...it.tabs.map((t) => t.link))
    if (it.items) collectLinks(it.items, acc)
  }
  return acc
}

function readMenu(): Menu {
  return JSON.parse(fs.readFileSync(MENU_FILE, 'utf-8'))
}

/**
 * Chủ đề có "tabs" → trên menu chỉ hiện một dòng (trỏ tới trang chính).
 * Các trang còn lại vẫn nằm trong items (bị CSS ẩn) để VitePress:
 *   - tự mở mảng chứa trang đang đọc, đánh dấu chủ đề đang đọc (class has-active)
 *   - giữ thứ tự nút Trang trước / Trang sau: Quy trình → Sổ tay → Mẫu
 */
function esc(t: string): string {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function toSidebarItem(it: MenuItem): DefaultTheme.SidebarItem {
  const { icon, desc, tabs, items, ...rest } = it
  const out: DefaultTheme.SidebarItem = { ...rest }
  if (icon) {
    // Mảng: icon + tên + số chủ đề bên phải
    const count = items?.length ?? 0
    out.text = `${iconSvg(icon)}<span class="ck-name">${esc(it.text!)}</span><span class="ck-count">${count}</span>`
  } else {
    // Chủ đề: tên + một dòng mô tả (CSS chỉ hiện mô tả khi đang đọc chủ đề này)
    out.text = `<span class="ck-name">${esc(it.text!)}</span>` + (desc ? `<span class="ck-desc">${esc(desc)}</span>` : '')
  }
  if (items) out.items = items.map(toSidebarItem)
  else if (tabs && tabs.length > 1) out.items = tabs.slice(1).map((t) => ({ text: t.text, link: t.link }))
  return out
}

export function buildTopicTabs(): TopicTabs {
  const map: TopicTabs = {}
  const walk = (items: MenuItem[]) => {
    for (const it of items) {
      if (it.tabs && it.tabs.length > 1) for (const t of it.tabs) map[t.link.replace(/^\//, '')] = it.tabs
      if (it.items) walk(it.items)
    }
  }
  walk(readMenu().sidebar)
  return map
}

export function buildSidebar(): DefaultTheme.SidebarItem[] {
  const menu = readMenu()
  const hidden = (menu.hidden ?? []).map(globToRegExp)

  const linked = collectLinks(menu.sidebar).map(linkToFile)
  const missing = linked.filter((f) => !fs.existsSync(path.join(ROOT, f)))
  if (missing.length) {
    throw new Error(`[menu.json] ${missing.length} link trỏ tới file không tồn tại:\n  - ${missing.join('\n  - ')}`)
  }

  const linkedSet = new Set(linked)
  const unlisted = listMarkdown(ROOT)
    .filter((f) => !NOT_PUBLISHED.some((re) => re.test(f)))
    .filter((f) => !hidden.some((re) => re.test(f)))
    .filter((f) => !linkedSet.has(f))
  if (unlisted.length) {
    console.warn(`\n[menu.json] ${unlisted.length} trang chưa có trong menu (thêm vào "sidebar" hoặc "hidden"):\n  - ${unlisted.join('\n  - ')}\n`)
  }

  // Mảng có "icon" → chèn SVG trước tên (VitePress hiển thị text của sidebar dạng HTML)
  return menu.sidebar.map(toSidebarItem)
}
