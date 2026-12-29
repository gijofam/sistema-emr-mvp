import { useSyncExternalStore } from 'react'

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(listener) {
  motion.addEventListener('change', listener)
  return () => motion.removeEventListener('change', listener)
}

export function GarmentImage({ garment, line, lazy }) {
  const reduced = useSyncExternalStore(subscribe, () => motion.matches)
  return (
    <img
      src={reduced ? garment.still : garment.image}
      alt={`Polo ${garment.name} ${line.name}. ${line.logoPlacement}.`}
      width="309" height="309" loading={lazy ? 'lazy' : 'eager'} decoding="async"
    />
  )
}
