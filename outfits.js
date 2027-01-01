// ---- Outfits: what to wear each day ------------------------------------------
// "Him" and "Her" use their real clothes (ids starting a- and w-). Dad and Mum are ideas until we know what they own.
// The pictures in wear/ are drawn by tools/outfits/, never photos.
// [width px, height px, real width in cm]
const WSIZE = {"r-btee":[379,333,81],"w-stripe":[452,366,96.6],"x-watch":[148,277,12.1],"x-bag":[368,340,56.8],"x-gold":[81,77,7],"x-silver":[120,111,10.4],"x-neck":[150,213,12.3],"h-vthermal":[199,243,30.7],"h-btee":[379,365,81],"h-oxford":[461,368,98.5],"h-soxford":[465,379,99.4],"h-thermal":[199,243,30.7],"d-halfzip":[448,407,95.7],"d-shoe":[231,297,22.9],"m-oat":[440,355,94],"gloves-black":[220,290,22.9],"r-thermal":[199,243,30.7],"d-coat":[423,465,90.4],"d-roll":[448,415,95.7],"m-rose":[436,355,93.2],"m-roll":[438,408,93.6],"h-charcoal":[245,522,52.4],"boots-black":[295,330,29.5],"d-padded":[454,400,97],"d-navy":[448,362,95.7],"m-coat":[413,486,88.2],"m-navy":[251,522,53.6],"h-tee":[379,365,81],"r-tee":[379,328,81],"d-shirt":[448,400,95.7],"d-cord":[248,522,53],"m-down":[436,380,93.2],"m-shoe":[231,297,22.9],"a-leather":[457,369,97.6],"a-zip":[446,369,95.3],"a-half":[457,407,97.6],"a-blue":[282,522,60.3],"a-runner":[330,230,32.7],"a-brown":[459,368,98.1],"a-knit":[459,355,98.1],"a-hood":[452,451,96.6],"a-light":[285,522,60.9],"a-denim":[463,368,98.9],"a-cardi":[450,378,96.2],"a-boot":[295,330,29.5],"a-bjean":[276,522,59],"a-coat":[434,576,92.7],"a-polo":[452,366,96.6],"a-vest":[275,321,58.8],"a-trouser":[269,522,57.5],"a-henley":[442,352,94.4],"w-coat":[424,565,90.6],"w-tweed":[429,346,91.7],"w-white":[450,368,96.2],"w-red":[436,355,93.2],"w-black":[249,525,53.2],"w-boot":[268,287,29.8],"w-check":[457,365,97.6],"w-roll":[423,379,90.4],"w-djk":[448,369,95.7],"w-polo":[427,366,91.2],"w-wide":[331,545,70.7],"w-cboot":[268,287,29.8],"w-fur":[472,379,100.9],"w-broll":[423,379,90.4],"w-brown":[448,368,95.7],"w-bjean":[307,538,65.6],"w-cream":[276,519,59],"w-belt":[424,389,90.6],"w-blue":[450,368,96.2],"w-grey":[419,339,89.5],"w-indigo":[265,519,56.6],"w-run":[321,202,31.8],"h-legs":[191,466,40.8],"r-legs":[185,446,39.5],"w-glove":[220,290,22.9],"socks-white":[228,245,25.8],"socks-dark":[228,245,25.8]};
// id: [name, why we pack it, group]
const WEAR = {
  "a-coat":["Long black coat","Double-breasted, below the knee. Buttoned up, it covers the most","Jackets"],
  "a-brown":["Dark brown field jacket","Corduroy collar that stands up against the wind, two big pockets","Jackets"],
  "a-leather":["Black leather jacket","Short and boxy, silver zip. Wipes clean after a grilled dinner","Jackets"],
  "a-hood":["Light grey hoodie","The hood sits over a jacket collar and keeps the neck warm","Tops"],
  "a-half":["Dark half-zip","Closes right up to the chin","Tops"],
  "a-knit":["Light grey knit","Goes with all three jackets, and over the denim shirt","Tops"],
  "a-cardi":["Dark grey collared cardigan","Smooth knit, shirt collar, chest pocket. Open over the white T-shirt, or buttoned up like a shirt","Tops"],
  "a-polo":["Taupe knit polo","The softest colour in the suitcase","Tops"],
  "a-zip":["Black zip jacket","Thin enough to go under the coat","Tops"],
  "a-henley":["Black henley","Slightly cropped, stops at the waist. Open the top two buttons over the white T-shirt","Tops"],
  "a-denim":["Cropped denim shirt","Mid blue, button-down collar, chest pocket. The middle layer: open over the white T-shirt, or under the grey knit","Tops"],
  "a-vest":["Thin down vest","No collar, so it hides under any of the three jackets","Tops"],
  "a-blue":["Washed blue jeans","Wide and long. Keep them off snow and wet ground","Bottoms"],
  "a-light":["Lightest blue jeans","Wide, almost icy blue. For dry days, because they show every mark","Bottoms"],
  "a-bjean":["Black jeans","Wide, a little faded","Bottoms"],
  "a-trouser":["Dark brown pleated trousers","Almost black, the smart pair","Bottoms"],
  "a-boot":["Black boots","Pull-on, so they're quick at shoes-off places","Shoes"],
  "a-runner":["White running shoes","Black collar and a thick soft sole, for the long walking days","Shoes"],
  "w-coat":["Long taupe coat","Below the knee, five big buttons. Roomy enough for a cardigan","Jackets"],
  "w-check":["Checked quilted jacket","Padded, with a corduroy collar like his brown jacket","Jackets"],
  "w-fur":["Dark brown fur jacket","Short, with a big soft collar. The warmest one","Jackets"],
  "w-belt":["Cream belted jacket","Tied at the waist, with a flared hem","Jackets"],
  "w-tweed":["Black tweed jacket","No collar, gold buttons. A light one, for days indoors","Jackets"],
  "w-djk":["Denim jacket","Thin and short, with a black corduroy collar. The middle layer: over a roll-neck or shirt, and under the long coat, the check jacket or the fur. On the flight it goes straight over the T-shirt","Tops"],
  "w-roll":["White roll-neck","The normal underlayer, thin enough for every shirt and cardigan","Tops"],
  "w-broll":["Black roll-neck","Ribbed. Worn on its own under a jacket","Tops"],
  "w-grey":["Dark grey cardigan","Round neck, small gold buttons. Buttoned up, it works as a sweater","Tops"],
  "w-stripe":["Light blue striped sweater","Short knit with a shirt collar and thin dark brown lines","Tops"],
  "w-red":["Red cardigan","V-neck. The one bright colour","Tops"],
  "w-polo":["Dark brown knit polo","Buttoned, or open one button","Tops"],
  "w-brown":["Dark brown shirt","Open at the neck over the white roll-neck","Tops"],
  "w-white":["White shirt","Cropped, so wear it untucked over high-waist trousers","Tops"],
  "w-blue":["Light blue shirt","Cropped, so wear it untucked. Light enough to wear alone in KL","Tops"],
  "w-bjean":["Wide blue jeans","Long and flared. Keep the hems off snow and wet ground","Bottoms"],
  "w-indigo":["Dark indigo jeans","Wide leg, almost black","Bottoms"],
  "w-black":["Black straight trousers","They stop at the shoe, so they're fine on wet ground","Bottoms"],
  "w-wide":["Wide black trousers","Pleated and flowing, almost to the floor","Bottoms"],
  "w-cream":["Cream pleated trousers","Loose and high at the waist. They show every mark","Bottoms"],
  "w-run":["Beige running shoes","Thick soft sole, for the long walking days","Shoes"],
  "w-boot":["Dark brown ankle boots","Square toe, low heel","Shoes"],
  "w-glove":["Beige gloves","For the lakes, the beach and the evenings","Extras"],
  "w-cboot":["Cream ankle boots","Square toe. For dry days only","Shoes"],
  "h-soxford":["Striped Oxford shirt","Fine blue and white stripes, button-down collar, chest pocket. Light enough to go under the cardigan","Tops"],
  "h-oxford":["White Oxford shirt","Button-down collar. It shows above the half-zip and dresses it up for dinner","Tops"],
  "h-btee":["Black T-shirt","The underlayer when white is one colour too many","Tops"],
  "h-vthermal":["V-neck Heattech top (beige)","Stays hidden when the collar is open","Base layer"],
  "h-tee":["White T-shirt","The normal underlayer. Thick cotton looks best","Tops"],
  "h-thermal":["Extra Warm Heattech top","Goes on first, against the skin","Base layer"],
  "h-legs":["Extra Warm Heattech leggings","Under the trousers, for the Fuji days","Base layer"],
  "h-charcoal":["Charcoal wool trousers","Straight, pleated, hem just touching the shoe","Bottoms"],
  "boots-black":["Black grip boots","Waterproof with a deep sole, for ice and steps","Shoes"],
  "socks-white":["White socks","With the light shoes. Shoes come off at some restaurants, so they show","Extras"],
  "socks-dark":["Dark socks","With the boots. Thick ones for the Fuji days","Extras"],
  "x-bag":["Black leather bag","Every day. Soft leather, so keep it dry in the snow","Extras"],
  "x-watch":["Watch","Black strap, silver dial. On the wrist every day","Extras"],
  "x-gold":["Gold engagement ring","Left hand, every day. Pull the gloves off slowly, cold fingers get thinner","Extras"],
  "x-silver":["Two silver rings","Right hand. Not on the flight days: carry them in the bag","Extras"],
  "x-neck":["Thin silver necklace","Under an open collar, or on top of the T-shirt or knit","Extras"],
  "gloves-black":["Black gloves","Touch-screen tips, for the photos","Extras"],
  "r-thermal":["Extra Warm Heattech top","Goes on first, against the skin","Base layer"],
  "r-legs":["Extra Warm Heattech leggings","Under the trousers, for the Fuji days","Base layer"],
  "r-btee":["Black T-shirt","For the two flight days. Enough on its own in KL","Tops"],
  "r-tee":["White T-shirt","The normal underlayer. Enough on its own in KL","Tops"],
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
const REDRAWN = {"a-cardi":2,"a-runner":2,"socks-white":2};
const pic = id => "wear/" + id + ".webp" + (REDRAWN[id] ? "?" + REDRAWN[id] : "");
// Dad and Mum are hidden for now. Their looks are still below: add dad:"Dad", mum:"Mum" here to show them again
const WHO = {him:"Adrian", her:"Shanelle"};
// top: from the skin outwards. The last one is the jacket, unless flat:1 (no jacket)
const LOOKS = [
 {t:"Boarding pass", idea:"Soft greys for a night on the plane. Light enough for KL, with the warm things in the carry-on.",
  col:[["#a6a8ab","Grey",60],["#53555a","Charcoal",30],["#f4f2ed","White",10]],
  trick:"In KL, just the T-shirt. Keep the second layer for the plane.",
  feel:[["18:00","Ipoh",33],["22:10","KLIA",31],["On board","Cold cabin",null]],
  tips:["The jacket goes on at Narita, where it feels like 1 °C. The Heattech goes on at EXPASA.","Shanelle's whole Day 1 outfit goes in the hand carry, boots too, so we don't have to open a suitcase on the way.","The cabin limit is 7 kg each, so weigh the bags at home. A compression bag makes a padded jacket small. Carry a leather one over your arm, because it creases."],
  dad:{top:["d-shirt","d-navy"],flat:1,b:"h-charcoal",s:"d-shoe",a:[]}, mum:{top:["r-tee","m-oat"],flat:1,b:"m-navy",s:"m-shoe",a:[]}},
 {t:"Ash and snow", idea:"The flight outfit, plus the warm things from the carry-on. One of you in ash grey, one in snow white, like the lava and ice around the lakes.",
  col:[["#6b6e73","Ash grey",65],["#e6dfd1","Snow",28],["#2c2928","Black",7]],
  trick:"Trousers should just touch the shoe. No fabric piling up at the ankle.",
  feel:[["09:00","Narita",1],["14:15","Oshino Hakkai",1],["16:00","Lake Yamanaka",-1],["19:00","Gotemba outlets",-2]],
  tips:["At EXPASA (12:30): put the Heattech top and leggings on underneath. Shanelle changes into the whole Day 1 outfit here. From Narita until then, the check jacket goes over the denim one.","The udon shop has tatami seats, so shoes come off. Wear good socks.","Driver: take the thick jacket off before driving and leave it on the back seat."],
  dad:{top:["h-thermal","d-navy","d-padded"],b:"h-charcoal",s:"boots-black",a:["gloves-black"]}, mum:{top:["r-thermal","m-oat","m-down"],b:"m-navy",s:"boots-black",a:["gloves-black"]}},
 {t:"Fuji at 8 AM", idea:"The coldest day, so dress like the mountain: snow white on top, ice blue in the middle, navy at the bottom.",
  col:[["#ebe4d6","Snow white",45],["#2f3e5b","Navy denim",40],["#a9bfd2","Ice blue",15]],
  trick:"Short jacket with straight jeans. It makes legs look longer in the Chureito photo.",
  feel:[["08:40","Chureito",-3],["13:25","Oishi Park",1],["15:55","Kawaguchiko",-1],["19:15","Gotemba",-2]],
  tips:["Chureito is about 400 steps and can be icy: boots on, hands free.","Open the jacket on the way up so you don't sweat, close it at the top.","Dinner and supper are shoes-off, so wear good socks.","Gyukatsu smells stick to wool. Hang coats away from the kitchen."],
  dad:{top:["h-thermal","d-roll","d-padded"],b:"d-cord",s:"boots-black",a:["gloves-black"]}, mum:{top:["r-thermal","m-roll","m-down"],b:"m-navy",s:"boots-black",a:["gloves-black"]}},
 {t:"Salt wind", idea:"Navy, cream and washed denim for the sea.",
  col:[["#2a3247","Navy",50],["#34466a","Denim",35],["#ebe4d6","Cream",15]],
  trick:"Close the jacket and turn the collar up on the beach.",
  feel:[["10:00","Enoshima",3],["13:00","The beach",5],["15:00","Hokokuji",4],["17:30","Yokohama",2]],
  tips:["It's windy on the beach. Button up and turn the collar up.","Lots of stairs on Enoshima, so no smooth soles.","If lunch is on tatami, shoes come off.","Last driving day: coat on the back seat."],
  dad:{top:["d-shirt","d-halfzip","d-coat"],b:"d-cord",s:"d-shoe",a:[]}, mum:{top:["r-thermal","m-oat","m-coat"],b:"m-navy",s:"m-shoe",a:[]}},
 {t:"Black, three ways", idea:"All black for the first day in Tokyo, but in three fabrics: wool, smooth knit and twill. One thin white line breaks it up.",
  col:[["#29292c","Black",85],["#96979a","Grey",10],["#f4f2ed","White line",5]],
  trick:"Mix fabrics, not colours. Then let the white T-shirt show by one finger at the hem.",
  feel:[["09:00","Meiji Jingu",0],["13:15","Cat Street",4],["18:00","Shibuya",1],["20:00","Heading back",-1]],
  tips:["Meiji Jingu has long gravel paths, so flat soles.","Dinner is grilled at the table and the smell stays in wool. Ask if they have a bag for coats. Leather just wipes clean.","All black disappears at night, so stand close to the Shibuya signs for photos."],
  dad:{top:["h-thermal","d-navy","d-coat"],b:"h-charcoal",s:"d-shoe",a:["gloves-black"]}, mum:{top:["r-thermal","m-roll","m-coat"],b:"h-charcoal",s:"m-shoe",a:["gloves-black"]}},
 {t:"Ginza ink", idea:"Navy next to chocolate, this winter's best pairing. The smartest day of the trip.",
  col:[["#2a3247","Navy",50],["#523a2d","Chocolate",35],["#b3c7d9","Pale blue",15]],
  trick:"Put the pale blue right next to the chocolate. The contrast does the work.",
  feel:[["09:10","Tsukiji",0],["13:00","Ginza",4],["16:45","KITTE rooftop",2],["20:00","Heading back",-1]],
  tips:["Tsukiji is wet underfoot and you eat standing up. Nothing that drags on the floor.","From 12:00 Ginza's main street is closed to cars, so take the outfit photos there.","Tonkatsu for dinner: hang coats away from the kitchen."],
  dad:{top:["h-thermal","d-roll","d-coat"],b:"h-charcoal",s:"d-shoe",a:["gloves-black"]}, mum:{top:["r-thermal","m-oat","m-coat"],b:"m-navy",s:"m-shoe",a:[]}},
 {t:"Stone and earth", idea:"Cream on cream, one shade apart. Azabudai Hills is all pale stone and glass, so the clothes match the buildings.",
  col:[["#ebe4d6","Cream",60],["#cfc2a8","Oat",25],["#3b271d","Dark brown",15]],
  trick:"Keep the two creams clearly different, one white and one sandy. Too close looks like a mistake.",
  feel:[["10:30","Ark Hills queue",1],["13:00","Azabudai Hills",4],["17:30","Keyakizaka lights",2],["20:35","Heading back",-1]],
  tips:["Light trousers and sukiyaki: ask for a paper apron at dinner.","We queue outside from 10:30, so keep the coat closed until lunch.","The shops inside are heated, so wear something that still looks good with the coat off."],
  dad:{top:["h-thermal","d-halfzip","d-coat"],b:"d-cord",s:"d-shoe",a:["gloves-black"]}, mum:{top:["r-thermal","m-rose","m-coat"],b:"h-charcoal",s:"m-shoe",a:["gloves-black"]}},
 {t:"Under the signs", idea:"Grey and black from head to toe, then one piece in strong blue. Shinjuku brings the rest of the colour.",
  col:[["#8d9094","Greys",60],["#29292c","Black",32],["#2b50b0","Cobalt",8]],
  trick:"One blue thing each, never two.",
  feel:[["09:10","Shinjuku",0],["12:05","3D cat",3],["16:30","Night view",3],["19:40","Kabukicho",-1]],
  tips:["In and out of heated shops all day, so pick a jacket that's quick to take off.","The most walking of any Tokyo day, so wear your most comfortable shoes.","The best photos are after dark, under the signs. Quiet colours stand out there."],
  dad:{top:["d-shirt","d-halfzip","d-padded"],b:"h-charcoal",s:"d-shoe",a:["gloves-black"]}, mum:{top:["r-thermal","m-oat","m-down"],b:"h-charcoal",s:"m-shoe",a:["gloves-black"]}},
 {t:"Against the red gate", idea:"Senso-ji is bright red, so none of us wear red. Cream, charcoal and forest green stand out in front of it.",
  col:[["#53555a","Charcoal",50],["#ebe4d6","Cream",35],["#3c5a46","Forest green",15]],
  trick:"Keep everything cream and charcoal.",
  feel:[["10:15","Senso-ji",1],["12:40","Hoppy Street",4],["16:00","Ginza",3],["20:25","Heading back",-1]],
  tips:["The gyukatsu lunch often has a queue outside, so keep the jacket closed.","The farewell buffet is tonight. This outfit works for both, no need to change."],
  dad:{top:["d-shirt","d-navy","d-coat"],b:"h-charcoal",s:"d-shoe",a:["gloves-black"]}, mum:{top:["r-thermal","m-roll","m-coat"],b:"m-navy",s:"m-shoe",a:[]}},
 {t:"Soft landing", idea:"Easy layers that come off one by one, because KL is still 26 °C at midnight.",
  col:[["#34466a","Denim",50],["#53555a","Dark layers",35],["#f4f2ed","White",15]],
  trick:"Start with the T-shirt. It has to look good on its own when we land.",
  feel:[["11:00","Akasaka",2],["12:30","Narita",2],["23:40","KLIA",30]],
  tips:["Wear the heaviest jacket and shoes, and save the space in the suitcase.","Slip-on shoes and no belt make security quicker.","Heattech goes in the suitcase today."],
  dad:{top:["d-shirt","d-navy","d-padded"],b:"d-cord",s:"d-shoe",a:[]}, mum:{top:["r-tee","m-rose","m-down"],b:"m-navy",s:"m-shoe",a:[]}}
];

// ---- Him: his own clothes. Every day: first an outfit from his own photos (y:1), then new mixes of the same pieces.
// pick: he chose it himself, so it goes first. y:2 and y:3 are photo outfits with one piece changed (jeans, jacket). The first one is the pick for the day. pl: the places it suits, see PLACES
const T0 = "h-thermal", TE = "h-tee", XB = ["gloves-black"], XF = [], X0 = []; // accessories: gloves (his bag, rings and necklace are added in dress), and none on the flight days (XF, and X0 for Day 0)
const HIM = [
 {idea:"T-shirt, soft hoodie and jeans. Comfortable for the flight, and in KL the T-shirt is enough. No jacket.",
  mix:[{n:"Hoodie + blue jeans", y:1, pl:"plane", top:[TE,"a-hood"], flat:1, b:"a-blue", s:"a-runner", a:X0, why:"The softest one to sleep in. Tie the hoodie on your bag until the plane gets cold."},
   {n:"Cardigan + blue jeans", pl:"plane", top:[TE,"a-cardi"], flat:1, b:"a-blue", s:"a-runner", a:X0, why:"The quickest to take on and off, and the collar keeps it tidy at the airport."},
   {n:"Half-zip + black jeans", pl:"plane", top:[TE,"a-half"], flat:1, b:"a-bjean", s:"a-runner", a:X0, why:"The warmest one if you always feel cold on planes."},
   {n:"Henley + black jeans", pl:"plane", top:[TE,"a-henley"], flat:1, b:"a-bjean", s:"a-runner", a:X0, why:"Open buttons over the white T-shirt. The lightest of the four."}]},
 // Day 1 is always the Day 0 outfit with the same number, plus the jacket, vest, Heattech and gloves (he keeps the white shoes on)
 {idea:"The same clothes as the flight. Just add the black leather jacket, the thin vest and the Heattech. The white shoes stay on.",
  trick:"Pull the hood out over the leather collar. It keeps your neck warm by the lake, and the grey breaks up the black.",
  mix:[{n:"Leather + hoodie", pick:1, pl:"snow", top:[TE,"a-hood","a-vest","a-leather"], b:"a-blue", s:"a-runner", a:XB, why:"Leather blocks the wind but isn't warm by itself, so the thin vest goes underneath. Turn the jeans up if there's snow."},
   {n:"Leather + cardigan", pl:"snow shrine", top:[TE,"a-cardi","a-vest","a-leather"], b:"a-blue", s:"a-runner", a:XB, why:"Lay the cardigan collar flat over the leather one. By the lake, close everything up to the neck."},
   {n:"Leather + half-zip", pl:"snow sea", top:[TE,"a-half","a-vest","a-leather"], b:"a-bjean", s:"a-runner", a:XB, why:"The warmest of the four. The half-zip closes right up to the chin."},
   {n:"Leather + henley", pl:"snow", top:[TE,"a-henley","a-vest","a-leather"], b:"a-bjean", s:"a-runner", a:XB, why:"The lightest one, so keep the jacket closed by the lake."}]},
 {idea:"Dark brown, black and pale grey with blue jeans. Quiet colours against the snow, so the red pagoda stands out.",
  trick:"Zip the black one right up on the steps. For the photo, open it halfway so the pale grey knit shows, with the necklace on top of it.",
  mix:[{n:"Black zip over knit", pick:1, neck:1, pl:"snow shrine sea", top:[T0,"a-knit","a-zip","a-brown"], b:"a-blue", s:"a-boot", a:XB, why:"Four thin layers for the coldest morning. In the car, take off the brown jacket and the black zip, so you don't sweat. Turn the jeans up if there's snow."},
   {n:"Brown + light knit", pl:"snow sea", top:[T0,"a-knit","a-vest","a-brown"], b:"a-blue", s:"a-boot", a:XB, why:"Soft and warm for a long day in the car. Turn the corduroy collar up, because this neck is open, and turn the jeans up if there's snow."},
   {n:"Brown + half-zip", pl:"snow shrine", top:[T0,"a-half","a-vest","a-brown"], b:"a-trouser", s:"a-boot", a:XB, why:"The warmest of the three. Pick this one if the morning is very cold, and keep the trousers off the wet snow."}]},
 {idea:"Earth brown and soft blue by the sea. Warm colours look good against grey water.",
  trick:"Leave the cardigan fully open, so it doesn't look like a vest, and keep the shirt collar inside the cardigan collar. Undo the top two shirt buttons: the necklace shows and the beige V-neck stays hidden.",
  mix:[{n:"Cardigan + striped Oxford", pick:1, pl:"sea shrine walk", top:["h-vthermal","h-soxford","a-cardi","a-brown"], b:"a-bjean", s:"a-boot", a:XB, why:"The blue stripes are the one bright thing, and black jeans with black boots make one clean line. That's four colours. Turn the hems up on the beach."},
   {n:"Brown + cardigan", y:2, pl:"sea shrine walk", top:[TE,"a-cardi","a-brown"], b:"a-light", s:"a-runner", a:XB, why:"Your photo outfit with the lightest jeans: dark on top, pale like the sea below. Turn the hems up on the sand."},
   {n:"Brown + denim shirt", pl:"sea walk", top:[TE,"a-denim","a-brown"], b:"a-bjean", s:"a-runner", a:XB, why:"She wears her denim jacket as the middle layer today, so this one matches too. Leave the top buttons open over the white T-shirt."},
   {n:"Brown + polo", pl:"sea shrine", top:[T0,"a-polo","a-brown"], b:"a-blue", s:"a-boot", a:XB, why:"Taupe, dark brown and washed blue. Add the thin vest if it's windy."},
   {n:"Brown + henley", pl:"sea walk", top:[TE,"a-henley","a-brown"], b:"a-blue", s:"a-boot", a:XB, why:"The brown jacket is longer than the henley, so the white shows at the neck and just above the jeans."}]},
 {idea:"All black for the first day in Tokyo, in different fabrics: leather or wool, soft knit and faded denim.",
  trick:"Undo the top two buttons of the henley. The beige V-neck stays hidden, so you only see black and the silver necklace.",
  mix:[{n:"Leather + henley", pick:1, pl:"night walk", top:["h-vthermal","a-henley","a-leather"], b:"a-bjean", s:"a-boot", a:XB, why:"All black, and nothing shows under the henley. These are thin layers, so take the thin vest. It fits under the leather jacket for Shibuya at night."},
   {n:"Leather + half-zip", y:1, pl:"night", top:["h-btee","a-half","a-leather"], b:"a-bjean", s:"a-boot", a:XB, why:"The strongest of your photos, now black all the way through. The T-shirt hides the Heattech when you open the half-zip in a warm shop. For the evening, the thin vest fits underneath."},
   {n:"Coat + black zip", pl:"night smart", top:[TE,"a-zip","a-coat"], b:"a-bjean", s:"a-boot", a:XB, why:"Black from head to toe, with one white line down the middle."},
   {n:"Leather + cardigan", pl:"walk night", top:[TE,"a-cardi","a-leather"], b:"a-bjean", s:"a-runner", a:XB, why:"Softer, and the white shoes are kinder on a long walking day."}]},
 {idea:"Black leather, denim blue and dark brown. She wears the same colours today. Clean and smart for Ginza.",
  trick:"Leave the shirt untucked, because it's cropped. Open the top two buttons, so the white T-shirt shows, with the necklace on top of it.",
  mix:[{n:"Leather + denim shirt", pick:1, neck:1, pl:"smart walk", top:[TE,"a-denim","a-leather"], b:"a-trouser", s:"a-boot", a:XB, why:"Black, blue and dark brown, clean enough for Ginza. It's a light one, so take the thin vest for the early morning at Tsukiji. Keep the trouser hems off the wet market floor."},
   {n:"Leather + light knit", y:2, pl:"smart walk", top:[T0,"a-knit","a-leather"], b:"a-light", s:"a-boot", a:XB, why:"Your photo outfit with the lightest jeans. The pale jeans stop the black from looking heavy. Turn the hems up at Tsukiji, because the market floor is wet."},
   {n:"Knit over denim shirt", pl:"smart shrine", top:[TE,"a-denim","a-knit","a-coat"], b:"a-trouser", s:"a-boot", a:XB, why:"Only the blue collar shows above the grey knit. Three layers under the long coat, so it's the warmest and smartest one for Ginza."},
   {n:"Brown + light knit", pl:"walk shrine smart", top:[T0,"a-knit","a-brown"], b:"a-trouser", s:"a-runner", a:XB, why:"Smart trousers with white shoes: relaxed and tidy at the same time."},
   {n:"Leather + black jeans", pl:"walk smart", top:[T0,"a-knit","a-leather"], b:"a-bjean", s:"a-runner", a:XB, why:"The safe one for the wet market floor: dark jeans, with white shoes to lift it."}]},
 {idea:"Dark brown, taupe and pale blue denim, warm against the pale stone and glass at Azabudai Hills. She has dark brown on too.",
  trick:"Undo the polo buttons so a little T-shirt shows, with the necklace on top of it. Leave the jacket open.",
  mix:[{n:"Brown + polo", pick:1, neck:1, pl:"smart shrine walk", top:[TE,"a-polo","a-brown"], b:"a-light", s:"a-runner", a:XB, why:"Dark brown on top and pale jeans below, with soft shoes for a day in the shops. Ask for a paper apron at the sukiyaki dinner, because pale jeans show every mark. Take the thin vest for the cold queue outside."},
   {n:"Leather + polo", y:1, pl:"smart", top:[T0,"a-polo","a-leather"], b:"a-trouser", s:"a-boot", a:XB, why:"Black leather over two browns. The polo is light, so take the thin vest for the evening."},
   {n:"Coat + polo", pl:"smart", top:[T0,"a-polo","a-coat"], b:"a-trouser", s:"a-boot", a:XB, why:"Your two smartest pieces together. Button the polo right to the top."},
   {n:"Coat + light knit", pl:"walk smart", top:[T0,"a-knit","a-coat"], b:"a-blue", s:"a-runner", a:XB, why:"The lightest colours you own under one dark coat, with easy shoes for a day in the shops."},
   {n:"Henley + brown trousers", pl:"smart", top:[TE,"a-henley","a-coat"], b:"a-trouser", s:"a-boot", a:XB, why:"The long coat over the black henley. Open the top two buttons, so a little white shows between the blacks."}]},
 {idea:"Black coat, black zip, a little pale grey and dark brown trousers, quiet on purpose. Shinjuku brings the rest of the colour.",
  trick:"Leave the coat open and the zip halfway down, so the pale grey knit shows under the signs, with the necklace on top of it.",
  mix:[{n:"Coat + zip over knit", pick:1, neck:1, pl:"night smart", top:[TE,"a-knit","a-zip","a-coat"], b:"a-trouser", s:"a-boot", a:XB, why:"Warm enough without Heattech, even for Kabukicho at night. Shinjuku is in and out of heated shops, so open the coat and the zip as soon as you go in. This is the longest walking day, so change to the white shoes if the boots get sore."},
   {n:"Coat + black zip", y:1, pl:"night smart", top:[TE,"a-zip","a-coat"], b:"a-trouser", s:"a-boot", a:XB, why:"Your photo outfit, without the knit. Pick this one if it's a mild day."},
   {n:"Leather + cardigan", y:1, pl:"walk", top:[TE,"a-cardi","a-leather"], b:"a-blue", s:"a-runner", a:XB, why:"The collar makes it a bit smarter for Isetan in the morning. Take the thin vest for the night."},
   {n:"Leather + hoodie", pl:"walk night", top:[TE,"a-hood","a-leather"], b:"a-bjean", s:"a-runner", a:XB, why:"The one for neon photos: the leather catches the lights."},
   {n:"Coat + denim shirt", pl:"walk night", top:[TE,"a-denim","a-coat"], b:"a-bjean", s:"a-runner", a:XB, why:"A warm one for the evening. The shirt is your one blue thing, between the white T-shirt and the long black coat."},
   {n:"Leather + henley", pl:"walk night", top:[TE,"a-henley","a-leather"], b:"a-light", s:"a-runner", a:XB, why:"All black on top and the lightest jeans below, so you stand out under the signs. It's light, so take the thin vest for the night."}]},
 {idea:"Black on top, the lightest jeans and white sneakers. The gate is already bright red, so simple colours look best in front of it.",
  trick:"Leave the coat open and pull the zip down a little, so the white collar shows. Undo the top shirt button for the necklace, and keep the collar points inside the half-zip.",
  mix:[{n:"Half-zip + white Oxford", pick:1, pl:"shrine smart walk", top:["h-vthermal","h-oxford","a-half","a-coat"], b:"a-light", s:"a-runner", a:XB, why:"The white collar makes it smart enough for the farewell dinner, and the soft shoes are good for Asakusa and Ginza. Pale jeans show every mark, so be careful with the street food."},
   {n:"Brown + polo", y:1, pl:"shrine smart", top:[T0,"a-polo","a-brown"], b:"a-trouser", s:"a-boot", a:XB, why:"Three browns in a row, and smart enough for the farewell dinner."},
   {n:"Coat + cardigan", pl:"smart shrine", top:[TE,"a-cardi","a-coat"], b:"a-trouser", s:"a-boot", a:XB, why:"The collar makes the cardigan look like a shirt, so it suits the farewell dinner."},
   {n:"Brown + denim shirt", pl:"shrine smart", top:[TE,"a-denim","a-brown"], b:"a-trouser", s:"a-boot", a:XB, why:"Blue between two browns. Buttoned up, the shirt is smart enough for the farewell dinner."},
   {n:"Henley + brown trousers", pl:"shrine smart", top:[TE,"a-henley","a-brown"], b:"a-trouser", s:"a-boot", a:XB, why:"Black between two browns. Open the top two buttons, so the white T-shirt shows at the neck."}]},
 {idea:"The heavy leather jacket goes on you, not in the suitcase. Underneath, just a T-shirt for KL.",
  trick:"Leave the leather open and pull the half-zip halfway down, so the black T-shirt shows at the neck.",
  mix:[{n:"Half-zip + black tee", pick:1, zip:1, pl:"plane walk", top:["h-btee","a-half","a-leather"], b:"a-light", s:"a-runner", a:XF, why:"All dark on top and the lightest jeans below. The half-zip is warm on the plane, and you can open it when it gets hot. Take it off before landing, because the black T-shirt is all you need in KL. The boots and the long coat go in the suitcase."},
   {n:"Black zip + black tee", pl:"plane walk", top:["h-btee","a-zip","a-leather"], b:"a-light", s:"a-runner", a:XF, why:"All black on top and the lightest jeans below. The zip jacket opens all the way, so it's easy to take off when the plane gets hot. In KL, the black T-shirt is all you need. The boots and the long coat go in the suitcase."},
   {n:"Hoodie + black tee", pl:"plane walk", top:["h-btee","a-hood","a-leather"], b:"a-light", s:"a-runner", a:XF, why:"The hoodie is soft for the flight, and the hood makes a good pillow. Take it off before landing, because the black T-shirt is all you need in KL. The boots and the long coat go in the suitcase."},
   {n:"Leather + denim shirt", pl:"plane walk", top:[TE,"a-denim","a-leather"], b:"a-bjean", s:"a-runner", a:XF, why:"The easy one, and the shirt works open over the T-shirt in KL."},
   {n:"Coat + hoodie", pl:"plane walk", top:[TE,"a-hood","a-coat"], b:"a-blue", s:"a-runner", a:XF, why:"Only if the long coat turns out heavier than the leather jacket, or the suitcase won't close. The coat takes more space."}]}
];
HIM.forEach((h, i) => { LOOKS[i].him = {...h.mix[0], idea: h.idea, trick: h.trick, mix: h.mix}; });

// ---- Her: her own clothes, in the same order (photo outfit first). Matched to what he wears that day.
// The white roll-neck goes under her shirts and cardigans, as in her photos
const T1 = "r-thermal", WR = "w-roll", XG = ["w-glove"], TW = "r-btee"; // her T-shirt on the flight days is black
const HER = [
 {idea:"Black T-shirt, black trousers and the denim jacket. Comfortable for the flight, and in KL the T-shirt is enough.",
  pair:"Denim blue on both of you: Adrian's jeans and Shanelle's jacket. Adrian is light on top and Shanelle is dark, so you don't look like a uniform.",
  trick:"In KL, just the T-shirt. Keep the denim jacket for the plane.",
  mix:[{n:"Denim jacket + black tee", pick:1, pl:"plane", top:[TW,"w-djk"], flat:1, b:"w-black", s:"w-run", a:X0, why:"All black with one blue piece. The jacket is thin, so ask for a blanket if the plane gets cold."},
   {n:"Brown polo + blue jeans", y:1, pl:"plane", top:[TW,"w-polo"], flat:1, b:"w-bjean", s:"w-run", a:X0, why:"Wear the polo open over the T-shirt, then button it up when the plane gets cold."},
   {n:"Brown shirt + black trousers", pl:"plane", top:[TW,"w-brown"], flat:1, b:"w-black", s:"w-run", a:X0, why:"Open like a light jacket at the airport, buttoned up on the plane."}]},
 // Day 1 is a full change of clothes for her (Adrian, 29 Dec 2026): everything for it goes in the hand carry
 {idea:"A full change from the flight: white roll-neck, grey cardigan, blue jeans and the check jacket. All of it goes in the hand carry.",
  pair:"Adrian's grey hoodie and Shanelle's grey cardigan, with blue jeans on both. The checks keep it from looking like a uniform.",
  trick:"Leave the jacket open for photos, so the white roll-neck, the grey cardigan and its gold buttons all show.",
  mix:[{n:"Check + grey cardigan", pick:1, pl:"snow", top:[T1,WR,"w-grey","w-check"], b:"w-bjean", s:"w-boot", a:XG, why:"The roll-neck keeps your neck warm by the lake. Boots because Oshino Hakkai can be icy. Turn the jeans up if there's snow."},
   {n:"Check + brown polo", y:1, pl:"snow", top:[T1,WR,"w-polo","w-check"], b:"w-bjean", s:"w-boot", a:XG, why:"Your photo outfit, with boots because Oshino Hakkai can be icy. Turn the jeans up if there's snow."},
   {n:"Fur + brown shirt", pl:"snow", top:[T1,WR,"w-brown","w-fur"], b:"w-black", s:"w-boot", a:XG, why:"Brown on brown, and very warm. The fur takes the most space in the hand carry."}]},
 {idea:"Your warmest jacket for the coldest morning. Dark brown fur over a dark brown polo, with the snow behind you.",
  pair:"Two short dark brown jackets, with jeans and boots on both. A pale collar shows at the neck: Adrian's grey knit and Shanelle's white roll-neck.",
  trick:"Keep the fur closed on the steps, then open it at the top so the white roll-neck shows in the photo.",
  mix:[{n:"Fur + brown polo", fit:1, pl:"snow", top:[T1,WR,"w-polo","w-fur"], b:"w-indigo", s:"w-boot", a:XG, why:"Your warmest mix of the trip, for the coldest morning. In the car, take the fur off and the polo is enough."},
   {n:"Fur + grey cardigan", y:1, pl:"snow", top:[T1,"w-grey","w-fur"], b:"w-indigo", s:"w-boot", a:XG, why:"Button the cardigan right up. On a very cold morning, add the white roll-neck underneath."},
   {n:"Fur + white roll-neck", pl:"snow smart", top:[T1,WR,"w-fur"], b:"w-black", s:"w-boot", a:XG, why:"White next to the face is bright in photos, and these trousers stay off the wet steps."},
   {n:"Check + red cardigan", pl:"snow sea", top:[T1,WR,"w-red","w-check"], b:"w-indigo", s:"w-boot", a:XG, why:"A little red at the neck, to go with the pagoda behind you."}]},
 {idea:"The long taupe coat over denim by the sea, with black trousers that don't show sand.",
  pair:"Black trousers on both, and Adrian's blue stripes go with Shanelle's denim jacket. His jacket is dark brown and hers is light taupe, so they look like one family.",
  trick:"Leave the coat open and zip the denim halfway, so the blue and the white roll-neck both show.",
  mix:[{n:"Coat over denim jacket", pick:1, pl:"sea shrine walk", top:[T1,WR,"w-djk","w-coat"], b:"w-black", s:"w-run", a:XG, why:"The denim keeps the sea wind out under the coat. Button the coat up on the beach, and take it off in the car and at lunch. Fold the denim collar down flat, so the two collars don't fight."},
   {n:"Check over denim jacket", pl:"sea walk", top:[T1,WR,"w-djk","w-check"], b:"w-black", s:"w-run", a:XG, why:"Warmer, and a short jacket is easier in the car. Sand and spray don't show on black trousers."},
   {n:"Coat over denim + cream", y:2, pl:"sea shrine walk", top:[T1,WR,"w-djk","w-coat"], b:"w-cream", s:"w-run", a:XG, why:"Your photo outfit, with the denim jacket in place of the shirt. Keep the cream trousers off the wet sand."},
   {n:"Coat + blue shirt", pl:"sea shrine", top:[T1,WR,"w-blue","w-coat"], b:"w-cream", s:"w-run", a:XG, why:"Pale blue and cream, the lightest colours of the trip. For a sunny day without much wind."}]},
 {idea:"White shirt and white roll-neck under dark brown fur, with black trousers.",
  pair:"Black trousers, dark boots and a dark jacket on both, his smooth leather and hers soft fur. Adrian is all black, so Shanelle's white shirt is the bright part.",
  trick:"Leave the fur open and the shirt collar undone, so the white shirt and roll-neck both show. The shirt is cropped, so leave it untucked.",
  mix:[{n:"Fur + white shirt", pick:1, pl:"night walk smart", top:[T1,WR,"w-white","w-fur"], b:"w-black", s:"w-boot", a:XG, why:"Warm enough for Shibuya at night, and the white shows up well in photos after dark. It's a long walking day, so change to the running shoes if the boots aren't broken in."},
   {n:"Fur + black roll-neck", pl:"night walk smart", top:[T1,"w-broll","w-fur"], b:"w-black", s:"w-boot", a:XG, why:"The warm one, for Shibuya at night. It's a long walking day, so change to the running shoes if the boots aren't broken in."},
   {n:"Coat + grey cardigan", y:1, pl:"walk shrine", top:[T1,WR,"w-grey","w-coat"], b:"w-black", s:"w-run", a:XG, why:"Soft shoes for the long gravel paths at Meiji Jingu and a full day in Harajuku and Shibuya."},
   {n:"Coat + black roll-neck", pl:"walk night", top:[T1,"w-broll","w-coat"], b:"w-black", s:"w-run", a:XG, why:"All black with the long coat open over it."},
   {n:"Fur + red cardigan", y:1, pl:"night walk", top:[T1,WR,"w-red","w-fur"], b:"w-cream", s:"w-run", a:XG, why:"The one for Shibuya at night. Red stands out next to his black."}]},
 {idea:"Black tweed, white and blue jeans. Smart on top and relaxed below, for Ginza.",
  pair:"The same four colours on both: a short black jacket, denim blue, white and dark brown.",
  trick:"Leave the tweed open, so the white roll-neck makes a light line down the middle. Turn the hems up at Tsukiji.",
  mix:[{n:"Tweed + white roll-neck", y:1, pl:"smart walk", top:[T1,WR,"w-tweed"], b:"w-bjean", s:"w-boot", a:XG, why:"Your photo outfit. It's your lightest jacket, and Tsukiji is about 0 °C in the morning. If it's a cold day, take the last one here, the long coat."},
   {n:"Belted + white roll-neck", y:1, pl:"smart", top:[T1,WR,"w-belt"], b:"w-wide", s:"w-boot", a:XG, why:"Turn the hems up at Tsukiji, because the market floor is wet, then let them down for Ginza."},
   {n:"Tweed + white shirt", pl:"smart", top:[T1,WR,"w-white","w-tweed"], b:"w-black", s:"w-boot", a:XG, why:"Black, white and gold buttons. This is the lightest jacket, so pick it for a mild day."},
   {n:"Coat + brown shirt", pl:"smart shrine", top:[T1,WR,"w-brown","w-coat"], b:"w-cream", s:"w-boot", a:XG, why:"Taupe, brown and cream. The warmest of these."}]},
 {idea:"A cream jacket over dark brown, with wide black trousers.",
  pair:"You swap places: Adrian is dark brown on top with pale jeans below, Shanelle is cream on top with black trousers below. Her brown shirt matches his jacket, and both have soft shoes.",
  trick:"Leave the jacket open at the neck, so the brown collar and the white roll-neck both show.",
  mix:[{n:"Brown shirt + black trousers", fit:1, pl:"shrine smart", top:[T1,WR,"w-brown","w-belt"], b:"w-wide", s:"w-run", a:XG, why:"Wide trousers under the tied waist, like your photo, with soft shoes for the shops. Black is safe at the sukiyaki dinner. It's a light jacket, so take the check one if it's cold for the queue."},
   {n:"Belted + brown shirt", y:1, pl:"shrine smart", top:[T1,WR,"w-brown","w-belt"], b:"w-bjean", s:"w-boot", a:XG, why:"The cream goes with the pale stone at Azabudai Hills, and blue jeans are safer than cream trousers at the sukiyaki dinner. It's a light jacket, so take the check one if it's cold for the queue."},
   {n:"Belted + white shirt", pl:"smart", top:[T1,WR,"w-white","w-belt"], b:"w-cream", s:"w-cboot", a:XG, why:"Cream from head to toe. Beautiful against the glass, but light, so only on a mild, dry day."},
   {n:"Fur + white roll-neck", pl:"smart", top:[T1,WR,"w-fur"], b:"w-cream", s:"w-cboot", a:XG, why:"Dark fur over all cream. The warmest one for the queue."}]},
 {idea:"A cream belted jacket over black, with dark indigo jeans. The light jacket stands out at night.",
  pair:"Black tops on both, with dark trousers below. Shanelle's cream jacket and Adrian's pale grey knit are the light parts, so you both show up under the signs.",
  trick:"Tie the belt and leave the jacket open at the top, so the black roll-neck shows.",
  mix:[{n:"Belted + black roll-neck", pick:1, pl:"smart walk night", top:[T1,"w-broll","w-belt"], b:"w-indigo", s:"w-run", a:XG, why:"Soft shoes for the longest walking day. It's a light jacket for a cold night in Kabukicho, so keep the Heattech on. Wash the jeans once first, because new indigo can rub off on cream and beige."},
   {n:"Check + black roll-neck", pl:"smart walk night", top:[T1,"w-broll","w-check"], b:"w-cream", s:"w-run", a:XG, why:"The warmer one, if it's a very cold evening. The jacket is padded."},
   {n:"Check + white shirt", y:1, pl:"smart walk shrine", top:[T1,WR,"w-white","w-check"], b:"w-cream", s:"w-run", a:XG, why:"The padded jacket is good for the cold evening in Kabukicho, with soft shoes for the longest walking day."},
   {n:"Coat + blue shirt", pl:"walk", top:[T1,WR,"w-blue","w-coat"], b:"w-black", s:"w-run", a:XG, why:"Here the shirt is the one blue thing. Everything else stays quiet."},
   {n:"Fur + white shirt", y:1, pl:"night smart", top:[T1,WR,"w-white","w-fur"], b:"w-bjean", s:"w-cboot", a:XG, why:"The dressiest of the four. This is the longest walking day, so only if the cream boots are comfortable."},
   {n:"Fur over denim jacket", pl:"walk night", top:[T1,"w-broll","w-djk","w-fur"], b:"w-black", s:"w-run", a:XG, why:"A warm one for the night view. The denim is your one blue thing, between the black roll-neck and the dark fur. Take the fur off in the shops."}]},
 {idea:"A long coat over pale blue and black. Nothing red, so you both stand out from the gate.",
  pair:"Two long coats with a shirt collar showing on both, his white and hers pale blue. That same pale blue is in Adrian's jeans, and black is on his top half and her trousers.",
  trick:"Leave the coat open, so the pale blue shows. It's the colour that ties you together.",
  mix:[{n:"Coat + blue shirt", fit:1, pl:"shrine smart walk", top:[T1,WR,"w-blue","w-coat"], b:"w-black", s:"w-run", a:XG, why:"Soft shoes for Asakusa and Ginza, and the long coat is smart enough for the farewell dinner. Black trousers don't show street food."},
   {n:"Belted + black roll-neck", y:1, pl:"shrine smart walk", top:[T1,"w-broll","w-belt"], b:"w-bjean", s:"w-run", a:XG, why:"Good for the gate photo in the morning, with soft shoes for Asakusa and Ginza, and smart enough for the farewell dinner."},
   {n:"Coat + grey cardigan", pl:"shrine smart", top:[T1,WR,"w-grey","w-coat"], b:"w-cream", s:"w-boot", a:XG, why:"Calm greys and cream in front of the red. Warmer than the belted jacket."},
   {n:"Check + brown polo", pl:"shrine smart", top:[T1,"w-polo","w-check"], b:"w-wide", s:"w-boot", a:XG, why:"Brown checks, a dark brown polo and dark trousers. A warm one for a cold morning."}]},
 {idea:"Light blue stripes, blue jeans and the long taupe coat. Easy layers that come off one by one.",
  pair:"Black T-shirts and blue jeans on both of you, his pale and hers darker. Adrian is dark on top, so Shanelle's taupe coat and light blue stripes are the bright part.",
  trick:"Leave the coat open so the stripes show, and open the collar so a little of the black T-shirt shows too.",
  mix:[{n:"Coat + striped sweater", pick:1, pl:"plane walk", top:[TW,"w-stripe","w-coat"], b:"w-bjean", s:"w-run", a:XF, why:"The dark lines on the sweater go with the black T-shirt. Take the sweater off before landing, because the T-shirt is all you need in KL. The coat is long, so wearing it saves the most space in the suitcase."},
   {n:"Check + striped sweater", pl:"plane walk", top:[TW,"w-stripe","w-check"], b:"w-bjean", s:"w-run", a:XF, why:"The dark lines on the sweater go with the black T-shirt. Padded, so it's the warmer one. Take the sweater off before landing, because the T-shirt is all you need in KL."},
   {n:"Coat + grey cardigan", pl:"plane walk", top:[TW,"w-grey","w-coat"], b:"w-bjean", s:"w-run", a:XF, why:"The softest one for the flight. The black T-shirt is all you need in KL."},
   {n:"Coat + blue shirt", y:1, pl:"plane walk", top:[WR,"w-blue","w-coat"], b:"w-indigo", s:"w-run", a:XF, why:"Soft shoes for the flight. Wearing the coat leaves more room for shopping."},
   {n:"Fur + blue shirt", pl:"plane", top:[WR,"w-blue","w-fur"], b:"w-bjean", s:"w-boot", a:XF, why:"The fur and the boots are the two bulkiest things you have, so wear them if the suitcase is full."},
   {n:"Coat over denim jacket", pl:"plane walk", top:["w-white","w-djk","w-coat"], b:"w-black", s:"w-run", a:XF, why:"Three thin layers you can take off one by one. The white shirt is all you need in KL."}]}
];
HER.forEach((h, i) => { LOOKS[i].her = {...h.mix[0], idea: h.idea, trick: h.trick, pair: h.pair, mix: h.mix}; });

// What each person owns. closet: everything that can be swapped in "Mix your own"; add: things that were not in the photos
const OWN = {
  him: {his:"his", n:18, all:21, add:[], have:{"h-thermal":1,"h-vthermal":1,"h-legs":1,"h-tee":2,"h-btee":2,"socks-white":2,"socks-dark":2}, cold:"wear the thin vest and gloves", mild:"no need for the vest",
    closet:{Jacket:["a-coat","a-brown","a-leather"], Top:["a-half","a-hood","a-knit","a-cardi","a-denim","a-polo","a-zip","a-henley"], Bottom:["a-light","a-blue","a-bjean","a-trouser"], Shoes:["a-boot","a-runner"]},
    warm:{"a-coat":4,"a-brown":3,"a-leather":2,"a-half":2.5,"a-hood":2,"a-knit":2,"a-cardi":1.5,"a-zip":1.5,"a-polo":1,"a-denim":1,"a-henley":1},
    short:{"a-coat":"Coat","a-brown":"Brown jacket","a-leather":"Leather jacket","a-half":"half-zip","a-hood":"hoodie","a-knit":"light knit","a-cardi":"cardigan","a-polo":"polo","a-zip":"black zip","a-henley":"henley","a-denim":"denim shirt","a-blue":"Blue jeans","a-light":"Light jeans","a-bjean":"Black jeans","a-trouser":"Brown trousers","a-boot":"boots","a-runner":"white shoes"},
    prep:["Try the lightest jeans with the white shoes and with the boots. The hem should just touch the shoe, because pale hems get dirty fast.","The washed blue jeans are long over the white shoes. If the back touches the floor, shorten them by 2 to 3 cm.","Check the soles of the black boots. If they're smooth, bring slip-on ice grips for Chureito.","The three jackets have no thick winter padding that we can see, so keep the thin down vest in the hand carry. It fits under all of them.","For the henley, the white T-shirt should be only 2 to 3 cm longer. A thin white line looks planned, a wide one looks untucked."]},
  her: {his:"her", n:23, add:[], have:{"r-btee":1}, cold:"wear the fur or the check jacket, and gloves", mild:"one layer less is fine",
    closet:{Jacket:["w-coat","w-check","w-fur","w-belt","w-tweed"], Top:["w-grey","w-stripe","w-red","w-polo","w-brown","w-djk","w-white","w-blue","w-roll","w-broll"], Bottom:["w-bjean","w-indigo","w-black","w-wide","w-cream"], Shoes:["w-run","w-boot","w-cboot"]},
    warm:{"w-coat":2,"w-check":3,"w-fur":3.5,"w-belt":1.5,"w-tweed":1,"w-grey":1.5,"w-stripe":1.5,"w-red":1.5,"w-polo":1.5,"w-brown":1,"w-djk":1,"w-white":.5,"w-blue":.5,"w-roll":1.5,"w-broll":1.5},
    short:{"w-coat":"Long coat","w-check":"Check jacket","w-fur":"Fur jacket","w-belt":"Belted jacket","w-tweed":"Tweed jacket","w-djk":"denim jacket","w-grey":"grey cardigan","w-stripe":"striped sweater","w-red":"red cardigan","w-polo":"brown polo","w-brown":"brown shirt","w-white":"white shirt","w-blue":"blue shirt","w-roll":"white roll-neck","w-broll":"black roll-neck","w-bjean":"Blue jeans","w-indigo":"Dark indigo jeans","w-black":"Black trousers","w-wide":"Wide black trousers","w-cream":"Cream trousers","w-run":"beige running shoes","w-boot":"brown boots","w-cboot":"cream boots"},
    prep:["Take the shop tags off the long coat and the check jacket.","Wash the dark indigo jeans once or twice. New indigo can rub off on the cream jacket, beige shoes and light car seats.","Check the soles of the brown boots. If they're smooth, bring slip-on ice grips for Chureito.","The coat, the belted jacket and the tweed jacket look light, so wear the Heattech under them every day.","The white roll-neck is in almost every outfit. Bring two, or plan to wash it at the hotel."]}
};
// All combinations: [heading, what it's for]. Weather comes from how warm the clothes are, places are chosen by hand (day-mix: places)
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
  walk:["Long walking days","Harajuku, Shibuya and Shinjuku. Soft shoes, and layers that come off fast.","Walking"],
  night:["Night lights","Shibuya and Kabukicho. Black, leather and one strong colour look best under the signs.","Night"],
  plane:["Flights","KL to Narita and back. Something light underneath for KL.","Flights"]};
