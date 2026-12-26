#!/bin/zsh
D="$(cd "$(dirname "$0")" && pwd)"; N=4
for a in 0 1 2 3; do "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --force-color-profile=srgb --user-data-dir="$D/prof$a" --allow-file-access-from-files --dump-dom "file://$D/export.html#$a,$N,$1" > "$D/out$a.txt" 2>/dev/null & done; wait
node -e '
const fs=require("fs"),D=process.argv[1],O=process.argv[2];fs.mkdirSync(O,{recursive:true});const m={};let t=0;
for(let a=0;a<4;a++){const s=fs.readFileSync(`${D}/out${a}.txt`,"utf8").split("@@")[1];if(!s){console.log("part",a,"failed");continue}const o=JSON.parse(s);for(const id in o){const [u,w,h,cm]=o[id],b=Buffer.from(u.split(",")[1],"base64");fs.writeFileSync(`${O}/${id}.webp`,b);t+=b.length;m[id]=[w,h,cm]}}
fs.writeFileSync(`${D}/sizes.json`,JSON.stringify(m));console.log(Object.keys(m).length,"pieces",(t/1024|0)+" KB")' "$D" "$D/pieces"
