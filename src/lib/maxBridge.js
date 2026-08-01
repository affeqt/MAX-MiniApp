function parseInitData(initData) {
  if (!initData || typeof initData !== 'string') {
    return null
  }

  return initData
    .split('&')
    .filter(Boolean)
    .reduce((accumulator, pair) => {
      const [rawKey, ...rawValueParts] = pair.split('=')
      const key = decodeURIComponent(rawKey)
      const value = rawValueParts.length > 0 ? decodeURIComponent(rawValueParts.join('=')) : ''

      accumulator[key] = value
      return accumulator
    }, {})
}

export function resolveMaxBridgeContext(windowObject = globalThis.window) {
  const bridge = windowObject?.WebApp ?? windowObject?.MAXBridge ?? null
  const initData = bridge?.initData ?? windowObject?.location?.search?.match(/(?:^|&)initData=([^&]+)/)?.[1] ?? ''
  const initDataUnsafe = bridge?.initDataUnsafe ?? {}
  const parsedInitData = parseInitData(initData)

  const isInMax = Boolean(
    bridge ||
      windowObject?.location?.href?.includes('max.ru') ||
      windowObject?.navigator?.userAgent?.includes('MAX') ||
      windowObject?.navigator?.userAgent?.includes('max')
  )

  return {
    available: Boolean(bridge),
    isInMax,
    initData,
    queryId: initDataUnsafe?.query_id ?? parsedInitData?.query_id ?? null,
    user: initDataUnsafe?.user ?? null,
    chat: initDataUnsafe?.chat ?? null,
    raw: bridge,
  }
}

export function initializeMaxBridge(windowObject = globalThis.window, onReady) {
  const context = resolveMaxBridgeContext(windowObject)

  if (typeof onReady === 'function') {
    onReady(context)
  }

  const bridge = windowObject?.WebApp ?? windowObject?.MAXBridge ?? null

  if (bridge?.ready && typeof bridge.ready === 'function') {
    bridge.ready()
  }

  if (bridge?.expand && typeof bridge.expand === 'function') {
    bridge.expand()
  }

  return context
}
