// Attributes
export type EphemeralAttributeCategory = 'ephemeral'
export type EphemeralAttribute = 'power' | 'finesse' | 'resistance'

export type DamageType = 'bashing' | 'lethal' | 'aggravated'

export type TraitInfo = {
  key: string
  name: string
  value: number
}

export type TraitCategoryInfo = {
  name: string
  traits: TraitInfo[]
}
