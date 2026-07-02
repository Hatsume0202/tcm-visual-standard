# TCM Visual Standard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Build a TCM (Traditional Chinese Medicine) visual standard browser with Vue 3 + Tailwind CSS v4, featuring tongue/pulse diagnosis data in Chinese ink-wash painting style UI.

**Architecture:** Classic SPA with Vue Router (hash mode or base path /tcm-visual-standard/), Pinia store for state management, component-based UI with modal detail view. Tailwind CSS v4 for styling with custom theme colors.

**Tech Stack:** Vue 3 (Composition API + `<script setup>`), Vue Router 4, Pinia 3, Tailwind CSS 4, Vite 8

## Global Constraints

- Base path: `/tcm-visual-standard/`
- Color palette: #2d4a3e (墨绿), #8b7355 (古铜), #f5efe0 (宣纸白), #c9b99a (竹简黄), #1a2c24 (深墨绿)
- Font: system-ui fallback with serif/songti preference
- Responsive: 1 col mobile, 2 col tablet (≥768px), 3 col desktop (≥1024px)
- No external CSS framework beyond Tailwind v4
- All Chinese text in the content domain (TCM terms)

---
