<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTcmStore } from '../stores/tcmStore'
import { getCategoryLabel, getSubcategorySymbol } from '../utils/helpers'

const route = useRoute()
const router = useRouter()
const store = useTcmStore()

const term = computed(() => store.getTermById(route.params.id))
const notFound = ref(false)

onMounted(() => {
  if (!term.value) {
    notFound.value = true
  }
})

function goBack() {
  router.push({ name: 'home' })
}
</script>

<template>
  <div class="max-w-3xl mx-auto py-4">
    <!-- Back button -->
    <button
      @click="goBack"
      class="flex items-center gap-1 text-ink-400 hover:text-jade transition-colors mb-6 group"
    >
      <span class="group-hover:-translate-x-1 transition-transform">←</span>
      <span class="text-sm">返回列表</span>
    </button>

    <!-- Not found -->
    <div v-if="notFound" class="text-center py-16">
      <div class="text-5xl mb-4 opacity-30">☰</div>
      <p class="text-ink-400 text-lg mb-2">未找到该标准</p>
      <button @click="goBack" class="text-sm text-bronze hover:text-jade underline">返回首页</button>
    </div>

    <!-- Detail card -->
    <div v-else-if="term" class="bg-paper/80 rounded-xl border border-bamboo/30 p-6 md:p-8 shadow-sm">
      <!-- Header -->
      <div class="flex items-center gap-3 mb-4">
        <span class="text-3xl">{{ getSubcategorySymbol(term.subcategory) }}</span>
        <div>
          <div class="flex items-center gap-2">
            <span class="text-xs px-2 py-0.5 rounded-full"
              :class="term.category === 'tongue'
                ? 'bg-jade/10 text-jade'
                : 'bg-bronze/10 text-bronze'"
            >
              {{ getCategoryLabel(term.category) }}
            </span>
            <span class="text-xs text-ink-400">/ {{ term.subcategory }}</span>
          </div>
          <h1 class="text-2xl md:text-3xl font-bold text-jade mt-1">{{ term.name }}</h1>
          <p class="text-base text-bronze italic mt-1">{{ term.pinyin }}</p>
        </div>
      </div>

      <!-- Decorative divider -->
      <div class="w-full h-px bg-gradient-to-r from-transparent via-bamboo/50 to-transparent my-6"></div>

      <!-- Description -->
      <div class="mb-6">
        <h2 class="text-sm font-semibold text-ink-600 mb-3 tracking-widest">标准描述</h2>
        <p class="text-ink-700 leading-relaxed">{{ term.fullDescription }}</p>
      </div>

      <!-- Simple description -->
      <div class="mb-6 bg-ink-50/50 rounded-lg p-4 border border-bamboo/20">
        <h2 class="text-sm font-semibold text-ink-600 mb-2 tracking-widest">简要概述</h2>
        <p class="text-ink-500 text-sm">{{ term.simpleDescription }}</p>
      </div>

      <!-- Characteristics -->
      <div class="mb-6">
        <h2 class="text-sm font-semibold text-ink-600 mb-3 tracking-widest">特征</h2>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="char in term.characteristics"
            :key="char"
            class="px-3 py-1 bg-bamboo/20 text-ink-600 rounded-full text-sm"
          >
            {{ char }}
          </span>
        </div>
      </div>

      <!-- Image hint -->
      <div v-if="term.imageHint" class="mb-6">
        <h2 class="text-sm font-semibold text-ink-600 mb-3 tracking-widest">图示提示</h2>
        <div class="bg-jade/5 rounded-lg p-6 text-center border border-dashed border-bamboo/30">
          <div class="text-4xl mb-3 opacity-40">🖌</div>
          <p class="text-ink-500 italic">「{{ term.imageHint }}」</p>
        </div>
      </div>

      <!-- Source -->
      <div class="pt-4 border-t border-bamboo/20">
        <div class="flex items-start gap-2">
          <span class="text-ink-400 text-sm mt-0.5">📖</span>
          <div>
            <p class="text-xs text-ink-500 font-medium">标准来源</p>
            <p class="text-xs text-ink-400 mt-0.5">{{ term.standardSource }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
