import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { tcmStandards } from '../data/tcmStandards'

export const useTcmStore = defineStore('tcm', () => {
  // State
  const allStandards = ref(tcmStandards)
  const searchQuery = ref('')
  const activeCategory = ref('all') // 'all', 'tongue', 'pulse'
  const selectedTerm = ref(null)

  // Getters
  const filteredStandards = computed(() => {
    let results = allStandards.value

    // Filter by category
    if (activeCategory.value !== 'all') {
      results = results.filter(item => item.category === activeCategory.value)
    }

    // Filter by search query
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.trim().toLowerCase()
      results = results.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.pinyin.toLowerCase().includes(query) ||
        item.simpleDescription.toLowerCase().includes(query) ||
        item.subcategory.toLowerCase().includes(query)
      )
    }

    return results
  })

  const categoryCounts = computed(() => {
    const total = allStandards.value.length
    const tongue = allStandards.value.filter(item => item.category === 'tongue').length
    const pulse = allStandards.value.filter(item => item.category === 'pulse').length
    return { total, tongue, pulse }
  })

  // Actions
  function setSearchQuery(query) {
    searchQuery.value = query
  }

  function setActiveCategory(category) {
    activeCategory.value = category
  }

  function selectTerm(term) {
    selectedTerm.value = term
  }

  function clearSelection() {
    selectedTerm.value = null
  }

  function getTermById(id) {
    return allStandards.value.find(item => item.id === id) || null
  }

  return {
    allStandards,
    searchQuery,
    activeCategory,
    selectedTerm,
    filteredStandards,
    categoryCounts,
    setSearchQuery,
    setActiveCategory,
    selectTerm,
    clearSelection,
    getTermById
  }
})
