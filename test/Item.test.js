import { describe, it, expect } from 'vitest'
import { Item } from '../html/src/Item.js'

describe('Item', () => {
  it('creates a named blue gem with a treasure description', () => {
    const item = Item.gem()
    expect(item.name).toBe('Blue gem')
    expect(item.description).toContain('treasure')
  })
})
