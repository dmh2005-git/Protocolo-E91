<script setup lang="ts">
// Entrada: un portal se abre desde el punto de la grafica
import { computed } from 'vue'
import { useEntrada } from './compartido'
defineProps<{ step: number }>()
const t = useEntrada(900, 100)
const agujero = computed(() => {
  const r = 11 + 1100 * t.value ** 2, x = 262, y = 390
  return `M0 0H980V552H0Z M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
})
const ideas = [
  'La seguridad se apoya en la física, no en lo difícil de un cálculo',
  'Violar Bell es necesario; la clave la decide una tasa positiva',
  'Sin confiar en la fuente, con canal autenticado y sin fugas',
]
</script>
<template>
  <div class="lienzo">
    <div class="abs titular">Sí: la física delata al espía</div>
    <div class="abs micius">Micius, 2020: clave por entrelazamiento a <em>1.120 km</em> sin confiar en el satélite (sí en los detectores) · Yin et al., <i>Nature</i></div>
    <div v-for="(x, i) in ideas" :key="x" class="abs idea aparece" :class="{ no: step <= i }" :style="{ top: 222 + i * 70 + 'px' }"><b>{{ i + 1 }}</b>{{ x }}</div>
    <div class="abs limites">Retos: generar pares, pérdidas en fibra y eficiencia de los detectores</div>
    <svg v-if="t < 1" viewBox="0 0 980 552"><path :d="agujero" fill-rule="evenodd" style="fill: var(--fg)" /></svg>
  </div>
</template>
<style scoped>
.titular { left: 70px; top: 50px; font-size: 48px; font-weight: 700; letter-spacing: -.02em; }
.micius { left: 72px; top: 134px; width: 840px; font-size: 22px; color: var(--suave); }
.idea { left: 72px; font-size: 26px; display: flex; align-items: center; }
.idea b { width: 60px; font-size: 48px; color: var(--err); }
.limites { left: 72px; top: 474px; font-size: 20px; color: var(--suave); }
</style>
