# BloodProof Terminal

**Category:** Terminal

**One line:** A trade can lie about where it came from. BloodProof checks, using Blood Client's own proof, terminal-spoof, and funding-ancestry data that no normal RPC has.

**What it does:** Paste any Solana mint or wallet, get one verdict (CLEAR/WATCH/CAUTION/STOP) with five plain proof lines, live slot/node feed, Blood-vs-public-RPC latency, latest transactions, and a downloadable receipt JSON per check.

**Proof in five plain lines:**
1. We check the address on Blood Client, no normal RPC in the middle.
2. You get one verdict, CLEAR / WATCH / CAUTION / STOP, with a score.
3. Masked trades and caught spoofing come from `blood_getTerminalSpoofs`, data only a raw-feed node has.
4. The account proof carries an anchor slot, account hash, and data hash from `blood_getProof`.
5. Every check saves a receipt JSON you can download and re-run yourself.

**Built on Blood as core:** `blood_getLive`, `blood_getProof`, `blood_getTerminalSpoofs`, and `blood_getFundingAncestry` drive every screen. `getSignaturesForAddress` only lists recent transactions.

**Why no-RPC matters:** normal RPC answers must be trusted. Blood returns proof material (anchor slot, account hash, data hash) that can be checked, plus spoof and ancestry signals that only exist because Blood reads the raw feed.

**Open source:** MIT, zero dependencies, read-only, no wallet and no signing. `node --test` runs the unit tests (7/7 pass), `node scripts/live-check.mjs` verifies live against Blood's node.

**Demo:** https://kangaroo97.github.io/bloodproof-terminal/
**Repo:** https://github.com/kangaroo97/bloodproof-terminal
**Video:** https://kangaroo97.github.io/bloodproof-terminal/demo.mp4 (75s, real live checks, with voiceover)
**Evidence:** `EVIDENCE.json`, regenerated 2027-01-02T00:52:04Z directly from Blood's node, live slot 488799601, 4005 nodes. BLOOD mint WATCH 10/100 (all 8 latest transactions failed, proof anchor 488799601), USDC CLEAR 0/100 (anchor 488799237), Wrapped SOL CLEAR 0/100 (anchor 488799237). Re-runnable any time via `node scripts/evidence.mjs`, numbers move with the chain.
