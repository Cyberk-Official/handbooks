<script setup lang="ts">
// Thanh tab đầu trang: các trang cùng chủ đề (Quy trình | Sổ tay | Mẫu).
// Danh sách lấy từ "tabs" trong .vitepress/menu.json.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { page, theme } = useData()
const key = computed(() => page.value.relativePath.replace(/\.md$/, ''))
const tabs = computed(() => (theme.value as any).topicTabs?.[key.value] ?? [])
const isActive = (link: string) => link.replace(/^\//, '') === key.value
</script>

<template>
  <nav v-if="tabs.length > 1" class="ck-tabs" aria-label="Các trang trong chủ đề">
    <a
      v-for="t in tabs"
      :key="t.link"
      :href="withBase(t.link)"
      :class="{ active: isActive(t.link) }"
      :aria-current="isActive(t.link) ? 'page' : undefined"
    >{{ t.text }}</a>
  </nav>
</template>
