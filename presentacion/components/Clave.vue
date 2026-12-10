<script setup lang="ts">
// Entrada: el disco de la fuente se estira y se divide en Alice y Bob
import { computed } from 'vue'
import { disco, useEntrada } from './compartido'
defineProps<{ step: number }>()
const t = useEntrada(1400, 100)
const suave = (x: number) => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
const mezcla = (a: number, b: number, f: number) => a + (b - a) * f
const gotas = computed(() => {
  const f = suave(t.value)
  return [170, 810].map(x => ({ cx: mezcla(790, x, f), cy: mezcla(276, 250, f), r: mezcla(190, 62, Math.min(1, f * 1.5)) }))
})
const goma = computed(() => 18 * Math.sin(Math.PI * Math.min(1, t.value * 1.1)) + .1)
const frases = ['una clave común, sin que nadie la copie', 'la protege lo lento que es factorizar', 'Shor: un ordenador cuántico factoriza rápido', 'que la proteja la física, no un cálculo']
</script>
<template>
  <div class="lienzo" :class="{ volando: t < 1 }">
    <svg v-if="t < 1" viewBox="0 0 980 552">
      <filter id="gota-e91" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" :stdDeviation="goma" />
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
      </filter>
      <g filter="url(#gota-e91)"><circle v-for="(g, i) in gotas" :key="i" v-bind="g" style="fill: var(--fg)" /></g>
    </svg>
    <div class="q oculta" :style="disco(170, 250, 124, 'a')"><span>A</span></div>
    <div class="q oculta" :style="disco(810, 250, 124, 'b')"><span>B</span></div>
    <div class="abs rotulo oculta" style="left: 90px">Alice</div>
    <div class="abs rotulo oculta" style="left: 730px">Bob</div>
    <div class="centro numero oculta" :class="{ mal: step === 2 }">{{ step < 3 ? 'N = p × q' : 'E91' }}</div>
    <div :key="step" class="centro frase entra oculta">{{ frases[step] }}</div>
    <div class="centro protos aparece oculta" :class="{ no: step < 3 }">BB84 (1984) · <em>E91 (Ekert, 1991)</em></div>
  </div>
</template>
<style scoped>
.numero { top: 205px; font-size: 64px; font-weight: 700; line-height: 1.3; }
.rotulo { top: 332px; width: 160px; text-align: center; font-size: 24px; color: var(--suave); }
.frase { top: 396px; font-size: 28px; }
.protos { top: 456px; font-size: 22px; }
</style>
