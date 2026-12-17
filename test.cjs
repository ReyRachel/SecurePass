const assert=require('node:assert/strict');
const {webcrypto}=require('node:crypto');
const {evaluate,generate,sets}=require('./dist/security.js');
assert.equal(evaluate('').score,0);
assert.equal(evaluate('password123').rating,'Weak');
assert.equal(evaluate('Lake!2026').rating,'Weak'); // short: conservative rating
assert.equal(evaluate('springlake29').rating,'Moderate');
assert.equal(evaluate('9n@Qw7!Bz3&xE6#L').rating,'Very strong');
assert.equal(evaluate('Password1234567890!').rating,'Weak');
assert.equal(evaluate('aaaaaaaaaaaaaaaaaaaa').rating,'Weak');
const all=Object.keys(sets);
for(const n of [12,20,64]){
 for(let i=0;i<50;i++){
  const p=generate(n,all,webcrypto);
  assert.equal(p.length,n);
  for(const group of Object.values(sets))assert([...p].some(c=>group.includes(c)));
 }
}
for(const k of all){const p=generate(32,[k],webcrypto);assert.equal(p.length,32);assert([...p].every(c=>sets[k].includes(c)))}
assert.throws(()=>generate(20,[],webcrypto));
assert.throws(()=>generate(11,all,webcrypto));
assert.throws(()=>generate(65,all,webcrypto));
console.log('PASS: strength ratings, common patterns, 150 full-set generated passwords, four single-set configurations and invalid inputs.');
