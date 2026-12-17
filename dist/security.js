(function(root){
"use strict";
const sets={upper:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",lower:"abcdefghijklmnopqrstuvwxyz",numbers:"0123456789",symbols:"!@#$%^&*()-_=+[]{}:;,.?"};
const common=/password|qwerty|letmein|welcome|admin|iloveyou|1234|abcd|1111|0000/i;
function evaluate(value){
 const length=Array.from(value).length;
 const types=[/[A-Z]/.test(value),/[a-z]/.test(value),/[0-9]/.test(value),/[^\p{L}\p{N}\s]/u.test(value)];
 const patterns=common.test(value)||/(.)\1{3,}/u.test(value)||/^(.{1,4})\1{2,}$/u.test(value);
 const typeCount=types.filter(Boolean).length;
 let score=length>=20?4:length>=16?3:length>=12?2:length>=8?1:0;
 if(length>=12&&typeCount>=3)score++;
 if(length>=20&&typeCount>=2)score=4;
 if(length<12)score=Math.min(score,1);
 if(patterns)score=Math.min(score,1);
 if(new Set(value).size<=3)score=Math.min(score,1);
 score=length?Math.max(1,Math.min(4,score)):0;
 const suggestions=[];
 if(patterns)suggestions.push("Avoid common words, sequences and repeated patterns.");
 if(length<16)suggestions.push("Choose at least 16 characters when possible.");
 if(typeCount<3)suggestions.push("Use a varied, unpredictable mix of characters or a long passphrase.");
 return {length,typeCount,types,patterns,score,suggestions,rating:["Not evaluated","Weak","Moderate","Strong","Very strong"][score]};
}
function randomIndex(max,provider=globalThis.crypto){if(!Number.isSafeInteger(max)||max<=0||max>4294967296)throw Error("Invalid range");if(!provider?.getRandomValues)throw Error("Secure randomness is unavailable");const limit=Math.floor(4294967296/max)*max,buffer=new Uint32Array(1);do{provider.getRandomValues(buffer)}while(buffer[0]>=limit);return buffer[0]%max;}
function generate(length,types,provider=globalThis.crypto){
 if(!Number.isInteger(length)||length<12||length>64)throw Error("Choose a length from 12–64");
 const groups=types.map(k=>sets[k]);if(!groups.length||groups.some(x=>!x))throw Error("Select at least one character type");
 const pool=groups.join("");const result=groups.map(group=>group[randomIndex(group.length,provider)]);
 while(result.length<length)result.push(pool[randomIndex(pool.length,provider)]);
 for(let i=result.length-1;i>0;i--){const j=randomIndex(i+1,provider);[result[i],result[j]]=[result[j],result[i]]}return result.join("");
}
const api={evaluate,generate,sets};root.SecurePass=api;if(typeof module!=="undefined")module.exports=api;
})(globalThis);
