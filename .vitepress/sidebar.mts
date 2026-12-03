import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url))

const IGNORED_DIRS = new Set(['.git', '.vitepress', 'node_modules'])
const IGNORED_ROOT_FILES = new Set(['solution.md', 'metadata.md'])

const SECTION_LABELS: Record<string, string> = {
  '00-account': '00 · Tài khoản & Nhóm chat',
  '01-cyberk-way': '01 · The Cyberk Way',
  '02-about-handbook': '02 · Về Handbook',
  '03-all-team': '03 · Chung (All Team)',
  '04-developer': '04 · Developer',
  '05-product-owner': '05 · Product Owner',
  '06-qa': '06 · QA',
  '07-hr': '07 · HR & Con người',
  '08-media': '08 · Media',
  '09-sales': '09 · Sales',
  '10-services': '10 · Services',
  '11-design': '11 · Design',
  '12-coo': '12 · COO',
  '13-bootstrap': '13 · Bootstrap & CI/CD',
  '14-contract-dev': '14 · Smart Contract Dev',
}

const DOC_TYPE_ORDER: Array<[RegExp, number]> = [
  [/-process\.md$/i, 1],
  [/-handbook\.md$/i, 2],
  [/-role\.md$/i, 3],
  [/-policy\.md$/i, 4],
  [/-reference\.md$/i, 5],
  [/-example\.md$/i, 6],
]

function isIgnoredDir(name: string): boolean {
  return IGNORED_DIRS.has(name) || name.endsWith('-ai-instruction')
}

function toPosix(p: string): string {
  return p.split(path.sep).join('/')
}

function prettifyName(name: string): string {
  return name
    .replace(/\.md$/i, '')
    .replace(/^\d+-/, '')
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu
function stripEmoji(text: string): string {
  return text.replace(EMOJI, '').replace(/\s{2,}/g, ' ').trim()
}

function extractH1(filePath: string): string | null {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8')
    const withoutFrontmatter = raw.replace(/^---[\s\S]*?---\s*/, '')
    const match = withoutFrontmatter.match(/^#\s+(.+)$/m)
    if (!match) return null
    return stripEmoji(
      match[1]
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/[*_`~]/g, ''),
    )
  } catch {
    return null
  }
}

function fileSortKey(filename: string): [number, string] {
  if (/^\d/.test(filename)) return [0, filename]
  for (const [pattern, weight] of DOC_TYPE_ORDER) {
    if (pattern.test(filename)) return [weight, filename]
  }
  return [10, filename]
}

function compareFiles(a: string, b: string): number {
  const [wa, na] = fileSortKey(a)
  const [wb, nb] = fileSortKey(b)
  if (wa !== wb) return wa - wb
  return na.localeCompare(nb, 'vi', { numeric: true })
}

function buildDirItems(absDir: string, relDir: string, depth: number): DefaultTheme.SidebarItem[] {
  const entries = fs.readdirSync(absDir, { withFileTypes: true })

  const mdFiles = entries
    .filter(
      (e) =>
        e.isFile() &&
        e.name.endsWith('.md') &&
        e.name.toLowerCase() !== 'readme.md' &&
        !(relDir === '' && IGNORED_ROOT_FILES.has(e.name)),
    )
    .map((e) => e.name)
    .sort(compareFiles)

  const subDirs = entries
    .filter((e) => e.isDirectory() && !isIgnoredDir(e.name))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }))

  const items: DefaultTheme.SidebarItem[] = []

  for (const file of mdFiles) {
    const absFile = path.join(absDir, file)
    const relLink = '/' + toPosix(path.join(relDir, file)).replace(/\.md$/i, '')
    items.push({
      text: extractH1(absFile) ?? prettifyName(file),
      link: relLink,
    })
  }

  for (const dir of subDirs) {
    const childAbs = path.join(absDir, dir)
    const childRel = toPosix(path.join(relDir, dir))
    const readmePath = path.join(childAbs, 'README.md')
    const hasReadme = fs.existsSync(readmePath)
    const childItems = buildDirItems(childAbs, childRel, depth + 1)

    if (!hasReadme && childItems.length === 0) continue

    const label = (hasReadme ? extractH1(readmePath) : null) ?? mainDocLabel(childAbs) ?? prettifyName(dir)

    if (hasReadme && childItems.length === 0) {
      items.push({
        text: label,
        link: `/${childRel}/`,
      })
    } else if (hasReadme) {
      items.push({
        text: label,
        link: `/${childRel}/`,
        collapsed: depth >= 1,
        items: childItems,
      })
    } else {
      items.push({
        text: label,
        collapsed: depth >= 1,
        items: childItems,
      })
    }
  }

  return items
}


/** Folder chủ đề không có README: lấy tiêu đề trang chính (Process > Handbook > Policy), bỏ phần sau " — " */
function mainDocLabel(absDir: string): string | null {
  let files: string[] = []
  try {
    files = fs.readdirSync(absDir).filter((f) => f.endsWith('.md'))
  } catch {
    return null
  }
  for (const suffix of ['-process.md', '-handbook.md', '-policy.md', '-reference.md']) {
    const hit = files.find((f) => f.toLowerCase().endsWith(suffix))
    if (hit) {
      const h1 = extractH1(path.join(absDir, hit))
      if (h1) return h1.split(/\s+[—–-]\s+/)[0].trim()
    }
  }
  return null
}

export function buildSidebar(): DefaultTheme.SidebarItem[] {
  const entries = fs.readdirSync(ROOT_DIR, { withFileTypes: true })

  const numberedDirs = entries
    .filter((e) => e.isDirectory() && /^\d{2}-/.test(e.name) && !isIgnoredDir(e.name))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))

  const topDirs = numberedDirs

  const sidebar: DefaultTheme.SidebarItem[] = []

  for (const dir of topDirs) {
    const absDir = path.join(ROOT_DIR, dir)
    const readmePath = path.join(absDir, 'README.md')
    const hasReadme = fs.existsSync(readmePath)
    const items = buildDirItems(absDir, dir, 1)

    if (!hasReadme && items.length === 0) continue

    const text =
      SECTION_LABELS[dir] ??
      (hasReadme ? extractH1(readmePath) : null) ??
      prettifyName(dir)

    const group: DefaultTheme.SidebarItem = {
      text,
      collapsed: true,
      items,
    }

    if (hasReadme) {
      group.link = `/${dir}/`
    }

    sidebar.push(group)
  }

  return sidebar
}

export function buildRewrites(): Record<string, string> {
  const rewrites: Record<string, string> = {}

  function walk(absDir: string, relDir: string) {
    const entries = fs.readdirSync(absDir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (isIgnoredDir(entry.name)) continue
        const nextRel = relDir ? `${relDir}/${entry.name}` : entry.name
        walk(path.join(absDir, entry.name), nextRel)
      } else if (entry.isFile() && entry.name === 'README.md') {
        const src = relDir ? `${relDir}/README.md` : 'README.md'
        const dst = relDir ? `${relDir}/index.md` : 'index.md'
        rewrites[src] = dst
      }
    }
  }

  walk(ROOT_DIR, '')
  return rewrites
}
