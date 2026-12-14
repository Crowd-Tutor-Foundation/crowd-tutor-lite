# Crowd Tutor Lite

A **zero-backend, privacy-first** adaptive learning player implementing the **MMMAAP** framework (*Motivational, Multi-Sensory, Meaningful, Active, Assessment, Action Plan*).

## Privacy & Security Guarantees
- **No accounts, no cookies, no analytics, no backend database.**
- **Zero API keys** shipped in the browser bundle.
- **URL hash-fragment QR loading (`#pkg=...`)** — fragment parameters are immediately scrubbed with `history.replaceState` and never sent in HTTP request logs.
- **Device-sealed storage:** Active lessons are re-encrypted at rest in `IndexedDB` using a **non-extractable** `AES-GCM-256` Web Crypto key.
- **Instructor-only telemetry exports:** Interaction logs are encrypted client-side with multi-recipient hybrid encryption (`RSA-OAEP-2048` + `AES-GCM-256`) into `.ctlog.enc.json` files that only the instructor's (or optional escrow recipient's) private key can decrypt.

## Local Development
```bash
npm install
npm test
npm run dev
```

## Build for GitHub Pages
```bash
npm run build
```
