// id: [garment, options]. Colours are the whole trip's palette, chosen to mix with each other.
window.CAPSULE={
// him
'h-puffer':['puffer',{col:'#4d5155',seed:12}],'h-coat':['coat',{col:'#2a3247',seed:21}],'h-blouson':['jacket',{col:'#29292c',seed:31}],
'h-tee':['tee',{col:'#f4f2ed',seed:5}],'h-thermal':['folded',{col:'#45474b',seed:51}],'h-mock':['high',{col:'#e9e2d3',fab:'knit',seed:9}],
'h-stripe':['shirt',{col:'#eef2f7',col2:'#86a3c6',fab:'stripe',seed:11}],'h-polo':['polo',{col:'#523a2d',seed:4,btn:'#2f1f17'}],'h-crew':['crew',{col:'#a6a8ab',fab:'melange',seed:7}],
'h-blackmock':['high',{col:'#29292c',seed:19}],'h-charcoal':['trouser',{col:'#53555a',fab:'melange',pleat:1,seed:41}],'h-jeans':['trouser',{col:'#2f3e5b',fab:'denim',hem:98,seed:42}],
'h-black':['trouser',{col:'#2a2a2d',pleat:1,hem:100,mid:122,seed:43}],'h-cord':['trouser',{col:'#cfc2a8',fab:'cord',hem:102,mid:122,hip:220,seed:45}],
'boots-black':['boot',{col:'#2c2928',seed:64}],'h-derby':['derby',{col:'#3b271d',welt:'#a98a62',inn:'#8a6f55',seed:62}],'h-runners':['sneaker',{col:'#909294',col2:'#aeb0b1',seed:61}],
'beanie-charcoal':['beanie',{col:'#3f4247'}],'scarf-ice':['scarf',{col:'#a9bfd2'}],'scarf-cobalt':['scarf',{col:'#2a4fae'}],'scarf-green':['scarf',{col:'#3c5a46'}],
'gloves-black':['gloves',{col:'#2b2827'}],'sunnies':['sunnies',{}],'bag-black':['crossbody',{col:'#25262a'}],'duffel':['duffel',{col:'#2b2e33'}],'socks-white':['socks',{col:'#ebe8e0'}],
// her
'r-puffer':['puffer',{col:'#ded5c3',w:258,sh:216,len:560,seed:13}],'r-coat':['coat',{col:'#96979a',fab:'melange',kind:'lapel',w:250,sh:212,len:985,seed:22}],'r-jacket':['jacket',{col:'#4f372b',w:248,sh:210,len:530,n:62,band:46,buttons:1,btn:'#2b1c15',seed:32}],
'r-thermal':['folded',{col:'#e8dfd0',seed:52}],'r-ivory':['high',{col:'#efe8da',fab:'rib',w:222,sh:196,len:560,sl:540,seed:10}],'r-cardi':['cardi',{col:'#b3c7d9',w:226,sh:198,len:540,sl:540,seed:6}],
'r-black':['crew',{col:'#29292c',fab:'fine',w:218,sh:194,len:555,sl:545,seed:14}],'r-white':['shirt',{col:'#f6f5f2',w:246,sh:216,len:690,seed:15}],'r-cobalt':['crew',{col:'#2b50b0',fab:'knit',w:236,sh:208,len:555,sl:540,seed:16}],
'r-tee':['tee',{col:'#f4f2ed',w:226,sh:200,len:580,seed:17}],'r-charcoal':['trouser',{col:'#55575c',fab:'melange',pleat:1,hem:122,mid:132,waist:142,hip:212,rise:296,seed:46}],'r-jeans':['trouser',{col:'#34466a',fab:'denim',hem:120,mid:130,waist:142,hip:210,rise:296,wash:1.25,seed:47}],
'r-ivoryt':['trouser',{col:'#ece4d4',pleat:1,hem:124,mid:134,waist:142,hip:212,rise:296,seed:48}],'r-skirt':['skirt',{col:'#28282b',seed:44}],'r-sneaker':['sneaker',{col:'#efebe2',col2:'#f6f3ec',fab:'leather',seed:71}],
'r-loafer':['loafer',{col:'#4a2f22',seed:63}],'beanie-cream':['beanie',{col:'#ebe2d0',seed:66}],'scarf-graphite':['scarf',{col:'#5a5d61',seed:67}],'tote':['tote',{col:'#e6dfcf',handle:'#2a3247'}],
// dad
'd-coat':['coat',{col:'#b5a890',w:272,len:810,hidden:false,btn:'#5b4a37',seed:23}],'d-padded':['puffer',{col:'#2c3650',w:280,sh:232,len:650,step:58,seed:18}],'d-shirt':['shirt',{col:'#c9d8e8',w:262,seed:20}],
'd-halfzip':['halfzip',{col:'#c6c7c6',w:256,seed:8}],'d-roll':['high',{col:'#efeae0',fab:'knit',n:100,w:254,seed:24}],'d-navy':['crew',{col:'#2c3650',fab:'fine',w:256,seed:25}],
'd-cord':['trouser',{col:'#2f3850',fab:'cord',hem:98,seed:49}],'d-shoe':['sneaker',{col:'#5b4030',col2:'#684b39',fab:'leather',mesh:'leather',sole:'#d9cfbd',lace:'#6f5443',seed:72}],'scarf-wine':['scarf',{col:'#7a3038',seed:68}],
// mum
'm-coat':['coat',{col:'#8094aa',w:250,sh:214,len:850,btn:'#4c5a6b',seed:26}],'m-down':['puffer',{col:'#c9cbcc',w:254,sh:214,len:600,seed:27}],'m-oat':['crew',{col:'#d3c6ae',fab:'knit',w:236,sh:206,len:575,seed:28}],
'm-rose':['cardi',{col:'#c79a98',w:232,sh:202,len:560,seed:29,btn:'#f0e6dc'}],'m-navy':['trouser',{col:'#2f3850',hem:100,mid:120,waist:148,hip:212,seed:50}],'m-shoe':['sneaker',{col:'#cfcfcd',col2:'#e3e2df',seed:74}],
'scarf-mustard':['scarf',{col:'#c0923e',seed:69}],'m-roll':['high',{col:'#f0e9dc',fab:'knit',n:100,w:234,sh:204,len:570,seed:33}]};