// The piece people see under the jacket: the outermost top that is not a vest
const mainTop = (o, who) => o.top.slice().reverse().find(id => OWN[who].closet.Top.includes(id));
const warmth = (m, who) => { const W = OWN[who].warm, top = mainTop(m, who); return (m.flat ? 0 : W[m.top[m.top.length - 1]]) + W[top] + (m.top.includes("a-vest") ? 1 : 0) + (top !== "a-denim" && m.top.includes("a-denim") ? 1 : 0) + (top !== "a-henley" && m.top.includes("a-henley") ? .5 : 0) + (top === "a-zip" && m.top.includes("a-knit") ? 1.5 : 0) + (top !== "w-roll" && m.top.includes("w-roll") ? 1 : 0); };
const ALLMIX = {};
for (const who in OWN) ALLMIX[who] = LOOKS.flatMap((L, i) => L[who].mix.map((m, k) => {
  const S = OWN[who].short, top = mainTop(m, who), j = m.flat ? null : m.top[m.top.length - 1], w = warmth(m, who), T = S[top] + (top !== "a-denim" && m.top.includes("a-denim") ? " over denim shirt" : top !== "a-henley" && m.top.includes("a-henley") ? " over henley" : top === "a-zip" && m.top.includes("a-knit") ? " over light knit" : m.top.includes("h-btee") ? " over black T-shirt" : m.top.includes("h-oxford") ? " over white Oxford" : m.top.includes("h-soxford") ? " over striped Oxford" : "");
  return {i, k, m, name: j ? S[j] + " + " + T : T[0].toUpperCase() + T.slice(1) + (m.top.includes("r-btee") ? " + black T-shirt" : " + white T-shirt"), sub: S[m.b] + ", " + S[m.s], we: !j ? "plane" : w >= 5 ? "cold" : w > 3.5 ? "city" : "mild", pl: m.pl.split(" ")};
}));
// ---- Extra Warm Heattech: 0 = skip it, 1 = top, 2 = top and leggings ----
// Uniqlo's range for Extra Warm is -5 to 15 °C, so it fits the whole trip. The outfit decides if it's needed: a warm jacket over a thick
// top (5.5 points or more) can do without it. The live forecast moves the line: 1 = colder than usual, -1 = milder.
function heatShift(i){
  const d = DAYS[i], f = d && forecast[d.Day], t = d && TYPICAL[d["Weather area"]]; if (!f || !t) return 0;
  return f.hi <= t[0] - 3 || f.lo <= t[1] - 4 ? 1 : f.hi >= t[0] + 4 ? -1 : 0;
}
function heat(i, o, who){
  if (!i || i === LOOKS.length - 1 || o.flat) return 0;
  const s = heatShift(i); if (i < 3) return s < 0 ? 1 : 2; // Fuji: snow, 400 steps and the lakes, outside most of the day
  const w = OWN[who] ? warmth(o, who) : 3, need = 5.5 + 1.5 * s; return w >= need ? 0 : w >= need - 3 ? 1 : 2;
}
// The outfit as worn that day: Heattech in or out (a normal underlayer when it's out), and socks to go with the shoes
function dress(i, o, who){
  const h = heat(i, o, who), hers = who === "her" || who === "mum", top = o.top.filter(id => !/thermal/.test(id)), v = o.top.includes("h-vthermal");
  if (i === 1 && who === "him"){ const c = mainTop(o, who); while (top[0] !== c) top.shift(); top.unshift(TE); } // his T-shirt from the flight stays on. She changes
  if (h) top.unshift(hers ? "r-thermal" : v ? "h-vthermal" : "h-thermal"); else if (who === "him" && !/tee|oxford/.test(top[0])) top.unshift("h-tee");
  return {...o, top, a: [...o.a, ...(who === "him" ? ["x-bag", "x-watch", "x-gold", ...(i > 1 && i < LOOKS.length - 1 ? ["x-silver"] : []), // only the gold ring on the flight days
     ...(o.neck || neckShows(top) ? ["x-neck"] : [])] : []), /boots?\b/.test(o.s) && o.s !== "w-cboot" ? "socks-dark" : "socks-white"], legs: h > 1 ? (hers ? "r-legs" : "h-legs") : null, heat: h};
}
const FIRE = ["", "🔥", "🔥🔥"];
function heatSay(i, o, who){
  if (!i) return ["No Heattech yet", "It goes in the hand carry. Put it on at EXPASA on Day 1."];
  if (i === LOOKS.length - 1) return ["No Heattech today", "It's about 30 °C when we land in KL."];
  const s = heatShift(i), f = ofFeels(i), t = s > 0 ? "Colder than usual this week." : s < 0 ? "Milder than usual this week." : "Feels like " + f[0] + " to " + f[1] + " °C" + (i < 3 ? ", and we're outside most of the day." : i === 3 ? ", with sea wind." : ".");
  const n = o.top.includes("h-vthermal") ? "V-neck Heattech top" : "Extra Warm top";
  return o.heat > 1 ? [n + " + leggings", t] : o.heat ? [n, t + " No leggings needed."] : ["You can skip the Heattech", "This outfit is warm enough, and shops and trains are heated."];
}
// A short honest comment on a mix for that day
function mixSay(i, m, who){
  const him = who === "him", j = m.top[m.top.length - 1], c = mainTop(m, who), w = warmth(m, who), cold = i === 1 || i === 2, need = cold ? 5 : 3.5, a = [], neck = /roll/.test(c);
  if (i === 0) return "Fine for the plane. In KL, the T-shirt is enough.";
  if (i === LOOKS.length - 1) return (w >= need ? "Warm enough on the way to the airport." : "A bit light for the morning in Tokyo, but fine on the plane.") + (him ? " Wear a white T-shirt underneath for KL." : neck ? " Keep a T-shirt in the carry-on for KL." : " Take it off before landing, because the T-shirt is all you need in KL.");
  a.push(w >= need ? "Warm enough for this day" + (heat(i, m, who) ? " with the Heattech on." : ", even without Heattech.") : w >= need - 1 ? "A bit light, even with the Heattech. " + (him ? "Add the thin vest underneath." : j === "w-fur" || j === "w-check" ? "Add the white roll-neck or a cardigan underneath." : "The fur or the check jacket is warmer.") : "Too light for this day. Keep it for a mild one.");
  if (him && i < 4 && j === "a-coat") a.push("The long coat is awkward in the car today. The brown jacket is easier.");
  if (him){
    if (i === 2 && m.s === "a-runner") a.push("The pagoda steps can be icy, so change to the boots.");
    else if (i === 1 && m.s === "a-runner") a.push("Walk slowly at Oshino Hakkai if the ground is icy.");
    else if (cold && m.b === "a-light") a.push("Pale denim marks easily in snow. The black jeans are safer.");
    else if (cold && m.b === "a-blue") a.push("These jeans are long, so turn them up if there's snow.");
    else if (c === "a-denim" && m.b === "a-blue") a.push("Two blues that almost match look like a mistake. The black jeans or brown trousers work better.");
    else if (c === "a-denim" && m.b === "a-light") a.push("Two shades of denim: keep the jacket on, so it looks planned.");
    else if (c === "a-zip" && j === "a-leather") a.push("Two collars and two zips look busy. The coat or the brown jacket works better.");
    else if (m.b === "a-trouser" && c === "a-hood") a.push("Smart trousers with a hoodie is a bold mix. White shoes help.");
    else if (i === 5 && m.b === "a-light") a.push("Turn the hems up at Tsukiji, because the market floor is wet.");
    else if (i === 6 && m.b === "a-light") a.push("Pale jeans and sukiyaki: ask for a paper apron at dinner.");
    else if (c === "a-denim") a.push("Leave the top buttons open so the white T-shirt shows.");
    else if (c === "a-henley") a.push("Open the top two buttons so the white T-shirt shows.");
  } else {
    if (cold && m.s !== "w-boot") a.push(m.s === "w-cboot" ? "Snow and salt mark the cream boots, so change to the brown ones." : "The ground can be icy, so change to the brown boots.");
    else if (cold && m.b === "w-cream") a.push("Cream marks easily in snow. The dark jeans or black trousers are safer.");
    else if (cold && /bjean|wide/.test(m.b)) a.push("This pair is long, so turn the hems up if there's snow.");
    else if (i === 8 && c === "w-red") a.push("Red gets lost in front of the red gate. Any other top works better today.");
    else if (c === "w-djk" && (j === "w-belt" || j === "w-tweed")) a.push("Both are short jackets, so together they can feel tight. The long coat, the check jacket or the fur has more room.");
    else if (c === "w-djk" && /bjean|indigo/.test(m.b)) a.push("Two blue denims that almost match look like a mistake. Cream or black trousers work better.");
    else if (i === 5 && /bjean|wide/.test(m.b)) a.push("Turn the hems up at Tsukiji, because the market floor is wet.");
    else if (m.b === "w-indigo" && m.s !== "w-boot") a.push("Wash the dark jeans once first. New indigo can rub off on light shoes.");
  }
  return a.join(" ");
}
// Four chosen pieces become a full outfit, with the right layer underneath
const mixOf = (who, j, c, b, s, a) => a === X0 ? {n:"Your mix", own:1, flat:1, top:[who === "him" ? TE : TW, c], b, s, a} : ({n:"Your mix", own:1, top: who === "him" ? [/cardi|zip|henley|denim/.test(c) || a === XF ? TE : T0, c, j] : [...(a === XF ? [] : [T1]), ...(/roll/.test(c) ? [] : a === XF ? [TW] : /polo/.test(c) ? [] : ["w-roll"]), c, j], b, s, a});

