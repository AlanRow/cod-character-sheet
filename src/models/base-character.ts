// Attributes
export type MaterialAttributeCategory = 'mental' | 'physical' | 'social'
export type EphemeralAttributeCategory = 'ephemeral'
export type AttributeCategories = MaterialAttributeCategory | EphemeralAttributeCategory
export type MentalAttribute = 'intelligence' | 'wits' | 'resolve'
export type PhysicalAttribute = 'strength' | 'dexterity' | 'stamina'
export type SocialAttribute = 'presence' | 'manipulation' | 'composure'
export type EphemeralAttribute = 'power' | 'finesse' | 'resistance'
export type MaterialAttribute = MentalAttribute | PhysicalAttribute | SocialAttribute
export type Attribute = MaterialAttribute | EphemeralAttribute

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

// Цели данного класса:
// 1) Хранение данных в валидном виде
// 2) Вычисление вторичных параметров
export interface IBaseCharacter {
  name: string
  willpower: number
  sizeFactor: number
  speedFactor: number

  // Traits
  getTraitLimit(): number
  getAttribute(name: Attribute): number
  setAttribute(name: Attribute, value: number): void

  // Merits
  getMerits(): MeritInfo[]
  addMerit(merit: MeritInfo): void
  removeMerit(id: string): void

  // Health & Damage
  getFullHealth(): number
  getDamage(type: DamageType): number
  getFullDamage(): number
  getUndamaged(): number
  inflictDamage(type: DamageType, value: number): void
  clearDamage(): void

  // Calculated
  getMaxWillpower(): number
  getSize(): number
  getSpeed(): number
  getDefense(): number
  getInitMod(): number
}

// Append attributes & skills
export interface IBaseMaterialCharacter extends IBaseCharacter {
  getAttribute(name: MaterialAttribute): number
  setAttribute(name: MaterialAttribute, value: number): void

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

export abstract class BaseCharacter implements IBaseCharacter {
  static MAX_WILLPOWER = 10

  _name: string
  _willpower: number
  _sizeFactor: number
  _speedFactor: number
  _merits: MeritInfo[]

  constructor() {
    this._name = ''
    this._willpower = 0
    this._sizeFactor = 5
    this._speedFactor = 5

    this._merits = []
  }

  get name() {
    return this._name
  }
  set name(value) {
    this._name = value
  }

  get willpower() {
    return this._willpower
  }
  set willpower(value) {
    if (Number.isInteger(value) && value >= 0 && value <= this.getMaxWillpower()) {
      this._willpower = value
    } else {
      throw new Error('Value is not valid for willpower')
    }
  }

  get sizeFactor() {
    return this._sizeFactor
  }
  set sizeFactor(value) {
    if (Number.isInteger(value) && value >= 0) {
      this._sizeFactor = value
    } else {
      throw new Error('Value is not valid for size factor')
    }
  }

  get speedFactor() {
    return this._speedFactor
  }
  set speedFactor(value) {
    if (Number.isInteger(value) && value >= 0) {
      this._speedFactor = value
    } else {
      throw new Error('Value is not valid for speed factor')
    }
  }

  getMerits(): MeritInfo[] {
    // make it unchangeble
    return this._merits.map((merit) => ({ ...merit }))
  }
  addMerit(merit: MeritInfo): void {
    this._merits.push(merit)
  }
  removeMerit(id: string): void {
    this._merits.findIndex((merit) => merit.id === id)
  }
  getSize(): number {
    return this._sizeFactor
  }

  abstract getFullHealth(): number
  abstract getDamage(type: DamageType): number
  abstract inflictDamage(type: DamageType, value: number): void
  abstract clearDamage(): void
  getFullDamage(): number {
    return this.getDamage('aggravated') - this.getDamage('lethal') - this.getDamage('bashing')
  }
  getUndamaged(): number {
    return this.getFullHealth() - this.getFullDamage()
  }

  abstract getTraitLimit(): number
  abstract getAttribute(name: Attribute): number
  abstract setAttribute(name: Attribute, value: number): void
  abstract getMaxWillpower(): number
  abstract getSpeed(): number
  abstract getDefense(): number
  abstract getInitMod(): number
}

export class MaterialCharacter extends BaseCharacter implements IBaseMaterialCharacter {
  _attributes: Record<MaterialAttribute, number>
  _skills: Record<Skill, number>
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
  getAttribute(name: MaterialAttribute): number {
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
    this._damage[type] += value

    if (this.getFullHealth >= this.getFullDamage) return

    if (this.getDamage('bashing') > 0) {
      const change = Math.min(
        this.getDamage('bashing'),
        this.getFullDamage() - this.getFullHealth(),
      )
      this._damage.lethal += change
      this._damage.bashing -= change
    }

    if (this.getDamage('lethal') > 0) {
      const change = Math.min(this.getDamage('lethal'), this.getFullDamage() - this.getFullHealth())
      this._damage.aggravated += change
      this._damage.lethal -= change
    }

    if (this.getFullHealth() < this.getDamage('aggravated')) {
      this._damage = {
        aggravated: this.getFullHealth(),
        lethal: 0,
        bashing: 0,
      }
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

// export interface IBaseEphemeralCharacter extends IBaseCharacter {}
