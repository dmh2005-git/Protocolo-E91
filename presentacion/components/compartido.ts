import { ref, onUnmounted } from 'vue'
import { onSlideEnter, onSlideLeave, useNav } from '@slidev/client'

// Estado compartido entre la ventana del proyector y la del orador
export function compartido<T>(clave: string, inicial: T) {
  const valor = ref(inicial) as any
  const canal = new BroadcastChannel('e91-' + clave)
  canal.onmessage = e => (valor.value = e.data)
  onUnmounted(() => canal.close())
  const poner = (v: T) => { valor.value = v; canal.postMessage(v) }
  return [valor, poner] as const
}

// Disco de diámetro d centrado en (x, y); con nombre, viaja entre diapositivas
export const disco = (x: number, y: number, d: number, nombre?: string) => ({
  left: `calc(${x}px - ${d / 2}px * var(--esc))`, top: `calc(${y}px - ${d / 2}px * var(--esc))`,
  width: `calc(${d}px * var(--esc))`, height: `calc(${d}px * var(--esc))`, fontSize: `calc(${d * 0.36}px * var(--esc))`,
  viewTransitionName: nombre ?? 'none',
})

// Progreso de la transicion de entrada: de 0 a 1 al llegar hacia delante; 1 en reposo
export function useEntrada(ms = 1400, espera = 200) {
  const t = ref(1)
  const { navDirection } = useNav()
  let anim = 0
  const parar = () => { cancelAnimationFrame(anim); t.value = 1 }
  onSlideEnter(() => {
    if (navDirection.value <= 0 || location.href.includes('print')) return
    t.value = 0
    let t0 = 0
    const paso = (ahora: number) => {
      t0 ||= ahora
      t.value = Math.min(1, Math.max(0, (ahora - t0 - espera) / ms))
      if (t.value < 1) anim = requestAnimationFrame(paso)
    }
    anim = requestAnimationFrame(paso)
  })
  onSlideLeave(parar)
  return t
}
