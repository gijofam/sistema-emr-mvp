import quiebreRegular from '../assets/images/animaciones/regular/polo_quiebre_regular_animado_sin_fondo.gif'
import renacerRegular from '../assets/images/animaciones/regular/polo_renacer_regular_animado_sin_fondo.gif'
import evolucionRegular from '../assets/images/animaciones/regular/polo_evolucion_regular_animado_sin_fondo.gif'
import quiebreBoxy from '../assets/images/animaciones/boxy/polo_quiebre_boxy_animado_sin_fondo.gif'
import renacerBoxy from '../assets/images/animaciones/boxy/polo_renacer_boxy_animado_sin_fondo.gif'
import evolucionBoxy from '../assets/images/animaciones/boxy/polo_evolucion_boxy_animado_sin_fondo.gif'

const concepts = [
  { slug: 'quiebre', name: 'QUIEBRE', color: '#0B0B0B' },
  { slug: 'renacer', name: 'RENACER', color: '#5F86B5' },
  { slug: 'evolucion', name: 'EVOLUCIÓN', color: '#3D4221' },
]

export const PRODUCT_LINES = {
  regular: {
    name: 'REGULAR FIT',
    path: '/productos/regular-fit',
    intro: 'Un corte clásico y definido, más cercano al cuerpo y fácil de llevar. Una silueta limpia y elegante donde el símbolo EMR se descubre centrado en la parte superior de la espalda.',
    detailCopy: 'Corte clásico y definido, más cercano al cuerpo.',
    logoPlacement: 'Logo EMR en la espalda',
    garments: concepts.map((concept, index) => ({
      ...concept,
      still: new URL(`../assets/images/polo/regular/polo_${concept.slug}_regular_frontal.png`, import.meta.url).href,
      image: [quiebreRegular, renacerRegular, evolucionRegular][index],
    })),
  },
  boxy: {
    name: 'BOXY FIT',
    path: '/productos/boxy-fit',
    intro: 'Un corte amplio, estructurado y contemporáneo. Una silueta más moderna y juvenil donde el símbolo EMR toma protagonismo en el pecho.',
    detailCopy: 'Corte amplio, estructurado y contemporáneo.',
    logoPlacement: 'Logo EMR centrado en el pecho',
    garments: concepts.map((concept, index) => ({
      ...concept,
      still: new URL(`../assets/images/polo/boxy/polo_${concept.slug}_boxy_frontal.png`, import.meta.url).href,
      image: [quiebreBoxy, renacerBoxy, evolucionBoxy][index],
    })),
  },
}
