<script setup>
import { useRouter } from 'vue-router'
import { getCategoryLabel, getSubcategorySymbol, truncateText } from '../utils/helpers'

const props = defineProps({
  term: {
    type: Object,
    required: true
  }
})

const router = useRouter()

function goToDetail() {
  router.push({ name: 'detail', params: { id: props.term.id } })
}
</script>

<template>
  <div
    @click="goToDetail"
    class="ink-border bg-paper/70 backdrop-blur-sm p-5 cursor-pointer group hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
  >
    <!-- 分类标记 -->
    <div class="flex items-center justify-between mb-3">
      <span class="text-xs px-2 py-0.5 rounded-full"
        :class="term.category === 'tongue'
          ? 'bg-jade/10 text-jade'
          : 'bg-bronze/10 text-bronze'"
      >
        {{ getCategoryLabel(term.category) }}
      </span>
      <span class="text-lg opacity-50 group-hover:opacity-80 transition-opacity">
        {{ getSubcategorySymbol(term.subcategory) }}
      </span>
    </div>

    <!-- 术语名称 -->
    <h3 class="text-lg font-bold text-jade mb-1">{{ term.name }}</h3>

    <!-- 拼音 -->
    <p class="text-sm text-bronze mb-2 italic">{{ term.pinyin }}</p>

    <!-- 简短描述 -->
    <p class="text-sm text-ink-500 leading-relaxed">
      {{ truncateText(term.simpleDescription, 60) }}
    </p>

    <!-- 特征标签 -->
    <div class="flex flex-wrap gap-1.5 mt-3">
      <span
        v-for="char in term.characteristics.slice(0, 3)"
        :key="char"
        class="text-xs px-2 py-0.5 bg-bamboo/20 text-ink-600 rounded"
      >
        {{ char }}
      </span>
    </div>
  </div>
</template>
