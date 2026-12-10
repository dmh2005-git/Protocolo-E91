<script setup lang="ts">
import { computed } from 'vue'
import { compartido, disco } from './compartido'
const [a, ponerA] = compartido('a', 0)
const [b, ponerB] = compartido('b', 45)
const theta = computed(() => Math.abs(a.value - b.value))
const E = computed(() => {
  const v = -Math.cos(theta.value * Math.PI / 180)
  return (v > 1e-9 ? '+' : v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(2).replace('.', ',')
})
const lados = computed(() => [
  { nombre: 'Alice', vt: 'a', x: 190, valor: a.value, opciones: [0, 45, 90], poner: ponerA },
  { nombre: 'Bob', vt: 'b', x: 790, valor: b.value, opciones: [45, 90, 135], poner: ponerB },
])
</script>
<template>
  <div class="lienzo">
    <template v-for="l in lados" :key="l.nombre">
      <div class="q" :style="disco(l.x, 255, 220, l.vt)">
        <div class="aguja" :style="{ transform: `rotate(${l.valor}deg)` }" />
      </div>
      <div class="abs opciones" :style="{ left: l.x - 150 + 'px' }">
        <span v-for="o in l.opciones" :key="o" class="tocar" :class="{ mal: o === l.valor }" @mousedown.prevent="l.poner(o)">{{ o }}°</span>
      </div>
      <div class="abs rotulo" :style="{ left: l.x - 80 + 'px' }">{{ l.nombre }}</div>
    </template>
    <div class="centro theta suave tarde">diferencia θ = {{ theta }}°</div>
    <div class="centro cifra tarde">{{ E }}</div>
    <div class="centro suave etiqueta tarde">correlación E = −cos θ</div>
  </div>
</template>
<style scoped>
.aguja { position: absolute; left: calc(50% - 5px); top: 8%; width: 10px; height: 42%; border-radius: 5px; background: var(--bg); transform-origin: 50% 100%; transition: transform .6s cubic-bezier(.65,0,.25,1); }
.q { display: block; }
.opciones { top: 390px; width: 300px; display: flex; justify-content: center; gap: 34px; font-size: 32px; font-weight: 700; }
.rotulo { top: 444px; width: 160px; text-align: center; font-size: 24px; color: var(--suave); }
.theta { top: 178px; font-size: 24px; }
.cifra { top: 218px; font-size: 80px; font-weight: 700; line-height: 1.2; font-variant-numeric: tabular-nums; }
.etiqueta { top: 322px; font-size: 22px; }
</style>
