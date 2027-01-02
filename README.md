# BloodProof Terminal — Second Look for Solana

**A trade can lie about where it came from. BloodProof checks.**

Paste any Solana mint or wallet. BloodProof asks Blood Client's own node — not a normal RPC — for a cryptographic account proof, terminal-spoof marks, and funding ancestry, then gives one verdict with receipts you can re-run.

## Proof in five plain lines
1. We check the address on Blood Client, no normal RPC in the middle.
2. You get one verdict, CLEAR / WATCH / CAUTION / STOP, with a score.
3. Masked trades and caught spoofing come from `blood_getTerminalSpoofs`, data only a raw-feed node has.
4. The account proof carries an anchor slot, account hash, and data hash from `blood_getProof`.
5. Every check saves a receipt JSON you can download and re-run yourself.

## Why no-RPC matters
A normal RPC asks you to trust its answer. Blood reads blocks from Solana's network itself and returns proof material, so the answer can be checked, not just believed. Terminal-spoof and funding-ancestry data exist only because Blood watches the raw feed. This terminal is built on exactly that difference: `blood_getLive`, `blood_getProof`, `blood_getTerminalSpoofs`, `blood_getFundingAncestry` are the core, not an add-on.

## Live demo
https://kangaroo97.github.io/bloodproof-terminal/

## Live evidence (fresh, re-runnable)
`EVIDENCE.json` was regenerated 2027-01-02T00:52:04Z directly from Blood's node (`node scripts/evidence.mjs`): live slot 488799601, 4005 nodes. BLOOD mint WATCH 10/100 (all 8 latest transactions failed, proof anchor 488799601), USDC CLEAR 0/100 (anchor 488799237), Wrapped SOL CLEAR 0/100 (anchor 488799237). Each check records per-method timings, proof hashes, anchor block, and transaction signatures. Re-run any time, numbers will move with the chain.

## Run it
No build, no dependencies, no wallet, no signing. Read-only.

```bash
python3 -m http.server 8080   # then open http://localhost:8080
node --test                    # unit tests
node scripts/live-check.mjs    # live check against Blood's node ($BLOOD mint default)
node scripts/live-check.mjs EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
```

Or just open `index.html` in a browser. The live slot, node count, and Blood-vs-public-RPC latency update every 15 seconds; the default $BLOOD check runs on load.

## How the verdict works
Score 0–100 from Blood's own signals: caught spoofing +50, masked trades up to +30, spoof records +15, funding chain 3+ hops +15, funded 5+ wallets +15, missing account proof +20, all recent transactions failed +10. CLEAR <10, WATCH <25, CAUTION <50, STOP ≥50. Logic is in `src/logic.js`, covered by `test/logic.test.js`.

## Honest limits
- Verdict quality depends on Blood's node data; an empty spoof/ancestry result means Blood returned none, not a guarantee of safety.
- Latency comparison is from your browser, one sample per refresh, not a benchmark claim.
- Read-only by design: nothing is signed, sent, or traded.

Built for the Blood Client Hackathon (Jan 2–9, 2027). MIT licensed.
