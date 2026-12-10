<script setup lang="ts">
// Correlacion frente al angulo: un modelo local sencillo (recta) y la cuantica (coseno)
defineProps<{ step: number }>()
const px = (g: number) => 110 + 560 * g / 180
const py = (e: number) => 300 - 150 * e
const pts = (f: (g: number) => number) => Array.from({ length: 181 }, (_, g) => `${px(g)},${py(f(g))}`).join(' ')
const recta = pts(g => -1 + g / 90)
const coseno = pts(g => -Math.cos(g * Math.PI / 180))
const punto = (g: number, e: number) => ({ left: px(g) - 12 + 'px', top: py(e) - 12 + 'px' })
</script>
<template>
  <div class="lienzo">
    <svg viewBox="0 0 980 552">
      <line :x1="px(0)" :y1="py(0)" :x2="px(180)" :y2="py(0)" class="eje" />
      <line :x1="px(0)" :y1="py(-1)" :x2="px(0)" :y2="py(1)" class="eje" />
      <polyline :points="recta" class="local aparece" :class="{ no: step < 1 }" />
      <polyline :points="coseno" class="cuant aparece" :class="{ no: step < 2 }" />
      <g class="aparece" :class="{ no: step < 3 }">
        <line v-for="g in [45, 135]" :key="g" :x1="px(g)" :y1="py(-1 + g / 90)" :x2="px(g)" :y2="py(-Math.cos(g * Math.PI / 180))" class="hueco" />
      </g>
      <text :x="px(0) - 14" :y="py(1) + 6" text-anchor="end">+1</text>
      <text :x="px(0) - 14" :y="py(0) + 6" text-anchor="end">0</text>
      <text :x="px(0) - 14" :y="py(-1) + 6" text-anchor="end">−1</text>
      <text :x="px(0)" :y="py(1) - 20">correlación</text>
      <text v-for="g in [45, 90, 135, 180]" :key="g" :x="px(g)" :y="py(0) + 30" text-anchor="middle">{{ g }}°</text>
    </svg>
    <div class="q marca" :style="[punto(45, -.5), { viewTransitionName: 'a' }]" />
    <div class="q marca" :style="[punto(135, .5), { viewTransitionName: 'b' }]" />
    <div v-for="g in [45, 135]" :key="g" class="q marca roto aparece" :class="{ no: step < 2 }" :style="punto(g, -Math.cos(g * Math.PI / 180))" />
    <div class="abs panel">
      <div class="aparece" :class="{ no: step < 1 }">— — instrucciones previas<br><span class="suave">un modelo local sencillo</span></div>
      <div class="aparece mal" :class="{ no: step < 2 }">—— mecánica cuántica<br>E = −cos θ<br><span class="suave">θ: ángulo entre las medidas</span></div>
      <div class="aparece" :class="{ no: step < 3 }"><div class="cifra">−0,50</div>frente a <span class="mal">−0,71</span> a 45°</div>
    </div>
  </div>
</template>
<style scoped>
.eje { stroke: var(--suave); stroke-width: 3; }
.local { fill: none; stroke: var(--fg); stroke-width: 5; stroke-dasharray: 13 8; }
.cuant { fill: none; stroke: var(--err); stroke-width: 6; }
.hueco { stroke: var(--fg); stroke-width: 6; }
.lienzo svg text { font-size: 19px; }
.marca { width: 24px; height: 24px; }
.panel { left: 700px; top: 150px; width: 265px; font-size: 21px; line-height: 1.4; display: grid; gap: 34px; }
.cifra { font-size: 56px; font-weight: 700; line-height: 1.1; }
</style>
