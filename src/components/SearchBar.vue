<script setup>
import { useTcmStore } from '../stores/tcmStore'

const store = useTcmStore()

function clearSearch() {
  store.setSearchQuery('')
}
</script>

<template>
  <div class="relative w-full max-w-md mx-auto">
    <!-- Search icon -->
    <div class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
    <input
      v-model="store.searchQuery"
      type="text"
      placeholder="搜索舌象、脉象名称或拼音..."
      class="w-full pl-10 pr-10 py-2.5 bg-paper/80 border border-bamboo/40 rounded-lg text-jade placeholder:text-ink-300 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze/30 transition-all duration-300"
    />
    <!-- Clear button -->
    <button
      v-if="store.searchQuery"
      @click="clearSearch"
      class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-colors"
    >
      ✕
    </button>
  </div>
</template>
