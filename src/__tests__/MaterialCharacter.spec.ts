import { describe, it, expect } from 'vitest'
import { createMaterialCharacter, MaterialCharacter } from '@/models/MaterialCharacter'
import { testBaseCharacter } from './BaseCharacter'

describe('Material character class', () => {
  describe('Base character', () => {
    testBaseCharacter(createMaterialCharacter)
  })

  describe('Traits', () => {
    it('Trait limit', () => {
      const character = createMaterialCharacter()
      expect(character.getTraitLimit()).toBe(5)
    })

    it('Initial attributes', () => {
      const character = createMaterialCharacter()
      expect(character.getAttribute('intelligence')).toBe(1)
      expect(character.getAttribute('wits')).toBe(1)
      expect(character.getAttribute('resolve')).toBe(1)
      expect(character.getAttribute('strength')).toBe(1)
      expect(character.getAttribute('dexterity')).toBe(1)
      expect(character.getAttribute('stamina')).toBe(1)
      expect(character.getAttribute('presence')).toBe(1)
      expect(character.getAttribute('manipulation')).toBe(1)
      expect(character.getAttribute('composure')).toBe(1)
    })

    it('Initial skills', () => {
      const character = createMaterialCharacter()
      expect(character.getSkill('academics')).toBe(0)
      expect(character.getSkill('athletics')).toBe(0)
      expect(character.getSkill('animal_ken')).toBe(0)
    })

    it('Set attribute', () => {
      const character = createMaterialCharacter()
      character.setAttribute('strength', 2)
      expect(character.getAttribute('strength')).toBe(2)
    })

    it('Set attribute lesser than min', () => {
      const character = createMaterialCharacter()
      character.setAttribute('strength', 0)
      expect(character.getAttribute('strength')).toBe(1)
    })

    it('Set attribute greater than max', () => {
      const character = createMaterialCharacter()
      character.setAttribute('strength', 6)
      expect(character.getAttribute('strength')).toBe(1)
    })

    it('Set skill', () => {
      const character = createMaterialCharacter()
      character.setSkill('academics', 2)
      expect(character.getSkill('academics')).toBe(2)
    })

    it('Set skill lesser than min', () => {
      const character = createMaterialCharacter()
      character.setSkill('academics', -1)
      expect(character.getSkill('academics')).toBe(0)
    })

    it('Set skill greater than max', () => {
      const character = createMaterialCharacter()
      character.setSkill('academics', 6)
      expect(character.getSkill('academics')).toBe(0)
    })

    it('Max willpower is resolve + composure', () => {
      const character = createMaterialCharacter()
      character.setAttribute('resolve', 5)
      character.setAttribute('composure', 5)
      expect(character.getMaxWillpower()).toBe(10)
    })

    it('Get mental attribute keys', () => {
      const character = createMaterialCharacter()
      expect(character.getMentalAttributeKeys()).toEqual(['intelligence', 'wits', 'resolve'])
    })

    it('Get physical attribute keys', () => {
      const character = createMaterialCharacter()
      expect(character.getPhysicaAttributeKeys()).toEqual(['strength', 'dexterity', 'stamina'])
    })

    it('Get social attribute keys', () => {
      const character = createMaterialCharacter()
      expect(character.getSocialAttributeKeys()).toEqual(['presence', 'manipulation', 'composure'])
    })

    it('Get mental skill keys', () => {
      const character = createMaterialCharacter()
      expect(character.getMentalSkillKeys()).toEqual(['academics'])
    })

    it('Get physical skill keys', () => {
      const character = createMaterialCharacter()
      expect(character.getPhysicaSkillKeys()).toEqual(['athletics'])
    })

    it('Get social skill keys', () => {
      const character = createMaterialCharacter()
      expect(character.getSocialSkillKeys()).toEqual(['animal_ken'])
    })
  })

  describe('Damage & Health', () => {
    it('Get severer damage type', () => {
      expect(MaterialCharacter.getSevererDamageType('aggravated')).toBe(null)
      expect(MaterialCharacter.getSevererDamageType('lethal')).toBe('aggravated')
      expect(MaterialCharacter.getSevererDamageType('bashing')).toBe('lethal')
    })

    it('Get lighter damage type', () => {
      expect(MaterialCharacter.getLighterDamageType('aggravated')).toBe('lethal')
      expect(MaterialCharacter.getLighterDamageType('lethal')).toBe('bashing')
      expect(MaterialCharacter.getLighterDamageType('bashing')).toBe(null)
    })

    it('Get full health = size factor + stamina', () => {
      const character = createMaterialCharacter()
      character.sizeFactor = 2
      character.setAttribute('stamina', 3)
      expect(character.getFullHealth()).toBe(5)
    })

    it('Zero damage at create', () => {
      const character = createMaterialCharacter()
      expect(character.getDamage('aggravated')).toBe(0)
      expect(character.getDamage('lethal')).toBe(0)
      expect(character.getDamage('bashing')).toBe(0)
    })

    it('Inflict damage', () => {
      const character = createMaterialCharacter()
      character.inflictDamage('aggravated', 1)
      expect(character.getDamage('aggravated')).toBe(1)
      expect(character.getDamage('lethal')).toBe(0)
      expect(character.getDamage('bashing')).toBe(0)
    })

    it('Inflict aggravated more than full health', () => {
      const character = createMaterialCharacter()
      character.inflictDamage('aggravated', 8)
      expect(character.getDamage('aggravated')).toBe(6)
      expect(character.getDamage('lethal')).toBe(0)
      expect(character.getDamage('bashing')).toBe(0)
    })

    it('Inflict lethal by bashing damage', () => {
      const character = createMaterialCharacter()
      character.inflictDamage('bashing', 7)
      expect(character.getDamage('aggravated')).toBe(0)
      expect(character.getDamage('lethal')).toBe(1)
      expect(character.getDamage('bashing')).toBe(5)
    })

    it('Inflict aggravated by lethal damage', () => {
      const character = createMaterialCharacter()
      character.inflictDamage('lethal', 7)
      expect(character.getDamage('aggravated')).toBe(1)
      expect(character.getDamage('lethal')).toBe(5)
      expect(character.getDamage('bashing')).toBe(0)
    })

    it('Inflict aggravated by bashing damage', () => {
      const character = createMaterialCharacter()
      character.inflictDamage('bashing', 13)
      expect(character.getDamage('aggravated')).toBe(1)
      expect(character.getDamage('lethal')).toBe(5)
      expect(character.getDamage('bashing')).toBe(0)
    })

    it("Lethal & aggravated don't reduce bashing & lethal when it's less than full health", () => {
      const character = createMaterialCharacter()
      character.inflictDamage('bashing', 2)
      character.inflictDamage('lethal', 2)
      character.inflictDamage('aggravated', 1)
      expect(character.getDamage('aggravated')).toBe(1)
      expect(character.getDamage('lethal')).toBe(2)
      expect(character.getDamage('bashing')).toBe(2)
    })

    it("Lethal reduce bashing when it's more than full health", () => {
      const character = createMaterialCharacter()
      character.inflictDamage('bashing', 6)
      character.inflictDamage('lethal', 3)
      expect(character.getDamage('lethal')).toBe(3)
      expect(character.getDamage('bashing')).toBe(3)
      expect(character.getDamage('aggravated')).toBe(0)
    })

    it("Aggravated reduce lethal when it's more than full health", () => {
      const character = createMaterialCharacter()
      character.inflictDamage('lethal', 6)
      character.inflictDamage('aggravated', 3)
      expect(character.getDamage('aggravated')).toBe(3)
      expect(character.getDamage('lethal')).toBe(3)
      expect(character.getDamage('bashing')).toBe(0)
    })

    it('Clear damage', () => {
      const character = createMaterialCharacter()
      character.inflictDamage('bashing', 6)
      character.inflictDamage('lethal', 3)
      character.inflictDamage('aggravated', 3)
      character.clearDamage()
      expect(character.getDamage('aggravated')).toBe(0)
      expect(character.getDamage('lethal')).toBe(0)
      expect(character.getDamage('bashing')).toBe(0)
    })
  })

  describe('Calculated parameters', () => {
    it('Get speed = size factor + strength + dexterity', () => {
      const character = createMaterialCharacter()
      character.sizeFactor = 6
      character.setAttribute('strength', 3)
      character.setAttribute('dexterity', 4)
      expect(character.getSpeed()).toBe(13)
    })

    it('Get defense = athletics + min(wits, dexterity)', () => {
      const character = createMaterialCharacter()
      character.setSkill('athletics', 3)
      character.setAttribute('wits', 4)
      character.setAttribute('dexterity', 5)
      expect(character.getDefense()).toBe(8)

      character.setAttribute('dexterity', 2)
      expect(character.getDefense()).toBe(5)
    })

    it('Get init mod = dexterity + composure', () => {
      const character = createMaterialCharacter()
      character.setAttribute('dexterity', 3)
      character.setAttribute('composure', 4)
      expect(character.getInitMod()).toBe(7)
    })
  })
})
