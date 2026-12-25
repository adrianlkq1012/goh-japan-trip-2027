// ---- Outfits: what to wear each day ------------------------------------------
// Our own looks, built from one small set of clothes per person. The pictures in wear/ are drawn by tools/outfits/.
// [width px, height px, real width in cm]
const WSIZE = {"h-puffer":[450,380,96.2],"h-thermal":[199,243,30.7],"h-crew":[448,362,95.7],"h-black":[253,522,54.1],"h-runners":[231,297,22.9],"scarf-green":[165,328,38.2],"duffel":[307,294,48.7],"r-jacket":[434,383,92.7],"r-black":[427,344,91.2],"r-charcoal":[285,522,60.9],"r-sneaker":[231,297,22.9],"tote":[259,333,36],"d-halfzip":[448,407,95.7],"d-shoe":[231,297,22.9],"m-oat":[440,355,94],"scarf-mustard":[165,328,38.2],"h-coat":[423,527,90.4],"h-mock":[448,393,95.7],"h-blackmock":[448,393,95.7],"h-cord":[255,522,54.5],"beanie-charcoal":[189,204,21.9],"gloves-black":[220,290,22.9],"socks-white":[228,245,25.8],"r-thermal":[199,243,30.7],"r-white":[450,400,96.2],"r-jeans":[281,522,60],"r-loafer":[226,297,22.4],"d-coat":[423,465,90.4],"d-roll":[448,415,95.7],"scarf-wine":[165,328,38.2],"m-rose":[436,355,93.2],"m-roll":[438,408,93.6],"h-blouson":[446,380,95.3],"h-stripe":[448,400,95.7],"h-charcoal":[245,522,52.4],"boots-black":[295,330,29.5],"scarf-ice":[165,328,38.2],"sunnies":[279,133,16.8],"r-puffer":[438,380,93.6],"r-ivory":[430,371,91.9],"r-cobalt":[442,341,94.4],"r-ivoryt":[290,522,62],"beanie-cream":[189,204,21.9],"d-padded":[454,400,97],"d-navy":[448,362,95.7],"m-coat":[413,486,88.2],"m-navy":[251,522,53.6],"h-tee":[379,365,81],"h-polo":[448,374,95.7],"h-jeans":[248,522,53],"h-derby":[228,297,22.6],"scarf-cobalt":[165,328,38.2],"bag-black":[210,270,30.9],"r-coat":[411,556,87.8],"r-cardi":[432,342,92.3],"r-tee":[379,328,81],"r-skirt":[243,422,51.9],"scarf-graphite":[165,328,38.2],"d-shirt":[448,400,95.7],"d-cord":[248,522,53],"m-down":[436,380,93.2],"m-shoe":[231,297,22.9]};
// id: [name, why it's in the bag, group]
const WEAR = {
  "h-puffer":["Graphite short puffer","Down or padded, hip length, matt fabric, no logo","Jackets"],
  "h-coat":["Navy wool coat","Straight, just above the knee, hidden buttons","Jackets"],
  "h-blouson":["Black wool jacket","Short and boxy with a stand collar","Jackets"],
  "h-tee":["White T-shirt","Thick cotton, so it never looks like an undershirt","Tops"],
  "h-thermal":["Charcoal Heattech top","Extra Warm on the Fuji days, regular in Tokyo. Matching leggings on the Fuji days","Base layer"],
  "h-mock":["Cream mock-neck knit","The collar stands about 5 cm, no scarf needed indoors","Tops"],
  "h-stripe":["Pale blue striped shirt","Thin stripes, worn loose","Tops"],
  "h-polo":["Chocolate knit polo","Long sleeves, soft collar. Smart without a blazer","Tops"],
  "h-crew":["Grey crew-neck knit","The piece that goes with everything here","Tops"],
  "h-blackmock":["Black mock-neck knit","Fine and smooth, so it reads differently from the wool","Tops"],
  "h-charcoal":["Charcoal wool trousers","Straight, pleated, hem just touching the shoe","Bottoms"],
  "h-jeans":["Indigo straight jeans","Clean wash, no rips. Leggings fit underneath","Bottoms"],
  "h-black":["Black pleated trousers","Straight, slightly wide","Bottoms"],
  "h-cord":["Oat corduroy trousers","Warm and light in colour","Bottoms"],
  "boots-black":["Black grip boots","Waterproof with a deep sole, for ice and steps","Shoes"],
  "h-derby":["Dark brown derbies","Round toe, rubber sole","Shoes"],
  "h-runners":["Grey suede runners","For the long walking days","Shoes"],
  "beanie-charcoal":["Charcoal beanie","","Extras"],"beanie-cream":["Cream beanie","","Extras"],
  "scarf-ice":["Ice blue scarf","","Extras"],"scarf-cobalt":["Cobalt blue scarf","The one bright thing in the bag","Extras"],
  "scarf-green":["Forest green scarf","","Extras"],"scarf-graphite":["Graphite scarf","","Extras"],"scarf-wine":["Wine red scarf","","Extras"],"scarf-mustard":["Mustard scarf","","Extras"],
  "gloves-black":["Black gloves","Touch-screen tips, for the photos","Extras"],
  "sunnies":["Sunglasses","","Extras"],"bag-black":["Small black bag","","Extras"],"tote":["Canvas tote","","Extras"],
  "duffel":["Carry-on bag","","Extras"],"socks-white":["Thick white socks","","Extras"],
  "r-puffer":["Oat short puffer","Down or padded, matt fabric, stops at the hip","Jackets"],
  "r-coat":["Grey wool coat","Long and straight, soft shoulders","Jackets"],
  "r-jacket":["Chocolate short jacket","High neck that closes against the wind","Jackets"],
  "r-thermal":["Cream Heattech top","Extra Warm on the Fuji days, regular in Tokyo. Matching leggings on the Fuji days","Base layer"],
  "r-ivory":["Ivory ribbed knit","High neck, close to the body so jackets sit flat over it","Tops"],
  "r-cardi":["Pale blue cardigan","Worn buttoned, like a sweater","Tops"],
  "r-black":["Black fine knit","Smooth and slim","Tops"],
  "r-white":["White shirt","Crisp cotton, slightly big","Tops"],
  "r-cobalt":["Cobalt blue knit","The one bright thing in the bag","Tops"],
  "r-tee":["White T-shirt","","Tops"],
  "r-charcoal":["Charcoal wide trousers","High waist, long to the shoe","Bottoms"],
  "r-jeans":["Indigo wide jeans","Leggings fit underneath","Bottoms"],
  "r-ivoryt":["Ivory wide trousers","Lined, so they stay warm","Bottoms"],
  "r-skirt":["Black column skirt","With thick tights underneath","Bottoms"],
  "r-sneaker":["White leather sneakers","Plain, no coloured logo","Shoes"],
  "r-loafer":["Chocolate loafers","With thick socks, rubber sole","Shoes"],
  "d-coat":["Sand car coat","Light, above the knee, easy to sit in","Jackets"],
  "d-padded":["Navy padded jacket","Light and windproof","Jackets"],
  "d-shirt":["Pale blue shirt","","Tops"],"d-halfzip":["Light grey half-zip","Opens easily when trains get hot","Tops"],
  "d-roll":["Off-white roll neck","Keeps the neck warm without a scarf","Tops"],"d-navy":["Navy knit","Fine wool or cotton","Tops"],
  "d-cord":["Navy corduroy trousers","","Bottoms"],"d-shoe":["Brown leather sneakers","Cushioned, for long walks","Shoes"],
  "m-coat":["Dusty blue wool coat","Mid length, light in weight","Jackets"],"m-down":["Light grey down jacket","Short, light and very warm","Jackets"],
  "m-oat":["Oat knit","","Tops"],"m-rose":["Dusty rose cardigan","","Tops"],"m-roll":["Cream roll neck","A light colour near the face looks good in photos","Tops"],
  "m-navy":["Navy straight trousers","","Bottoms"],"m-shoe":["Light grey walking shoes","Cushioned, good grip","Shoes"]
};
const WHO = {him:"Him", her:"Her", dad:"Dad", mum:"Mum"};
// top: from the skin outwards. The last one is the jacket, unless flat:1 (no jacket)
const LOOKS = [
 {t:"Boarding pass", idea:"Soft greys for a night on the plane. Light enough for KL, with the warm things in the carry-on.",
  col:[["#a6a8ab","Grey",60],["#53555a","Charcoal",30],["#f4f2ed","White",10]],
  trick:"Leave the sweater off until you're inside the airport. One layer is enough in KL.",
  feel:[["18:00","Ipoh",33],["22:10","KLIA",31],["On board","Cold cabin",null]],
  tips:["Pack these in the carry-on, not the suitcase: Heattech top and leggings, the puffer, beanie, gloves and thick socks. We go straight from Narita to Fuji.","Keep the boots at the very top of a suitcase.","The cabin limit is 7 kg each, so carry the puffer on your arm."],
  him:{top:["h-tee","h-crew"],flat:1,b:"h-charcoal",s:"h-runners",a:["duffel","socks-white"]}, her:{top:["r-tee","r-cardi"],flat:1,b:"r-charcoal",s:"r-sneaker",a:["tote","socks-white"]},
  dad:{top:["d-shirt","d-navy"],flat:1,b:"h-charcoal",s:"d-shoe",a:["duffel","socks-white"]}, mum:{top:["r-tee","m-oat"],flat:1,b:"m-navy",s:"m-shoe",a:["scarf-green","tote"]}},
 {t:"Ash and snow", idea:"The flight outfit, plus the warm things from the carry-on. One of you in ash grey, one in snow white, like the lava and ice around the lakes.",
  col:[["#6b6e73","Ash grey",65],["#e6dfd1","Snow",28],["#2c2928","Black",7]],
  trick:"Trousers should just touch the shoe. No fabric piling up at the ankle.",
  feel:[["09:00","Narita",1],["14:15","Oshino Hakkai",1],["16:00","Lake Yamanaka",-1],["19:00","Gotemba outlets",-2]],
  tips:["At EXPASA (12:30): swap the T-shirt for the Heattech top, put the leggings on, and change into the boots.","The udon shop has tatami seats, so shoes come off. Wear good socks.","Driver: take the puffer off before driving and leave it on the back seat."],
  him:{top:["h-thermal","h-crew","h-puffer"],b:"h-charcoal",s:"boots-black",a:["beanie-charcoal","gloves-black"]}, her:{top:["r-thermal","r-ivory","r-puffer"],b:"r-charcoal",s:"boots-black",a:["beanie-cream","gloves-black"]},
  dad:{top:["h-thermal","d-navy","d-padded"],b:"h-charcoal",s:"boots-black",a:["beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-oat","m-down"],b:"m-navy",s:"boots-black",a:["beanie-cream","gloves-black"]}},
 {t:"Fuji at 8 AM", idea:"The coldest day, so dress like the mountain: snow white on top, ice blue in the middle, navy at the bottom.",
  col:[["#ebe4d6","Snow white",45],["#2f3e5b","Navy denim",40],["#a9bfd2","Ice blue",15]],
  trick:"Short jacket with straight jeans. It makes legs look longer in the Chureito photo.",
  feel:[["08:40","Chureito",-3],["13:25","Oishi Park",1],["15:55","Kawaguchiko",-1],["19:15","Gotemba",-2]],
  tips:["Chureito is about 400 steps and can be icy: boots on, hands free.","Open the jacket on the way up so you don't sweat, close it at the top.","Low winter sun over the lake road: keep the sunglasses in the car.","Dinner and supper are shoes-off, so wear good socks.","Gyukatsu smells stick to wool. Leave the scarf in the car."],
  him:{top:["h-thermal","h-mock","h-puffer"],b:"h-jeans",s:"boots-black",a:["scarf-ice","beanie-charcoal","gloves-black","sunnies"]}, her:{top:["r-thermal","r-ivory","r-cardi","r-puffer"],b:"r-jeans",s:"boots-black",a:["scarf-graphite","beanie-cream","gloves-black"]},
  dad:{top:["h-thermal","d-roll","d-padded"],b:"d-cord",s:"boots-black",a:["scarf-wine","beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-roll","m-down"],b:"m-navy",s:"boots-black",a:["scarf-mustard","beanie-cream","gloves-black"]}},
 {t:"Salt wind", idea:"Navy, cream and washed denim for the sea, with one touch of bamboo green for Hokokuji.",
  col:[["#2a3247","Navy",50],["#34466a","Denim",35],["#3c5a46","Bamboo green",15]],
  trick:"Let the striped collar sit on top of the grey knit, and leave the cuffs showing by a finger.",
  feel:[["10:00","Enoshima",3],["13:00","The beach",5],["15:00","Hokokuji",4],["17:30","Yokohama",2]],
  tips:["It's windy on the beach. Button up and tuck the scarf in.","Lots of stairs on Enoshima, so no smooth soles.","If lunch is on tatami, shoes come off.","Last driving day: coat on the back seat, sunglasses in the door."],
  him:{top:["h-stripe","h-crew","h-coat"],b:"h-jeans",s:"h-runners",a:["scarf-green","sunnies","bag-black"]}, her:{top:["r-thermal","r-ivory","r-jacket"],b:"r-jeans",s:"r-sneaker",a:["scarf-ice","sunnies","tote"]},
  dad:{top:["d-shirt","d-halfzip","d-coat"],b:"d-cord",s:"d-shoe",a:["beanie-charcoal","sunnies"]}, mum:{top:["r-thermal","m-oat","m-coat"],b:"m-navy",s:"m-shoe",a:["scarf-green","sunnies"]}},
 {t:"Black, three ways", idea:"All black for the first day in Tokyo, but in three fabrics: wool, smooth knit and twill. One thin white line breaks it up.",
  col:[["#29292c","Black",85],["#96979a","Grey",10],["#f4f2ed","White line",5]],
  trick:"Mix fabrics, not colours. Then let the white T-shirt show by one finger at the hem.",
  feel:[["09:00","Meiji Jingu",0],["13:15","Cat Street",4],["18:00","Shibuya",1],["20:00","Heading back",-1]],
  tips:["Meiji Jingu has long gravel paths, so flat soles.","Dinner is grilled at the table and the smell stays. Ask if they have a bag for coats.","Her grey coat is on purpose: it stands out in front of the Shibuya lights, where all black disappears."],
  him:{top:["h-tee","h-blackmock","h-blouson"],b:"h-black",s:"boots-black",a:["socks-white","bag-black"]}, her:{top:["r-tee","r-black","r-coat"],b:"r-skirt",s:"boots-black",a:["bag-black","gloves-black"]},
  dad:{top:["h-thermal","d-navy","d-coat"],b:"h-charcoal",s:"d-shoe",a:["beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-roll","m-coat"],b:"h-charcoal",s:"m-shoe",a:["bag-black","gloves-black"]}},
 {t:"Ginza ink", idea:"Navy next to chocolate, this winter's best pairing. The smartest day of the trip.",
  col:[["#2a3247","Navy",50],["#523a2d","Chocolate",35],["#b3c7d9","Pale blue",15]],
  trick:"Show a little white at the neck, so the brown doesn't sit right on the skin.",
  feel:[["09:10","Tsukiji",0],["13:00","Ginza",4],["16:45","KITTE rooftop",2],["20:00","Heading back",-1]],
  tips:["Tsukiji is wet underfoot and you eat standing up. Nothing that drags on the floor.","From 12:00 Ginza's main street is closed to cars, so take the outfit photos there.","Tonkatsu for dinner: hang coats away from the kitchen."],
  him:{top:["h-tee","h-polo","h-coat"],b:"h-charcoal",s:"h-derby",a:["scarf-ice","bag-black"]}, her:{top:["r-thermal","r-cardi","r-jacket"],b:"r-ivoryt",s:"r-loafer",a:["tote","gloves-black"]},
  dad:{top:["h-thermal","d-roll","d-coat"],b:"h-charcoal",s:"d-shoe",a:["scarf-wine","gloves-black"]}, mum:{top:["r-thermal","m-oat","m-coat"],b:"m-navy",s:"m-shoe",a:["scarf-mustard","tote"]}},
 {t:"Gallery white", idea:"Cream on cream, one shade apart. Azabudai Hills is all pale stone and glass, so the clothes match the buildings.",
  col:[["#ebe4d6","Cream",60],["#cfc2a8","Oat",25],["#3b271d","Dark brown",15]],
  trick:"Keep the two creams clearly different, one white and one sandy. Too close looks like a mistake.",
  feel:[["10:30","Ark Hills queue",1],["13:00","Azabudai Hills",4],["17:40","Keyakizaka",2],["20:35","Heading back",-1]],
  tips:["Light trousers and sukiyaki: ask for a paper apron at dinner.","We queue outside from 10:30, so keep the coat closed until lunch.","Inside, take the coat off and it's one clean line of cream."],
  him:{top:["h-thermal","h-mock","h-coat"],b:"h-cord",s:"h-derby",a:["bag-black","gloves-black"]}, her:{top:["r-thermal","r-white","r-coat"],b:"r-ivoryt",s:"r-loafer",a:["scarf-graphite","tote"]},
  dad:{top:["h-thermal","d-halfzip","d-coat"],b:"d-cord",s:"d-shoe",a:["beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-rose","m-coat"],b:"h-charcoal",s:"m-shoe",a:["tote","gloves-black"]}},
 {t:"One blue thing", idea:"Grey and black from head to toe, then one piece in strong blue. Shinjuku brings the rest of the colour.",
  col:[["#8d9094","Greys",60],["#29292c","Black",32],["#2b50b0","Cobalt",8]],
  trick:"One blue thing each, never two.",
  feel:[["09:10","Shinjuku",0],["12:05","3D cat",3],["16:30","Night view",3],["19:40","Kabukicho",-1]],
  tips:["In and out of heated shops all day, so pick a jacket that's quick to take off.","The most walking of any Tokyo day: the runners, not the boots.","The blue is for the photos under the signs. Everything else stays quiet."],
  him:{top:["h-tee","h-crew","h-puffer"],b:"h-black",s:"h-runners",a:["scarf-cobalt","beanie-charcoal","bag-black"]}, her:{top:["r-tee","r-cobalt","r-coat"],b:"r-charcoal",s:"r-sneaker",a:["beanie-cream","bag-black"]},
  dad:{top:["d-shirt","d-halfzip","d-padded"],b:"h-charcoal",s:"d-shoe",a:["beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-oat","m-down"],b:"h-charcoal",s:"m-shoe",a:["beanie-cream","gloves-black"]}},
 {t:"Against the red gate", idea:"Senso-ji is bright red, so none of us wear red. Cream, charcoal and forest green stand out in front of it.",
  col:[["#53555a","Charcoal",50],["#ebe4d6","Cream",35],["#3c5a46","Forest green",15]],
  trick:"Same green scarf on both of you, everything else different. Matching, without a uniform.",
  feel:[["10:15","Senso-ji",1],["12:40","Hoppy Street",4],["16:00","Ginza",3],["20:25","Heading back",-1]],
  tips:["The gyukatsu lunch often has a queue outside, so keep the scarf on.","The farewell buffet is tonight. This outfit works for both, no need to change.","Dad's wine scarf stays off for the gate photo and goes on for dinner."],
  him:{top:["h-thermal","h-stripe","h-coat"],b:"h-charcoal",s:"h-derby",a:["scarf-green","bag-black"]}, her:{top:["r-thermal","r-ivory","r-coat"],b:"r-charcoal",s:"r-loafer",a:["scarf-green","tote"]},
  dad:{top:["d-shirt","d-navy","d-coat"],b:"h-charcoal",s:"d-shoe",a:["scarf-wine","gloves-black"]}, mum:{top:["r-thermal","m-roll","m-coat"],b:"m-navy",s:"m-shoe",a:["scarf-green","bag-black"]}},
 {t:"Soft landing", idea:"Easy layers that come off one by one, because KL is still 26 °C at midnight.",
  col:[["#34466a","Denim",50],["#53555a","Dark layers",35],["#f4f2ed","White",15]],
  trick:"Start with the white T-shirt. It has to look good on its own when we land.",
  feel:[["11:00","Akasaka",2],["12:30","Narita",2],["23:40","KLIA",30]],
  tips:["Wear the heaviest jacket and shoes, and save the space in the suitcase.","Slip-on shoes and no belt make security quicker.","Heattech goes in the suitcase today."],
  him:{top:["h-tee","h-crew","h-blouson"],b:"h-jeans",s:"h-runners",a:["duffel","socks-white"]}, her:{top:["r-tee","r-cardi","r-jacket"],b:"r-jeans",s:"r-sneaker",a:["tote","socks-white"]},
  dad:{top:["d-shirt","d-navy","d-padded"],b:"d-cord",s:"d-shoe",a:["duffel","socks-white"]}, mum:{top:["r-tee","m-rose","m-down"],b:"m-navy",s:"m-shoe",a:["tote","socks-white"]}}
];

