export default () => {
  // Paleta: carbon, lima, cobalto, pino, lila o vino
  document.documentElement.dataset.paleta = import.meta.env.VITE_PALETA?.trim() || 'cobalto'
  if (typeof location !== 'undefined' && location.href.includes('print'))
    document.documentElement.classList.add('quieto')
}
