// ---- Outfits: what to wear each day ------------------------------------------
// "Him" uses his real clothes (ids starting a-). The others are ideas until we know what they own.
// The pictures in wear/ are drawn by tools/outfits/, never photos.
// [width px, height px, real width in cm]
const WSIZE = {"h-thermal":[199,243,30.7],"scarf-green":[165,328,38.2],"duffel":[307,294,48.7],"r-jacket":[434,383,92.7],"r-black":[427,344,91.2],"r-charcoal":[285,522,60.9],"r-sneaker":[231,297,22.9],"tote":[259,333,36],"d-halfzip":[448,407,95.7],"d-shoe":[231,297,22.9],"m-oat":[440,355,94],"scarf-mustard":[165,328,38.2],"beanie-charcoal":[189,204,21.9],"gloves-black":[220,290,22.9],"socks-white":[228,245,25.8],"r-thermal":[199,243,30.7],"r-white":[450,400,96.2],"r-jeans":[281,522,60],"r-loafer":[226,297,22.4],"d-coat":[423,465,90.4],"d-roll":[448,415,95.7],"scarf-wine":[165,328,38.2],"m-rose":[436,355,93.2],"m-roll":[438,408,93.6],"h-charcoal":[245,522,52.4],"boots-black":[295,330,29.5],"scarf-ice":[165,328,38.2],"sunnies":[279,133,16.8],"r-puffer":[438,380,93.6],"r-ivory":[430,371,91.9],"r-cobalt":[442,341,94.4],"r-ivoryt":[290,522,62],"beanie-cream":[189,204,21.9],"d-padded":[454,400,97],"d-navy":[448,362,95.7],"m-coat":[413,486,88.2],"m-navy":[251,522,53.6],"h-tee":[379,365,81],"bag-black":[210,270,30.9],"r-coat":[411,556,87.8],"r-cardi":[432,342,92.3],"r-tee":[379,328,81],"r-skirt":[243,422,51.9],"scarf-graphite":[165,328,38.2],"d-shirt":[448,400,95.7],"d-cord":[248,522,53],"m-down":[436,380,93.2],"m-shoe":[231,297,22.9],"a-leather":[457,369,97.6],"a-zip":[446,369,95.3],"a-half":[457,407,97.6],"a-blue":[282,522,60.3],"a-runner":[231,297,22.9],"a-brown":[459,368,98.1],"a-knit":[459,355,98.1],"a-hood":[452,451,96.6],"a-indigo":[276,522,59],"a-washed":[457,369,97.6],"a-cardi":[450,378,96.2],"a-boot":[295,330,29.5],"a-bjean":[276,522,59],"a-coat":[434,576,92.7],"a-polo":[452,366,96.6],"a-vest":[275,321,58.8],"a-trouser":[269,522,57.5]};
// id: [name, why it's in the bag, group]
const WEAR = {
  "a-coat":["Long black coat","Double-breasted, below the knee. Buttoned up, it covers the most","Jackets"],
  "a-brown":["Dark brown field jacket","Corduroy collar that stands up against the wind, two big pockets","Jackets"],
  "a-leather":["Black leather jacket","Short and boxy, silver zip. Wipes clean after a grilled dinner","Jackets"],
  "a-washed":["Washed black jacket","Faded cotton, corduroy collar. For the milder days","Jackets"],
  "a-hood":["Light grey hoodie","The hood sits over a jacket collar and keeps the neck warm","Tops"],
  "a-half":["Dark half-zip","Closes right up to the chin","Tops"],
  "a-knit":["Light grey knit","Goes with all four jackets","Tops"],
  "a-cardi":["Dark grey collared cardigan","Smooth knit, shirt collar, chest pocket. Open over the white T-shirt, or buttoned up like a shirt","Tops"],
  "a-polo":["Taupe knit polo","The softest colour in the suitcase","Tops"],
  "a-zip":["Black zip jacket","Thin enough to go under the coat","Tops"],
  "a-vest":["Thin down vest","No collar, so it hides under any of the four jackets","Tops"],
  "a-blue":["Washed blue jeans","Wide and long. Keep them off snow and wet ground","Bottoms"],
  "a-indigo":["Dark indigo jeans","Wide, stops cleanly at the shoe","Bottoms"],
  "a-bjean":["Black jeans","Wide, a little faded","Bottoms"],
  "a-trouser":["Dark brown pleated trousers","Almost black, the smart pair","Bottoms"],
  "a-boot":["Black boots","Pull-on, so they're quick at shoes-off places","Shoes"],
  "a-runner":["White running shoes","For the long walking days","Shoes"],
  "h-tee":["White T-shirt","Thick cotton, so it never looks like an undershirt","Tops"],
  "h-thermal":["Charcoal Heattech top","Extra Warm on the Fuji days, regular in Tokyo. Matching leggings on the Fuji days","Base layer"],
  "h-charcoal":["Charcoal wool trousers","Straight, pleated, hem just touching the shoe","Bottoms"],
  "boots-black":["Black grip boots","Waterproof with a deep sole, for ice and steps","Shoes"],
  "beanie-charcoal":["Charcoal beanie","","Extras"],"beanie-cream":["Cream beanie","","Extras"],
  "scarf-ice":["Ice blue scarf","","Extras"],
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
// Phones keep old pictures: when one is redrawn under the same name, raise its number here
const REDRAWN = {"a-cardi":2};
const pic = id => "wear/" + id + ".webp" + (REDRAWN[id] ? "?" + REDRAWN[id] : "");
const WHO = {him:"Him", her:"Her", dad:"Dad", mum:"Mum"};
// top: from the skin outwards. The last one is the jacket, unless flat:1 (no jacket)
const LOOKS = [
 {t:"Boarding pass", idea:"Soft greys for a night on the plane. Light enough for KL, with the warm things in the carry-on.",
  col:[["#a6a8ab","Grey",60],["#53555a","Charcoal",30],["#f4f2ed","White",10]],
  trick:"Leave the sweater off until you're inside the airport. One layer is enough in KL.",
  feel:[["18:00","Ipoh",33],["22:10","KLIA",31],["On board","Cold cabin",null]],
  tips:["Pack these in the carry-on, not the suitcase: Heattech top and leggings, the thick jacket, gloves, thick socks, and a beanie if you wear one. We go straight from Narita to Fuji.","Keep the boots at the very top of a suitcase.","The cabin limit is 7 kg each, so carry the jacket on your arm."],
  her:{top:["r-tee","r-cardi"],flat:1,b:"r-charcoal",s:"r-sneaker",a:["tote","socks-white"]},
  dad:{top:["d-shirt","d-navy"],flat:1,b:"h-charcoal",s:"d-shoe",a:["duffel","socks-white"]}, mum:{top:["r-tee","m-oat"],flat:1,b:"m-navy",s:"m-shoe",a:["scarf-green","tote"]}},
 {t:"Ash and snow", idea:"The flight outfit, plus the warm things from the carry-on. One of you in ash grey, one in snow white, like the lava and ice around the lakes.",
  col:[["#6b6e73","Ash grey",65],["#e6dfd1","Snow",28],["#2c2928","Black",7]],
  trick:"Trousers should just touch the shoe. No fabric piling up at the ankle.",
  feel:[["09:00","Narita",1],["14:15","Oshino Hakkai",1],["16:00","Lake Yamanaka",-1],["19:00","Gotemba outlets",-2]],
  tips:["At EXPASA (12:30): swap the T-shirt for the Heattech top, put the leggings on, and change into the boots.","The udon shop has tatami seats, so shoes come off. Wear good socks.","Driver: take the thick jacket off before driving and leave it on the back seat."],
  her:{top:["r-thermal","r-ivory","r-puffer"],b:"r-charcoal",s:"boots-black",a:["beanie-cream","gloves-black"]},
  dad:{top:["h-thermal","d-navy","d-padded"],b:"h-charcoal",s:"boots-black",a:["beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-oat","m-down"],b:"m-navy",s:"boots-black",a:["beanie-cream","gloves-black"]}},
 {t:"Fuji at 8 AM", idea:"The coldest day, so dress like the mountain: snow white on top, ice blue in the middle, navy at the bottom.",
  col:[["#ebe4d6","Snow white",45],["#2f3e5b","Navy denim",40],["#a9bfd2","Ice blue",15]],
  trick:"Short jacket with straight jeans. It makes legs look longer in the Chureito photo.",
  feel:[["08:40","Chureito",-3],["13:25","Oishi Park",1],["15:55","Kawaguchiko",-1],["19:15","Gotemba",-2]],
  tips:["Chureito is about 400 steps and can be icy: boots on, hands free.","Open the jacket on the way up so you don't sweat, close it at the top.","Low winter sun over the lake road: keep the sunglasses in the car.","Dinner and supper are shoes-off, so wear good socks.","Gyukatsu smells stick to wool. Hang coats away from the kitchen."],
  her:{top:["r-thermal","r-ivory","r-cardi","r-puffer"],b:"r-jeans",s:"boots-black",a:["scarf-graphite","beanie-cream","gloves-black"]},
  dad:{top:["h-thermal","d-roll","d-padded"],b:"d-cord",s:"boots-black",a:["scarf-wine","beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-roll","m-down"],b:"m-navy",s:"boots-black",a:["scarf-mustard","beanie-cream","gloves-black"]}},
 {t:"Salt wind", idea:"Navy, cream and washed denim for the sea.",
  col:[["#2a3247","Navy",50],["#34466a","Denim",35],["#ebe4d6","Cream",15]],
  trick:"If you wear a scarf, tuck it inside the jacket. It stays put in the wind and shows just a strip of colour.",
  feel:[["10:00","Enoshima",3],["13:00","The beach",5],["15:00","Hokokuji",4],["17:30","Yokohama",2]],
  tips:["It's windy on the beach. Button up and turn the collar up.","Lots of stairs on Enoshima, so no smooth soles.","If lunch is on tatami, shoes come off.","Last driving day: coat on the back seat, sunglasses in the door."],
  her:{top:["r-thermal","r-ivory","r-jacket"],b:"r-jeans",s:"r-sneaker",a:["scarf-ice","sunnies","tote"]},
  dad:{top:["d-shirt","d-halfzip","d-coat"],b:"d-cord",s:"d-shoe",a:["beanie-charcoal","sunnies"]}, mum:{top:["r-thermal","m-oat","m-coat"],b:"m-navy",s:"m-shoe",a:["scarf-green","sunnies"]}},
 {t:"Black, three ways", idea:"All black for the first day in Tokyo, but in three fabrics: wool, smooth knit and twill. One thin white line breaks it up.",
  col:[["#29292c","Black",85],["#96979a","Grey",10],["#f4f2ed","White line",5]],
  trick:"Mix fabrics, not colours. Then let the white T-shirt show by one finger at the hem.",
  feel:[["09:00","Meiji Jingu",0],["13:15","Cat Street",4],["18:00","Shibuya",1],["20:00","Heading back",-1]],
  tips:["Meiji Jingu has long gravel paths, so flat soles.","Dinner is grilled at the table and the smell stays in wool. Ask if they have a bag for coats. Leather just wipes clean.","Her grey coat is on purpose: it stands out in front of the Shibuya lights, where all black disappears."],
  her:{top:["r-tee","r-black","r-coat"],b:"r-skirt",s:"boots-black",a:["bag-black","gloves-black"]},
  dad:{top:["h-thermal","d-navy","d-coat"],b:"h-charcoal",s:"d-shoe",a:["beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-roll","m-coat"],b:"h-charcoal",s:"m-shoe",a:["bag-black","gloves-black"]}},
 {t:"Ginza ink", idea:"Navy next to chocolate, this winter's best pairing. The smartest day of the trip.",
  col:[["#2a3247","Navy",50],["#523a2d","Chocolate",35],["#b3c7d9","Pale blue",15]],
  trick:"Put the pale blue right next to the chocolate. The contrast does the work.",
  feel:[["09:10","Tsukiji",0],["13:00","Ginza",4],["16:45","KITTE rooftop",2],["20:00","Heading back",-1]],
  tips:["Tsukiji is wet underfoot and you eat standing up. Nothing that drags on the floor.","From 12:00 Ginza's main street is closed to cars, so take the outfit photos there.","Tonkatsu for dinner: hang coats away from the kitchen."],
  her:{top:["r-thermal","r-cardi","r-jacket"],b:"r-ivoryt",s:"r-loafer",a:["tote","gloves-black"]},
  dad:{top:["h-thermal","d-roll","d-coat"],b:"h-charcoal",s:"d-shoe",a:["scarf-wine","gloves-black"]}, mum:{top:["r-thermal","m-oat","m-coat"],b:"m-navy",s:"m-shoe",a:["scarf-mustard","tote"]}},
 {t:"Gallery white", idea:"Cream on cream, one shade apart. Azabudai Hills is all pale stone and glass, so the clothes match the buildings.",
  col:[["#ebe4d6","Cream",60],["#cfc2a8","Oat",25],["#3b271d","Dark brown",15]],
  trick:"Keep the two creams clearly different, one white and one sandy. Too close looks like a mistake.",
  feel:[["10:30","Ark Hills queue",1],["13:00","Azabudai Hills",4],["17:40","Keyakizaka",2],["20:35","Heading back",-1]],
  tips:["Light trousers and sukiyaki: ask for a paper apron at dinner.","We queue outside from 10:30, so keep the coat closed until lunch.","Inside, take the coat off and it's one clean line of cream."],
  her:{top:["r-thermal","r-white","r-coat"],b:"r-ivoryt",s:"r-loafer",a:["scarf-graphite","tote"]},
  dad:{top:["h-thermal","d-halfzip","d-coat"],b:"d-cord",s:"d-shoe",a:["beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-rose","m-coat"],b:"h-charcoal",s:"m-shoe",a:["tote","gloves-black"]}},
 {t:"One blue thing", idea:"Grey and black from head to toe, then one piece in strong blue. Shinjuku brings the rest of the colour.",
  col:[["#8d9094","Greys",60],["#29292c","Black",32],["#2b50b0","Cobalt",8]],
  trick:"One blue thing each, never two.",
  feel:[["09:10","Shinjuku",0],["12:05","3D cat",3],["16:30","Night view",3],["19:40","Kabukicho",-1]],
  tips:["In and out of heated shops all day, so pick a jacket that's quick to take off.","The most walking of any Tokyo day: the runners, not the boots.","The blue is for the photos under the signs. Everything else stays quiet."],
  her:{top:["r-tee","r-cobalt","r-coat"],b:"r-charcoal",s:"r-sneaker",a:["beanie-cream","bag-black"]},
  dad:{top:["d-shirt","d-halfzip","d-padded"],b:"h-charcoal",s:"d-shoe",a:["beanie-charcoal","gloves-black"]}, mum:{top:["r-thermal","m-oat","m-down"],b:"h-charcoal",s:"m-shoe",a:["beanie-cream","gloves-black"]}},
 {t:"Against the red gate", idea:"Senso-ji is bright red, so none of us wear red. Cream, charcoal and forest green stand out in front of it.",
  col:[["#53555a","Charcoal",50],["#ebe4d6","Cream",35],["#3c5a46","Forest green",15]],
  trick:"The scarf is the only colour. Keep everything else cream and charcoal.",
  feel:[["10:15","Senso-ji",1],["12:40","Hoppy Street",4],["16:00","Ginza",3],["20:25","Heading back",-1]],
  tips:["The gyukatsu lunch often has a queue outside, so keep the jacket closed.","The farewell buffet is tonight. This outfit works for both, no need to change.","Dad's wine scarf stays off for the gate photo and goes on for dinner."],
  her:{top:["r-thermal","r-ivory","r-coat"],b:"r-charcoal",s:"r-loafer",a:["scarf-green","tote"]},
  dad:{top:["d-shirt","d-navy","d-coat"],b:"h-charcoal",s:"d-shoe",a:["scarf-wine","gloves-black"]}, mum:{top:["r-thermal","m-roll","m-coat"],b:"m-navy",s:"m-shoe",a:["scarf-green","bag-black"]}},
 {t:"Soft landing", idea:"Easy layers that come off one by one, because KL is still 26 °C at midnight.",
  col:[["#34466a","Denim",50],["#53555a","Dark layers",35],["#f4f2ed","White",15]],
  trick:"Start with the white T-shirt. It has to look good on its own when we land.",
  feel:[["11:00","Akasaka",2],["12:30","Narita",2],["23:40","KLIA",30]],
  tips:["Wear the heaviest jacket and shoes, and save the space in the suitcase.","Slip-on shoes and no belt make security quicker.","Heattech goes in the suitcase today."],
  her:{top:["r-tee","r-cardi","r-jacket"],b:"r-jeans",s:"r-sneaker",a:["tote","socks-white"]},
  dad:{top:["d-shirt","d-navy","d-padded"],b:"d-cord",s:"d-shoe",a:["duffel","socks-white"]}, mum:{top:["r-tee","m-rose","m-down"],b:"m-navy",s:"m-shoe",a:["tote","socks-white"]}}
];

// ---- Him: his own clothes. Every day: first an outfit from his own photos (y:1), then new mixes of the same pieces.
// The first one is the pick for the day. pl: the places it suits, see PLACES
const T0 = "h-thermal", TE = "h-tee", XB = ["gloves-black"], XF = ["duffel","socks-white"];
const HIM = [
 {idea:"Soft, loose layers for a night on the plane. The thick jacket and Heattech ride in the carry-on.",
  mix:[{n:"Washed black + hoodie", y:1, pl:"plane walk", top:[TE,"a-hood","a-washed"], b:"a-blue", s:"a-runner", a:XF, why:"Planes get cold, and wearing this jacket saves space in the suitcase. In KL, just carry it."},
   {n:"Just the hoodie", pl:"plane", top:[TE,"a-hood"], flat:1, b:"a-bjean", s:"a-runner", a:XF, why:"Loose enough to sleep in. Add the brown jacket and boots and it's a Day 1 outfit."},
   {n:"Just the cardigan", pl:"plane", top:[TE,"a-cardi"], flat:1, b:"a-indigo", s:"a-runner", a:XF, why:"Buttoned up, it looks like a shirt. Tidy at the airport and easy to take off in KL."}]},
 {idea:"Dark brown like lava rock. Your jeans stay on from the flight, and the warm pieces go on at EXPASA.",
  trick:"Zip the black jacket to the top and turn the corduroy collar up. Two collars keep the wind out by the lake.",
  mix:[{n:"Brown + black zip", y:1, pl:"snow shrine", top:[TE,"a-zip","a-vest","a-brown"], b:"a-blue", s:"a-boot", a:XB, why:"Wear the Heattech under the T-shirt, and keep the thin vest in the middle. Turn the jeans up if there's snow."},
   {n:"Brown + hoodie", pl:"snow", top:[T0,"a-hood","a-brown"], b:"a-bjean", s:"a-boot", a:XB, why:"Pull the hood out over the corduroy collar. It keeps your neck warm by the lake."},
   {n:"Brown + half-zip", pl:"snow sea", top:[T0,"a-half","a-brown"], b:"a-bjean", s:"a-boot", a:XB, why:"The darkest of the three. The collar closes right up to the chin."}]},
 {idea:"One dark, clean shape against the snow and the red pagoda.",
  trick:"Keep the coat buttoned for the photo too. One long dark line looks best next to the pagoda.",
  mix:[{n:"Coat + black zip", y:1, pl:"snow smart", top:[T0,"a-zip","a-vest","a-coat"], b:"a-trouser", s:"a-boot", a:[...XB,"sunnies"], why:"Your photo outfit, with Heattech and the thin vest hidden underneath. Keep the trousers off the wet snow."},
   {n:"Coat + half-zip", pl:"snow shrine", top:[T0,"a-half","a-vest","a-coat"], b:"a-indigo", s:"a-boot", a:[...XB,"sunnies"], why:"The warmest mix you have. Pick this one if the morning is very cold."},
   {n:"Brown + light knit", pl:"snow sea", top:[T0,"a-knit","a-vest","a-brown"], b:"a-indigo", s:"a-boot", a:XB, why:"A short jacket is easier on the steps and in the car. Turn the corduroy collar up, because this neck is open."}]},
 {idea:"Earth brown and denim by the sea. Warm colours look good against grey water.",
  trick:"Leave the cardigan open so the white T-shirt shows. Turn the corduroy collar up on the beach.",
  mix:[{n:"Brown + cardigan", y:1, pl:"sea shrine walk", top:[TE,"a-cardi","a-brown"], b:"a-indigo", s:"a-runner", a:["sunnies"], why:"The dark jeans keep it smart enough for dinner in Akasaka."},
   {n:"With blue jeans", pl:"sea walk", top:[TE,"a-cardi","a-brown"], b:"a-blue", s:"a-runner", a:["sunnies"], why:"The same top half, with lighter jeans for the beach."},
   {n:"Brown + polo", pl:"sea shrine", top:[T0,"a-polo","a-brown"], b:"a-blue", s:"a-boot", a:["sunnies"], why:"Taupe, dark brown and washed blue. Add the thin vest if it's windy."}]},
 {idea:"All black for the first day in Tokyo, in different fabrics: leather or wool, soft knit and faded denim.",
  trick:"Hold the half-zip against the black jeans in daylight. In the photos it looks very dark navy. If they clash, wear the coat mix.",
  mix:[{n:"Leather + half-zip", y:1, pl:"night", top:[T0,"a-half","a-leather"], b:"a-bjean", s:"a-boot", a:XB, why:"The strongest of your photos. For the evening, the thin vest fits underneath."},
   {n:"Coat + black zip", pl:"night smart", top:[TE,"a-zip","a-coat"], b:"a-bjean", s:"a-boot", a:XB, why:"Black from head to toe, with one white line down the middle."},
   {n:"Leather + cardigan", pl:"walk night", top:[TE,"a-cardi","a-leather"], b:"a-bjean", s:"a-runner", a:XB, why:"Softer, and the white shoes are kinder on a long walking day."}]},
 {idea:"Black over one soft colour. The smartest day of the trip, for Ginza.",
  trick:"Button the polo to the top and leave the jacket open. Three colours, no logos, nothing else needed.",
  mix:[{n:"Leather + polo", y:1, pl:"smart", top:[T0,"a-polo","a-leather"], b:"a-trouser", s:"a-boot", a:XB, why:"Black leather over two browns. The polo is light, so take the thin vest for the evening."},
   {n:"Coat + polo", pl:"smart", top:[T0,"a-polo","a-coat"], b:"a-trouser", s:"a-boot", a:XB, why:"Your two smartest pieces together. Warmer too, so pick this one on a cold day."},
   {n:"Coat + light knit", pl:"walk smart", top:[T0,"a-knit","a-coat"], b:"a-blue", s:"a-runner", a:XB, why:"The lightest colours you own under one dark coat, with easy shoes for a day in the shops."}]},
 {idea:"Pale grey under one dark jacket. Clean lines for a day of pale stone and glass.",
  trick:"Let a finger of grey show under the jacket. It breaks the black from the dark jeans.",
  mix:[{n:"Washed black + light knit", y:1, pl:"shrine smart", top:[T0,"a-knit","a-washed"], b:"a-indigo", s:"a-boot", a:XB, why:"This jacket is thin cotton, so take the vest for the walk back at night."},
   {n:"Leather + light knit", pl:"walk smart", top:[T0,"a-knit","a-leather"], b:"a-indigo", s:"a-runner", a:XB, why:"The same idea in leather, with white shoes to lift it."},
   {n:"Brown + light knit", pl:"walk shrine smart", top:[T0,"a-knit","a-brown"], b:"a-trouser", s:"a-runner", a:XB, why:"Smart trousers with white shoes: relaxed and tidy at the same time."},
   {n:"Leather, with boots", y:1, pl:"smart", top:[T0,"a-knit","a-leather"], b:"a-indigo", s:"a-boot", a:XB, why:"Boots make it dressier for the sukiyaki dinner."}]},
 {idea:"Black and grey, quiet on purpose. Shinjuku brings the rest of the colour.",
  mix:[{n:"Leather + cardigan", y:1, pl:"walk", top:[TE,"a-cardi","a-leather"], b:"a-blue", s:"a-runner", a:XB, why:"The collar makes it a bit smarter for Isetan in the morning. Take the thin vest for the night."},
   {n:"Leather + hoodie", pl:"walk night", top:[TE,"a-hood","a-leather"], b:"a-bjean", s:"a-runner", a:XB, why:"The one for neon photos: the leather catches the lights."},
   {n:"Washed black + half-zip", pl:"walk night", top:[T0,"a-half","a-washed"], b:"a-blue", s:"a-runner", a:XB, why:"The warmest of the three. The high collar helps once the sun is down."}]},
 {idea:"Quiet browns and black. The gate is already bright red, so calm colours look best in front of it.",
  trick:"Keep the jacket open so the lighter polo shows. It stops the browns from blending into one.",
  mix:[{n:"Brown + polo", y:1, pl:"shrine smart", top:[T0,"a-polo","a-brown"], b:"a-trouser", s:"a-boot", a:XB, why:"Three browns in a row, and smart enough for the farewell dinner."},
   {n:"Coat + cardigan", pl:"smart shrine", top:[TE,"a-cardi","a-coat"], b:"a-trouser", s:"a-boot", a:XB, why:"The collar makes the cardigan look like a shirt, so it suits the farewell dinner."},
   {n:"Washed black + polo", pl:"shrine", top:[T0,"a-polo","a-washed"], b:"a-indigo", s:"a-boot", a:XB, why:"The relaxed one, for an afternoon in the Ginza shops. It's light, so add the thin vest."}]},
 {idea:"The big coat goes on you, not in the suitcase. Underneath, just a white T-shirt for KL.",
  mix:[{n:"Coat + half-zip", y:1, pl:"plane walk", top:[TE,"a-half","a-coat"], b:"a-blue", s:"a-runner", a:XF, why:"Soft shoes for the flight. The boots go in the suitcase."},
   {n:"Coat + black zip", pl:"plane", top:[TE,"a-zip","a-coat"], b:"a-blue", s:"a-boot", a:XF, why:"Wearing the coat and boots frees the most space for shopping."},
   {n:"Coat + hoodie", pl:"plane snow", top:[TE,"a-hood","a-coat"], b:"a-bjean", s:"a-boot", a:XF, why:"The hood makes a good pillow on the flight."}]}
];
HIM.forEach((h, i) => { LOOKS[i].him = {...h.mix[0], idea: h.idea, trick: h.trick, mix: h.mix}; });
// Things that were not in his photos
const TO_ADD = ["a-vest","gloves-black"];
// Everything he can swap, for "Mix your own"
const CLOSET = {Jacket:["a-coat","a-brown","a-leather","a-washed"], Top:["a-half","a-hood","a-knit","a-cardi","a-polo","a-zip"], Bottom:["a-indigo","a-blue","a-bjean","a-trouser"], Shoes:["a-boot","a-runner"]};
const WARM = {"a-coat":4,"a-brown":3,"a-leather":2,"a-washed":1.5,"a-half":2.5,"a-hood":2,"a-knit":2,"a-cardi":1.5,"a-zip":1.5,"a-polo":1};
// All combinations: [heading, what it's for]. Weather comes from WARM, places are chosen by hand (day-mix: places)
const WEATHER = {
  cold:["Coldest days","Feels like -3 to 1 °C, with wind. Mt Fuji, the lakes and late evenings."],
  city:["Normal winter days","Feels like 0 to 4 °C. Most of Tokyo and Kamakura."],
  mild:["Milder or mostly indoors","Feels like 4 °C and up, or a day in and out of heated shops."],
  plane:["On the plane","No jacket needed until we land."]};
const PLACES = {
  snow:["Snow, ice and steps","Chureito, Oshino Hakkai and the Fuji lakes. Boots, and hems that stay off the ground.","Snow"],
  sea:["Sea and wind","Enoshima, Shichirigahama and the Yokohama waterfront. Collars that close.","Sea"],
  shrine:["Shrines and gardens","Meiji Jingu, Hokokuji and Senso-ji. Quiet colours next to wood, stone and bamboo.","Shrines"],
  smart:["Smart streets and dinners","Ginza, Marunouchi, Azabudai and Roppongi.","Smart"],
  walk:["Long walking days","Harajuku, Shibuya and Shinjuku. White shoes, and layers that come off fast.","Walking"],
  night:["Night lights","Shibuya and Kabukicho. Black and leather look best under the signs.","Night"],
  plane:["Flights","KL to Narita and back. A white T-shirt underneath for KL.","Flights"]};
const SHORT = {"a-coat":"Coat","a-brown":"Brown jacket","a-leather":"Leather jacket","a-washed":"Washed black jacket","a-half":"half-zip","a-hood":"hoodie","a-knit":"light knit","a-cardi":"cardigan","a-polo":"polo","a-zip":"black zip","a-blue":"Blue jeans","a-indigo":"Dark indigo jeans","a-bjean":"Black jeans","a-trouser":"Brown trousers","a-boot":"boots","a-runner":"white shoes"};
const ALLMIX = HIM.flatMap((h, i) => h.mix.map((m, k) => {
  const top = m.top.find(id => CLOSET.Top.includes(id)), j = m.flat ? null : m.top[m.top.length - 1], w = j ? WARM[j] + WARM[top] + (m.top.includes("a-vest") ? 1 : 0) : 0, T = SHORT[top];
  return {i, k, m, name: j ? SHORT[j] + " + " + T : T[0].toUpperCase() + T.slice(1) + " + white T-shirt", sub: SHORT[m.b] + ", " + SHORT[m.s], we: !j ? "plane" : w >= 5 ? "cold" : w > 3.5 ? "city" : "mild", pl: m.pl.split(" ")};
}));
// A short honest comment on a mix for that day
function mixSay(i, m){
  const j = m.top[m.top.length - 1], c = m.top[1], w = WARM[j] + WARM[c], cold = i === 1 || i === 2, need = cold ? 5 : 3.5, a = [];
  if (i === 0) return "Fine for the plane. In KL, carry the jacket until you're on board.";
  if (i === LOOKS.length - 1) return (w >= need ? "Warm enough on the way to the airport." : "A bit light for the morning in Tokyo, but fine on the plane.") + " Wear a white T-shirt underneath for KL.";
  a.push(w >= need ? "Should be warm enough for this day, with Heattech underneath." : w >= need - 1 ? "A bit light for this day. Add the thin vest underneath." : "Too light for this day. Keep it for a mild one.");
  if (i === 2 && m.s === "a-runner") a.push("The pagoda steps can be icy, so change to the boots.");
  else if (cold && m.b === "a-blue") a.push("These jeans are long, so turn them up if there's snow.");
  else if (m.b === "a-indigo" && m.s === "a-runner") a.push("Wash the dark jeans once first. New indigo can rub off on white shoes.");
  else if (c === "a-zip" && (j === "a-leather" || j === "a-washed")) a.push("Two collars and two zips look busy. The coat or the brown jacket works better.");
  else if (m.b === "a-trouser" && c === "a-hood") a.push("Smart trousers with a hoodie is a bold mix. White shoes help.");
  return a.join(" ");
}
const mixOf = (j, c, b, s, a) => ({n:"Your mix", own:1, top:[/cardi|zip/.test(c) || a === XF ? TE : T0, c, j], b, s, a});

// ---- Flat lay: every piece at its real size (in cm) on a 200 cm wide table ----
const OF_OFF = /^(scarf|gloves|beanie)/;
let ofWho = localStorage.getItem("gjo-who") || "him", ofDay = 0, ofIn = false, ofSel = null, ofOwn = null, ofAll = false, ofBy = "weather", ofAllY = 0;
// The mix chosen for each day is saved on the phone: a number, or the four pieces of an own mix
const ofSaved = () => { try { return JSON.parse(localStorage.getItem("gjo-wear")) || {}; } catch { return {}; } };
const ownOk = v => Array.isArray(v) && Object.values(CLOSET).every((l, k) => l.includes(v[k]));
// 26 Dec 2026: the order changed to "photo first". Choices saved before that move to the same outfit
if (!localStorage.getItem("gjo-order")){
  const was = [[1],[1,0,2],[1,2,["a-coat","a-hood","a-bjean","a-boot"]],[1,0,["a-washed","a-knit","a-indigo","a-boot"],2],[0,1,2],[1,0,["a-coat","a-zip","a-trouser","a-boot"]],[1,3,["a-coat","a-knit","a-blue","a-runner"],2],[["a-washed","a-hood","a-blue","a-runner"],0,1],[0,1,2],[1,0]], s = ofSaved();
  for (const d in s) if (!Array.isArray(s[d])){ const n = was[d]?.[s[d]]; if (n) s[d] = n; else delete s[d]; }
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "2");
}
function ofO(i, who){
  const L = LOOKS[i][who]; if (!L.mix) return L;
  const s = ofSaved()[i]; return ownOk(s) ? mixOf(...s, L.a) : L.mix[s] || L.mix[0];
}
function ofCur(){
  const L = LOOKS[ofDay][ofWho]; if (!L.mix || ofSel == null) return ofO(ofDay, ofWho);
  return ofSel === "own" ? mixOf(...ofOwn, L.a) : L.mix[ofSel];
}
if (!WHO[ofWho]) ofWho = "him";
function flatLay(o){
  const h = id => WSIZE[id][1] / WSIZE[id][0] * WSIZE[id][2], out = [];
  const put = (id, x, y, k = 1, r = 0, z = 1, n = 0, role = "") => out.push({id, x, y, w: WSIZE[id][2] * k, h: h(id) * k, r, z, n, role});
  const tops = o.top.slice(), jacket = o.flat ? null : tops.pop(), base = tops[0], mids = tops.slice(1), tee = /tee|shirt|stripe/.test(base);
  const long = jacket && h(jacket) > 90;
  let H = 200, right = 130;
  if (jacket){
    put(jacket, 2, 3, 1, -1.5, 3, o.top.length, "jacket");
    if (mids[1] === "a-vest"){ put(mids[0], 112, 1, .9, 2, 1, 2, "mid"); put(mids[1], 95, 15, .9, -3, 2, 3, "mid"); }
    else if (mids.length === 2){ put(mids[0], 99, 0, .96, -1, 1, 2, "under"); put(mids[1], 106, 15, .96, 2, 2, 3, "mid"); }
    else if (mids.length === 1 && !/thermal/.test(base) && !/tee/.test(base)){ put(base, 98, 0, .96, -2, 1, 1, "under"); put(mids[0], 105, 16, .96, 2, 2, 2, "mid"); }
    else put(mids[0], 102, 6, 1, 2, 2, 2, "mid");
    const showBase = /thermal|tee/.test(base), px = long ? 75 : 66;
    if (showBase) put(base, long ? 2 : tee ? 3 : 14, long ? 124 : 88, tee ? (long ? .5 : .74) : long ? 1.16 : 1.3, -2, 1, 1, "base");
    put(o.b, px, long ? Math.max(90, h(jacket) - 20) : 84, 1, 1, 2, 0, "bottom");
    const boot = /boot/.test(o.s) && long && showBase;
    put(o.s, boot ? 36 : showBase && long ? 40 : 20, showBase ? (long ? 142 : 146) : (long ? 128 : 104), boot ? 1.25 : long && showBase ? 1.36 : 1.45, -4, 2, 0, "shoes");
    right = px + WSIZE[o.b][2] + 3;
  } else {
    put(tops[1], 2, 6, 1, -2, 2, 2, "mid"); put(tops[0], /tee/.test(tops[0]) ? 110 : 102, 4, 1, 2, 1, 1, "base");
    put(o.b, 74, 84, 1, 0, 2, 0, "bottom"); put(o.s, 20, 104, 1.5, -5, 2, 0, "shoes"); right = 77 + WSIZE[o.b][2];
  }
  // extras fill the right side: tall ones first, small ones in what is left
  const ord = o.a.slice().sort((a, b) => h(b) - h(a)), y = Math.max(jacket ? (long ? 94 : 91) : 88, jacket && mids.length === 1 ? h(mids[0]) : 0), scarf = ord.some(id => /scarf/.test(id)); let x = right, cy = y + (ord.length === 1 ? 14 : 0);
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
    '<div class="of-p" data-id="' + p.id + '" data-role="' + p.role + '" style="left:' + (p.x / 2).toFixed(2) + "%;top:" + (p.y / f.H * 100).toFixed(2) + "%;width:" + (p.w / 2).toFixed(2) + "%;z-index:" + p.z + ";--r:" + p.r + 'deg"><img src="' + pic(p.id) + '" width="' + WSIZE[p.id][0] + '" height="' + WSIZE[p.id][1] + '" alt="' + (small ? "" : esc(WEAR[p.id][0])) + '" decoding="' + (small ? "async" : "sync") + '">' +
    (p.n && !small ? "<i>" + p.n + "</i>" : "") + "</div>").join("") + "</div>";
}
// ---- Weather: the plan is for a normal early February. The live forecast adjusts it about 2 weeks before.
function ofAdvice(i){
  const d = DAYS[i], f = d && forecast[d.Day]; if (!f || i === 0) return null;
  const t = TYPICAL[d["Weather area"]] || [9, 0], a = [], thermal = ofO(i, ofWho).top[0] === "h-thermal", own = !!LOOKS[i][ofWho].mix;
  if (f.hi <= t[0] - 3 || f.lo <= t[1] - 4) a.push("Colder than usual: " + (thermal ? "" : "add the Heattech top, and ") + (own ? "wear the thin vest and gloves" : "take the beanie, scarf and gloves"));
  else if (f.hi >= t[0] + 4) a.push(thermal ? "Milder than usual: skip the Heattech" : own ? "Milder than usual: no need for the vest" : "Milder than usual: you can leave the scarf");
  if (f.snow >= 1) a.push("Snow: wear the boots"); else if (f.rain >= 50) a.push("Rain likely: take an umbrella and leave the light shoes");
  if (f.wind >= 30 && !/scarf and/.test(a[0] || "")) a.push(own ? "Windy: close the collar" : "Windy: take a scarf");
  return {hi: Math.round(f.hi), lo: Math.round(f.lo), a};
}
const ofLayers = (o) => o.top.length;
function ofFeels(i){ const v = LOOKS[i].feel.map(x => x[2]).filter(x => x != null); return [Math.min(...v), Math.max(...v)]; }