// ---- Flat lay: every piece at its real size (in cm) on a 200 cm wide table ----
const OF_OFF = /glove/;
// The necklace shows when the collar is open and there is no crew neck under it: the henley or an Oxford, with the V-neck Heattech or bare skin. neck:1 on an outfit means it is worn on top of the T-shirt or knit
// Layers under the middle one that you can still see, from the outside in: a collar or roll-neck always shows, a T-shirt only under something that opens at the neck (zip:1 = the half-zip is worn half open). The vest shows when the jacket is open
const peeks = (o, who) => { const T = o.top.filter(x => !/thermal/.test(x)), c = mainTop(o, who), out = T.includes("a-vest") ? ["a-vest"] : [];
  for (let k = T.indexOf(c) - 1; k >= 0; k--){ const shut = !(o.zip && T[k + 1] === "a-half") && /a-(knit|half)|roll/.test(T[k + 1]), tee = /tee/.test(T[k]); if (shut && tee) break; out.push(T[k]); if (shut) break; } return out; };
const neckShows = top => /oxford/.test(top.join()) && !/tee|h-thermal/.test(top.join()) || top.includes("a-henley") && !/tee|h-thermal|a-(half|zip)/.test(top.join());
let ofWho = localStorage.getItem("gjo-who") || "him", ofDay = 0, ofIn = false, ofSel = null, ofOwn = null, ofAll = false, ofBy = "weather", ofAllY = 0;
// The mix chosen for each day is saved on the phone: a number, or the four pieces of an own mix
const wearKey = who => who === "him" ? "gjo-wear" : "gjo-wear-" + who;
const ofSaved = who => { try { return JSON.parse(localStorage.getItem(wearKey(who))) || {}; } catch { return {}; } };
const ownOk = (v, who) => Array.isArray(v) && Object.values(OWN[who].closet).every((l, k) => l.includes(v[k]));
// 26 Dec 2026: the order changed to "photo first". Choices saved before that move to the same outfit
if (!localStorage.getItem("gjo-order")){
  const was = [[1],[1,0,2],[1,2,["a-coat","a-hood","a-bjean","a-boot"]],[1,0,["a-washed","a-knit","a-indigo","a-boot"],2],[0,1,2],[1,0,["a-coat","a-zip","a-trouser","a-boot"]],[1,3,["a-coat","a-knit","a-blue","a-runner"],2],[["a-washed","a-hood","a-blue","a-runner"],0,1],[0,1,2],[1,0]], s = ofSaved("him");
  for (const d in s) if (!Array.isArray(s[d])){ const n = was[d]?.[s[d]]; if (n) s[d] = n; else delete s[d]; }
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "2");
}
if (localStorage.getItem("gjo-order") === "2"){ // his Day 5 and Day 6 changed places to match her colours
  const s = ofSaved("him"), a = s[5], b = s[6], n = x => x != null && !Array.isArray(x); if (n(a) || n(b)){ if (!Array.isArray(a)) delete s[5]; if (!Array.isArray(b)) delete s[6]; if (n(a) && s[6] == null) s[6] = a; if (n(b) && s[5] == null) s[5] = b; }
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "3");
}
if (localStorage.getItem("gjo-order") === "3"){ // Day 0 and Day 1 became one outfit, so old choices for them start again
  for (const w of ["him", "her"]){ const s = ofSaved(w); delete s[0]; delete s[1]; localStorage.setItem(wearKey(w), JSON.stringify(s)); }
  localStorage.setItem("gjo-order", "4");
}
if (localStorage.getItem("gjo-order") === "4"){ // 28 Dec 2026: the washed black jacket and the indigo jeans stay home, so saved mixes move to the closest thing
  const s = ofSaved("him"), to = {3:{1:["a-brown","a-cardi","a-blue","a-runner"]}, 5:{1:3, 3:0}, 7:{2:["a-leather","a-half","a-blue","a-runner"]}, 8:{2:["a-leather","a-polo","a-light","a-boot"]}, 9:{3:["a-leather","a-hood","a-blue","a-runner"]}};
  for (const d in s) s[d] = Array.isArray(s[d]) ? s[d].map(x => x === "a-washed" ? "a-leather" : x === "a-indigo" ? (d < 3 ? "a-bjean" : "a-light") : x) : to[d]?.[s[d]] ?? s[d];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "5");
}
if (localStorage.getItem("gjo-order") === "5"){ // 28 Dec 2026: her denim shirt became a denim jacket. Own mixes with the shirt get the light blue one
  const s = ofSaved("her"); for (const d in s) if (Array.isArray(s[d])) s[d] = s[d].map(x => x === "w-denim" ? "w-blue" : x);
  localStorage.setItem("gjo-wear-her", JSON.stringify(s)); localStorage.setItem("gjo-order", "6");
}
if (localStorage.getItem("gjo-order") === "6"){ // 28 Dec 2026: her denim jacket is a middle layer, so own mixes that had it on the outside get the long coat over it
  const s = ofSaved("her"); for (const d in s) if (Array.isArray(s[d]) && s[d][0] === "w-djk") s[d] = ["w-coat", "w-djk", ...s[d].slice(2)];
  localStorage.setItem("gjo-wear-her", JSON.stringify(s)); localStorage.setItem("gjo-order", "7");
}
if (localStorage.getItem("gjo-order") === "7"){ // 28 Dec 2026: the heavy leather jacket is his jacket for both flights (Days 1 and 9)
  const s = ofSaved("him"), to = [0, 0, 1, 2], own = (d, from) => { if (Array.isArray(s[d]) && s[d][0] === from) s[d] = ["a-leather", ...s[d].slice(1)]; };
  own(1, "a-brown"); own(9, "a-coat"); if (s[9] != null && !Array.isArray(s[9])) s[9] = to[s[9]] ?? 0;
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "8");
}
if (localStorage.getItem("gjo-order") === "8"){ // 28 Dec 2026: no long coat for him on the driving days, so own mixes for Days 2 and 3 get the brown jacket
  const s = ofSaved("him"); for (const d of [2, 3]) if (Array.isArray(s[d]) && s[d][0] === "a-coat") s[d] = ["a-brown", ...s[d].slice(1)];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "9");
}
if (localStorage.getItem("gjo-order") === "9"){ // 28 Dec 2026: the long coat leads Days 6 and 7, so the numbers of the other mixes moved
  const s = ofSaved("him"), to = {6:[1, 2, 3, 4, 0], 7:[1, 2, 3, 4], 9:[0, 1, 2, ["a-coat","a-half","a-blue","a-runner"]]};
  for (const d in to) if (s[d] != null && !Array.isArray(s[d])) s[d] = to[d][s[d]] ?? 0;
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "10");
}
if (localStorage.getItem("gjo-order") === "10"){ // 28 Dec 2026: he picked his outfits for Days 1, 2 and 5
  const s = ofSaved("him"); delete s[2]; delete s[5]; if (Array.isArray(s[1])) s[1][3] = "a-runner";
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "11");
}
if (localStorage.getItem("gjo-order") === "11"){ // 28 Dec 2026: he swapped Days 6 and 7, and hers moved along so they still match
  const s = ofSaved("him"); delete s[6]; delete s[7];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "12");
}
if (localStorage.getItem("gjo-order") === "12"){ // 28 Dec 2026: he swapped Days 6 and 8, and hers moved along so they still match
  const s = ofSaved("him"); delete s[6]; delete s[8];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "13");
}
if (localStorage.getItem("gjo-order") === "13"){ // 28 Dec 2026: his new picks for Days 2, 3, 4, 6 and 8
  const s = ofSaved("him"); for (const d of [2, 3, 4, 6, 8]) delete s[d];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "14");
}
if (localStorage.getItem("gjo-order") === "14"){ // 28 Dec 2026: the light knit goes on Days 2 and 9
  const s = ofSaved("him"); delete s[2]; delete s[9];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "15");
}
if (localStorage.getItem("gjo-order") === "15"){ // 28 Dec 2026: the henley moves to Day 4 and the half-zip to Day 8
  const s = ofSaved("him"); delete s[4]; delete s[8];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "16");
}
if (localStorage.getItem("gjo-order") === "16"){ // 28 Dec 2026: the black T-shirt replaces the henley on Day 3
  const s = ofSaved("him"); delete s[3];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "17");
}
if (localStorage.getItem("gjo-order") === "17"){ // 28 Dec 2026: her outfits were matched again to his final ones, so the numbers moved. Her own mixes stay
  const s = ofSaved("her"); for (const d in s) if (!Array.isArray(s[d])) delete s[d];
  localStorage.setItem("gjo-wear-her", JSON.stringify(s)); localStorage.setItem("gjo-order", "18");
}
if (localStorage.getItem("gjo-order") === "18"){ // 28 Dec 2026: the light knit goes under the black zip on Day 7
  const s = ofSaved("him"); delete s[7];
  localStorage.setItem("gjo-wear", JSON.stringify(s)); localStorage.setItem("gjo-order", "19");
}
if (localStorage.getItem("gjo-order") === "19"){ // 29 Dec 2026: new number ones for her on Days 0, 1, 3, 7 and 9. Her own mixes stay
  const s = ofSaved("her"); for (const d of [0, 1, 3, 7, 9]) if (!Array.isArray(s[d])) delete s[d];
  localStorage.setItem("gjo-wear-her", JSON.stringify(s)); localStorage.setItem("gjo-order", "20");
}
if (localStorage.getItem("gjo-order") === "20"){ // 30 Dec 2026: the long coat replaces the check jacket on her Day 9. Her own mix stays
  const s = ofSaved("her"); if (!Array.isArray(s[9])) delete s[9];
  localStorage.setItem("gjo-wear-her", JSON.stringify(s)); localStorage.setItem("gjo-order", "21");
}
if (localStorage.getItem("gjo-order") === "21"){ // 30 Dec 2026: the white shirt replaces the black roll-neck on her Day 4. Her own mix stays
  const s = ofSaved("her"); if (!Array.isArray(s[4])) delete s[4];
  localStorage.setItem("gjo-wear-her", JSON.stringify(s)); localStorage.setItem("gjo-order", "22");
}
function ofO(i, who){
  const L = LOOKS[i][who]; if (!L.mix) return L;
  const s = ofSaved(who)[i]; return ownOk(s, who) ? mixOf(who, ...s, L.a) : L.mix[s] || L.mix[0];
}
function ofCur(){
  const L = LOOKS[ofDay][ofWho]; if (!L.mix || ofSel == null) return ofO(ofDay, ofWho);
  return ofSel === "own" ? mixOf(ofWho, ...ofOwn, L.a) : L.mix[ofSel];
}
if (!WHO[ofWho]) ofWho = "him";
function flatLay(o){
  const h = id => WSIZE[id][1] / WSIZE[id][0] * WSIZE[id][2], out = [];
  const put = (id, x, y, k = 1, r = 0, z = 1, role = "") => out.push({id, x, y, w: WSIZE[id][2] * k, h: h(id) * k, r, z, role});
  // The Heattech always lies on the right, so the fire mark is in the same place every day
  const hot = o.top.find(id => /thermal/.test(id)), tops = o.top.filter(id => id !== hot), jacket = o.flat ? null : tops.pop(); const under = tops.length > 1 && /tee|oxford|w-roll/.test(tops[0]), base = under ? tops[0] : null, mids = under ? tops.slice(1) : tops;
  const long = jacket && h(jacket) > 90;
  let H = 200, right = 130;
  if (jacket){
    put(jacket, 2, 3, 1, -1.5, 3, "jacket");
    if (mids[1] === "a-vest"){ put(mids[0], 112, 1, .9, 2, 1, "mid"); put(mids[1], 95, 15, .9, -3, 2, "mid"); }
    else if (mids.length === 2){ put(mids[0], 99, 0, .96, -1, 1, "under"); put(mids[1], 106, 15, .96, 2, 2, "mid"); }
    else put(mids[0], Math.min(102, 200 - WSIZE[mids[0]][2]), 6, 1, 2, 2, "mid");
    const showBase = !!base, px = long ? 75 : 66;
    const big = long && /w-roll|oxford/.test(base); // next to the long coat, with the shoes below it
    if (big) put(base, 1, 123, .64, -2, 1, "base");
    else if (showBase) put(base, long ? 2 : 3, long ? 124 : 88, long ? .5 : /oxford/.test(base) ? .64 : .74, -2, 1, "base");
    put(o.b, px, long ? Math.max(90, h(jacket) - 20) : 84, 1, 1, 2, "bottom");
    const boot = /boot/.test(o.s) && long && showBase;
    if (big) put(o.s, /boot/.test(o.s) ? 37 : 17, /boot/.test(o.s) ? 163 : 177, /boot/.test(o.s) ? 1.25 : 1.42, -4, 2, "shoes");
    else put(o.s, boot ? 36 : showBase && long ? 40 : 20, showBase ? (long ? 142 : 146) : (long ? 128 : 104), boot ? 1.25 : long && showBase ? 1.36 : 1.45, -4, 2, "shoes");
    right = px + WSIZE[o.b][2] + 3;
  } else {
    put(tops[1], 2, 6, 1, -2, 2, "mid"); put(tops[0], /tee/.test(tops[0]) ? 110 : 102, 4, 1, 2, 1, "base");
    put(o.b, 74, 84, 1, 0, 2, "bottom"); put(o.s, 20, 104, 1.5, -5, 2, "shoes"); right = 77 + WSIZE[o.b][2];
  }
  // The right side: leggings first (tall), then the Heattech top and the small things under each other
  let x = right, y = Math.max(jacket ? (long ? 94 : 91) : 88, jacket && mids.length === 1 ? h(mids[0]) : 0);
  if (o.legs){ put(o.legs, x, y, .86, 2, 2, "legs"); x += WSIZE[o.legs][2] * .86 + 1; }
  if (o.a.includes("x-bag")){ // his bag, rings and necklace: rows on the right, with the bag in the middle
    const has = q => o.a.find(id => q.test(id)), gl = has(/glove/), so = has(/socks/), ne = has(/neck/), R = 199, two = o.a.includes("x-silver");
    const rings = (X, Y, w) => { put("x-gold", X, Y + (two ? w * .1 : 0), w * (two ? .42 : 1) / WSIZE["x-gold"][2], 0, 3, "extra"); if (two) put("x-silver", X + w * .42, Y, w * .58 / WSIZE["x-silver"][2], 0, 3, "extra"); };
    const row = (ids, y0, L = x, R2 = R) => { const sum = ids.reduce((a, b) => a + b[1], 0), k = Math.min(1, (R2 - L) / sum), gap = (R2 - L - sum * k) / (ids.length + 1); let X = L + gap, m = 0;
      ids.forEach(([id, w], i) => { if (id === "rings"){ rings(X, y0 + 2, w * k); X += w * k + gap; return; } const q = w * k / WSIZE[id][2]; put(id, X, y0, q, id === "x-bag" ? -2 : [3, -4, 4, 3][i], 3, id === hot ? "hot" : "extra"); X += w * k + gap; m = Math.max(m, h(id) * q); }); return y0 + m; };
    if (o.legs){
      put(hot, Math.min(x - 1, 164), y, 1.12, 3, 3, "hot"); if (gl) put(gl, Math.min(x + 3, 171), y + 41, 1.15, -4, 3, "extra");
      put("x-bag", right - 3, y + 84, 46 / WSIZE["x-bag"][2], -2, 3, "extra"); put(so, 173, y + 77, .95, 4, 3, "extra"); // the jewellery goes under the shoes, because the right side is full
      const sh = out.find(p => p.role === "shoes"); row([["x-watch", 13], ["rings", two ? 25 : 12], ne && [ne, 15]].filter(Boolean), sh.y + sh.h + 3, 4, 64);
    } else {
      const A = [hot && [hot, 34.4], gl && [gl, hot ? 27 : 29], !hot && [so, 28], !hot && !gl && ["rings", two ? 25 : 11], !hot && !gl && ["x-watch", 13]].filter(Boolean), C = [hot && [so, 21], (hot || gl) && ["x-watch", 12], (hot || gl) && ["rings", two ? 23 : 11], ne && [ne, 15]].filter(Boolean);
      y = row(A, y + (hot || gl ? 0 : 7)); y = row([["x-bag", C.length ? 53 : 60]], y + (C.length ? 0 : 3)); if (C.length) row(C, y - 1);
    }
    H = Math.max(...out.map(p => p.y + p.h)) + 3; return {H, list: out};
  }
  const list = [hot, ...o.a.slice().sort((a, b) => h(b) - h(a))].filter(Boolean); if (list.length === 1) y += 14;
  list.forEach((id, i) => {
    const k = /socks/.test(id) ? (hot ? 1.08 : 1.25) : id === hot ? 1.12 : hot ? 1.22 : 1.5, w = WSIZE[id][2] * k;
    put(id, Math.min(x + (198 - x - w) / 2, 199 - w), y, k, [3, -4, 5, -3][i], 3, id === hot ? "hot" : "extra"); y += h(id) * k - 1;
  });
  H = Math.max(...out.map(p => p.y + p.h)) + 3;
  return {H, list: out};
}
const isHot = id => /thermal|legs/.test(id);
const ofNum = (o, id) => { const k = o.top.indexOf(id); return k < 0 ? 0 : k + (o.heat ? 0 : 1); }; // the Heattech has the fire, so 1 is the layer after it
function flatHtml(o, small){
  const f = flatLay(o);
  return '<div class="of-board' + (small ? " sm" : "") + '" style="aspect-ratio:200/' + f.H.toFixed(1) + '">' + f.list.map(p =>
    '<div class="of-p' + (isHot(p.id) ? " hot" : "") + '" data-id="' + p.id + '" data-role="' + p.role + '" style="left:' + (p.x / 2).toFixed(2) + "%;top:" + (p.y / f.H * 100).toFixed(2) + "%;width:" + (p.w / 2).toFixed(2) + "%;z-index:" + p.z + ";--r:" + p.r + 'deg"><img src="' + pic(p.id) + '" width="' + WSIZE[p.id][0] + '" height="' + WSIZE[p.id][1] + '" alt="' + (small ? "" : esc(WEAR[p.id][0])) + '" decoding="' + (small ? "async" : "sync") + '">' +
    (isHot(p.id) ? '<i class="fi">🔥</i>' : ofNum(o, p.id) && !small ? "<i>" + ofNum(o, p.id) + "</i>" : "") + "</div>").join("") + "</div>";
}
// ---- Weather: the plan is for a normal early February. The live forecast adjusts it about 2 weeks before.
function ofAdvice(i){
  const d = DAYS[i], f = d && forecast[d.Day]; if (!f || i === 0) return null;
  const a = [], own = OWN[ofWho], s = heatShift(i);
  if (s > 0) a.push("Colder than usual: " + (own ? own.cold : "take gloves")); else if (s < 0) a.push("Milder than usual: " + (own ? own.mild : "one layer less is fine"));
  if (f.snow >= 1) a.push("Snow: wear the boots"); else if (f.rain >= 50) a.push("Rain likely: take an umbrella and leave the light shoes");
  if (f.wind >= 30) a.push("Windy: close the collar");
  return {hi: Math.round(f.hi), lo: Math.round(f.lo), a};
}
function ofFeels(i){ const v = LOOKS[i].feel.map(x => x[2]).filter(x => x != null); return [Math.min(...v), Math.max(...v)]; }

