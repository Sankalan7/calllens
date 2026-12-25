# calllens

WebRTC debugging dashboard. Self-hosted, MIT, no paid tier — everything's in the repo.

I work on call/media stuff and got tired of the same loop: call fails, someone
sends a webrtc-internals dump, I stare at 4000 lines of JSON trying to figure
out if it was NAT, the firewall eating UDP, expired TURN creds, or just a bad
network. The tools that read dumps for you charge $199/mo for the useful part.

So this does that part for free.

## What it does

- **Dump analyzer** — drag a `chrome://webrtc-internals` dump into the page.
  You get a diagnosis in plain English ("UDP blocked, fell back to TURN over
  TCP", "symmetric NAT, you need TURN here"), the ICE pairs table, and
  bitrate/loss/RTT charts. Runs entirely in your browser, nothing is uploaded.
- **Live dashboard** (in progress) — small JS SDK you drop into your app. It
  wraps RTCPeerConnection, samples getStats, streams sessions to the gateway.
  Watch calls live, search old ones.
- **Network checker** (planned) — a link you send a customer. Tells you if
  calls will work on their network: STUN/TURN reachability, UDP vs TCP vs
  TLS, NAT type.

## Run it

```bash
docker compose up -d
# dashboard on http://localhost:8080
```

The analyzer on its own is just `analyzer/index.html` — open it, drop a dump,
or hit "load sample dump" to see what the output looks like.

## How it's put together

```
sdk (browser) --websocket--> gateway --kafka--> session events
                                                |
                        redis (live state) -----+----- postgres (history)
                                                |
                                          dashboard (angular)
```

Kafka because session events need buffering and replay, Redis because the
dashboard needs live state without hammering Postgres. If you only want the
analyzer you need none of this.

## Status

Early. Analyzer parses real webrtc-internals dumps (and the bundled sample).
Live dashboard is scaffolded, not done. Issues and PRs welcome, especially real
dumps that break the parser (scrub IPs first).

MIT licensed.
