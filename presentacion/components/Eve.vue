<script setup lang="ts">
// Entrada: la columna de S se tumba (gira) hasta ser la escala horizontal
import { computed } from 'vue'
import { disco, useEntrada } from './compartido'
const props = defineProps<{ step: number }>()
const S = computed(() => props.step >= 2 ? Math.SQRT2 : 2 * Math.SQRT2)
const px = (v: number) => 140 + 240 * v
const t = useEntrada(1100, 150)
// centro, largo, grosor y giro: de la columna de la diapositiva anterior a la barra tumbada
const barra = computed(() => {
  const f = t.value < .5 ? 4 * t.value ** 3 : 1 - (-2 * t.value + 2) ** 3 / 2
  const m = (a: number, b: number) => a + (b - a) * f
  const largo = 297 + (px(S.value) - px(0) - 297) * f ** 3, grueso = m(80, 44)
  const x = m(800, (px(0) + px(S.value)) / 2), y = m(311.5, 372)
  return { left: x - largo / 2 + 'px', top: y - grueso / 2 + 'px', width: largo + 'px', height: grueso + 'px',
    transform: `rotate(${m(-90, 0)}deg)`, transition: t.value < 1 ? 'none' : undefined }
})
</script>
<template>
  <div class="lienzo" :class="{ volando: t < 1 }">
    <div class="abs hilo" :class="{ roto: step >= 1 }" />
    <div class="q" :style="disco(170, 180, 100)">A</div>
    <div class="q" :style="disco(810, 180, 100)">B</div>
    <div class="q roto aparece" :class="{ no: step < 1 }" :style="disco(490, 180, 100)">Eve</div>
    <div class="abs barra" :style="barra" />
    <div class="abs bell" :style="{ left: px(2) - 3 + 'px' }" />
    <div class="q marca oculta" :style="{ left: px(S) - 22 + 'px' }" />
    <div class="abs eje" style="left: 140px">0</div>
    <div class="abs eje" :style="{ left: px(2) - 100 + 'px', width: '200px', textAlign: 'center' }">límite de Bell: 2</div>
    <div class="abs cifra" :class="{ mal: step >= 2 }">|S| = {{ step >= 2 ? '1,41' : '2,83' }}</div>
    <div :key="step" class="centro frase entra">{{ ['sin espía: las correlaciones del singlete', 'para leer la clave, Eve tiene que medir', 'se descarta la clave'][step] }}</div>
  </div>
</template>
<style scoped>
.hilo { left: 220px; width: 540px; top: 177px; height: 6px; background: var(--fg); }
.hilo.roto { background: repeating-linear-gradient(90deg, var(--err) 0 14px, transparent 14px 28px); }
.barra { background: var(--err); transition: width .9s cubic-bezier(.65,0,.25,1), left .9s cubic-bezier(.65,0,.25,1); }
.bell { top: 330px; width: 6px; height: 84px; background: var(--fg); }
.marca { top: 350px; width: 44px; height: 44px; view-transition-name: marca; }
.eje { top: 420px; font-size: 20px; color: var(--suave); }
.cifra { left: 140px; top: 262px; font-size: 56px; font-weight: 700; line-height: 1.2; }
.frase { top: 470px; font-size: 26px; }
</style>