// Small card on each day, right under the weather
function drawOutfitCard(d){
  const box = document.getElementById("ofcard"), i = +d.Day, L = LOOKS[i]; if (!box) return; if (!L){ box.innerHTML = ""; return; }
  const o = dress(i, ofO(i, ofWho), ofWho), f = ofFeels(i), adv = ofAdvice(i), col = L[ofWho].mix ? ofOwnCol(o, ofWho) : L.col;
  const pk = peeks(o, ofWho).reverse(), th = [[o.flat ? null : o.top[o.top.length - 1], "j", .56], [mainTop(o, ofWho), "t", .52], [pk[0], "u", .42], [pk[1], "v", .42], [o.b, "b", .56]].filter(x => x[0]); // jacket, middle layer, what peeks out under it, trousers
  box.innerHTML = '<a class="ofc" href="#outfits-' + i + '"><span class="ofc-p' + (o.flat ? " flat" : "") + '">' + th.map(([id, c, w]) => '<img class="' + c + '" src="' + pic(id) + '" alt="' + esc(WEAR[id][0]) + '" style="width:' + (WSIZE[id][2] * w).toFixed(0) + 'px">').join("") + "</span>" +
    '<span class="ofc-t"><small>What to wear</small><b>' + esc(L.t) + "</b><span>" + (o.heat ? "<strong>" + FIRE[o.heat] + " Heattech top" + (o.heat > 1 ? " + leggings" : "") + "</strong>" : "No Heattech") + "<br>Feels like " + f[0] + " to " + f[1] + " °C</span>" + '<em>' + col.map(c => '<i style="background:' + c[0] + '"></i>').join("") + "</em></span><u>›</u></a>" +
    (adv && adv.a.length ? '<div class="ofc-a">' + esc(adv.a[0]) + "</div>" : "");
}
const ofFrom = (m, who) => m.pick ? "Adrian's pick" : m.fit ? "Best match" : m.y > 1 ? (m.y > 2 ? "His photo, new jacket" : who === "him" ? "His photo, new jeans" : "Her photo, new jacket") : m.y ? "From " + OWN[who].his + " photos" : "New mix";
// ---- All combinations: every mix on one page, by weather or by place ----
const ofTabs = () => '<nav class="of-tabs" aria-label="Outfits"><a href="#outfits-' + ofDay + '"' + (ofAll ? "" : ' aria-current="page"') + '>Day by day</a><a href="#outfits-all"' + (ofAll ? ' aria-current="page"' : "") + ">All combinations</a></nav>";
function drawAll(v){
  const who = OWN[ofWho] ? ofWho : "him", O = OWN[who], M = ALLMIX[who], G = ofBy === "place" ? PLACES : WEATHER, saved = ofSaved(who), end = who === "him" ? "" : "-" + who;
  const sets = Object.entries(G).map(([g, x]) => [g, x, M.filter(a => ofBy === "place" ? a.pl.includes(g) : a.we === g).sort((a, b) => !!b.m.y - !!a.m.y)]).filter(s => s[2].length);
  const card = a => { const on = ownOk(saved[a.i], who) ? false : (LOOKS[a.i][who].mix[saved[a.i]] ? +saved[a.i] : 0) === a.k;
    return '<a class="of-card" href="#outfits-' + a.i + "-" + a.k + end + '"><div>' + flatHtml(dress(a.i, a.m, who), true) + (on ? "<em>Day " + a.i + "</em>" : "") + "</div><small>" + ofFrom(a.m, who) + "</small><b>" + esc(a.name) + "</b><span>" + esc(a.sub) + "</span><small>" + (ofBy === "place" ? esc(WEATHER[a.we][0]) : a.pl.map(p => PLACES[p][2]).join(" · ")) + "</small></a>"; };
  v.innerHTML = '<div class="ck-top"><a class="ck-back" href="#">‹ Back to the plan</a></div><h1>Outfits</h1>' + ofTabs() +
    '<div class="of-who" role="group" aria-label="Whose outfits">' + Object.keys(OWN).map(k => '<button type="button" data-w="' + k + '" aria-pressed="' + (k === who) + '">' + WHO[k] + "</button>").join("") + "</div>" +
    '<p class="ck-sub">All ' + M.length + " outfits from " + O.his + " clothes. The photo outfits come first, then the new mixes. A day label marks the one planned for that day. 🔥 is the Extra Warm Heattech.</p>" +
    '<div class="of-who" role="group" aria-label="Sort by"><button type="button" data-by="weather" aria-pressed="' + (ofBy === "weather") + '">By weather</button><button type="button" data-by="place" aria-pressed="' + (ofBy === "place") + '">By place</button></div>' +
    '<div class="of-jump">' + sets.map(([g, x, l]) => '<button type="button" data-jump="' + g + '">' + esc(ofBy === "place" ? x[2] : x[0]) + " <i>" + l.length + "</i></button>").join("") + "</div>" +
    sets.map(([g, x, l]) => '<section id="ofg-' + g + '"><h2 class="of-gh">' + esc(x[0]) + '</h2><p class="of-gp">' + esc(x[1]) + '</p><div class="of-grid">' + l.map(card).join("") + "</div></section>").join("");
}
// ---- The page ----
function ofPieces(o){ return [...o.top, ...(o.legs ? [o.legs] : []), o.b, o.s, ...o.a]; }
function drawOutfits(){
  const v = document.getElementById("ofview"), i = ofDay, L = LOOKS[i], d = DAYS[i]; if (v && ofAll) return drawAll(v); if (!v || !d || !L) return;
  const P = L[ofWho], r = ofCur(), o = dress(i, r, ofWho), say = heatSay(i, o, ofWho), adv = ofAdvice(i), nTop = o.top.length, chipsX = v.querySelector(".of-days")?.scrollLeft;
  const inside = id => (!o.flat && id === o.top[nTop - 1]) || OF_OFF.test(id);
  const lay = [...o.top.filter(isHot), ...(o.legs ? [o.legs] : []), ...o.top.filter(id => !isHot(id))].map(id => [id, isHot(id) ? "🔥" : ofNum(o, id)]), rest = [o.b, o.s, ...o.a].map(id => [id, 0]);
  const li = ([id, n]) => '<button type="button" class="of-li" data-id="' + id + '">' + (n ? (n === "🔥" ? '<i class="fi">' : "<i>") + n + "</i>" : '<i class="no"></i>') + "<span><b>" + esc(WEAR[id][0]) + "</b>" + (WEAR[id][1] ? "<small>" + esc(WEAR[id][1]) + "</small>" : "") + "</span>" + ofAdd(id) + "</button>";
  const col = P.mix ? ofOwnCol(o, ofWho) : L.col, trick = !P.mix || r === P.mix[0] ? P.trick || L.trick : "";
  v.innerHTML = '<div class="ck-top"><a class="ck-back" href="#">‹ Back to the plan</a></div><h1>Outfits</h1>' + ofTabs() + '<p class="ck-sub">' + (P.mix ? WHO[ofWho] + "'s looks use " + OWN[ofWho].his + " own clothes: " + (OWN[ofWho].all || OWN[ofWho].n) + " pieces, mixed a different way each day." : "One look a day, all from one small suitcase.") + " 🔥 is the Extra Warm Heattech." + "</p>" +
    '<div class="of-days">' + DAYS.slice(0, LOOKS.length).map((x, k) => '<button type="button" data-d="' + k + '" class="' + (k === i ? "on" : "") + '" style="--dc:' + dcol(x) + '"><b>Day ' + x.Day + "</b>" + esc(fmtDate(x.Date).replace(/,? .*$/, "")) + (h => h ? " " + FIRE[h] : "")(heat(k, ofO(k, ofWho), ofWho)) + "</button>").join("") + "</div>" +
    '<div class="of-who" role="group" aria-label="Whose outfit">' + Object.entries(WHO).map(([k, n]) => '<button type="button" data-w="' + k + '" aria-pressed="' + (k === ofWho) + '">' + n + "</button>").join("") + "</div>" +
    '<div class="of-head"><small>Day ' + d.Day + " · " + esc(d.Title) + "</small><h2>" + esc(L.t) + "</h2><p>" + esc(P.idea || L.idea) + "</p></div>" + ofMixes(i, P, r) +
    '<div class="of-sheet' + (o.own ? " of-mixer" : ofIn ? " in" : "") + '" style="--dc:' + dcol(d) + '">' + (o.own ? ofMixer(i, r, o, say) : '<div class="of-heat' + (o.heat ? "" : " off") + '">' + (o.heat ? "<i>" + FIRE[o.heat] + "</i>" : "") + "<span><b>" + say[0] + "</b><small>" + esc(say[1]) + "</small></span></div>" + flatHtml(o) +
      '<div class="of-tog" role="group" aria-label="Outside or inside"><button type="button" data-in="0" aria-pressed="' + !ofIn + '">Outside</button><button type="button" data-in="1" aria-pressed="' + ofIn + '">Inside</button></div>') + "</div>" +
    (o.own ? ofMixSay(i, P, r) : "") + '<p class="of-cap" id="ofcap">' + ofCap(o) + "</p>" + (o.own ? "" : ofMixSay(i, P, r)) + ofFlight(i) + ofPair(i, o) +
    (adv ? '<div class="of-adv"><b>Forecast ' + adv.lo + " to " + adv.hi + " °C.</b> " + (adv.a.length ? esc(adv.a.join(". ")) + "." : "Close to normal, so wear it as shown.") + "</div>" : "") +
    '<h3>Weather</h3><div class="of-feel">' + L.feel.map(([t, p, c]) => "<div><small>" + esc(/^\d/.test(t) ? t12(t) : t) + "</small><b>" + (c == null ? "~20°" : c + "°") + "</b><span>" + esc(p) + "</span></div>").join("") + '</div><p class="of-note">What it feels like with the wind, in a normal early February.</p>' +
    '<h3>Layers, from the skin out</h3><div class="of-list">' + lay.map(li).join("") + "</div><h3>The rest</h3>" + '<div class="of-list">' + rest.map(li).join("") + "</div>" +
    '<h3>Colours</h3><div class="of-pal">' + col.map(c => '<div style="flex:' + Math.max(c[2], 13) + '"><i style="background:' + c[0] + '"></i><b>' + esc(c[1]) + "</b>" + (o.own ? "" : "<small>" + c[2] + "%</small>") + "</div>").join("") + "</div>" +
    (trick ? '<div class="of-trick"><b>The trick</b>' + esc(trick) + "</div>" : "") +
    '<h3>Good to know</h3><ul class="of-tips">' + L.tips.map(t => "<li>" + esc(ampm(t)) + "</li>").join("") + "</ul>" +
    '<div class="of-nav">' + (i ? '<button type="button" data-d="' + (i - 1) + '">‹ ' + esc(LOOKS[i - 1].t) + "</button>" : "<span></span>") + (i < LOOKS.length - 1 ? '<button type="button" data-d="' + (i + 1) + '">' + esc(LOOKS[i + 1].t) + " ›</button>" : "") + "</div>" + packHtml();
  const strip = v.querySelector(".of-days"), on = strip.querySelector(".on"); strip.scrollLeft = chipsX ?? 0;
  const l = on.offsetLeft - strip.clientWidth / 2 + on.offsetWidth / 2; strip.scrollTo({left: l, behavior: chipsX == null ? "auto" : "smooth"});
  const mx = v.querySelector(".of-mix"), mo = mx && mx.querySelector('[aria-pressed="true"]'); // keep the chosen mix in view
  if (mo) mx.scrollLeft += mo.getBoundingClientRect().left - mx.getBoundingClientRect().left - (mx.clientWidth - mo.offsetWidth) / 2;
  v.querySelectorAll(".of-board .of-p").forEach(p => { if (inside(p.dataset.id)) p.classList.add("offin"); });
}
const ofCap = o => o.own ? "You can also tap a piece in the picture to change it." : ofIn ? (o.flat ? "On the plane: both layers on." : "In the car, on trains and in shops: take off the faded pieces." + (o.heat ? " The Heattech stays on." : "")) : o.flat ? "In KL: just number 1. Number 2 goes on when the plane gets cold." : o.heat ? "🔥 goes on first, against the skin. Then follow the numbers." : "Numbers show the order, starting from the skin.";

