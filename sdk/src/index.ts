// CallLens SDK — wraps RTCPeerConnection, polls getStats, streams to gateway.
// Zero dependencies. Usage: CallLens.init({ server, app })
export interface CallLensOptions { server: string; app: string; sampleMs?: number }
export function init(opts: CallLensOptions) { /* TODO: wrap RTCPeerConnection, sample getStats, WS stream */ }
