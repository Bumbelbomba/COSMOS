export interface SectionLink {
  id: string
  index: string
  label: string
}

export const SECTIONS: SectionLink[] = [
  { id: 'home', index: '01', label: 'Home' },
  { id: 'solar-system', index: '02', label: 'Solar System' },
  { id: 'galaxies', index: '03', label: 'Galaxies' },
  { id: 'black-holes', index: '04', label: 'Black Holes' },
  { id: 'stars', index: '05', label: 'Stars' },
  { id: 'deep-space', index: '06', label: 'Deep Space' },
]
