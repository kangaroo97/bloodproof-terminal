// Live integration check against Blood Client's public node. Read-only.
import {createRequire} from "node:module";const L=createRequire(import.meta.url)("../src/logic.js");
const RPC="https://node.bloodclient.app/state/rpc";
const address=process.argv[2]||"SNKYX2Lf3g146FMDXri48Cqi9cWi3SStbno74Ndpump";
async function rpc(method,params=[]){const t=Date.now();const r=await fetch(RPC,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method,params})});const j=await r.json();if(j.error)throw new Error(method+" "+j.error.message);console.log(method,"ok",Date.now()-t,"ms");return j.result;}
const live=await rpc("blood_getLive");console.log("slot",live.slot,"nodes",live.live?.nodes);
const [proof,spoofs,ancestry,signatures]=await Promise.all([rpc("blood_getProof",[address]),rpc("blood_getTerminalSpoofs",[address]),rpc("blood_getFundingAncestry",[address]),rpc("getSignaturesForAddress",[address,{limit:8}])]);
const receipt=L.makeReceipt(address,{proof,spoofs,ancestry,signatures},0);
console.log(receipt.lines.join("\n"));console.log("VERDICT",receipt.verdict.level,receipt.verdict.score+"/100");
if(!proof.exists||!proof.anchorSlot)process.exit(1);
