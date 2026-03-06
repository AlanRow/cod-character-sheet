// Attributes
export type EphemeralAttributeCategory = 'ephemeral'
export type MentalAttribute = 'intelligence' | 'wits' | 'resolve'
export type PhysicalAttribute = 'strength' | 'dexterity' | 'stamina'
export type SocialAttribute = 'presence' | 'manipulation' | 'composure'
export type EphemeralAttribute = 'power' | 'finesse' | 'resistance'

// Skills (fill later)
export type MentalSkill = 'academics'
export type PhysicalSkill = 'athletics'
export type SocialSkill = 'animal_ken'
export type Skill = MentalSkill | PhysicalSkill | SocialSkill

export type DamageType = 'bashing' | 'lethal' | 'aggravated'

export type MeritInfo = {
  id: string
  name: string
  cost: number
}

export type TraitInfo = {
  key: string
  name: string
  value: number
}

export type TraitCategoryInfo = {
  name: string
  traits: TraitInfo[]
}
