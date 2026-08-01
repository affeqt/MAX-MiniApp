import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveMaxBridgeContext, initializeMaxBridge } from './maxBridge.js'

test('resolveMaxBridgeContext returns bridge data safely', () => {
  const context = resolveMaxBridgeContext({
    WebApp: {
      initData: 'query_id=abc123',
      initDataUnsafe: {
        user: { id: 42, first_name: 'Иван' },
        chat: { id: 7, type: 'private' },
      },
    },
  })

  assert.equal(context.available, true)
  assert.equal(context.isInMax, true)
  assert.equal(context.queryId, 'abc123')
  assert.equal(context.user.first_name, 'Иван')
  assert.equal(context.chat.type, 'private')
})

test('initializeMaxBridge calls ready and expand hooks', () => {
  const calls = []
  const context = initializeMaxBridge({
    WebApp: {
      initData: '',
      ready() {
        calls.push('ready')
      },
      expand() {
        calls.push('expand')
      },
    },
  })

  assert.equal(context.available, true)
  assert.deepEqual(calls, ['ready', 'expand'])
})
