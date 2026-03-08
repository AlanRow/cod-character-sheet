import {
  BaseCharacter,
  type IBaseCharacter,
  type IBaseCharacterGenerator,
  type IBaseCharacterGeneratorArguments,
} from './BaseCharacter'

export type MaterialAttributeCategory = 'mental' | 'physical' | 'social'
export type MentalAttribute = 'intelligence' | 'wits' | 'resolve'
export type PhysicalAttribute = 'strength' | 'dexterity' | 'stamina'
export type SocialAttribute = 'presence' | 'manipulation' | 'composure'

export type MaterialAttribute = MentalAttribute | PhysicalAttribute | SocialAttribute

export type MaterialAttributesRecord = Record<MaterialAttribute, number>
export type MaterialSkillsRecord = Record<Skill, number>

export type MentalSkill = 'academics'
export type PhysicalSkill = 'athletics'
export type SocialSkill = 'animal_ken'

export type Skill = MentalSkill | PhysicalSkill | SocialSkill

export type MaterialDamage = 'bashing' | 'lethal' | 'aggravated'

// Append attributes & skills
export interface IMaterialCharacter extends IBaseCharacter<MaterialAttribute, MaterialDamage> {
  // needed?
  getMentalAttributeKeys(): MentalAttribute[]
  getPhysicaAttributeKeys(): PhysicalAttribute[]
  getSocialAttributeKeys(): SocialAttribute[]

  // skills
  getSkill(name: Skill): number
  setSkill(name: Skill, value: number): void

  // needed?
  getMentalSkillKeys(): MentalSkill[]
  getPhysicaSkillKeys(): PhysicalSkill[]
  getSocialSkillKeys(): SocialSkill[]
}

// Fabric functions
export interface IMaterialCharacterGeneratorArguments extends IBaseCharacterGeneratorArguments {
  attributes?: Partial<MaterialAttributesRecord>
  skills?: Partial<MaterialAttributesRecord>
}

export type IMaterialCharacterGenerator = IBaseCharacterGenerator<
  IMaterialCharacter,
  IMaterialCharacterGeneratorArguments
>

export class MaterialCharacter
  extends BaseCharacter<MaterialAttribute, MaterialDamage>
  implements IMaterialCharacter
{
  _attributes: MaterialAttributesRecord
  _skills: MaterialSkillsRecord
  _trait_limit: number // make getter for base character

  _damage: Record<MaterialDamage, number>

  constructor() {
    super()
    this._attributes = {
      intelligence: 1,
      wits: 1,
      resolve: 1,

      strength: 1,
      dexterity: 1,
      stamina: 1,

      presence: 1,
      manipulation: 1,
      composure: 1,
    }

    this._skills = {
      academics: 0,
      athletics: 0,
      animal_ken: 0,
    }

    this._trait_limit = 5

    this._damage = {
      bashing: 0,
      lethal: 0,
      aggravated: 0,
    }
  }

  getTraitLimit(): number {
    return this._trait_limit
  }
  getAttribute(name: MaterialAttribute) {
    return this._attributes[name]
  }
  setAttribute(name: MaterialAttribute, value: number): void {
    if (Number.isInteger(value) && value >= 1 && value <= this._trait_limit) {
      this._attributes[name] = value
    }
  }

  getMaxWillpower(): number {
    const { resolve, composure } = this._attributes
    return Math.min(resolve + composure, MaterialCharacter.MAX_WILLPOWER)
  }
  // TODO: rewrite with enums
  getMentalAttributeKeys(): MentalAttribute[] {
    return ['intelligence', 'wits', 'resolve']
  }
  getPhysicaAttributeKeys(): PhysicalAttribute[] {
    return ['strength', 'dexterity', 'stamina']
  }
  getSocialAttributeKeys(): SocialAttribute[] {
    return ['presence', 'manipulation', 'composure']
  }
  getSkill(name: Skill): number {
    return this._skills[name]
  }
  setSkill(name: Skill, value: number): void {
    if (Number.isInteger(value) && value >= 0 && value <= this._trait_limit) {
      this._skills[name] = value
    }
  }
  getMentalSkillKeys(): MentalSkill[] {
    return ['academics']
  }
  getPhysicaSkillKeys(): PhysicalSkill[] {
    return ['athletics']
  }
  getSocialSkillKeys(): SocialSkill[] {
    return ['animal_ken']
  }

  // Health & Damage
  static getSevererDamageType(type: MaterialDamage): MaterialDamage | null {
    switch (type) {
      case 'aggravated':
        return null
      case 'lethal':
        return 'aggravated'
      case 'bashing':
        return 'lethal'
    }
  }
  static getLighterDamageType(type: MaterialDamage): MaterialDamage | null {
    switch (type) {
      case 'aggravated':
        return 'lethal'
      case 'lethal':
        return 'bashing'
      case 'bashing':
        return null
    }
  }
  getFullHealth(): number {
    return this._sizeFactor + this._attributes.stamina
  }
  getDamage(type: MaterialDamage): number {
    return this._damage[type]
  }
  getFullDamage(): number {
    return this.getDamage('aggravated') + this.getDamage('lethal') + this.getDamage('bashing')
  }
  inflictDamage(type: MaterialDamage, value: number): void {
    const undamaged = this.getUndamaged()

    /** If there is less or equal new damage than rest health, just add it */
    if (value <= undamaged) {
      this._damage[type] += value
      return
    }

    /** Place damage to free boxes */
    if (undamaged > 0) {
      this._damage[type] += undamaged
      value -= undamaged
    }

    /** Now we can only overwrite or enhance damage */

    /** Check if we can overwrite some lighter damage with it */
    let overwriteDamageType: MaterialDamage | null = 'bashing'
    while (overwriteDamageType !== type && overwriteDamageType !== null && value > 0) {
      const overwriteDamage = this._damage[overwriteDamageType]
      const overwriteValue = Math.min(overwriteDamage, value)
      value -= overwriteValue
      this._damage[overwriteDamageType] -= overwriteValue
      this._damage[type] += overwriteValue

      overwriteDamageType = MaterialCharacter.getSevererDamageType(overwriteDamageType)
    }

    /** quit if overwriting helps and damage placed */
    if (value === 0) return

    /** Otherwise we only can enhance damage type because all lighter damage is overwritten */
    let enhancingDamageType: MaterialDamage | null = type
    while (value > 0 && enhancingDamageType !== null) {
      const enhancedType = MaterialCharacter.getSevererDamageType(enhancingDamageType)
      if (enhancedType === null) break // impossible, but check

      const enhancedValue = Math.min(value, this._damage[enhancingDamageType])
      this._damage[enhancedType] += enhancedValue
      this._damage[enhancingDamageType] -= enhancedValue
      value -= enhancedValue

      enhancingDamageType = enhancedType
    }
  }
  clearDamage(): void {
    this._damage = {
      aggravated: 0,
      lethal: 0,
      bashing: 0,
    }
  }

  // Parameters
  getSpeed(): number {
    const { strength, dexterity } = this._attributes
    return this._speedFactor + strength + dexterity
  }
  getDefense(): number {
    const { wits, dexterity } = this._attributes
    const { athletics } = this._skills
    return athletics + Math.min(wits, dexterity)
  }
  getInitMod(): number {
    const { dexterity, composure } = this._attributes
    return dexterity + composure
  }
}

export const createMaterialCharacter: IMaterialCharacterGenerator = function (options) {
  return new MaterialCharacter()
}
