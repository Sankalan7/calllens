// wraps RTCPeerConnection, samples getStats, streams to the gateway.
// no deps. CallLens.init({ server, app })
export interface CallLensOptions { server: string; app: string; sampleMs?: number }
export function init(opts: CallLensOptions) { /* TODO: wrap RTCPeerConnection, sample getStats, WS stream */ }
