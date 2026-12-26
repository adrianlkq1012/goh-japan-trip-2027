// Checks outfits.js: node tools/outfits/check.js (from the repo folder). Ends with "All good" or a list of problems.
const fs = require("fs"), vm = require("vm");
const A = ["Sepang","Fujiyoshida","Fujiyoshida","Kamakura","Tokyo","Tokyo","Tokyo","Tokyo","Tokyo","Tokyo"];
const c = vm.createContext({localStorage:{getItem:()=>null,setItem(){}}, document:{addEventListener(){}}, console, DAYS:A.map((a,i)=>({Day:i,"Weather area":a})), forecast:{}, TYPICAL:{"Sepang":[31,23],"Fujiyoshida":[5,-5],"Kamakura":[9,2],"Tokyo":[9,0]}});
vm.runInContext(fs.readFileSync("outfits.js","utf8") + ";globalThis.X={LOOKS,WEAR,WSIZE,OWN,mixSay,mixOf,flatLay,warmth,heat,heatSay,dress,ofNum,ofPieces,ofMatch,ofFour,OF_BAD}", c);
const X = c.X, {LOOKS, WEAR, WSIZE, OWN} = X, bad = [], use = new Set(["r-legs"]);
LOOKS.forEach((L,i) => ["him","her","dad","mum"].forEach(k => (L[k].mix || [L[k]]).forEach(m => X.ofPieces(X.dress(i,m,k)).forEach(x => use.add(x)))));
for (const w in OWN) Object.values(OWN[w].closet).flat().forEach(i => use.add(i));
for (const i of use) if (!WEAR[i] || !WSIZE[i] || !fs.existsSync("wear/" + i + ".webp")) bad.push("no picture or name: " + i);
const spare = fs.readdirSync("wear").map(f => f.slice(0,-5)).filter(i => !use.has(i)); if (spare.length) bad.push("unused pictures: " + spare);
// one outfit: right Heattech, every piece on the table and inside it, layers numbered 1, 2, 3
const test = (i,m,w) => {
  const d = X.dress(i,m,w), f = X.flatLay(d), e = [];
  if (d.top.filter(x => /thermal/.test(x)).length !== (d.heat ? 1 : 0) || !!d.legs !== (d.heat === 2)) e.push("Heattech");
  if (new Set(d.top).size !== d.top.length) e.push("same piece twice"); if (f.list.length !== X.ofPieces(d).length) e.push("lost piece");
  if (/undefined|NaN/.test(JSON.stringify([d,f,X.heatSay(i,d,w),X.mixSay(i,m,w)]))) e.push("undefined");
  for (const p of f.list) if (p.x < 0 || p.y < 0 || p.x + p.w > 200.5) e.push("off the table " + p.id);
  if (!"12345".startsWith(d.top.filter(x => !/thermal/.test(x)).map(x => X.ofNum(d,x)).join(""))) e.push("numbers");
  return [e,d,f.H];
};
const pair = {him:"her", her:"him"}, fires = ["","🔥","🔥🔥"];
for (const w in OWN){ console.log("\n" + w); LOOKS.forEach((L,i) => console.log("Day", i, L[w].mix.map(m => { const [e,d] = test(i,m,w); if (e.length) bad.push([w,i,m.n,e]); return m.n + " " + X.warmth(m,w) + fires[d.heat]; }).join(" | "))); }
LOOKS.forEach((L,i) => { if (!X.ofMatch(X.dress(i,L.him.mix[0],"him"),"him",X.dress(i,L.her.mix[0],"her"),"her").ok) bad.push("Day " + i + ": the two picks don't match"); });
// every own mix, in normal, colder and milder weather
let n = 0;
for (const s of [0,1,-1]){ c.forecast = {}; if (s) A.forEach((a,i) => { const t = c.TYPICAL[a]; c.forecast[i] = {hi:t[0]-5*s, lo:t[1]-5*s}; });
  for (const w in OWN){ const C = Object.values(OWN[w].closet); for (const j of C[0]) for (const t of C[1]) for (const b of C[2]) for (const h of C[3]) for (let i = 0; i < 10; i++){ n++; const [e] = test(i, X.mixOf(w,j,t,b,h,LOOKS[i][w].a), w); if (e.length) bad.push([s,w,i,j,t,b,h,e]); } } }
c.forecast = {};
// Surprise me: 100 presses in a row for each person and day
let draws = 0; const few = [];
for (const w in OWN) for (let i = 0; i < 10; i++){
  vm.runInContext(`ofDay=${i};ofWho="${w}";ofSel="own";ofOwn=ofFour(LOOKS[${i}].${w});ofSeen=new Set()`, c); const seen = new Set(), other = X.dress(i, LOOKS[i][pair[w]].mix[0], pair[w]), C = Object.values(OWN[w].closet);
  const good = x => { const m = X.mixOf(w,...x,LOOKS[i][w].a); return !X.OF_BAD.test(X.mixSay(i,m,w)) && X.ofMatch(X.dress(i,m,w),w,other,pair[w]).ok; }; let all = 0; // how many there are to show
  for (const j of i ? C[0] : [C[0][0]]) for (const t of C[1]) for (const b of C[2]) for (const h of i ? C[3] : C[3].filter(x => /run/.test(x))) if (good([j,t,b,h])) all++;
  for (let k = 0; k < 100; k++){ draws++;
    const was = vm.runInContext("ofOwn.slice()", c), x = vm.runInContext("ofOwn=ofRandom()", c), m = X.mixOf(w,...x,LOOKS[i][w].a), say = X.mixSay(i,m,w), diff = x.filter((id,q) => id !== was[q] && (i || q)).length;
    if (diff < (seen.size < all / 2 ? 2 : 1)) bad.push(["surprise changes only " + diff, w, i, x]); if (X.OF_BAD.test(say)) bad.push(["surprise", w, i, x, say]); if (!X.ofMatch(X.dress(i,m,w),w,other,pair[w]).ok) bad.push(["surprise doesn't match", w, i, x]);
    if (seen.has(x.join()) && seen.size < all - 1) bad.push(["surprise repeats after " + seen.size + " of " + all, w, i]); seen.add(x.join()); }
  few.push(w + i + ":" + all); }
console.log("\n" + n + " own mixes, " + draws + " surprises. Good ones to show: " + few.join(" "));
console.log(bad.length ? "PROBLEMS " + bad.length + "\n" + bad.slice(0,12).map(x => JSON.stringify(x)).join("\n") : "All good"); process.exitCode = bad.length ? 1 : 0;