// Small card on each day, right under the weather
function drawOutfitCard(d){
  const box = document.getElementById("ofcard"), i = +d.Day, L = LOOKS[i]; if (!box) return; if (!L){ box.innerHTML = ""; return; }
  const o = ofO(i, ofWho), f = ofFeels(i), adv = ofAdvice(i), col = L[ofWho].mix ? ofOwnCol(o) : L.col;
  const th = [o.top[o.top.length - 1], o.top[o.top.length - 2], o.b, o.s];
  box.innerHTML = '<a class="ofc" href="#outfits-' + i + '"><span class="ofc-p">' + th.map((id, k) => '<img src="' + pic(id) + '" alt="" style="width:' + (WSIZE[id][2] * (k === 3 ? 1.1 : .56)).toFixed(0) + 'px">').join("") + "</span>" +
    '<span class="ofc-t"><small>What to wear</small><b>' + esc(L.t) + "</b><span>" + ofLayers(o) + " layers · feels like " + f[0] + " to " + f[1] + " °C</span>" + '<em>' + col.map(c => '<i style="background:' + c[0] + '"></i>').join("") + "</em></span><u>›</u></a>" +
    (adv && adv.a.length ? '<div class="ofc-a">' + esc(adv.a[0]) + "</div>" : "");
}
const ofFrom = m => m.y ? "From his photos" : "New mix";
// ---- All combinations: every mix on one page, by weather or by place ----
const ofTabs = () => '<nav class="of-tabs" aria-label="Outfits"><a href="#outfits-' + ofDay + '"' + (ofAll ? "" : ' aria-current="page"') + '>Day by day</a><a href="#outfits-all"' + (ofAll ? ' aria-current="page"' : "") + ">All combinations</a></nav>";
function drawAll(v){
  const G = ofBy === "place" ? PLACES : WEATHER, saved = ofSaved();
  const sets = Object.entries(G).map(([g, x]) => [g, x, ALLMIX.filter(a => ofBy === "place" ? a.pl.includes(g) : a.we === g).sort((a, b) => (b.m.y || 0) - (a.m.y || 0))]);
  const card = a => { const on = ownOk(saved[a.i]) ? false : (LOOKS[a.i].him.mix[saved[a.i]] ? +saved[a.i] : 0) === a.k;
    return '<a class="of-card" href="#outfits-' + a.i + "-" + a.k + '"><div>' + flatHtml(a.m, true) + (on ? "<em>Day " + a.i + "</em>" : "") + "</div><small>" + ofFrom(a.m) + "</small><b>" + esc(a.name) + "</b><span>" + esc(a.sub) + "</span><small>" + (ofBy === "place" ? esc(WEATHER[a.we][0]) : a.pl.map(p => PLACES[p][2]).join(" · ")) + "</small></a>"; };
  v.innerHTML = '<div class="ck-top"><a class="ck-back" href="#">‹ Back to the plan</a></div><h1>Outfits</h1>' + ofTabs() +
    '<p class="ck-sub">All ' + ALLMIX.length + " outfits from his clothes. His photo outfits come first, then the new mixes. A day label marks the one planned for that day.</p>" +
    '<div class="of-who" role="group" aria-label="Sort by"><button type="button" data-by="weather" aria-pressed="' + (ofBy === "weather") + '">By weather</button><button type="button" data-by="place" aria-pressed="' + (ofBy === "place") + '">By place</button></div>' +
    '<div class="of-jump">' + sets.map(([g, x, l]) => '<button type="button" data-jump="' + g + '">' + esc(ofBy === "place" ? x[2] : x[0]) + " <i>" + l.length + "</i></button>").join("") + "</div>" +
    sets.map(([g, x, l]) => '<section id="ofg-' + g + '"><h2 class="of-gh">' + esc(x[0]) + '</h2><p class="of-gp">' + esc(x[1]) + '</p><div class="of-grid">' + l.map(card).join("") + "</div></section>").join("");
}
// ---- The page ----
function ofPieces(o){ return [...o.top, o.b, o.s, ...o.a]; }
function drawOutfits(){
  const v = document.getElementById("ofview"), i = ofDay, L = LOOKS[i], d = DAYS[i]; if (v && ofAll) return drawAll(v); if (!v || !d || !L) return;
  const P = L[ofWho], o = ofCur(), adv = ofAdvice(i), nTop = o.top.length, chipsX = v.querySelector(".of-days")?.scrollLeft;
  const inside = id => (!o.flat && id === o.top[nTop - 1]) || OF_OFF.test(id) || (id === "sunnies");
  const lay = o.top.map((id, k) => [id, k + 1]), rest = [o.b, o.s, ...o.a].map(id => [id, 0]);
  const li = ([id, n]) => '<button type="button" class="of-li" data-id="' + id + '">' + (n ? "<i>" + n + "</i>" : '<i class="no"></i>') + "<span><b>" + esc(WEAR[id][0]) + "</b>" + (WEAR[id][1] ? "<small>" + esc(WEAR[id][1]) + "</small>" : "") + "</span>" + ofAdd(id) + "</button>";
  const col = P.mix ? ofOwnCol(o) : L.col, trick = !P.mix || o === P.mix[0] ? P.trick || L.trick : "";
  v.innerHTML = '<div class="ck-top"><a class="ck-back" href="#">‹ Back to the plan</a></div><h1>Outfits</h1>' + ofTabs() + '<p class="ck-sub">' + (P.mix ? "His looks use his own clothes: 17 pieces, mixed a different way each day." : "One look a day, all from one small suitcase each.") + "</p>" +
    '<div class="of-days">' + DAYS.slice(0, LOOKS.length).map((x, k) => '<button type="button" data-d="' + k + '" class="' + (k === i ? "on" : "") + '" style="--dc:' + dcol(x) + '"><b>Day ' + x.Day + "</b>" + esc(fmtDate(x.Date).replace(/,? .*$/, "")) + "</button>").join("") + "</div>" +
    '<div class="of-who" role="group" aria-label="Whose outfit">' + Object.entries(WHO).map(([k, n]) => '<button type="button" data-w="' + k + '" aria-pressed="' + (k === ofWho) + '">' + n + "</button>").join("") + "</div>" +
    '<div class="of-head"><small>Day ' + d.Day + " · " + esc(d.Title) + "</small><h2>" + esc(L.t) + "</h2><p>" + esc(P.idea || L.idea) + "</p></div>" + ofMixes(i, P, o) +
    '<div class="of-sheet' + (ofIn ? " in" : "") + '" style="--dc:' + dcol(d) + '">' + flatHtml(o) +
      '<div class="of-tog" role="group" aria-label="Outside or inside"><button type="button" data-in="0" aria-pressed="' + !ofIn + '">Outside</button><button type="button" data-in="1" aria-pressed="' + ofIn + '">Inside</button></div></div>' +
    '<p class="of-cap" id="ofcap">' + ofCap(o) + "</p>" + ofMixSay(i, P, o) +
    (adv ? '<div class="of-adv"><b>Forecast ' + adv.lo + " to " + adv.hi + " °C.</b> " + (adv.a.length ? esc(adv.a.join(". ")) + "." : "Close to normal, so wear it as shown.") + "</div>" : "") +
    '<div class="of-feel">' + L.feel.map(([t, p, c]) => "<div><small>" + esc(/^\d/.test(t) ? t12(t) : t) + "</small><b>" + (c == null ? "~20°" : c + "°") + "</b><span>" + esc(p) + "</span></div>").join("") + '</div><p class="of-note">What it feels like with the wind, in a normal early February.</p>' +
    '<h3>Layers, from the skin out</h3><div class="of-list">' + lay.map(li).join("") + "</div><h3>The rest</h3>" + '<div class="of-list">' + rest.map(li).join("") + "</div>" +
    '<h3>Colours</h3><div class="of-pal">' + col.map(c => '<div style="flex:' + Math.max(c[2], 13) + '"><i style="background:' + c[0] + '"></i><b>' + esc(c[1]) + "</b>" + (o.own ? "" : "<small>" + c[2] + "%</small>") + "</div>").join("") + "</div>" +
    (trick ? '<div class="of-trick"><b>The trick</b>' + esc(trick) + "</div>" : "") +
    '<h3>All of us together</h3><div class="of-fam">' + Object.entries(WHO).map(([k, n]) => [k, n, k === ofWho ? o : ofO(i, k)]).map(([k, n, x]) => '<button type="button" data-w="' + k + '" class="' + (k === ofWho ? "on" : "") + '">' + [x.top[x.top.length - 1], x.b, x.s].map(id => '<img src="' + pic(id) + '" alt="" loading="lazy" style="width:' + (WSIZE[id][2] * (id === x.s ? 1.25 : .72)).toFixed(0) + '%">').join("") + "<b>" + n + "</b></button>").join("") + "</div>" +
    '<h3>Good to know</h3><ul class="of-tips">' + L.tips.map(t => "<li>" + esc(ampm(t)) + "</li>").join("") + "</ul>" +
    '<div class="of-nav">' + (i ? '<button type="button" data-d="' + (i - 1) + '">‹ ' + esc(LOOKS[i - 1].t) + "</button>" : "<span></span>") + (i < LOOKS.length - 1 ? '<button type="button" data-d="' + (i + 1) + '">' + esc(LOOKS[i + 1].t) + " ›</button>" : "") + "</div>" + packHtml();
  const strip = v.querySelector(".of-days"), on = strip.querySelector(".on"); strip.scrollLeft = chipsX ?? 0;
  const l = on.offsetLeft - strip.clientWidth / 2 + on.offsetWidth / 2; strip.scrollTo({left: l, behavior: chipsX == null ? "auto" : "smooth"});
  v.querySelectorAll(".of-board .of-p").forEach(p => { if (inside(p.dataset.id)) p.classList.add("offin"); });
}
const ofCap = o => ofIn ? (o.flat ? "On the plane: both layers on, socks over the feet." : "In the car, on trains and in shops: take off the faded pieces.") : o.flat ? "Walking to the car and around the airport: just number 1." : "Numbers show the order, starting from the skin.";

