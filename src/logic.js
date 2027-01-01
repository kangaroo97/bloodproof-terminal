(function(root,factory){const api=factory();if(typeof module!=="undefined")module.exports=api;root.BloodProofLogic=api;})(typeof self!=="undefined"?self:this,function(){
const BASE58=/^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
function isAddress(v){return typeof v==="string"&&BASE58.test(v.trim());}
function short(v,n=6){if(!v)return "—";return v.length>2*n+1?v.slice(0,n)+"…"+v.slice(-n):v;}
function verdict({spoofs,ancestry,proof,signatures}={}){
 const reasons=[];let score=0;
 const masked=spoofs?.totalMaskedTrades||0, caught=!!spoofs?.caughtSpoofing, spoofCount=spoofs?.spoofs?.length||0;
 if(caught){score+=50;reasons.push("Blood caught terminal spoofing on this address.");}
 if(masked>0){score+=Math.min(30,masked*3);reasons.push(masked+" masked trade(s) carry a foreign terminal mark.");}
 if(spoofCount>0&&!caught){score+=15;reasons.push(spoofCount+" spoof record(s) returned by Blood.");}
 const hops=ancestry?.hops||0, children=ancestry?.fundedChildren?.length||0;
 if(hops>=3){score+=15;reasons.push("Funding chain is "+hops+" hops deep.");}
 if(children>=5){score+=15;reasons.push("This wallet funded "+children+" other wallets.");}
 if(ancestry?.rootFunder)reasons.push("Root funder identified: "+short(ancestry.rootFunder)+".");
 if(proof?.exists){reasons.push("Account proof anchored at slot "+proof.anchorSlot+".");}
 else if(proof){score+=20;reasons.push("No existing account proof was returned.");}
 const errs=(signatures||[]).filter(s=>s.err).length;
 if(signatures?.length&&errs===signatures.length){score+=10;reasons.push("All "+errs+" latest transactions failed.");}
 else if(errs)reasons.push(errs+" of "+signatures.length+" latest transactions failed.");
 if(!reasons.length)reasons.push("No spoof, bundle, or proof warning returned by Blood.");
 score=Math.min(100,score);
 const level=score>=50?"STOP":score>=25?"CAUTION":score>=10?"WATCH":"CLEAR";
 return {score,level,reasons};
}
function fiveLines(address,v,proof,spoofs){
 return [
  "We checked "+short(address,8)+" on Blood Client, no normal RPC in the middle.",
  "Verdict: "+v.level+" ("+v.score+"/100). "+v.reasons[0],
  "Masked trades: "+(spoofs?.totalMaskedTrades||0)+". Spoofing caught: "+(spoofs?.caughtSpoofing?"yes":"no")+".",
  proof?.exists?"Proof anchor slot "+proof.anchorSlot+", account hash "+short(proof.accountHash,8)+".":"No account proof anchor returned.",
  "Every number below is a receipt you can re-run yourself."
 ];
}
function makeReceipt(address,data,latencyMs,at=new Date().toISOString()){
 const v=verdict(data);
 return {id:"bp-"+Date.parse(at)+"-"+address.slice(0,6),at,address,verdict:v,lines:fiveLines(address,v,data.proof,data.spoofs),latencyMs,
  proof:data.proof?{exists:data.proof.exists,anchorSlot:data.proof.anchorSlot,accountSlot:data.proof.accountSlot,accountHash:data.proof.accountHash,dataSha256:data.proof.dataSha256,anchorBlockId:data.proof.anchorBlockId}:null,
  spoofs:data.spoofs||null,ancestry:data.ancestry||null,
  signatures:(data.signatures||[]).map(s=>({signature:s.signature,slot:s.slot,err:s.err||null,blockTime:s.blockTime||null})),
  source:"https://node.bloodclient.app/state/rpc",methods:["blood_getLive","blood_getProof","blood_getTerminalSpoofs","blood_getFundingAncestry","getSignaturesForAddress"]};
}
return {isAddress,short,verdict,fiveLines,makeReceipt};
});
