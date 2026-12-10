<script setup lang="ts">
import { disco } from './compartido'
</script>
<template>
  <div class="lienzo">
    <div class="q" :style="disco(790, 276, 380)"><span>Ψ<sup>−</sup></span></div>
    <div class="abs asignatura">Cuántica · El protocolo E91</div>
    <div class="abs pregunta">¿Puede la física<br><em>delatar</em><br>a un espía?</div>
    <div class="abs autores">David Martínez Heredero y Álvaro Justo Benito</div>
  </div>
</template>
<style scoped>
.asignatura { left: 74px; top: 46px; font-size: 20px; color: var(--suave); }
.pregunta { left: 70px; top: 128px; font-size: calc(64px * var(--esc)); line-height: 1.08; font-weight: 700; letter-spacing: -.03em; }
.autores { left: 74px; top: 436px; font-size: 22px; color: var(--suave); }
</style>