// ---- Flat lay: every piece at its real size (in cm) on a 200 cm wide table ----
const OF_OFF = /^(scarf|gloves|beanie)/;
let ofWho = localStorage.getItem("gjo-who") || "him", ofDay = 0, ofIn = false;
if (!WHO[ofWho]) ofWho = "him";
function flatLay(o){
  const h = id => WSIZE[id][1] / WSIZE[id][0] * WSIZE[id][2], out = [];
  const put = (id, x, y, k = 1, r = 0, z = 1, n = 0, role = "") => out.push({id, x, y, w: WSIZE[id][2] * k, h: h(id) * k, r, z, n, role});
  const tops = o.top.slice(), jacket = o.flat ? null : tops.pop(), base = tops[0], mids = tops.slice(1), tee = /tee|shirt|stripe/.test(base);
  const long = jacket && h(jacket) > 90;
  let H = 200, right = 130;
  if (jacket){
    put(jacket, 2, 3, 1, -1.5, 3, o.top.length, "jacket");
    if (mids.length === 2){ put(mids[0], 99, 0, .96, -1, 1, 2, "under"); put(mids[1], 106, 15, .96, 2, 2, 3, "mid"); }
    else if (mids.length === 1 && !/thermal/.test(base) && !/tee/.test(base)){ put(base, 98, 0, .96, -2, 1, 1, "under"); put(mids[0], 105, 16, .96, 2, 2, 2, "mid"); }
    else put(mids[0], 102, 6, 1, 2, 2, 2, "mid");
    const showBase = /thermal|tee/.test(base), px = long ? 75 : 66;
    if (showBase) put(base, long ? 2 : tee ? 3 : 14, long ? 124 : 88, tee ? (long ? .5 : .74) : long ? 1.16 : 1.3, -2, 1, 1, "base");
    put(o.b, px, long ? Math.max(90, h(jacket) - 20) : 84, 1, 1, 2, 0, "bottom");
    put(o.s, showBase && long ? 40 : 20, showBase ? (long ? 142 : 146) : (long ? 128 : 104), long && showBase ? 1.36 : 1.45, -4, 2, 0, "shoes");
    right = px + WSIZE[o.b][2] + 3;
  } else {
    put(tops[1], 2, 6, 1, -2, 2, 2, "mid"); put(tops[0], /tee/.test(tops[0]) ? 110 : 102, 4, 1, 2, 1, 1, "base");
    put(o.b, 74, 84, 1, 0, 2, 0, "bottom"); put(o.s, 20, 104, 1.5, -5, 2, 0, "shoes"); right = 77 + WSIZE[o.b][2];
  }
  // extras fill the right side: tall ones first, small ones in what is left
  const ord = o.a.slice().sort((a, b) => h(b) - h(a)), y = jacket ? (long ? 94 : 91) : 88, scarf = ord.some(id => /scarf/.test(id)); let x = right, cy = y;
  ord.forEach((id, i) => {
    const s = /scarf/.test(id), k = s ? .93 : /duffel/.test(id) ? 1.1 : /sunnies/.test(id) ? 1.8 : /socks/.test(id) ? 1.35 : /tote/.test(id) ? (scarf ? 1 : 1.2) : /bag/.test(id) ? (scarf ? 1.12 : 1.45) : scarf ? 1.38 : 1.5, w = WSIZE[id][2] * k, hh = h(id) * k;
    put(id, Math.min(s ? x : scarf ? x + 1 : x + (198 - x - w) / 2, 199 - w), cy + (scarf && !s && ord.length < 3 ? 34 : 0), k, [3, -4, 5, -3][i], s ? 2 : 3, 0, "extra");
    if (s) x += w; else cy += hh - (scarf && ord.length > 3 ? 5 : 1);
  });
  H = Math.max(...out.map(p => p.y + p.h)) + 3;
  return {H, list: out};
}
function flatHtml(o, small){
  const f = flatLay(o);
  return '<div class="of-board' + (small ? " sm" : "") + '" style="aspect-ratio:200/' + f.H.toFixed(1) + '">' + f.list.map(p =>
    '<div class="of-p" data-id="' + p.id + '" data-role="' + p.role + '" style="left:' + (p.x / 2).toFixed(2) + "%;top:" + (p.y / f.H * 100).toFixed(2) + "%;width:" + (p.w / 2).toFixed(2) + "%;z-index:" + p.z + ";--r:" + p.r + 'deg"><img src="wear/' + p.id + '.webp" width="' + WSIZE[p.id][0] + '" height="' + WSIZE[p.id][1] + '" alt="' + (small ? "" : esc(WEAR[p.id][0])) + '" loading="lazy" decoding="async">' +
    (p.n && !small ? "<i>" + p.n + "</i>" : "") + "</div>").join("") + "</div>";
}
// ---- Weather: the plan is for a normal early February. The live forecast adjusts it about 2 weeks before.
function ofAdvice(i){
  const d = DAYS[i], f = d && forecast[d.Day]; if (!f || i === 0) return null;
  const t = TYPICAL[d["Weather area"]] || [9, 0], a = [], thermal = LOOKS[i].him.top[0] === "h-thermal";
  if (f.hi <= t[0] - 3 || f.lo <= t[1] - 4) a.push("Colder than usual: " + (thermal ? "" : "add the Heattech top, and ") + "take the beanie, scarf and gloves");
  else if (f.hi >= t[0] + 4) a.push(thermal ? "Milder than usual: skip the Heattech" : "Milder than usual: you can leave the scarf");
  if (f.snow >= 1) a.push("Snow: wear the grip boots"); else if (f.rain >= 50) a.push("Rain likely: take an umbrella and avoid suede shoes");
  if (f.wind >= 30 && !/scarf and/.test(a[0] || "")) a.push("Windy: take a scarf");
  return {hi: Math.round(f.hi), lo: Math.round(f.lo), a};
}
const ofLayers = (o) => o.top.length;
function ofFeels(i){ const v = LOOKS[i].feel.map(x => x[2]).filter(x => x != null); return [Math.min(...v), Math.max(...v)]; }

