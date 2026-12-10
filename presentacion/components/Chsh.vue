<script setup lang="ts">
// Los cuatro pares de test son los cuatro terminos de S
import { disco } from './compartido'
defineProps<{ step: number }>()
const terminos = [
  { s: '+', t: 'E(0°, 45°)', v: '−0,71' }, { s: '−', t: 'E(0°, 135°)', v: '+0,71' },
  { s: '+', t: 'E(90°, 45°)', v: '−0,71' }, { s: '+', t: 'E(90°, 135°)', v: '−0,71' },
]
</script>
<template>
  <div class="lienzo">
    <template v-for="(x, i) in terminos" :key="x.t">
      <div class="q" :style="[disco(96, 160 + i * 64, 40, 't' + i), { fontSize: '30px' }]">{{ x.s }}</div>
      <div class="abs termino tarde" :style="{ top: 143 + i * 64 + 'px' }">{{ x.t }}<span class="aparece valor" :class="{ no: step < 1 }">{{ x.v }}</span></div>
    </template>
    <div class="abs suma aparece" :class="{ no: step < 1 }">|S| = 2√2 ≈ <em>2,83</em></div>
    <div class="abs defS">S = suma de los cuatro términos, con su signo</div>
    <div class="abs barra local aparece" :class="{ no: step < 2 }" />
    <div class="abs barra cuant" />
    <div class="abs num" style="left: 610px; top: 188px" :class="{ oculto: step < 2 }">2</div>
    <div class="abs num mal" style="left: 760px; top: 104px">2√2</div>
    <div class="abs pie" style="left: 575px" :class="{ oculto: step < 2 }">realismo local</div>
    <div class="abs pie" style="left: 725px">cuántica</div>
  </div>
</template>
<style scoped>
.termino { left: 134px; width: 340px; font-size: 28px; }
.valor { position: absolute; right: 60px; font-weight: 700; }
.defS { left: 78px; top: 488px; font-size: 20px; color: var(--suave); }
.suma { left: 76px; top: 412px; font-size: 44px; font-weight: 700; }
.barra { width: 80px; bottom: 92px; }
.local { left: 610px; height: 210px; background: var(--beige); }
.cuant { left: 760px; height: 297px; background: var(--err); }
.num { width: 80px; text-align: center; font-size: 40px; font-weight: 700; }
.num.mal { margin-top: 3px; }
.pie { top: 470px; width: 150px; text-align: center; font-size: 20px; color: var(--suave); }
.oculto { opacity: 0; }
</style>
