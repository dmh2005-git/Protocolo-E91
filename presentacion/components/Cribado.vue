<script setup lang="ts">
// El par recorre el cable (medir, anunciar, separar) y las 9 combinaciones se reparten
import { disco } from './compartido'
defineProps<{ step: number }>()
const pasos = [{ x: 190, t: 'miden al azar' }, { x: 490, t: 'anuncian solo los ángulos' }, { x: 790, t: 'separan' }]
const A = [0, 45, 90], B = [45, 90, 135]
const tipo = (a: number, b: number) => a === b ? 'clave' : a !== 45 && b !== 90 ? 'test' : 'nada'
let n = 0
const celdas = A.flatMap((a, i) => B.map((b, j) => {
  const k = tipo(a, b)
  return { a, b, k, x: 250 + j * 82, y: 312 + i * 70, vt: k === 'test' ? 't' + n++ : undefined }
}))
</script>
<template>
  <div class="lienzo">
    <svg viewBox="0 0 980 552">
      <line x1="190" y1="150" x2="790" y2="150" class="cable" />
      <line x1="190" y1="150" :x2="pasos[Math.min(2, Math.max(0, step - 1))].x" y2="150" class="hecho" />
      <circle v-for="(p, i) in pasos" :key="i" :cx="p.x" cy="150" r="12" :class="step > i ? 'on' : 'off'" />
      <text v-for="(p, i) in pasos" :key="p.t" :x="p.x" y="194" text-anchor="middle" class="aparece" :class="{ no: step <= i }">{{ p.t }}</text>
      <g class="aparece" :class="{ no: step < 3 }">
        <text v-for="(b, j) in B" :key="b" :x="250 + j * 82" y="268" text-anchor="middle">{{ b }}°</text>
        <text v-for="(a, i) in A" :key="a" x="190" :y="319 + i * 70" text-anchor="end">{{ a }}°</text>
        <text x="332" y="242" text-anchor="middle">Bob</text>
        <text x="100" y="389">Alice</text>
      </g>
    </svg>
    <div class="par" :style="{ left: (step ? pasos[Math.min(step, 3) - 1].x : 190) - 30 + 'px' }"><i style="view-transition-name: a" /><i style="view-transition-name: b" /></div>
    <div v-for="c in celdas" :key="c.a + '-' + c.b" class="q celda" :class="step >= 3 ? c.k : 'nada'" :style="disco(c.x, c.y, 50, c.vt)" />
    <div class="abs despues aparece" :class="{ no: step < 4 }">Después: <em>muestra de la clave → error Q</em> · corregir errores · amplificar privacidad</div>
    <div class="abs leyenda aparece" :class="{ no: step < 3 }">
      <div><b>2</b> mismo ángulo → <em>clave</em></div>
      <div><b>4</b> cruzados → test CHSH</div>
      <div class="suave"><b>3</b> se descartan</div>
    </div>
  </div>
</template>
<style scoped>
.cable { stroke: var(--beige); stroke-width: 6; }
.hecho { stroke: var(--fg); stroke-width: 6; transition: all .7s; }
.on { fill: var(--fg); }
.off { fill: var(--beige); }
.lienzo svg text { font-size: 21px; }
.par { position: absolute; top: 108px; width: 60px; display: flex; justify-content: space-between; transition: left .7s cubic-bezier(.65,0,.25,1); }
.par i { width: 24px; height: 24px; border-radius: 50%; background: var(--err); }
.celda.nada { background: var(--beige); }
.celda.clave { background: var(--err); }
.celda.test { background: var(--fg); }
.despues { left: 70px; top: 503px; font-size: 20px; }
.leyenda { left: 540px; top: 292px; font-size: 28px; display: grid; gap: 14px; }
.leyenda b { display: inline-block; width: 38px; font-size: 40px; }
</style>
