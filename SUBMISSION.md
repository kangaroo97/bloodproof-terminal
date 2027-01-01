# BloodProof Terminal — submission draft (NOT submitted, final submit needs Mr. Rush approval)

**One line:** A trade can lie about where it came from. BloodProof checks, using Blood Client's own proof, terminal-spoof, and funding-ancestry data that no normal RPC has.

**What it does:** Paste any Solana mint or wallet, get one verdict (CLEAR/WATCH/CAUTION/STOP) with five plain proof lines, live slot/node feed, Blood-vs-public-RPC latency, latest transactions, and a downloadable receipt JSON per check.

**Built on Blood as core:** `blood_getLive`, `blood_getProof`, `blood_getTerminalSpoofs`, `blood_getFundingAncestry` drive every screen; `getSignaturesForAddress` only lists recent transactions.

**Why no-RPC matters:** normal RPC answers must be trusted; Blood returns proof material (anchor slot, account hash, data hash) that can be checked, and spoof/ancestry signals that only exist because Blood reads the raw feed.

**Open source:** MIT, zero dependencies, `node --test` unit tests, `node scripts/live-check.mjs` live verification.

**Demo:** https://kangaroo97.github.io/bloodproof-terminal/
**Repo:** https://github.com/kangaroo97/bloodproof-terminal
**Evidence:** EVIDENCE.json, fresh 2027-01-01, 3 addresses, re-runnable via `node scripts/evidence.mjs`.
**Video:** demo.mp4 in repo, 75s, real live checks, with voiceover (script in VO-SCRIPT.txt).

**Open questions before submitting:** submission form link, payout rail/currency, Indonesia eligibility confirmation.
