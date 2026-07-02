/**
 * TCM Visual Standard - Utility Helpers
 *
 * Common utility functions for the TCM diagnosis visualization app.
 */

/**
 * Highlight pinyin text - wrap pinyin in a styled span
 * @param {string} text - text that may contain pinyin in parentheses
 * @returns {string} HTML string with highlighted pinyin
 */
export function highlightPinyin(text) {
  if (!text) return ''
  return text.replace(
    /（([^）]+)）/g,
    '<span class="text-bronze text-sm">（$1）</span>'
  )
}

/**
 * Truncate text to specified length
 * @param {string} text - text to truncate
 * @param {number} maxLength - maximum length
 * @returns {string} truncated text with ellipsis
 */
export function truncateText(text, maxLength = 80) {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

/**
 * Get category label in Chinese
 * @param {string} category - 'tongue' or 'pulse'
 * @returns {string} Chinese label
 */
export function getCategoryLabel(category) {
  const map = {
    tongue: '舌象',
    pulse: '脉象'
  }
  return map[category] || category
}

/**
 * Get subcategory icon/symbol
 * @param {string} subcategory
 * @returns {string} Unicode symbol
 */
export function getSubcategorySymbol(subcategory) {
  const symbols = {
    '舌色': '❀',
    '舌形': '◈',
    '苔色': '◆',
    '苔质': '◇',
    '苔润': '○',
    '浮脉类': '☯',
    '沉脉类': '☰',
    '迟脉类': '☷',
    '数脉类': '☳',
    '虚脉类': '☵',
    '实脉类': '☲'
  }
  return symbols[subcategory] || '❀'
}

/**
 * Debounce a function call
 * @param {Function} fn - function to debounce
 * @param {number} delay - delay in milliseconds
 * @returns {Function} debounced function
 */
export function debounce(fn, delay = 300) {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
      timer = null
    }, delay)
  }
}

/**
 * Generate a unique ID for UI elements
 * @param {string} prefix - optional prefix
 * @returns {string} unique ID
 */
export function generateId(prefix = 'tcm') {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 8)
  return `${prefix}-${timestamp}-${random}`
}

/**
 * Class name merge utility (simplified clsx)
 * @param  {...(string|Object|null|undefined)} args
 * @returns {string} merged class string
 */
export function cn(...args) {
  const classes = []
  for (const arg of args) {
    if (!arg) continue
    if (typeof arg === 'string') {
      classes.push(arg)
    } else if (typeof arg === 'object') {
      for (const [key, value] of Object.entries(arg)) {
        if (value) classes.push(key)
      }
    }
  }
  return classes.join(' ')
}

/**
 * Format entry ID for display
 * @param {string} id - e.g. 'tongue-01'
 * @returns {string} formatted ID
 */
export function formatEntryId(id) {
  if (!id) return ''
  const parts = id.split('-')
  if (parts.length === 2) {
    const num = parts[1]
    return `#${num}`
  }
  return id
}

/**
 * Get text color class for a given subcategory
 * @param {string} subcategory
 * @returns {string} Tailwind text color class
 */
export function getSubcategoryColor(subcategory) {
  const colors = {
    '舌色': 'text-red-600',
    '舌形': 'text-purple-600',
    '苔色': 'text-yellow-700',
    '苔质': 'text-green-600',
    '苔润': 'text-blue-500',
    '浮脉类': 'text-amber-600',
    '沉脉类': 'text-indigo-600',
    '迟脉类': 'text-slate-600',
    '数脉类': 'text-orange-600',
    '虚脉类': 'text-gray-500',
    '实脉类': 'text-rose-600'
  }
  return colors[subcategory] || 'text-gray-700'
}

/**
 * Check if a string contains Chinese characters
 * @param {string} str
 * @returns {boolean}
 */
export function hasChinese(str) {
  if (!str) return false
  return /[一-鿿㐀-䶿]/.test(str)
}

/**
 * Safe JSON parse with fallback
 * @param {string} str - JSON string
 * @param {*} fallback - fallback value
 * @returns {*} parsed object or fallback
 */
export function safeJsonParse(str, fallback = null) {
  try {
    return JSON.parse(str)
  } catch {
    return fallback
  }
}

export default {
  highlightPinyin,
  truncateText,
  getCategoryLabel,
  getSubcategorySymbol,
  debounce,
  generateId,
  cn,
  formatEntryId,
  getSubcategoryColor,
  hasChinese,
  safeJsonParse
}
