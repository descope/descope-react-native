import { createSdk } from '../src/internal/core/sdk'

jest.mock('../src/internal/modules/descopeModule', () => ({
  __esModule: true,
  default: {},
}))

const makeJwt = (alg: string, signature: string) => {
  const header = Buffer.from(JSON.stringify({ alg, typ: 'JWT' })).toString('base64url')
  const payload = Buffer.from(JSON.stringify({ exp: 2_000_000_000 })).toString('base64url')
  return `${header}.${payload}.${signature}`
}

// an ML-DSA-44 signature is 2420 bytes, so even this minimal token is over 3 KB
const mlDsaJwt = makeJwt('ML-DSA-44', 'A'.repeat(3227))
const classicJwt = makeJwt('ES384', 'sig')

const makeFetch = (body: object, setCookie?: string) =>
  jest.fn().mockResolvedValue(
    new Response(JSON.stringify(body), {
      status: 200,
      headers: { 'content-type': 'application/json', ...(setCookie ? { 'set-cookie': setCookie } : {}) },
    }),
  )

const requestHeaders = (call: [string, RequestInit]): Record<string, string> => {
  const { headers } = call[1]
  return headers instanceof Headers ? Object.fromEntries(headers.entries()) : (headers as Record<string, string>)
}

describe('createSdk', () => {
  it('sends the protocol version header on every request', async () => {
    const fetch = makeFetch({ sessionJwt: classicJwt, refreshJwt: 'refresh' })
    const sdk = createSdk({ projectId: 'P123', fetch })

    await sdk.refresh('refresh')
    await sdk.otp.signIn.email('a@example.com')

    expect(fetch).toHaveBeenCalledTimes(2)
    for (const call of fetch.mock.calls) {
      expect(requestHeaders(call)['x-descope-protocol-version']).toBe('2')
      expect(requestHeaders(call)['x-descope-sdk-name']).toBe('reactnative')
    }
  })

  it('keeps an ML-DSA session JWT from the response body when no session cookie is set', async () => {
    const fetch = makeFetch({ sessionJwt: mlDsaJwt, refreshJwt: 'refresh' }, 'DSR=newrefresh; Path=/')
    const sdk = createSdk({ projectId: 'P123', fetch })

    const resp = await sdk.refresh('refresh')

    expect(resp.data?.sessionJwt).toBe(mlDsaJwt)
    expect(resp.data?.refreshJwt).toBe('newrefresh')
  })

  it('still takes classical session and refresh JWTs from cookies', async () => {
    const fetch = makeFetch({ refreshJwt: 'refresh' }, `DS=${classicJwt}; Path=/, DSR=newrefresh; Path=/`)
    const sdk = createSdk({ projectId: 'P123', fetch })

    const resp = await sdk.refresh('refresh')

    expect(resp.data?.sessionJwt).toBe(classicJwt)
    expect(resp.data?.refreshJwt).toBe('newrefresh')
  })
})
