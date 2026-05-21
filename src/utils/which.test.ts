import { test, expect } from 'vitest'
import { which, whichSync } from './which.js'

test('which works async', async () => {
  const lsPath = await which('ls')
  expect(lsPath).not.toBeNull()
  expect(typeof lsPath).toBe('string')
  expect(lsPath?.endsWith('ls')).toBe(true)
})

test('whichSync works', () => {
  const lsPath = whichSync('ls')
  expect(lsPath).not.toBeNull()
  expect(typeof lsPath).toBe('string')
  expect(lsPath?.endsWith('ls')).toBe(true)
})

test('which returns null for non-existent command', async () => {
  const path = await which('thiscommandshouldnotexistever')
  expect(path).toBeNull()
})

test('whichSync returns null for non-existent command', () => {
  const path = whichSync('thiscommandshouldnotexistever')
  expect(path).toBeNull()
})
