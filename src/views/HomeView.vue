<script setup>
import { useTcmStore } from '../stores/tcmStore'
import SearchBar from '../components/SearchBar.vue'
import CategoryTabs from '../components/CategoryTabs.vue'
import TermCard from '../components/TermCard.vue'

const store = useTcmStore()
</script>

<template>
  <div>
    <!-- Hero decorative area -->
    <div class="text-center mb-8 pt-4">
      <div class="text-4xl mb-3 opacity-60">❀ ◈ ◆ ◈ ❀</div>
      <h2 class="text-3xl md:text-4xl font-bold text-jade tracking-wider mb-2">
        舌脉诊标准图谱
      </h2>
      <p class="text-bronze text-sm max-w-md mx-auto leading-relaxed">
        基于《中医药诊断词汇》国家标准 · 系统整理常见舌象与脉象的标准化描述
      </p>
      <div class="mt-4 w-16 h-0.5 bg-bamboo/50 mx-auto rounded-full"></div>
    </div>

    <!-- Search -->
    <SearchBar />

    <!-- Category tabs -->
    <CategoryTabs />

    <!-- Results count -->
    <div class="text-center text-xs text-ink-400 mb-4">
      共 {{ store.filteredStandards.length }} 条标准
    </div>

    <!-- Card grid: 1 col mobile, 2 col tablet, 3 col desktop -->
    <div
      v-if="store.filteredStandards.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <TermCard
        v-for="term in store.filteredStandards"
        :key="term.id"
        :term="term"
      />
    </div>

    <!-- Empty state -->
    <div
      v-else
      class="text-center py-16"
    >
      <div class="text-5xl mb-4 opacity-30">☰</div>
      <p class="text-ink-400 text-lg mb-2">未找到匹配的标准</p>
      <p class="text-ink-300 text-sm">试试其他关键词或分类</p>
    </div>
  </div>
</template>
