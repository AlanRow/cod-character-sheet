import {
  BaseCharacter,
  type IBaseCharacter,
  type IBaseCharacterGenerator,
  type IBaseCharacterGeneratorArguments,
} from './BaseCharacter'
import type {
  DamageType,
  MentalAttribute,
  MentalSkill,
  PhysicalAttribute,
  PhysicalSkill,
  Skill,
  SocialAttribute,
  SocialSkill,
} from './types'

export type MaterialAttributeCategory = 'mental' | 'physical' | 'social'
export type MaterialAttribute = MentalAttribute | PhysicalAttribute | SocialAttribute
export type MaterialAttributesRecord = Record<MaterialAttribute, number>
export type MaterialSkillsRecord = Record<Skill, number>

// Append attributes & skills
export interface IMaterialCharacter extends IBaseCharacter {
  // needed?
  getMentalAttributeKeys(): MentalAttribute[]
  getPhysicaAttributeKeys(): PhysicalAttribute[]
  getSocialAttributeKeys(): SocialAttribute[]

  // attributes
  getAttribute(name: MaterialAttribute): number
  setAttribute(name: MaterialAttribute, value: number): void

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

export class MaterialCharacter extends BaseCharacter implements IMaterialCharacter {
  _attributes: MaterialAttributesRecord
  _skills: MaterialSkillsRecord
  _trait_limit: number // make getter for base character

  _damage: Record<DamageType, number>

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
  static getSevererDamageType(type: DamageType): DamageType | null {
    switch (type) {
      case 'aggravated':
        return null
      case 'lethal':
        return 'aggravated'
      case 'bashing':
        return 'lethal'
    }
  }
  static getLighterDamageType(type: DamageType): DamageType | null {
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
  getDamage(type: DamageType): number {
    return this._damage[type]
  }
  inflictDamage(type: DamageType, value: number): void {
    const undamaged = this.getUndamaged()

    /** If there is less or equal new damage than rest health, just add it */
    if (value <= undamaged) {
      this._damage[type] += value
      return
    }

    /** when there is more damage, than we can place, we need to transform lighter damage to severer */
    // const damageToInflict = { ...this._damage } // clone damage before it will be consistent
    // damageToInflict[type] += value

    // const { bashing, lethal, aggravated } = damageToInflict

    // const damagesList = [bashing, lethal, aggravated]
    // const fullDamage = damagesList.reduce((amount, damage) => amount + damage, 0)
    // let difference = fullDamage - this.getFullHealth() // need to make it 0 (if it's possible)

    /** Place free damage */
    if (undamaged > 0) {
      this._damage[type] += undamaged
      value -= undamaged
    }

    /** Now we can only overwrite or enhance damage */

    /** Check if we can overwrite some lighter damage with it */
    let overwriteDamageType: DamageType | null = 'bashing'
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
    let enhancingDamageType: DamageType | null = type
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