// Small card on each day, right under the weather
function drawOutfitCard(d){
  const box = document.getElementById("ofcard"), i = +d.Day, L = LOOKS[i]; if (!box) return; if (!L){ box.innerHTML = ""; return; }
  const o = L[ofWho], f = ofFeels(i), adv = ofAdvice(i);
  const th = [o.top[o.top.length - 1], o.top[o.top.length - 2], o.b, o.s];
  box.innerHTML = '<a class="ofc" href="#outfits-' + i + '"><span class="ofc-p">' + th.map((id, k) => '<img src="wear/' + id + '.webp" alt="" style="width:' + (WSIZE[id][2] * (k === 3 ? 1.1 : .56)).toFixed(0) + 'px">').join("") + "</span>" +
    '<span class="ofc-t"><small>What to wear</small><b>' + esc(L.t) + "</b><span>" + ofLayers(o) + " layers · feels like " + f[0] + " to " + f[1] + " °C</span>" + '<em>' + L.col.map(c => '<i style="background:' + c[0] + '"></i>').join("") + "</em></span><u>›</u></a>" +
    (adv && adv.a.length ? '<div class="ofc-a">' + esc(adv.a[0]) + "</div>" : "");
}
// ---- The page ----
function ofPieces(o){ return [...o.top, o.b, o.s, ...o.a]; }
function drawOutfits(){
  const v = document.getElementById("ofview"), i = ofDay, L = LOOKS[i], d = DAYS[i]; if (!v || !d || !L) return;
  const o = L[ofWho], adv = ofAdvice(i), f = ofFeels(i), nTop = o.top.length, chipsX = v.querySelector(".of-days")?.scrollLeft;
  const inside = id => (!o.flat && id === o.top[nTop - 1]) || OF_OFF.test(id) || (id === "sunnies");
  const lay = o.top.map((id, k) => [id, k + 1]), rest = [o.b, o.s, ...o.a].map(id => [id, 0]);
  const li = ([id, n]) => '<button type="button" class="of-li" data-id="' + id + '">' + (n ? "<i>" + n + "</i>" : '<i class="no"></i>') + "<span><b>" + esc(WEAR[id][0]) + "</b>" + (WEAR[id][1] ? "<small>" + esc(WEAR[id][1]) + "</small>" : "") + "</span></button>";
  v.innerHTML = '<div class="ck-top"><a class="ck-back" href="#">‹ Back to the plan</a></div><h1>Outfits</h1><p class="ck-sub">One look a day, all from one small suitcase each.</p>' +
    '<div class="of-days">' + DAYS.slice(0, LOOKS.length).map((x, k) => '<button type="button" data-d="' + k + '" class="' + (k === i ? "on" : "") + '" style="--dc:' + dcol(x) + '"><b>Day ' + x.Day + "</b>" + esc(fmtDate(x.Date).replace(/,? .*$/, "")) + "</button>").join("") + "</div>" +
    '<div class="of-who" role="group" aria-label="Whose outfit">' + Object.entries(WHO).map(([k, n]) => '<button type="button" data-w="' + k + '" aria-pressed="' + (k === ofWho) + '">' + n + "</button>").join("") + "</div>" +
    '<div class="of-head"><small>Day ' + d.Day + " · " + esc(d.Title) + "</small><h2>" + esc(L.t) + "</h2><p>" + esc(L.idea) + "</p></div>" +
    '<div class="of-sheet' + (ofIn ? " in" : "") + '" style="--dc:' + dcol(d) + '">' + flatHtml(o) +
      '<div class="of-tog" role="group" aria-label="Outside or inside"><button type="button" data-in="0" aria-pressed="' + !ofIn + '">Outside</button><button type="button" data-in="1" aria-pressed="' + ofIn + '">Inside</button></div></div>' +
    '<p class="of-cap" id="ofcap">' + ofCap(o) + "</p>" +
    (adv ? '<div class="of-adv"><b>Forecast ' + adv.lo + " to " + adv.hi + " °C.</b> " + (adv.a.length ? esc(adv.a.join(". ")) + "." : "Close to normal, so wear it as shown.") + "</div>" : "") +
    '<div class="of-feel">' + L.feel.map(([t, p, c]) => "<div><small>" + esc(/^\d/.test(t) ? t12(t) : t) + "</small><b>" + (c == null ? "~20°" : c + "°") + "</b><span>" + esc(p) + "</span></div>").join("") + '</div><p class="of-note">What it feels like with the wind, in a normal early February.</p>' +
    '<h3>Layers, from the skin out</h3><div class="of-list">' + lay.map(li).join("") + "</div><h3>The rest</h3>" + '<div class="of-list">' + rest.map(li).join("") + "</div>" +
    '<h3>Colours</h3><div class="of-pal">' + L.col.map(c => '<div style="flex:' + Math.max(c[2], 13) + '"><i style="background:' + c[0] + '"></i><b>' + esc(c[1]) + "</b><small>" + c[2] + "%</small></div>").join("") + "</div>" +
    '<div class="of-trick"><b>The trick</b>' + esc(L.trick) + "</div>" +
    '<h3>All of us together</h3><div class="of-fam">' + Object.entries(WHO).map(([k, n]) => '<button type="button" data-w="' + k + '" class="' + (k === ofWho ? "on" : "") + '">' + [L[k].top[L[k].top.length - 1], L[k].b, L[k].s].map(id => '<img src="wear/' + id + '.webp" alt="" loading="lazy" style="width:' + (WSIZE[id][2] * (id === L[k].s ? 1.25 : .72)).toFixed(0) + '%">').join("") + "<b>" + n + "</b></button>").join("") + "</div>" +
    '<h3>Good to know</h3><ul class="of-tips">' + L.tips.map(t => "<li>" + esc(ampm(t)) + "</li>").join("") + "</ul>" +
    '<div class="of-nav">' + (i ? '<button type="button" data-d="' + (i - 1) + '">‹ ' + esc(LOOKS[i - 1].t) + "</button>" : "<span></span>") + (i < LOOKS.length - 1 ? '<button type="button" data-d="' + (i + 1) + '">' + esc(LOOKS[i + 1].t) + " ›</button>" : "") + "</div>" + packHtml();
  const strip = v.querySelector(".of-days"), on = strip.querySelector(".on"); strip.scrollLeft = chipsX ?? 0;
  const l = on.offsetLeft - strip.clientWidth / 2 + on.offsetWidth / 2; strip.scrollTo({left: l, behavior: chipsX == null ? "auto" : "smooth"});
  v.querySelectorAll(".of-board .of-p").forEach(p => { if (inside(p.dataset.id)) p.classList.add("offin"); });
}
const ofCap = o => ofIn ? (o.flat ? "On the plane: both layers on, socks over the feet." : "In the car, on trains and in shops: take off the faded pieces.") : o.flat ? "Walking to the car and around the airport: just number 1." : "Numbers show the order, starting from the skin.";

