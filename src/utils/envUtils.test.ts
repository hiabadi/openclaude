import { expect, test } from 'bun:test'
import { isEnvTruthy, isEnvDefinedFalsy, parseEnvVars } from './envUtils.js'

test('isEnvTruthy handles undefined and empty values', () => {
  expect(isEnvTruthy(undefined)).toBe(false)
  expect(isEnvTruthy('')).toBe(false)
})

test('isEnvTruthy handles boolean values', () => {
  expect(isEnvTruthy(true)).toBe(true)
  expect(isEnvTruthy(false)).toBe(false)
})

test('isEnvTruthy handles truthy string values', () => {
  expect(isEnvTruthy('1')).toBe(true)
  expect(isEnvTruthy('true')).toBe(true)
  expect(isEnvTruthy('yes')).toBe(true)
  expect(isEnvTruthy('on')).toBe(true)
  expect(isEnvTruthy(' TRUE ')).toBe(true)
  expect(isEnvTruthy('Yes')).toBe(true)
})

test('isEnvTruthy handles falsy string values', () => {
  expect(isEnvTruthy('0')).toBe(false)
  expect(isEnvTruthy('false')).toBe(false)
  expect(isEnvTruthy('no')).toBe(false)
  expect(isEnvTruthy('off')).toBe(false)
  expect(isEnvTruthy('random_string')).toBe(false)
})

test('isEnvDefinedFalsy handles undefined and empty values', () => {
  expect(isEnvDefinedFalsy(undefined)).toBe(false)
  expect(isEnvDefinedFalsy('')).toBe(false)
})

test('isEnvDefinedFalsy handles boolean values', () => {
  expect(isEnvDefinedFalsy(false)).toBe(true)
  expect(isEnvDefinedFalsy(true)).toBe(false)
})

test('isEnvDefinedFalsy handles falsy string values', () => {
  expect(isEnvDefinedFalsy('0')).toBe(true)
  expect(isEnvDefinedFalsy('false')).toBe(true)
  expect(isEnvDefinedFalsy('no')).toBe(true)
  expect(isEnvDefinedFalsy('off')).toBe(true)
  expect(isEnvDefinedFalsy(' FALSE ')).toBe(true)
  expect(isEnvDefinedFalsy('No')).toBe(true)
})

test('isEnvDefinedFalsy handles truthy string values', () => {
  expect(isEnvDefinedFalsy('1')).toBe(false)
  expect(isEnvDefinedFalsy('true')).toBe(false)
  expect(isEnvDefinedFalsy('yes')).toBe(false)
  expect(isEnvDefinedFalsy('on')).toBe(false)
  expect(isEnvDefinedFalsy('random_string')).toBe(false)
})

test('parseEnvVars handles basic assignments', () => {
  expect(parseEnvVars(['KEY=VALUE'])).toEqual({ KEY: 'VALUE' })
  expect(parseEnvVars(['KEY1=VAL1', 'KEY2=VAL2'])).toEqual({ KEY1: 'VAL1', KEY2: 'VAL2' })
})

test('parseEnvVars handles equal signs in value', () => {
  expect(parseEnvVars(['KEY=VAL=WITH=EQUALS'])).toEqual({ KEY: 'VAL=WITH=EQUALS' })
})

test('parseEnvVars throws on invalid format', () => {
  expect(() => parseEnvVars(['INVALID_FORMAT'])).toThrow('Invalid environment variable format')
})

test('parseEnvVars handles undefined', () => {
  expect(parseEnvVars(undefined)).toEqual({})
})
