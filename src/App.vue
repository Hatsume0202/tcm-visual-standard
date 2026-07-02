<script setup>
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navigation bar -->
    <header class="bg-jade/95 backdrop-blur-sm text-paper sticky top-0 z-40 shadow-md">
      <div class="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <router-link to="/" class="flex items-center gap-3 group">
          <span class="text-2xl group-hover:rotate-180 transition-transform duration-500">☯</span>
          <div>
            <h1 class="text-lg font-bold tracking-wider">中医舌脉诊标准图谱</h1>
            <p class="text-xs text-paper/60 hidden sm:block">TCM Visual Standard · 基于国家标准的中医诊断可视化参考</p>
          </div>
        </router-link>
      </div>
    </header>

    <!-- Main content -->
    <main class="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
      <router-view />
    </main>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>