// ---- Packing list: adds up every look, so nothing extra goes in the suitcase ----
function packHtml(){
  const use = {}; LOOKS.forEach((L, i) => ofPieces(L[ofWho]).forEach(id => (use[id] ??= []).push(i)));
  const done = JSON.parse(localStorage.getItem("gjo-pack") || "{}"), groups = ["Jackets", "Base layer", "Tops", "Bottoms", "Shoes", "Extras"], ids = Object.keys(use), key = id => ofWho + ":" + id;
  const n = ids.filter(id => done[key(id)]).length;
  return '<div class="of-pack" id="ofpack"><h2>Pack for ' + (ofWho === "him" || ofWho === "her" ? ofWho : WHO[ofWho]) + '</h2><p class="ck-sub"><span id="ofn">' + n + "</span> of " + ids.length + " packed. This is everything for all ten looks. Ticks are saved on this phone.</p>" +
    groups.map(g => { const its = ids.filter(id => WEAR[id][2] === g); return its.length ? "<h3>" + g + "</h3>" + its.map(id => '<label class="of-pk"><input type="checkbox" data-k="' + key(id) + '"' + (done[key(id)] ? " checked" : "") + '><span class="im"><img src="wear/' + id + '.webp" alt="" loading="lazy"></span><span><b>' + esc(WEAR[id][0]) + (/thermal/.test(id) ? " × " + Math.ceil(use[id].length / 2) + ", with leggings" : /tee/.test(id) && use[id].length > 1 ? " × " + Math.ceil(use[id].length / 2) : id === "socks-white" ? ", plus 6 more pairs" : "") + "</b><small>Day " + use[id].join(", ") + "</small></span></label>").join("") : ""; }).join("") + "</div>";
}
function ofOpen(hash){
  const m = /^#outfits(?:-(\d+))?$/.exec(hash); if (!m) return false;
  ofDay = m[1] != null ? Math.min(+m[1], LOOKS.length - 1) : (typeof current === "number" ? Math.min(current, LOOKS.length - 1) : 0); ofIn = false;
  drawOutfits(); return true;
}
function ofStrip(){ const s = document.querySelector("#ofview .of-days"), on = s && s.querySelector(".on"); if (on) s.scrollLeft = on.offsetLeft - s.clientWidth / 2 + on.offsetWidth / 2; }
function ofGo(k){ if (k < 0 || k >= LOOKS.length) return; ofDay = k; ofIn = false; history.replaceState(null, "", "#outfits-" + k); drawOutfits();
  const y = document.querySelector("#ofview .of-days").offsetTop - 8; if (window.scrollY > y + 40) window.scrollTo({top: y}); }
