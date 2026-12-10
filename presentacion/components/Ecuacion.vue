<script setup lang="ts">
// La ecuacion se reescribe sola: solo saltan los simbolos que cambian
import { computed, ref, watch } from 'vue'
const props = defineProps<{ texto: string; marca?: string }>()
const antes = ref(props.texto)
watch(() => props.texto, (_, viejo) => (antes.value = viejo))
const letras = computed(() => {
  let n = 0
  return [...props.texto].map((c, i) => {
    const v = [...antes.value][i] ?? c
    return { c, v, orden: v === c ? -1 : n++ }
  })
})
</script>
<template>
  <span class="ecuacion">
    <span v-for="(l, i) in letras" :key="i + l.c" class="letra" :class="{ cambia: l.orden >= 0, mal: l.c === marca }" :style="{ '--d': l.orden * .22 + 's' }">
      <span class="nueva">{{ l.c }}</span><span v-if="l.orden >= 0" class="vieja" aria-hidden="true">{{ l.v }}</span>
    </span>
  </span>
</template>
<style scoped>
.ecuacion { display: inline-block; white-space: pre; letter-spacing: -.02em; line-height: 1.2; }
.letra { display: inline-block; position: relative; }
.nueva { display: inline-block; }
.vieja { position: absolute; left: 0; top: 0; opacity: 0; }
.cambia .nueva { animation: llega .75s cubic-bezier(.3, 1.4, .5, 1) var(--d) both; }
.cambia .vieja { animation: sale .45s ease-in var(--d) both; }
@keyframes llega { 0% { transform: translateY(-.8em); opacity: 0; color: var(--err); } 55%, 70% { opacity: 1; color: var(--err); } 100% { transform: none; } }
@keyframes sale { from { opacity: 1; } to { opacity: 0; transform: translateY(.8em); } }
</style>
