import { describe, it, expect } from 'vitest'
import type {
  IBaseCharacter,
  IBaseCharacterGenerator,
  IBaseCharacterGeneratorArguments,
} from '@/models/BaseCharacter'

export const testBaseCharacter = <
  TCharacter extends IBaseCharacter,
  TArguments extends IBaseCharacterGeneratorArguments,
>(
  createCharacter: IBaseCharacterGenerator<TCharacter, TArguments>,
) => {
  describe('Test Base Character implementation', () => {
    it('Default getters after init', () => {
      const character = createCharacter()
      expect(character.name).toBe('')
      expect(character.sizeFactor).toBe(5)
      expect(character.speedFactor).toBe(5)
      expect(character.willpower).toBe(0)
    })
    it('Willpower set', () => {
      const character = createCharacter()
      character.willpower = 1
      expect(character.willpower).toBe(1)
    })
    it('Willpower set lesser than min', () => {
      const character = createCharacter()
      character.willpower = -1
      expect(character.willpower).toBe(0)
    })
    it('Willpower set greater than max', () => {
      const character = createCharacter()
      character.willpower = character.getMaxWillpower() + 1
      expect(character.willpower).toBe(0)
    })
    it('Name set', () => {
      const character = createCharacter()
      character.name = 'William Folkner'
      expect(character.name).toBe('William Folkner')
    })
    it('Size factor set', () => {
      const character = createCharacter()
      character.sizeFactor = 4
      expect(character.sizeFactor).toBe(4)
    })
    it('Size factor set lesser than min', () => {
      const character = createCharacter()
      character.sizeFactor = -1
      expect(character.sizeFactor).toBe(5)
    })
    it('Speed factor set', () => {
      const character = createCharacter()
      character.speedFactor = 4
      expect(character.speedFactor).toBe(4)
    })
    it('Speed factor set lesser than min', () => {
      const character = createCharacter()
      character.speedFactor = -1
      expect(character.speedFactor).toBe(5)
    })
    it('Empty merit list at start', () => {
      const character = createCharacter()
      expect(character.getMerits().length).toBe(0)
    })
    it('Add merit', () => {
      const character = createCharacter()
      character.addMerit({ id: 'fast_reflexes', name: 'Fast Reflexes', cost: 1 })
      expect(character.getMerits().length).toBe(1)
      expect(character.getMerits()[0]?.id).toBe('fast_reflexes')
    })
    it('Remove merit', () => {
      const character = createCharacter()
      character.addMerit({ id: 'fast_reflexes', name: 'Fast Reflexes', cost: 1 })
      character.removeMerit('fast_reflexes')
      expect(character.getMerits().length).toBe(0)
    })
    it('Remove not-existing merit do nothing', () => {
      const character = createCharacter()
      character.addMerit({ id: 'fast_reflexes', name: 'Fast Reflexes', cost: 1 })
      character.removeMerit('none')
      expect(character.getMerits().length).toBe(1)
      expect(character.getMerits()[0]?.id).toBe('fast_reflexes')
    })
    it('Get size return just size', () => {
      const character = createCharacter()
      expect(character.getSize()).toBe(5)
    })

    it('Get full damage = aggravated + lethal + bashing', () => {
      const character = createCharacter()
      character.inflictDamage('aggravated', 1)
      character.inflictDamage('lethal', 1)
      character.inflictDamage('bashing', 1)
      expect(character.getFullDamage()).toBe(3)
    })
    it('Get undamaged = full health - full damage', () => {
      const character = createCharacter()
      character.inflictDamage('aggravated', 1)
      character.inflictDamage('lethal', 1)
      character.inflictDamage('bashing', 1)
      expect(character.getUndamaged()).toBe(character.getFullHealth() - 3)
    })
  })
}
