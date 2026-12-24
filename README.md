# CallLens 🔍📞

**Open-source WebRTC debugging & live call dashboard. Free forever. All features. No paid tier.**

Drop a tiny SDK into any WebRTC app and watch calls live: ICE candidate pairs,
bitrate / jitter / packet loss / RTT charts, freeze detection, and plain-English
diagnosis — *"UDP blocked, fell back to TURN over TCP"*, *"symmetric NAT"*,
*"40% audio concealment — it's the network, not the codec"*.

Also includes:
- **Dump analyzer** — drag a `chrome://webrtc-internals` dump, get a readable timeline. Offline, no signup.
- **Network checker** — shareable link: will calls work on this network? STUN/TURN reachability, UDP/TCP/TLS, NAT type.

## Quick start (self-host)

```bash
docker compose up -d
# dashboard → http://localhost:8080
```

## Add the SDK

```html
<script src="https://your-calllens.example.com/sdk.js"></script>
<script>
  CallLens.init({ server: 'wss://your-calllens.example.com/ingest', app: 'my-app' });
  // wraps RTCPeerConnection automatically — nothing else to change
</script>
```

## Architecture

```
Browser SDK ──WebSocket──▶ Ingest gateway ──▶ Kafka (session events)
                                                  │
                              ┌───────────────────┼───────────────────┐
                              ▼                   ▼                   ▼
                        Redis (live state,   Postgres (history,   Diagnosis engine
                        pub/sub, presence)   search)              (rules → plain English)
                              │
                              ▼
                        Angular dashboard (live charts, session timeline)
```

## Why

Deploying call services hurts: firewalls eat UDP, TURN creds expire, NATs lie,
and `webrtc-internals` dumps are unreadable. Existing tools paywall the good
analysis. CallLens is the free, self-hostable alternative — built by someone
who has debugged these at 2 AM.

## License

MIT. Free forever, never monetized.
