// Precomputes the road/footpath line for every leg of the trip so the map can draw real routes.
// Run after any change to the Stops tab:  node tools/make-routes.mjs
// Driving and walking legs come from the OSRM servers at routing.openstreetmap.de (FOSSGIS).
// Train legs are not routed (no free rail router); the page draws those as a curved dotted line.
import fs from "node:fs";
const SHEET = "1tFVoOYXnMDHfdTJf_jX84IN6nFCpTD9oTy3zd9AFtBw";
const csv = t => fetch(`https://docs.google.com/spreadsheets/d/${SHEET}/gviz/tq?tqx=out:csv&headers=1&sheet=${t}`).then(r => r.text());
function parse(t){ const R=[];let r=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){r.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;r.push(f);R.push(r);r=[];f=""}else f+=c}if(f||r.length){r.push(f);R.push(r)}
  const h=R.shift().map(x=>x.trim());return R.filter(x=>x.some(v=>v.trim())).map(x=>Object.fromEntries(h.map((k,i)=>[k,(x[i]??"").trim()]))); }
const opts = s => (s.Options||"").split("\n").map(l=>l.split("|").map(x=>x.trim())).filter(o=>o.length>=3&&o[1]&&o[2]).map(o=>{const f=(o[5]||"").split(",");return {lat:+o[1],lng:+o[2],mode:o[3]||"",from:f.length>1?{lat:+f[0],lng:+f[1]}:null}});
const days = parse(await csv("Days")), stops = parse(await csv("Stops"));
const out = fs.existsSync("routes.json") ? JSON.parse(fs.readFileSync("routes.json","utf8")) : {};
const keep = {};
const sleep = ms => new Promise(r => setTimeout(r, ms));
for (const d of days){
  const ss = stops.filter(s => s.Day === d.Day && s.Lat && s.Lng).map(s => ({...s, lat:+s.Lat, lng:+s.Lng, opts:opts(s)}));
  for (let k = 1; k < ss.length; k++){
    const p = ss[k-1], s = ss[k];
    // One route per option, each with its own way there if it has one (same rules as legs() in index.html)
    for (const o of s.opts.length ? s.opts : [null]){
    const m = (o && o.mode) || s.Travel || d.Travel || "transit", to = o || s;
    if (m !== "driving" && m !== "walking") continue;
    const a = (o && o.from) || (p.opts.length ? p.opts[0] : p), key = `${a.lat},${a.lng};${to.lat},${to.lng};${m}`;
    if (a.lat === to.lat && a.lng === to.lng) continue;
    if (out[key]){ keep[key] = out[key]; continue; }
    const prof = m === "driving" ? "routed-car/route/v1/driving" : "routed-foot/route/v1/foot";
    const url = `https://routing.openstreetmap.de/${prof}/${a.lng},${a.lat};${to.lng},${to.lat}?overview=full&geometries=polyline`;
    try {
      const j = await fetch(url, {headers:{"User-Agent":"family-trip-site-route-builder"}}).then(r => r.json());
      const r = j.routes && j.routes[0];
      if (r){ keep[key] = {km: +(r.distance/1000).toFixed(1), g: r.geometry}; console.log("Day", d.Day, s.Time, m, keep[key].km, "km"); }
      else console.log("No route", d.Day, s.Time, j.code);
    } catch (e){ console.log("Failed", d.Day, s.Time, e.message); }
    await sleep(1100);
    }
  }
}
fs.writeFileSync("routes.json", JSON.stringify(keep));
console.log(Object.keys(keep).length, "legs saved,", fs.statSync("routes.json").size, "bytes");