document.addEventListener("DOMContentLoaded", () => {
  const v = document.getElementById("ofview"); if (!v) return;
  v.addEventListener("click", e => {
    const b = e.target.closest("button"); const p = e.target.closest(".of-p");
    if (b){
      if (b.dataset.d != null) return ofGo(+b.dataset.d);
      if (b.dataset.w){ ofWho = b.dataset.w; localStorage.setItem("gjo-who", ofWho); drawOutfits(); return; }
      if (b.dataset.in != null){ ofIn = b.dataset.in === "1"; v.querySelector(".of-sheet").classList.toggle("in", ofIn); v.querySelectorAll(".of-tog button").forEach(x => x.setAttribute("aria-pressed", String((x.dataset.in === "1") === ofIn))); document.getElementById("ofcap").textContent = ofCap(LOOKS[ofDay][ofWho]); return; }
      if (b.dataset.id) return ofPick(b.dataset.id, true);
    } else if (p) ofPick(p.dataset.id);
  });
  v.addEventListener("change", e => { const k = e.target.dataset.k; if (!k) return; const s = JSON.parse(localStorage.getItem("gjo-pack") || "{}"); if (e.target.checked) s[k] = 1; else delete s[k]; localStorage.setItem("gjo-pack", JSON.stringify(s)); document.getElementById("ofn").textContent = v.querySelectorAll(".of-pk input:checked").length; });
  // swipe the flat lay to change day
  let x0 = null, y0 = 0;
  v.addEventListener("touchstart", e => { x0 = e.target.closest(".of-sheet") ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, {passive: true});
  v.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) ofGo(ofDay + (dx < 0 ? 1 : -1)); }, {passive: true});
});
function ofPick(id, scroll){
  const v = document.getElementById("ofview"), was = v.querySelector('.of-p.pick')?.dataset.id;
  v.querySelectorAll(".pick").forEach(x => x.classList.remove("pick")); v.querySelector(".of-board").classList.toggle("has", was !== id);
  if (was === id) { document.getElementById("ofcap").innerHTML = ofCap(LOOKS[ofDay][ofWho]); return; }
  v.querySelectorAll('.of-p[data-id="' + id + '"], .of-li[data-id="' + id + '"]').forEach(x => x.classList.add("pick"));
  document.getElementById("ofcap").innerHTML = "<b>" + esc(WEAR[id][0]) + "</b>" + (WEAR[id][1] ? ". " + esc(WEAR[id][1]) : "");
  if (scroll) v.querySelector(".of-sheet").scrollIntoView({block: "center", behavior: "smooth"});
}
