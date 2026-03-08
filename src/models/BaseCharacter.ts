import type { Branded } from '@/utils/types'

export type MeritInfo = {
  id: string
  name: string
  cost: number
}

// I need to research how to extend these brand types
// export type Attribute = Branded<string, 'Attribute'>
// export type Damage = Branded<string, 'Damage'>

export type Attribute = string
export type Damage = string

// Цели данного класса:
// 1) Хранение данных в валидном виде
// 2) Вычисление вторичных параметров
export interface IBaseCharacter<A extends Attribute, D extends Damage> {
  name: string
  willpower: number
  sizeFactor: number
  speedFactor: number

  // Traits
  getTraitLimit(): number

  // attributes
  getAttribute(name: A): number
  setAttribute(name: A, value: number): void

  // Merits
  getMerits(): MeritInfo[]
  addMerit(merit: MeritInfo): void
  removeMerit(id: string): void

  // Health & Damage
  getFullHealth(): number
  getDamage(type: D): number
  getFullDamage(): number
  getUndamaged(): number
  inflictDamage(type: D, value: number): void
  clearDamage(): void

  // Calculated
  getMaxWillpower(): number
  getSize(): number
  getSpeed(): number
  getDefense(): number
  getInitMod(): number
}

// Fabric function
export interface IBaseCharacterGenerator<
  TCharacter extends IBaseCharacter<Attribute, Damage>,
  TArguments extends IBaseCharacterGeneratorArguments,
> {
  (args?: TArguments): TCharacter
}

export type IBaseCharacterGeneratorArguments = {}

export abstract class BaseCharacter<
  A extends Attribute,
  D extends Damage,
> implements IBaseCharacter<A, D> {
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
  abstract getAttribute(name: Attribute): number
  abstract setAttribute(name: Attribute, value: number): void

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
    }
  }

  get sizeFactor() {
    return this._sizeFactor
  }
  set sizeFactor(value) {
    if (Number.isInteger(value) && value >= 0) {
      this._sizeFactor = value
    }
  }

  get speedFactor() {
    return this._speedFactor
  }
  set speedFactor(value) {
    if (Number.isInteger(value) && value >= 0) {
      this._speedFactor = value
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
    const index = this._merits.findIndex((merit) => merit.id === id)
    if (index > -1) {
      this._merits.splice(index, 1)
    }
  }
  getSize(): number {
    return this._sizeFactor
  }

  abstract getFullHealth(): number
  abstract getDamage(type: Damage): number
  abstract inflictDamage(type: Damage, value: number): void
  abstract clearDamage(): void
  abstract getFullDamage(): number
  getUndamaged(): number {
    return this.getFullHealth() - this.getFullDamage()
  }

  abstract getTraitLimit(): number
  abstract getMaxWillpower(): number
  abstract getSpeed(): number
  abstract getDefense(): number
  abstract getInitMod(): number
}