// ---- Mixes: other ways to wear the same clothes on that day ----
const ofAdd = id => OWN[ofWho]?.add.includes(id) ? '<em class="of-add">To add</em>' : "";
const OWNCOL = {"a-coat":["#262629","Black"],"a-brown":["#40312b","Dark brown"],"a-leather":["#28282b","Black"],"a-half":["#23252f","Ink"],"a-hood":["#c3c5c7","Light grey"],"a-knit":["#c9c9c8","Light grey"],"a-cardi":["#5c5e63","Dark grey"],"a-polo":["#a78d74","Taupe"],"a-zip":["#29292c","Black"],"a-henley":["#262628","Black"],"a-denim":["#608ab5","Denim blue"],"a-light":["#a9c2d4","Icy blue"],"a-blue":["#4f7394","Washed blue"],"a-bjean":["#2b2b2e","Black"],"a-trouser":["#352c29","Dark brown"],
  "w-coat":["#857a6b","Taupe"],"w-check":["#8d7f68","Brown check"],"w-fur":["#33241f","Dark brown"],"w-belt":["#dccdb3","Cream"],"w-tweed":["#232325","Black"],"w-roll":["#eee9e0","White"],"w-broll":["#262628","Black"],"w-grey":["#505255","Dark grey"],"w-stripe":["#b9c7e6","Light blue"],"w-red":["#a4141f","Red"],"w-polo":["#3a2a24","Dark brown"],"w-brown":["#3d2a23","Dark brown"],"w-djk":["#303a62","Dark denim"],"w-white":["#f4f3f0","White"],"w-blue":["#8fb3dd","Light blue"],"w-bjean":["#33577d","Blue"],"w-indigo":["#1f293b","Dark indigo"],"w-black":["#232325","Black"],"w-wide":["#2b2a2c","Black"],"w-cream":["#dccfb4","Cream"]};