// ---- Mixes: other ways to wear the same clothes on that day ----
const ofAdd = id => ofWho === "him" && TO_ADD.includes(id) ? '<em class="of-add">To add</em>' : "";
const OWNCOL = {"a-coat":["#262629","Black"],"a-brown":["#40312b","Dark brown"],"a-leather":["#28282b","Black"],"a-washed":["#3b383a","Washed black"],"a-half":["#23252f","Ink"],"a-hood":["#c3c5c7","Light grey"],"a-knit":["#c9c9c8","Light grey"],"a-cardi":["#5c5e63","Dark grey"],"a-polo":["#a78d74","Taupe"],"a-zip":["#29292c","Black"],"a-indigo":["#232a40","Dark indigo"],"a-blue":["#4f7394","Washed blue"],"a-bjean":["#2b2b2e","Black"],"a-trouser":["#352c29","Dark brown"]};
const ofOwnCol = o => { const m = new Map(); // same colour twice becomes one bar
  [[o.flat ? null : o.top[o.top.length - 1], 45], [o.b, 35], [o.top.find(id => CLOSET.Top.includes(id)), o.flat ? 65 : 20]].forEach(([id, n]) => { if (!id) return; const [c, name] = OWNCOL[id], x = m.get(name); x ? x[2] += n : m.set(name, [c, name, n]); }); return [...m.values()]; };
