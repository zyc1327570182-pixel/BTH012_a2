import { describe, it, expect } from 'vitest'
import { Item } from '../html/src/Item.js'

describe('Item', () => {
  it('gives the lantern a name and explains its purpose', () => {
    const item = Item.lantern()
    expect(item.name).toBe('Lantern')
    expect(item.description).toMatch(/beacon/)
  })
})
