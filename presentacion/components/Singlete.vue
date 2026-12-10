<script setup lang="ts">
import { disco } from './compartido'
import Ecuacion from './Ecuacion.vue'
defineProps<{ step: number }>()
const resultados = ['A = ?     B = ?', 'A = +1    B = −1', 'A = −1    B = +1']
</script>
<template>
  <div class="lienzo">
    <div class="q" :style="disco(170, 290, 124, 'a')">A</div>
    <div class="q" :style="disco(810, 290, 124, 'b')">B</div>
    <div class="centro formula entra">|Ψ<sup>−</sup>⟩ = ( |0⟩|1⟩ − |1⟩|0⟩ ) / √2</div>
    <div class="centro resultado"><Ecuacion :texto="resultados[step]" /></div>
    <div class="abs rotulo" style="left: 90px">Alice</div>
    <div class="abs rotulo" style="left: 730px">Bob</div>
    <div class="centro pie aparece" :class="{ no: !step }">misma dirección de medida → resultados <em>opuestos</em></div>
  </div>
</template>
<style scoped>
.formula { top: 146px; font-size: 32px; color: var(--suave); }
.resultado { top: 262px; font-size: 44px; font-weight: 700; }
.rotulo { top: 372px; width: 160px; text-align: center; font-size: 24px; color: var(--suave); }
.pie { top: 446px; font-size: 26px; }
</style>