const ofIsOn = (i, P) => { const s = ofSaved()[i]; return ofSel === "own" ? ownOk(s) && s.join() === ofOwn.join() : ofSel == null || (ownOk(s) ? false : (P.mix[s] ? +s : 0) === ofSel); };
function ofMixes(i, P, o){
  if (!P.mix || P.mix.length < 2) return "";
  const on = o.own ? "own" : P.mix.indexOf(o);
  return '<div class="of-mix" role="group" aria-label="Mixes for this day">' + P.mix.map((m, k) => '<button type="button" data-m="' + k + '" aria-pressed="' + (on === k) + '"><small>' + (k + 1) + ". " + ofFrom(m) + "</small>" + esc(m.n) + "</button>").join("") +
    '<button type="button" data-m="own" aria-pressed="' + (on === "own") + '"><small>17 pieces</small>Mix your own</button></div>';
}
function ofMixSay(i, P, o){
  if (!P.mix) return ""; if (P.mix.length < 2) return '<p class="of-why">' + esc(o.why) + "</p>";
  const day = DAYS[i].Day, on = ofIsOn(i, P);
  return (o.own ? '<div class="of-swap">' + Object.keys(CLOSET).map((g, k) => { const id = [o.top[2], o.top[1], o.b, o.s][k]; return '<div><button type="button" data-s="' + k + ',-1" aria-label="Previous ' + g.toLowerCase() + '">‹</button><span><small>' + g + "</small><b>" + esc(WEAR[id][0]) + '</b></span><button type="button" data-s="' + k + ',1" aria-label="Next ' + g.toLowerCase() + '">›</button></div>'; }).join("") + '<button type="button" class="of-rand" data-rand="1">🎲 Surprise me</button></div>' : "") +
    '<p class="of-why">' + esc(o.own ? mixSay(i, o) : o.why) + '</p><button type="button" class="of-wear' + (on ? " on" : "") + '" data-wear="1"' + (on ? " disabled" : "") + ">" + (on ? "✓ Wearing this on Day " + day : "Wear this on Day " + day) + "</button>";
}
function ofSave(){
  const s = ofSaved(); if (ofSel === "own") s[ofDay] = ofOwn.slice(); else if (ofSel) s[ofDay] = ofSel; else delete s[ofDay];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); drawOutfits(); if (typeof current === "number" && DAYS[current]) drawOutfitCard(DAYS[current]);
}

