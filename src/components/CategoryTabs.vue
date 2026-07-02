<script setup>
import { useTcmStore } from '../stores/tcmStore'
import { getCategoryLabel } from '../utils/helpers'

const store = useTcmStore()

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'tongue', label: '舌象' },
  { key: 'pulse', label: '脉象' }
]
</script>

<template>
  <div class="flex justify-center gap-2 my-4">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      @click="store.setActiveCategory(tab.key)"
      class="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
      :class="store.activeCategory === tab.key
        ? 'bg-jade text-paper shadow-md'
        : 'bg-paper/60 text-ink-500 border border-bamboo/30 hover:bg-bamboo/20'"
    >
      {{ tab.label }}
      <span class="ml-1.5 text-xs opacity-70">({{ store.categoryCounts[tab.key === 'all' ? 'total' : tab.key] }})</span>
    </button>
  </div>
</template>
