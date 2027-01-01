// Fresh live evidence: 3 addresses, Blood node only, read-only. Writes EVIDENCE.json
import {createRequire} from "node:module";import {writeFileSync} from "node:fs";
const L=createRequire(import.meta.url)("../src/logic.js");
const RPC="https://node.bloodclient.app/state/rpc";
const TARGETS=[["BLOOD mint","SNKYX2Lf3g146FMDXri48Cqi9cWi3SStbno74Ndpump"],["USDC mint","EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"],["Wrapped SOL","So11111111111111111111111111111111111111112"]];
async function rpc(method,params=[]){const t=Date.now();const r=await fetch(RPC,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method,params})});const j=await r.json();if(j.error)throw new Error(method+" "+j.error.message);return{result:j.result,ms:Date.now()-t};}
const live=await rpc("blood_getLive");
const out={generatedAt:new Date().toISOString(),source:RPC,live:{slot:live.result.slot,nodes:live.result.live?.nodes,ms:live.ms},checks:[]};
for(const[name,address]of TARGETS){
 const parts={};const timings={};
 for(const[m,p]of[["blood_getProof",[address]],["blood_getTerminalSpoofs",[address]],["blood_getFundingAncestry",[address]],["getSignaturesForAddress",[address,{limit:8}]]]){
   const r=await rpc(m,p);timings[m]=r.ms;parts[m==="blood_getProof"?"proof":m==="blood_getTerminalSpoofs"?"spoofs":m==="blood_getFundingAncestry"?"ancestry":"signatures"]=r.result;}
 const receipt=L.makeReceipt(address,parts,0);
 out.checks.push({name,address,timingsMs:timings,verdict:receipt.verdict,lines:receipt.lines,proof:receipt.proof,signatures:receipt.signatures});
 console.log(name,receipt.verdict.level,receipt.verdict.score+"/100","anchor",receipt.proof?.anchorSlot);
}
writeFileSync(new URL("../EVIDENCE.json",import.meta.url),JSON.stringify(out,null,2)+"\n");
console.log("WROTE EVIDENCE.json",out.generatedAt);
