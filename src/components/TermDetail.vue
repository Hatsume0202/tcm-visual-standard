<script setup>
import { watch } from 'vue'
import { useTcmStore } from '../stores/tcmStore'
import { getCategoryLabel, getSubcategorySymbol } from '../utils/helpers'

const store = useTcmStore()
const term = store.selectedTerm

watch(() => store.selectedTerm, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

function close() {
  store.clearSelection()
  document.body.style.overflow = ''
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="store.selectedTerm"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        @click.self="close"
      >
        <Transition name="modal" appear>
          <div
            v-if="store.selectedTerm"
            class="bg-paper rounded-xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto relative"
          >
            <!-- Close button -->
            <button
              @click="close"
              class="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-jade/10 text-jade hover:bg-jade/20 transition-colors z-10"
            >
              ✕
            </button>

            <!-- Header -->
            <div class="p-6 pb-4 border-b border-bamboo/20">
              <div class="flex items-center gap-2 mb-2">
                <span class="text-2xl">{{ getSubcategorySymbol(term.subcategory) }}</span>
                <span class="text-xs px-2 py-0.5 rounded-full"
                  :class="term.category === 'tongue'
                    ? 'bg-jade/10 text-jade'
                    : 'bg-bronze/10 text-bronze'"
                >
                  {{ getCategoryLabel(term.category) }}
                </span>
                <span class="text-xs text-ink-400">/ {{ term.subcategory }}</span>
              </div>
              <h2 class="text-2xl font-bold text-jade">{{ term.name }}</h2>
              <p class="text-base text-bronze italic mt-1">{{ term.pinyin }}</p>
            </div>

            <!-- Body -->
            <div class="p-6 space-y-5">
              <!-- Description -->
              <div>
                <h3 class="text-sm font-semibold text-ink-600 mb-2 tracking-wider">标 准 描 述</h3>
                <p class="text-sm text-ink-700 leading-relaxed">{{ term.fullDescription }}</p>
              </div>

              <!-- Characteristics -->
              <div>
                <h3 class="text-sm font-semibold text-ink-600 mb-2 tracking-wider">特 征</h3>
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
              <div v-if="term.imageHint" class="bg-ink-50/50 rounded-lg p-4 border border-bamboo/20">
                <h3 class="text-sm font-semibold text-ink-600 mb-2 tracking-wider">图 示 提 示</h3>
                <p class="text-sm text-ink-500 italic">「{{ term.imageHint }}」</p>
              </div>

              <!-- Source -->
              <div class="pt-3 border-t border-bamboo/20">
                <div class="flex items-start gap-2">
                  <span class="text-ink-400 text-xs mt-0.5">📖</span>
                  <p class="text-xs text-ink-400 leading-relaxed">{{ term.standardSource }}</p>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
