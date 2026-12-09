# SEM-AGENT-SIWC-01 — P0 — 2026-12-09
Status: authorization pending; no live inference verified. PR #168 remains unmerged.
## Evidence
Official docs: https://developers.openai.com/siwc/token-sharing-open-source (remote apps directed to interest form).
DevKit tree 0a36fefeb913055c8c7a1a29b63d82b96b2e841a: https://github.com/openai/sign-in-with-chatgpt-devkit
Inspected source files: packages/local/src/oauth.ts (blob 090fe7c547d4f9e8950a90ea8fb2c6731e68b94b), storage.ts (f40177ccd3024041a8f18be61a1ebb0ea181b28b), responses.ts (dd9f6f6a5229e6b42f8e6328b5a2e48587d09bbf); examples/paste-perfect/electron/credential-encryption.ts, transform.ts, main.ts; docs/security.md.
OAuth uses Node HTTP loopback 127.0.0.1, PKCE, state, nonce, verified identity, scopes including chatgpt.tokens.use.direct; refresh rotation checkpoint and revocation. Storage requires OS-backed encryption, atomic writes and locks. Electron keeps credentials in main process, not renderer. Responses uses streaming, store:false and requires response.completed; transform waits for completion. These are local-runtime mechanisms, not a browser SPA authorization contract.
## Decision
Do not port loopback registration to public GitHub Pages or reuse another client's credentials. Existing GitHub PAT storage remains separate. No OpenAI OAuth token in plaintext localStorage. Browser CORS, registered redirect, client type, token custody and remote plan-use eligibility are unverified. Ask OpenAI for supported architecture; if backend required, evaluate minimal free intermediary only after approval. No local models, no paid API fallback, no batch activation.
## Access request draft
Form: https://openai.com/form/sign-in-with-chatgpt-interest/
Select Sign in and ChatGPT plan use for AI requests. Project AstroXmind, independent open-source project, https://github.com/PabloGonzalezRuiz/AstroXmind, https://pablogonzalezruiz.github.io/AstroXmind/sem-review/.
AstroXmind transforms public Spanish legislative text into hierarchical Markdown for educational study. We request authorized ChatGPT plan usage for a remotely hosted static web app, with explicit individual consent, streamed text generation and deterministic validation. Please confirm eligibility, client registration, supported HTTPS redirect URIs, browser CORS, token storage/refresh requirements, whether a backend is required, and permitted user-authorized batch processing and usage limits. No paid fallback or automatic publication. Independent maintainer, not a commercial company; contact details supplied by maintainer. Form not submitted.
## Acceptance
Approved remote integration; real authorized login; discover eligible models; one Article 76 request; complete streamed PMD; compare against accepted reference and validate literal, numbering, structure and header; cancel/error handling; no credential leakage. Only then consider batches. Preserve PR #168 until provider confirmed.