const ofOwnCol = (o, who) => { const m = new Map(); // same colour twice becomes one bar
  [[o.flat ? null : o.top[o.top.length - 1], 45], [o.b, 35], [mainTop(o, who), o.flat ? 65 : 20]].forEach(([id, n]) => { if (!id) return; const [c, name] = OWNCOL[id], x = m.get(name); x ? x[2] += n : m.set(name, [c, name, n]); }); return [...m.values()]; };
// ---- Do the two outfits go together? They match when a jacket, top or bottom of one shares a colour with the other's.
const FAM = {Black:["#28282a",/[hr]-btee|a-(coat|leather|half|zip|henley|bjean|boot)|w-(tweed|broll|black|wide)/], Grey:["#85878b",/a-(hood|knit|cardi)|w-grey/], Brown:["#4a342b",/a-(brown|trouser)|w-(check|fur|polo|brown|boot)/], "Taupe and cream":["#cbb99b",/a-polo|w-(coat|belt|cream|run|cboot)/], "Denim blue":["#3f5f82",/h-soxford|a-(denim|light|blue)|w-(djk|blue|stripe|bjean|indigo)/], White:["#f4f2ed",/h-(tee|oxford|soxford)|a-(runner|knit)|w-(roll|white)/]};
const famOf = id => Object.keys(FAM).filter(k => FAM[k][1].test(id));
function ofMatch(a, wa, b, wb){
  const main = (o, w) => new Set([o.flat ? null : o.top[o.top.length - 1], mainTop(o, w), o.b].filter(Boolean).flatMap(famOf)), all = o => new Set([...o.top, o.s, o.b].flatMap(famOf));
  const A = main(a, wa), B = main(b, wb), AA = all(a), BB = all(b), big = [...A].filter(x => B.has(x)), rest = Object.keys(FAM).filter(x => !big.includes(x) && AA.has(x) && BB.has(x));
  return {ok: big.length > 0, n: big.length * 3 + rest.length, c: [...big, ...rest]};
}
// Days 0 and 1: what you fly in, and the few things that go on top of it
function ofFlight(i){
  if (i > 1 || !OWN[ofWho]) return "";
  const r = LOOKS[i][ofWho].mix.indexOf(ofCur()), pick = d => dress(d, d === i ? ofCur() : ofWho === "her" ? ofO(d, "her") : r >= 0 ? LOOKS[d][ofWho].mix[r] : mixOf(ofWho, d ? "a-leather" : ofFour(ofCur())[0], ofFour(ofCur())[1], ofCur().b, "a-runner", LOOKS[d][ofWho].a), ofWho), fly = pick(0), cold = pick(1);
  const row = (t, sub, ids) => '<div><p><b>' + t + "</b><small>" + sub + '</small></p><div class="of-fl">' + ids.map(id => '<span><i><img src="' + pic(id) + '" alt="">' + (isHot(id) ? "<em>🔥</em>" : "") + "</i>" + esc(FLNAME(id)) + "</span>").join("") + "</div></div>";
  const wear = [...fly.top, fly.b, fly.s, ...fly.a.filter(id => /^x-/.test(id))], has = new Set([...fly.top, fly.b, fly.s, ...fly.a]), stays = [...cold.top, cold.b, cold.s].filter(id => has.has(id)).length === fly.top.length + 2;
  const tops = cold.top.filter(id => !isHot(id)).reverse(), add = [...tops, ...(cold.b !== fly.b ? [cold.b] : []), ...cold.top.filter(isHot), ...(cold.legs ? [cold.legs] : []), ...(cold.s !== fly.s ? [cold.s] : []), ...cold.a.filter(id => /glove|socks-dark/.test(id))].filter(id => !has.has(id));
  return '<h3>From the flight to Day 1</h3><div class="of-hand">' + row("Wear on the flight", stays ? "It all stays on for Day 1" : "Change out of this at EXPASA on Day 1", wear) + row(stays ? "+ Hand carry, only this" : "+ Hand carry, all of this", stays ? "Goes on top on Day 1" : "The whole Day 1 outfit", add) + "</div>";
}
const FLNAME = id => /thermal/.test(id) ? "Heattech top" : /legs/.test(id) ? "Leggings" : /glove/.test(id) ? "Gloves" : id === "x-bag" ? "Bag" : id === "x-watch" ? "Watch" : id === "x-gold" ? "Gold ring" : id === "x-silver" ? "Silver rings" : id === "x-neck" ? "Necklace" : /tee/.test(id) ? "T-shirt" : /oxford/.test(id) ? "Oxford shirt" : /socks/.test(id) ? "Socks" : (x => x[0].toUpperCase() + x.slice(1))(OWN[ofWho].short[id] || WEAR[id][0]);
function ofPair(i, o){
  const ids = Object.keys(WHO).filter(k => OWN[k]), other = ids.find(k => k !== ofWho); if (!OWN[ofWho] || !other) return "";
  const p = dress(i, ofO(i, other), other), m = ofMatch(o, ofWho, p, other), L = LOOKS[i][other].mix, firsts = ofCur() === LOOKS[i][ofWho].mix[0] && ofO(i, other) === L[0]; // the reason is about the two number ones
  const best = L.map((x, k) => [ofMatch(o, ofWho, dress(i, x, other), other), k]).sort((a, b) => b[0].n - a[0].n || a[1] - b[1])[0];
  const col = (k, x) => { const pk = peeks(x, k), t = mainTop(x, k), j = x.flat ? null : x.top[x.top.length - 1], im = (id, w, c, cq) => '<img class="' + c + '" src="' + pic(id) + '" alt="' + esc(WEAR[id][0]) + '" style="width:' + (WSIZE[id][2] * w).toFixed(0) + (cq ? "cqw" : "%") + '">';
    return '<button type="button" data-w="' + k + '"><span>' + (j ? im(j, .62, "j") : "") + im(t, .55, "t") + "</span>" + '<span class="low"><i>' + im(x.b, .66, "b", 1) + im(x.s, .95, "s", 1) + "</i>" + (pk.length ? "<i>" + pk.map(id => im(id, .46, "u", 1)).join("") + "</i>" : "") + "</span><b>" + WHO[k] + "</b></button>"; };
  return '<h3>Together in photos</h3><div class="of-fam">' + ids.map(k => col(k, k === ofWho ? o : p)).join("") + "</div>" + (peeks(o, ofWho).length || peeks(p, other).length ? '<p class="of-note">Next to the trousers: the layers that still show underneath.</p>' : "") + '<div class="of-match' + (m.ok ? "" : " no") + '"><b>' + (m.ok ? "✓ Matched" : "Not matched yet") + "</b>" + (m.ok ? m.c.map(c => '<span><i style="background:' + FAM[c][0] + '"></i>' + c + "</span>").join("") : best[0].ok ? "" : "<span>No shared colour, so this one stands out. Pick number 1 to match.</span>") + "</div>" +
    (firsts && LOOKS[i].her.pair ? '<p class="of-note">' + esc(LOOKS[i].her.pair) + "</p>" : "") +
    (!m.ok && best[0].ok ? '<button type="button" class="of-wear" data-pair="' + best[1] + '">Match it with ' + WHO[other] + "'s " + esc(L[best[1]].n) + "</button>" : "");
}
const ofIsOn = (i, P) => { const s = ofSaved(ofWho)[i]; return ofSel === "own" ? ownOk(s, ofWho) && s.slice(+!i).join() === ofOwn.slice(+!i).join() : ofSel == null || (ownOk(s, ofWho) ? false : (P.mix[s] ? +s : 0) === ofSel); };
function ofMixes(i, P, o){
  if (!P.mix || P.mix.length < 2) return "";
  const on = o.own ? "own" : P.mix.indexOf(o);
  return '<div class="of-mix" role="group" aria-label="Mixes for this day">' + P.mix.map((m, k) => '<button type="button" data-m="' + k + '" aria-pressed="' + (on === k) + '"><small>' + (k + 1) + ". " + ofFrom(m, ofWho) + "</small>" + esc(m.n) + (h => h ? " " + FIRE[h] : "")(heat(i, m, ofWho)) + "</button>").join("") +
    '<button type="button" data-m="own" aria-pressed="' + (on === "own") + '"><small>' + OWN[ofWho].n + ' pieces</small>Mix your own</button></div>';
}
function ofMixSay(i, P, o){
  if (!P.mix) return ""; if (P.mix.length < 2) return '<p class="of-why">' + esc(o.why) + "</p>";
  const day = DAYS[i].Day, on = ofIsOn(i, P);
  if (o.own) return '<p class="of-why">' + esc(mixSay(i, o, ofWho)) + "</p>";
  return '<p class="of-why">' + esc(o.why) + '</p><button type="button" class="of-wear' + (on ? " on" : "") + '" data-wear="1"' + (on ? " disabled" : "") + ">" + (on ? "✓ Wearing this on Day " + (i < 2 && ofWho === "him" ? "0 and 1" : day) : "Wear this on Day " + (i < 2 && ofWho === "him" ? "0 and 1" : day)) + "</button>";
}
// The four pieces that can be swapped: jacket, top, bottom, shoes
const ofFour = o => [o.flat ? OWN[ofWho].closet.Jacket.at(ofWho === "him" ? -1 : 0) : o.top[o.top.length - 1], mainTop(o, ofWho), o.b, o.s];
// ---- Mix your own: the picture and all its buttons fit on one phone screen, so every change is seen as it happens ----
let ofPast = [], ofPastAt = "", ofSeen = new Set(), ofPics = {};
const ofMine = () => ofSel === "own" && ofOwn ? ofOwn : ofFour(ofCur()); // the four pieces on the table now
const ofBack = () => ofPastAt === ofDay + ofWho ? ofPast : [];
const ofOther = () => Object.keys(WHO).find(k => OWN[k] && k !== ofWho);
const OF_BAD = /feel tight|awkward in the car|too light|bit light|busy|change to the|marks easily|gets lost|almost match/i;
function ofMixer(i, r, o, say){
  const on = ofIsOn(i, LOOKS[i][ofWho]), four = ofFour(r), txt = mixSay(i, r, ofWho), w = ofOther(), m = w && ofMatch(o, ofWho, dress(i, ofO(i, w), w), w);
  const tick = (ok, t) => '<span class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓ " : "! ") + t + "</span>", light = /(too|a bit) light/i.exec(txt), warn = OF_BAD.test(txt) && !light;
  if (!ofPics[ofWho]) ofPics[ofWho] = Object.values(OWN[ofWho].closet).flat().map(id => { const x = new Image(); x.src = pic(id); return x; }); // so nothing loads late while mixing
  return '<div class="of-heat' + (o.heat ? "" : " off") + '">' + (o.heat ? "<i>" + FIRE[o.heat] + "</i>" : "") + "<span><b>" + say[0] + "</b><small>" + (light ? tick(0, light[0]) : warn ? tick(0, "See the tip below") : tick(1, i ? "Warm enough" : "Fine for the plane")) + (m ? tick(m.ok, m.ok ? "Matches " + WHO[w] : "No match with " + WHO[w]) : "") + "</small></span></div>" +
    '<div class="of-stage" style="--ar:' + (200 / flatLay(o).H).toFixed(3) + '">' + flatHtml(o) + "</div>" +
    '<div class="of-swap">' + Object.keys(OWN[ofWho].closet).map((g, k) => !i && !k ? "" : '<div><button type="button" data-s="' + k + ',-1" aria-label="Previous ' + g.toLowerCase() + '">‹</button><b>' + esc(FLNAME(four[k])) + '</b><button type="button" data-s="' + k + ',1" aria-label="Next ' + g.toLowerCase() + '">›</button></div>').join("") + "</div>" +
    '<div class="of-act"><button type="button" class="of-undo" data-undo="1" aria-label="Back to the last mix"' + (ofBack().length ? "" : " disabled") + '><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button><button type="button" data-rand="1"><i>🎲</i> Surprise me</button><button type="button" class="of-keep' + (on ? " on" : "") + '" data-wear="1"' + (on ? " disabled" : "") + ">" + (on ? "✓ Wearing it" : "Wear " + (i < 2 && ofWho === "him" ? "Day 0 and 1" : "on Day " + DAYS[i].Day)) + "</button></div>";
}
// Put another mix on the table. how: the button that was pressed, so it keeps the focus
function ofTry(x, how){
  const v = document.getElementById("ofview"), was = ofSpots();
  if (ofPastAt !== ofDay + ofWho){ ofPast = []; ofPastAt = ofDay + ofWho; }
  if (how !== "[data-undo]") ofPast.push(ofMine());
  ofOwn = x; ofSel = "own"; ofIn = false; drawOutfits(); ofMove(was, how === "[data-rand]"); ofFit();
  if (how) v.querySelector(how).focus({preventScroll: true});
}
function ofStep(k, d, how){ const l = Object.values(OWN[ofWho].closet)[k], x = ofMine().slice(); x[k] = l[(l.indexOf(x[k]) + d + l.length) % l.length]; ofTry(x, how); }
// Surprise me: warm enough, no warning, and a colour shared with the other person. New every time, and at least two or three pieces change
function ofRandom(){
  const a = LOOKS[ofDay][ofWho].a, w = ofOther(), p = w && dress(ofDay, ofO(ofDay, w), w), now = ofMine(), key = x => ofDay + ofWho + x;
  const all = Object.values(OWN[ofWho].closet).reduce((L, l, k) => L.flatMap(x => (ofDay ? l : k === 0 ? [now[0]] : k === 3 ? [ofWho === "him" ? "a-runner" : "w-run"] : l).map(id => [...x, id])), [[]]); // soft shoes for the flight
  const mix = x => mixOf(ofWho, ...x, a), fine = x => !OF_BAD.test(mixSay(ofDay, mix(x), ofWho)), good = x => fine(x) && (!p || ofMatch(dress(ofDay, mix(x), ofWho), ofWho, p, w).ok), fresh = x => !ofSeen.has(key(x)) && good(x);
  const deck = all.map(x => [Math.random(), x]).sort((m, n) => m[0] - n[0]).map(m => m[1]);
  for (const [n, ok] of [[3, fresh], [2, fresh], [1, fresh], [2, good], [1, good], [2, fine], [1, () => true]]){
    const x = deck.find(x => x.filter((id, k) => id !== now[k]).length >= n && ok(x)); if (x){ ofSeen.add(key(x)); return x; }
  }
}
// New pieces pop in, the others slide to their new place
const ofSpots = () => { const t = document.querySelector("#ofview .of-stage"), T = t && t.getBoundingClientRect(), m = {}; if (t) t.querySelectorAll(".of-p").forEach(p => { const b = p.getBoundingClientRect(); m[p.dataset.id] = [b.left - T.left, b.top - T.top]; }); return m; };
function ofMove(was, roll){
  const v = document.getElementById("ofview"), now = ofSpots(), e = {duration: 240, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards"}; let n = 0;
  if (!v.animate || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  v.querySelectorAll(".of-stage .of-p").forEach(p => {
    const a = was[p.dataset.id], b = now[p.dataset.id]; if (!a) return p.animate([{opacity: 0, scale: ".86"}, {opacity: 1, scale: "1"}], {...e, delay: 30 * n++});
    const x = a[0] - b[0], y = a[1] - b[1]; if (Math.abs(x) + Math.abs(y) > 1) p.animate([{translate: x + "px " + y + "px"}, {translate: "0px 0px"}], e);
  });
  if (roll) v.querySelector("[data-rand] i").animate([{rotate: "-220deg"}, {rotate: "0deg"}], {...e, duration: 420});
}
// If part of the mixer is cut off, line it up with the screen
function ofFit(){
  const r = document.querySelector("#ofview .of-sheet").getBoundingClientRect(), gap = innerHeight - r.height;
  if (gap >= 0 && (r.top < 0 || r.bottom > innerHeight)) window.scrollTo({top: window.scrollY + r.top - Math.min(10, gap / 2), behavior: "smooth"});
}
function ofSave(){
  const s = ofSaved(ofWho); if (ofSel === "own") s[ofDay] = ofOwn.slice(); else if (ofSel) s[ofDay] = ofSel; else delete s[ofDay];
  if (ofDay < 2 && ofWho === "him"){ // His Day 1 is the flight outfit plus warm things, so both days change together
    const v = s[ofDay], d = 1 - ofDay;
    if (v == null) delete s[d]; else s[d] = Array.isArray(v) ? [d ? "a-leather" : v[0], v[1], v[2], "a-runner"] : v;
  }
  localStorage.setItem(wearKey(ofWho), JSON.stringify(s)); drawOutfits(); if (typeof current === "number" && DAYS[current]) drawOutfitCard(DAYS[current]);
}

// ---- Packing list: adds up every look, so nothing extra goes in the suitcase ----
function packHtml(){
  const use = {}; LOOKS.forEach((L, i) => ofPieces(dress(i, ofO(i, ofWho), ofWho)).forEach(id => (use[id] ??= []).push(i)));
  const done = JSON.parse(localStorage.getItem("gjo-pack") || "{}"), groups = ["Jackets", "Base layer", "Tops", "Bottoms", "Shoes", "Extras"], ids = Object.keys(use), key = id => ofWho + ":" + id;
  const n = ids.filter(id => done[key(id)]).length;
  return '<div class="of-pack" id="ofpack"><h2>Pack for ' + WHO[ofWho] + '</h2><p class="ck-sub"><span id="ofn">' + n + "</span> of " + ids.length + " packed. This is everything for all ten looks. Ticks are saved on this phone.</p>" + (OWN[ofWho] ? '<h3>Before you pack</h3><ul class="of-tips">' + OWN[ofWho].prep.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") +
    groups.map(g => { const its = ids.filter(id => WEAR[id][2] === g); return its.length ? "<h3>" + g + "</h3>" + its.map(id => '<label class="of-pk"><input type="checkbox" data-k="' + key(id) + '"' + (done[key(id)] ? " checked" : "") + '><span class="im"><img src="' + pic(id) + '" alt="" loading="lazy"></span><span><b>' + (isHot(id) ? "🔥 " : "") + esc(WEAR[id][0]) + (OWN[ofWho]?.have?.[id] ? (OWN[ofWho].have[id] > 1 ? " × " + OWN[ofWho].have[id] : "") : /thermal|tee/.test(id) && use[id].length > 1 ? " × " + Math.ceil(use[id].length / 2) : /socks/.test(id) ? " × " + use[id].length : "") + "</b><small>Day " + use[id].join(", ") + "</small></span>" + ofAdd(id) + "</label>").join("") : ""; }).join("") + "</div>";
}
function ofOpen(hash){
  const m = /^#outfits(?:-(all|\d+)(?:-(\d+))?)?(?:-(him|her))?$/.exec(hash); if (!m) return false;
  if (m[3]) ofWho = m[3];
  ofAll = m[1] === "all"; ofIn = false; ofSel = null;
  if (ofAll){ drawOutfits(); const y = ofAllY; if (y) requestAnimationFrame(() => window.scrollTo(0, y)); return true; }
  ofDay = m[1] != null ? Math.min(+m[1], LOOKS.length - 1) : (typeof current === "number" ? Math.min(current, LOOKS.length - 1) : 0);
  if (m[2] != null){ if (!m[3]) ofWho = "him"; if (LOOKS[ofDay][ofWho].mix[m[2]]) ofSel = +m[2]; }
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
      if (b.dataset.w){ ofWho = b.dataset.w; localStorage.setItem("gjo-who", ofWho); ofSel = null; ofAllY = 0; drawOutfits(); return; }
      if (b.dataset.m){ if (b.dataset.m === "own"){ ofOwn = ofMine(); ofSel = "own"; ofIn = false; } else ofSel = +b.dataset.m; drawOutfits(); if (ofSel === "own") ofFit(); return; }
      if (b.dataset.s){ const [k, d] = b.dataset.s.split(",").map(Number); return ofStep(k, d, '[data-s="' + b.dataset.s + '"]'); }
      if (b.dataset.rand) return ofTry(ofRandom(), "[data-rand]");
      if (b.dataset.undo) return ofTry(ofBack().pop(), "[data-undo]");
      if (b.dataset.wear) return ofSave();
      if (b.dataset.pair){ const w = Object.keys(OWN).find(k => k !== ofWho), s = ofSaved(w); if (+b.dataset.pair) s[ofDay] = +b.dataset.pair; else delete s[ofDay]; localStorage.setItem(wearKey(w), JSON.stringify(s)); drawOutfits(); return; }
      if (b.dataset.in != null){ ofIn = b.dataset.in === "1"; v.querySelector(".of-sheet").classList.toggle("in", ofIn); v.querySelectorAll(".of-tog button").forEach(x => x.setAttribute("aria-pressed", String((x.dataset.in === "1") === ofIn))); document.getElementById("ofcap").textContent = ofCap(dress(ofDay, ofCur(), ofWho)); return; }
      if (b.dataset.id) return ofPick(b.dataset.id, true);
    } else if (p && !ofAll){
      if (!v.querySelector(".of-mixer")) return ofPick(p.dataset.id);
      const k = ofMine().indexOf(p.dataset.id); if (k >= 0) ofStep(k, 1); // in the mixer a tap brings the next piece
    }
  });
  v.addEventListener("change", e => { const k = e.target.dataset.k; if (!k) return; const s = JSON.parse(localStorage.getItem("gjo-pack") || "{}"); if (e.target.checked) s[k] = 1; else delete s[k]; localStorage.setItem("gjo-pack", JSON.stringify(s)); document.getElementById("ofn").textContent = v.querySelectorAll(".of-pk input:checked").length; });
  // swipe the flat lay to change day, or a piece in the mixer to change that piece
  let x0 = null, y0 = 0, p0 = null;
  v.addEventListener("touchstart", e => { x0 = e.target.closest(".of-sheet") ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; p0 = e.target.closest(".of-p")?.dataset.id; }, {passive: true});
  v.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    if (!v.querySelector(".of-mixer")) return ofGo(ofDay + (dx < 0 ? 1 : -1));
    const k = ofMine().indexOf(p0); if (k >= 0) ofStep(k, dx < 0 ? 1 : -1); }, {passive: true});
});
function ofPick(id, scroll){
  const v = document.getElementById("ofview"), was = v.querySelector('.of-p.pick')?.dataset.id;
  v.querySelectorAll(".pick").forEach(x => x.classList.remove("pick")); v.querySelector(".of-board").classList.toggle("has", was !== id);
  if (was === id) { document.getElementById("ofcap").innerHTML = ofCap(dress(ofDay, ofCur(), ofWho)); return; }
  v.querySelectorAll('.of-p[data-id="' + id + '"], .of-li[data-id="' + id + '"]').forEach(x => x.classList.add("pick"));
  document.getElementById("ofcap").innerHTML = "<b>" + esc(WEAR[id][0]) + "</b>" + (WEAR[id][1] ? ". " + esc(WEAR[id][1]) : "");
  if (scroll) v.querySelector(".of-sheet").scrollIntoView({block: "center", behavior: "smooth"});
}
