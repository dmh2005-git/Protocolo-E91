<script setup lang="ts">
// Tasa de clave frente al error Q: Shor-Preskill y la cota de Acin et al.
import { computed } from 'vue'
import { compartido } from './compartido'
const props = defineProps<{ step: number }>()
const [q, ponerQ] = compartido('q', 0.05)
const h = (p: number) => p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p)
const S = (e: number) => 2 * Math.SQRT2 * (1 - 2 * e)
const sp = (e: number) => 1 - 2 * h(e)
const di = (e: number) => S(e) <= 2 ? -1 : 1 - h(e) - h((1 + Math.sqrt((S(e) / 2) ** 2 - 1)) / 2)
const QMAX = .16, X0 = 90, X1 = 640, Y0 = 460, Y1 = 150
const px = (e: number) => X0 + (X1 - X0) * e / QMAX
const py = (r: number) => Y0 - (Y0 - Y1) * r
// cada curva termina en su corte con el eje
const curva = (f: (e: number) => number) => {
  const p: string[] = []
  let e = 0
  for (; e <= QMAX && f(e) > 0; e += .0005) p.push(`${px(e)},${py(f(e))}`)
  p.push(`${px(e)},${py(0)}`)
  return p.join(' ')
}
const cSP = curva(sp), cDI = curva(di)
const bell = (1 - 1 / Math.SQRT2) / 2
let corte = 0
while (di(corte) > 0) corte += .0001
const num = (x: number, d = 2) => x.toFixed(d).replace('.', ',')
const pct = (x: number) => num(100 * x, 1) + '\u00a0%'
const tasa = (r: number) => r > 0 ? num(r) : '0'
const pulsar = (ev: MouseEvent) => {
  const caja = (ev.currentTarget as SVGRectElement).getBoundingClientRect()
  ponerQ(Math.max(0, Math.min(QMAX, (ev.clientX - caja.left) / caja.width * QMAX)))
}
const punto = computed(() => ({ left: px(q.value) - 11 + 'px', top: py(Math.max(0, (props.step < 1 ? sp : di)(q.value))) - 11 + 'px' }))
</script>
<template>
  <div class="lienzo">
    <svg viewBox="0 0 980 552">
      <rect :x="px(corte)" :y="Y1" :width="px(bell) - px(corte)" :height="Y0 - Y1" class="zona aparece" :class="{ no: step < 2 }" />
      <line :x1="X0" :y1="Y0" :x2="X1" :y2="Y0" class="eje" />
      <line :x1="X0" :y1="Y0" :x2="X0" :y2="Y1" class="eje" />
      <polyline :points="cSP" class="sp" />
      <polyline :points="cDI" class="di aparece" :class="{ no: step < 1 }" />
      <line :x1="px(q)" :y1="Y0" :x2="px(q)" :y2="Y1" class="guia" />
      <text :x="X0 - 14" :y="py(1) + 6" text-anchor="end">1</text>
      <text :x="X0 - 14" :y="Y0 + 6" text-anchor="end">0</text>
      <text :x="X0" :y="Y1 - 22">bits de clave por bit cribado</text>
      <text v-for="e in [0, .05, .1]" :key="e" :x="px(e)" :y="Y0 + 28" text-anchor="middle">{{ e * 100 }} %</text>
      <text :x="X1" :y="Y0 + 28" text-anchor="end">error Q</text>
      <text :x="px(.018)" :y="py(.9)">con confianza (BB84)<tspan :x="px(.018)" dy="23">Shor–Preskill 2000</tspan></text>
      <text :x="px(.003)" :y="py(.2)" class="aviso aparece" :class="{ no: step < 1 }">sin confiar<tspan :x="px(.003)" dy="23">Acín et al. 2007</tspan></text>
      <text :x="(px(corte) + px(bell)) / 2" :y="py(.5)" text-anchor="middle" class="aviso aparece" :class="{ no: step < 2 }">
        <tspan :x="(px(corte) + px(bell)) / 2">viola Bell,</tspan>
        <tspan :x="(px(corte) + px(bell)) / 2" dy="26">sin clave</tspan>
        <tspan :x="(px(corte) + px(bell)) / 2" dy="26">garantizada</tspan>
      </text>
      <rect :x="X0" :y="Y1" :width="X1 - X0" :height="Y0 - Y1" fill="transparent" class="tocar" @mousedown.prevent="pulsar" />
    </svg>
    <div class="q marca" :style="punto" />
    <div class="abs cond">Q: error de la clave (QBER) · ruido despolarizante<span class="aparece" :class="{ no: step < 1 }"> · Acín: ataques colectivos, asintótico, sin fugas, medidas libres</span></div>
    <div class="abs panel">
      <div class="cifra">{{ num(S(q)) }}</div>
      <div class="suave">valor de |S| con Q = {{ pct(q) }}</div>
      <div class="aparece" :class="{ no: step < 1 }">
        <div class="cifra mal">{{ tasa(di(q)) }}</div>
        <div class="suave">clave garantizada sin confiar en los dispositivos</div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.lienzo svg text { font-size: 19px; paint-order: stroke; stroke: var(--bg); stroke-width: 7px; }
.lienzo svg text.aviso { stroke: none; }
.eje { stroke: var(--suave); stroke-width: 3; }
.sp { fill: none; stroke: var(--fg); stroke-width: 5; stroke-dasharray: 13 8; }
.di { fill: none; stroke: var(--err); stroke-width: 6; }
.guia { stroke: var(--beige); stroke-width: 3; }
.zona { fill: var(--beige); }
.lienzo svg text.aviso { fill: var(--err); font-weight: 700; }
.marca { width: 22px; height: 22px; view-transition-name: marca; transition: top .6s cubic-bezier(.65,0,.25,1); }
.cond { left: 70px; top: 508px; font-size: 17px; color: var(--suave); }
.panel { left: 700px; top: 160px; width: 220px; font-size: 20px; line-height: 1.3; }
.cifra { font-size: calc(72px * var(--esc)); font-weight: 700; line-height: 1.1; margin-top: 18px; font-variant-numeric: tabular-nums; }
</style>