// ---- Packing list: adds up every look, so nothing extra goes in the suitcase ----
const PREP = ["Wash the dark indigo jeans once or twice. New indigo can rub off on white shoes and light car seats.","The washed blue jeans are long over the white shoes. If the back touches the floor, shorten them by 2 to 3 cm.","Check the soles of the black boots. If they're smooth, bring slip-on ice grips for Chureito.","The four jackets have no thick winter padding that we can see, so get the thin down vest before the flight. It fits under all of them."];
function packHtml(){
  const use = {}; LOOKS.forEach((L, i) => ofPieces(ofO(i, ofWho)).forEach(id => (use[id] ??= []).push(i)));
  const done = JSON.parse(localStorage.getItem("gjo-pack") || "{}"), groups = ["Jackets", "Base layer", "Tops", "Bottoms", "Shoes", "Extras"], ids = Object.keys(use), key = id => ofWho + ":" + id;
  const n = ids.filter(id => done[key(id)]).length;
  return '<div class="of-pack" id="ofpack"><h2>Pack for ' + (ofWho === "him" || ofWho === "her" ? ofWho : WHO[ofWho]) + '</h2><p class="ck-sub"><span id="ofn">' + n + "</span> of " + ids.length + " packed. This is everything for all ten looks. Ticks are saved on this phone.</p>" + (ofWho === "him" ? '<h3>Before you pack</h3><ul class="of-tips">' + PREP.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") +
    groups.map(g => { const its = ids.filter(id => WEAR[id][2] === g); return its.length ? "<h3>" + g + "</h3>" + its.map(id => '<label class="of-pk"><input type="checkbox" data-k="' + key(id) + '"' + (done[key(id)] ? " checked" : "") + '><span class="im"><img src="' + pic(id) + '" alt="" loading="lazy"></span><span><b>' + esc(WEAR[id][0]) + (/thermal/.test(id) ? " × " + Math.ceil(use[id].length / 2) + ", with leggings" : /tee/.test(id) && use[id].length > 1 ? " × " + Math.ceil(use[id].length / 2) : id === "socks-white" ? ", plus 6 more pairs" : "") + "</b><small>Day " + use[id].join(", ") + "</small></span>" + ofAdd(id) + "</label>").join("") : ""; }).join("") + "</div>";
}
function ofOpen(hash){
  const m = /^#outfits(?:-(all|\d+)(?:-(\d+))?)?$/.exec(hash); if (!m) return false;
  ofAll = m[1] === "all"; ofIn = false; ofSel = null;
  if (ofAll){ drawOutfits(); const y = ofAllY; if (y) requestAnimationFrame(() => window.scrollTo(0, y)); return true; }
  ofDay = m[1] != null ? Math.min(+m[1], LOOKS.length - 1) : (typeof current === "number" ? Math.min(current, LOOKS.length - 1) : 0);
  if (m[2] != null && LOOKS[ofDay].him.mix[m[2]]){ ofWho = "him"; ofSel = +m[2]; }
  drawOutfits(); return true;
}
function ofStrip(){ const s = document.querySelector("#ofview .of-days"), on = s && s.querySelector(".on"); if (on) s.scrollLeft = on.offsetLeft - s.clientWidth / 2 + on.offsetWidth / 2; }
function ofGo(k){ if (k < 0 || k >= LOOKS.length) return; ofDay = k; ofIn = false; ofSel = null; history.replaceState(null, "", "#outfits-" + k); drawOutfits();
  const y = document.querySelector("#ofview .of-days").offsetTop - 8; if (window.scrollY > y + 40) window.scrollTo({top: y}); }
document.addEventListener("DOMContentLoaded", () => {
  const v = document.getElementById("ofview"); if (!v) return;
  v.addEventListener("click", e => {
    const b = e.target.closest("button"); const p = e.target.closest(".of-p");
    if (e.target.closest(".of-card")) ofAllY = window.scrollY;
    if (b){
      if (b.dataset.by){ ofBy = b.dataset.by; ofAllY = 0; drawOutfits(); return; }
      if (b.dataset.jump){ document.getElementById("ofg-" + b.dataset.jump).scrollIntoView(); return; }
      if (b.dataset.d != null) return ofGo(+b.dataset.d);
      if (b.dataset.w){ ofWho = b.dataset.w; localStorage.setItem("gjo-who", ofWho); ofSel = null; drawOutfits(); return; }
      if (b.dataset.m){ const o = ofCur(); if (b.dataset.m === "own"){ if (!o.own || !ofOwn) ofOwn = [o.flat ? "a-washed" : o.top[o.top.length - 1], o.own ? o.top[1] : o.top.find(id => CLOSET.Top.includes(id)), o.b, o.s]; ofSel = "own"; } else ofSel = +b.dataset.m; drawOutfits(); if (ofSel === "own") window.scrollTo({top: v.querySelector(".of-sheet").getBoundingClientRect().top + window.scrollY - 10, behavior: "smooth"}); return; }
      if (b.dataset.s){ const [k, d] = b.dataset.s.split(",").map(Number), l = Object.values(CLOSET)[k]; if (ofSel !== "own") ofOwn = null; const o = ofCur(); ofOwn = ofOwn || [o.top[2], o.top[1], o.b, o.s]; ofSel = "own"; ofOwn[k] = l[(l.indexOf(ofOwn[k]) + d + l.length) % l.length]; drawOutfits(); v.querySelector('[data-s="' + b.dataset.s + '"]').focus({preventScroll: true}); return; }
      if (b.dataset.rand){ const was = String(ofOwn); do ofOwn = Object.values(CLOSET).map(l => l[Math.floor(Math.random() * l.length)]); while (String(ofOwn) === was || /too light|busy|change to the boots/i.test(mixSay(ofDay, mixOf(...ofOwn, [])))); ofSel = "own"; drawOutfits(); return; }
      if (b.dataset.wear) return ofSave();
      if (b.dataset.in != null){ ofIn = b.dataset.in === "1"; v.querySelector(".of-sheet").classList.toggle("in", ofIn); v.querySelectorAll(".of-tog button").forEach(x => x.setAttribute("aria-pressed", String((x.dataset.in === "1") === ofIn))); document.getElementById("ofcap").textContent = ofCap(ofCur()); return; }
      if (b.dataset.id) return ofPick(b.dataset.id, true);
    } else if (p && !ofAll) ofPick(p.dataset.id);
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
  if (was === id) { document.getElementById("ofcap").innerHTML = ofCap(ofCur()); return; }
  v.querySelectorAll('.of-p[data-id="' + id + '"], .of-li[data-id="' + id + '"]').forEach(x => x.classList.add("pick"));
  document.getElementById("ofcap").innerHTML = "<b>" + esc(WEAR[id][0]) + "</b>" + (WEAR[id][1] ? ". " + esc(WEAR[id][1]) : "");
  if (scroll) v.querySelector(".of-sheet").scrollIntoView({block: "center", behavior: "smooth"});
}
