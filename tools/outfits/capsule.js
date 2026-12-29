// id: [garment, options]. Colours are the whole trip's palette, chosen to mix with each other.
window.CAPSULE={
// him
'h-tee':['tee',{col:'#f4f2ed',seed:5}],'h-oxford':['shirt',{col:'#f5f4f0',btn:'#fbfaf6',straight:1,hc:5,w:262,sh:226,len:610,nb:7,bs:78,pocket:1,bd:1,seed:131}],'h-soxford':['shirt',{col:'#f3f5f9',col2:'#94b3e8',fab:'oxstripe',btn:'#fbfaf4',hc:5,w:266,sh:230,len:650,nb:7,bs:80,pocket:1,bd:1,seed:137}],'h-btee':['tee',{col:'#29292b',seed:121}],'h-thermal':['folded',{col:'#45474b',seed:51}],'h-vthermal':['folded',{col:'#cdb092',seed:57,v:1}],'h-legs':['leggings',{col:'#45474b',seed:53}],
'h-charcoal':['trouser',{col:'#53555a',fab:'melange',pleat:1,seed:41}],
'boots-black':['boot',{col:'#2c2928',seed:64}],

'x-bag':['hobo',{col:'#26262a'}],'x-watch':['watch',{}],'x-gold':['rings',{gold:1}],'x-silver':['rings',{}],'x-neck':['neck',{col:'#c9ccd1'}],'socks-white':['socks',{col:'#efece5'}],'socks-dark':['socks',{col:'#3a3a3d'}],'gloves-black':['gloves',{col:'#2b2827'}],
// her
'r-thermal':['folded',{col:'#e8dfd0',seed:52}],'r-legs':['leggings',{col:'#e8dfd0',seed:54,waist:122,hip:158,len:810}],
'r-tee':['tee',{col:'#f4f2ed',w:226,sh:200,len:580,seed:17}],'r-btee':['tee',{col:'#29292b',w:240,sh:210,len:590,seed:18}],

// dad
'd-coat':['coat',{col:'#b5a890',w:272,len:810,hidden:false,btn:'#5b4a37',seed:23}],'d-padded':['puffer',{col:'#2c3650',w:280,sh:232,len:650,step:58,seed:18}],'d-shirt':['shirt',{col:'#c9d8e8',w:262,seed:20}],
'd-halfzip':['halfzip',{col:'#c6c7c6',w:256,seed:8}],'d-roll':['high',{col:'#efeae0',fab:'knit',n:100,w:254,seed:24}],'d-navy':['crew',{col:'#2c3650',fab:'fine',w:256,seed:25}],
'd-cord':['trouser',{col:'#2f3850',fab:'cord',hem:98,seed:49}],'d-shoe':['sneaker',{col:'#5b4030',col2:'#684b39',fab:'leather',mesh:'leather',sole:'#d9cfbd',lace:'#6f5443',seed:72}],
// mum
'm-coat':['coat',{col:'#8094aa',w:250,sh:214,len:850,btn:'#4c5a6b',seed:26}],'m-down':['puffer',{col:'#c9cbcc',w:254,sh:214,len:600,seed:27}],'m-oat':['crew',{col:'#d3c6ae',fab:'knit',w:236,sh:206,len:575,seed:28}],
'm-rose':['cardi',{col:'#c79a98',w:232,sh:202,len:560,seed:29,btn:'#f0e6dc'}],'m-navy':['trouser',{col:'#2f3850',hem:100,mid:120,waist:148,hip:212,seed:50}],'m-shoe':['sneaker',{col:'#cfcfcd',col2:'#e3e2df',seed:74}],
'm-roll':['high',{col:'#f0e9dc',fab:'knit',n:100,w:234,sh:204,len:570,seed:33}],
// his own clothes, drawn from what he really owns
'a-leather':['zipjk',{col:'#28282b',fab:'leather',leather:1,two:1,spec:.46,fk:1.5,seed:101}],'a-brown':['field',{col:'#40312b',ccol:'#31241f',seed:102}],'a-washed':['zipjk',{col:'#3b383a',fab:'denim',cfab:'cord',ccol:'#2f2927',chest:1,fade:1,len:600,w:274,seed:103}],
'a-coat':['dbcoat',{col:'#262629',btn:'#4d4d50',seed:104}],'a-zip':['zipjk',{col:'#29292c',fab:'twill',plain:1,two:1,w:252,sh:218,len:590,seed:105}],
'a-knit':['crew',{col:'#c9c9c8',fab:'knit',w:258,sh:224,len:620,seed:106}],'a-cardi':['knitshirt',{col:'#5c5e63',seed:107}],'a-polo':['polo',{col:'#a78d74',w:252,sh:218,len:610,seed:108}],
'a-half':['halfzip',{col:'#23252f',zip:'#4a4c55',w:256,sh:222,seed:109}],'a-hood':['hoodie',{col:'#c3c5c7',seed:110}],'a-boot':['boot',{col:'#2a2a2c',sole:'#222224',flat:1,seed:117}],'a-vest':['vest',{col:'#45484e',seed:111}],
'a-blue':['trouser',{col:'#4f7394',fab:'denim',hem:118,mid:132,hip:224,wash:1.5,thread:'#a9895c',seed:112}],'a-indigo':['trouser',{col:'#232a40',fab:'denim',hem:114,mid:130,hip:224,wash:.35,thread:'#8a7350',seed:113}],
'a-bjean':['trouser',{col:'#2b2b2e',fab:'denim',hem:114,mid:130,hip:226,wash:.45,thread:'#3c3c40',seed:114}],'a-trouser':['trouser',{col:'#352c29',pleat:1,hem:108,mid:130,hip:230,seed:115}],
'a-runner':['slotrun',{col:'#fbfaf7',sole:'#f3f1ea',black:'#232326',lace:'#f6f5f1',seed:116}],
'a-henley':['henley',{col:'#262628',len:552,seed:118}],
'a-light':['trouser',{col:'#a9c2d4',fab:'denim',hem:120,mid:133,hip:226,wash:.55,thread:'#7596b0',seed:119}],'a-denim':['shirt',{col:'#608ab5',fab:'denim',btn:'#f1efe9',straight:1,hc:4,w:266,sh:228,len:560,nb:6,bs:76,pocket:1,bd:1,seed:120}],
// her own clothes, drawn from what she really owns
'w-coat':['mac',{col:'#857a6b',seed:201}],'w-check':['quiltjk',{col:'#d2c8b0',col2:'#33404d',col3:'#6f5030',ccol:'#35251e',seed:202}],'w-fur':['furjk',{col:'#33241f',seed:203}],'w-belt':['belted',{col:'#dccdb3',seed:204}],'w-tweed':['tweed',{col:'#232325',seed:205}],
'w-roll':['high',{col:'#eee9e0',fab:'rib',n:72,w:212,sh:190,len:560,sl:540,seed:206}],'w-broll':['high',{col:'#262628',fab:'rib',n:72,w:212,sh:190,len:560,sl:540,seed:207}],
'w-blue':['shirt',{col:'#8fb3dd',straight:1,hc:8,w:248,sh:216,len:520,nb:5,bs:92,seed:208}],'w-white':['shirt',{col:'#f4f3f0',straight:1,hc:8,w:248,sh:216,len:520,nb:5,bs:92,seed:209}],'w-denim':['shirt',{col:'#262f3d',fab:'denim',btn:'#d9d7d3',w:252,sh:218,len:640,seed:210}],'w-djk':['zipjk',{col:'#303a62',fab:'denim',cfab:'cord',ccol:'#17181f',patch:1,two:1,lin:'#c6c8cc',zip:'#8d8f94',stc:'#7f86a8',fade:.35,w:254,sh:220,len:560,seed:215}],'w-brown':['shirt',{col:'#3d2a23',fab:'suede',btn:'#4d372c',w:246,sh:214,len:620,seed:211}],
'w-grey':['cardic',{col:'#505255',seed:212}],'w-red':['cardi',{col:'#a4141f',fab:'fuzzy',btn:'#7d0f18',w:230,sh:202,len:530,seed:213}],'w-polo':['polo',{col:'#33241f',nb:5,btn:'#8f8c85',w:218,sh:194,len:570,seed:214}],
'w-stripe':['polo',{col:'#b9c7e6',col2:'#2c2326',col3:'#e6dfd8',fab:'linestripe',rib:'fine',nb:2,bs:74,btn:'#c3cee8',w:246,sh:218,len:530,seed:224}],
'w-bjean':['trouser',{col:'#33577d',fab:'denim',hem:134,mid:141,waist:142,hip:214,rise:300,len:985,wash:.6,thread:'#7d8ea2',seed:215}],'w-indigo':['trouser',{col:'#1f293b',fab:'denim',hem:108,mid:126,waist:142,hip:222,rise:300,len:950,wash:.25,thread:'#7a6a4e',seed:216}],
'w-black':['trouser',{col:'#232325',fab:'denim',hem:100,mid:118,waist:142,hip:208,rise:300,len:960,wash:.15,thread:'#333336',seed:217}],'w-wide':['trouser',{col:'#2b2a2c',pleat:1,hem:146,mid:152,waist:144,hip:216,rise:304,len:1000,seed:218}],'w-cream':['trouser',{col:'#dccfb4',pleat:1,hem:116,mid:128,waist:142,hip:218,rise:300,len:950,seed:219}],
'w-run':['runside',{col:'#e9e3da',col2:'#e6dccd',sole:'#e4d6c5',stripe:'#a2948a',heel:'#c9bbab',lace:'#d3cabd',tongue:'#dfcfc1',out:'#b3a796',seed:220}],'w-boot':['sqboot',{col:'#46312b',sole:'#2b201c',seed:221}],'w-glove':['gloves',{col:'#cdbb9e',fab:'suede',spec:.03,seed:223}],'w-cboot':['sqboot',{col:'#e3d5c0',sole:'#cbb594',seed:222}],
};
