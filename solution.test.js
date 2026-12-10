import test from 'node:test'
import assert from 'node:assert/strict'
import { fizzbuzz } from './solution.js'

test('numbers', () => { assert.equal(fizzbuzz(1), '1'); assert.equal(fizzbuzz(7), '7') })
test('fizz', () => { assert.equal(fizzbuzz(3), 'Fizz'); assert.equal(fizzbuzz(9), 'Fizz') })
test('buzz', () => { assert.equal(fizzbuzz(5), 'Buzz'); assert.equal(fizzbuzz(20), 'Buzz') })
test('fizzbuzz', () => { assert.equal(fizzbuzz(15), 'FizzBuzz'); assert.equal(fizzbuzz(45), 'FizzBuzz') })
