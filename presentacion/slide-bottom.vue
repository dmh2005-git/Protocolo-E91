<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'
const { slides } = useNav()
const total = computed(() => slides.value.filter(s => !s.meta.slide.frontmatter.reserva).length)
</script>
<template>
  <div v-if="$page > 1" class="numero">{{ $frontmatter.reserva ? 'R' + ($page - total) : $page + ' / ' + total }}</div>
</template>
<style scoped>
.numero { position: absolute; right: 24px; bottom: 12px; font: 18px "Segoe UI", sans-serif; color: #fff; mix-blend-mode: difference; opacity: .75; }
</style>
