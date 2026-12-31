(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const tn=[{name:"Klasik",icon:"Layers",tint:"#bdc4ce",info:"Arenada yalnızca seçtiğin zemin etkili."},{name:"Volkan",ground:0,icon:"Flame",tint:"#ff7539",info:"Kesik çemberden çık. Lav, ısınınca saniyede 5 dönüş enerjisi tüketir."},{name:"Buzul",ground:2,icon:"Snowflake",tint:"#79d8ff",info:"Darbelerle dış buz çatlar. Çatlak şeritte tutuş azalır."},{name:"Manyetik",ground:1,icon:"Orbit",tint:"#da88ff",info:"Kutuplar dört saniyede bir yön değiştirir. Metal parçalar daha kuvvetli çekilir."},{name:"Fırtına",ground:0,icon:"Tornado",tint:"#92e8cc",info:"Oklar rüzgârı gösterir. Her beş saniyede bir yön değişir. Çapa sürüklenmeyi önler."},{name:"Mekanik",ground:1,icon:"Hammer",tint:"#ffc650",info:"Dönen tamponlardan kaç, turkuaz şeritlerden geçerek 1,3 saniye hız kazan."},{name:"Ay",ground:2,icon:"Orbit",tint:"#a7acff",info:"Düşük yerçekimi. İtiş artar, duvar ve sert darbelerde topaçlar zıplar."}],fr=(n,e)=>tn[n]?.ground===void 0?e:tn[n].name,Vi=(n,e)=>({x:Math.cos(n)*e,z:Math.sin(n)*e});function yc(n,e,t){if(!n)return null;const i={id:n};switch(n){case 1:{const r=e%6,s=Math.floor(e/6);i.lava=[Vi(s*2.4,3.6),Vi(s*2.4+Math.PI,3.6),Vi(s*2.4+1.57,s%2?0:3.6)],i.radius=1.49,i.hot=r>=2.5,i.text=i.hot?"Lav aktif":"Lav · "+Math.ceil(2.5-r)+" sn";break}case 2:i.cracks=Math.min(8,Math.floor(t/3)),i.limit=6.1-i.cracks*.43,i.text="Çatlak "+i.cracks+"/8";break;case 3:i.pole=Math.floor(e/4)%2?-1:1,i.text=i.pole===1?"Çekim →":"← Çekim";break;case 4:{const r=Math.floor(e/5)*3%8;i.wind=Vi(r*Math.PI/4,4.2+2*Math.sin(e*2.3)),i.text="Rüzgâr "+["→","↘","↓","↙","←","↖","↑","↗"][r];break}case 5:i.bumpers=[Vi(e*.63,3.45),Vi(e*.63+Math.PI,3.45)],i.text="Hız şeridi";break;case 6:i.text="Düşük G";break}return i}function ff(n,e,t){if(!e)return 1;const i=n.active==="anchor",r=Math.hypot(n.x,n.z);if(e.hot&&e.lava.some(s=>Math.hypot(n.x-s.x,n.z-s.z)<e.radius)&&(n.energy=Math.max(0,n.energy-t*5)),e.id===2&&r>e.limit)return .55;if(e.id===3&&!i&&(n.vx+=t*e.pole*(2+n.metal*1.45)),e.wind&&!i&&(n.vx+=t*e.wind.x/n.mass,n.vz+=t*e.wind.z/n.mass),e.id===5){Math.abs(Math.abs(n.z)-4.35)<.42&&Math.abs(n.x)<1.35&&(n.boost=1.3);for(const s of e.bumpers){const a=n.x-s.x,o=n.z-s.z,u=Math.hypot(a,o);if(u>=1.38)continue;const h=u?a/u:1,c=u?o/u:0,l=(n.vx+.63*s.z)*h+(n.vz-.63*s.x)*c;n.x=s.x+1.38*h,n.z=s.z+1.38*c,l<0&&(n.vx-=1.8*l*h,n.vz-=1.8*l*c,n.stagger=.34,n.grace=.28)}}return e.id===6?(n.vertical-=t*6,n.lift=Math.max(0,n.lift+t*n.vertical),n.lift||(n.vertical=0),n.lift?.53:.84):1}const df=n=>n.filter((e,t)=>[[0,2,3,4,7,9],[0,1,2,3,4,6],[4],[0,2,3,4,5],[4]][t].includes(e)).length,ju={feint:{id:"feint",name:"Aldat",icon:"Move",cost:10,desc:"Rakibe hamle yapıp 0,3 sn sonra geri çekil. Erken kalkanı boşa çıkar."},dodge:{id:"dodge",name:"Kaçın",icon:"ChevronsRight",cost:15,desc:"0,32 sn yana sıçra. İlk 0,2 sn içinde darbeden kaçarsan 2,5 sn boyunca +%20 devir kazan."},breaker:{id:"breaker",name:"Kırıcı",icon:"Hammer",cost:35,desc:"1 sn hazırlan, ardından kalkanı del. Hazırlanırken vurulursan hamle iptal olur."}};function pf(){return{wind:0,evasion:0,retreat:0,feint:0,haste:0,dodgeWindow:0,riposte:0,combo:null,chain:0,chainTime:0,fury:0,combos:0,parries:0,evades:0,barriers:0,skillHits:0,critical:0,habits:{center:0,left:0,right:0,shield:0,casts:0,rush:0,bluff:0}}}function mf(n,e,t){const i=e.x-n.x,r=e.z-n.z,s=Math.hypot(i,r)||1;if(t==="feint")n.feint=.3,n.vx=i/s*5,n.vz=r/s*5,n.habits.bluff++;else if(t==="breaker")n.wind=1,n.vx*=.25,n.vz*=.25;else if(t==="dodge"){const a=n.x*r-n.z*i>=0?1:-1,o=n.setBonus==="ghost"?12.5:9.5;n.evasion=.32,n.dodgeWindow=1.6,n.vx=-r/s*o*a,n.vz=i/s*o*a}n.habits.casts++,t==="defense"&&n.habits.shield++,t==="attack"&&n.habits.rush++,n.combo=t==="attack"&&n.riposte>0?"İntikam":t==="attack"&&n.dodgeWindow>0&&n.active==="shove"?"Yan darbe":t==="attack"&&n.sling>0?"Girdap":t==="special"&&n.dwell>=5?"Yıldız patlaması":null}function gf(n,e,t,i,r){for(const s of vf)n[s]>0&&(n[s]=n[s]>t+1e-9?n[s]-t:0);n.chainTime||(n.chain=0),n.wind>0&&(n.wind=Math.max(0,n.wind-t),n.wind<1e-8&&(n.wind=0,n.chasing=!0,n.buff=1.25,r(n,e,15.5),i.push({kind:"release",s:n,move:ju.breaker,slot:"breaker",angle:Math.atan2(e.z-n.z,e.x-n.x),x:n.x,z:n.z}))),n.feint>0&&(n.feint-=t)<1e-8&&(n.feint=0,n.retreat=.32,r(n,e,-8.5),i.push({kind:"retreat",s:n}))}const vf=["evasion","retreat","dodgeWindow","haste","riposte","chainTime","fury"];function Sc(n,e,t){if(!n.evasion||e.evasion||n.avoided)return;n.avoided=!0;const i=n.evasion>=.12-1e-9;i&&(n.haste=2.5),n.evades++,e.chasing&&(e.chasing=!1,e.active=null,e.buff=0,e.combo=null),t.push({kind:"avoid",s:n,perfect:i})}function bc(n,e,t,i,r){if(r||n.stun||!t){n.chain=0;return}n.chasing&&n.skillHits++,n.combo&&n.active&&(n.combos++,i.push({kind:"combo",s:n,label:n.combo})),++n.chain===3&&(n.chain=0,n.fury=3,n.combos++,i.push({kind:"combo",s:n,label:"Üçlü seri"})),n.chainTime=4}const _f=n=>n.combo==="İntikam"?1.45:n.combo==="Yıldız patlaması"?1.6:n.combo==="Girdap"?1.3:n.combo==="Yan darbe"?1.2:1,zl=`<h3>Yeni hamleler</h3><p>B · Aldat (10) ile rakibi kalkan açmaya zorla. V · Kırıcı (35) bir saniye sonra kalkana ve Çapa’ya işler. Hazırlık sırasında darbe alırsa iptal olur. Shift · Kaçın (15) ile 0,32 saniye yana sıçra. İlk 0,2 saniyedeki isabeti atlatırsan 2,5 saniye +%20 devir kazanırsın.</p>
<h3>Kombo rehberi</h3><p>Tam turdan sonra Q ile Girdap (+%30 hasar), altın kalkandan sonra 1,5 sn içinde Q ile İntikam (+%45), Kaçın’dan sonra 1,6 sn içinde Savur ile Yan darbe (+%20 hasar, +%50 itiş) yap. Merkezi 5 sn tutup özel hamle kullanırsan Yıldız patlaması (+%60) açılır. En fazla 4 sn arayla üç isabet, 3 sn boyunca +%20 vuruş gücü verir.</p>`,_n=["Saldırı Halkası","Ağırlık Diski","Zırh","Çekirdek","Uç"],dr=["Vuruş","Hız","Savunma","Verim","Denge"],In=[[["Dişli Çelik",16,-10,-6,0,0],["Çift Kanatlı Karbon",-12,16,-4,0,0],["Hilal Titanyum",-10,-4,14,0,0],["Üçlü Krom",12,8,-8,-8,-4],["Sekizgen Nikel",-4,-8,8,-4,8],["Spiral Karbon",-6,14,-6,-6,4],["Çift Hilal",-6,-4,8,8,-6],["Kobalt Pençe",14,-12,-8,-4,10],["Prizma",2,10,-4,-4,-4],["Güneş Tacı",10,2,-4,-6,-2]],[["Tungsten",6,-14,0,0,8],["Alüminyum",0,14,0,0,-14],["Paslanmaz Çelik",0,-10,0,14,-4],["Bakır Volan",6,-12,-6,6,6],["Magnezyum",-6,10,-6,6,-4],["Karbon Petek",-6,12,-4,4,-6],["Osmiyum",6,-12,4,-6,8]],[["Silikon",-6,0,16,-6,-4],["Sert Seramik",10,0,-10,0,0],["Karbon Fiber",0,10,-14,4,0],["Kevlar",-4,-4,10,4,-6],["Kobalt",8,-6,6,-4,-4],["Aerojel",-4,8,6,-6,-4],["Pulsar",2,-6,12,-4,-4]],[["Pirinç",0,-8,0,-8,16],["Seramik Rulman",0,0,0,14,-14],["Çelik Yay",8,0,4,-12,0],["Manyetik Mil",-4,0,-6,6,4],["Bronz Rotor",6,-6,-4,-4,8],["Bakır Bobin",-4,0,-4,10,-2],["Plazma",6,0,-6,4,-4]],[["Geniş Polimer",0,-10,0,0,10],["Sivri Seramik",0,0,0,10,-10],["Yivli Kauçuk",0,10,0,-10,0],["Safir Küre",-4,4,-4,8,-4],["Tırtıklı Çelik",6,-6,0,-6,6],["Çivili Kauçuk",0,-8,4,-6,10],["Elmas Uç",2,4,-6,-4,4]]],Ot=[{name:"Toprak",fit:[95,26,60,49,84,80,58],wear:4.8,slide:.93,tone:16742958,info:"Yüksek sürtünme. Geniş polimer uç ve verimli bir çekirdek seç."},{name:"Cam",fit:[55,96,38,81,39,24,88],wear:3.4,slide:1,tone:5367241,info:"Hızlı, düzgün zemin. Sivri seramik uç ve yüksek hız avantaj sağlar."},{name:"Buz",fit:[32,50,95,73,70,99,74],wear:2.8,slide:1.12,tone:6473471,info:"Sert darbeler daha uzağa savurur. Yivli kauçuk ve denge öne çıkar."}],Ol=[{name:"Meteor",cost:60,desc:"Rakibi 2,6 kat daha güçlü iter.",hint:"Rakibi duvara iterek hızını düşür."},{name:"Makas",cost:60,desc:"Darbe hasarını 3,1 katına çıkarır.",hint:"Rakibin enerjisini son darbeyle tüket."},{name:"Kontra",cost:60,desc:"Darbeyi emer ve 1,55 kat hasar verir.",hint:"Gelen gücü %30 azaltır. Rakip yetenek kullanırsa %58 azaltır."},{name:"Yıldırım",cost:60,desc:"2 kat hasar ve 1,6 kat itiş sağlar.",hint:"Yakın mesafede hızla hücum et."},{name:"Kilit",cost:60,desc:"Rakibi 2,5 saniye yavaşlatır.",hint:"İsabet edince rakibin itiş motoru zayıflar ve dönüşü yavaşlar."},{name:"Kasırga",cost:60,desc:"Rakibin turunu ve devir bonuslarını siler.",hint:"1,8 saniye boyunca merkez ve tur kazanımlarını durdurur."},{name:"Sifon",cost:60,desc:"Verdiğin darbe hasarının iki katı kadar dönüş enerjisi kazanırsın.",hint:"En fazla 6 puan yeniler. Kalkanla durdurulabilir."},{name:"Koçbaşı",cost:60,desc:"Darbe gücünü ve itişi 1,5 katına çıkarır.",hint:"Merkezdeki rakibe karşı ikisi de 2,4 katına çıkar."},{name:"Kırınım",cost:60,desc:"İlk vuruşta rakibin 18 yetenek enerjisini dağıtır.",hint:"Kalkan ve Çapa engeller."},{name:"Gün Doğumu",cost:60,desc:"Vuruş gücü 1,7 katına çıkar.",hint:"İsabet ederse 3 saniye boyunca %20 devir kazanırsın."}],Tn={max:100,hit:20,wall:5,center:5},xf=1.5,Ju=["Flame","Swords","Shield","Zap","Snowflake","Tornado","Orbit","Hammer","Hexagon","Flame"],ha={duration:2,perfect:.3,reflect:.65},Bl=n=>n.active==="shield"&&n.buff>=ha.duration-ha.perfect-1e-9,Vr={attack:[{id:"rush",name:"Hücum",icon:"Swords",cost:20,desc:"Rakibe atılır. İlk vuruş %65 daha fazla hasar verir."},{id:"shove",name:"Savur",icon:"ChevronsRight",cost:40,desc:"Rakibe atılır. İlk vuruşun itişini 2,1 katına çıkarır."}],defense:[{id:"shield",name:"Kalkan",icon:"Shield",cost:20,desc:"2 sn içinde gelen ilk darbenin %65’ini yansıtır, itişi %30 azaltır ve bekleme sürelerini sıfırlar. İlk 0,3 sn içinde saldıranı 1,5 sn sersemletir."},{id:"anchor",name:"Çapa",icon:"Anchor",cost:40,desc:"Merkeze çeker. 2 saniye Kilit’i önler, savrulmayı %70 azaltır. İlk saldıranı 1,5 saniye sersemletir."}]};function Hl(n,e={}){const t=Ol[n];return{attack:Vr.attack[e.attack]??Vr.attack[0],defense:Vr.defense[e.defense]??Vr.defense[0],special:{...t,id:"ring",icon:Ju[n]},...ju}}const Cn=["#ff5a0a","#00beff","#a778ff","#ed2458","#89de1d","#e7ebf5","#ffd028","#0ad8ad","#4365ff","#ff86d5","#b47649","#42465a","#68fff5","#fb9944","#d8fe52","#cf59ff","#ffe497"],$r=["Turuncu","Mavi","Mor","Kırmızı","Yeşil","Gümüş","Altın","Turkuaz","Lacivert","Pembe","Bakır","Grafit","Kutup","Amber","Fosfor","Orkide","Şampanya"];function nn(n){return _n.map((e,t)=>n.colors?.[t]??n.color??0)}const ui=[{name:"Kuzgun",ids:[0,0,2,2,0],color:0},{name:"Pars",ids:[2,2,2,0,1],color:1},{name:"Şimşek",ids:[1,1,0,0,2],color:4},{name:"Gölge",ids:[2,0,1,1,2],color:2},{name:"Şafak",ids:[3,4,3,3,3],color:6,colors:[6,5,3,6,11]},{name:"Ayaz",ids:[4,3,4,4,4],color:7,colors:[7,10,8,5,7]},{name:"Bora",ids:[5,1,0,3,2],color:9,colors:[9,5,8,9,1],loadout:{attack:0,defense:0}},{name:"Mercan",ids:[6,2,3,4,3],color:4,colors:[4,11,7,5,4],loadout:{attack:0,defense:1}},{name:"Atlas",ids:[7,0,4,2,4],color:3,colors:[3,10,11,6,3],loadout:{attack:1,defense:0}},{name:"Tayf",ids:[8,5,5,5,5],color:8,colors:[8,1,7,6,5]},{name:"Kutup",ids:[4,4,5,1,5],color:5,colors:[5,1,8,7,1]},{name:"Hayalet",ids:[5,5,2,1,3],color:2,colors:[2,11,5,8,3]}],ai=[{name:"Pars",ids:[2,2,2,0,1],color:1,tip:2},{name:"Şafak",ids:[3,3,3,4,4],color:6,tip:3,loadout:{attack:1,defense:0}},{name:"Ayaz",ids:[4,1,4,3,3],color:7,tip:2,loadout:{attack:0,defense:1}},...ui.slice(6,9).map((n,e)=>({...n,tip:[2,3,2][e]}))],Qu=[{id:"titan",name:"Titan",need:"Çelik veya Kobalt Pençe + Tungsten veya Osmiyum + Kobalt zırh",effect:"%18 daha az savrulma",parts:[[0,7],[0,6],[4],null,null]},{id:"ghost",name:"Hayalet",need:"Karbon halka + Karbon Petek + Karbon Fiber",effect:"%32 daha uzağa kaçış",parts:[[1,5],[5],[2],null,null]},{id:"reactor",name:"Reaktör",need:"Bakır Volan + Bakır Bobin veya Plazma",effect:"%20 fazla yetenek enerjisi, −5 savunma",parts:[null,[3],null,[5,6],null]},{id:"ice",name:"Buz avcısı",need:"Sekizgen Nikel + Aerojel + Çivili Kauçuk",effect:"Buz üzerinde %20 daha fazla tutuş",parts:[[4],null,[5],null,[5]]}],Vl=n=>Qu.find(e=>e.parts.every((t,i)=>!t||t.includes(n[i]))),wa=[50,90,150,240],fa=wa.length+1,Aa=(n,e,t)=>n?.[e+"-"+t]??1,eh=n=>(n-1)*2;function _r(n,e={}){const t=dr.map((c,l)=>n.reduce((f,m,v)=>f+In[v][m][l+1],50)),i=t.slice();n.forEach((c,l)=>{t[l]=Math.min(100,t[l]+eh(Aa(e,l,c)))});const[r,s,a,o,u]=t,h=Ot.map((c,l)=>Math.round(10*(c.fit[n[4]]*.5+[o,s,u][l]*.3+[u,o,a][l]*.2))/10);return{setBonus:Vl(n)?.id,base:i,scores:t,hit:r,speed:s,guard:a,eff:o,bal:u,fits:h,skill:Ol[n[0]],index:n[0]}}function Ra(n,e,t){const i=ai[n],r=nn(i);r[0]===t&&(r[0]=t===3?1:3);const s=i.ids.slice();return e===2&&(s[4]=i.tip),{...i,ids:s,colors:r}}const Jr=["Temel rotalarla yaklaşır, aralıklı saldırır.","Boş merkezi tutar ve enerji toplamaya çalışır.","Tur yönünü okuyup bir sonraki virajda önünü keser.","Kalkanından sakınır, hücumlarına savunmayla karşılık verir.","Savunma açıklarını kollar ve kenardaki sersemlemeleri değerlendirir."];function Qr(n,e=0){return Number.isInteger(e)&&e>=1&&e<=Jr.length?e:Math.min(Jr.length,1+Math.floor(n/3))}const Io=n=>n.active==="shield"||n.active==="anchor"||n.active==="ring"&&n.index===2;function Mf(n,e,t){if(e.level<2)return null;if(t<e.thinkAt)return e.tactic;e.thinkAt=t+[0,0,.55,.36,.24,.16][e.level];const i=Math.hypot(n.x-e.x,n.z-e.z),r=n.flow==="orbit"&&(n.lap>.18||n.orbitBoost>.065),s=e.energy<n.energy-3||e.charge<40,a=e.capture>0&&(s||e.dwell<3.8)&&n.lap<.84;let o=null;return e.level>=4&&Io(n)?o=i<3.9?"evade":"center":e.level===5&&(n.stun>0||n.cooldown>.7&&!n.chasing&&i<4.5)?o="cut":e.level>=3&&r&&!a&&(!s||n.lap>.68&&i<4)?o="intercept":n.capture>(e.level===2?.72:.15)||n.stationed||e.sling>0?o="cut":(e.capture>0||s)&&i>2.1&&n.capture===0&&(e.level>2||e.dwell<3)&&(o="center"),e.tactic=o,o}function th(n,e,t,i){const r=e.x*e.x+e.z*e.z,s=(e.x*e.vz-e.z*e.vx)/Math.max(1,r),a=i??Math.min(.68,Math.max(.08,(t-1)/10+.13)),o=Math.cos(s*a),u=Math.sin(s*a);return Math.atan2(e.z*o+e.x*u-n.z,e.x*o-e.z*u-n.x)}const Gl=["Sabırlı","Atak","Fırsatçı","Atak","Savunmacı","Fırsatçı"];function yf(n={},e){const t=e.a.habits,i={center:t.center/e.time,left:t.left/e.time,right:t.right/e.time,shield:t.shield/Math.max(1,t.casts),rush:t.rush/Math.max(1,t.casts),bluff:t.bluff/Math.max(1,t.casts)};for(const r of Object.keys(i))i[r]=Math.min(1,n.games?.55*(n[r]||0)+.45*i[r]:i[r]);return{...i,games:(n.games||0)+1}}function Sf(n={}){return n.shield>.55?"shield":n.center>.45?"center":n.left>.42?"left":n.right>.42?"right":n.rush>.6?"rush":null}function Ca(n,e,t){const i=t>=2&&e?.games?Sf(e):null,r=n.ids.slice();let s="";return i==="center"&&(r[0]=7,s="Merkeze karşı Koçbaşı"),i==="shield"&&(r[1]=1,s="Kalkana karşı aldatma"),(i==="left"||i==="right")&&(r[1]=4,s=(i==="left"?"Sol":"Sağ")+" tura karşı ön kesme"),i==="rush"&&(r[2]=0,s="Hücuma karşı silikon zırh"),{...n,ids:r,note:s,style:i}}const pr=["Bronz","Gümüş","Altın","Elmas","Usta"],da=["Çeyrek final","Yarı final","Final"],Uo=[[4,6],[1,6],[2,6],[3,6],[0,9]],nh=[{name:"Kıvılcım",ids:[3,4,3,1,6],color:12,style:"Atak"},{name:"Bazalt",ids:[7,6,4,4,4],color:13,style:"Sabırlı"},{name:"Siper",ids:[2,3,6,5,5],color:14,style:"Savunmacı"},{name:"Vega",ids:[8,3,2,6,6],color:15,style:"Fırsatçı"},{name:"Helios",ids:[9,6,6,6,6],color:16,style:"Atak"}],Ha=[["rounds","İki düelloyu tamamla",2,60],["wins","Bir düello kazan",1,50],["laps","Üç tam tur at",3,70],["center","Merkezi 8 saniye tut",8,75],["combos","İki kombo yap",2,90],["parries","Bir altın kalkan yap",1,95],["skillHits","Üç saldırı isabet ettir",3,70]];function bf(n={}){return{cups:Math.max(0,Math.floor(n?.cups||0)),round:[0,1,2].includes(n?.round)?n.round:0,attempt:Math.max(0,Math.floor(n?.attempt||0)),totals:n?.totals||{},log:Array.isArray(n?.log)?n.log.slice(0,20):[],daily:n?.daily??{}}}const Ef=n=>Math.min(4,n.cups),Wl=(n,e,t)=>Uo.findIndex(([i,r],s)=>s>=n.cups&&e===i&&t===r),No=n=>In[Uo[n][0]][Uo[n][1]][0]+" + "+$r[12+n]+" boya";function Pa(n,e=new Date){const t=e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate();return n.daily.date!==t&&(n.daily={date:t,progress:{},taken:[]}),[Ha[0],Ha[1+t%3],Ha[4+t%3]].map(([i,r,s,a])=>({key:i,text:r,goal:s,gp:a,progress:Math.min(s,Math.floor(n.daily.progress[i]||0)),taken:n.daily.taken.includes(i)}))}function Tf(n,e,t,i){const r=Pa(n,i)[t];return!r||r.taken||r.progress<r.goal?!1:(n.daily.taken.push(r.key),e.points+=r.gp,!0)}function ih(n,e,t){const i=Ef(n),r=n.round,s=Math.min(5,i+1+(r===2?1:0)),a=ai.map((d,x)=>(x+i+n.attempt)%ai.length),o=a[1+(i+n.attempt)%2],u=a[3+n.attempt%2],h=nh[i],l=[["Sen",...a.map(d=>ai[d].name),h.name],["Sen",ai[o].name,ai[u].name,h.name],["Sen",h.name]],f=r===0?a[0]:o,m=[[0,0,1],[0,2,5],[4,1,3],[3,5,6],[2,4,6]][i][r],v=tn[m].ground??(r+i)%3,_=nn(e)[0],p=r===2?{...h,colors:[h.color===_?3:h.color,11,5,h.color,6],note:"Lig şampiyonu"}:Ca(Ra(f,v,_),t,s);return{stages:l,rank:i,round:r,level:s,bot:p,ground:v,world:m,boss:h,personality:r===2?h.style:Gl[f],label:pr[i]+" · "+da[r]}}function wf(n,e,t,i=new Date){if(!e.result||e.recorded)return"";e.recorded=!0,Pa(n,i);const r=e.a,s=e.result.winner===1,a={rounds:1,wins:+s,center:r.centerTime,laps:r.laps,combos:r.combos,parries:r.parries,skillHits:r.skillHits,evades:r.evades,critical:r.critical,breaks:+(s&&e.b.shattered),hits:e.hits};for(const[u,h]of Object.entries(a))for(const c of[n.totals,n.daily.progress])c[u]=(c[u]||0)+h;if(n.log.unshift({bot:t.name,arena:t.arena,mode:t.match?.label??t.mode,result:e.result.winner,reason:e.result.reason,duration:Math.round(e.time),combos:r.combos,date:i.toLocaleDateString("tr-TR")}),n.log.length=Math.min(n.log.length,20),!t.match)return"";if(!e.result.winner)return"Beraberlik · Aynı turu tekrar oyna";if(!s)return n.round=0,n.attempt++,"Elendin · Yeni eşleşmeler hazır";if(++n.round<3)return da[n.round]+" için hazırsın";n.round=0,n.attempt++;const o=n.cups++;return o<5?pr[o]+" kupası · "+No(o)+" açıldı":"Usta kupası · "+n.cups+". şampiyonluk"}function $l(n){const e=Vl(n);return`<details class="sets" ${e?"open":""}><summary>Set bonusu · ${e?.name??"4 kombinasyon"}</summary>${Qu.map(t=>`<p class="${t===e?"lit":""}"><b>${t.name} ${t===e?"✓":""}</b> · ${t.effect}<br>${t.need}</p>`).join("")}</details>`}function Af(n,e,t,i,{icon:r,preview:s,esc:a}){const o=ih(n,e,t),{rank:u,round:h,bot:c,level:l}=o,f=Pa(n),m=["Turnuva","Görevler","Garaj","Geçmiş"],v=`<div class="champion" style="--medal:${Cn[12+u]}"><div>${r("Trophy")}</div><section><small>${n.cups} KUPA · 8 YARIŞMACI</small><h3>${pr[u]} Ligi</h3><p>${da[h]} · ${fr(o.world,Ot[o.ground].name)} · Sv. ${l}</p></section><img src="${s.photo(c)}" alt="${c.name}"></div>`,_=`<div class="career-tabs">${m.map((d,x)=>`<button data-act="career" data-id="${x}" aria-pressed="${i===x}">${d}${x===1&&f.some(S=>S.progress>=S.goal&&!S.taken)?" •":""}</button>`).join("")}</div>`;let p;if(i===0){const d=o.stages.map((x,S)=>`<div class="${h===S?"now":""}"><small>${da[S]}</small>${x.map((M,w)=>w%2?"":`<span>${w===0||S<=h?a(M):"Bekliyor"}<b>${S<=h?a(x[w+1]):"—"}</b></span>`).join("")}</div>`).join("");p=`${v}<div class="tree">${d}</div>
 <p>${o.world?tn[o.world].info+"<br>":""}Şampiyon <b>${o.boss.name}</b> · ${n.cups<5?No(u):"Usta kupası"}<br>Üç maç kazanarak kupayı al. Yenilirsen çeyrek finale dönersin. Her turdan önce topacını düzenleyebilirsin.</p>
 <button class="primary" data-act="tournament">${c.name} ile savaş ${r("ChevronsRight")}</button>`}else i===1?p=`<p>Her gün yerel saatle gece yarısında yenilenir. Tüm oyun modlarında ilerleyebilirsin.</p>${f.map((d,x)=>`<div class="quest"><div><b>${d.text}</b><small>${d.progress} / ${d.goal}</small><div class="track"><div style="width:${100*d.progress/d.goal}%"></div></div></div><button class="thin" data-act="claim" data-id="${x}" ${d.progress<d.goal||d.taken?"disabled":""}>${d.taken?"Alındı":(d.progress>=d.goal?"Al · ":"")+d.gp+" GP"}</button></div>`).join("")}`:i===2?p=`<div class="cups">${pr.map((d,x)=>`<span style="--medal:${Cn[12+x]}" class="${x<n.cups?"won":""}">${r("Trophy")}${d}</span>`).join("")}</div>
 <p>Şampiyonları yenerek nadir parçaları ve özel boyaları aç.</p>${pr.map((d,x)=>`<div class="prize"><i style="background:${Cn[x+12]}"></i><b>${nh[x].name}</b><span>${No(x)}</span>${r(x<n.cups?"Check":"Lock")}</div>`).join("")}${$l(e.ids)}`:p=`<div class="totals">${Object.entries({wins:"Zafer",combos:"Kombo",center:"Merkez (sn)",laps:"Tam tur",parries:"Altın kalkan",evades:"Kaçış",critical:"Kritik",breaks:"Parçalama"}).map(([x,S])=>`<span>${S}<b>${Math.floor(n.totals[x]||0)}</b></span>`).join("")}</div>
 <p>Kariyer istatistikleri · Son 20 düello</p>${n.log.map(x=>`<div class="history"><b data-w="${Number(x.result)}">${["Yenilgi","Berabere","Zafer"][x.result+1]}</b><div>${a(x.bot)} · ${a(x.arena)}<small>${a(x.mode)} · ${a(x.reason)}</small></div><span>${Number(x.duration)} sn<small>${a(x.date)}</small></span></div>`).join("")||"<p>İlk maçını tamamladığında geçmişin burada görünecek.</p>"}`;return _+p}function Rf(n={}){const e={};for(const[i,r]of In.entries())for(const s of r.keys()){const a=Aa(n?.levels,i,s);Number.isInteger(a)&&a>1&&a<=fa&&(e[i+"-"+s]=a)}const t=i=>Number.isSafeInteger(i)&&i>0?i:0;return{points:t(n?.points),rounds:t(n?.rounds),wins:t(n?.wins),levels:e}}function Cf(n,e){if(!e.result||e.paid)return 0;const t=e.result.winner,i=t===1?100:t===0?70:50;return n.points+=i,n.rounds++,t===1&&n.wins++,e.paid=!0,i}function Pf(n,e,t){if(!In[e]?.[t])return!1;const i=Aa(n.levels,e,t),r=wa[i-1];return i>=fa||n.points<r?!1:(n.points-=r,n.levels[e+"-"+t]=i+1,!0)}const Lf=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];const Df=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const If=[["path",{d:"M12 7v6"}],["path",{d:"M15 10H9"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];const Uf=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];const Nf=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const kf=[["path",{d:"M20 6 9 17l-5-5"}]];const Ff=[["path",{d:"m15 18-6-6 6-6"}]];const zf=[["path",{d:"m9 18 6-6-6-6"}]];const Of=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];const Bf=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];const Hf=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const Vf=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]];const Gf=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const Wf=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];const $f=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];const Xf=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16"}]];const Yf=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const Kf=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const qf=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];const Zf=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const jf=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const Jf=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];const Qf=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const ed=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];const td=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const nd=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const id=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const rd=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const sd=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const ad=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];const od=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const ld=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const cd=[["path",{d:"m13 19 6-6"}],["path",{d:"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5"}],["path",{d:"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586"}],["path",{d:"m16 16 4 4"}],["path",{d:"m19 21 2-2"}],["path",{d:"m5 14 4 4"}],["path",{d:"m5 21-2-2"}],["path",{d:"M7.5 16.5 4 20"}]];const ud=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];const hd=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const fd=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];const dd=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const pd=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const md=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const gd=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const vd=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];const _d=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const xd=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const Xl="180",Md=0,Ec=1,yd=2,rh=1,Sd=2,Wn=3,gi=0,$t=1,Bt=2,hi=0,Ni=1,xr=2,Tc=3,wc=4,bd=5,Pi=100,Ed=101,Td=102,wd=103,Ad=104,Rd=200,Cd=201,Pd=202,Ld=203,ko=204,Fo=205,Dd=206,Id=207,Ud=208,Nd=209,kd=210,Fd=211,zd=212,Od=213,Bd=214,zo=0,Oo=1,Bo=2,Mr=3,Ho=4,Vo=5,Go=6,Wo=7,sh=0,Hd=1,Vd=2,fi=0,Gd=1,Wd=2,$d=3,Xd=4,Yd=5,Kd=6,qd=7,ah=300,yr=301,Sr=302,pa=303,$o=304,La=306,Xo=1e3,Di=1001,Yo=1002,Qt=1003,Zd=1004,Ms=1005,wn=1006,Va=1007,Ii=1008,Un=1009,oh=1010,lh=1011,es=1012,Yl=1013,Fi=1014,xn=1015,ps=1016,Kl=1017,ql=1018,ts=1020,ch=35902,uh=35899,hh=1021,fh=1022,un=1023,ns=1026,is=1027,Zl=1028,jl=1029,dh=1030,Jl=1031,Ql=1033,ia=33776,ra=33777,sa=33778,aa=33779,Ko=35840,qo=35841,Zo=35842,jo=35843,Jo=36196,Qo=37492,el=37496,tl=37808,nl=37809,il=37810,rl=37811,sl=37812,al=37813,ol=37814,ll=37815,cl=37816,ul=37817,hl=37818,fl=37819,dl=37820,pl=37821,ml=36492,gl=36494,vl=36495,_l=36283,xl=36284,Ml=36285,yl=36286,jd=3200,Jd=3201,ph=0,Qd=1,oi="",Zt="srgb",br="srgb-linear",ma="linear",st="srgb",Gi=7680,Ac=519,ep=512,tp=513,np=514,mh=515,ip=516,rp=517,sp=518,ap=519,Sl=35044,op=35048,Rc="300 es",An=2e3,ga=2001;class Rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cc=1234567;const Xr=Math.PI/180,rs=180/Math.PI;function Pn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function ec(n,e){return(n%e+e)%e}function lp(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function cp(n,e,t){return n!==e?(t-n)/(e-n):0}function Yr(n,e,t){return(1-t)*n+t*e}function up(n,e,t,i){return Yr(n,e,1-Math.exp(-t*i))}function hp(n,e=1){return e-Math.abs(ec(n,e*2)-e)}function fp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mp(n,e){return n+Math.random()*(e-n)}function gp(n){return n*(.5-Math.random())}function vp(n){n!==void 0&&(Cc=n);let e=Cc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _p(n){return n*Xr}function xp(n){return n*rs}function Mp(n){return(n&n-1)===0&&n!==0}function yp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bp(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),u=a(t/2),h=s((e+i)/2),c=a((e+i)/2),l=s((e-i)/2),f=a((e-i)/2),m=s((i-e)/2),v=a((i-e)/2);switch(r){case"XYX":n.set(o*c,u*l,u*f,o*h);break;case"YZY":n.set(u*f,o*c,u*l,o*h);break;case"ZXZ":n.set(u*l,u*f,o*c,o*h);break;case"XZX":n.set(o*c,u*v,u*m,o*h);break;case"YXY":n.set(u*m,o*c,u*v,o*h);break;case"ZYZ":n.set(u*v,u*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const oa={DEG2RAD:Xr,RAD2DEG:rs,generateUUID:Pn,clamp:qe,euclideanModulo:ec,mapLinear:lp,inverseLerp:cp,lerp:Yr,damp:up,pingpong:hp,smoothstep:fp,smootherstep:dp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:vp,degToRad:_p,radToDeg:xp,isPowerOfTwo:Mp,ceilPowerOfTwo:yp,floorPowerOfTwo:Sp,setQuaternionFromProperEuler:bp,normalize:tt,denormalize:vn};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ms{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let u=i[r+0],h=i[r+1],c=i[r+2],l=i[r+3];const f=s[a+0],m=s[a+1],v=s[a+2],_=s[a+3];if(o===0){e[t+0]=u,e[t+1]=h,e[t+2]=c,e[t+3]=l;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(l!==_||u!==f||h!==m||c!==v){let p=1-o;const d=u*f+h*m+c*v+l*_,x=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const w=Math.sqrt(S),R=Math.atan2(w,d*x);p=Math.sin(p*R)/w,o=Math.sin(o*R)/w}const M=o*x;if(u=u*p+f*M,h=h*p+m*M,c=c*p+v*M,l=l*p+_*M,p===1-o){const w=1/Math.sqrt(u*u+h*h+c*c+l*l);u*=w,h*=w,c*=w,l*=w}}e[t]=u,e[t+1]=h,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],u=i[r+1],h=i[r+2],c=i[r+3],l=s[a],f=s[a+1],m=s[a+2],v=s[a+3];return e[t]=o*v+c*l+u*m-h*f,e[t+1]=u*v+c*f+h*l-o*m,e[t+2]=h*v+c*m+o*f-u*l,e[t+3]=c*v-o*l-u*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,h=o(i/2),c=o(r/2),l=o(s/2),f=u(i/2),m=u(r/2),v=u(s/2);switch(a){case"XYZ":this._x=f*c*l+h*m*v,this._y=h*m*l-f*c*v,this._z=h*c*v+f*m*l,this._w=h*c*l-f*m*v;break;case"YXZ":this._x=f*c*l+h*m*v,this._y=h*m*l-f*c*v,this._z=h*c*v-f*m*l,this._w=h*c*l+f*m*v;break;case"ZXY":this._x=f*c*l-h*m*v,this._y=h*m*l+f*c*v,this._z=h*c*v+f*m*l,this._w=h*c*l-f*m*v;break;case"ZYX":this._x=f*c*l-h*m*v,this._y=h*m*l+f*c*v,this._z=h*c*v-f*m*l,this._w=h*c*l+f*m*v;break;case"YZX":this._x=f*c*l+h*m*v,this._y=h*m*l+f*c*v,this._z=h*c*v-f*m*l,this._w=h*c*l-f*m*v;break;case"XZY":this._x=f*c*l-h*m*v,this._y=h*m*l-f*c*v,this._z=h*c*v+f*m*l,this._w=h*c*l+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],h=t[2],c=t[6],l=t[10],f=i+o+l;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-u)*m,this._y=(s-h)*m,this._z=(a-r)*m}else if(i>o&&i>l){const m=2*Math.sqrt(1+i-o-l);this._w=(c-u)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+h)/m}else if(o>l){const m=2*Math.sqrt(1+o-i-l);this._w=(s-h)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(u+c)/m}else{const m=2*Math.sqrt(1+l-i-o);this._w=(a-r)/m,this._x=(s+h)/m,this._y=(u+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+r*h-s*u,this._y=r*c+a*u+s*o-i*h,this._z=s*c+a*h+i*u-r*o,this._w=a*c-i*o-r*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const u=1-o*o;if(u<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const h=Math.sqrt(u),c=Math.atan2(h,o),l=Math.sin((1-t)*c)/h,f=Math.sin(t*c)/h;return this._w=a*l+this._w*f,this._x=i*l+this._x*f,this._y=r*l+this._y*f,this._z=s*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,h=2*(a*r-o*i),c=2*(o*t-s*r),l=2*(s*i-a*t);return this.x=t+u*h+a*l-o*c,this.y=i+u*c+o*h-s*l,this.z=r+u*l+s*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-i*u,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new k,Pc=new ms;class $e{constructor(e,t,i,r,s,a,o,u,h){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,u,h)}set(e,t,i,r,s,a,o,u,h){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=u,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],u=i[6],h=i[1],c=i[4],l=i[7],f=i[2],m=i[5],v=i[8],_=r[0],p=r[3],d=r[6],x=r[1],S=r[4],M=r[7],w=r[2],R=r[5],b=r[8];return s[0]=a*_+o*x+u*w,s[3]=a*p+o*S+u*R,s[6]=a*d+o*M+u*b,s[1]=h*_+c*x+l*w,s[4]=h*p+c*S+l*R,s[7]=h*d+c*M+l*b,s[2]=f*_+m*x+v*w,s[5]=f*p+m*S+v*R,s[8]=f*d+m*M+v*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*s*c+i*o*u+r*s*h-r*a*u}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],h=e[7],c=e[8],l=c*a-o*h,f=o*u-c*s,m=h*s-a*u,v=t*l+i*f+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=l*_,e[1]=(r*h-c*i)*_,e[2]=(o*i-r*a)*_,e[3]=f*_,e[4]=(c*t-r*u)*_,e[5]=(r*s-o*t)*_,e[6]=m*_,e[7]=(i*u-h*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const u=Math.cos(s),h=Math.sin(s);return this.set(i*u,i*h,-i*(u*a+h*o)+a+e,-r*h,r*u,-r*(-h*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Wa=new $e;function gh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ep(){const n=va("canvas");return n.style.display="block",n}const Lc={};function ss(n){n in Lc||(Lc[n]=!0,console.warn(n))}function Tp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Dc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){const n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===st&&(r.r=Yn(r.r),r.g=Yn(r.g),r.b=Yn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===oi?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:ma,toXYZ:Dc,fromXYZ:Ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:st,toXYZ:Dc,fromXYZ:Ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const Qe=wp();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Wi;class Ap{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wi===void 0&&(Wi=va("canvas")),Wi.width=e.width,Wi.height=e.height;const r=Wi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Wi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=va("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Yn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yn(t[i]/255)*255):t[i]=Yn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rp=0;class tc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push($a(r[a].image)):s.push($a(r[a]))}else s=$a(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function $a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ap.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cp=0;const Xa=new k;class Ut extends Rr{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=Di,r=Di,s=wn,a=Ii,o=un,u=Un,h=Ut.DEFAULT_ANISOTROPY,c=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Pn(),this.name="",this.source=new tc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=u,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xo:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xo:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=ah;Ut.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,i=0,r=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const u=e.elements,h=u[0],c=u[4],l=u[8],f=u[1],m=u[5],v=u[9],_=u[2],p=u[6],d=u[10];if(Math.abs(c-f)<.01&&Math.abs(l-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(l+_)<.1&&Math.abs(v+p)<.1&&Math.abs(h+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(h+1)/2,M=(m+1)/2,w=(d+1)/2,R=(c+f)/4,b=(l+_)/4,P=(v+p)/4;return S>M&&S>w?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=R/i,s=b/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=R/r,s=P/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=b/s,r=P/s),this.set(i,r,s,t),this}let x=Math.sqrt((p-v)*(p-v)+(l-_)*(l-_)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(p-v)/x,this.y=(l-_)/x,this.z=(f-c)/x,this.w=Math.acos((h+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pp extends Rr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Ut(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new tc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends Pp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class vh extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lp extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(s,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ss.subVectors(this.max,Dr),$i.subVectors(e.a,Dr),Xi.subVectors(e.b,Dr),Yi.subVectors(e.c,Dr),Zn.subVectors(Xi,$i),jn.subVectors(Yi,Xi),yi.subVectors($i,Yi);let t=[0,-Zn.z,Zn.y,0,-jn.z,jn.y,0,-yi.z,yi.y,Zn.z,0,-Zn.x,jn.z,0,-jn.x,yi.z,0,-yi.x,-Zn.y,Zn.x,0,-jn.y,jn.x,0,-yi.y,yi.x,0];return!Ya(t,$i,Xi,Yi,Ss)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,$i,Xi,Yi,Ss))?!1:(bs.crossVectors(Zn,jn),t=[bs.x,bs.y,bs.z],Ya(t,$i,Xi,Yi,Ss))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new k,new k,new k,new k,new k,new k,new k,new k],fn=new k,ys=new _i,$i=new k,Xi=new k,Yi=new k,Zn=new k,jn=new k,yi=new k,Dr=new k,Ss=new k,bs=new k,Si=new k;function Ya(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Si.fromArray(n,s);const o=r.x*Math.abs(Si.x)+r.y*Math.abs(Si.y)+r.z*Math.abs(Si.z),u=e.dot(Si),h=t.dot(Si),c=i.dot(Si);if(Math.max(-Math.max(u,h,c),Math.min(u,h,c))>o)return!1}return!0}const Dp=new _i,Ir=new k,Ka=new k;class Cr{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Dp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);const t=Ir.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ir,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Ka)),this.expandByPoint(Ir.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const On=new k,qa=new k,Es=new k,Jn=new k,Za=new k,Ts=new k,ja=new k;class nc{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){qa.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(qa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=Jn.dot(this.direction),u=-Jn.dot(Es),h=Jn.lengthSq(),c=Math.abs(1-a*a);let l,f,m,v;if(c>0)if(l=a*u-o,f=a*o-u,v=s*c,l>=0)if(f>=-v)if(f<=v){const _=1/c;l*=_,f*=_,m=l*(l+a*f+2*o)+f*(a*l+f+2*u)+h}else f=s,l=Math.max(0,-(a*f+o)),m=-l*l+f*(f+2*u)+h;else f=-s,l=Math.max(0,-(a*f+o)),m=-l*l+f*(f+2*u)+h;else f<=-v?(l=Math.max(0,-(-a*s+o)),f=l>0?-s:Math.min(Math.max(-s,-u),s),m=-l*l+f*(f+2*u)+h):f<=v?(l=0,f=Math.min(Math.max(-s,-u),s),m=f*(f+2*u)+h):(l=Math.max(0,-(a*s+o)),f=l>0?s:Math.min(Math.max(-s,-u),s),m=-l*l+f*(f+2*u)+h);else f=a>0?-s:s,l=Math.max(0,-(a*f+o)),m=-l*l+f*(f+2*u)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(qa).addScaledVector(Es,f),m}intersectSphere(e,t){On.subVectors(e.center,this.origin);const i=On.dot(this.direction),r=On.dot(On)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,u=i+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,u;const h=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,r=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,r=(e.min.x-f.x)*h),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),l>=0?(o=(e.min.z-f.z)*l,u=(e.max.z-f.z)*l):(o=(e.max.z-f.z)*l,u=(e.min.z-f.z)*l),i>u||o>r)||((o>i||i!==i)&&(i=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,r,s){Za.subVectors(t,e),Ts.subVectors(i,e),ja.crossVectors(Za,Ts);let a=this.direction.dot(ja),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,e);const u=o*this.direction.dot(Ts.crossVectors(Jn,Ts));if(u<0)return null;const h=o*this.direction.dot(Za.cross(Jn));if(h<0||u+h>a)return null;const c=-o*Jn.dot(ja);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,i,r,s,a,o,u,h,c,l,f,m,v,_,p){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,u,h,c,l,f,m,v,_,p)}set(e,t,i,r,s,a,o,u,h,c,l,f,m,v,_,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=u,d[2]=h,d[6]=c,d[10]=l,d[14]=f,d[3]=m,d[7]=v,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ki.setFromMatrixColumn(e,0).length(),s=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),u=Math.cos(r),h=Math.sin(r),c=Math.cos(s),l=Math.sin(s);if(e.order==="XYZ"){const f=a*c,m=a*l,v=o*c,_=o*l;t[0]=u*c,t[4]=-u*l,t[8]=h,t[1]=m+v*h,t[5]=f-_*h,t[9]=-o*u,t[2]=_-f*h,t[6]=v+m*h,t[10]=a*u}else if(e.order==="YXZ"){const f=u*c,m=u*l,v=h*c,_=h*l;t[0]=f+_*o,t[4]=v*o-m,t[8]=a*h,t[1]=a*l,t[5]=a*c,t[9]=-o,t[2]=m*o-v,t[6]=_+f*o,t[10]=a*u}else if(e.order==="ZXY"){const f=u*c,m=u*l,v=h*c,_=h*l;t[0]=f-_*o,t[4]=-a*l,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*c,t[9]=_-f*o,t[2]=-a*h,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){const f=a*c,m=a*l,v=o*c,_=o*l;t[0]=u*c,t[4]=v*h-m,t[8]=f*h+_,t[1]=u*l,t[5]=_*h+f,t[9]=m*h-v,t[2]=-h,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){const f=a*u,m=a*h,v=o*u,_=o*h;t[0]=u*c,t[4]=_-f*l,t[8]=v*l+m,t[1]=l,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=m*l+v,t[10]=f-_*l}else if(e.order==="XZY"){const f=a*u,m=a*h,v=o*u,_=o*h;t[0]=u*c,t[4]=-l,t[8]=h*c,t[1]=f*l+_,t[5]=a*c,t[9]=m*l-v,t[2]=v*l-m,t[6]=o*c,t[10]=_*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,Up)}lookAt(e,t,i){const r=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Qn.crossVectors(i,Kt),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Qn.crossVectors(i,Kt)),Qn.normalize(),ws.crossVectors(Kt,Qn),r[0]=Qn.x,r[4]=ws.x,r[8]=Kt.x,r[1]=Qn.y,r[5]=ws.y,r[9]=Kt.y,r[2]=Qn.z,r[6]=ws.z,r[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],u=i[8],h=i[12],c=i[1],l=i[5],f=i[9],m=i[13],v=i[2],_=i[6],p=i[10],d=i[14],x=i[3],S=i[7],M=i[11],w=i[15],R=r[0],b=r[4],P=r[8],g=r[12],y=r[1],E=r[5],L=r[9],N=r[13],U=r[2],F=r[6],V=r[10],$=r[14],O=r[3],J=r[7],ce=r[11],ue=r[15];return s[0]=a*R+o*y+u*U+h*O,s[4]=a*b+o*E+u*F+h*J,s[8]=a*P+o*L+u*V+h*ce,s[12]=a*g+o*N+u*$+h*ue,s[1]=c*R+l*y+f*U+m*O,s[5]=c*b+l*E+f*F+m*J,s[9]=c*P+l*L+f*V+m*ce,s[13]=c*g+l*N+f*$+m*ue,s[2]=v*R+_*y+p*U+d*O,s[6]=v*b+_*E+p*F+d*J,s[10]=v*P+_*L+p*V+d*ce,s[14]=v*g+_*N+p*$+d*ue,s[3]=x*R+S*y+M*U+w*O,s[7]=x*b+S*E+M*F+w*J,s[11]=x*P+S*L+M*V+w*ce,s[15]=x*g+S*N+M*$+w*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],h=e[13],c=e[2],l=e[6],f=e[10],m=e[14],v=e[3],_=e[7],p=e[11],d=e[15];return v*(+s*u*l-r*h*l-s*o*f+i*h*f+r*o*m-i*u*m)+_*(+t*u*m-t*h*f+s*a*f-r*a*m+r*h*c-s*u*c)+p*(+t*h*l-t*o*m-s*a*l+i*a*m+s*o*c-i*h*c)+d*(-r*o*c-t*u*l+t*o*f+r*a*l-i*a*f+i*u*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],h=e[7],c=e[8],l=e[9],f=e[10],m=e[11],v=e[12],_=e[13],p=e[14],d=e[15],x=l*p*h-_*f*h+_*u*m-o*p*m-l*u*d+o*f*d,S=v*f*h-c*p*h-v*u*m+a*p*m+c*u*d-a*f*d,M=c*_*h-v*l*h+v*o*m-a*_*m-c*o*d+a*l*d,w=v*l*u-c*_*u-v*o*f+a*_*f+c*o*p-a*l*p,R=t*x+i*S+r*M+s*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/R;return e[0]=x*b,e[1]=(_*f*s-l*p*s-_*r*m+i*p*m+l*r*d-i*f*d)*b,e[2]=(o*p*s-_*u*s+_*r*h-i*p*h-o*r*d+i*u*d)*b,e[3]=(l*u*s-o*f*s-l*r*h+i*f*h+o*r*m-i*u*m)*b,e[4]=S*b,e[5]=(c*p*s-v*f*s+v*r*m-t*p*m-c*r*d+t*f*d)*b,e[6]=(v*u*s-a*p*s-v*r*h+t*p*h+a*r*d-t*u*d)*b,e[7]=(a*f*s-c*u*s+c*r*h-t*f*h-a*r*m+t*u*m)*b,e[8]=M*b,e[9]=(v*l*s-c*_*s-v*i*m+t*_*m+c*i*d-t*l*d)*b,e[10]=(a*_*s-v*o*s+v*i*h-t*_*h-a*i*d+t*o*d)*b,e[11]=(c*o*s-a*l*s-c*i*h+t*l*h+a*i*m-t*o*m)*b,e[12]=w*b,e[13]=(c*_*r-v*l*r+v*i*f-t*_*f-c*i*p+t*l*p)*b,e[14]=(v*o*r-a*_*r-v*i*u+t*_*u+a*i*p-t*o*p)*b,e[15]=(a*l*r-c*o*r+c*i*u-t*l*u-a*i*f+t*o*f)*b,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,u=e.z,h=s*a,c=s*o;return this.set(h*a+i,h*o-r*u,h*u+r*o,0,h*o+r*u,c*o+i,c*u-r*a,0,h*u-r*o,c*u+r*a,s*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,h=s+s,c=a+a,l=o+o,f=s*h,m=s*c,v=s*l,_=a*c,p=a*l,d=o*l,x=u*h,S=u*c,M=u*l,w=i.x,R=i.y,b=i.z;return r[0]=(1-(_+d))*w,r[1]=(m+M)*w,r[2]=(v-S)*w,r[3]=0,r[4]=(m-M)*R,r[5]=(1-(f+d))*R,r[6]=(p+x)*R,r[7]=0,r[8]=(v+S)*b,r[9]=(p-x)*b,r[10]=(1-(f+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ki.set(r[0],r[1],r[2]).length();const a=Ki.set(r[4],r[5],r[6]).length(),o=Ki.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],dn.copy(this);const h=1/s,c=1/a,l=1/o;return dn.elements[0]*=h,dn.elements[1]*=h,dn.elements[2]*=h,dn.elements[4]*=c,dn.elements[5]*=c,dn.elements[6]*=c,dn.elements[8]*=l,dn.elements[9]*=l,dn.elements[10]*=l,t.setFromRotationMatrix(dn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=An,u=!1){const h=this.elements,c=2*s/(t-e),l=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r);let v,_;if(u)v=s/(a-s),_=a*s/(a-s);else if(o===An)v=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===ga)v=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=l,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=An,u=!1){const h=this.elements,c=2/(t-e),l=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r);let v,_;if(u)v=1/(a-s),_=a/(a-s);else if(o===An)v=-2/(a-s),_=-(a+s)/(a-s);else if(o===ga)v=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=l,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ki=new k,dn=new nt,Ip=new k(0,0,0),Up=new k(1,1,1),Qn=new k,ws=new k,Kt=new k,Uc=new nt,Nc=new ms;class Nn{constructor(e=0,t=0,i=0,r=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],h=r[5],c=r[9],l=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Np=0;const kc=new k,qi=new ms,Bn=new nt,As=new k,Ur=new k,kp=new k,Fp=new ms,Fc=new k(1,0,0),zc=new k(0,1,0),Oc=new k(0,0,1),Bc={type:"added"},zp={type:"removed"},Zi={type:"childadded",child:null},Ja={type:"childremoved",child:null};class St extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new k,t=new Nn,i=new ms,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new $e}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Fc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?As.copy(e):As.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ur,As,this.up):Bn.lookAt(As,Ur,this.up),this.quaternion.setFromRotationMatrix(Bn),r&&(Bn.extractRotation(r.matrixWorld),qi.setFromRotationMatrix(Bn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zp),Ja.child=e,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let h=0,c=u.length;h<c;h++){const l=u[h];s(e.shapes,l)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,h=this.material.length;u<h;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){const o=a(e.geometries),u=a(e.materials),h=a(e.textures),c=a(e.images),l=a(e.shapes),f=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),u.length>0&&(i.materials=u),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const u=[];for(const h in o){const c=o[h];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}St.DEFAULT_UP=new k(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new k,Hn=new k,Qa=new k,Vn=new k,ji=new k,Ji=new k,Hc=new k,eo=new k,to=new k,no=new k,io=new xt,ro=new xt,so=new xt;class ln{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pn.subVectors(e,t),r.cross(pn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pn.subVectors(r,t),Hn.subVectors(i,t),Qa.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(Hn),u=pn.dot(Qa),h=Hn.dot(Hn),c=Hn.dot(Qa),l=a*h-o*o;if(l===0)return s.set(0,0,0),null;const f=1/l,m=(h*u-o*c)*f,v=(a*c-o*u)*f;return s.set(1-m-v,v,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,i,r,s,a,o,u){return this.getBarycoord(e,t,i,r,Vn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Vn.x),u.addScaledVector(a,Vn.y),u.addScaledVector(o,Vn.z),u)}static getInterpolatedAttribute(e,t,i,r,s,a){return io.setScalar(0),ro.setScalar(0),so.setScalar(0),io.fromBufferAttribute(e,t),ro.fromBufferAttribute(e,i),so.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(io,s.x),a.addScaledVector(ro,s.y),a.addScaledVector(so,s.z),a}static isFrontFacing(e,t,i,r){return pn.subVectors(i,t),Hn.subVectors(e,t),pn.cross(Hn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),pn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ln.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ji.subVectors(r,i),Ji.subVectors(s,i),eo.subVectors(e,i);const u=ji.dot(eo),h=Ji.dot(eo);if(u<=0&&h<=0)return t.copy(i);to.subVectors(e,r);const c=ji.dot(to),l=Ji.dot(to);if(c>=0&&l<=c)return t.copy(r);const f=u*l-c*h;if(f<=0&&u>=0&&c<=0)return a=u/(u-c),t.copy(i).addScaledVector(ji,a);no.subVectors(e,s);const m=ji.dot(no),v=Ji.dot(no);if(v>=0&&m<=v)return t.copy(s);const _=m*h-u*v;if(_<=0&&h>=0&&v<=0)return o=h/(h-v),t.copy(i).addScaledVector(Ji,o);const p=c*v-m*l;if(p<=0&&l-c>=0&&m-v>=0)return Hc.subVectors(s,r),o=(l-c)/(l-c+(m-v)),t.copy(r).addScaledVector(Hc,o);const d=1/(p+_+f);return a=_*d,o=f*d,t.copy(i).addScaledVector(ji,a).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function ao(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=ec(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ao(a,s,e+1/3),this.g=ao(a,s,e),this.b=ao(a,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=_h[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Qe.workingToColorSpace(It.copy(this),e),Math.round(qe(It.r*255,0,255))*65536+Math.round(qe(It.g*255,0,255))*256+Math.round(qe(It.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(It.copy(this),t);const i=It.r,r=It.g,s=It.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let u,h;const c=(o+a)/2;if(o===a)u=0,h=0;else{const l=a-o;switch(h=c<=.5?l/(a+o):l/(2-a-o),a){case i:u=(r-s)/l+(r<s?6:0);break;case r:u=(s-i)/l+2;break;case s:u=(i-r)/l+4;break}u/=6}return e.h=u,e.s=h,e.l=c,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Zt){Qe.workingToColorSpace(It.copy(this),e);const t=It.r,i=It.g,r=It.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(Rs);const i=Yr(ei.h,Rs.h,t),r=Yr(ei.s,Rs.s,t),s=Yr(ei.l,Rs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Ye;Ye.NAMES=_h;let Op=0;class Bi extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Ni,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Fo,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ko&&(i.blendSrc=this.blendSrc),this.blendDst!==Fo&&(i.blendDst=this.blendDst),this.blendEquation!==Pi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const u=s[o];delete u.metadata,a.push(u)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ht extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new k,Cs=new _e;let Bp=0;class Ct{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sl,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXY(t,Cs.x,Cs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array),s=tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sl&&(e.usage=this.usage),e}}class xh extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Mh extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class it extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Hp=0;const an=new nt,oo=new St,Qi=new k,qt=new _i,Nr=new _i,At=new k;class Mt extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gh(e)?Mh:xh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,i){return an.makeTranslation(e,t,i),this.applyMatrix4(an),this}scale(e,t,i){return an.makeScale(e,t,i),this.applyMatrix4(an),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(qt.min,Nr.min),qt.expandByPoint(At),At.addVectors(qt.max,Nr.max),qt.expandByPoint(At)):(qt.expandByPoint(Nr.min),qt.expandByPoint(Nr.max))}qt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],u=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)At.fromBufferAttribute(o,h),u&&(Qi.fromBufferAttribute(e,h),At.add(Qi)),r=Math.max(r,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],u=[];for(let P=0;P<i.count;P++)o[P]=new k,u[P]=new k;const h=new k,c=new k,l=new k,f=new _e,m=new _e,v=new _e,_=new k,p=new k;function d(P,g,y){h.fromBufferAttribute(i,P),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,g),v.fromBufferAttribute(s,y),c.sub(h),l.sub(h),m.sub(f),v.sub(f);const E=1/(m.x*v.y-v.x*m.y);isFinite(E)&&(_.copy(c).multiplyScalar(v.y).addScaledVector(l,-m.y).multiplyScalar(E),p.copy(l).multiplyScalar(m.x).addScaledVector(c,-v.x).multiplyScalar(E),o[P].add(_),o[g].add(_),o[y].add(_),u[P].add(p),u[g].add(p),u[y].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,g=x.length;P<g;++P){const y=x[P],E=y.start,L=y.count;for(let N=E,U=E+L;N<U;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const S=new k,M=new k,w=new k,R=new k;function b(P){w.fromBufferAttribute(r,P),R.copy(w);const g=o[P];S.copy(g),S.sub(w.multiplyScalar(w.dot(g))).normalize(),M.crossVectors(R,g);const E=M.dot(u[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,E)}for(let P=0,g=x.length;P<g;++P){const y=x[P],E=y.start,L=y.count;for(let N=E,U=E+L;N<U;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new k,s=new k,a=new k,o=new k,u=new k,h=new k,c=new k,l=new k;if(e)for(let f=0,m=e.count;f<m;f+=3){const v=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),c.subVectors(a,s),l.subVectors(r,s),c.cross(l),o.fromBufferAttribute(i,v),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,p),o.add(c),u.add(c),h.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,u.x,u.y,u.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,s),l.subVectors(r,s),c.cross(l),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,u){const h=o.array,c=o.itemSize,l=o.normalized,f=new h.constructor(u.length*c);let m=0,v=0;for(let _=0,p=u.length;_<p;_++){o.isInterleavedBufferAttribute?m=u[_]*o.data.stride+o.offset:m=u[_]*c;for(let d=0;d<c;d++)f[v++]=h[m++]}return new Ct(f,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,i=this.index.array,r=this.attributes;for(const o in r){const u=r[o],h=e(u,i);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const u=[],h=s[o];for(let c=0,l=h.length;c<l;c++){const f=h[c],m=e(f,i);u.push(m)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,u=a.length;o<u;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const u in i){const h=i[u];e.data.attributes[u]=h.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const h=this.morphAttributes[u],c=[];for(let l=0,f=h.length;l<f;l++){const m=h[l];c.push(m.toJSON(e.data))}c.length>0&&(r[u]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const h in r){const c=r[h];this.setAttribute(h,c.clone(t))}const s=e.morphAttributes;for(const h in s){const c=[],l=s[h];for(let f=0,m=l.length;f<m;f++)c.push(l[f].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,c=a.length;h<c;h++){const l=a[h];this.addGroup(l.start,l.count,l.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vc=new nt,bi=new nc,Ps=new Cr,Gc=new k,Ls=new k,Ds=new k,Is=new k,lo=new k,Us=new k,Wc=new k,Ns=new k;class ht extends St{constructor(e=new Mt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Us.set(0,0,0);for(let u=0,h=s.length;u<h;u++){const c=o[u],l=s[u];c!==0&&(lo.fromBufferAttribute(l,e),a?Us.addScaledVector(lo,c):Us.addScaledVector(lo.sub(t),c))}t.add(Us)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(s),bi.copy(e.ray).recast(e.near),!(Ps.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Ps,Gc)===null||bi.origin.distanceToSquared(Gc)>(e.far-e.near)**2))&&(Vc.copy(s).invert(),bi.copy(e.ray).applyMatrix4(Vc),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,l=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const p=f[v],d=a[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,w=S;M<w;M+=3){const R=o.getX(M),b=o.getX(M+1),P=o.getX(M+2);r=ks(this,d,e,i,h,c,l,R,b,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=v,d=_;p<d;p+=3){const x=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);r=ks(this,a,e,i,h,c,l,x,S,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const p=f[v],d=a[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(u.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,w=S;M<w;M+=3){const R=M,b=M+1,P=M+2;r=ks(this,d,e,i,h,c,l,R,b,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(u.count,m.start+m.count);for(let p=v,d=_;p<d;p+=3){const x=p,S=p+1,M=p+2;r=ks(this,a,e,i,h,c,l,x,S,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Vp(n,e,t,i,r,s,a,o){let u;if(e.side===$t?u=i.intersectTriangle(a,s,r,!0,o):u=i.intersectTriangle(r,s,a,e.side===gi,o),u===null)return null;Ns.copy(o),Ns.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Ns);return h<t.near||h>t.far?null:{distance:h,point:Ns.clone(),object:n}}function ks(n,e,t,i,r,s,a,o,u,h){n.getVertexPosition(o,Ls),n.getVertexPosition(u,Ds),n.getVertexPosition(h,Is);const c=Vp(n,e,t,i,Ls,Ds,Is,Wc);if(c){const l=new k;ln.getBarycoord(Wc,Ls,Ds,Is,l),r&&(c.uv=ln.getInterpolatedAttribute(r,o,u,h,l,new _e)),s&&(c.uv1=ln.getInterpolatedAttribute(s,o,u,h,l,new _e)),a&&(c.normal=ln.getInterpolatedAttribute(a,o,u,h,l,new k),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:u,c:h,normal:new k,materialIndex:0};ln.getNormal(Ls,Ds,Is,f.normal),c.face=f,c.barycoord=l}return c}class Jt extends Mt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const u=[],h=[],c=[],l=[];let f=0,m=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2));function v(_,p,d,x,S,M,w,R,b,P,g){const y=M/b,E=w/P,L=M/2,N=w/2,U=R/2,F=b+1,V=P+1;let $=0,O=0;const J=new k;for(let ce=0;ce<V;ce++){const ue=ce*E-N;for(let Ee=0;Ee<F;Ee++){const pe=Ee*y-L;J[_]=pe*x,J[p]=ue*S,J[d]=U,h.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[d]=R>0?1:-1,c.push(J.x,J.y,J.z),l.push(Ee/b),l.push(1-ce/P),$+=1}}for(let ce=0;ce<P;ce++)for(let ue=0;ue<b;ue++){const Ee=f+ue+F*ce,pe=f+ue+F*(ce+1),Fe=f+(ue+1)+F*(ce+1),Te=f+(ue+1)+F*ce;u.push(Ee,pe,Te),u.push(pe,Fe,Te),O+=6}o.addGroup(m,O,g),m+=O,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Er(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function zt(n){const e={};for(let t=0;t<n.length;t++){const i=Er(n[t]);for(const r in i)e[r]=i[r]}return e}function Gp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Wp={clone:Er,merge:zt};var $p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=Gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Sh extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new k,$c=new _e,Xc=new _e;class Wt extends Sh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Xc),t.subVectors(Xc,$c)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*i/h,r*=a.width/u,i*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const er=-90,tr=1;class Yp extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wt(er,tr,e,t);r.layers=this.layers,this.add(r);const s=new Wt(er,tr,e,t);s.layers=this.layers,this.add(s);const a=new Wt(er,tr,e,t);a.layers=this.layers,this.add(a);const o=new Wt(er,tr,e,t);o.layers=this.layers,this.add(o);const u=new Wt(er,tr,e,t);u.layers=this.layers,this.add(u);const h=new Wt(er,tr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,u]=t;for(const h of t)this.remove(h);if(e===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,u,h,c]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,u),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(l,f,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class bh extends Ut{constructor(e=[],t=yr,i,r,s,a,o,u,h,c){super(e,t,i,r,s,a,o,u,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kp extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Jt(5,5,5),s=new vi({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:hi});s.uniforms.tEquirect.value=t;const a=new ht(r,s),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=wn),new Yp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Pt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qp={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),d=this._getHandJoint(h,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const c=h.joints["index-finger-tip"],l=h.joints["thumb-tip"],f=c.position.distanceTo(l.position),m=.02,v=.005;h.inputState.pinching&&f>m+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class bl extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kt=new k;class _a{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array),s=tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Eh extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let nr;const kr=new k,ir=new k,rr=new k,sr=new _e,Fr=new _e,Th=new nt,Fs=new k,zr=new k,zs=new k,Yc=new _e,uo=new _e,Kc=new _e;class jp extends St{constructor(e=new Eh){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new Mt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zp(t,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new _a(i,3,0,!1)),nr.setAttribute("uv",new _a(i,2,3,!1))}this.geometry=nr,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),Th.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-rr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Os(Fs.set(-.5,-.5,0),rr,a,ir,r,s),Os(zr.set(.5,-.5,0),rr,a,ir,r,s),Os(zs.set(.5,.5,0),rr,a,ir,r,s),Yc.set(0,0),uo.set(1,0),Kc.set(1,1);let o=e.ray.intersectTriangle(Fs,zr,zs,!1,kr);if(o===null&&(Os(zr.set(-.5,.5,0),rr,a,ir,r,s),uo.set(0,1),o=e.ray.intersectTriangle(Fs,zs,zr,!1,kr),o===null))return;const u=e.ray.origin.distanceTo(kr);u<e.near||u>e.far||t.push({distance:u,point:kr.clone(),uv:ln.getInterpolation(kr,Fs,zr,zs,Yc,uo,Kc,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Os(n,e,t,i,r,s){sr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Fr.x=s*sr.x-r*sr.y,Fr.y=r*sr.x+s*sr.y):Fr.copy(sr),n.copy(e),n.x+=Fr.x,n.y+=Fr.y,n.applyMatrix4(Th)}class wh extends Ut{constructor(e=null,t=1,i=1,r,s,a,o,u,h=Qt,c=Qt,l,f){super(null,a,o,u,h,c,r,s,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qc extends Ct{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ar=new nt,Zc=new nt,Bs=[],jc=new _i,Jp=new nt,Or=new ht,Br=new Cr;class xa extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Jp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),jc.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(jc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),Br.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(i),e.ray.intersectsSphere(Br)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ar),Zc.multiplyMatrices(i,ar),Or.matrixWorld=Zc,Or.raycast(e,Bs);for(let a=0,o=Bs.length;a<o;a++){const u=Bs[a];u.instanceId=s,u.object=this,t.push(u)}Bs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new wh(new Float32Array(r*this.count),r,this.count,Zl,xn));const s=this.morphTexture.source.data.data;let a=0;for(let h=0;h<i.length;h++)a+=i[h];const o=this.geometry.morphTargetsRelative?1:1-a,u=r*e;s[u]=o,s.set(i,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ho=new k,Qp=new k,em=new $e;class si{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ho.subVectors(i,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ho),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||em.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new Cr,tm=new _e(.5,.5),Hs=new k;class rc{constructor(e=new si,t=new si,i=new si,r=new si,s=new si,a=new si){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=An,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],u=s[2],h=s[3],c=s[4],l=s[5],f=s[6],m=s[7],v=s[8],_=s[9],p=s[10],d=s[11],x=s[12],S=s[13],M=s[14],w=s[15];if(r[0].setComponents(h-a,m-c,d-v,w-x).normalize(),r[1].setComponents(h+a,m+c,d+v,w+x).normalize(),r[2].setComponents(h+o,m+l,d+_,w+S).normalize(),r[3].setComponents(h-o,m-l,d-_,w-S).normalize(),i)r[4].setComponents(u,f,p,M).normalize(),r[5].setComponents(h-u,m-f,d-p,w-M).normalize();else if(r[4].setComponents(h-u,m-f,d-p,w-M).normalize(),t===An)r[5].setComponents(h+u,m+f,d+p,w+M).normalize();else if(t===ga)r[5].setComponents(u,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);const t=tm.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Hs.x=r.normal.x>0?e.max.x:e.min.x,Hs.y=r.normal.y>0?e.max.y:e.min.y,Hs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Da extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ma=new k,ya=new k,Jc=new nt,Hr=new nc,Vs=new Cr,fo=new k,Qc=new k;class nm extends St{constructor(e=new Mt,t=new Da){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ma.fromBufferAttribute(t,r-1),ya.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ma.distanceTo(ya);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere),Vs.applyMatrix4(r),Vs.radius+=s,e.ray.intersectsSphere(Vs)===!1)return;Jc.copy(r).invert(),Hr.copy(e.ray).applyMatrix4(Jc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,h=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const m=Math.max(0,a.start),v=Math.min(c.count,a.start+a.count);for(let _=m,p=v-1;_<p;_+=h){const d=c.getX(_),x=c.getX(_+1),S=Gs(this,e,Hr,u,d,x,_);S&&t.push(S)}if(this.isLineLoop){const _=c.getX(v-1),p=c.getX(m),d=Gs(this,e,Hr,u,_,p,v-1);d&&t.push(d)}}else{const m=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=m,p=v-1;_<p;_+=h){const d=Gs(this,e,Hr,u,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){const _=Gs(this,e,Hr,u,v-1,m,v-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Gs(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Ma.fromBufferAttribute(o,r),ya.fromBufferAttribute(o,s),t.distanceSqToSegment(Ma,ya,fo,Qc)>i)return;fo.applyMatrix4(n.matrixWorld);const h=e.ray.origin.distanceTo(fo);if(!(h<e.near||h>e.far))return{distance:h,point:Qc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const eu=new k,tu=new k;class sc extends nm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)eu.fromBufferAttribute(t,r),tu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+eu.distanceTo(tu);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ah extends Ut{constructor(e,t,i,r,s,a,o,u,h){super(e,t,i,r,s,a,o,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rh extends Ut{constructor(e,t,i=Fi,r,s,a,o=Qt,u=Qt,h,c=ns,l=1){if(c!==ns&&c!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:l};super(f,r,s,a,o,u,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ch extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Sa extends Mt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],u=[],h=new k,c=new _e;a.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const m=i+l/t*r;h.x=e*Math.cos(m),h.y=e*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/e+1)/2,c.y=(a[f+1]/e+1)/2,u.push(c.x,c.y)}for(let l=1;l<=t;l++)s.push(l,l+1,0);this.setIndex(s),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gs extends Mt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};const h=this;r=Math.floor(r),s=Math.floor(s);const c=[],l=[],f=[],m=[];let v=0;const _=[],p=i/2;let d=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(m,2));function x(){const M=new k,w=new k;let R=0;const b=(t-e)/i;for(let P=0;P<=s;P++){const g=[],y=P/s,E=y*(t-e)+e;for(let L=0;L<=r;L++){const N=L/r,U=N*u+o,F=Math.sin(U),V=Math.cos(U);w.x=E*F,w.y=-y*i+p,w.z=E*V,l.push(w.x,w.y,w.z),M.set(F,b,V).normalize(),f.push(M.x,M.y,M.z),m.push(N,1-y),g.push(v++)}_.push(g)}for(let P=0;P<r;P++)for(let g=0;g<s;g++){const y=_[g][P],E=_[g+1][P],L=_[g+1][P+1],N=_[g][P+1];(e>0||g!==0)&&(c.push(y,E,N),R+=3),(t>0||g!==s-1)&&(c.push(E,L,N),R+=3)}h.addGroup(d,R,0),d+=R}function S(M){const w=v,R=new _e,b=new k;let P=0;const g=M===!0?e:t,y=M===!0?1:-1;for(let L=1;L<=r;L++)l.push(0,p*y,0),f.push(0,y,0),m.push(.5,.5),v++;const E=v;for(let L=0;L<=r;L++){const U=L/r*u+o,F=Math.cos(U),V=Math.sin(U);b.x=g*V,b.y=p*y,b.z=g*F,l.push(b.x,b.y,b.z),f.push(0,y,0),R.x=F*.5+.5,R.y=V*.5*y+.5,m.push(R.x,R.y),v++}for(let L=0;L<r;L++){const N=w+L,U=E+L;M===!0?c.push(U,U+1,N):c.push(U+1,U,N),P+=3}h.addGroup(d,P,M===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ia extends Mt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),h(i),c(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const S=new k,M=new k,w=new k;for(let R=0;R<t.length;R+=3)m(t[R+0],S),m(t[R+1],M),m(t[R+2],w),u(S,M,w,x)}function u(x,S,M,w){const R=w+1,b=[];for(let P=0;P<=R;P++){b[P]=[];const g=x.clone().lerp(M,P/R),y=S.clone().lerp(M,P/R),E=R-P;for(let L=0;L<=E;L++)L===0&&P===R?b[P][L]=g:b[P][L]=g.clone().lerp(y,L/E)}for(let P=0;P<R;P++)for(let g=0;g<2*(R-P)-1;g++){const y=Math.floor(g/2);g%2===0?(f(b[P][y+1]),f(b[P+1][y]),f(b[P][y])):(f(b[P][y+1]),f(b[P+1][y+1]),f(b[P+1][y]))}}function h(x){const S=new k;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(x),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function c(){const x=new k;for(let S=0;S<s.length;S+=3){x.x=s[S+0],x.y=s[S+1],x.z=s[S+2];const M=p(x)/2/Math.PI+.5,w=d(x)/Math.PI+.5;a.push(M,1-w)}v(),l()}function l(){for(let x=0;x<a.length;x+=6){const S=a[x+0],M=a[x+2],w=a[x+4],R=Math.max(S,M,w),b=Math.min(S,M,w);R>.9&&b<.1&&(S<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function m(x,S){const M=x*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function v(){const x=new k,S=new k,M=new k,w=new k,R=new _e,b=new _e,P=new _e;for(let g=0,y=0;g<s.length;g+=9,y+=6){x.set(s[g+0],s[g+1],s[g+2]),S.set(s[g+3],s[g+4],s[g+5]),M.set(s[g+6],s[g+7],s[g+8]),R.set(a[y+0],a[y+1]),b.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),w.copy(x).add(S).add(M).divideScalar(3);const E=p(w);_(R,y+0,x,E),_(b,y+2,S,E),_(P,y+4,M,E)}}function _(x,S,M,w){w<0&&x.x===1&&(a[S]=x.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.vertices,e.indices,e.radius,e.details)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,u=s-1,h;for(;o<=u;)if(r=Math.floor(o+(u-o)/2),h=i[r]-a,h<0)o=r+1;else if(h>0)u=r-1;else{u=r;break}if(r=u,i[r]===a)return r/(s-1);const c=i[r],f=i[r+1]-c,m=(a-c)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),u=t||(a.isVector2?new _e:new k);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new k,r=[],s=[],a=[],o=new k,u=new nt;for(let m=0;m<=e;m++){const v=m/e;r[m]=this.getTangentAt(v,new k)}s[0]=new k,a[0]=new k;let h=Number.MAX_VALUE;const c=Math.abs(r[0].x),l=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=h&&(h=c,i.set(1,0,0)),l<=h&&(h=l,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(qe(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(u.makeRotationAxis(o,v))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(qe(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let v=1;v<=e;v++)s[v].applyMatrix4(u.makeRotationAxis(r[v],m*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ac extends kn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new _e){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let u=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=u-this.aX,m=h-this.aY;u=f*c-m*l+this.aX,h=f*l+m*c+this.aY}return i.set(u,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class im extends ac{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function oc(){let n=0,e=0,t=0,i=0;function r(s,a,o,u){n=s,e=o,t=-3*s+3*a-2*o-u,i=2*s-2*a+o+u}return{initCatmullRom:function(s,a,o,u,h){r(a,o,h*(o-s),h*(u-a))},initNonuniformCatmullRom:function(s,a,o,u,h,c,l){let f=(a-s)/h-(o-s)/(h+c)+(o-a)/c,m=(o-a)/c-(u-a)/(c+l)+(u-o)/l;f*=c,m*=c,r(a,o,f,m)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const Ws=new k,po=new oc,mo=new oc,go=new oc;class rm extends kn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:u===0&&o===s-1&&(o=s-2,u=1);let h,c;this.closed||o>0?h=r[(o-1)%s]:(Ws.subVectors(r[0],r[1]).add(r[0]),h=Ws);const l=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(Ws.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Ws),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(h.distanceToSquared(l),m),_=Math.pow(l.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(c),m);_<1e-4&&(_=1),v<1e-4&&(v=_),p<1e-4&&(p=_),po.initNonuniformCatmullRom(h.x,l.x,f.x,c.x,v,_,p),mo.initNonuniformCatmullRom(h.y,l.y,f.y,c.y,v,_,p),go.initNonuniformCatmullRom(h.z,l.z,f.z,c.z,v,_,p)}else this.curveType==="catmullrom"&&(po.initCatmullRom(h.x,l.x,f.x,c.x,this.tension),mo.initCatmullRom(h.y,l.y,f.y,c.y,this.tension),go.initCatmullRom(h.z,l.z,f.z,c.z,this.tension));return i.set(po.calc(u),mo.calc(u),go.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function nu(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,u=n*o;return(2*t-2*i+s+a)*u+(-3*t+3*i-2*s-a)*o+s*n+t}function sm(n,e){const t=1-n;return t*t*e}function am(n,e){return 2*(1-n)*n*e}function om(n,e){return n*n*e}function Kr(n,e,t,i){return sm(n,e)+am(n,t)+om(n,i)}function lm(n,e){const t=1-n;return t*t*t*e}function cm(n,e){const t=1-n;return 3*t*t*n*e}function um(n,e){return 3*(1-n)*n*n*e}function hm(n,e){return n*n*n*e}function qr(n,e,t,i,r){return lm(n,e)+cm(n,t)+um(n,i)+hm(n,r)}class Ph extends kn{constructor(e=new _e,t=new _e,i=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new _e){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(qr(e,r.x,s.x,a.x,o.x),qr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fm extends kn{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(qr(e,r.x,s.x,a.x,o.x),qr(e,r.y,s.y,a.y,o.y),qr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lh extends kn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dm extends kn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dh extends kn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Kr(e,r.x,s.x,a.x),Kr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pm extends kn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Kr(e,r.x,s.x,a.x),Kr(e,r.y,s.y,a.y),Kr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ih extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,u=r[a===0?a:a-1],h=r[a],c=r[a>r.length-2?r.length-1:a+1],l=r[a>r.length-3?r.length-1:a+2];return i.set(nu(o,u.x,h.x,c.x,l.x),nu(o,u.y,h.y,c.y,l.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new _e().fromArray(r))}return this}}var El=Object.freeze({__proto__:null,ArcCurve:im,CatmullRomCurve3:rm,CubicBezierCurve:Ph,CubicBezierCurve3:fm,EllipseCurve:ac,LineCurve:Lh,LineCurve3:dm,QuadraticBezierCurve:Dh,QuadraticBezierCurve3:pm,SplineCurve:Ih});class mm extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],u=o.getLength(),h=u===0?0:1-a/u;return o.getPointAt(h,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let h=0;h<u.length;h++){const c=u[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new El[r.type]().fromJSON(r))}return this}}class iu extends mm{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Lh(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Dh(this.currentPoint.clone(),new _e(e,t),new _e(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Ph(this.currentPoint.clone(),new _e(e,t),new _e(i,r),new _e(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Ih(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,u){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,r,s,a,o,u),this}absellipse(e,t,i,r,s,a,o,u){const h=new ac(e,t,i,r,s,a,o,u);if(this.curves.length>0){const l=h.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Uh extends iu{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new iu().fromJSON(r))}return this}}function gm(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Nh(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,u,h;if(i&&(s=ym(n,e,s,t)),n.length>80*t){o=1/0,u=1/0;let c=-1/0,l=-1/0;for(let f=t;f<r;f+=t){const m=n[f],v=n[f+1];m<o&&(o=m),v<u&&(u=v),m>c&&(c=m),v>l&&(l=v)}h=Math.max(c-o,l-u),h=h!==0?32767/h:0}return as(s,a,t,o,u,h,0),a}function Nh(n,e,t,i,r){let s;if(r===Dm(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=ru(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=ru(a/i|0,n[a],n[a+1],s);return s&&Tr(s,s.next)&&(ls(s),s=s.next),s}function Oi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Tr(t,t.next)||mt(t.prev,t,t.next)===0)){if(ls(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function as(n,e,t,i,r,s,a){if(!n)return;!a&&s&&wm(n,i,r,s);let o=n;for(;n.prev!==n.next;){const u=n.prev,h=n.next;if(s?_m(n,i,r,s):vm(n)){e.push(u.i,n.i,h.i),ls(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=xm(Oi(n),e),as(n,e,t,i,r,s,2)):a===2&&Mm(n,e,t,i,r,s):as(Oi(n),e,t,i,r,s,1);break}}}function vm(n){const e=n.prev,t=n,i=n.next;if(mt(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,u=t.y,h=i.y,c=Math.min(r,s,a),l=Math.min(o,u,h),f=Math.max(r,s,a),m=Math.max(o,u,h);let v=i.next;for(;v!==e;){if(v.x>=c&&v.x<=f&&v.y>=l&&v.y<=m&&Gr(r,o,s,u,a,h,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function _m(n,e,t,i){const r=n.prev,s=n,a=n.next;if(mt(r,s,a)>=0)return!1;const o=r.x,u=s.x,h=a.x,c=r.y,l=s.y,f=a.y,m=Math.min(o,u,h),v=Math.min(c,l,f),_=Math.max(o,u,h),p=Math.max(c,l,f),d=Tl(m,v,e,t,i),x=Tl(_,p,e,t,i);let S=n.prevZ,M=n.nextZ;for(;S&&S.z>=d&&M&&M.z<=x;){if(S.x>=m&&S.x<=_&&S.y>=v&&S.y<=p&&S!==r&&S!==a&&Gr(o,c,u,l,h,f,S.x,S.y)&&mt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=m&&M.x<=_&&M.y>=v&&M.y<=p&&M!==r&&M!==a&&Gr(o,c,u,l,h,f,M.x,M.y)&&mt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=d;){if(S.x>=m&&S.x<=_&&S.y>=v&&S.y<=p&&S!==r&&S!==a&&Gr(o,c,u,l,h,f,S.x,S.y)&&mt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=x;){if(M.x>=m&&M.x<=_&&M.y>=v&&M.y<=p&&M!==r&&M!==a&&Gr(o,c,u,l,h,f,M.x,M.y)&&mt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xm(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Tr(i,r)&&Fh(i,t,t.next,r)&&os(i,r)&&os(r,i)&&(e.push(i.i,t.i,r.i),ls(t),ls(t.next),t=n=r),t=t.next}while(t!==n);return Oi(t)}function Mm(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cm(a,o)){let u=zh(a,o);a=Oi(a,a.next),u=Oi(u,u.next),as(a,e,t,i,r,s,0),as(u,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function ym(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,u=s<a-1?e[s+1]*i:n.length,h=Nh(n,o,u,i,!1);h===h.next&&(h.steiner=!0),r.push(Rm(h))}r.sort(Sm);for(let s=0;s<r.length;s++)t=bm(r[s],t);return t}function Sm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function bm(n,e){const t=Em(n,e);if(!t)return e;const i=zh(t,n);return Oi(i,i.next),Oi(t,t.next)}function Em(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(Tr(n,t))return t;do{if(Tr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const l=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=i&&l>s&&(s=l,a=t.x<t.next.x?t:t.next,l===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,u=a.x,h=a.y;let c=1/0;t=a;do{if(i>=t.x&&t.x>=u&&i!==t.x&&kh(r<h?i:s,r,u,h,r<h?s:i,r,t.x,t.y)){const l=Math.abs(r-t.y)/(i-t.x);os(t,n)&&(l<c||l===c&&(t.x>a.x||t.x===a.x&&Tm(a,t)))&&(a=t,c=l)}t=t.next}while(t!==o);return a}function Tm(n,e){return mt(n.prev,n,e.prev)<0&&mt(e.next,n,n.next)<0}function wm(n,e,t,i){let r=n;do r.z===0&&(r.z=Tl(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Am(r)}function Am(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let u=t;for(;o>0||u>0&&a;)o!==0&&(u===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,u--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Tl(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Rm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function kh(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Gr(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&kh(n,e,t,i,r,s,a,o)}function Cm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Pm(n,e)&&(os(n,e)&&os(e,n)&&Lm(n,e)&&(mt(n.prev,n,e.prev)||mt(n,e.prev,e))||Tr(n,e)&&mt(n.prev,n,n.next)>0&&mt(e.prev,e,e.next)>0)}function mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Tr(n,e){return n.x===e.x&&n.y===e.y}function Fh(n,e,t,i){const r=Xs(mt(n,e,t)),s=Xs(mt(n,e,i)),a=Xs(mt(t,i,n)),o=Xs(mt(t,i,e));return!!(r!==s&&a!==o||r===0&&$s(n,t,e)||s===0&&$s(n,i,e)||a===0&&$s(t,n,i)||o===0&&$s(t,e,i))}function $s(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xs(n){return n>0?1:n<0?-1:0}function Pm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Fh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function os(n,e){return mt(n.prev,n,n.next)<0?mt(n,e,n.next)>=0&&mt(n,n.prev,e)>=0:mt(n,e,n.prev)<0||mt(n,n.next,e)<0}function Lm(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zh(n,e){const t=wl(n.i,n.x,n.y),i=wl(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ru(n,e,t,i){const r=wl(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ls(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dm(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class Im{static triangulate(e,t,i=2){return gm(e,t,i)}}class ur{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ur.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];su(e),au(i,e);let a=e.length;t.forEach(su);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,au(i,t[u]);const o=Im.triangulate(i,r);for(let u=0;u<o.length;u+=3)s.push(o.slice(u,u+3));return s}}function su(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function au(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class lc extends Mt{constructor(e=new Uh([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,u=e.length;o<u;o++){const h=e[o];a(h)}this.setAttribute("position",new it(r,3)),this.setAttribute("uv",new it(s,2)),this.computeVertexNormals();function a(o){const u=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Um;let S,M=!1,w,R,b,P;d&&(S=d.getSpacedPoints(c),M=!0,f=!1,w=d.computeFrenetFrames(c,!1),R=new k,b=new k,P=new k),f||(p=0,m=0,v=0,_=0);const g=o.extractPoints(h);let y=g.shape;const E=g.holes;if(!ur.isClockWise(y)){y=y.reverse();for(let ae=0,se=E.length;ae<se;ae++){const ie=E[ae];ur.isClockWise(ie)&&(E[ae]=ie.reverse())}}function N(ae){const ie=10000000000000001e-36;let ne=ae[0];for(let ge=1;ge<=ae.length;ge++){const W=ge%ae.length,re=ae[W],Ne=re.x-ne.x,ke=re.y-ne.y,C=Ne*Ne+ke*ke,T=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(ne.x),Math.abs(ne.y)),G=ie*T*T;if(C<=G){ae.splice(W,1),ge--;continue}ne=re}}N(y),E.forEach(N);const U=E.length,F=y;for(let ae=0;ae<U;ae++){const se=E[ae];y=y.concat(se)}function V(ae,se,ie){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(se,ie)}const $=y.length;function O(ae,se,ie){let ne,ge,W;const re=ae.x-se.x,Ne=ae.y-se.y,ke=ie.x-ae.x,C=ie.y-ae.y,T=re*re+Ne*Ne,G=re*C-Ne*ke;if(Math.abs(G)>Number.EPSILON){const q=Math.sqrt(T),le=Math.sqrt(ke*ke+C*C),ee=se.x-Ne/q,Pe=se.y+re/q,I=ie.x-C/le,Y=ie.y+ke/le,Q=((I-ee)*C-(Y-Pe)*ke)/(re*C-Ne*ke);ne=ee+re*Q-ae.x,ge=Pe+Ne*Q-ae.y;const X=ne*ne+ge*ge;if(X<=2)return new _e(ne,ge);W=Math.sqrt(X/2)}else{let q=!1;re>Number.EPSILON?ke>Number.EPSILON&&(q=!0):re<-Number.EPSILON?ke<-Number.EPSILON&&(q=!0):Math.sign(Ne)===Math.sign(C)&&(q=!0),q?(ne=-Ne,ge=re,W=Math.sqrt(T)):(ne=re,ge=Ne,W=Math.sqrt(T/2))}return new _e(ne/W,ge/W)}const J=[];for(let ae=0,se=F.length,ie=se-1,ne=ae+1;ae<se;ae++,ie++,ne++)ie===se&&(ie=0),ne===se&&(ne=0),J[ae]=O(F[ae],F[ie],F[ne]);const ce=[];let ue,Ee=J.concat();for(let ae=0,se=U;ae<se;ae++){const ie=E[ae];ue=[];for(let ne=0,ge=ie.length,W=ge-1,re=ne+1;ne<ge;ne++,W++,re++)W===ge&&(W=0),re===ge&&(re=0),ue[ne]=O(ie[ne],ie[W],ie[re]);ce.push(ue),Ee=Ee.concat(ue)}let pe;if(p===0)pe=ur.triangulateShape(F,E);else{const ae=[],se=[];for(let ie=0;ie<p;ie++){const ne=ie/p,ge=m*Math.cos(ne*Math.PI/2),W=v*Math.sin(ne*Math.PI/2)+_;for(let re=0,Ne=F.length;re<Ne;re++){const ke=V(F[re],J[re],W);ve(ke.x,ke.y,-ge),ne===0&&ae.push(ke)}for(let re=0,Ne=U;re<Ne;re++){const ke=E[re];ue=ce[re];const C=[];for(let T=0,G=ke.length;T<G;T++){const q=V(ke[T],ue[T],W);ve(q.x,q.y,-ge),ne===0&&C.push(q)}ne===0&&se.push(C)}}pe=ur.triangulateShape(ae,se)}const Fe=pe.length,Te=v+_;for(let ae=0;ae<$;ae++){const se=f?V(y[ae],Ee[ae],Te):y[ae];M?(b.copy(w.normals[0]).multiplyScalar(se.x),R.copy(w.binormals[0]).multiplyScalar(se.y),P.copy(S[0]).add(b).add(R),ve(P.x,P.y,P.z)):ve(se.x,se.y,0)}for(let ae=1;ae<=c;ae++)for(let se=0;se<$;se++){const ie=f?V(y[se],Ee[se],Te):y[se];M?(b.copy(w.normals[ae]).multiplyScalar(ie.x),R.copy(w.binormals[ae]).multiplyScalar(ie.y),P.copy(S[ae]).add(b).add(R),ve(P.x,P.y,P.z)):ve(ie.x,ie.y,l/c*ae)}for(let ae=p-1;ae>=0;ae--){const se=ae/p,ie=m*Math.cos(se*Math.PI/2),ne=v*Math.sin(se*Math.PI/2)+_;for(let ge=0,W=F.length;ge<W;ge++){const re=V(F[ge],J[ge],ne);ve(re.x,re.y,l+ie)}for(let ge=0,W=E.length;ge<W;ge++){const re=E[ge];ue=ce[ge];for(let Ne=0,ke=re.length;Ne<ke;Ne++){const C=V(re[Ne],ue[Ne],ne);M?ve(C.x,C.y+S[c-1].y,S[c-1].x+ie):ve(C.x,C.y,l+ie)}}}j(),te();function j(){const ae=r.length/3;if(f){let se=0,ie=$*se;for(let ne=0;ne<Fe;ne++){const ge=pe[ne];Me(ge[2]+ie,ge[1]+ie,ge[0]+ie)}se=c+p*2,ie=$*se;for(let ne=0;ne<Fe;ne++){const ge=pe[ne];Me(ge[0]+ie,ge[1]+ie,ge[2]+ie)}}else{for(let se=0;se<Fe;se++){const ie=pe[se];Me(ie[2],ie[1],ie[0])}for(let se=0;se<Fe;se++){const ie=pe[se];Me(ie[0]+$*c,ie[1]+$*c,ie[2]+$*c)}}i.addGroup(ae,r.length/3-ae,0)}function te(){const ae=r.length/3;let se=0;Se(F,se),se+=F.length;for(let ie=0,ne=E.length;ie<ne;ie++){const ge=E[ie];Se(ge,se),se+=ge.length}i.addGroup(ae,r.length/3-ae,1)}function Se(ae,se){let ie=ae.length;for(;--ie>=0;){const ne=ie;let ge=ie-1;ge<0&&(ge=ae.length-1);for(let W=0,re=c+p*2;W<re;W++){const Ne=$*W,ke=$*(W+1),C=se+ne+Ne,T=se+ge+Ne,G=se+ge+ke,q=se+ne+ke;Ue(C,T,G,q)}}}function ve(ae,se,ie){u.push(ae),u.push(se),u.push(ie)}function Me(ae,se,ie){Ge(ae),Ge(se),Ge(ie);const ne=r.length/3,ge=x.generateTopUV(i,r,ne-3,ne-2,ne-1);D(ge[0]),D(ge[1]),D(ge[2])}function Ue(ae,se,ie,ne){Ge(ae),Ge(se),Ge(ne),Ge(se),Ge(ie),Ge(ne);const ge=r.length/3,W=x.generateSideWallUV(i,r,ge-6,ge-3,ge-2,ge-1);D(W[0]),D(W[1]),D(W[3]),D(W[1]),D(W[2]),D(W[3])}function Ge(ae){r.push(u[ae*3+0]),r.push(u[ae*3+1]),r.push(u[ae*3+2])}function D(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Nm(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new El[r.type]().fromJSON(r)),new lc(i,e.options)}}const Um={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],u=e[i*3+1],h=e[r*3],c=e[r*3+1];return[new _e(s,a),new _e(o,u),new _e(h,c)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],u=e[t*3+2],h=e[i*3],c=e[i*3+1],l=e[i*3+2],f=e[r*3],m=e[r*3+1],v=e[r*3+2],_=e[s*3],p=e[s*3+1],d=e[s*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new _e(a,1-u),new _e(h,1-l),new _e(f,1-v),new _e(_,1-d)]:[new _e(o,1-u),new _e(c,1-l),new _e(m,1-v),new _e(p,1-d)]}};function Nm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class cc extends Ia{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cc(e.radius,e.detail)}}class vs extends Ia{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vs(e.radius,e.detail)}}class Ua extends Mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),u=Math.floor(r),h=o+1,c=u+1,l=e/o,f=t/u,m=[],v=[],_=[],p=[];for(let d=0;d<c;d++){const x=d*f-a;for(let S=0;S<h;S++){const M=S*l-s;v.push(M,-x,0),_.push(0,0,1),p.push(S/o),p.push(1-d/u)}}for(let d=0;d<u;d++)for(let x=0;x<o;x++){const S=x+h*d,M=x+h*(d+1),w=x+1+h*(d+1),R=x+1+h*d;m.push(S,M,R),m.push(M,w,R)}this.setIndex(m),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ln extends Mt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],u=[],h=[],c=[];let l=e;const f=(t-e)/r,m=new k,v=new _e;for(let _=0;_<=r;_++){for(let p=0;p<=i;p++){const d=s+p/i*a;m.x=l*Math.cos(d),m.y=l*Math.sin(d),u.push(m.x,m.y,m.z),h.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,c.push(v.x,v.y)}l+=f}for(let _=0;_<r;_++){const p=_*(i+1);for(let d=0;d<i;d++){const x=d+p,S=x,M=x+i+1,w=x+i+2,R=x+1;o.push(S,M,R),o.push(M,w,R)}}this.setIndex(o),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Na extends Mt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const u=Math.min(a+o,Math.PI);let h=0;const c=[],l=new k,f=new k,m=[],v=[],_=[],p=[];for(let d=0;d<=i;d++){const x=[],S=d/i;let M=0;d===0&&a===0?M=.5/t:d===i&&u===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){const R=w/t;l.x=-e*Math.cos(r+R*s)*Math.sin(a+S*o),l.y=e*Math.cos(a+S*o),l.z=e*Math.sin(r+R*s)*Math.sin(a+S*o),v.push(l.x,l.y,l.z),f.copy(l).normalize(),_.push(f.x,f.y,f.z),p.push(R+M,1-S),x.push(h++)}c.push(x)}for(let d=0;d<i;d++)for(let x=0;x<t;x++){const S=c[d][x+1],M=c[d][x],w=c[d+1][x],R=c[d+1][x+1];(d!==0||a>0)&&m.push(S,M,R),(d!==i-1||u<Math.PI)&&m.push(M,w,R)}this.setIndex(m),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uc extends Mt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],u=[],h=[],c=new k,l=new k,f=new k;for(let m=0;m<=i;m++)for(let v=0;v<=r;v++){const _=v/r*s,p=m/i*Math.PI*2;l.x=(e+t*Math.cos(p))*Math.cos(_),l.y=(e+t*Math.cos(p))*Math.sin(_),l.z=t*Math.sin(p),o.push(l.x,l.y,l.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(l,c).normalize(),u.push(f.x,f.y,f.z),h.push(v/r),h.push(m/i)}for(let m=1;m<=i;m++)for(let v=1;v<=r;v++){const _=(r+1)*m+v-1,p=(r+1)*(m-1)+v-1,d=(r+1)*(m-1)+v,x=(r+1)*m+v;a.push(_,p,x),a.push(p,d,x)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class hc extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class km extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fm extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Oh extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class zm extends Oh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const vo=new nt,ou=new k,lu=new k;class Om{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rc,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(ou),lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lu),t.updateMatrixWorld(),vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ka extends Sh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,u=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Bm extends Om{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hm extends Oh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Bm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Vm extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const cu=new nt;class Gm{constructor(e,t,i=0,r=1/0){this.ray=new nc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cu),this}intersectObject(e,t=!0,i=[]){return Al(e,this,i,t),i.sort(uu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Al(e[r],this,i,t);return i.sort(uu),i}}function uu(n,e){return n.distance-e.distance}function Al(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)Al(s[a],e,t,!0)}}function hu(n,e,t,i){const r=Wm(i);switch(t){case hh:return n*e;case Zl:return n*e/r.components*r.byteLength;case jl:return n*e/r.components*r.byteLength;case dh:return n*e*2/r.components*r.byteLength;case Jl:return n*e*2/r.components*r.byteLength;case fh:return n*e*3/r.components*r.byteLength;case un:return n*e*4/r.components*r.byteLength;case Ql:return n*e*4/r.components*r.byteLength;case ia:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qo:case jo:return Math.max(n,16)*Math.max(e,8)/4;case Ko:case Zo:return Math.max(n,8)*Math.max(e,8)/2;case Jo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ml:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wm(n){switch(n){case Un:case oh:return{byteLength:1,components:1};case es:case lh:case ps:return{byteLength:2,components:1};case Kl:case ql:return{byteLength:2,components:4};case Fi:case Yl:case xn:return{byteLength:4,components:1};case ch:case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xl);function Bh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function $m(n){const e=new WeakMap;function t(o,u){const h=o.array,c=o.usage,l=h.byteLength,f=n.createBuffer();n.bindBuffer(u,f),n.bufferData(u,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:l}}function i(o,u,h){const c=u.array,l=u.updateRanges;if(n.bindBuffer(h,o),l.length===0)n.bufferSubData(h,0,c);else{l.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<l.length;m++){const v=l[f],_=l[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,l[f]=_)}l.length=f+1;for(let m=0,v=l.length;m<v;m++){const _=l[m];n.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=e.get(o);u&&(n.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,u));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,u),h.version=o.version}}return{get:r,remove:s,update:a}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,s0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,a0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,m0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,g0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,v0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,z0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,W0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ev=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,av=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,uv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_v=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:Xm,alphahash_pars_fragment:Ym,alphamap_fragment:Km,alphamap_pars_fragment:qm,alphatest_fragment:Zm,alphatest_pars_fragment:jm,aomap_fragment:Jm,aomap_pars_fragment:Qm,batching_pars_vertex:e0,batching_vertex:t0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:r0,iridescence_fragment:s0,bumpmap_pars_fragment:a0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:u0,color_fragment:h0,color_pars_fragment:f0,color_pars_vertex:d0,color_vertex:p0,common:m0,cube_uv_reflection_fragment:g0,defaultnormal_vertex:v0,displacementmap_pars_vertex:_0,displacementmap_vertex:x0,emissivemap_fragment:M0,emissivemap_pars_fragment:y0,colorspace_fragment:S0,colorspace_pars_fragment:b0,envmap_fragment:E0,envmap_common_pars_fragment:T0,envmap_pars_fragment:w0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:z0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:P0,fog_fragment:L0,fog_pars_fragment:D0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:U0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:k0,lights_pars_begin:F0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:H0,lights_phong_pars_fragment:V0,lights_physical_fragment:G0,lights_physical_pars_fragment:W0,lights_fragment_begin:$0,lights_fragment_maps:X0,lights_fragment_end:Y0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:j0,map_fragment:J0,map_pars_fragment:Q0,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:rg,morphcolor_vertex:sg,morphnormal_vertex:ag,morphtarget_pars_vertex:og,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:ug,normal_pars_fragment:hg,normal_pars_vertex:fg,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:_g,opaque_fragment:xg,packing:Mg,premultiplied_alpha_fragment:yg,project_vertex:Sg,dithering_fragment:bg,dithering_pars_fragment:Eg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Pg,skinbase_vertex:Lg,skinning_pars_vertex:Dg,skinning_vertex:Ig,skinnormal_vertex:Ug,specularmap_fragment:Ng,specularmap_pars_fragment:kg,tonemapping_fragment:Fg,tonemapping_pars_fragment:zg,transmission_fragment:Og,transmission_pars_fragment:Bg,uv_pars_fragment:Hg,uv_pars_vertex:Vg,uv_vertex:Gg,worldpos_vertex:Wg,background_vert:$g,background_frag:Xg,backgroundCube_vert:Yg,backgroundCube_frag:Kg,cube_vert:qg,cube_frag:Zg,depth_vert:jg,depth_frag:Jg,distanceRGBA_vert:Qg,distanceRGBA_frag:ev,equirect_vert:tv,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:rv,meshbasic_vert:sv,meshbasic_frag:av,meshlambert_vert:ov,meshlambert_frag:lv,meshmatcap_vert:cv,meshmatcap_frag:uv,meshnormal_vert:hv,meshnormal_frag:fv,meshphong_vert:dv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:gv,meshtoon_vert:vv,meshtoon_frag:_v,points_vert:xv,points_frag:Mv,shadow_vert:yv,shadow_frag:Sv,sprite_vert:bv,sprite_frag:Ev},be={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},En={basic:{uniforms:zt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:zt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:zt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:zt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:zt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:zt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:zt([be.points,be.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:zt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:zt([be.common,be.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:zt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:zt([be.sprite,be.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:zt([be.common,be.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:zt([be.lights,be.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};En.physical={uniforms:zt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Ys={r:0,b:0,g:0},Ti=new Nn,Tv=new nt;function wv(n,e,t,i,r,s,a){const o=new Ye(0);let u=s===!0?0:1,h,c,l=null,f=0,m=null;function v(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function _(S){let M=!1;const w=v(S);w===null?d(o,u):w&&w.isColor&&(d(w,1),M=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(S,M){const w=v(M);w&&(w.isCubeTexture||w.mapping===La)?(c===void 0&&(c=new ht(new Jt(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Er(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ti.copy(M.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(Ti)),c.material.toneMapped=Qe.getTransfer(w.colorSpace)!==st,(l!==w||f!==w.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,l=w,f=w.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new ht(new Ua(2,2),new vi({name:"BackgroundMaterial",uniforms:Er(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Qe.getTransfer(w.colorSpace)!==st,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(l!==w||f!==w.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,l=w,f=w.version,m=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function d(S,M){S.getRGB(Ys,yh(n)),i.buffers.color.setClear(Ys.r,Ys.g,Ys.b,M,a)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),u=M,d(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(S){u=S,d(o,u)},render:_,addToRenderList:p,dispose:x}}function Av(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(y,E,L,N,U){let F=!1;const V=l(N,L,E);s!==V&&(s=V,h(s.object)),F=m(y,N,L,U),F&&v(y,N,L,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(y,E,L,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function u(){return n.createVertexArray()}function h(y){return n.bindVertexArray(y)}function c(y){return n.deleteVertexArray(y)}function l(y,E,L){const N=L.wireframe===!0;let U=i[y.id];U===void 0&&(U={},i[y.id]=U);let F=U[E.id];F===void 0&&(F={},U[E.id]=F);let V=F[N];return V===void 0&&(V=f(u()),F[N]=V),V}function f(y){const E=[],L=[],N=[];for(let U=0;U<t;U++)E[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:N,object:y,attributes:{},index:null}}function m(y,E,L,N){const U=s.attributes,F=E.attributes;let V=0;const $=L.getAttributes();for(const O in $)if($[O].location>=0){const ce=U[O];let ue=F[O];if(ue===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),ce===void 0||ce.attribute!==ue||ue&&ce.data!==ue.data)return!0;V++}return s.attributesNum!==V||s.index!==N}function v(y,E,L,N){const U={},F=E.attributes;let V=0;const $=L.getAttributes();for(const O in $)if($[O].location>=0){let ce=F[O];ce===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor));const ue={};ue.attribute=ce,ce&&ce.data&&(ue.data=ce.data),U[O]=ue,V++}s.attributes=U,s.attributesNum=V,s.index=N}function _(){const y=s.newAttributes;for(let E=0,L=y.length;E<L;E++)y[E]=0}function p(y){d(y,0)}function d(y,E){const L=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;L[y]=1,N[y]===0&&(n.enableVertexAttribArray(y),N[y]=1),U[y]!==E&&(n.vertexAttribDivisor(y,E),U[y]=E)}function x(){const y=s.newAttributes,E=s.enabledAttributes;for(let L=0,N=E.length;L<N;L++)E[L]!==y[L]&&(n.disableVertexAttribArray(L),E[L]=0)}function S(y,E,L,N,U,F,V){V===!0?n.vertexAttribIPointer(y,E,L,U,F):n.vertexAttribPointer(y,E,L,N,U,F)}function M(y,E,L,N){_();const U=N.attributes,F=L.getAttributes(),V=E.defaultAttributeValues;for(const $ in F){const O=F[$];if(O.location>=0){let J=U[$];if(J===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const ce=J.normalized,ue=J.itemSize,Ee=e.get(J);if(Ee===void 0)continue;const pe=Ee.buffer,Fe=Ee.type,Te=Ee.bytesPerElement,j=Fe===n.INT||Fe===n.UNSIGNED_INT||J.gpuType===Yl;if(J.isInterleavedBufferAttribute){const te=J.data,Se=te.stride,ve=J.offset;if(te.isInstancedInterleavedBuffer){for(let Me=0;Me<O.locationSize;Me++)d(O.location+Me,te.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<O.locationSize;Me++)p(O.location+Me);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Me=0;Me<O.locationSize;Me++)S(O.location+Me,ue/O.locationSize,Fe,ce,Se*Te,(ve+ue/O.locationSize*Me)*Te,j)}else{if(J.isInstancedBufferAttribute){for(let te=0;te<O.locationSize;te++)d(O.location+te,J.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let te=0;te<O.locationSize;te++)p(O.location+te);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let te=0;te<O.locationSize;te++)S(O.location+te,ue/O.locationSize,Fe,ce,ue*Te,ue/O.locationSize*te*Te,j)}}else if(V!==void 0){const ce=V[$];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(O.location,ce);break;case 3:n.vertexAttrib3fv(O.location,ce);break;case 4:n.vertexAttrib4fv(O.location,ce);break;default:n.vertexAttrib1fv(O.location,ce)}}}}x()}function w(){P();for(const y in i){const E=i[y];for(const L in E){const N=E[L];for(const U in N)c(N[U].object),delete N[U];delete E[L]}delete i[y]}}function R(y){if(i[y.id]===void 0)return;const E=i[y.id];for(const L in E){const N=E[L];for(const U in N)c(N[U].object),delete N[U];delete E[L]}delete i[y.id]}function b(y){for(const E in i){const L=i[E];if(L[y.id]===void 0)continue;const N=L[y.id];for(const U in N)c(N[U].object),delete N[U];delete L[y.id]}}function P(){g(),a=!0,s!==r&&(s=r,h(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:g,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Rv(n,e,t){let i;function r(h){i=h}function s(h,c){n.drawArrays(i,h,c),t.update(c,i,1)}function a(h,c,l){l!==0&&(n.drawArraysInstanced(i,h,c,l),t.update(c,i,l))}function o(h,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,l);let m=0;for(let v=0;v<l;v++)m+=c[v];t.update(m,i,1)}function u(h,c,l,f){if(l===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<h.length;v++)a(h[v],c[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,f,0,l);let v=0;for(let _=0;_<l;_++)v+=c[_]*f[_];t.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function Cv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==un&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const P=b===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Un&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==xn&&!P)}function u(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=u(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const l=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:w,maxSamples:R}}function Pv(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new si,o=new $e,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const m=l.length!==0||f||i!==0||r;return r=f,i=l.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,f){t=c(l,f,0)},this.setState=function(l,f,m){const v=l.clippingPlanes,_=l.clipIntersection,p=l.clipShadows,d=n.get(l);if(!r||v===null||v.length===0||s&&!p)s?c(null):h();else{const x=s?0:i,S=x*4;let M=d.clippingState||null;u.value=M,M=c(v,f,S,m);for(let w=0;w!==S;++w)M[w]=t[w];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(l,f,m,v){const _=l!==null?l.length:0;let p=null;if(_!==0){if(p=u.value,v!==!0||p===null){const d=m+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,M=m;S!==_;++S,M+=4)a.copy(l[S]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}u.value=p,u.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Lv(n){let e=new WeakMap;function t(a,o){return o===pa?a.mapping=yr:o===$o&&(a.mapping=Sr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===pa||o===$o)if(e.has(a)){const u=e.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const h=new Kp(u.height);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const hr=4,fu=[.125,.215,.35,.446,.526,.582],Li=20,_o=new ka,du=new Ye;let xo=null,Mo=0,yo=0,So=!1;const Ci=(1+Math.sqrt(5))/2,or=1/Ci,pu=[new k(-Ci,or,0),new k(Ci,or,0),new k(-or,0,Ci),new k(or,0,Ci),new k(0,Ci,-or),new k(0,Ci,or),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Dv=new k;class Rl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Dv}=s;xo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,i,r,u,o),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xo,Mo,yo),this._renderer.xr.enabled=So,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:ps,format:un,colorSpace:br,depthBuffer:!1},r=mu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iv(s)),this._blurMaterial=Uv(s,e,t)}return r}_compileMaterial(e){const t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,_o)}_sceneToCubeUV(e,t,i,r,s){const u=new Wt(90,1,t,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,m=l.toneMapping;l.getClearColor(du),l.toneMapping=fi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));const _=new Ht({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),p=new ht(new Jt,_);let d=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,d=!0):(_.color.copy(du),d=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(u.up.set(0,h[S],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+c[S],s.y,s.z)):M===1?(u.up.set(0,0,h[S]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+c[S],s.z)):(u.up.set(0,h[S],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+c[S]));const w=this._cubeSize;Ks(r,M*w,S>2?w:0,w,w),l.setRenderTarget(r),d&&l.render(p,u),l.render(e,u)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=m,l.autoClear=f,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===yr||e.mapping===Sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const u=this._cubeSize;Ks(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(a,_o)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=pu[(r-s-1)%pu.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const u=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,l=new ht(this._lodPlanes[r],h),f=h.uniforms,m=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Li-1),_=s/v,p=isFinite(s)?1+Math.floor(c*_):Li;p>Li&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Li}`);const d=[];let x=0;for(let b=0;b<Li;++b){const P=b/_,g=Math.exp(-P*P/2);d.push(g),b===0?x+=g:b<p&&(x+=2*g)}for(let b=0;b<d.length;b++)d[b]=d[b]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=v,f.mipInt.value=S-i;const M=this._sizeLods[r],w=3*M*(r>S-hr?r-S+hr:0),R=4*(this._cubeSize-M);Ks(t,w,R,3*M,2*M),u.setRenderTarget(t),u.render(l,_o)}}function Iv(n){const e=[],t=[],i=[];let r=n;const s=n-hr+1+fu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let u=1/o;a>n-hr?u=fu[a-n+hr-1]:a===0&&(u=0),i.push(u);const h=1/(o-2),c=-h,l=1+h,f=[c,c,l,c,l,l,c,c,l,l,c,l],m=6,v=6,_=3,p=2,d=1,x=new Float32Array(_*v*m),S=new Float32Array(p*v*m),M=new Float32Array(d*v*m);for(let R=0;R<m;R++){const b=R%3*2/3-1,P=R>2?0:-1,g=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];x.set(g,_*v*R),S.set(f,p*v*R);const y=[R,R,R,R,R,R];M.set(y,d*v*R)}const w=new Mt;w.setAttribute("position",new Ct(x,_)),w.setAttribute("uv",new Ct(S,p)),w.setAttribute("faceIndex",new Ct(M,d)),e.push(w),r>hr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function mu(n,e,t){const i=new zi(n,e,t);return i.texture.mapping=La,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ks(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Uv(n,e,t){const i=new Float32Array(Li),r=new k(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function gu(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function vu(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function fc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Nv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const u=o.mapping,h=u===pa||u===$o,c=u===yr||u===Sr;if(h||c){let l=e.get(o);const f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Rl(n)),l=h?t.fromEquirectangular(o,l):t.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),l.texture;if(l!==void 0)return l.texture;{const m=o.image;return h&&m&&m.height>0||c&&m&&r(m)?(t===null&&(t=new Rl(n)),l=h?t.fromEquirectangular(o):t.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),o.addEventListener("dispose",s),l.texture):null}}}return o}function r(o){let u=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&u++;return u===h}function s(o){const u=o.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function kv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ss("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Fv(n,e,t,i){const r={},s=new WeakMap;function a(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(l,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function u(l){const f=l.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function h(l){const f=[],m=l.index,v=l.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let S=0,M=x.length;S<M;S+=3){const w=x[S+0],R=x[S+1],b=x[S+2];f.push(w,R,R,b,b,w)}}else if(v!==void 0){const x=v.array;_=v.version;for(let S=0,M=x.length/3-1;S<M;S+=3){const w=S+0,R=S+1,b=S+2;f.push(w,R,R,b,b,w)}}else return;const p=new(gh(f)?Mh:xh)(f,1);p.version=_;const d=s.get(l);d&&e.remove(d),s.set(l,p)}function c(l){const f=s.get(l);if(f){const m=l.index;m!==null&&f.version<m.version&&h(l)}else h(l);return s.get(l)}return{get:o,update:u,getWireframeAttribute:c}}function zv(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function u(f,m){n.drawElements(i,m,s,f*a),t.update(m,i,1)}function h(f,m,v){v!==0&&(n.drawElementsInstanced(i,m,s,f*a,v),t.update(m,i,v))}function c(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,v);let p=0;for(let d=0;d<v;d++)p+=m[d];t.update(p,i,1)}function l(f,m,v,_){if(v===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)h(f[d]/a,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,_,0,v);let d=0;for(let x=0;x<v;x++)d+=m[x]*_[x];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function Ov(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Bv(n,e,t){const i=new WeakMap,r=new xt;function s(a,o,u){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=c!==void 0?c.length:0;let f=i.get(o);if(f===void 0||f.count!==l){let y=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var m=y;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;v===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let w=o.attributes.position.count*M,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const b=new Float32Array(w*R*4*l),P=new vh(b,w,R,l);P.type=xn,P.needsUpdate=!0;const g=M*4;for(let E=0;E<l;E++){const L=d[E],N=x[E],U=S[E],F=w*R*4*E;for(let V=0;V<L.count;V++){const $=V*g;v===!0&&(r.fromBufferAttribute(L,V),b[F+$+0]=r.x,b[F+$+1]=r.y,b[F+$+2]=r.z,b[F+$+3]=0),_===!0&&(r.fromBufferAttribute(N,V),b[F+$+4]=r.x,b[F+$+5]=r.y,b[F+$+6]=r.z,b[F+$+7]=0),p===!0&&(r.fromBufferAttribute(U,V),b[F+$+8]=r.x,b[F+$+9]=r.y,b[F+$+10]=r.z,b[F+$+11]=U.itemSize===4?r.w:1)}}f={count:l,texture:P,size:new _e(w,R)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let p=0;p<h.length;p++)v+=h[p];const _=o.morphTargetsRelative?1:1-v;u.getUniforms().setValue(n,"morphTargetBaseInfluence",_),u.getUniforms().setValue(n,"morphTargetInfluences",h)}u.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Hv(n,e,t,i){let r=new WeakMap;function s(u){const h=i.render.frame,c=u.geometry,l=e.get(u,c);if(r.get(l)!==h&&(e.update(l),r.set(l,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==h&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return l}function a(){r=new WeakMap}function o(u){const h=u.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}const Hh=new Ut,_u=new Rh(1,1),Vh=new vh,Gh=new Lp,Wh=new bh,xu=[],Mu=[],yu=new Float32Array(16),Su=new Float32Array(9),bu=new Float32Array(4);function Pr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=xu[r];if(s===void 0&&(s=new Float32Array(r),xu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fa(n,e){let t=Mu[e];t===void 0&&(t=new Int32Array(e),Mu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function $v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function Xv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;bu.set(i),n.uniformMatrix2fv(this.addr,!1,bu),wt(t,i)}}function Yv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;Su.set(i),n.uniformMatrix3fv(this.addr,!1,Su),wt(t,i)}}function Kv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;yu.set(i),n.uniformMatrix4fv(this.addr,!1,yu),wt(t,i)}}function qv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function Jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function Qv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function e_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function i_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(_u.compareFunction=mh,s=_u):s=Hh,t.setTexture2D(e||s,r)}function r_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Gh,r)}function s_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Wh,r)}function a_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Vh,r)}function o_(n){switch(n){case 5126:return Vv;case 35664:return Gv;case 35665:return Wv;case 35666:return $v;case 35674:return Xv;case 35675:return Yv;case 35676:return Kv;case 5124:case 35670:return qv;case 35667:case 35671:return Zv;case 35668:case 35672:return jv;case 35669:case 35673:return Jv;case 5125:return Qv;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(n,e){n.uniform1fv(this.addr,e)}function c_(n,e){const t=Pr(e,this.size,2);n.uniform2fv(this.addr,t)}function u_(n,e){const t=Pr(e,this.size,3);n.uniform3fv(this.addr,t)}function h_(n,e){const t=Pr(e,this.size,4);n.uniform4fv(this.addr,t)}function f_(n,e){const t=Pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function d_(n,e){const t=Pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function p_(n,e){const t=Pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function m_(n,e){n.uniform1iv(this.addr,e)}function g_(n,e){n.uniform2iv(this.addr,e)}function v_(n,e){n.uniform3iv(this.addr,e)}function __(n,e){n.uniform4iv(this.addr,e)}function x_(n,e){n.uniform1uiv(this.addr,e)}function M_(n,e){n.uniform2uiv(this.addr,e)}function y_(n,e){n.uniform3uiv(this.addr,e)}function S_(n,e){n.uniform4uiv(this.addr,e)}function b_(n,e,t){const i=this.cache,r=e.length,s=Fa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Hh,s[a])}function E_(n,e,t){const i=this.cache,r=e.length,s=Fa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Gh,s[a])}function T_(n,e,t){const i=this.cache,r=e.length,s=Fa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Wh,s[a])}function w_(n,e,t){const i=this.cache,r=e.length,s=Fa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Vh,s[a])}function A_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return u_;case 35666:return h_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return v_;case 35669:case 35673:return __;case 5125:return x_;case 36294:return M_;case 36295:return y_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return w_}}class R_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=o_(t.type)}}class C_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A_(t.type)}}class P_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function Eu(n,e){n.seq.push(e),n.map[e.id]=e}function L_(n,e,t){const i=n.name,r=i.length;for(bo.lastIndex=0;;){const s=bo.exec(i),a=bo.lastIndex;let o=s[1];const u=s[2]==="]",h=s[3];if(u&&(o=o|0),h===void 0||h==="["&&a+2===r){Eu(t,h===void 0?new R_(o,n,e):new C_(o,n,e));break}else{let l=t.map[o];l===void 0&&(l=new P_(o),Eu(t,l)),t=l}}}class la{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);L_(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],u=i[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Tu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const D_=37297;let I_=0;function U_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const wu=new $e;function N_(n){Qe._getMatrix(wu,Qe.workingColorSpace,n);const e=`mat3( ${wu.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case ma:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Au(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+U_(n.getShaderSource(e),o)}else return s}function k_(n,e){const t=N_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F_(n,e){let t;switch(e){case Gd:t="Linear";break;case Wd:t="Reinhard";break;case $d:t="Cineon";break;case Xd:t="ACESFilmic";break;case Kd:t="AgX";break;case qd:t="Neutral";break;case Yd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qs=new k;function z_(){Qe.getLuminanceCoefficients(qs);const n=qs.x.toFixed(4),e=qs.y.toFixed(4),t=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function B_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function H_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wr(n){return n!==""}function Ru(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(n){return n.replace(V_,W_)}const G_=new Map;function W_(n,e){let t=Xe[e];if(t===void 0){const i=G_.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Cl(t)}const $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(n){return n.replace($_,X_)}function X_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Y_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function K_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case Sr:e="ENVMAP_TYPE_CUBE";break;case La:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(e="ENVMAP_MODE_REFRACTION"),e}function Z_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sh:e="ENVMAP_BLENDING_MULTIPLY";break;case Hd:e="ENVMAP_BLENDING_MIX";break;case Vd:e="ENVMAP_BLENDING_ADD";break}return e}function j_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function J_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const u=Y_(t),h=K_(t),c=q_(t),l=Z_(t),f=j_(t),m=O_(t),v=B_(s),_=r.createProgram();let p,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Wr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Wr).join(`
`),d.length>0&&(d+=`
`)):(p=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),d=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==fi?F_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,k_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Cl(a),a=Ru(a,t),a=Cu(a,t),o=Cl(o),o=Ru(o,t),o=Cu(o,t),a=Pu(a),o=Pu(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=x+p+a,M=x+d+o,w=Tu(r,r.VERTEX_SHADER,S),R=Tu(r,r.FRAGMENT_SHADER,M);r.attachShader(_,w),r.attachShader(_,R),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(E){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",N=r.getShaderInfoLog(w)||"",U=r.getShaderInfoLog(R)||"",F=L.trim(),V=N.trim(),$=U.trim();let O=!0,J=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,R);else{const ce=Au(r,w,"vertex"),ue=Au(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+ce+`
`+ue)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(V===""||$==="")&&(J=!1);J&&(E.diagnostics={runnable:O,programLog:F,vertexShader:{log:V,prefix:p},fragmentShader:{log:$,prefix:d}})}r.deleteShader(w),r.deleteShader(R),P=new la(r,_),g=H_(r,_)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let g;this.getAttributes=function(){return g===void 0&&b(this),g};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,D_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=R,this}let Q_=0;class ex{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new tx(e),t.set(e,i)),i}}class tx{constructor(e){this.id=Q_++,this.code=e,this.usedTimes=0}}function nx(n,e,t,i,r,s,a){const o=new ic,u=new ex,h=new Set,c=[],l=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return h.add(g),g===0?"uv":`uv${g}`}function p(g,y,E,L,N){const U=L.fog,F=N.geometry,V=g.isMeshStandardMaterial?L.environment:null,$=(g.isMeshStandardMaterial?t:e).get(g.envMap||V),O=$&&$.mapping===La?$.image.height:null,J=v[g.type];g.precision!==null&&(m=r.getMaxPrecision(g.precision),m!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",m,"instead."));const ce=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ue=ce!==void 0?ce.length:0;let Ee=0;F.morphAttributes.position!==void 0&&(Ee=1),F.morphAttributes.normal!==void 0&&(Ee=2),F.morphAttributes.color!==void 0&&(Ee=3);let pe,Fe,Te,j;if(J){const et=En[J];pe=et.vertexShader,Fe=et.fragmentShader}else pe=g.vertexShader,Fe=g.fragmentShader,u.update(g),Te=u.getVertexShaderID(g),j=u.getFragmentShaderID(g);const te=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),ve=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,Ue=!!g.map,Ge=!!g.matcap,D=!!$,ae=!!g.aoMap,se=!!g.lightMap,ie=!!g.bumpMap,ne=!!g.normalMap,ge=!!g.displacementMap,W=!!g.emissiveMap,re=!!g.metalnessMap,Ne=!!g.roughnessMap,ke=g.anisotropy>0,C=g.clearcoat>0,T=g.dispersion>0,G=g.iridescence>0,q=g.sheen>0,le=g.transmission>0,ee=ke&&!!g.anisotropyMap,Pe=C&&!!g.clearcoatMap,I=C&&!!g.clearcoatNormalMap,Y=C&&!!g.clearcoatRoughnessMap,Q=G&&!!g.iridescenceMap,X=G&&!!g.iridescenceThicknessMap,he=q&&!!g.sheenColorMap,Re=q&&!!g.sheenRoughnessMap,Ae=!!g.specularMap,xe=!!g.specularColorMap,Ve=!!g.specularIntensityMap,z=le&&!!g.transmissionMap,fe=le&&!!g.thicknessMap,ye=!!g.gradientMap,Le=!!g.alphaMap,de=g.alphaTest>0,oe=!!g.alphaHash,Ie=!!g.extensions;let We=fi;g.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(We=n.toneMapping);const ot={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:pe,fragmentShader:Fe,defines:g.defines,customVertexShaderID:Te,customFragmentShaderID:j,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:m,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:ve,instancingColor:ve&&N.instanceColor!==null,instancingMorph:ve&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:br,alphaToCoverage:!!g.alphaToCoverage,map:Ue,matcap:Ge,envMap:D,envMapMode:D&&$.mapping,envMapCubeUVHeight:O,aoMap:ae,lightMap:se,bumpMap:ie,normalMap:ne,displacementMap:f&&ge,emissiveMap:W,normalMapObjectSpace:ne&&g.normalMapType===Qd,normalMapTangentSpace:ne&&g.normalMapType===ph,metalnessMap:re,roughnessMap:Ne,anisotropy:ke,anisotropyMap:ee,clearcoat:C,clearcoatMap:Pe,clearcoatNormalMap:I,clearcoatRoughnessMap:Y,dispersion:T,iridescence:G,iridescenceMap:Q,iridescenceThicknessMap:X,sheen:q,sheenColorMap:he,sheenRoughnessMap:Re,specularMap:Ae,specularColorMap:xe,specularIntensityMap:Ve,transmission:le,transmissionMap:z,thicknessMap:fe,gradientMap:ye,opaque:g.transparent===!1&&g.blending===Ni&&g.alphaToCoverage===!1,alphaMap:Le,alphaTest:de,alphaHash:oe,combine:g.combine,mapUv:Ue&&_(g.map.channel),aoMapUv:ae&&_(g.aoMap.channel),lightMapUv:se&&_(g.lightMap.channel),bumpMapUv:ie&&_(g.bumpMap.channel),normalMapUv:ne&&_(g.normalMap.channel),displacementMapUv:ge&&_(g.displacementMap.channel),emissiveMapUv:W&&_(g.emissiveMap.channel),metalnessMapUv:re&&_(g.metalnessMap.channel),roughnessMapUv:Ne&&_(g.roughnessMap.channel),anisotropyMapUv:ee&&_(g.anisotropyMap.channel),clearcoatMapUv:Pe&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:I&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:X&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:he&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Re&&_(g.sheenRoughnessMap.channel),specularMapUv:Ae&&_(g.specularMap.channel),specularColorMapUv:xe&&_(g.specularColorMap.channel),specularIntensityMapUv:Ve&&_(g.specularIntensityMap.channel),transmissionMapUv:z&&_(g.transmissionMap.channel),thicknessMapUv:fe&&_(g.thicknessMap.channel),alphaMapUv:Le&&_(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ne||ke),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Ue||Le),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:Se,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ee,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Ue&&g.map.isVideoTexture===!0&&Qe.getTransfer(g.map.colorSpace)===st,decodeVideoTextureEmissive:W&&g.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(g.emissiveMap.colorSpace)===st,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Bt,flipSided:g.side===$t,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ie&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&g.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ot.vertexUv1s=h.has(1),ot.vertexUv2s=h.has(2),ot.vertexUv3s=h.has(3),h.clear(),ot}function d(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const E in g.defines)y.push(E),y.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(x(y,g),S(y,g),y.push(n.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function x(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function S(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),g.push(o.mask)}function M(g){const y=v[g.type];let E;if(y){const L=En[y];E=Wp.clone(L.uniforms)}else E=g.uniforms;return E}function w(g,y){let E;for(let L=0,N=c.length;L<N;L++){const U=c[L];if(U.cacheKey===y){E=U,++E.usedTimes;break}}return E===void 0&&(E=new J_(n,y,g,s),c.push(E)),E}function R(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),g.destroy()}}function b(g){u.remove(g)}function P(){u.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:w,releaseProgram:R,releaseShaderCache:b,programs:c,dispose:P}}function ix(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,u){n.get(a)[o]=u}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function rx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Du(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Iu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(l,f,m,v,_,p){let d=n[e];return d===void 0?(d={id:l.id,object:l,geometry:f,material:m,groupOrder:v,renderOrder:l.renderOrder,z:_,group:p},n[e]=d):(d.id=l.id,d.object=l,d.geometry=f,d.material=m,d.groupOrder=v,d.renderOrder=l.renderOrder,d.z=_,d.group=p),e++,d}function o(l,f,m,v,_,p){const d=a(l,f,m,v,_,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function u(l,f,m,v,_,p){const d=a(l,f,m,v,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function h(l,f){t.length>1&&t.sort(l||rx),i.length>1&&i.sort(f||Du),r.length>1&&r.sort(f||Du)}function c(){for(let l=e,f=n.length;l<f;l++){const m=n[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:u,finish:c,sort:h}}function sx(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Iu,n.set(i,[a])):r>=s.length?(a=new Iu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ax(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ye};break;case"SpotLight":t={position:new k,direction:new k,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function ox(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let lx=0;function cx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ux(n){const e=new ax,t=ox(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new k);const r=new k,s=new nt,a=new nt;function o(h){let c=0,l=0,f=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let m=0,v=0,_=0,p=0,d=0,x=0,S=0,M=0,w=0,R=0,b=0;h.sort(cx);for(let g=0,y=h.length;g<y;g++){const E=h[g],L=E.color,N=E.intensity,U=E.distance,F=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)c+=L.r*N,l+=L.g*N,f+=L.b*N;else if(E.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(E.sh.coefficients[V],N);b++}else if(E.isDirectionalLight){const V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const $=E.shadow,O=t.get(E);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=E.shadow.matrix,x++}i.directional[m]=V,m++}else if(E.isSpotLight){const V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(L).multiplyScalar(N),V.distance=U,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,i.spot[_]=V;const $=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,$.updateMatrices(E),E.castShadow&&R++),i.spotLightMatrix[_]=$.matrix,E.castShadow){const O=t.get(E);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,i.spotShadow[_]=O,i.spotShadowMap[_]=F,M++}_++}else if(E.isRectAreaLight){const V=e.get(E);V.color.copy(L).multiplyScalar(N),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),i.rectArea[p]=V,p++}else if(E.isPointLight){const V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){const $=E.shadow,O=t.get(E);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,O.shadowCameraNear=$.camera.near,O.shadowCameraFar=$.camera.far,i.pointShadow[v]=O,i.pointShadowMap[v]=F,i.pointShadowMatrix[v]=E.shadow.matrix,S++}i.point[v]=V,v++}else if(E.isHemisphereLight){const V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(N),V.groundColor.copy(E.groundColor).multiplyScalar(N),i.hemi[d]=V,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==m||P.pointLength!==v||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==x||P.numPointShadows!==S||P.numSpotShadows!==M||P.numSpotMaps!==w||P.numLightProbes!==b)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,P.directionalLength=m,P.pointLength=v,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=x,P.numPointShadows=S,P.numSpotShadows=M,P.numSpotMaps=w,P.numLightProbes=b,i.version=lx++)}function u(h,c){let l=0,f=0,m=0,v=0,_=0;const p=c.matrixWorldInverse;for(let d=0,x=h.length;d<x;d++){const S=h[d];if(S.isDirectionalLight){const M=i.directional[l];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),l++}else if(S.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:o,setupView:u,state:i}}function Uu(n){const e=new ux(n),t=[],i=[];function r(c){h.camera=c,t.length=0,i.length=0}function s(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function u(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function hx(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Uu(n),e.set(r,[o])):s>=a.length?(o=new Uu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function px(n,e,t){let i=new rc;const r=new _e,s=new _e,a=new xt,o=new km({depthPacking:Jd}),u=new Fm,h={},c=t.maxTextureSize,l={[gi]:$t,[$t]:gi,[Bt]:Bt},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:fx,fragmentShader:dx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new Mt;v.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ht(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let d=this.type;this.render=function(R,b,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const g=n.getRenderTarget(),y=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),L=n.state;L.setBlending(hi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=d!==Wn&&this.type===Wn,U=d===Wn&&this.type!==Wn;for(let F=0,V=R.length;F<V;F++){const $=R[F],O=$.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const J=O.getFrameExtents();if(r.multiply(J),s.copy(O.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/J.x),r.x=s.x*J.x,O.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/J.y),r.y=s.y*J.y,O.mapSize.y=s.y)),O.map===null||N===!0||U===!0){const ue=this.type!==Wn?{minFilter:Qt,magFilter:Qt}:{};O.map!==null&&O.map.dispose(),O.map=new zi(r.x,r.y,ue),O.map.texture.name=$.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const ce=O.getViewportCount();for(let ue=0;ue<ce;ue++){const Ee=O.getViewport(ue);a.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),L.viewport(a),O.updateMatrices($,ue),i=O.getFrustum(),M(b,P,O.camera,$,this.type)}O.isPointLightShadow!==!0&&this.type===Wn&&x(O,P),O.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(g,y,E)};function x(R,b){const P=e.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new zi(r.x,r.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(b,null,P,f,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(b,null,P,m,_,null)}function S(R,b,P,g){let y=null;const E=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)y=E;else if(y=P.isPointLight===!0?u:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const L=y.uuid,N=b.uuid;let U=h[L];U===void 0&&(U={},h[L]=U);let F=U[N];F===void 0&&(F=y.clone(),U[N]=F,b.addEventListener("dispose",w)),y=F}if(y.visible=b.visible,y.wireframe=b.wireframe,g===Wn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:l[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=n.properties.get(y);L.light=P}return y}function M(R,b,P,g,y){if(R.visible===!1)return;if(R.layers.test(b.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Wn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const N=e.update(R),U=R.material;if(Array.isArray(U)){const F=N.groups;for(let V=0,$=F.length;V<$;V++){const O=F[V],J=U[O.materialIndex];if(J&&J.visible){const ce=S(R,J,g,y);R.onBeforeShadow(n,R,b,P,N,ce,O),n.renderBufferDirect(P,null,N,ce,R,O),R.onAfterShadow(n,R,b,P,N,ce,O)}}}else if(U.visible){const F=S(R,U,g,y);R.onBeforeShadow(n,R,b,P,N,F,null),n.renderBufferDirect(P,null,N,F,R,null),R.onAfterShadow(n,R,b,P,N,F,null)}}const L=R.children;for(let N=0,U=L.length;N<U;N++)M(L[N],b,P,g,y)}function w(R){R.target.removeEventListener("dispose",w);for(const P in h){const g=h[P],y=R.target.uuid;y in g&&(g[y].dispose(),delete g[y])}}}const mx={[zo]:Oo,[Bo]:Go,[Ho]:Wo,[Mr]:Vo,[Oo]:zo,[Go]:Bo,[Wo]:Ho,[Vo]:Mr};function gx(n,e){function t(){let z=!1;const fe=new xt;let ye=null;const Le=new xt(0,0,0,0);return{setMask:function(de){ye!==de&&!z&&(n.colorMask(de,de,de,de),ye=de)},setLocked:function(de){z=de},setClear:function(de,oe,Ie,We,ot){ot===!0&&(de*=We,oe*=We,Ie*=We),fe.set(de,oe,Ie,We),Le.equals(fe)===!1&&(n.clearColor(de,oe,Ie,We),Le.copy(fe))},reset:function(){z=!1,ye=null,Le.set(-1,0,0,0)}}}function i(){let z=!1,fe=!1,ye=null,Le=null,de=null;return{setReversed:function(oe){if(fe!==oe){const Ie=e.get("EXT_clip_control");oe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),fe=oe;const We=de;de=null,this.setClear(We)}},getReversed:function(){return fe},setTest:function(oe){oe?te(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(oe){ye!==oe&&!z&&(n.depthMask(oe),ye=oe)},setFunc:function(oe){if(fe&&(oe=mx[oe]),Le!==oe){switch(oe){case zo:n.depthFunc(n.NEVER);break;case Oo:n.depthFunc(n.ALWAYS);break;case Bo:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Ho:n.depthFunc(n.EQUAL);break;case Vo:n.depthFunc(n.GEQUAL);break;case Go:n.depthFunc(n.GREATER);break;case Wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=oe}},setLocked:function(oe){z=oe},setClear:function(oe){de!==oe&&(fe&&(oe=1-oe),n.clearDepth(oe),de=oe)},reset:function(){z=!1,ye=null,Le=null,de=null,fe=!1}}}function r(){let z=!1,fe=null,ye=null,Le=null,de=null,oe=null,Ie=null,We=null,ot=null;return{setTest:function(et){z||(et?te(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(et){fe!==et&&!z&&(n.stencilMask(et),fe=et)},setFunc:function(et,Fn,Sn){(ye!==et||Le!==Fn||de!==Sn)&&(n.stencilFunc(et,Fn,Sn),ye=et,Le=Fn,de=Sn)},setOp:function(et,Fn,Sn){(oe!==et||Ie!==Fn||We!==Sn)&&(n.stencilOp(et,Fn,Sn),oe=et,Ie=Fn,We=Sn)},setLocked:function(et){z=et},setClear:function(et){ot!==et&&(n.clearStencil(et),ot=et)},reset:function(){z=!1,fe=null,ye=null,Le=null,de=null,oe=null,Ie=null,We=null,ot=null}}}const s=new t,a=new i,o=new r,u=new WeakMap,h=new WeakMap;let c={},l={},f=new WeakMap,m=[],v=null,_=!1,p=null,d=null,x=null,S=null,M=null,w=null,R=null,b=new Ye(0,0,0),P=0,g=!1,y=null,E=null,L=null,N=null,U=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,$=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=$>=1):O.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=$>=2);let J=null,ce={};const ue=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),pe=new xt().fromArray(ue),Fe=new xt().fromArray(Ee);function Te(z,fe,ye,Le){const de=new Uint8Array(4),oe=n.createTexture();n.bindTexture(z,oe),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<ye;Ie++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(fe+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return oe}const j={};j[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(Mr),ie(!1),ne(Ec),te(n.CULL_FACE),ae(hi);function te(z){c[z]!==!0&&(n.enable(z),c[z]=!0)}function Se(z){c[z]!==!1&&(n.disable(z),c[z]=!1)}function ve(z,fe){return l[z]!==fe?(n.bindFramebuffer(z,fe),l[z]=fe,z===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=fe),z===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Me(z,fe){let ye=m,Le=!1;if(z){ye=f.get(fe),ye===void 0&&(ye=[],f.set(fe,ye));const de=z.textures;if(ye.length!==de.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ie=de.length;oe<Ie;oe++)ye[oe]=n.COLOR_ATTACHMENT0+oe;ye.length=de.length,Le=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Le=!0);Le&&n.drawBuffers(ye)}function Ue(z){return v!==z?(n.useProgram(z),v=z,!0):!1}const Ge={[Pi]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[Td]:n.FUNC_REVERSE_SUBTRACT};Ge[wd]=n.MIN,Ge[Ad]=n.MAX;const D={[Rd]:n.ZERO,[Cd]:n.ONE,[Pd]:n.SRC_COLOR,[ko]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Ud]:n.DST_COLOR,[Dd]:n.DST_ALPHA,[Ld]:n.ONE_MINUS_SRC_COLOR,[Fo]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Fd]:n.CONSTANT_COLOR,[zd]:n.ONE_MINUS_CONSTANT_COLOR,[Od]:n.CONSTANT_ALPHA,[Bd]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(z,fe,ye,Le,de,oe,Ie,We,ot,et){if(z===hi){_===!0&&(Se(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),z!==bd){if(z!==p||et!==g){if((d!==Pi||M!==Pi)&&(n.blendEquation(n.FUNC_ADD),d=Pi,M=Pi),et)switch(z){case Ni:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xr:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ni:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,S=null,w=null,R=null,b.set(0,0,0),P=0,p=z,g=et}return}de=de||fe,oe=oe||ye,Ie=Ie||Le,(fe!==d||de!==M)&&(n.blendEquationSeparate(Ge[fe],Ge[de]),d=fe,M=de),(ye!==x||Le!==S||oe!==w||Ie!==R)&&(n.blendFuncSeparate(D[ye],D[Le],D[oe],D[Ie]),x=ye,S=Le,w=oe,R=Ie),(We.equals(b)===!1||ot!==P)&&(n.blendColor(We.r,We.g,We.b,ot),b.copy(We),P=ot),p=z,g=!1}function se(z,fe){z.side===Bt?Se(n.CULL_FACE):te(n.CULL_FACE);let ye=z.side===$t;fe&&(ye=!ye),ie(ye),z.blending===Ni&&z.transparent===!1?ae(hi):ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);const Le=z.stencilWrite;o.setTest(Le),Le&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),W(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function ne(z){z!==Md?(te(n.CULL_FACE),z!==E&&(z===Ec?n.cullFace(n.BACK):z===yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),E=z}function ge(z){z!==L&&(V&&n.lineWidth(z),L=z)}function W(z,fe,ye){z?(te(n.POLYGON_OFFSET_FILL),(N!==fe||U!==ye)&&(n.polygonOffset(fe,ye),N=fe,U=ye)):Se(n.POLYGON_OFFSET_FILL)}function re(z){z?te(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Ne(z){z===void 0&&(z=n.TEXTURE0+F-1),J!==z&&(n.activeTexture(z),J=z)}function ke(z,fe,ye){ye===void 0&&(J===null?ye=n.TEXTURE0+F-1:ye=J);let Le=ce[ye];Le===void 0&&(Le={type:void 0,texture:void 0},ce[ye]=Le),(Le.type!==z||Le.texture!==fe)&&(J!==ye&&(n.activeTexture(ye),J=ye),n.bindTexture(z,fe||j[z]),Le.type=z,Le.texture=fe)}function C(){const z=ce[J];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function I(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(z){pe.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),pe.copy(z))}function Re(z){Fe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Fe.copy(z))}function Ae(z,fe){let ye=h.get(fe);ye===void 0&&(ye=new WeakMap,h.set(fe,ye));let Le=ye.get(z);Le===void 0&&(Le=n.getUniformBlockIndex(fe,z.name),ye.set(z,Le))}function xe(z,fe){const Le=h.get(fe).get(z);u.get(fe)!==Le&&(n.uniformBlockBinding(fe,Le,z.__bindingPointIndex),u.set(fe,Le))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},J=null,ce={},l={},f=new WeakMap,m=[],v=null,_=!1,p=null,d=null,x=null,S=null,M=null,w=null,R=null,b=new Ye(0,0,0),P=0,g=!1,y=null,E=null,L=null,N=null,U=null,pe.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:Se,bindFramebuffer:ve,drawBuffers:Me,useProgram:Ue,setBlending:ae,setMaterial:se,setFlipSided:ie,setCullFace:ne,setLineWidth:ge,setPolygonOffset:W,setScissorTest:re,activeTexture:Ne,bindTexture:ke,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Q,texImage3D:X,updateUBOMapping:Ae,uniformBlockBinding:xe,texStorage2D:I,texStorage3D:Y,texSubImage2D:q,texSubImage3D:le,compressedTexSubImage2D:ee,compressedTexSubImage3D:Pe,scissor:he,viewport:Re,reset:Ve}}function vx(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _e,c=new WeakMap;let l;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,T){return m?new OffscreenCanvas(C,T):va("canvas")}function _(C,T,G){let q=1;const le=ke(C);if((le.width>G||le.height>G)&&(q=G/Math.max(le.width,le.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ee=Math.floor(q*le.width),Pe=Math.floor(q*le.height);l===void 0&&(l=v(ee,Pe));const I=T?v(ee,Pe):l;return I.width=ee,I.height=Pe,I.getContext("2d").drawImage(C,0,0,ee,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ee+"x"+Pe+")."),I}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function p(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,T,G,q,le=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=T;if(T===n.RED&&(G===n.FLOAT&&(ee=n.R32F),G===n.HALF_FLOAT&&(ee=n.R16F),G===n.UNSIGNED_BYTE&&(ee=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.R8UI),G===n.UNSIGNED_SHORT&&(ee=n.R16UI),G===n.UNSIGNED_INT&&(ee=n.R32UI),G===n.BYTE&&(ee=n.R8I),G===n.SHORT&&(ee=n.R16I),G===n.INT&&(ee=n.R32I)),T===n.RG&&(G===n.FLOAT&&(ee=n.RG32F),G===n.HALF_FLOAT&&(ee=n.RG16F),G===n.UNSIGNED_BYTE&&(ee=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RG8UI),G===n.UNSIGNED_SHORT&&(ee=n.RG16UI),G===n.UNSIGNED_INT&&(ee=n.RG32UI),G===n.BYTE&&(ee=n.RG8I),G===n.SHORT&&(ee=n.RG16I),G===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),G===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),G===n.UNSIGNED_INT&&(ee=n.RGB32UI),G===n.BYTE&&(ee=n.RGB8I),G===n.SHORT&&(ee=n.RGB16I),G===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),G===n.UNSIGNED_INT&&(ee=n.RGBA32UI),G===n.BYTE&&(ee=n.RGBA8I),G===n.SHORT&&(ee=n.RGBA16I),G===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){const Pe=le?ma:Qe.getTransfer(q);G===n.FLOAT&&(ee=n.RGBA32F),G===n.HALF_FLOAT&&(ee=n.RGBA16F),G===n.UNSIGNED_BYTE&&(ee=Pe===st?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(C,T){let G;return C?T===null||T===Fi||T===ts?G=n.DEPTH24_STENCIL8:T===xn?G=n.DEPTH32F_STENCIL8:T===es&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fi||T===ts?G=n.DEPTH_COMPONENT24:T===xn?G=n.DEPTH_COMPONENT32F:T===es&&(G=n.DEPTH_COMPONENT16),G}function w(C,T){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=C.target;T.removeEventListener("dispose",R),P(T),T.isVideoTexture&&c.delete(T)}function b(C){const T=C.target;T.removeEventListener("dispose",b),y(T)}function P(C){const T=i.get(C);if(T.__webglInit===void 0)return;const G=C.source,q=f.get(G);if(q){const le=q[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&g(C),Object.keys(q).length===0&&f.delete(G)}i.remove(C)}function g(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const G=C.source,q=f.get(G);delete q[T.__cacheKey],a.memory.textures--}function y(C){const T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let le=0;le<T.__webglFramebuffer[q].length;le++)n.deleteFramebuffer(T.__webglFramebuffer[q][le]);else n.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)n.deleteFramebuffer(T.__webglFramebuffer[q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=C.textures;for(let q=0,le=G.length;q<le;q++){const ee=i.get(G[q]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(G[q])}i.remove(C)}let E=0;function L(){E=0}function N(){const C=E;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),E+=1,C}function U(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function F(C,T){const G=i.get(C);if(C.isVideoTexture&&re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,C,T);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function V(C,T){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){j(G,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function $(C,T){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){j(G,C,T);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function O(C,T){const G=i.get(C);if(C.version>0&&G.__version!==C.version){te(G,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}const J={[Xo]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},ce={[Qt]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[Ms]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},ue={[ep]:n.NEVER,[ap]:n.ALWAYS,[tp]:n.LESS,[mh]:n.LEQUAL,[np]:n.EQUAL,[sp]:n.GEQUAL,[ip]:n.GREATER,[rp]:n.NOTEQUAL};function Ee(C,T){if(T.type===xn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===wn||T.magFilter===Va||T.magFilter===Ms||T.magFilter===Ii||T.minFilter===wn||T.minFilter===Va||T.minFilter===Ms||T.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,J[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,J[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,J[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ce[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ce[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qt||T.minFilter!==Ms&&T.minFilter!==Ii||T.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function pe(C,T){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",R));const q=T.source;let le=f.get(q);le===void 0&&(le={},f.set(q,le));const ee=U(T);if(ee!==C.__cacheKey){le[ee]===void 0&&(le[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),le[ee].usedTimes++;const Pe=le[C.__cacheKey];Pe!==void 0&&(le[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&g(T)),C.__cacheKey=ee,C.__webglTexture=le[ee].texture}return G}function Fe(C,T,G){return Math.floor(Math.floor(C/G)/T)}function Te(C,T,G,q){const ee=C.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,q,T.data);else{ee.sort((X,he)=>X.start-he.start);let Pe=0;for(let X=1;X<ee.length;X++){const he=ee[Pe],Re=ee[X],Ae=he.start+he.count,xe=Fe(Re.start,T.width,4),Ve=Fe(he.start,T.width,4);Re.start<=Ae+1&&xe===Ve&&Fe(Re.start+Re.count-1,T.width,4)===xe?he.count=Math.max(he.count,Re.start+Re.count-he.start):(++Pe,ee[Pe]=Re)}ee.length=Pe+1;const I=n.getParameter(n.UNPACK_ROW_LENGTH),Y=n.getParameter(n.UNPACK_SKIP_PIXELS),Q=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let X=0,he=ee.length;X<he;X++){const Re=ee[X],Ae=Math.floor(Re.start/4),xe=Math.ceil(Re.count/4),Ve=Ae%T.width,z=Math.floor(Ae/T.width),fe=xe,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,Ve,z,fe,ye,G,q,T.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,I),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q)}}function j(C,T,G){let q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=n.TEXTURE_3D);const le=pe(C,T),ee=T.source;t.bindTexture(q,C.__webglTexture,n.TEXTURE0+G);const Pe=i.get(ee);if(ee.version!==Pe.__version||le===!0){t.activeTexture(n.TEXTURE0+G);const I=Qe.getPrimaries(Qe.workingColorSpace),Y=T.colorSpace===oi?null:Qe.getPrimaries(T.colorSpace),Q=T.colorSpace===oi||I===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let X=_(T.image,!1,r.maxTextureSize);X=Ne(T,X);const he=s.convert(T.format,T.colorSpace),Re=s.convert(T.type);let Ae=S(T.internalFormat,he,Re,T.colorSpace,T.isVideoTexture);Ee(q,T);let xe;const Ve=T.mipmaps,z=T.isVideoTexture!==!0,fe=Pe.__version===void 0||le===!0,ye=ee.dataReady,Le=w(T,X);if(T.isDepthTexture)Ae=M(T.format===is,T.type),fe&&(z?t.texStorage2D(n.TEXTURE_2D,1,Ae,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,Ae,X.width,X.height,0,he,Re,null));else if(T.isDataTexture)if(Ve.length>0){z&&fe&&t.texStorage2D(n.TEXTURE_2D,Le,Ae,Ve[0].width,Ve[0].height);for(let de=0,oe=Ve.length;de<oe;de++)xe=Ve[de],z?ye&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,xe.width,xe.height,he,Re,xe.data):t.texImage2D(n.TEXTURE_2D,de,Ae,xe.width,xe.height,0,he,Re,xe.data);T.generateMipmaps=!1}else z?(fe&&t.texStorage2D(n.TEXTURE_2D,Le,Ae,X.width,X.height),ye&&Te(T,X,he,Re)):t.texImage2D(n.TEXTURE_2D,0,Ae,X.width,X.height,0,he,Re,X.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ae,Ve[0].width,Ve[0].height,X.depth);for(let de=0,oe=Ve.length;de<oe;de++)if(xe=Ve[de],T.format!==un)if(he!==null)if(z){if(ye)if(T.layerUpdates.size>0){const Ie=hu(xe.width,xe.height,T.format,T.type);for(const We of T.layerUpdates){const ot=xe.data.subarray(We*Ie/xe.data.BYTES_PER_ELEMENT,(We+1)*Ie/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,We,xe.width,xe.height,1,he,ot)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,xe.width,xe.height,X.depth,he,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Ae,xe.width,xe.height,X.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,xe.width,xe.height,X.depth,he,Re,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Ae,xe.width,xe.height,X.depth,0,he,Re,xe.data)}else{z&&fe&&t.texStorage2D(n.TEXTURE_2D,Le,Ae,Ve[0].width,Ve[0].height);for(let de=0,oe=Ve.length;de<oe;de++)xe=Ve[de],T.format!==un?he!==null?z?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,xe.width,xe.height,he,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Ae,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ye&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,xe.width,xe.height,he,Re,xe.data):t.texImage2D(n.TEXTURE_2D,de,Ae,xe.width,xe.height,0,he,Re,xe.data)}else if(T.isDataArrayTexture)if(z){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ae,X.width,X.height,X.depth),ye)if(T.layerUpdates.size>0){const de=hu(X.width,X.height,T.format,T.type);for(const oe of T.layerUpdates){const Ie=X.data.subarray(oe*de/X.data.BYTES_PER_ELEMENT,(oe+1)*de/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,X.width,X.height,1,he,Re,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,he,Re,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,X.width,X.height,X.depth,0,he,Re,X.data);else if(T.isData3DTexture)z?(fe&&t.texStorage3D(n.TEXTURE_3D,Le,Ae,X.width,X.height,X.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,he,Re,X.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,X.width,X.height,X.depth,0,he,Re,X.data);else if(T.isFramebufferTexture){if(fe)if(z)t.texStorage2D(n.TEXTURE_2D,Le,Ae,X.width,X.height);else{let de=X.width,oe=X.height;for(let Ie=0;Ie<Le;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Ae,de,oe,0,he,Re,null),de>>=1,oe>>=1}}else if(Ve.length>0){if(z&&fe){const de=ke(Ve[0]);t.texStorage2D(n.TEXTURE_2D,Le,Ae,de.width,de.height)}for(let de=0,oe=Ve.length;de<oe;de++)xe=Ve[de],z?ye&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,he,Re,xe):t.texImage2D(n.TEXTURE_2D,de,Ae,he,Re,xe);T.generateMipmaps=!1}else if(z){if(fe){const de=ke(X);t.texStorage2D(n.TEXTURE_2D,Le,Ae,de.width,de.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Re,X)}else t.texImage2D(n.TEXTURE_2D,0,Ae,he,Re,X);p(T)&&d(q),Pe.__version=ee.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function te(C,T,G){if(T.image.length!==6)return;const q=pe(C,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);const ee=i.get(le);if(le.version!==ee.__version||q===!0){t.activeTexture(n.TEXTURE0+G);const Pe=Qe.getPrimaries(Qe.workingColorSpace),I=T.colorSpace===oi?null:Qe.getPrimaries(T.colorSpace),Y=T.colorSpace===oi||Pe===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const Q=T.isCompressedTexture||T.image[0].isCompressedTexture,X=T.image[0]&&T.image[0].isDataTexture,he=[];for(let oe=0;oe<6;oe++)!Q&&!X?he[oe]=_(T.image[oe],!0,r.maxCubemapSize):he[oe]=X?T.image[oe].image:T.image[oe],he[oe]=Ne(T,he[oe]);const Re=he[0],Ae=s.convert(T.format,T.colorSpace),xe=s.convert(T.type),Ve=S(T.internalFormat,Ae,xe,T.colorSpace),z=T.isVideoTexture!==!0,fe=ee.__version===void 0||q===!0,ye=le.dataReady;let Le=w(T,Re);Ee(n.TEXTURE_CUBE_MAP,T);let de;if(Q){z&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Ve,Re.width,Re.height);for(let oe=0;oe<6;oe++){de=he[oe].mipmaps;for(let Ie=0;Ie<de.length;Ie++){const We=de[Ie];T.format!==un?Ae!==null?z?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,0,0,We.width,We.height,Ae,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,Ve,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,0,0,We.width,We.height,Ae,xe,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,Ve,We.width,We.height,0,Ae,xe,We.data)}}}else{if(de=T.mipmaps,z&&fe){de.length>0&&Le++;const oe=ke(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Ve,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(X){z?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,he[oe].width,he[oe].height,Ae,xe,he[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ve,he[oe].width,he[oe].height,0,Ae,xe,he[oe].data);for(let Ie=0;Ie<de.length;Ie++){const ot=de[Ie].image[oe].image;z?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,0,0,ot.width,ot.height,Ae,xe,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,Ve,ot.width,ot.height,0,Ae,xe,ot.data)}}else{z?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae,xe,he[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ve,Ae,xe,he[oe]);for(let Ie=0;Ie<de.length;Ie++){const We=de[Ie];z?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,0,0,Ae,xe,We.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,Ve,Ae,xe,We.image[oe])}}}p(T)&&d(n.TEXTURE_CUBE_MAP),ee.__version=le.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Se(C,T,G,q,le,ee){const Pe=s.convert(G.format,G.colorSpace),I=s.convert(G.type),Y=S(G.internalFormat,Pe,I,G.colorSpace),Q=i.get(T),X=i.get(G);if(X.__renderTarget=T,!Q.__hasExternalTextures){const he=Math.max(1,T.width>>ee),Re=Math.max(1,T.height>>ee);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ee,Y,he,Re,T.depth,0,Pe,I,null):t.texImage2D(le,ee,Y,he,Re,0,Pe,I,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),W(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,le,X.__webglTexture,0,ge(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,le,X.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(C,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const q=T.depthTexture,le=q&&q.isDepthTexture?q.type:null,ee=M(T.stencilBuffer,le),Pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=ge(T);W(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I,ee,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,I,ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,C)}else{const q=T.textures;for(let le=0;le<q.length;le++){const ee=q[le],Pe=s.convert(ee.format,ee.colorSpace),I=s.convert(ee.type),Y=S(ee.internalFormat,Pe,I,ee.colorSpace),Q=ge(T);G&&W(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,Y,T.width,T.height):W(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,Y,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Y,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const le=q.__webglTexture,ee=ge(T);if(T.depthTexture.format===ns)W(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(T.depthTexture.format===is)W(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ue(C){const T=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",le)};q.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=q}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const q=C.texture.mipmaps;q&&q.length>0?Me(T.__webglFramebuffer[0],C):Me(T.__webglFramebuffer,C)}else if(G){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=n.createRenderbuffer(),ve(T.__webglDepthbuffer[q],C,!1);else{const le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ee)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ve(T.__webglDepthbuffer,C,!1);else{const le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(C,T,G){const q=i.get(C);T!==void 0&&Se(q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ue(C)}function D(C){const T=C.texture,G=i.get(C),q=i.get(T);C.addEventListener("dispose",b);const le=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=T.version,a.memory.textures++),ee){G.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[I]=[];for(let Y=0;Y<T.mipmaps.length;Y++)G.__webglFramebuffer[I][Y]=n.createFramebuffer()}else G.__webglFramebuffer[I]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)G.__webglFramebuffer[I]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let I=0,Y=le.length;I<Y;I++){const Q=i.get(le[I]);Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&W(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let I=0;I<le.length;I++){const Y=le[I];G.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[I]);const Q=s.convert(Y.format,Y.colorSpace),X=s.convert(Y.type),he=S(Y.internalFormat,Q,X,Y.colorSpace,C.isXRRenderTarget===!0),Re=ge(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,he,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,G.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)Se(G.__webglFramebuffer[I][Y],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y);else Se(G.__webglFramebuffer[I],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);p(T)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let I=0,Y=le.length;I<Y;I++){const Q=le[I],X=i.get(Q);let he=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,X.__webglTexture),Ee(he,Q),Se(G.__webglFramebuffer,C,Q,n.COLOR_ATTACHMENT0+I,he,0),p(Q)&&d(he)}t.unbindTexture()}else{let I=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,q.__webglTexture),Ee(I,T),T.mipmaps&&T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)Se(G.__webglFramebuffer[Y],C,T,n.COLOR_ATTACHMENT0,I,Y);else Se(G.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,I,0);p(T)&&d(I),t.unbindTexture()}C.depthBuffer&&Ue(C)}function ae(C){const T=C.textures;for(let G=0,q=T.length;G<q;G++){const le=T[G];if(p(le)){const ee=x(C),Pe=i.get(le).__webglTexture;t.bindTexture(ee,Pe),d(ee),t.unbindTexture()}}}const se=[],ie=[];function ne(C){if(C.samples>0){if(W(C)===!1){const T=C.textures,G=C.width,q=C.height;let le=n.COLOR_BUFFER_BIT;const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(C),I=T.length>1;if(I)for(let Q=0;Q<T.length;Q++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Y=C.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Q=0;Q<T.length;Q++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Q]);const X=i.get(T[Q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,le,n.NEAREST),u===!0&&(se.length=0,ie.length=0,se.push(n.COLOR_ATTACHMENT0+Q),C.depthBuffer&&C.resolveDepthBuffer===!1&&(se.push(ee),ie.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let Q=0;Q<T.length;Q++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Q]);const X=i.get(T[Q]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&u){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ge(C){return Math.min(r.maxSamples,C.samples)}function W(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function re(C){const T=a.render.frame;c.get(C)!==T&&(c.set(C,T),C.update())}function Ne(C,T){const G=C.colorSpace,q=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==br&&G!==oi&&(Qe.getTransfer(G)===st?(q!==un||le!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=O,this.rebindTextures=Ge,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=W}function _x(n,e){function t(i,r=oi){let s;const a=Qe.getTransfer(r);if(i===Un)return n.UNSIGNED_BYTE;if(i===Kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===oh)return n.BYTE;if(i===lh)return n.SHORT;if(i===es)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===ps)return n.HALF_FLOAT;if(i===hh)return n.ALPHA;if(i===fh)return n.RGB;if(i===un)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===jl)return n.RED_INTEGER;if(i===dh)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===ia||i===ra||i===sa||i===aa)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ko||i===qo||i===Zo||i===jo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jo||i===Qo||i===el)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Jo||i===Qo)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===el)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tl||i===nl||i===il||i===rl||i===sl||i===al||i===ol||i===ll||i===cl||i===ul||i===hl||i===fl||i===dl||i===pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===tl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ml||i===gl||i===vl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ml)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===xl||i===Ml||i===yl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_l)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ch(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vi({vertexShader:xx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sx extends Rr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",u=1,h=null,c=null,l=null,f=null,m=null,v=null;const _=typeof XRWebGLBinding<"u",p=new yx,d={},x=t.getContextAttributes();let S=null,M=null;const w=[],R=[],b=new _e;let P=null;const g=new Wt;g.viewport=new xt;const y=new Wt;y.viewport=new xt;const E=[g,y],L=new Vm;let N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=w[j];return te===void 0&&(te=new co,w[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=w[j];return te===void 0&&(te=new co,w[j]=te),te.getGripSpace()},this.getHand=function(j){let te=w[j];return te===void 0&&(te=new co,w[j]=te),te.getHandSpace()};function F(j){const te=R.indexOf(j.inputSource);if(te===-1)return;const Se=w[te];Se!==void 0&&(Se.update(j.inputSource,j.frame,h||a),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",$);for(let j=0;j<w.length;j++){const te=R[j];te!==null&&(R[j]=null,w[j].disconnect(te))}N=null,U=null,p.reset();for(const j in d)delete d[j];e.setRenderTarget(S),m=null,f=null,l=null,r=null,M=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(r,t)),l},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",V),r.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ve=null,Me=null;x.depth&&(Me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?is:ns,ve=x.stencil?ts:Fi);const Ue={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};l=this.getBinding(),f=l.createProjectionLayer(Ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new zi(f.textureWidth,f.textureHeight,{format:un,type:Un,depthTexture:new Rh(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new zi(m.framebufferWidth,m.framebufferHeight,{format:un,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(j){for(let te=0;te<j.removed.length;te++){const Se=j.removed[te],ve=R.indexOf(Se);ve>=0&&(R[ve]=null,w[ve].disconnect(Se))}for(let te=0;te<j.added.length;te++){const Se=j.added[te];let ve=R.indexOf(Se);if(ve===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=R.length){R.push(Se),ve=Ue;break}else if(R[Ue]===null){R[Ue]=Se,ve=Ue;break}if(ve===-1)break}const Me=w[ve];Me&&Me.connect(Se)}}const O=new k,J=new k;function ce(j,te,Se){O.setFromMatrixPosition(te.matrixWorld),J.setFromMatrixPosition(Se.matrixWorld);const ve=O.distanceTo(J),Me=te.projectionMatrix.elements,Ue=Se.projectionMatrix.elements,Ge=Me[14]/(Me[10]-1),D=Me[14]/(Me[10]+1),ae=(Me[9]+1)/Me[5],se=(Me[9]-1)/Me[5],ie=(Me[8]-1)/Me[0],ne=(Ue[8]+1)/Ue[0],ge=Ge*ie,W=Ge*ne,re=ve/(-ie+ne),Ne=re*-ie;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ne),j.translateZ(re),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Me[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const ke=Ge+re,C=D+re,T=ge-Ne,G=W+(ve-Ne),q=ae*D/C*ke,le=se*D/C*ke;j.projectionMatrix.makePerspective(T,G,q,le,ke,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ue(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let te=j.near,Se=j.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),L.near=y.near=g.near=te,L.far=y.far=g.far=Se,(N!==L.near||U!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,U=L.far),L.layers.mask=j.layers.mask|6,g.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;const ve=j.parent,Me=L.cameras;ue(L,ve);for(let Ue=0;Ue<Me.length;Ue++)ue(Me[Ue],ve);Me.length===2?ce(L,g,y):L.projectionMatrix.copy(g.projectionMatrix),Ee(j,L,ve)};function Ee(j,te,Se){Se===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=rs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&m===null))return u},this.setFoveation=function(j){u=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(j){return d[j]};let pe=null;function Fe(j,te){if(c=te.getViewerPose(h||a),v=te,c!==null){const Se=c.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ve=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,ve=!0);for(let D=0;D<Se.length;D++){const ae=Se[D];let se=null;if(m!==null)se=m.getViewport(ae);else{const ne=l.getViewSubImage(f,ae);se=ne.viewport,D===0&&(e.setRenderTargetTextures(M,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(M))}let ie=E[D];ie===void 0&&(ie=new Wt,ie.layers.enable(D),ie.viewport=new xt,E[D]=ie),ie.matrix.fromArray(ae.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ae.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(se.x,se.y,se.width,se.height),D===0&&(L.matrix.copy(ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ve===!0&&L.cameras.push(ie)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){l=i.getBinding();const D=l.getDepthInformation(Se[0]);D&&D.isValid&&D.texture&&p.init(D,r.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),l=i.getBinding();for(let D=0;D<Se.length;D++){const ae=Se[D].camera;if(ae){let se=d[ae];se||(se=new Ch,d[ae]=se);const ie=l.getCameraImage(ae);se.sourceTexture=ie}}}}for(let Se=0;Se<w.length;Se++){const ve=R[Se],Me=w[Se];ve!==null&&Me!==void 0&&Me.update(ve,te,h||a)}pe&&pe(j,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),v=null}const Te=new Bh;Te.setAnimationLoop(Fe),this.setAnimationLoop=function(j){pe=j},this.dispose=function(){}}}const wi=new Nn,bx=new nt;function Ex(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,yh(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,x,S,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),l(p,d)):d.isMeshPhongMaterial?(s(p,d),c(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),v(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),_(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?u(p,d,x,S):d.isSpriteMaterial?h(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===$t&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===$t&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=e.get(d),S=x.envMap,M=x.envMapRotation;S&&(p.envMap.value=S,wi.copy(M),wi.x*=-1,wi.y*=-1,wi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),p.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(wi)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function u(p,d,x,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=S*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function l(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const x=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Tx(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(x,S){const M=S.program;i.uniformBlockBinding(x,M)}function h(x,S){let M=r[x.id];M===void 0&&(v(x),M=c(x),r[x.id]=M,x.addEventListener("dispose",p));const w=S.program;i.updateUBOMapping(x,w);const R=e.render.frame;s[x.id]!==R&&(f(x),s[x.id]=R)}function c(x){const S=l();x.__bindingPointIndex=S;const M=n.createBuffer(),w=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function l(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const S=r[x.id],M=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let R=0,b=M.length;R<b;R++){const P=Array.isArray(M[R])?M[R]:[M[R]];for(let g=0,y=P.length;g<y;g++){const E=P[g];if(m(E,R,g,w)===!0){const L=E.__offset,N=Array.isArray(E.value)?E.value:[E.value];let U=0;for(let F=0;F<N.length;F++){const V=N[F],$=_(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,L+U,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,S,M,w){const R=x.value,b=S+"_"+M;if(w[b]===void 0)return typeof R=="number"||typeof R=="boolean"?w[b]=R:w[b]=R.clone(),!0;{const P=w[b];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return w[b]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function v(x){const S=x.uniforms;let M=0;const w=16;for(let b=0,P=S.length;b<P;b++){const g=Array.isArray(S[b])?S[b]:[S[b]];for(let y=0,E=g.length;y<E;y++){const L=g[y],N=Array.isArray(L.value)?L.value:[L.value];for(let U=0,F=N.length;U<F;U++){const V=N[U],$=_(V),O=M%w,J=O%$.boundary,ce=O+J;M+=J,ce!==0&&w-ce<$.storage&&(M+=w-ce),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=$.storage}}}const R=M%w;return R>0&&(M+=w-R),x.__size=M,x.__cache={},this}function _(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){const S=x.target;S.removeEventListener("dispose",p);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:u,update:h,dispose:d}}class $h{constructor(e={}){const{canvas:t=Ep(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const v=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const x=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let w=!1;this._outputColorSpace=Zt;let R=0,b=0,P=null,g=-1,y=null;const E=new xt,L=new xt;let N=null;const U=new Ye(0);let F=0,V=t.width,$=t.height,O=1,J=null,ce=null;const ue=new xt(0,0,V,$),Ee=new xt(0,0,V,$);let pe=!1;const Fe=new rc;let Te=!1,j=!1;const te=new nt,Se=new k,ve=new xt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Ge(){return P===null?O:1}let D=i;function ae(A,B){return t.getContext(A,B)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xl}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){const B="webgl2";if(D=ae(B,A),D===null)throw ae(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let se,ie,ne,ge,W,re,Ne,ke,C,T,G,q,le,ee,Pe,I,Y,Q,X,he,Re,Ae,xe,Ve;function z(){se=new kv(D),se.init(),Ae=new _x(D,se),ie=new Cv(D,se,e,Ae),ne=new gx(D,se),ie.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),ge=new Ov(D),W=new ix,re=new vx(D,se,ne,W,ie,Ae,ge),Ne=new Lv(M),ke=new Nv(M),C=new $m(D),xe=new Av(D,C),T=new Fv(D,C,ge,xe),G=new Hv(D,T,C,ge),X=new Bv(D,ie,re),I=new Pv(W),q=new nx(M,Ne,ke,se,ie,xe,I),le=new Ex(M,W),ee=new sx,Pe=new hx(se),Q=new wv(M,Ne,ke,ne,G,m,u),Y=new px(M,G,ie),Ve=new Tx(D,ge,ie,ne),he=new Rv(D,se,ge),Re=new zv(D,se,ge),ge.programs=q.programs,M.capabilities=ie,M.extensions=se,M.properties=W,M.renderLists=ee,M.shadowMap=Y,M.state=ne,M.info=ge}z();const fe=new Sx(M,D);this.xr=fe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(V,$,!1))},this.getSize=function(A){return A.set(V,$)},this.setSize=function(A,B,K=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,$=B,t.width=Math.floor(A*O),t.height=Math.floor(B*O),K===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(V*O,$*O).floor()},this.setDrawingBufferSize=function(A,B,K){V=A,$=B,O=K,t.width=Math.floor(A*K),t.height=Math.floor(B*K),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(ue)},this.setViewport=function(A,B,K,Z){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,B,K,Z),ne.viewport(E.copy(ue).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(Ee)},this.setScissor=function(A,B,K,Z){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,B,K,Z),ne.scissor(L.copy(Ee).multiplyScalar(O).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(A){ne.setScissorTest(pe=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){ce=A},this.getClearColor=function(A){return A.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,K=!0){let Z=0;if(A){let H=!1;if(P!==null){const me=P.texture.format;H=me===Ql||me===Jl||me===jl}if(H){const me=P.texture.type,we=me===Un||me===Fi||me===es||me===ts||me===Kl||me===ql,De=Q.getClearColor(),Ce=Q.getClearAlpha(),Be=De.r,He=De.g,ze=De.b;we?(v[0]=Be,v[1]=He,v[2]=ze,v[3]=Ce,D.clearBufferuiv(D.COLOR,0,v)):(_[0]=Be,_[1]=He,_[2]=ze,_[3]=Ce,D.clearBufferiv(D.COLOR,0,_))}else Z|=D.COLOR_BUFFER_BIT}B&&(Z|=D.DEPTH_BUFFER_BIT),K&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Q.dispose(),ee.dispose(),Pe.dispose(),W.dispose(),Ne.dispose(),ke.dispose(),G.dispose(),xe.dispose(),Ve.dispose(),q.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Sn),fe.removeEventListener("sessionend",mc),xi.stop()};function ye(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=ge.autoReset,B=Y.enabled,K=Y.autoUpdate,Z=Y.needsUpdate,H=Y.type;z(),ge.autoReset=A,Y.enabled=B,Y.autoUpdate=K,Y.needsUpdate=Z,Y.type=H}function de(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function oe(A){const B=A.target;B.removeEventListener("dispose",oe),Ie(B)}function Ie(A){We(A),W.remove(A)}function We(A){const B=W.get(A).programs;B!==void 0&&(B.forEach(function(K){q.releaseProgram(K)}),A.isShaderMaterial&&q.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,K,Z,H,me){B===null&&(B=Me);const we=H.isMesh&&H.matrixWorld.determinant()<0,De=af(A,B,K,Z,H);ne.setMaterial(Z,we);let Ce=K.index,Be=1;if(Z.wireframe===!0){if(Ce=T.getWireframeAttribute(K),Ce===void 0)return;Be=2}const He=K.drawRange,ze=K.attributes.position;let Ze=He.start*Be,rt=(He.start+He.count)*Be;me!==null&&(Ze=Math.max(Ze,me.start*Be),rt=Math.min(rt,(me.start+me.count)*Be)),Ce!==null?(Ze=Math.max(Ze,0),rt=Math.min(rt,Ce.count)):ze!=null&&(Ze=Math.max(Ze,0),rt=Math.min(rt,ze.count));const gt=rt-Ze;if(gt<0||gt===1/0)return;xe.setup(H,Z,De,K,Ce);let lt,at=he;if(Ce!==null&&(lt=C.get(Ce),at=Re,at.setIndex(lt)),H.isMesh)Z.wireframe===!0?(ne.setLineWidth(Z.wireframeLinewidth*Ge()),at.setMode(D.LINES)):at.setMode(D.TRIANGLES);else if(H.isLine){let Oe=Z.linewidth;Oe===void 0&&(Oe=1),ne.setLineWidth(Oe*Ge()),H.isLineSegments?at.setMode(D.LINES):H.isLineLoop?at.setMode(D.LINE_LOOP):at.setMode(D.LINE_STRIP)}else H.isPoints?at.setMode(D.POINTS):H.isSprite&&at.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))at.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Oe=H._multiDrawStarts,ft=H._multiDrawCounts,Je=H._multiDrawCount,Xt=Ce?C.get(Ce).bytesPerElement:1,Hi=W.get(Z).currentProgram.getUniforms();for(let Yt=0;Yt<Je;Yt++)Hi.setValue(D,"_gl_DrawID",Yt),at.render(Oe[Yt]/Xt,ft[Yt])}else if(H.isInstancedMesh)at.renderInstances(Ze,gt,H.count);else if(K.isInstancedBufferGeometry){const Oe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ft=Math.min(K.instanceCount,Oe);at.renderInstances(Ze,gt,ft)}else at.render(Ze,gt)};function ot(A,B,K){A.transparent===!0&&A.side===Bt&&A.forceSinglePass===!1?(A.side=$t,A.needsUpdate=!0,xs(A,B,K),A.side=gi,A.needsUpdate=!0,xs(A,B,K),A.side=Bt):xs(A,B,K)}this.compile=function(A,B,K=null){K===null&&(K=A),d=Pe.get(K),d.init(B),S.push(d),K.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),A!==K&&A.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();const Z=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const me=H.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){const De=me[we];ot(De,K,H),Z.add(De)}else ot(me,K,H),Z.add(me)}),d=S.pop(),Z},this.compileAsync=function(A,B,K=null){const Z=this.compile(A,B,K);return new Promise(H=>{function me(){if(Z.forEach(function(we){W.get(we).currentProgram.isReady()&&Z.delete(we)}),Z.size===0){H(A);return}setTimeout(me,10)}se.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let et=null;function Fn(A){et&&et(A)}function Sn(){xi.stop()}function mc(){xi.start()}const xi=new Bh;xi.setAnimationLoop(Fn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(A){et=A,fe.setAnimationLoop(A),A===null?xi.stop():xi.start()},fe.addEventListener("sessionstart",Sn),fe.addEventListener("sessionend",mc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(B),B=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,B,P),d=Pe.get(A,S.length),d.init(B),S.push(d),te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Fe.setFromProjectionMatrix(te,An,B.reversedDepth),j=this.localClippingEnabled,Te=I.init(this.clippingPlanes,j),p=ee.get(A,x.length),p.init(),x.push(p),fe.enabled===!0&&fe.isPresenting===!0){const me=M.xr.getDepthSensingMesh();me!==null&&Oa(me,B,-1/0,M.sortObjects)}Oa(A,B,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(J,ce),Ue=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ue&&Q.addToRenderList(p,A),this.info.render.frame++,Te===!0&&I.beginShadows();const K=d.state.shadowsArray;Y.render(K,A,B),Te===!0&&I.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,H=p.transmissive;if(d.setupLights(),B.isArrayCamera){const me=B.cameras;if(H.length>0)for(let we=0,De=me.length;we<De;we++){const Ce=me[we];vc(Z,H,A,Ce)}Ue&&Q.render(A);for(let we=0,De=me.length;we<De;we++){const Ce=me[we];gc(p,A,Ce,Ce.viewport)}}else H.length>0&&vc(Z,H,A,B),Ue&&Q.render(A),gc(p,A,B);P!==null&&b===0&&(re.updateMultisampleRenderTarget(P),re.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(M,A,B),xe.resetDefaultState(),g=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],Te===!0&&I.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Oa(A,B,K,Z){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Fe.intersectsSprite(A)){Z&&ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(te);const we=G.update(A),De=A.material;De.visible&&p.push(A,we,De,K,ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Fe.intersectsObject(A))){const we=G.update(A),De=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ve.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ve.copy(we.boundingSphere.center)),ve.applyMatrix4(A.matrixWorld).applyMatrix4(te)),Array.isArray(De)){const Ce=we.groups;for(let Be=0,He=Ce.length;Be<He;Be++){const ze=Ce[Be],Ze=De[ze.materialIndex];Ze&&Ze.visible&&p.push(A,we,Ze,K,ve.z,ze)}}else De.visible&&p.push(A,we,De,K,ve.z,null)}}const me=A.children;for(let we=0,De=me.length;we<De;we++)Oa(me[we],B,K,Z)}function gc(A,B,K,Z){const H=A.opaque,me=A.transmissive,we=A.transparent;d.setupLightsView(K),Te===!0&&I.setGlobalState(M.clippingPlanes,K),Z&&ne.viewport(E.copy(Z)),H.length>0&&_s(H,B,K),me.length>0&&_s(me,B,K),we.length>0&&_s(we,B,K),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function vc(A,B,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new zi(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ps:Un,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const me=d.state.transmissionRenderTarget[Z.id],we=Z.viewport||E;me.setSize(we.z*M.transmissionResolutionScale,we.w*M.transmissionResolutionScale);const De=M.getRenderTarget(),Ce=M.getActiveCubeFace(),Be=M.getActiveMipmapLevel();M.setRenderTarget(me),M.getClearColor(U),F=M.getClearAlpha(),F<1&&M.setClearColor(16777215,.5),M.clear(),Ue&&Q.render(K);const He=M.toneMapping;M.toneMapping=fi;const ze=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),Te===!0&&I.setGlobalState(M.clippingPlanes,Z),_s(A,K,Z),re.updateMultisampleRenderTarget(me),re.updateRenderTargetMipmap(me),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let rt=0,gt=B.length;rt<gt;rt++){const lt=B[rt],at=lt.object,Oe=lt.geometry,ft=lt.material,Je=lt.group;if(ft.side===Bt&&at.layers.test(Z.layers)){const Xt=ft.side;ft.side=$t,ft.needsUpdate=!0,_c(at,K,Z,Oe,ft,Je),ft.side=Xt,ft.needsUpdate=!0,Ze=!0}}Ze===!0&&(re.updateMultisampleRenderTarget(me),re.updateRenderTargetMipmap(me))}M.setRenderTarget(De,Ce,Be),M.setClearColor(U,F),ze!==void 0&&(Z.viewport=ze),M.toneMapping=He}function _s(A,B,K){const Z=B.isScene===!0?B.overrideMaterial:null;for(let H=0,me=A.length;H<me;H++){const we=A[H],De=we.object,Ce=we.geometry,Be=we.group;let He=we.material;He.allowOverride===!0&&Z!==null&&(He=Z),De.layers.test(K.layers)&&_c(De,B,K,Ce,He,Be)}}function _c(A,B,K,Z,H,me){A.onBeforeRender(M,B,K,Z,H,me),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(M,B,K,Z,A,me),H.transparent===!0&&H.side===Bt&&H.forceSinglePass===!1?(H.side=$t,H.needsUpdate=!0,M.renderBufferDirect(K,B,Z,H,A,me),H.side=gi,H.needsUpdate=!0,M.renderBufferDirect(K,B,Z,H,A,me),H.side=Bt):M.renderBufferDirect(K,B,Z,H,A,me),A.onAfterRender(M,B,K,Z,H,me)}function xs(A,B,K){B.isScene!==!0&&(B=Me);const Z=W.get(A),H=d.state.lights,me=d.state.shadowsArray,we=H.state.version,De=q.getParameters(A,H.state,me,B,K),Ce=q.getProgramCacheKey(De);let Be=Z.programs;Z.environment=A.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(A.isMeshStandardMaterial?ke:Ne).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",oe),Be=new Map,Z.programs=Be);let He=Be.get(Ce);if(He!==void 0){if(Z.currentProgram===He&&Z.lightsStateVersion===we)return Mc(A,De),He}else De.uniforms=q.getUniforms(A),A.onBeforeCompile(De,M),He=q.acquireProgram(De,Ce),Be.set(Ce,He),Z.uniforms=De.uniforms;const ze=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=I.uniform),Mc(A,De),Z.needsLights=lf(A),Z.lightsStateVersion=we,Z.needsLights&&(ze.ambientLightColor.value=H.state.ambient,ze.lightProbe.value=H.state.probe,ze.directionalLights.value=H.state.directional,ze.directionalLightShadows.value=H.state.directionalShadow,ze.spotLights.value=H.state.spot,ze.spotLightShadows.value=H.state.spotShadow,ze.rectAreaLights.value=H.state.rectArea,ze.ltc_1.value=H.state.rectAreaLTC1,ze.ltc_2.value=H.state.rectAreaLTC2,ze.pointLights.value=H.state.point,ze.pointLightShadows.value=H.state.pointShadow,ze.hemisphereLights.value=H.state.hemi,ze.directionalShadowMap.value=H.state.directionalShadowMap,ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ze.spotShadowMap.value=H.state.spotShadowMap,ze.spotLightMatrix.value=H.state.spotLightMatrix,ze.spotLightMap.value=H.state.spotLightMap,ze.pointShadowMap.value=H.state.pointShadowMap,ze.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=He,Z.uniformsList=null,He}function xc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=la.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Mc(A,B){const K=W.get(A);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function af(A,B,K,Z,H){B.isScene!==!0&&(B=Me),re.resetTextureUnits();const me=B.fog,we=Z.isMeshStandardMaterial?B.environment:null,De=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:br,Ce=(Z.isMeshStandardMaterial?ke:Ne).get(Z.envMap||we),Be=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,He=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!K.morphAttributes.position,Ze=!!K.morphAttributes.normal,rt=!!K.morphAttributes.color;let gt=fi;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gt=M.toneMapping);const lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,at=lt!==void 0?lt.length:0,Oe=W.get(Z),ft=d.state.lights;if(Te===!0&&(j===!0||A!==y)){const Nt=A===y&&Z.id===g;I.setState(Z,A,Nt)}let Je=!1;Z.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==ft.state.version||Oe.outputColorSpace!==De||H.isBatchedMesh&&Oe.batching===!1||!H.isBatchedMesh&&Oe.batching===!0||H.isBatchedMesh&&Oe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Oe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Oe.instancing===!1||!H.isInstancedMesh&&Oe.instancing===!0||H.isSkinnedMesh&&Oe.skinning===!1||!H.isSkinnedMesh&&Oe.skinning===!0||H.isInstancedMesh&&Oe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Oe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Oe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Oe.instancingMorph===!1&&H.morphTexture!==null||Oe.envMap!==Ce||Z.fog===!0&&Oe.fog!==me||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==I.numPlanes||Oe.numIntersection!==I.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==He||Oe.morphTargets!==ze||Oe.morphNormals!==Ze||Oe.morphColors!==rt||Oe.toneMapping!==gt||Oe.morphTargetsCount!==at)&&(Je=!0):(Je=!0,Oe.__version=Z.version);let Xt=Oe.currentProgram;Je===!0&&(Xt=xs(Z,B,H));let Hi=!1,Yt=!1,Lr=!1;const dt=Xt.getUniforms(),rn=Oe.uniforms;if(ne.useProgram(Xt.program)&&(Hi=!0,Yt=!0,Lr=!0),Z.id!==g&&(g=Z.id,Yt=!0),Hi||y!==A){ne.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(D,"projectionMatrix",A.projectionMatrix),dt.setValue(D,"viewMatrix",A.matrixWorldInverse);const Vt=dt.map.cameraPosition;Vt!==void 0&&Vt.setValue(D,Se.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&dt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,Yt=!0,Lr=!0)}if(H.isSkinnedMesh){dt.setOptional(D,H,"bindMatrix"),dt.setOptional(D,H,"bindMatrixInverse");const Nt=H.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),dt.setValue(D,"boneTexture",Nt.boneTexture,re))}H.isBatchedMesh&&(dt.setOptional(D,H,"batchingTexture"),dt.setValue(D,"batchingTexture",H._matricesTexture,re),dt.setOptional(D,H,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",H._indirectTexture,re),dt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(D,"batchingColorTexture",H._colorsTexture,re));const sn=K.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&X.update(H,K,Xt),(Yt||Oe.receiveShadow!==H.receiveShadow)&&(Oe.receiveShadow=H.receiveShadow,dt.setValue(D,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(rn.envMap.value=Ce,rn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),Yt&&(dt.setValue(D,"toneMappingExposure",M.toneMappingExposure),Oe.needsLights&&of(rn,Lr),me&&Z.fog===!0&&le.refreshFogUniforms(rn,me),le.refreshMaterialUniforms(rn,Z,O,$,d.state.transmissionRenderTarget[A.id]),la.upload(D,xc(Oe),rn,re)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(la.upload(D,xc(Oe),rn,re),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue(D,"center",H.center),dt.setValue(D,"modelViewMatrix",H.modelViewMatrix),dt.setValue(D,"normalMatrix",H.normalMatrix),dt.setValue(D,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Nt=Z.uniformsGroups;for(let Vt=0,Ba=Nt.length;Vt<Ba;Vt++){const Mi=Nt[Vt];Ve.update(Mi,Xt),Ve.bind(Mi,Xt)}}return Xt}function of(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function lf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,B,K){const Z=W.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),W.get(A.texture).__webglTexture=B,W.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const K=W.get(A);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0};const cf=D.createFramebuffer();this.setRenderTarget=function(A,B=0,K=0){P=A,R=B,b=K;let Z=!0,H=null,me=!1,we=!1;if(A){const Ce=W.get(A);if(Ce.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Ce.__webglFramebuffer===void 0)re.setupRenderTarget(A);else if(Ce.__hasExternalTextures)re.rebindTextures(A,W.get(A.texture).__webglTexture,W.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ze=A.depthTexture;if(Ce.__boundDepthTexture!==ze){if(ze!==null&&W.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(A)}}const Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(we=!0);const He=W.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[B])?H=He[B][K]:H=He[B],me=!0):A.samples>0&&re.useMultisampledRTT(A)===!1?H=W.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[K]:H=He,E.copy(A.viewport),L.copy(A.scissor),N=A.scissorTest}else E.copy(ue).multiplyScalar(O).floor(),L.copy(Ee).multiplyScalar(O).floor(),N=pe;if(K!==0&&(H=cf),ne.bindFramebuffer(D.FRAMEBUFFER,H)&&Z&&ne.drawBuffers(A,H),ne.viewport(E),ne.scissor(L),ne.setScissorTest(N),me){const Ce=W.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,K)}else if(we){const Ce=B;for(let Be=0;Be<A.textures.length;Be++){const He=W.get(A.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,He.__webglTexture,K,Ce)}}else if(A!==null&&K!==0){const Ce=W.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ce.__webglTexture,K)}g=-1},this.readRenderTargetPixels=function(A,B,K,Z,H,me,we,De=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){ne.bindFramebuffer(D.FRAMEBUFFER,Ce);try{const Be=A.textures[De],He=Be.format,ze=Be.type;if(!ie.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Z&&K>=0&&K<=A.height-H&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(B,K,Z,H,Ae.convert(He),Ae.convert(ze),me))}finally{const Be=P!==null?W.get(P).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,B,K,Z,H,me,we,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce)if(B>=0&&B<=A.width-Z&&K>=0&&K<=A.height-H){ne.bindFramebuffer(D.FRAMEBUFFER,Ce);const Be=A.textures[De],He=Be.format,ze=Be.type;if(!ie.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(B,K,Z,H,Ae.convert(He),Ae.convert(ze),0);const rt=P!==null?W.get(P).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,rt);const gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Tp(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.deleteBuffer(Ze),D.deleteSync(gt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,K=0){const Z=Math.pow(2,-K),H=Math.floor(A.image.width*Z),me=Math.floor(A.image.height*Z),we=B!==null?B.x:0,De=B!==null?B.y:0;re.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,we,De,H,me),ne.unbindTexture()};const uf=D.createFramebuffer(),hf=D.createFramebuffer();this.copyTextureToTexture=function(A,B,K=null,Z=null,H=0,me=null){me===null&&(H!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=H,H=0):me=0);let we,De,Ce,Be,He,ze,Ze,rt,gt;const lt=A.isCompressedTexture?A.mipmaps[me]:A.image;if(K!==null)we=K.max.x-K.min.x,De=K.max.y-K.min.y,Ce=K.isBox3?K.max.z-K.min.z:1,Be=K.min.x,He=K.min.y,ze=K.isBox3?K.min.z:0;else{const sn=Math.pow(2,-H);we=Math.floor(lt.width*sn),De=Math.floor(lt.height*sn),A.isDataArrayTexture?Ce=lt.depth:A.isData3DTexture?Ce=Math.floor(lt.depth*sn):Ce=1,Be=0,He=0,ze=0}Z!==null?(Ze=Z.x,rt=Z.y,gt=Z.z):(Ze=0,rt=0,gt=0);const at=Ae.convert(B.format),Oe=Ae.convert(B.type);let ft;B.isData3DTexture?(re.setTexture3D(B,0),ft=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(re.setTexture2DArray(B,0),ft=D.TEXTURE_2D_ARRAY):(re.setTexture2D(B,0),ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const Je=D.getParameter(D.UNPACK_ROW_LENGTH),Xt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Hi=D.getParameter(D.UNPACK_SKIP_PIXELS),Yt=D.getParameter(D.UNPACK_SKIP_ROWS),Lr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ze);const dt=A.isDataArrayTexture||A.isData3DTexture,rn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const sn=W.get(A),Nt=W.get(B),Vt=W.get(sn.__renderTarget),Ba=W.get(Nt.__renderTarget);ne.bindFramebuffer(D.READ_FRAMEBUFFER,Vt.__webglFramebuffer),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let Mi=0;Mi<Ce;Mi++)dt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,W.get(A).__webglTexture,H,ze+Mi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,W.get(B).__webglTexture,me,gt+Mi)),D.blitFramebuffer(Be,He,we,De,Ze,rt,we,De,D.DEPTH_BUFFER_BIT,D.NEAREST);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||W.has(A)){const sn=W.get(A),Nt=W.get(B);ne.bindFramebuffer(D.READ_FRAMEBUFFER,uf),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,hf);for(let Vt=0;Vt<Ce;Vt++)dt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,H,ze+Vt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,H),rn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.__webglTexture,me,gt+Vt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,me),H!==0?D.blitFramebuffer(Be,He,we,De,Ze,rt,we,De,D.COLOR_BUFFER_BIT,D.NEAREST):rn?D.copyTexSubImage3D(ft,me,Ze,rt,gt+Vt,Be,He,we,De):D.copyTexSubImage2D(ft,me,Ze,rt,Be,He,we,De);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(ft,me,Ze,rt,gt,we,De,Ce,at,Oe,lt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(ft,me,Ze,rt,gt,we,De,Ce,at,lt.data):D.texSubImage3D(ft,me,Ze,rt,gt,we,De,Ce,at,Oe,lt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,me,Ze,rt,we,De,at,Oe,lt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,me,Ze,rt,lt.width,lt.height,at,lt.data):D.texSubImage2D(D.TEXTURE_2D,me,Ze,rt,we,De,at,Oe,lt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Je),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Hi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Lr),me===0&&B.generateMipmaps&&D.generateMipmap(ft),ne.unbindTexture()},this.initRenderTarget=function(A){W.get(A).__webglFramebuffer===void 0&&re.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?re.setTextureCube(A,0):A.isData3DTexture?re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?re.setTexture2DArray(A,0):re.setTexture2D(A,0),ne.unbindTexture()},this.resetState=function(){R=0,b=0,P=null,ne.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}function wx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,u=new Mt;let h=0;for(let c=0;c<n.length;++c){const l=n[c];let f=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in l.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(l.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in l.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(l.morphAttributes[m])}if(e){let m;if(t)m=l.index.count;else if(l.attributes.position!==void 0)m=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,m,c),h+=m}}if(t){let c=0;const l=[];for(let f=0;f<n.length;++f){const m=n[f].index;for(let v=0;v<m.count;++v)l.push(m.getX(v)+c);c+=n[f].attributes.position.count}u.setIndex(l)}for(const c in s){const l=Nu(s[c]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;u.setAttribute(c,l)}for(const c in a){const l=a[c][0].length;if(l===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[c]=[];for(let f=0;f<l;++f){const m=[];for(let _=0;_<a[c].length;++_)m.push(a[c][_][f]);const v=Nu(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;u.morphAttributes[c].push(v)}}return u}function Nu(n){let e,t,i,r=-1,s=0;for(let h=0;h<n.length;++h){const c=n[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const a=new e(s),o=new Ct(a,t,i);let u=0;for(let h=0;h<n.length;++h){const c=n[h];if(c.isInterleavedBufferAttribute){const l=u/t;for(let f=0,m=c.count;f<m;f++)for(let v=0;v<t;v++){const _=c.getComponent(f,v);o.setComponent(f+l,v,_)}}else a.set(c.array,u);u+=c.count*t}return r!==void 0&&(o.gpuType=r),o}const ca=Math.PI,bn=2*ca,Eo=new Map,To=new Map;function hn(n,e=.72,t=.27,i=0){const r=[n,e,t,i].join();return Eo.has(r)||Eo.set(r,new hc({color:n,metalness:e,roughness:t,emissive:n,emissiveIntensity:i})),Eo.get(r)}const $n=hn(11845582,.91,.24),ii=hn(15199730,.95,.18),Gt=hn(6910592,.92,.31),_t=hn(2699065,.78,.265),Gn=hn(1448227,.48,.32),vt=hn(329227,.38,.43),Xn=hn(14979125,.78,.26),ri=hn(14869478,.36,.23);function Xh(n,e){const r=new Float32Array(524288);for(let u=0;u<256;u++)for(let h=0;h<512;h++){const c=h/512,l=u/256,f=(h+u*512)*4;let m=.035+.18*l+.37*Math.pow(l,6);l>.53&&l<.89&&(c>.045&&c<.11||c>.47&&c<.61||c>.765&&c<.81)&&(m=3.5),l>.73&&l<.82&&c>.15&&c<.38&&(m=5),l>.3&&l<.47&&(c>.8||c<.21)&&(m=1.7),l>.44&&l<.5&&c>.28&&c<.74&&(m=1.8),l>.89&&(m=1.12),l<.15&&(m=.07),r.set([m*.92,m*.98,m*1.12,1],f)}const s=new wh(r,512,256,un,xn);s.mapping=pa,s.needsUpdate=!0;const a=new Rl(e);n.environment=a.fromEquirectangular(s).texture,s.dispose(),a.dispose(),n.environmentIntensity=.72;const o=(u,h,c)=>{let l=new Hm(h,c);l.position.set(...u),n.add(l)};o([-3,6,4],16774629,1.76),o([2,2,-3],11194367,2.62),o([-4,-2,-2],16738844,1.18),n.add(new zm(15265023,9987139,.43))}function Ax(n,e){const t=n+"-"+e;if(To.has(t))return To.get(t);const i=new Map;function r(c,l,f=0,m=0,v=0,_=0){const p=c.index?c.toNonIndexed():c;p.translate(f,m,v).rotateY(_),i.has(l)||i.set(l,[]),i.get(l).push(p)}function s(c,l,f,m,v=c,_=80,p=0,d=0,x=0){r(new gs(v,c,f-l,_),m,p,(l+f)*.5,d,x)}function a(c,l,f,m,v=80){r(new uc(c,l,6,v).rotateX(ca/2),m,0,f)}function o(c,l,f,m,v,_=0,p=0){let d=new Uh(c.map(([S,M])=>new _e(S,-M))),x=new lc(d,{depth:f,bevelThickness:m,bevelSize:m,bevelSegments:1,curveSegments:4});x.rotateX(-ca/2),p&&x.applyMatrix4(new nt().makeShear(p,0,0,0,0,0)).computeVertexNormals(),r(x,v,0,l,0,_)}function u(c,l,f,m,v=.084){s(v*1.2,f-.02,f+.008,vt,v*1.2,12,c,l,m),s(v,f+.009,f+.042,$n,v*.94,8,c,l,m),s(v*.58,f+.042,f+.044,vt,v*.58,6,c,l,m)}if(e>=(n===0?8:5)){const c=e===(n===0?9:6),l=c?10:6,f=c?Xn:ri;for(let m=0;m<l;m++){const v=m*bn/l;n===0?(o([[1.1,-.15],[1.94,-.25],[2.41,.13],[1.65,.18]],.68,.1,.035,f,v),o([[1.28,-.066],[1.88,-.15],[2.26,.081],[1.72,.094]],.81,.05,.018,m%2?"glow":"paint",v),u(1.46,0,.87,v)):n===1?(s(.21,-.12,.135,c?_t:Gn,.16,6,1.7,0,v),u(1.7,0,.14,v,.12)):n===2?(o([[1.33,-.29],[1.66,-.29],[1.84,.04],[1.61,.34],[1.33,.25]],-.54,.34,.043,"paint",v),s(.09,-.2,-.144,f,.12,6,1.61,0,v)):n===3?r(new Jt(.095,.54,.135).rotateX(.34),f,.85,-.84,0,v):s(.042,-1.56,-1.39,f,.075,6,.22,0,v)}if(n===0&&a(1.09,.047,.88,"glow",l),n===1&&a(1.81,.035,.035,"glow",40),n===3)for(let m=0;m<4;m++)a(.83,.047,-.65-.125*m,m%2?f:"glow");n===4&&a(.28,.045,-1.49,"glow",l),e=(c?[3,0,3,4,3]:[1,4,0,3,2])[n]}if(n===0){const c=[6,4,5,3,8,6,2,4][e],l=[$n,_t,ii,ii,Gt,ii,$n,Gt][e];s(1.65,.14,.295,vt,1.69,36),s(1.69,.295,.36,"glow",1.68),s(1.67,.36,.43,_t,1.57,36),s(1.27,.425,.545,vt,1.12,24);for(let f=0;f<c;f++){let m=f*bn/c;const v=[1,1.18,1.1,1.32,.74,1,1,1][e],_=(d,x,S,M,w,R=0)=>o(d.map(([b,P])=>[b,P*v]),x,S,M,w,m,R);if(e>=5){const d=e===5?[[1,-.46],[1.45,-.98],[2,-1.19],[2.27,-1.13],[1.96,-.64],[2.08,.23],[1.75,.94],[1.2,.71],[1.55,.17],[1.48,-.19]]:e===6?[[.24,-1.26],[.57,-2.13],[1.38,-2.08],[2.1,-1.37],[2.51,-.48],[2.42,.57],[1.92,1.52],[1.14,2.05],[.25,2.27],[.99,1.58],[1.28,.61],[1.07,-.26],[.49,-.79]]:[[.8,-.7],[1.69,-1.18],[2.15,-1.05],[2.4,-.8],[2.4,-.27],[2.14,-.18],[2.14,.18],[2.4,.27],[2.4,.8],[2.15,1.05],[1.69,1.18],[.8,.7]],x=S=>d.map(([M,w])=>[1.52+(M-1.52)*S,w*S]);if(_(x(.96),.035,.14,.035,Gn),_(d,.235,.126,.051,l),_(x(.9),.402,.038,.019,"shade"),e===5)_([[.82,-.34],[1.45,-.83],[2.05,-1.04],[1.73,-.51],[1.86,.24],[1.53,.65],[1.33,.47],[1.43,.06],[.85,.13]],.46,.14,.033,"paint"),_([[1.1,-.32],[1.82,-.88],[1.58,-.4],[1.65,.18],[1.42,-.17]],.613,.04,.015,"glow"),_([[1.74,.51],[1.96,.19],[1.83,-.4],[2.03,.2]],.46,.078,.009,_t),u(1.12,-.12,.648,m);else if(e===6)_([[.61,-1.46],[.86,-1.93],[1.55,-1.66],[2.14,-.84],[2.27,.16],[1.92,1.19],[.96,1.88],[1.5,.95],[1.45,.28],[.84,-.02],[.65,-.64]],.46,.145,.035,"paint"),_([[1.37,-1.67],[2.01,-.79],[2.13,.09],[1.86,1.03],[1.44,1.41],[1.84,.33],[1.79,-.54]],.608,.042,.017,_t),_([[1.91,-.66],[2.07,.06],[1.86,.91],[1.95,.055]],.65,.014,.012,"glow"),s(.33,.6,.67,Xn,.295,12,1.26,-.96,m),u(1.26,-.96,.67,m,.165),u(1.71,.66,.627,m);else{_([[.83,-.6],[1.65,-1],[1.98,-.84],[1.96,.84],[1.65,1],[.83,.6]],.455,.145,.04,"paint");for(const S of[-1,1])_([[1.88,.34],[2.35,.34],[2.35,.73],[2.1,.97],[1.84,.85]].map(([M,w])=>[M,w*S]),.468,.17,.032,ii),u(1.61,.694*S,.633,m,.11);_([[1,-.28],[1.32,-.52],[1.88,-.44],[1.88,.44],[1.32,.52],[1,.28]],.59,.05,.024,_t);for(let S=0;S<3;S++){const M=1.16+S*.22;_([[M,-.31],[M+.105,-.31],[M+.25,0],[M+.105,.31],[M,.31],[M+.13,0]],.652,.015,.01,S===2?"glow":Xn)}}continue}const p=e===3?[[.88,-.44],[1.61,-1.19],[2.35,-.71],[2.56,-.37],[2.18,-.44],[2.04,.1],[1.32,1.38],[.99,1.15],[1.13,.64]]:e===4?[[1,-.4],[1.94,-1.25],[2.4,-.98],[2.41,.4],[2.06,1.28],[1.4,1.29],[.89,.67]]:e===2?[[1,-.3],[1.4,-.9],[2.26,-.91],[2.1,-.46],[2.13,.06],[2.5,.54],[1.83,.6],[1.54,1.14],[1.17,.88]]:[[1.13,-.56],[1.84,-.91],[2.36,-.66],[2.47,-.17],[2.16,-.23],[2.02,.53],[1.44,1.23],[1.18,.95]];e===3&&(_([[.63,1.04],[.79,1.14],[1.15,1.2],[1.32,1.52],[.56,1.37],[.33,1.21]],.185,.16,.035,"paint"),_([[.53,1.22],[.87,1.25],[1.06,1.37],[.66,1.32]],.37,.012,.008,"glow"),_([[1.58,-.91],[1.68,-1.085],[2.25,-.737],[1.97,-.776]],.404,.02,.012,"glow")),e===4&&(_([[2.12,.13],[2.32,-.042],[2.29,.35],[2.11,.75]],.4,.06,.022,"paint"),u(2.2,.29,.483,m,.06)),_(p,.045,.225,.053,Gn),_(p,.268,.15,.045,l,-.03),_([[1.06,-.48],[1.56,-.935],[2.01,-.73],[2.225,-.56],[1.99,.09],[1.72,.46],[1.33,.44],[1.12,.24]],.409,.117,.045,vt,-.01),_([[1.05,-.41],[1.5,-.86],[1.94,-.68],[2.12,-.49],[1.87,.058],[1.53,.44],[1.08,.24]],.57,.15,.045,"paint",-.074),_([[1.31,-.46],[1.56,-.732],[1.91,-.57],[1.78,-.493],[1.52,-.495]],.766,.013,.01,"light",-.074),_([[1.63,-.13],[2,-.41],[1.82,.015],[1.53,.28]],.767,.014,.01,"shade",-.074),_([[.8,-.486],[1.21,-.56],[1.53,-.41],[1.17,.12],[.94,.69],[.677,.49]],.586,.16,.04,_t,-.056),_([[.745,.335],[1.12,-.266],[1.434,-.39],[1.14,.04],[.98,.45]],.777,.022,.012,ii,-.056),_([[1.473,.619],[1.96,.135],[1.936,.385],[1.51,.919]],.38,.097,.02,_t);for(let d=0;d<3;d++){const x=1.57+.104*d,S=.642-.11*d;_([[x-.02,S+.046],[x+.04,S-.02],[x+.061,S+.072],[x,S+.14]],.497,.01,.007,vt)}_([[2.074,-.691],[2.314,-.567],[2.374,-.31],[2.27,-.365]],.418,.05,.012,_t,-.025),u(1.34,.552,.452,m,.076),u(1.399,-.26,.672,m,.06)}s(.99,.43,.63,vt,.959,12),s(.944,.624,.743,Gt,.87,12),s(.88,.742,.789,"paint",.858,12),s(.824,.79,.829,vt,.81,12),s(.747,.83,.891,$n,.705,12),s(.659,.89,.917,_t,.636,12),s(.6,.912,.933,vt,.581,12),a(.558,.014,.931,"glow",48);for(let f=0;f<12;f++){let m=f*ca/6;o([[.746,-.099],[.809,-.074],[.805,.141],[.757,.116]],.83,.016,.006,f%2?"glow":Gt,m)}o([[-.443,-.239],[-.217,-.239],[.011,.111],[.22,-.239],[.435,-.239],[.067,.339],[-.056,.339]],.94,.024,.011,"paint"),o([[-.13,-.237],[.131,-.237],[0,-.028]],.944,.023,.006,"glow")}else if(n===1){const c=[Gt,ii,$n,Xn,ri][e];s(1.71,-.28,.09,vt,1.77),s(1.77,-.19,.045,c,1.829,48),a(1.781,.029,-.098,vt);const l=[12,8,16,10,6][e];for(let f=0;f<l;f++){const m=f*bn/l,v=4.53/l;o([[1.38,-v*.96],[1.95,-v],[2.013,-v*.29],[1.96,v],[1.4,v*.9]],-.162,.215,.039,c,m),o([[1.86,-v*.6],[2.016,-v*.22],[1.995,v*.37],[1.86,v*.06]],-.12,.074,.01,f%2?_t:"paint",m)}if(e===3&&(a(1.55,.082,.08,Xn,56),a(1.42,.021,.108,"glow")),e===4)for(let f=0;f<6;f++){const m=f*bn/6;s(.22,.094,.142,vt,.21,8,1.53,0,m),s(.125,.143,.155,"paint",.09,8,1.53,0,m)}a(1.24,.068,.084,_t),a(.93,.025,.087,"paint"),s(.74,.087,.12,Gt,.7,12),s(.645,.12,.151,_t,.638,12),s(.436,.151,.17,vt,.423,8);for(let f=0;f<8;f++)u(1.095,0,.079,f*bn/8)}else if(n===2){let c=[Gn,ri,_t,vt,Gt][e];s(1.17,-.645,-.214,vt,1.74,48),s(1.386,-.534,-.33,c,1.695,36),s(1.54,-.334,-.263,"glow",1.7),s(1.45,-.272,-.19,Gn,1.65),s(1.39,-.196,-.166,c,1.34,24),a(1.42,.019,-.172,"paint"),s(.93,-.166,-.132,vt,.912,24),a(.78,.055,-.126,Gt,24),s(.52,-.132,-.084,_t,.48,12),s(.34,-.084,-.078,vt,.33,6);let l=[8,6,12,10,5][e];for(let f=0;f<l;f++){let m=f*bn/l,v=3.63/l;o([[.93,-.08],[1.255,-.168],[1.32,.014],[1.21,.14],[.94,.144]],-.16,.038,.014,f%3===0?"paint":Gn,m),u(1.53,-.04,-.196,m,.062),o([[1.08,-v*.6],[1.56,-v],[1.785,-v*.73],[1.698,v*.35],[1.325,v]],-.475,.191,.035,f%3===0?"paint":c,m),o([[1.49,-v*.74],[1.799,-v*.65],[1.732,-v*.119],[1.57,v*.14]],-.453,.09,.014,vt,m)}if(s(1.24,-.635,-.546,Gt,1.33,24),e===3)for(let f=0;f<3;f++)a(1.384+.1*f,.043,-.55+f*.085,f===1?"paint":_t,30);if(e===4)for(let f=0;f<5;f++)o([[1.1,-.38],[1.74,-.5],[1.91,0],[1.74,.5],[1.22,.35]],-.51,.149,.052,"paint",bn*f/5);a(1.21,.036,-.623,"paint")}else if(n===3){let c=[Xn,ri,$n,_t,Xn][e];s(.57,-1.21,-.5,_t,1.15,14),s(1.06,-.51,-.471,c,1.018,14),s(.88,-.471,-.457,Gn,.854,14),a(.75,.03,-.455,"glow"),s(.56,-.459,-.398,"paint",.526,8),s(.43,-.397,-.371,Gt,.42,6),s(.27,-.37,-.356,vt,.26,6),s(.68,-1.071,-.924,"paint",.856,12),s(.868,-.921,-.76,c,1.036,12),s(.993,-.79,-.63,Gn,1.147,12);for(let l=0;l<12;l++){let f=l*bn/12;o([[.573,-.118],[.8,-.096],[.841,.124],[.632,.105]],-1.024,.26,.028,l%2?"paint":c,f)}if(e===3)for(let l=0;l<3;l++)a(.686+l*.117,.044,-1.04+l*.14,l===1?"glow":"paint",48);if(e===4)for(let l=0;l<8;l++)o([[.51,-.05],[.97,-.22],[.88,.19],[.63,.25]],-1.002,.201,.025,Xn,l*bn/8);a(.616,.048,-1.098,vt),a(.526,.058,-1.135,c)}else{const c=[.202,.041,.255,.14,.211][e];if(s(.32,-1.31,-1.04,Gt,.486,16),s(.417,-1.047,-1.01,_t,.38,12),a(.33,.022,-1.009,"paint",24),s(.23,-1.014,-.95,vt,.208,8),s(.12,-.95,-.922,$n,.112,6),s(.33,-1.347,-1.284,"paint",.422,16),e===3?(s(.26,-1.426,-1.34,ii,.383,24),r(new Na(.195,32,16),"paint",0,-1.419)):s(c,-1.581,-1.346,[Gn,ri,vt,ri,$n][e],.392,16),e===4)for(let l=0;l<10;l++)o([[.17,-.055],[.301,-.076],[.264,.02],[.19,.07]],-1.568,.122,.012,Gt,bn*l/10);a(.342,.027,-1.405,_t,28),s(c*.7,-1.615,-1.575,e===1?ri:_t,c,16),e===2&&a(.291,.034,-1.495,"paint",32)}const h=Array.from(i,([c,l])=>[c,wx(l)]);return To.set(t,h),h}function Pl(n,e=0){const t=new Pt;return n.forEach((i,r)=>{const s=Array.isArray(e)?e[r]:e,a=new Ye(Cn[s]),o={paint:hn(Cn[s],.5,.246,.12),glow:hn(Cn[s],.36,.24,1.25),light:hn("#"+a.clone().lerp(new Ye("#fffcde"),.25).getHexString(),.63,.21),shade:hn("#"+a.clone().multiplyScalar(.29).getHexString(),.76,.26)};let u=new Pt;for(const[h,c]of Ax(r,i)){const l=r===1&&[Gt,ii,$n,Xn,ri][i]===h?o.paint:r===2&&h===_t?o.shade:r===4&&h===Gt?o.paint:null;u.add(new ht(c,l||o[h]||h))}t.add(u)}),t}function Rx(n){const e=new $h({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),t=new bl,i=new Wt(30,1,.1,100);Xh(t,e);const r=new Pt;t.add(r);const s=new Map,a=new bl;a.environment=t.environment,a.environmentIntensity=1.1;for(const b of t.children)b.isLight&&a.add(b.clone());const o=new ka(-1,1,.8,-.8,.01,100);o.position.set(-2,6,10),o.lookAt(0,0,0);const u=document.createElement("canvas"),h=u.getContext("2d");function c(b,P=-1){const{ids:g}=b,y=nn(b),E=[P<0?y:y[P],P,P<0?g.join(""):g[P]].join();if(s.has(E))return s.get(E);o.position.set(-2,P>=2?-3.75:6,10),o.lookAt(0,0,0);let L=Pl(g,y);P>=0&&(L=L.children[P]);const N=new _i().setFromObject(L),U=2/Math.max(N.max.x-N.min.x,N.max.z-N.min.z,(N.max.y-N.min.y)*1.6);L.scale.setScalar(U*.94),L.position.copy(N.getCenter(new k)).multiplyScalar(-U*.94),a.add(L);let F=P<0?312:180,V=F*.8;e.setSize(F,V,!1),e.render(a,o),u.width=F,u.height=V,h.drawImage(n,0,0),a.remove(L);const $=u.toDataURL();return s.size>110&&s.clear(),s.set(E,$),$}let l,f=!1,m=0,v=.12,_=.41,p=0,d=0,x=null,S=-1,M=!0;function w(b){l=Pl(b.ids,nn(b)),r.clear(),r.add(l)}function R(b){const P=Math.min(.05,(b-d)*.001);d=b;let g=n.clientWidth,y=n.clientHeight;if(!M||!g||!y||!l)return;const E=Math.min(devicePixelRatio,1.75);(n.width!==Math.floor(g*E)||n.height!==Math.floor(y*E))&&e.setSize(Math.floor(g*E),Math.floor(y*E),!1),i.aspect=g/y;const L=f||S>=0;m+=((L?1:0)-m)*(1-Math.exp(-P*8));const N=Math.max(6.24,i.aspect*6.12)+m*Math.max(.2,i.aspect*3.5);i.position.z=N/(2*Math.tan(Math.PI/12)*i.aspect),i.updateProjectionMatrix(),x||(v+=p*P,p*=Math.exp(-P*4),L||(v+=P*.205)),r.rotation.x=_,r.rotation.z=-.145+m*.145,r.position.y=.2+Math.sin(b*.0019)*.047,l.rotation.y=v,l.children.forEach((U,F)=>{U.position.y=[-0,-.04,-.095,-.18,-.29][F]+[2.07,.61,-.3,-1.12,-1.87][F]*m;const V=F===S?1.13:1;U.scale.setScalar(oa.lerp(U.scale.x,V,P*9))}),e.render(t,i)}return n.onpointerdown=b=>{b.preventDefault(),n.setPointerCapture(b.pointerId),x={x:b.clientX,y:b.clientY},p=0},n.onpointermove=b=>{if(!x)return;const P=b.clientX-x.x,g=b.clientY-x.y;v+=P*.012,_=oa.clamp(_+g*.008,-.81,1.46),p=oa.clamp(P*.29,-5,5),x={x:b.clientX,y:b.clientY}},n.onlostpointercapture=()=>x=null,n.ondblclick=()=>{_=.41,v=0,p=0},{photo:c,update:w,render:R,explode(b){f=b,_=b?.31:.41},select(b){S=b,_=b>=0||f?.32:.41},visible(b){M=b}}}let ct,gr,Ll,li=!1,Dl=[];try{li=localStorage.getItem("vortex.sound")==="off"}catch{}const Yh=(n,e,t)=>Math.min(t,Math.max(e,n));function dc(){if(li||!window.AudioContext)return!1;if(!ct){ct=new AudioContext;const n=ct.createDynamicsCompressor();n.threshold.value=-13,n.ratio.value=6,n.attack.value=.003,n.release.value=.14,gr=ct.createGain(),gr.gain.value=.44,gr.connect(n).connect(ct.destination),Ll=ct.createBuffer(1,ct.sampleRate*2,ct.sampleRate);const e=Ll.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}return ct.state==="suspended"&&ct.resume(),!0}function Kh(){li=!li;try{localStorage.setItem("vortex.sound",li?"off":"on")}catch{}gr&&gr.gain.setTargetAtTime(li?0:.44,ct.currentTime,.012),li&&ua()}function ba(){return li}function qh(n){const e=ct.createStereoPanner();return e.pan.value=Yh(n/7,-.85,.85),e.connect(gr),e}function Zh(n,e,t="bandpass"){const i=ct.createBufferSource(),r=ct.createBiquadFilter();return i.buffer=Ll,i.loop=!0,r.type=t,r.frequency.value=n,r.Q.value=e,i.connect(r),{source:i,filter:r}}function jh(n,e){const t=qh(n),i=ct.currentTime;function r(o,u,h,c){const l=ct.createGain();return l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(h*e,o+c),l.gain.exponentialRampToValueAtTime(1e-5,o+u),l.connect(t),l}function s(o,u,h,c,l=0,f="sine"){const m=ct.createOscillator(),v=i+l;m.type=f,m.frequency.setValueAtTime(o,v),m.frequency.exponentialRampToValueAtTime(u,v+h*.84),m.connect(r(v,h,c,.0015)),m.start(v),m.stop(v+h)}function a(o,u,h,c,l,f=0,m=.001){const{source:v,filter:_}=Zh(o,h),p=i+f;_.frequency.setValueAtTime(o,p),_.frequency.exponentialRampToValueAtTime(u,p+c),_.connect(r(p,c,l,m)),v.start(p,Math.random()),v.stop(p+c)}return{tone:s,spray:a}}function ku({x:n,intensity:e,kind:t,special:i,ground:r,ability:s,blocked:a,boosted:o,critical:u}){if(!dc())return;const h=t==="wall",c=e,{tone:l,spray:f}=jh(n,(h?.46:i?1.12:.94)*(.34+.66*c));if(u){f(4200,670,.85,.18,1.05,.013),l(227,42,.42,.87,.04);for(let p=0;p<4;p++)l(1320+p*310,680,.1,.18,.05+p*.035,"triangle")}const m=(h?.66:1)*(.91+Math.random()*.18)*(1.1-c*.17);f(6750,1550,.67,.056,1.23),f(1340,280,1,.13,.86,.003),l((h?113:167)+c*54,39,.19+.11*c,.82);const v=m*[725,922,818][r];[1,1.743,2.31,3.76,5.12].forEach((p,d)=>{const x=v*p;l(x,x*.994,(.26+c*.12)*[.9,1.35,1.16][r]/(1+.22*d),.23/(1+d*.56),.002+d*9e-4)});const _=[3,5,4][r];for(let p=0;p<_;p++){const d=.019+p*.026+Math.random()*.022;f([1180,7580,4950][r]*(.75+Math.random()*.55),[380,4620,1800][r],1.8,.047,.47/(1+p*.34),d)}if(a?(l(770,430,.28,.37),f(5600,250,.81,.32,.59,.006)):o&&l(179,34,.26,.98),i)if(l(106,24,.66,1.21,.022),f(4650,108,.75,.56,1.05,.009,.022),l(326,320,.51,.27,.038),s===3)for(const p of[.018,.056,.079,.153,.208])f(8800,740,1,.076,.64,p);else s===4&&(f(2200,7600,2,.49,.67,.074,.078),l(2582,2334,.62,.11,.079))}function jt(n="click",e=1){if(!dc())return;const{tone:t,spray:i}=jh(0,e);n==="warning"?(i(550,3650,3,.32,.7),t(215,550,.28,.25,0,"triangle")):n==="brake"?(i(3200,280,1.23,.45,1.1),t(243,65,.37,.28,0,"triangle")):n==="claim"||n==="lap"?(i(380,2900,1.6,.47,.65,0,.1),t(180,n==="claim"?555:908,.38,.23,0,"triangle")):n==="start"?(i(380,5400,1.15,.65,1.55,0,.066),t(54,344,.56,.38,0,"triangle"),t(224,53,.33,.72,.025)):n==="attack"?(i(310,4120,1.7,.32,1.46,.002,.052),t(150,52,.24,.65)):n==="defense"?(i(5200,720,1.3,.46,.88),t(260,645,.33,.26),t(911,1660,.21,.093)):n==="special"?(i(270,5100,.82,.51,1.42,0,.13),t(76,622,.46,.24,0,"triangle"),t(128,38,.32,.63,.09)):n==="equip"||n==="upgrade"?(i(4100,540,1.3,.096,.43),t(187,66,.19,.46),t(1717,1480,.085,.096,.026),n==="upgrade"&&(i(320,3800,.73,.46,.57,.02,.084),t(286,917,.35,.18,.07),t(795,750,.44,.134,.15))):t(743,403,.075,.12,0,"triangle")}function Cx(){const n=ct.createOscillator(),e=ct.createOscillator(),t=ct.createGain(),i=ct.createGain(),r=qh(0),{source:s,filter:a}=Zh(520,1.23),o=ct.createGain();return i.gain.value=0,o.gain.value=.48,t.gain.value=.26,n.type="triangle",n.connect(i),e.connect(t).connect(i),a.connect(o).connect(i),i.connect(r),n.start(),e.start(),s.start(0,Math.random()),{o:n,h:e,amp:i,filter:a,drag:o,balance:r,source:s}}function Px(n,e,t){if(!dc())return;const i=ct.currentTime;n.forEach((r,s)=>{const a=Dl[s]??=Cx(),o=Math.min(1,Math.hypot(r.vx,r.vz)/11),u=r.rpm/600,h=36+u*103+o*18+s*8,c=(l,f)=>l.setTargetAtTime(f,i,.055);c(a.o.frequency,h),c(a.h.frequency,h*2.87),c(a.filter.frequency,[512,1140,2100][e]+o*710+u*420),c(a.drag.gain,[.99,.45,.72][e]*(1+o)),c(a.amp.gain,.022+u*.054+o*.026+(r.buff>0?.03:0)),c(a.balance.pan,Yh(t(r)/7,-.82,.82))})}function ua(){for(const{o:n,h:e,amp:t,source:i}of Dl){t.gain.setTargetAtTime(0,ct.currentTime,.016);for(const r of[n,e,i])r.stop(ct.currentTime+.11)}Dl=[]}function Lx(){let n=[],e=[],t=0,i=[];const r=a=>({...a,hp:a.hp.slice()});function s(a,o){for(let h=o;h<a.events.length;h++){const c=a.events[h];(c.kind==="hit"||c.kind==="wall")&&i.push({...c})}if(++t%3&&!a.result&&!i.length)return;const u={a:r(a.a),b:r(a.b),time:a.time,field:a.field,result:a.result,launched:!0,events:i};for(i.some(h=>h.kind==="hit")?e=[...n,u]:e.length&&u.time-e[0].time<2.3&&e.push(u),i=[],n.push(u);n[0].time<a.time-1.55;)n.shift()}return{record:s,get frames(){return e.length?e:n}}}const Fu=["Vuruş −%25","Devir −%15","Savunma −%25","Enerji kazanımı −%25","Yön tutuşu zayıf"],cs=(n,e)=>n.hp[e]<=50;function zu(n,e,t,i,r){const s=!r&&!e.stun&&(e.chasing||e.sling>0)&&t>=2;s&&e.critical++;const a=(i+e.index%5)%5,o=(t*4.8+1.2)*(s?1.4:1);for(let u=0;u<5;u++){const h=cs(n,u);n.hp[u]=Math.max(0,n.hp[u]-o*(u===a?.64:.09)),!h&&cs(n,u)&&(u===0&&(n.hit*=.75),u===2&&(n.guard*=.75))}return s&&n.hp.filter(u=>u===0).length>=2&&(n.shattered=!0,n.energy=0),s}const wo=oa.clamp,Dx=Math.tan(Math.PI/9);function Ix(){const n=new ka(-9,9,7,-7,.1,100),e=new Wt(40,1,.09,180),t=new k,i=new Gm,r=new si(new k(0,1,0),0);let s,a,o,u=!1,h=20;function c(){s=.48,a=.7,o=1,t.set(0,.48,0)}function l(x){u=x,c()}function f(x,S){t.x+=Math.cos(s)*x+Math.sin(s)*S,t.z+=Math.cos(s)*S-Math.sin(s)*x;const M=Math.hypot(t.x,t.z);M>6.6&&(t.x*=6.6/M,t.z*=6.6/M)}function m(x,S){s-=x*.008,a=wo(a+S*.006,.09,1.54)}function v(x){o=wo(o*Math.exp(wo(x,-.65,.65)),3.8/h,1.65)}function _(x,S,M,w){const R=u?e:n;if(u){e.aspect=x/S,h=7.65/(Dx*Math.min(1,e.aspect));const b=Math.max(3.8,h*o),P=b*Math.cos(a);e.position.set(P*Math.sin(s),b*Math.sin(a),P*Math.cos(s)).add(t),e.lookAt(t)}else{const b=Math.max(14.95,x/S*13.2),P=b*S/x;n.left=-b*.5,n.right=b*.5,n.top=P*.5,n.bottom=-P*.5,n.position.set((Math.random()-.5)*M,17,11.3),n.lookAt(0,0,.04)}return R.zoom=1+w*(u?.28:1),R.updateProjectionMatrix(),R.updateMatrixWorld(),R}function p(x){const S=x.currentTarget.getBoundingClientRect();return i.setFromCamera(new _e((x.clientX-S.left)/S.width*2-1,1-(x.clientY-S.top)/S.height*2),n),i.ray.intersectPlane(r,new k)}function d(x){return u?(x.x-t.x)*Math.cos(s)-(x.z-t.z)*Math.sin(s):x.x}return l(!1),{draw:_,target:p,toggle:l,reset:c,pan:f,orbit:m,dolly:v,stereo:d,get enabled(){return u}}}function Ux(n,e,t,i){const r=new Map;function s(u){r.delete(u.pointerId)}function a(){r.clear()}function o(u,h){const c=15/Math.min(e.clientWidth,e.clientHeight);n.pan(-u*c,-h*c)}t(e,"pointerdown",u=>{i()&&(u.preventDefault(),e.setPointerCapture(u.pointerId),r.set(u.pointerId,u))}),t(e,"pointermove",u=>{const h=r.get(u.pointerId);if(!h||!i())return;const c=u.clientX-h.clientX,l=u.clientY-h.clientY;if(r.set(u.pointerId,u),r.size===2){const f=[...r.values()].find(v=>v.pointerId!==u.pointerId),m=v=>Math.max(10,Math.hypot(v.clientX-f.clientX,v.clientY-f.clientY));n.dolly(Math.log(m(h)/m(u))),o(c*.5,l*.5)}else r.size===1&&(u.buttons&6||u.shiftKey?o(c,l):n.orbit(c,l))});for(const u of["pointerup","pointercancel","lostpointercapture"])t(e,u,s);return t(e,"contextmenu",u=>{i()&&u.preventDefault()}),t(e,"wheel",u=>{i()&&(u.preventDefault(),n.dolly(u.deltaY*(u.deltaMode===0?.0014:.045)))}),a}const Ao=2*Math.PI,Jh=(n,e,t)=>Math.max(e,Math.min(t,n)),on={radius:1.48,hold:.85,inner:2.22,outer:5.65,lapWindow:4},Nx={center:"Merkez",left:"Sol tur",right:"Sağ tur",pursue:"Takip",cut:"Ön kesme",evade:"Kaçınma",intercept:"Tur kesme"};function kx(){return{route:"pursue",flow:null,disrupted:0,centerClock:0,intent:null,capture:0,centerTime:0,centerBoost:0,lap:0,winding:0,orbitBoost:0,sling:0,laps:0,launches:0,braking:0,wallDrag:0,recoil:0,stun:0,brakes:0,grace:0,lastInput:null,lastBearing:null,idle:0,planUntil:0,plan:"pursue",dwell:0,stationed:!1}}function us(n){return(n.boost>0?1.23:1)*(n.haste>0?1.2:1)*(1+Math.max(n.centerBoost,n.orbitBoost))*(1-.25*n.braking/1.2)*(1-.2*n.wallDrag)}function Dn(n){return!n.out&&Math.hypot(n.x,n.z)<=on.radius}function en(n){return n==="left"||n==="right"}function Ea(n){n.lap=0,n.winding=0,n.lastBearing=null,n.idle=0}function Fx(n,e,t=!1){if(t||n.lap>0||n.orbitBoost>0){const i=n.lap>.23||n.orbitBoost>=.06;Ea(n),n.flow=null,n.orbitBoost=0,t&&(n.centerBoost=0,n.disrupted=1.8),(t||i)&&e.push({kind:"interrupt",s:n,cyclone:t})}}function zx(n,e,t,i,r){const s=n.lastInput;if(n.grace=Math.max(0,n.grace-e),!t||n.chasing){s&&(s.age+=e)>.18&&(n.lastInput=null);return}const a=Math.hypot(n.vx,n.vz),o=i,u=(n.vx*o.x+n.vz*o.z)/Math.max(.001,a),h=s&&(s.x*o.x+s.z*o.z<-.45||en(o.mode)&&en(s.mode)&&o.mode!==s.mode);a>3.2&&n.recoil<=0&&n.grace<=0&&n.braking<=0&&(h&&u<-.32||o.mode==="manual"&&u<-.84)&&(n.braking=1.2,n.brakes++,n.vx*=.55,n.vz*=.55,n.sling=0,n.orbitBoost=n.centerBoost=0,Ea(n),r.push({kind:"brake",s:n})),n.lastInput={...o,age:0}}function Ox(n,e){const{a:t,b:i,time:r}=n;if(r<.65||i.stun>0)return;if(i.read&&(i.read==="right"||i.read==="left")&&t.route===i.read&&t.lap>.04&&!t.active&&!i.stationed){i.plan="intercept",i.planUntil=r+.22;return}const s=Mf(t,i,r);if(s){i.plan=s,i.planUntil=r;return}const a=[2,6].includes(i.index)?"guard":[3,5].includes(i.index)?"racer":"hunter";if(r<i.planUntil)return;const o=Math.floor(r/5.8)+e,u=o%2?"left":"right";let h="pursue",c=.65;i.level===1&&a==="guard"&&o%3!==1?c=1.2:i.sling>0||t.sling>0?(h="cut",c=.85):en(t.route)&&t.lap>.38?(h="cut",c=1.35):t.stationed&&i.plan!=="pursue"?(h="pursue",c=1.65):i.plan==="center"&&!i.stationed&&Dn(t)?(h=u,c=3.95):i.capture>=1&&i.dwell<2.8?(h="center",c=.5):a==="guard"&&i.dwell<2.8&&(o%3!==0||r<4)?(h="center",c=2.8):a==="racer"&&!en(i.plan)&&i.sling<=0&&o%3!==2?(h=u,c=4.4):a==="hunter"&&o%3===1&&!Dn(t)?(h="center",c=2.35):r>4&&o%4===0&&!en(i.plan)&&!Dn(t)?(h=u,c=3.95):c=1.25,i.plan=h,i.planUntil=r+c}function Bx(n,e,t,i,r,s,a){const o=!!t||en(n.plan),u=n.chasing?"cut":t?.mode??(t?"manual":n.plan),h=Math.hypot(n.x,n.z),c=h>1e-5?n.x/h:n.sign,l=h>1e-5?n.z/h:0,f=u==="right"?1:-1,m=Math.hypot(e.x-n.x,e.z-n.z)||1;let v=0,_=0;if(n.chasing)v=(e.x-n.x)/m,_=(e.z-n.z)/m;else if(u==="center")v=-c,_=-l;else if(en(u))v=-f*l,_=f*c;else if(u==="manual")v=t.x,_=t.z;else if(u==="evade"){const p=Math.atan2(n.z-e.z,n.x-e.x),d=(n.z*e.x-n.x*e.z>0?1:-1)*.85;v=Math.cos(p+d)-.22*n.x,_=Math.sin(p+d)-.22*n.z;const x=Math.max(1,Math.hypot(v,_));v/=x,_/=x}else if(u==="intercept"){const p=th(n,e,m);v=Math.cos(p),_=Math.sin(p)}else if(u==="cut"){const p=Jh(m/12,.06,.38),d=Math.atan2(e.z-n.z+e.vz*p,e.x-n.x+e.vx*p);v=Math.cos(d),_=Math.sin(d)}else{const p=Math.sin(i*(n.sign===1?1.24:1.42)+n.sign*1.8+r*.7),d=Math.atan2(e.z-n.z+e.vz*.15,e.x-n.x+e.vx*.15)+n.sign*(.96-1.04*p);v=Math.cos(d),_=Math.sin(d)}return zx(n,s,o&&u!=="center",{x:v,z:_,mode:u},a),n.route=u,{tx:v,tz:_,nx:c,nz:l,side:f,mode:u}}function Hx(n,e,t,i,r,s,a,o){const{tx:u,tz:h,nx:c,nz:l,side:f,mode:m}=e,v=Math.hypot(n.x,n.z),_=us(n);let p=u*s*a*_-n.vx*o-n.x*r,d=h*s*a*_-n.vz*o-n.z*r;if(!n.recoil&&(m==="center"||en(m))){const x=(5.9+n.speed*.031)*_*(n.slow>0?.55:1)*(.82+.18*n.energy/100);if(m==="center"){const w=Math.min(x*1.12,v*4.2);p=(-c*w-n.vx)*6.2*i,d=(-l*w-n.vz)*6.2*i}else{const w=n.vx*c+n.vz*l,R=-n.vx*l+n.vz*c,b=Jh((3.85-v)*14-5.7*w,-32,28)*i-R*R/Math.max(v,1.8),P=(f*x-R)*4.4*i;p=c*b-l*P,d=l*b+c*P}const S=(m==="center"?32:35)*i*(n.slow>0?.62:1),M=Math.max(1,Math.hypot(p,d)/S);p/=M,d/=M}n.vx+=t*p,n.vz+=t*d}function Ou(n,e,t,i){n.braking=Math.max(0,n.braking-t),n.sling=Math.max(0,n.sling-t);const r=Math.hypot(n.x,n.z);n.flow=null,n.disrupted=Math.max(0,n.disrupted-t);const s=!n.disrupted&&Dn(n)&&!Dn(e)&&Math.hypot(n.vx,n.vz)<3.6&&!n.recoil&&!n.stun,a=n.capture;n.capture=s?Math.min(1,n.capture+t/on.hold):0,n.capture>1-1e-8&&(n.capture=1),n.stationed=n.capture===1,n.stationed?(n.flow="center",n.dwell+=t,n.centerTime+=t,n.centerBoost=Math.min(.3,n.centerBoost+t*.15),a<1&&(n.centerBoost=Math.max(.15,n.centerBoost),i.push({kind:"claim",s:n}))):(n.dwell=0,n.centerClock=0);const o=Math.atan2(n.z,n.x);let u=!1;if(r<on.inner||r>on.outer||n.out||n.disrupted||n.stun>0||n.braking>0)Ea(n);else{if(n.lastBearing!==null){const h=Math.atan2(Math.sin(o-n.lastBearing),Math.cos(o-n.lastBearing));Math.abs(h)>1e-4&&(n.winding||(n.winding=Math.sign(h)),n.lap+=h*n.winding/Ao,n.lap<0&&(n.winding*=-1,n.lap*=-1),n.lap>=1-1e-8&&(n.lap=Math.max(0,n.lap-1),n.laps++,n.sling=on.lapWindow,i.push({kind:"lap",s:n})),u=h*n.winding>0&&Math.abs(h)/t>.5,u?n.orbitBoost=Math.min(.4,n.orbitBoost+.2*Math.abs(h)/Ao):n.orbitBoost=Math.max(0,n.orbitBoost-.25*Math.abs(h)/Ao))}n.lastBearing=o,n.idle=u?0:n.idle+t,n.idle>.48&&Ea(n)}!u&&(n.lastBearing===null||n.idle>.15)&&(n.orbitBoost=Math.max(0,n.orbitBoost-t*.115)),u&&!n.recoil&&!n.chasing&&(en(n.route)||n.route==="manual"||n.lap>.12)&&(n.flow="orbit",n.orbitBoost=Math.max(n.orbitBoost,n.centerBoost)),n.stationed||(n.centerBoost=Math.max(0,n.centerBoost-t*.115))}const Zr=6,Bu=.83,Il=5.25,Qh=1.5,Hu=.36,Zs=n=>n*.65,wr=n=>!n.out&&n.stun>0&&Math.hypot(n.x,n.z)>=Il,Ul=(n,e)=>Math.max(n.stun,e==="attack"?n.attackWait:n.cooldown),lr=(n,e,t)=>Math.min(t,Math.max(e,n)),Ft=(n,e)=>Object.hasOwn(n.set,e)&&n.charge>=n.set[e].cost&&Ul(n,e)<=0&&n.energy>0&&!n.out;function js(n,e){n.setBonus==="reactor"&&(e=Math.round(e*1.2)),cs(n,3)&&(e=Math.round(e*.75));const t=n.charge;return n.charge=Math.min(Tn.max,t+e),n.charge-t}const ef=(n,e)=>1.85*(6+e*.01*(13+n*.13)),Nl=n=>Math.round(ef(n,100)*30/Math.PI),Vx=n=>(cs(n,1)?.85:1)*us(n)*ef(n.speed,n.energy)*(n.active==="ring"?1.27:n.chasing?1.12:1)*(n.slow>0?.57:1);function Gx(n,e,t,i=1,r={},s=[],a=1,o={}){const u=Ot[t];function h(g,y){const E=_r(g,y===1?r:{}),L=E.fits[t];return{...E,...kx(),guard:E.setBonus==="reactor"?Math.max(0,E.guard-5):E.guard,...pf(),metal:df(g),boost:0,lift:0,vertical:0,hp:[100,100,100,100,100],shattered:!1,fit:L,x:-3.15*y,z:1.9*y,vx:0,vz:0,energy:100,mass:1+(E.bal+E.hit-100)/290,loss:0,set:Hl(E.index,s[y===1?0:1]),charge:0,cooldown:0,attackWait:0,parryReady:!1,recovery:0,active:null,chasing:!1,casts:0,wallTimer:0,buff:0,spin:0,rpm:Nl(E.speed),slow:0,stagger:0,out:!1,sign:y}}const c=h(n,1),l=h(e,-1);l.level=Qr(0,a),l.read=o.read,l.personality=o.personality,l.thinkAt=0,l.threatAt=null,l.guardedAt=null;const f={a:c,b:l,field:yc(o.world,0,0),time:0,hits:0,events:[],result:null,launched:!1};let m=2.7+i%7*.43,v=0,_=!1,p=null;function d(g,y,E){const L=Math.hypot(y.x-g.x,y.z-g.z)||1;if(g.level>=3&&g.chasing&&y.flow==="orbit"){const N=Math.min(.46,L/E)*(.57+.08*g.level),U=th(g,y,L,N);g.vx=Math.cos(U)*E,g.vz=Math.sin(U)*E;return}g.vx=(y.x-g.x)/L*E,g.vz=(y.z-g.z)/L*E}f.launch=(g=0,y=0,E)=>{f.launched||(f.launched=!0,c.grace=l.grace=.32,d(c,{x:g,z:y},8+c.speed*.042),o.pvp?d(l,E??{x:0,z:0},8+l.speed*.042):d(l,{x:-.7,z:-1.2},7.6+l.speed*.034))};function x(g,y,E){if(!f.launched||f.result||!Ft(g,E))return!1;const L=g.set[E],N=E==="special",U=N&&g.index===2;return g.charge-=L.cost,g.casts++,g.active=L.id,g.chasing=E==="attack"||N&&!U,g.cooldown=g.attackWait=g.recovery=N?3:2,g.parryReady=E==="defense",g.avoided=!1,mf(g,y,E),g.buff=g.active==="shield"?ha.duration:U?3:g.chasing?1.45:2,(E==="dodge"||E==="feint")&&(g.buff=E==="dodge"?.32:.62,g.attackWait=g.cooldown=g.recovery=E==="dodge"?.68:.82),E==="breaker"&&(g.buff=2.25,g.cooldown=g.attackWait=g.recovery=3),g.recoil=0,g.lastInput=null,g.grace=.45,g.chasing&&d(g,y,(N?13.5:11.5)+g.speed*.022),g.active==="anchor"&&(g.slow=0,d(g,{x:0,z:0},Math.min(7,2*Math.hypot(g.x,g.z)))),f.events.push({kind:"ability",s:g,move:L,slot:E,x:g.x,z:g.z,angle:Math.atan2(y.z-g.z,y.x-g.x)}),!0}f.use=(g="special")=>x(c,l,g),o.pvp&&(f.useRival=g=>x(l,c,g));function S(){if(l.stun>0)return;const g=Math.hypot(l.x-c.x,l.z-c.z),y=l.level>=4,E=l.level===5,L=(E||l.personality==="Fırsatçı"&&l.level>=2)&&c.stun>0,N=l.read==="shield"||c.habits.shield>=2&&c.habits.shield>=c.habits.casts*.5,U=c.chasing||c.feint>0&&c.habits.bluff<=2;if(y){l.threatAt=U?l.threatAt??f.time:null;const ue=(E?.16:.26)-(l.personality==="Savunmacı"?.05:0);if(l.threatAt!==null&&f.time-l.threatAt>=ue&&g<(E?4.7:5.6)&&(Ft(l,"defense")||Ft(l,"dodge"))){l.intent=null,x(l,c,c.active==="breaker"||!Ft(l,"defense")||l.personality==="Atak"&&l.casts%3===1?"dodge":"defense"),m=f.time+2;return}if(l.guardedAt=Io(c)?l.guardedAt??f.time:null,l.guardedAt!==null&&f.time-l.guardedAt>=ue){l.intent=null,c.buff>1.25&&g>2.75&&Ft(l,"breaker")&&x(l,c,"breaker");return}}if(l.level>=2&&!y&&c.feint>0&&c.feint<.12&&g<5&&Ft(l,"defense")){l.intent=null,x(l,c,"defense"),m=f.time+2;return}if(l.intent){f.time>=l.intent.at&&(x(l,c,l.intent.slot),l.intent=null,m=f.time+[0,5,3.5,3,2.65,2][l.level]+(i+l.casts)%5*(E?.08:.45),l.personality==="Atak"&&(m-=.38),l.personality==="Sabırlı"&&(m+=.35));return}if(!L&&f.time<m||(L?l.attackWait:l.cooldown)>0||l.charge<Tn.hit)return;if(l.level>=2&&N&&c.charge>=c.set.defense.cost&&g<5.8&&g>2.1&&!L&&!c.chasing&&Ft(l,"feint")&&l.habits.bluff<1+Math.floor(f.time/12)){l.intent={slot:"feint",at:f.time+.72},f.events.push({kind:"warning",s:l,move:l.set.attack});return}if(en(l.plan)&&l.sling===0&&!c.chasing&&!L||l.level>=3&&l.stationed&&g>3&&!c.chasing&&!L&&(l.energy<c.energy-3||c.flow==="orbit"&&l.dwell<2.6))return;const F=Math.hypot(l.x,l.z)>4.4||l.slow>0,V=(l.casts+i)%4;if(y&&c.chasing)return;if(l.level>=2&&c.active==="shield"&&c.buff>1.4&&Ft(l,"breaker")&&g>2.85){x(l,c,"breaker"),m=f.time+3;return}if(l.level>=2&&c.habits.rush>=2&&!c.charge&&g<4.6&&Ft(l,"special")&&l.index!==2){l.intent={slot:"special",at:f.time+.72},f.events.push({kind:"warning",s:l,move:l.set.special});return}const $=((c.x-l.x)*(l.vx-c.vx)+(c.z-l.z)*(l.vz-c.vz))/Math.max(.001,g),O=l.level>=3&&c.sling>0&&$>2&&g<(c.flow==="orbit"?2.12:4.3)&&!L&&Ft(l,"defense"),J=l.personality==="Savunmacı"&&!L&&$>3&&g<3.8||O||(y?F&&!L:F||c.chasing&&(l.stationed||c.sling>0||V===1)||l.stationed&&l.dwell<1.4);let ce=J||V===3?"defense":"attack";if(!J&&Ft(l,"special")&&V!==2&&(ce="special"),!O&&l.sling>0&&Ft(l,"attack")&&(ce="attack"),!(l.level===1&&l.charge<40&&!F&&!l.sling)){if(l.level>=3&&!J){const ue=l.index===2?c.sling>0:l.index===6?l.energy<95:!0;if(ce=Ft(l,"special")&&ue&&!L?"special":"attack",E&&!L&&c.cooldown===0&&c.charge>=c.set.defense.cost&&l.charge<l.set[ce].cost+l.set.defense.cost&&l.energy>=c.energy&&!c.flow)return}(g<4.8||F||l.sling>0||L||l.level>=3&&(c.flow||l.plan==="intercept"))&&Ft(l,ce)?ce==="defense"||ce==="special"&&l.index===2?(x(l,c,ce),m=f.time+3.8):(l.intent={slot:ce,at:f.time+.72},f.events.push({kind:"warning",s:l,move:l.set[ce]})):m=f.time+.24}}function M(g,y,E,L){const N=Math.hypot(g.x,g.z)||1e-4,U=g.energy*.01;gf(g,y,E,f.events,d),g.cooldown=g.cooldown>E+1e-9?g.cooldown-E:0,g.attackWait=g.attackWait>E+1e-9?g.attackWait-E:0,g.wallTimer=Math.max(0,g.wallTimer-E),g.wallDrag=Math.max(0,g.wallDrag-E),g.buff=g.buff>E+1e-9?g.buff-E:0,g.buff===0&&(g.parryReady=!1,g.active=null,g.combo=null,g.chasing=!1),g.stun=g.stun>E+1e-9?g.stun-E:0,g.recoil=Math.max(0,g.recoil-E),g.stagger=Math.max(0,g.stagger-E*2),g.slow=Math.max(0,g.slow-E),g.boost=Math.max(0,g.boost-E);const F=ff(g,f.field,E)*((t===2&&g.setBonus==="ice"?1.2:1)*(.77+g.fit*.0046))/u.slide;if(g.wind||g.evasion||g.retreat||g.feint>0){const $=Math.exp(-(g.wind?6:.85)*E);g.vx*=$,g.vz*=$}else if(g.stun>0){const $=Math.exp(-1.9*F*E);g.vx*=$,g.vz*=$}else{const $=Bx(g,y,L,f.time,i,E,f.events);if(cs(g,4)&&!g.chasing){const j=.32*Math.sin(f.time*12)*F;$.tx+=j,$.tz-=j}const O=g.chasing,J=Math.max(0,N-4.52),ce=(1.18+g.bal*.011+J*J*4.6)*F,ue=O?42:(12.9+g.speed*.081)*F*(.74+.26*U),Ee=g.recoil>0?.11:g.slow>0?.45:1,pe=(g.recoil>0?.31:O?1.67:1.08)*F*(g.slow>0?1.45:1);Hx(g,$,E,F,ce,ue,Ee,pe);const Fe=Math.hypot(g.vx,g.vz),Te=O?16:g.recoil>0?21:(9.8+g.speed*.043)*us(g);Fe>Te&&(g.vx*=Te/Fe,g.vz*=Te/Fe)}g.x+=g.vx*E,g.z+=g.vz*E;const V=Math.hypot(g.x,g.z);if(V>=Zr){const $=g.x/V,O=g.z/V,J=g.vx*$+g.vz*O;if(g.x=$*(Zr-.02),g.z=O*(Zr-.02),J<=0)return;const ce=g.stun>0?.22:o.world===6?.72:.4;o.world===6&&(g.vertical=Math.min(2.8,J*.26));const ue=g.stun>0?.4:.72;g.vx=(g.vx-$*J)*ue-$*J*ce,g.vz=(g.vz-O*J)*ue-O*J*ce,g.grace=.35;const Ee=lr(J/10,.12,1);if(g.wallDrag=Math.max(g.wallDrag,Ee),g.wallTimer>0)return;g.energy=Math.max(0,g.energy-Zs(1.1)),g.wallTimer=.45,f.events.push({kind:"wall",s:g,added:js(g,Tn.wall),x:g.x,z:g.z,nx:-$,nz:-O,intensity:Ee,ground:t})}}function w(g,y){if(g.energy>0&&!g.out){if(g.flow==="center"){if(g.energy=Math.min(100,g.energy+y*xf),g.centerClock-=y,g.centerClock<-1e-9){g.centerClock+=1;const L=js(g,Tn.center);L&&f.events.push({kind:"recharge",s:g,added:L})}}else if(!g.flow){const L=y*u.wear*(1.5-g.eff/100)*(1.3-g.fit/200)/4;g.energy=Math.max(0,g.energy-Zs(L))}}const E=g.energy>0?Vx(g):0;g.spin+=y*g.sign*E,g.rpm=Math.round(E*30/Math.PI)}function R(g,y,E,L,N){y.stun=Qh,y.intent=null,y.lastInput=null,y.planUntil=0,y.grace=.2;const U=lr(N*.5,3,9),F=Math.max(0,U-(y.vx*E+y.vz*L));y.vx+=F*E,y.vz+=F*L,g.attackWait=Math.min(g.attackWait,Hu)}function b(g){const y=13/Math.hypot(g.x,g.z);g.vx=g.x*y,g.vz=g.z*y,g.out=!0}function P(){const g=l.x-c.x,y=l.z-c.z,E=Math.hypot(g,y)||1e-5;if(E>=2*Bu){_=!0;return}if(c.evasion||l.evasion){Sc(c,l,f.events),Sc(l,c,f.events);return}const L=v<=0||_&&(c.active==="shield"||l.active==="shield"||p?.chasing);_=!1;const N=g/E,U=y/E,F=(2*Bu-E)/2,V=wr(l)?l:wr(c)?c:null;c.x-=N*F,c.z-=U*F,l.x+=N*F,l.z+=U*F;const $=c.vx*N+c.vz*U,O=-l.vx*N-l.vz*U,J=O+$;if(J<=0)return;const ce=J*1.69/(1/c.mass+1/l.mass);if(L)for(const[W,re]of[[c,l],[l,c]])W.active==="breaker"&&W.chasing&&(re.active==="shield"||re.active==="anchor")&&(re.active=null,re.parryReady=!1,re.buff=0,W.barriers++,f.events.push({kind:"breakGuard",s:W}));const ue=(W,re)=>{const Ne=re.active==="ring"&&re.index===2,ke=re.active==="shield",C=re.active==="anchor",T=W.active==="ring",q=(.6*W.hit+.4*W.speed)*(.7+W.fit*.005)*(.6+W.energy*.004)*(W.fury>0?1.2:1)*_f(W)*(W.active==="breaker"&&W.chasing?2.25:1)*(W.wind?.5:1)*(1+(us(W)-1)*.68)*(Ne?W.buff>0?.42:.7:1)*lr(.48+J*.055,.55,1.42),le=Dn(re)?2.4:1.5,ee=T?[1,3.1,1.55,2,1.28,1.35,1.4,le,1.25,1.7][W.index]:W.active==="rush"?1.65:1,Pe=T?[2.6,1,1,1.6,1,1.3,1,le,1.15,1.35][W.index]:W.active==="shove"?2.1:1,I=(ke?.7:C?.3:1)*(re.stationed?.8:1),Y=q*.034*(1.5-re.guard/100)*ee*(W.sling>0?1.25:1),Q=ke?Y*ha.reflect:0,X=q*(W.combo==="Yan darbe"?1.5:1)*.064*(1.5-re.bal/100)*u.slide*Pe*(W.sling>0?1.5:1)*I;return{damage:Zs(Y-Q),absorbed:Zs(Q),stagger:lr((Y-Q)*.076,.16,.9),push:X,recoil:Ne?.63:I,slow:T&&W.index===4&&!C}},Ee=ue(c,l),pe=ue(l,c);function Fe(W,re,Ne){const ke=(o.world===6?1.21:1)*((W.setBonus==="titan"?.82:1)*(ce*re.recoil+(L?re.push:0)))/W.mass;W.vx+=Ne*N*ke,W.vz+=Ne*U*ke,L&&(o.world===6&&ke>5&&(W.vertical=Math.min(3,ke*.24)),W.grace=.45,W.wind=W.feint=W.retreat=0,W.combo=null,W.sling>0&&(W.launches++,W.sling=0),W.parryReady=!1,W.recoil=lr(re.push*.035,.03,.32),W.stagger=re.stagger,W.energy=Math.max(0,W.energy-re.damage),re.slow&&(W.slow=2.5),W.loss+=re.damage,W.active!=="anchor"&&(W.buff=0,W.active=null,W.chasing=!1))}const Te=c.active==="ring"?c.index:l.active==="ring"?l.index:-1,j=Te>=0,te=Io,Se=te(c)||te(l),ve=(W,re,Ne)=>L&&W.parryReady&&!te(re)&&!re.stun&&Ne>J*.25,Me=ve(c,l,O)?c:ve(l,c,$)?l:null,Ue=Me?.active==="shield"?Me:null,Ge=Me&&(!Ue||Bl(Ue))?Me===c?l:c:null,D=Ue===c?pe.absorbed:Ue===l?Ee.absorbed:0;if(Ue){const W=Ue===c?Ee:pe;W.damage+=D,Ue.cooldown=Ue.attackWait=Ue.recovery=0,Ue===l&&(m=f.time+.45)}const ae=V&&(V===l?$:O)>0?V:null,se=c.sling>0||l.sling>0,ie=c.chasing||l.chasing||se;function ne(W,re,Ne,ke){if(!L||te(re)||W.stun)return;const C=W.active==="ring";if((ke>J*.25||W.chasing)&&Fx(re,f.events,C&&W.index===5),C&&W.index===8&&(re.charge=Math.max(0,re.charge-18)),C&&W.index===9&&(W.haste=3),C&&W.index===6){const T=Math.min(100-W.energy,6,Ne.damage*2);W.energy+=T,f.events.push({kind:"heal",s:W,healed:T})}}ne(c,l,Ee,$),ne(l,c,pe,O),L&&(bc(c,l,$>J*.25||c.chasing,f.events,te(l)),bc(l,c,O>J*.25||l.chasing,f.events,te(c)),Ge&&Ue&&(Ue.riposte=1.5,Ue.parries++));let ge=!1;if(L&&!ae){const W=zu(c,l,pe.damage,f.hits,te(c)),re=zu(l,c,Ee.damage,f.hits,te(l));ge=W||re}Fe(c,pe,-1),Fe(l,Ee,1),L&&(f.hits++,v=Hu,p=Ue,Ge===l&&R(c,l,N,U,J),Ge===c&&R(l,c,-N,-U,J),ae&&b(ae),f.events.push({kind:"hit",critical:ge,shield:Ue,reflected:D,parried:Ge,ejected:ae,sling:se,blocked:Se,boosted:ie,added:js(c,Tn.hit),rivalAdded:js(l,Tn.hit),nx:N,nz:U,ground:t,intensity:lr(.12+J/20+(j?.21:0),.16,1),x:(c.x+l.x)*.5,z:(c.z+l.z)*.5,special:j,ability:Te,ab:Ee.damage,ba:pe.damage}))}return f.step=(g,y,E=null)=>{if(!f.launched||f.result)return;f.time+=g,f.field=yc(o.world,f.time,f.hits),v-=g,o.pvp||(Ox(f,i),l.level>=3&&f.field?.hot&&f.field.lava.some(U=>Math.hypot(U.x-l.x,U.z-l.z)<1.8)&&(l.plan=Math.hypot(l.x,l.z)<2?"left":"center",l.planUntil=f.time+.46),S()),M(c,l,g,y),M(l,c,g,E),["center","left","right"].includes(c.route)&&(c.habits[c.route]+=g),P(),Ou(c,l,g,f.events),Ou(l,c,g,f.events),w(c,g),w(l,g);const L=c.out||c.energy<=0,N=l.out||l.energy<=0;if(N||L||f.time>=90){const U=N||L?Number(N)-Number(L):Math.sign(c.energy-l.energy),F=N&&L?"Çift eleme":c.out||l.out?"Arena dışı":c.shattered||l.shattered?"Parçalanma":N||L?"Dönüş durdu":"Süre doldu";f.result={winner:U,reason:F}}},f}const tf=[16756265,16726380,6815694,9547007,7925759,15891455,10419777,16730160,4128732,16764752],Ro=2*Math.PI,Ui=36;function Wx(){const n=new Mt,e=new Ct(new Float32Array(Ui*9),3),t=new Ct(new Float32Array(Ui*9),3);e.setUsage(op),n.setAttribute("position",e),n.setAttribute("color",t);const i=[];for(let s=0;s<Ui-1;s++)for(const a of[3*s,3*s+1])i.push(a,a+1,a+3,a+3,a+1,a+4);n.setIndex(i);const r=new ht(n,new Ht({transparent:!0,vertexColors:!0,blending:xr,depthWrite:!1,side:Bt}));return r.frustumCulled=!1,r}function $x(n){const e=new Pt,t=Array.from({length:6},Wx);e.add(...t),n.add(e);const i=new Ye;let r,s,a,o,u,h,c;function l(){e.visible=!1}l();function f(v){s=v.slot==="special"?v.s.index:v.move.id,s==="feint"&&(s="rush"),i.set({combo:16762934,dodge:5242862,breaker:16725576}[s]??tf[s]??(s==="rush"?16746041:16765558)),a=s===4||s===9?6:s===5||s===0?4:s==="shove"||s===6||s===3?3:2,o=v.angle,u=v.x,h=v.z,r=0,c=v.slot==="special"?.68:.45,e.visible=!0,t.forEach((_,p)=>{if(_.visible=p<a,!_.visible)return;const{color:d}=_.geometry.attributes;for(let x=0;x<Ui;x++){const S=Math.sin(x/(Ui-1)*Math.PI)**.5;d.setXYZ(x*3,0,0,0),d.setXYZ(x*3+1,S*i.r*1.7,S*i.g*1.7,S*i.b*1.7),d.setXYZ(x*3+2,S*(i.r+.64),S*(i.g+.64),S*(i.b+.64))}d.needsUpdate=!0})}function m(v,_){if(!e.visible)return;if(r>=c)return l();const p=r/c;r+=_,(v.chasing||s===2||s==="breaker"||s==="dodge"||s==="combo")&&(u=v.x,h=v.z,v.chasing&&(o=Math.atan2(v.vz,v.vx))),e.position.set(u,0,h),e.rotation.y=-o;for(let d=0;d<a;d++){const x=t[d],S=x.geometry.attributes.position,M=d%2?1:-1,w=Ro*d/a;x.material.opacity=Math.min(1,(1-p)*2.1);for(let R=0;R<Ui;R++){const b=R/(Ui-1),P=1-b;let g=w+p*6-b*2,y=1+p*.75,E=.6,L=.26;switch(s){case"combo":y=.87+p*1.6,g=w+b*3.1+7*p,E=.18+b*1.22;break;case"breaker":y=.88+p*.56,g=M*(b*3.14+p*4),E=.35+.96*P;break;case"dodge":y=1+b*2,g=Math.PI+M*(.2+.65*b),E=.18+.45*b;break;case"rush":g=M*(.19+b*2.7+p*.68),y=1.08+b*b*1.64+p*.38,E=.32+.59*b;break;case"shove":{const V=Math.max(0,p-d*.14);g=(b-.5)*2.83,y=.9+V*2,E=.16+d*.18,L=.25;break}case 0:g=Math.PI+M*(.95-b*.78),E=.42+Math.floor(d/2)*.31+.22*Math.sin(9*p+b*4),y=1+b*(3-d*.42)+p*.35;break;case 1:g=M*((b-.46)*2.56+.67-2*p),E=.4+(M*(b-.5)+.5)*.46,y=1.15+p*.75,L=.42;break;case 2:g=w+b*2.7+p*8,E=.76+.5*Math.sin(g),y=1.24;break;case 3:g=M*(.14+d*.27+b*2.5)+Math.sin(Math.round(b*8)*16+d+p*22)*.17,y=1+b*1.54,L=.16;break;case 4:g=w+.24*P+p*1.6,y=.87+b*(.64+1.25*p),E=.32+.6*b,L=.34;break;case 5:g=w-b*3.9+p*10,E=.13+b*1.42,y=.9+b*.72+p*.48;break;case 6:g=w+p*6+b*3.6,y=.65+P*1.7*(1-p),E=.22+b*.78;break;case 8:g=w+b*Ro+p*4,y=.68+b*1.2,E=.78+M*.62*Math.sin(b*Ro*2);break;case 9:g=w+b*.92+p*5,y=.75+Math.sin(b*Math.PI)*1.56,E=.39+b*.56;break;case 7:g=M*(.05+1.98*b),y=(1.01+p*.43)/Math.max(.62,Math.cos(g)),E=.33+.56*b,L=.45;break}const N=Math.cos(g),U=Math.sin(g),F=L*Math.sin(Math.PI*b)**.6;S.setXYZ(R*3,(y-F)*N,E-.1,(y-F)*U),S.setXYZ(R*3+1,(y-F*.21)*N,E,(y-F*.21)*U),S.setXYZ(R*3+2,y*N,E+.03,y*U)}S.needsUpdate=!0}}return{cast:f,update:m,reset:l}}const Xx=new k(0,1,0),jr=new k,Yx=new k(0,0,1),ci={blending:xr,transparent:!0,depthWrite:!1};function Kx(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(const[i,r]of[[0,1],[.13,.97],[.26,.55],[.48,.17],[.8,.05],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+r+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Ah(n)}function qx(n,e){const t=new Pt;n.add(t);function i(){const w=new jp(new Eh({...ci,map:e,depthTest:!1}));return w.renderOrder=4,t.add(w),w}const r=i(),s=i(),a=new ht(new Ln(.95,1,80),new Ht({...ci,side:Bt}));a.rotation.x=-Math.PI/2,a.position.y=.051,t.add(a);const o=new xa(new Jt(.021,.021,1),new Ht({...ci}),64),u=new xa(new vs(.065),new Ht({transparent:!0,depthWrite:!1}),20),h=new St,c=[],l=[];for(const w of[o,u])w.frustumCulled=!1,t.add(w);const f=new Ct(new Float32Array(324),3),m=new sc(new Mt().setAttribute("position",f),new Da({...ci,color:12446463}));m.frustumCulled=!1,t.add(m);function v(w,R){let b=0;for(let P=0;P<6;P++){const g=w+P*Math.PI/3,y=(1+Math.random()*.9)*R;let E=0,L=.7,N=0;for(let U=1;U<=9;U++){f.setXYZ(b++,E,L,N);const F=U/9,V=.48*(Math.random()-.5);E=y*F*Math.cos(g)+V*Math.sin(g),N=y*F*Math.sin(g)-V*Math.cos(g),L=.75+Math.sin(F*Math.PI)*.5+Math.random()*.21,f.setXYZ(b++,E,L,N)}}f.needsUpdate=!0}let _=0,p=0,d=1,x=!1;t.visible=!1;function S(w){const{x:R,z:b,nx:P,nz:g,intensity:y,special:E,ground:L}=w;x=w.kind==="wall",_=0,p=(.32+.68*y)*(x?.56:E?1.36:w.boosted?1.16:1),t.position.set(R,0,b),t.visible=!0;const N=w.shield&&w.parried?16764760:w.blocked?5630719:w.boosted&&!E?16733985:tf[w.ability]??[16742937,6225907,9166847][L];a.material.color.set(w.sling&&!w.shield?16766549:N),r.material.color.set(E?N:L===0?16756289:12843775),s.material.color.set(16774877),s.material.rotation=Math.atan2(-g,P)*.14,c.length=0,l.length=0;const U=Math.atan2(g,P);m.visible=w.ability===3,m.visible&&v(U,p);const F=Math.min(64,Math.round(12+38*p));for(let $=0;$<F;$++){const O=U+(x?0:$%2?Math.PI/2:-Math.PI/2)+(Math.random()-.5)*2.91,J=(2+Math.random()*7.5)*(.64+p*.62);c.push({vx:Math.cos(O)*J,vz:Math.sin(O)*J,vy:Math.random()*5.5+.3,life:.16+Math.random()*.4,thickness:.58+Math.random()*.87}),o.setColorAt($,new Ye($%3?16764798:$%2?16777215:N).multiplyScalar(1.9))}o.instanceColor.needsUpdate=!0,d=.55+p;const V=Math.min(20,Math.ceil(15*p));for(let $=0;$<V;$++){const O=Math.random()*Math.PI*2,J=Math.random()*5+1;l.push({vx:Math.cos(O)*J,vz:Math.sin(O)*J,vy:Math.random()*3.85+1,r:.5+Math.random()}),u.setColorAt($,new Ye([13271889,13172727,13761279][L]).multiplyScalar(.45+.65*Math.random()))}u.instanceColor.needsUpdate=!0}function M(w){if(!t.visible)return;const R=_;if(_+=w,R>.63){t.visible=!1;return}m.visible&&(m.material.opacity=Math.max(0,1-R/.255)*(.85+.15*Math.cos(R*100)),m.visible=R<.255);for(const b of[r,s])b.position.y=.64,b.material.opacity=Math.max(0,1-R/(b===r?.24:.145))*Math.min(p,1),b.scale.set(b===s?5*d:2.14*d,b===s?.29*d:2.14*d,1);a.scale.setScalar((.29+2.15*(1-Math.exp(-R*7)))*d),a.material.opacity=Math.max(0,1-R/.36)*.76;for(const[b,P]of[[o,c],[u,l]]){const g=b===o;let y=0;for(const E of P){const L=(g?.64:.13)+E.vy*R-10*R*R;if(L<.03||g&&R>=E.life)continue;const N=(1-Math.exp(-R*2.4))*.417;if(h.position.set(E.vx*N,L,E.vz*N),g){jr.set(E.vx,E.vy-20*R,E.vz).normalize(),h.quaternion.setFromUnitVectors(Yx,jr);const U=1-R/E.life,F=E.thickness*U;h.scale.set(F,F,(.16+.32*p)*U)}else h.rotation.set(E.vx*R*3,E.vz*R*2,R*8),h.scale.set(E.r,E.r*.51,E.r*.76);h.updateMatrix(),b.setMatrixAt(y++,h.matrix)}b.count=y,b.instanceMatrix.needsUpdate=!0}u.material.opacity=Math.max(0,1-R/.57)}return{start:S,tick:M,reset(){t.visible=!1}}}function Zx(n){const e=Kx(),t=Array.from({length:4},()=>qx(n,e));let i=0;return{emit(r){t[i++%t.length].start(r)},tick(r){t.forEach(s=>s.tick(r))},reset(){t.forEach(r=>r.reset())}}}function jx(n){const e=new Pt;n.add(e);const t=new ht(new cc(1.13,1),new Ht({...ci,wireframe:!0,color:3591935})),i=new ht(new Na(1.126,24,12),new Ht({...ci,color:3329791,opacity:.17}));e.add(t,i);const r=Array.from({length:3},(_,p)=>{const d=new Ln(.94+p*.053,.955+p*.053,46,1,p*2.094,1.46),x=new ht(d,new Ht({...ci,side:Bt}));return x.rotation.x=-Math.PI/2,e.add(x),x}),s=new Mt,a=24,o=new Ct(new Float32Array(a*6),3),u=new Ct(new Float32Array(a*6),3),h=[];for(let _=0;_<a-1;_++){const p=_*2;h.push(p,p+1,p+2,p+2,p+1,p+3)}s.setIndex(h),s.setAttribute("position",o),s.setAttribute("color",u);const c=new ht(s,new Ht({...ci,vertexColors:!0,side:Bt}));c.frustumCulled=!1,n.add(c);const l=[],f=new Ye;function m(_){f.set(_),l.length=0,c.visible=!1,e.visible=!1,r.forEach(p=>p.material.color.copy(f))}function v(_,p,d){const x=_.buff>0||_.sling>0?1.5:1;e.position.set(_.x,.71,_.z),e.rotation.y=_.spin*.34,e.visible=d&&!_.out&&_.energy>0,e.scale.setScalar(_.buff?1.12:1),t.visible=i.visible=_.active==="shield"||_.active==="anchor"||_.active==="ring"&&_.index===2;const S=Bl(_);t.material.color.set(S?16763456:_.active==="anchor"?3997646:4509183),t.material.opacity=S?.86:.4+.17*Math.sin(15*_.buff),i.material.color.set(S?16757017:3329791),r.forEach((M,w)=>{M.material.opacity=(1-w*.22)*Math.min(1,_.rpm/490)*x,M.material.color.set(S?16768883:t.visible?6683391:_.sling>0?16765522:_.stationed?5242816:_.chasing?16747061:_.slow>0?10139631:f)});for(const M of l)M.age+=p;for(e.visible&&l.unshift({x:_.x,z:_.z,age:0});l.length>a||l.at(-1)?.age>.285;)l.pop();if(c.visible=l.length>1,!!c.visible){for(let M=0;M<l.length;M++){const w=l[M],R=l[Math.min(M+1,l.length-1)],b=l[Math.max(0,M-1)],P=(1-w.age/.285)*(1-M/a);jr.set(R.x-b.x,0,R.z-b.z).cross(Xx).normalize().multiplyScalar(.5*P*x);for(let g=0;g<2;g++){const y=g?1:-1,E=2*M+g;o.setXYZ(E,w.x+jr.x*y,.048,w.z+jr.z*y);const L=.89*x*P;u.setXYZ(E,f.r*L,f.g*L,f.b*L)}}o.needsUpdate=!0,u.needsUpdate=!0,s.setDrawRange(0,(l.length-1)*6)}}return{reset:m,update:v}}const Vu=2*Math.PI,Js=160,Ai=4389820,cr=16762696,Co=16742489;function Jx(n){function e(d,x,S,M,w=!1){const R=new ht(d,new Ht({color:x,opacity:M,transparent:!0,side:Bt,depthWrite:!1,blending:w?xr:Ni}));return R.position.y=S,n.add(R),R}function t(d,x,S,M,w,R=!1){const b=new Ln(d-x,d,Js).rotateX(-Math.PI/2);return e(b,M,S,w,R)}const i=t(on.radius,on.radius-.001,.007,Ai,.12),r=t(on.radius,.045,.018,Ai,.86),s=t(on.radius+.105,.085,.02,Ai,1,!0),a=t(on.radius,.04,.026,Ai,.8,!0),o=new xa(new Jt(.026,.024,.105),new Ht({color:Ai,transparent:!0,opacity:.84}),40),u=new St;for(let d=0;d<40;d++){const x=d*Vu/40;u.position.set(Math.sin(x)*1.66,.022,Math.cos(x)*1.66),u.rotation.y=x,u.updateMatrix(),o.setMatrixAt(d,u.matrix)}n.add(o);const h=[on.inner,on.outer].map(d=>t(d,.025,.013,cr,.4)),c=t(Zr+.72,Zr+.72-Il,.011,16720954,.17),l=t(Il,.055,.029,16728918,.8),f=t(1.2,.105,.11,cr,1),m=[t(5.55,.071,.022,cr,.97),t(5.44,.052,.025,Co,.93)],v=[0,1].map(()=>t(1.1,.07,.08,cr,.94,!0)),_=new xa(new vs(.037),new Ht({color:Ai,transparent:!0,opacity:.92,blending:xr,depthWrite:!1}),26);_.frustumCulled=!1,n.add(_);function p(d,x){const{a:S,b:M}=d,w=S.capture>0?S:M.capture>0?M:null,b=Dn(S)&&Dn(M)?16753206:w===M?Co:Ai,P=w?.stationed,g=x*1.2%1;for(const E of[i,r,s,a,o,_])E.material.color.set(b);if(s.geometry.setDrawRange(0,Math.floor((w?.capture||0)*Js)*6),i.material.opacity=(P?.32:w?.17:.075)+Math.sin(x*4)*.034,a.visible=!!P,a.scale.setScalar(1+.46*g),a.material.opacity=1-g,o.rotation.y=x*(P?.65:.09),_.visible=!!P,P){for(let E=0;E<26;E++){const L=(x*1.35+E*.619)%1,N=x*.81+E*2.39;u.position.set(Math.cos(N)*1.23,.1+L*1.48,Math.sin(N)*1.23),u.scale.set(1-L,2.6*(1-L),1-L),u.updateMatrix(),_.setMatrixAt(E,u.matrix)}_.instanceMatrix.needsUpdate=!0}for(const E of h)E.visible=!S.stun&&!M.stun&&(en(S.route)||S.lap>.22);const y=S.stun>0?S:M.stun>0?M:null;if(c.visible=l.visible=f.visible=!!y&&!d.result,c.visible){const E=wr(y),L=Math.sin(x*19);c.material.opacity=(E?.32:.15)+.055*L,l.material.opacity=.85+L*.15,f.position.set(y.x,.11,y.z),f.material.color.set(E?16724804:cr),f.geometry.setDrawRange(0,Math.ceil(y.stun/Qh*Js)*6)}[S,M].forEach((E,L)=>{const N=m[L],U=v[L];N.visible=!y&&E.lap>.025&&(en(E.route)||E.lap>.22),N.geometry.setDrawRange(0,Math.floor(E.lap*Js)*6),N.rotation.y=-Math.atan2(E.z,E.x)-(E.winding<0?E.lap*Vu:0),U.visible=!E.stun&&!E.out&&(E.sling>0||E.braking>0||!!E.intent),U.position.set(E.x,.08,E.z),U.scale.setScalar(1.08+Math.sin(x*17)*.1),U.material.color.set(E.intent?16722968:E.braking>0?Co:cr)})}return p}const Qs=Math.PI*2;function Qx(n){const e=tn.map(()=>new Pt),[,t,i,r,s,a,o]=e;n.add(...e);function u(p,d,x,S=1,M=.019){const w=new ht(d,new Ht({color:x,transparent:!0,opacity:S,depthWrite:!1,side:Bt}));return w.position.y=M,p.add(w),w}function h(p,d,x,S,M,w,R=80){const b=u(p,new Ln(d,x,R),S,M,w);return b.rotation.x=-Math.PI/2,b}e.slice(1).forEach((p,d)=>h(p,6.37,6.45,tn[d+1].tint,.92,.012));const c=Array.from({length:3},()=>{const p=new Pt;t.add(p);const d=h(p,0,1,16726032,.2,.011),x=h(p,.95,1,16755554,.9,.016);for(let M=0;M<16;M++){const w=u(p,new Ln(.9,.94,9,1,M*Qs/16,.24),16769448,.92);w.rotation.x=-Math.PI/2}const S=Array.from({length:9},()=>u(p,new vs(.045),16758341,.98));return{pool:p,fill:d,rim:x,embers:S}}),l=[];for(let p=0;p<8;p++){const d=new Pt;i.add(d);const x=6.1-p*.43;h(d,x-.43,x,1141668,.28,.011);const S=[];for(let M=0;M<36;M++){const w=Qs*(M+p*.45)/36,R=(P,g)=>new k(Math.sin(w+P)*g,.017,Math.cos(w+P)*g),b=R(.025*Math.cos(M*4),x-.2);S.push(R(0,x),b,b,R(-.018,x-.43),b,R(.082,x-.29))}d.add(new sc(new Mt().setFromPoints(S),new Da({color:12645887,transparent:!0,opacity:.82}))),l.push(d)}const f=[-1,1].map(p=>{const d=new Pt;d.position.x=p*5.78,r.add(d);for(let x=0;x<4;x++){const S=u(d,new Ln(.48+x*.43,.53+x*.43,56,1,p>0?1.95:-1.2,2.4),16777215,.89);S.rotation.x=-Math.PI/2}return d}),m=Array.from({length:15},(p,d)=>{const x=new Pt;s.add(x);for(const M of[-1,1]){const w=u(x,new Jt(.45,.025,.069),10223597,.63);w.rotation.y=M*.74,w.position.z=.15*M}const S=u(x,new Jt(.66,.022,.048),10551294,.4);return S.position.x=-.44,x}),v=[-1,1].map(p=>{const d=u(a,new Jt(2.7,.01,.84),448681,.59);d.position.z=p*4.35;for(let M=-3;M<=3;M++){const w=u(a,new Jt(.09,.01,.76),12058607,.92,.029);w.rotation.y=.37,w.position.z=d.position.z,w.position.x=M*.36}const x=new Pt;a.add(x);const S=new ht(new gs(.47,.57,.47,12),new hc({color:3423311,metalness:.72,roughness:.35}));S.position.y=.25,x.add(S),h(x,.26,.47,16757042,1,.5,12),h(x,.13,.19,16736536,1,.51,12);for(let M=0;M<8;M++){const w=u(x,new Jt(.13,.26,.13),16755746,1,.23);w.position.x=.52*Math.cos(M*Qs/8),w.position.z=.52*Math.sin(M*Qs/8)}return x});h(o,0,6.32,1317448,.5,.009);for(let p=0;p<36;p++){const d=h(o,.17,.23,12832255,.28,.014,16),x=2.1+p%8*.47;d.position.x=x*Math.cos(p*2.4),d.position.z=x*Math.sin(p*2.4),d.scale.setScalar(.4+p%7*.27)}const _=h(o,4.95,4.99,11118591,.7,.014);return _.scale.y=.52,(p,d)=>{e.forEach((x,S)=>x.visible=S===p?.id),p&&(p.lava&&c.forEach(({pool:x,fill:S,rim:M,embers:w},R)=>{x.position.set(p.lava[R].x,0,p.lava[R].z),x.scale.setScalar(p.radius),x.rotation.y=d*.5,S.material.opacity=p.hot?.64+.13*Math.sin(d*9):.18,M.visible=p.hot,w.forEach((b,P)=>{b.visible=p.hot;const g=(d*1.52+P*.33)%1;b.position.set(Math.cos(P*4)*.68,g*.48,Math.sin(P*4)*.68),b.scale.setScalar(1-g)})}),p.id===2&&l.forEach((x,S)=>x.visible=S<p.cracks),p.pole&&f.forEach((x,S)=>x.children.forEach((M,w)=>{M.material.color.set(S===+(p.pole>0)?16742367:7332351),M.material.opacity=.53+.45*Math.cos(d*4+w*1.5)})),p.wind&&m.forEach((x,S)=>{const M=Math.atan2(p.wind.z,p.wind.x),w=(d*2.7+S*3.71)%12-6,R=(S%5-2)*1.77;x.visible=Math.hypot(w,R)<5.55,x.rotation.y=-M,x.position.set(w*Math.cos(M)-R*Math.sin(M),0,w*Math.sin(M)+R*Math.cos(M))}),p.bumpers&&v.forEach((x,S)=>{x.position.set(p.bumpers[S].x,0,p.bumpers[S].z),x.rotation.y=d*3}),p.id===6&&(_.rotation.z=d*.21))}}const ni=2*Math.PI;function e1(n){const e=document.createElement("canvas");e.width=e.height=1536;const t=e.getContext("2d");t.translate(768,768);let i=1123;function r(){return i=i*16807%2147483647,i/2147483647}const s=t.createRadialGradient(-120,-190,0,0,0,687),[a,o,u,h]=[["#ab7650","#684432","#342522","#ff6927"],["#418f98","#245667","#092831","#1cfad6"],["#8eb5cd","#507795","#1a3252","#5bd2ff"]][n];s.addColorStop(0,a),s.addColorStop(.71,o),s.addColorStop(1,u),t.fillStyle=s,t.fillRect(-768,-768,1536,1536);const c=(_,p,d,x=0,S=ni)=>{t.strokeStyle=d,t.lineWidth=p,t.beginPath(),t.arc(0,0,_,x,S),t.stroke()},l=t.getImageData(0,0,1536,1536),f=l.data;for(let _=0;_<f.length;_+=4){let p=1+(r()-.5)*[.41,.038,.15][n];for(let d=0;d<3;d++)f[_+d]*=p}if(t.putImageData(l,0,0),n===0)for(let _=0;_<12500;_++)t.fillStyle=r()<.5?"#25131646":"#ffdda831",t.beginPath(),t.ellipse(r()*1332-666,r()*1332-666,r()**4*6+.6,r()*2+.7,r()*ni,0,ni),t.fill();else if(n===1){t.save(),t.rotate(.56);for(let _=0;_<27;_++)t.fillStyle="#78f4ff0c",t.fillRect(r()*1440-720,-720,r()*120,1440);t.strokeStyle="#a4ffff37",t.lineWidth=2;for(let _=-8;_<9;_++)t.beginPath(),t.moveTo(-720,_*100),t.lineTo(720,_*100),t.stroke(),t.rotate(Math.PI/2);t.restore()}else{let _=function(p,d,x,S,M){t.strokeStyle="#d0f5ff71",t.lineWidth=M;for(let w=0;w<S;w++){const R=x+r()-.5,b=r()*29+5;t.beginPath(),t.moveTo(p,d),p+=Math.cos(R)*b,d+=Math.sin(R)*b,t.lineTo(p,d),t.stroke(),M>1&&r()>.68&&_(p,d,x+r()*2.8-1.4,5,M*.44)}};var v=_;for(let p=0;p<40;p++){let d=r()*ni;_(Math.cos(d)*660,Math.sin(d)*660,d+Math.PI,r()*24,r()*2.6+1)}}for(let _=0;_<490;_++){let p=r()*ni;c(r()*620,r()*2,"#ffffff0c",p,p+r()*1.2)}for(const _ of[151,166,437,600,606])c(_,3,"#f2efdd54");for(let _=0;_<8;_++){let p=_*ni/8;c(536,4,"#fffeec96",p+.033,p+.751),c(534,14,"#ecfdff68",p+.12,p+.16),c(534,14,"#ecfdff68",p+.18,p+.22),c(598,20,"#fff8dce0",p-.007,p+.007),c(171,9,"#ffffff88",p+.07,p+.65)}t.fillStyle="#ffffff42",t.fill(new Path2D("M-108 -78H-57L-1 17 57 -78H108L2 88ZM-33 -78H33L0 -26Z")),c(745,208,"#0a0d14"),c(661,14,"#636c7a"),c(666,3,"#c0c6d2"),c(690,37,"#252a33"),c(733,9,"#353e51"),t.shadowColor=h,t.shadowBlur=18,c(640,6,h);for(let _=0;_<12;_++){let p=ni*_/12;c(692,11,h,p+.05,p+.48)}t.shadowBlur=0;for(let _=0;_<180;_++){let p=ni*_/180;c(715,8,"#9da7b179",p,p+.009),_%15===0&&(c(683,70,"#38404c",p-.023,p+.023),c(681,68,"#121721",p-.017,p+.017),c(684,13,"#747f8e",p-.01,p+.01))}const m=new Ah(e);return m.colorSpace=Zt,m.anisotropy=4,m}const ea=(n,e={})=>new Ht({color:n,...e});let ta;function t1(){if(ta)return ta;const n=new $h({alpha:!0,antialias:!0}),e=new bl,t=Ix();Xh(e,n);const i=[],r=[],s=[],a=Zx(e),o=new k,u=new ht(new gs(7.05,6.94,.4,128),new hc({color:3423558,metalness:.78,roughness:.37}));u.position.y=-.22,e.add(u);const h=ea(16777215),c=new ht(new Sa(7.05,128),h);c.rotation.x=-Math.PI*.5,e.add(c);const l=Jx(e),f=Qx(e),m=new Pt;e.add(m);const v=(U,F,V,$,O)=>{const J=new ht(U,F);return e.add(J),J.position.set(V,$,O),J},_=new Ln(.965,1,64),p=v(_,ea(16777215,{transparent:!0,opacity:.48}),0,.035,0);p.rotation.x=-Math.PI/2,p.scale.setScalar(.41),p.visible=!1;for(let U=0;U<2;U++){const F=v(new Sa(.84,36),ea(197637,{transparent:!0,opacity:.66}),0,.026,0);F.rotation.x=-Math.PI/2;const V=v(new Ln(.91,.96,64),ea(16777215),0,.055,0);V.rotation.x=-Math.PI/2,r.push({halo:V,shade:F,wake:jx(e),attack:$x(e)})}let d=0,x=0,S=0,M=0,w=0;const R=new Wt(44,1,.1,100),b=new Mt().setFromPoints(Array.from({length:21},(U,F)=>{const V=F%3*.05+Math.floor(F/3)*1.77,$=1.05+F%3*.47;return new k(Math.cos(V)*$,.79,Math.sin(V)*$)})),P=new Da({color:1905685}),g=[];function y(U,F,V){U.replaceChildren(n.domElement),M=0,m.clear(),s.length=0,g.length=0,V.forEach(($,O)=>{const J=Pl($.ids,nn($)),ce=new sc(b,P);J.children[0].add(ce),r[O].cracks=ce,J.scale.setScalar(.35),m.add(J),s.push(J);const ue=Cn[nn($)[0]];r[O].hue=ue,r[O].halo.material.color.set(ue),r[O].wake.reset(ue),r[O].attack.reset();let Ee=document.createElement("span");Ee.className="marker",Ee.innerText=O?"CPU":"SEN",Ee.style.setProperty("--hue",ue),g.push(Ee),U.appendChild(Ee)}),h.map=i[F]??=e1(F),h.needsUpdate=!0,a.reset(),p.visible=!1,d=0,S=0}function E(U){U.slot==="special"&&!t.enabled&&(S=.115),U.slot!=="defense"&&r[U.s.sign===1?0:1].attack.cast(U)}function L(U){const F=(U.sling?1.4:1)*U.intensity*(U.kind==="wall"?.035:U.special?.245:.124);d=Math.max(F,d),S=Math.max(S,F*.34),a.emit(U)}function N(U,F,V,$=!1){const{clientWidth:O,clientHeight:J}=n.domElement;if(!J||!O)return;x+=F,U.launched&&F>0&&(w=Math.max(0,Math.min(25,w+(F>.042?1:-.05))));const ce=w>15?740:w>8?980:1500,ue=Math.min(devicePixelRatio,1.5,ce/Math.max(O,J));(n.domElement.width!==Math.floor(O*ue)||n.domElement.height!==Math.floor(J*ue))&&n.setSize(Math.floor(O*ue),Math.floor(J*ue),!1),M=U.result?M+F:0;let Ee=t.draw(O,J,d,S);if($){Ee=R;const pe=(U.a.x+U.b.x)/2,Fe=(U.a.z+U.b.z)/2,Te=Math.max(6,Math.hypot(U.a.x-U.b.x,U.a.z-U.b.z)*1.42)/Math.min(1,O/J),j=1.15+U.time*.48;Ee.aspect=O/J,Ee.position.set(pe+Math.cos(j)*Te,Te*.68,Fe+Math.sin(j)*Te),Ee.lookAt(pe,.55,Fe),Ee.updateProjectionMatrix(),Ee.updateMatrixWorld()}S*=Math.exp(-F*8),d*=Math.exp(-F*11),p.visible=!!V,V&&p.position.set(V.x,.032,V.z),[U.a,U.b].forEach((pe,Fe)=>{const Te=s[Fe],j=r[Fe],te=.057+(pe.stun>0?.23:0)+pe.stagger*.33+Math.pow(1-pe.energy*.01,4)*.37;if(Te.position.set(pe.x,.564+pe.lift,pe.z),Te.rotation.set(Math.cos(x*7)*te,pe.spin,Math.sin(x*7)*te,"ZXY"),U.launched||(Te.rotation.y=x*.39*pe.sign),pe.energy===0&&(Te.rotation.z=1.1*Math.min(1,M*4)),j.cracks.visible=pe.hp.some(Me=>Me<=50),pe.evasion&&(Te.position.y+=.36*Math.sin(pe.evasion/.32*Math.PI)),pe.shattered){const Me=M;Te.rotation.set(0,pe.spin,0),Te.children.forEach((Ue,Ge)=>{const D=Ge*2.4,ae=10*(1-Math.exp(-2*Me)),se=[.5,0,-.52,-.94,-1.35][Ge],ie=(9+Ge)*Me-17*Me*Me,ne=-1.28-se,ge=Math.max(0,3*(Me-.83)-16*(Me-.83)**2);Ue.position.set(Math.cos(D)*ae,Math.max(ne+ge,ie),Math.sin(D)*ae),Ue.rotation.set(Math.sin(7*Me+Ge)*.6,(6+Ge*3)*Me,Math.sin(11*Me+Ge)*.42)})}pe.out&&(Te.position.x+=pe.vx*M*.73,Te.position.z+=pe.vz*M*.73,Te.position.y+=5*M-10*M**2,Te.rotation.z+=M*8),j.shade.visible=j.halo.visible=!pe.out&&!pe.shattered,j.shade.position.set(pe.x,.028,pe.z),j.halo.position.set(pe.x,.052,pe.z),j.halo.scale.setScalar(pe.buff>0?1.21+Math.sin(x*20)*.12:1),j.attack.update(pe,F),j.wake.update(pe,F,U.launched&&!U.result),j.halo.material.color.set(pe.wind?16727618:pe.haste?7143391:pe.fury?16756003:pe.slow>0?10991871:j.hue);const Se=o.set(pe.x,1.76,pe.z).project(Ee),ve=pe.stun>0?wr(pe)?"edge":"stun":void 0;g[Fe].dataset.stun!==ve&&(ve?g[Fe].dataset.stun=ve:delete g[Fe].dataset.stun,g[Fe].textContent=ve==="edge"?Fe?"VUR!":"TEHLİKE":ve?"SERSEM":Fe?"CPU":"SEN"),g[Fe].style.left=(Se.x+1)*50+"%",g[Fe].style.top=(1-Se.y)*50+"%",g[Fe].style.opacity=U.result||Math.abs(Se.x)>1||Math.abs(Se.y)>1||Math.abs(Se.z)>1?0:1}),f(U.field,U.time),l(U,x),a.tick(F),n.render(e,Ee)}return ta={draw:N,setup:y,burst:L,cast:E,view:t,canvas:n.domElement},ta}const Gu={KeyF:"center",KeyZ:"left",KeyX:"right"};function Wu(n){const e=(t,i,r,s,a)=>`<button data-do="route" data-route="${t}" title="${a}" aria-pressed="false">${n(s)}<span>${r}</span><kbd>${i}</kbd></button>`;return`<div class="routes"><div class="route-heading">Rota <button class="route-help" aria-label="Hareket taktikleri" data-do="guide">${n("CircleHelp")}</button></div>
 ${e("center","F","Merkezi tut","Crosshair","Ortayı 0,85 sn tut. Devir ve enerji kazan.")}
 ${e("left","Z","Sol tur","RotateCcw","Saat yönünün tersine tur at. Tam turdan sonra 4 sn içinde vur.")}
 ${e("right","X","Sağ tur","RotateCw","Saat yönünde tur at. Tam turdan sonra 4 sn içinde vur.")}
 <span id="route-hint">Bir rota seç veya kendin yönlendir</span></div>`}function Po(n){for(const t of document.querySelectorAll("[data-route]"))t.setAttribute("aria-pressed",String(t.dataset.route===n));const e=document.querySelector("#route-hint");e&&(e.textContent=n==="center"?"Tek başına kal, hız ve enerji kazan":n?"Tam turdan sonra saldır":"Bir rota seç veya kendin yönlendir")}function n1(n,e){return n.stun>0?"Sersem · "+(Math.ceil(n.stun*10)/10).toFixed(1).replace(".",",")+" sn":n.wind?"Kırıcı · "+n.wind.toFixed(1).replace(".",",")+" sn":n.evasion?"Kaçış":n.feint>0?"Hücum":n.fury?"Üçlü seri · +%20":n.boost?"Hız şeridi":n.haste?n.index===9?"Devir artışı":"Kusursuz kaçış":n.riposte?"İntikam hazır":n.dwell>=5?"Yıldız hazır":n.intent?n.set[n.intent.slot==="feint"?"attack":n.intent.slot].name+" geliyor!":n.disrupted?"Kasırga · "+n.disrupted.toFixed(1).replace(".",",")+" sn":n.slow?"Kilitlendi":n.wallDrag>.1?"Duvardan sekti":n.braking>0?"Sert dönüş":n.sling>0?"Sapan · "+n.sling.toFixed(1).replace(".",",")+" sn":Dn(n)&&Dn(e)?"Merkez çekişmeli":n.stationed?n.charge<100?"Merkez +5/sn":"Merkez · Tam şarj":n.capture>0?"Merkez %"+Math.floor(100*n.capture):n.chasing?"Hücum":en(n.route)||n.lap>.18?(n.winding<0?"↺":"↻")+" Tur %"+Math.floor(n.lap*100):Nx[n.route]??"Elle kontrol"}function i1(n,e,t){const i=document.getElementById("move"+t);if(n.active==="shield"){const o=Bl(n);i.dataset.tone=o?"perfect":"shield",i.textContent=o?"Kalkan · Sersemletir":"Kalkan · "+(Math.ceil(n.buff*10)/10).toFixed(1).replace(".",",")+" sn";return}const r=n1(n,e),s=Math.round((us(n)-1)*100),a=wr(n)?"exposed":n.stun>0||n.wallDrag>.1||n.braking>0||n.intent?"warning":n.sling>0?"sling":n.capture>0?"claim":"";i.dataset.tone=a,i.textContent=r+(!n.stun&&!n.intent&&s?"  ·  "+(s>0?"+":"−")+"%"+Math.abs(s):"")}const r1=`<h2>Hareket taktikleri</h2>
 <h3>E · Kalkanla karşıla</h3><p>Kalkan 2 saniye içinde gelen ilk saldırının %65’ini geri yansıtır. Tüm bekleme sürelerin sıfırlanır. Kalkan ilk 0,3 saniye altın rengindedir. Bu anda isabet eden rakip 1,5 saniye sersemler. Maviye dönünce yalnızca hasarı yansıtır ve süreleri sıfırlar.</p>
 <h3>Kenarda bitir</h3><p>Sersemleyen rakip kırmızı şeride girince “Vur!” işareti çıkar. Q ile ya da kendin yönlendirerek tekrar vur. Çapa da ilk saldıranı sersemletir. Normal vuruşta duvara çarpan topaç yavaşlayarak seker.</p>
 <h3>F · Merkezi tut</h3><p>Yeşil halkada 0,85 saniye tek başına ve yavaş kal. Devrin önce %15, sonra %30’a kadar artar. Merkezi tutarken her saniye 1,5 dönüş enerjisi ve 5 yetenek enerjisi kazanır, %20 daha az savrulursun. Rakip de girerse üstünlük kesilir.</p>
 <h3>Z / X · Sol veya sağ tur</h3><p>Kesintisiz dönerken zemin enerjini tüketmez. Her tam tur +%20 devir kazandırır. İki turda +%40’a ulaşırsın. Rakibin yolunu kesip vurursan tur ilerlemesi ve tur bonusu sıfırlanır. Tam turdan sonra 4 saniye içinde çarp. Sapan vuruşu %25 daha fazla hasar ve %50 daha güçlü itiş sağlar.</p>
 <h3>Ani yön değişimi</h3><p>Hızla ters yöne çekersen biriken tur avantajını kaybedersin. Devrin %25 düşer ve 1,2 saniyede toparlanır. Geniş dönerek hızını koru.</p>
 <p>Aynı rotaya yeniden basarak takibe dön. Serbest kamerada da rota seçebilirsin. Altın kalkan için E’ye darbeden hemen önce bas.</p>`,$u={attack:"Q",defense:"E",special:"Boşluk",feint:"B",breaker:"V",dodge:"Shift"},Xu={KeyB:"feint",KeyV:"breaker",ShiftLeft:"dodge",ShiftRight:"dodge",KeyQ:"attack",KeyE:"defense",Space:"special",Digit1:"attack",Digit2:"defense",Digit3:"special"},pt=n=>document.querySelector(n);function s1({player:n,id:e,series:t,icon:i,goHome:r,esc:s,world:a=0,match:o,openCareer:u,locked:h,botId:c=0,difficulty:l=0,profile:f,reward:m,memory:v,modify:_}){const p=t1(),d=p.view,x=pt("#battle"),S=pt("#battle-info"),M=pt("#match");let w,R,b,P,g,y,E,L=!1,N=null,U=null,F=0,V=0,$=0,O=0,J,ce=0,ue=0;const Ee=new AbortController,pe=(I,Y,Q)=>I.addEventListener(Y,Q,{signal:Ee.signal}),Fe=Ux(d,p.canvas,pe,()=>d.enabled&&["run","ready"].includes(g)),Te=new Set,j=s(n.name),te=(I,Y,Q="thin")=>`<button class="${Q}" data-do="${I}">${Y}</button>`,Se=()=>o?.label??(t?`Tur ${e+1}/3 &nbsp; · &nbsp; ${y[0]} – ${y[1]}`:"Hızlı maç"),ve=(I,Y=1.35)=>{S.textContent=I,O=Y,S.classList.toggle("visible",!!I)};function Me(){const I=pt("#camera-bar");x.classList.toggle("free",d.enabled);const Y=(X,he,Re,Ae="")=>`<button data-do="${X}" title="${he}" aria-label="${he}">${i(Re)}${Ae}</button>`,Q=d.enabled?"Sabit kamera":"Serbest kamera";I.innerHTML=Y("camera",Q+" (C)","Camera",`<span>${Q}</span><kbd>C</kbd>`)+(d.enabled?Y("center","Ortala (R)","RotateCcw")+Y("zoom-in","Yakınlaş","ZoomIn")+Y("zoom-out","Uzaklaş","ZoomOut"):"")}function Ue(I){["run","ready"].includes(g)&&(I==="camera"?(d.toggle(!d.enabled),N=null,Te.clear(),Fe(),Me(),ve(d.enabled?"Serbest kamera":"Sabit kamera")):I==="center"?d.reset():d.dolly(I==="zoom-in"?-.22:.22))}function Ge(I){g!=="run"&&g!=="ready"||(U=U===I?null:I,U&&(N=null,d.enabled||Te.clear()),Po(U))}function D(){y=[0,0],E=!1,L=!1,t&&(e=0),ae()}function ae(){w=Lx(),P=o?.bot??Ca(Ra(c,e,nn(n)[0]),v,Qr(f.wins,l)),ue=0,ce=0,b=Gx(n.ids,P.ids,e,1+Math.floor(Math.random()*101),f.levels,[n.loadout,P.loadout],Qr(f.wins,l),{world:a,read:P.style,personality:o?.personality??Gl[c]}),p.setup(pt("#field"),e,[n,P]);const I=(Y,Q,X)=>`<div class="fighter" style="--fighter:${Cn[nn(Y)[0]]}"><div><b>${s(Y.name)}</b><strong id="e${X}">100</strong></div><div class="power"><div id="p${X}"></div></div><div class="readout">
      <span class="tach"><span id="rpm${X}">${Q.rpm}</span> dev/dk</span>
      <small title="${Q.fit.toLocaleString("tr-TR")} uyum">${X?"Sv. "+Q.level:"Sen"} · ${Q.skill.name}</small>
      <em class="mini-charge">${i("Zap")}<span id="charge${X}">0</span></em>
      </div><div class="integrity" id="parts${X}">${_n.map(he=>`<i title="${he}"></i>`).join("")}</div><span class="motion-state" id="move${X}"></span></div>`;pt("#hud").innerHTML=`${te("exit",i("ArrowLeft"),"icon")}${I(n,b.a,0)}<div class="clock"><b id="seconds">1:30</b><small>${fr(a,Ot[e].name)}</small>${a?'<span id="weather"></span>':""}</div>${I(P,b.b,1)}${te("pause",i("Pause"),"icon")}`,pt("#hud [data-do=exit]").ariaLabel="Atölyeye dön",pt("#hud [data-do=pause]").ariaLabel="Duraklat",g="ready",U=null,Fe(),Me(),Te.clear(),N=null,$=0,V=0,ve(P.note?P.name+" · "+P.note:"",2.6),J=`${Wu(i)}<div class="foot playpanel"><div><small>${Se()}</small><strong><span class="fixed-text">Yön seçmek için arenaya dokun</span><span class="free-text">Kamerayı sürükle, sonra fırlat</span></strong></div>${te("launch",`Fırlat ${i("ChevronsRight")}`,"primary")}</div>`,M.innerHTML=J,a&&(pt("#weather").textContent=b.field.text),p.draw(b,0)}function se(I){g==="ready"&&(b.launch(I?.x,I?.z),jt("start"),g="run",ie())}function ie(){const I=b.a,Y=Object.entries(I.set).map(([Q,X])=>`<button data-do="${Q}" class="action ${Q}" title="${X.desc}" aria-label="${X.name} · ${X.cost} enerji">
      ${i(X.icon)}<span><b>${X.name}</b><small>${i("Zap")} ${X.cost} <i></i></small></span><kbd>${$u[Q]}</kbd>
    </button>`).join("");M.innerHTML=`${Wu(i)}<div class="deck">
      <div class="meter"><b>${i("Zap")}Yetenek enerjisi</b><div role="meter" aria-label="Yetenek enerjisi" aria-valuemin="0" aria-valuemax="${Tn.max}" class="segments"><div></div></div><strong><span id="charge-val"></span> / ${Tn.max}</strong><em id="charge-gain"></em></div>
      <div class="actions">${Y}</div>
      </div>
      <div class="piloting"><small>${Se()}</small><span class="fixed-text">Sürükle veya WASD ile yönlendir</span><span class="free-text">Rota kontrolü</span></div>
      <div class="camera-guide free-text">Sürükle · Döndür<br>WASD · Kaydır<br>Tekerlek · Yakınlaş</div>`,Po(U),ge()}function ne(I){if(g==="run"){if(!b.use(I)){const Y=b.a;Y.stun>0?ve("Sersemledin",.45):Ul(Y,I)<=0&&Y.charge<Y.set[I].cost&&ve(`${Y.set[I].cost-Y.charge} enerji gerekiyor`,.72);return}ge()}}function ge(){const I=b.a,Y=pt(".segments");if(Y){Y.getAttribute("aria-valuenow")!==String(I.charge)&&(Y.setAttribute("aria-valuenow",I.charge),Y.firstElementChild.style.width=I.charge+"%",pt("#charge-val").textContent=I.charge);for(const[X,he]of Object.entries(I.set)){const Re=pt(`[data-do="${X}"]`),Ae=I.active===he.id,xe=Ul(I,X);Re.disabled=!Ft(I,X)||!!b.result,Re.classList.toggle("active",Ae),Re.classList.toggle("finish",X==="attack"&&!Re.disabled&&wr(b.b)),Re.style.setProperty("--wait",(xe&&I.recovery?Math.min(100,100*xe/I.recovery):0)+"%"),Re.querySelector("i").textContent=Ae?"Aktif":xe?(Math.ceil(xe*10)/10).toFixed(1).replace(".",",")+" sn":""}}a&&(pt("#weather").textContent=b.field.text);const Q=Math.max(0,90-Math.floor(b.time));pt("#seconds").textContent=Math.floor(Q/60)+":"+String(Q%60).padStart(2,"0"),[b.a,b.b].forEach((X,he)=>{const Re=pt("#parts"+he).children;X.hp.forEach((xe,Ve)=>{const z=Math.ceil(xe),fe=Re[Ve];fe.dataset.value!==String(z)&&(fe.dataset.value=z,fe.style.setProperty("--health",z+"%"),fe.title=_n[Ve]+" · %"+z+(xe<=50?" · "+Fu[Ve]:""),fe.style.color=xe<=50?"#ff6553":xe<75?"#ffc949":"#93dece")}),i1(X,he===0?b.b:b.a,he),pt("#charge"+he).textContent=X.charge,pt("#e"+he).textContent=Math.ceil(X.energy);const Ae=pt("#rpm"+he);Ae.textContent=X.rpm,Ae.parentNode.dataset.flow=X.flow??"",pt("#p"+he).style.width=X.energy+"%"})}function W(){const I=(Y,Q)=>`<b class="${Y.hp[Q]<=50?"worn":""}">%${Math.ceil(Y.hp[Q])}</b>`;return`<details class="condition"><summary>Parça durumu · ${b.a.combos} kombo · ${b.a.evades} kaçış</summary>
    <div><b>Sen</b><span>Katman · Hasar etkisi</span><b>Rakip</b></div>
    ${_n.map((Y,Q)=>`<div>${I(b.a,Q)}<span>${Y}<small>${Fu[Q]}</small></span>${I(b.b,Q)}</div>`).join("")}
    <p>Yarı sağlamlıkta zayıflarsın. İki parçan kırıldıktan sonra kritik darbe alırsan parçalanırsın.</p></details>`}function re(I=!1){if(!(g!=="run"&&g!=="ready")){if(g="pause",Fe(),ve(""),ua(),Te.clear(),N=null,I){M.innerHTML=`<div class="veil"><div class="result guide">${zl}${r1}${te("resume","Devam et "+i("Play"),"primary")}</div></div>`;return}M.innerHTML=`<div class="veil"><div class="result"><h2>Maç duraklatıldı</h2>${W()}${a?`<p>${tn[a].name} · ${tn[a].info}</p>`:""}<p>Temel enerji kazancı çarpışmada 20, duvardan sekmede 5 puandır.</p><div class="pause-skills">${Object.entries(b.a.set).map(([Y,Q])=>`<div class="${Y}"><b>${$u[Y]} · ${Q.name} · ${Q.cost}</b>${Q.desc}</div>`).join("")}</div><p>C ile kamerayı değiştir. Serbest kamerada sürükleyerek dön, iki parmakla veya tekerlekle yakınlaş, R ile ortala.</p>${te("resume","Devam et "+i("Play"),"primary")}${te("sound",ba()?"Sesi aç":"Sesi kapat")}${te("home","Atölyeye dön")}</div></div>`}}function Ne(){if(g==="pause"){if(!b.launched){g="ready",M.innerHTML=J,Po(U);return}g="run",V=0,ie()}}function ke(){g="review",x.classList.add("review"),R=-1,F=w.frames[0].time,p.setup(pt("#field"),e,[n,P]),M.innerHTML=`<div class="review-controls"><small>SON DARBE · ½×</small>${te("skip","Sonuca dön")}</div>`}function C(I){const Y=w.frames;for(F+=I*.5;R+1<Y.length&&Y[R+1].time<=F;)for(const Q of Y[++R].events)p.burst(Q),ku({...Q,x:0});p.draw(Y[R],I*.5,null,!0),F>=Y.at(-1).time+.82&&T(!1)}function T(I=!0){x.classList.remove("review");const{winner:Y,reason:Q}=b.result;Y&&I&&y[Y===1?0:1]++,N=null,Te.clear(),g="end",ve("");const X=!t||e===2,he=t&&X?Math.sign(y[0]-y[1]):Y,Re=t&&X?he>0?"Seriyi kazandın":he<0?"Seriyi kaybettin":"Seri berabere":he>0?"Kazandın":he<0?"Kaybettin":"Berabere",Ae=Q==="Arena dışı"?Y===1?"Kenarda sersemleyen "+P.name+" dışarı savruldu.":"Rakip, sersemlediğin sırada seni kenarda yakaladı.":Q==="Dönüş durdu"?Y===1?P.name+" durdu.":"Dönüş enerjin tükendi.":Q+".";M.innerHTML=`<div class="veil"><div class="result"><small>${t?`Seri &nbsp; ${y[0]} – ${y[1]}`:fr(a,Ot[e].name)}</small>
  <h1>${Re}</h1><p>${Ae} ${b.time.toFixed(1).replace(".",",")} sn &nbsp; · &nbsp; ${b.hits} çarpışma</p>
  <div class="scorecard"><span>${j}<b>${Math.ceil(b.a.energy)}</b></span><small>Dönüş</small><span>${P.name}<b>${Math.ceil(b.b.energy)}</b></span></div>
  <div class="motion-summary"><span>Merkez<b>${b.a.centerTime.toFixed(1).replace(".",",")} sn</b></span><span>Tam tur<b>${b.a.laps}</b></span><span>Sapan vuruşu<b>${b.a.launches}</b></span></div>
  ${W()}<div class="earned">${i("Hexagon")} <strong>+${ce} GP</strong><span>Toplam ${f.points} GP</span></div>
  ${o?`<p class="prize-msg">${b.prize}</p>${te("career","Turnuvaya dön "+i("Trophy"),"primary")}`:X?te("replay","Tekrar oyna "+i("RotateCw"),"primary"):te("next",Ot[e+1].name+" turuna geç "+i("ChevronRight"),"primary")}
  ${te("highlight","Son darbeyi izle "+i("Play"))}
  ${X?te("upgrade","Parçaları geliştir "+i("ChevronsUp")):""}${!X&&!E?te("swap","Parça değiştir · 1 hak"):""}${te("home","Atölyeye dön")}</div></div>`}function G(){if(E||e>=2)return;L=!0;const I=_r(n.ids,f.levels).fits[e+1],Y=(Q,X)=>`<div class="swap-row"><small>${Q}</small>${In[X].map(([he],Re)=>{if(h(X,Re))return"";let Ae=n.ids.slice();Ae[X]=Re;const xe=_r(Ae,f.levels).fits[e+1];return`<button data-do="choose" data-val="${X}${Re}" ${Re===n.ids[X]?"disabled":""}>${he} <b>${xe.toLocaleString("tr-TR")}</b></button>`}).join("")}</div>`;M.innerHTML=`<div class="veil"><div class="result change"><h2>Tek parça değiştir</h2><p>${Ot[e+1].name} uyumun ${I.toLocaleString("tr-TR")}. Seçimin kalan turlarda geçerli.</p>${_n.map(Y).join("")}${te("cancel","Geri dön")}</div></div>`}function q(){!t||e===2||(L=!1,e++,ae())}function le(I){const Y=I.s===b.a;if(I.kind==="retreat"){ve((Y?n.name:P.name)+" · Aldatma",.74);return}if(I.kind==="release"){p.cast(I),jt("attack");return}if(I.kind==="combo"||I.kind==="breakGuard"||I.kind==="avoid"){const Q=I.label??(I.kind==="breakGuard"?"Kalkan kırıldı":I.perfect?"Kusursuz kaçış":"Kaçış");ve((Y?"Sen":P.name)+" · "+Q,1),p.cast({...I,move:{id:"combo"},slot:"combo",x:I.s.x,z:I.s.z,angle:0}),jt("lap");return}if(I.kind==="interrupt")I.cyclone?ve("Kasırga · 1,8 sn hız bonusu yok",.86):I.s===b.a?ve("Turun bozuldu",.86):I.s===b.b&&!b.b.intent&&ve("Rakibin turunu kestin",.86);else if(I.kind==="heal")I.healed>0&&ve((I.s===b.a?n.name:P.name)+" · +"+I.healed.toFixed(1).replace(".",",")+" dönüş enerjisi",1);else if(I.kind==="warning")ve(P.name+" · "+I.move.name+" geliyor!",.72),jt("warning");else if(["brake","lap","claim"].includes(I.kind))I.s===b.a&&(ve({claim:"Merkez sende · Enerji doluyor",lap:"Sapan hazır · 4 sn içinde vur",brake:"Sert dönüş · −%25 devir"}[I.kind],1.1),jt(I.kind));else if(I.kind==="ability"){const Q=!Y&&I.slot==="feint"?I.s.set.attack.name:I.move.name;ve((Y?n.name:P.name)+"  ·  "+Q,1),p.cast(I),jt({feint:"attack",breaker:"warning",dodge:"brake"}[I.slot]??I.slot)}else{if(I.added&&(I.kind==="hit"||I.s===b.a)){const Q=pt("#charge-gain");Q.textContent="+"+I.added,Q.getAnimations().forEach(X=>X.cancel()),Q.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(-18px)"}],{duration:640,easing:"ease-out"})}if(I.kind==="recharge")return;if(ku({...I,x:d.stereo(I)}),I.shield){const Q=I.reflected.toFixed(1).replace(".",","),X=I.shield===b.a,he=X?Q+" hasar yansıttın":Q+" hasar geri döndü",Re=I.parried?X?"Rakip sersemledi":"Sersemledin":X?"Bekleme bitti":"Rakip hazır";ve(he+" · "+Re,1.2)}else I.parried?ve(I.parried===b.b?"Savunma başarılı · Rakip sersemledi":"Savunmaya çarptın · Sersemledin",.95):I.sling&&!b.events.some(Q=>Q.kind==="combo")&&ve("Sapan vuruşu",.75);I.critical&&!I.blocked&&!I.sling&&ve("Kritik vuruş",.68),I.critical&&(ue=.25),I.parried?ue=.28:(I.special||I.sling)&&(ue=Math.max(ue,.17)),p.burst(I)}}function ee(){let I=Number(Te.has("KeyD")||Te.has("ArrowRight"))-Number(Te.has("KeyA")||Te.has("ArrowLeft")),Y=Number(Te.has("KeyS")||Te.has("ArrowDown"))-Number(Te.has("KeyW")||Te.has("ArrowUp"));if(N){if(Math.hypot(N.x,N.z)<1.05)return{mode:"center"};I=N.x-b.a.x,Y=N.z-b.a.z}const Q=Math.hypot(I,Y);return N&&Q<.28?{x:0,z:0}:Q>.12?{x:I/Q,z:Y/Q}:null}function Pe(I){const Y=V?Math.max(0,Math.min(.22,(I-V)/1e3)):0;if(V=I,g==="review"){C(Y);return}if(["ready","run"].includes(g)&&(O>0&&(O-=Y)<=0&&ve(""),d.enabled)){const Q=ee();Q&&d.pan(Q.x*Y*5.4,Q.z*Y*5.4)}if(g==="run"){for($+=Y*(ue>0?.37:1),ue=Math.max(0,ue-Y);$>=1/120&&!b.result;){const Q=b.events.length;b.step(1/120,U?{mode:U}:d.enabled?null:ee()),w.record(b,Q),$-=1/120}for(const Q of b.events)le(Q);b.events.length=0,ge(),b.result||Px([b.a,b.b],e,d.stereo),b.result&&(ua(),ce=m(b,{match:o,name:P.name,arena:fr(a,Ot[e].name),mode:t?"Üçlü seri":"Hızlı maç"}),g="slow",F=b.a.shattered||b.b.shattered?1.28:.82,ve(b.result.reason==="Arena dışı"?"Bitirici vuruş · Arena dışı":b.result.reason))}else g==="slow"&&(F-=Y)<=0&&T();g!=="pause"&&g!=="end"&&p.draw(b,Y,N)}return pe(x,"click",I=>{const Y=I.target.closest("[data-do]");if(Y)switch(jt(),Y.dataset.do){case"career":r(),u();break;case"highlight":ke();break;case"skip":T(!1);break;case"home":r();break;case"exit":g==="run"?re():r();break;case"guide":re(!0);break;case"route":Ge(Y.dataset.route);break;case"launch":se();break;case"camera":case"center":case"zoom-in":case"zoom-out":Ue(Y.dataset.do);break;case"attack":case"defense":case"feint":case"dodge":case"breaker":case"special":ne(Y.dataset.do);break;case"pause":g==="pause"?Ne():re();break;case"sound":Kh(),Y.textContent=ba()?"Sesi aç":"Sesi kapat";break;case"upgrade":r(),_();break;case"resume":Ne();break;case"next":q();break;case"swap":G();break;case"cancel":L=!1,T(!1);break;case"replay":D();break;case"choose":{if(!L||E)return;const[Q,X]=Y.dataset.val.split("").map(Number);if(h(Q,X))return;n.ids[Q]=X,E=!0,q();break}}}),pe(p.canvas,"pointerdown",I=>{d.enabled||!["run","ready"].includes(g)||(I.preventDefault(),p.canvas.setPointerCapture(I.pointerId),Ge(null),N=d.target(I),g==="ready"&&se(N))}),pe(p.canvas,"pointermove",I=>{N&&!d.enabled&&(N=d.target(I))}),pe(p.canvas,"lostpointercapture",()=>N=null),pe(window,"blur",()=>{g==="run"&&re()}),pe(window,"keydown",I=>{if(g==="review"){I.code==="Escape"&&T(!1);return}if(!(I.ctrlKey||I.altKey||I.metaKey)){if(Gu[I.code]){I.repeat||Ge(Gu[I.code]);return}if(!d.enabled&&(I.code.startsWith("Arrow")||["KeyW","KeyA","KeyS","KeyD"].includes(I.code))&&U&&Ge(null),["run","ready"].includes(g)&&(Xu[I.code]||I.code==="KeyC"||I.code==="KeyR")){if(I.preventDefault(),I.repeat)return;I.code==="KeyC"?Ue("camera"):I.code==="KeyR"?d.enabled&&Ue("center"):g==="ready"?I.code==="Space"&&se():ne(Xu[I.code]);return}(I.code==="Escape"||I.code==="KeyP")&&(g==="pause"?Ne():re()),I.code.startsWith("Arrow")&&I.preventDefault(),Te.add(I.code)}}),pe(window,"keyup",I=>Te.delete(I.code)),D(),{frame:Pe,stop(){ua(),Ee.abort(),d.toggle(!1),x.classList.remove("free","review"),pt("#camera-bar").replaceChildren(),x.querySelector("#field").replaceChildren(),M.replaceChildren(),pt("#hud").replaceChildren(),ve("")},unpause:Ne}}const a1={Wrench:md,Boxes:Uf,Swords:cd,Volume2:dd,VolumeX:pd,CircleHelp:Hf,Maximize:Zf,Minimize:jf,Pencil:nd,Layers:Kf,RotateCcw:rd,Info:Yf,BookmarkPlus:If,ChevronsRight:Of,ChevronRight:zf,Shield:od,Gauge:Wf,Zap:vd,Scale:ad,X:gd,Check:kf,Trash2:hd,ArrowLeft:Df,Pause:td,Play:id,RotateCw:sd,Palette:ed,ChevronsUp:Bf,Hexagon:Xf,ChevronLeft:Ff,Snowflake:ld,Anchor:Lf,Flame:Gf,Camera:Nf,ZoomIn:_d,ZoomOut:xd,Crosshair:Vf,Move:Jf,Tornado:ud,Orbit:Qf,Hammer:$f,Trophy:fd,Lock:qf},je=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a1[n].map(([e,t])=>`<${e} ${Object.entries(t).map(([i,r])=>`${i}="${r}"`).join(" ")}/>`).join("")}</svg>`,ut=n=>document.querySelector(n),za=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Ar=n=>n.toLocaleString("tr-TR",{maximumFractionDigits:1});document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=je(n.dataset.icon));function qn(n,e){try{return JSON.parse(localStorage.getItem("vx."+n))??e}catch{return e}}function Mn(n,e){try{return localStorage.setItem("vx."+n,JSON.stringify(e)),!0}catch{return!1}}let Ke=qn("project",structuredClone(ui[0])),yt=qn("ground",0),yn=qn("world",0),ki=qn("saved",[]);tn[yn]||(yn=0);yt=tn[yn].ground??(Ot[yt]?yt:0);let nf=!1,gn=-1,di=null,Yu;const Et=ut("#dialog"),Lt=Rf(qn("progress",{})),cn=bf(qn("career",{}));function kl(n=0){Kn("Kariyer",Af(cn,Ke,pi,n,{icon:je,preview:Rt,esc:za}),"career"),Et.scrollTop=0}const pi=qn("memory",{});let Rn=qn("difficulty",0);(!Number.isInteger(Rn)||Rn<0||Rn>Jr.length)&&(Rn=0);let mi=qn("bot",0);ai[mi]||(mi=0);function Fl(){Mn("progress",Lt)||Ta("İlerleme yalnızca bu oturumda geçerli")}function o1(n,e){const t=Cf(Lt,n);return t&&(Object.assign(pi,yf(pi,n)),Mn("memory",pi),n.prize=wf(cn,n,e),Mn("career",cn),Fl()),t}const hs=n=>_r(n,Lt.levels);function fs(n,e=Ke.ids[n]){return Aa(Lt.levels,n,e)}function l1(){const n=ut("#preview");if(!n.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"}))throw Et.textContent="VORTEX için WebGL 2 gerekiyor. Tarayıcında donanım hızlandırmayı açıp sayfayı yenile.",Et.showModal(),Error("WebGL2 unavailable");return Rx(n)}const Rt=l1();function Ta(n){ut("#toast").textContent=n,ut("#toast").className="up",clearTimeout(Yu),Yu=setTimeout(()=>ut("#toast").className="",2300)}function c1(n){return n!==0?`<span class="skillfx">${je(Ju[n])}</span>`:`<svg class="meteor" viewBox="0 0 140 110" fill="none" aria-hidden="true">
 <defs><linearGradient id="streak" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#ffb011"/><stop offset=".4" stop-color="#ff5200"/><stop offset="1" stop-color="#ff5100" stop-opacity="0"/></linearGradient>
 <filter id="shine"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <g fill="url(#streak)">
 <path d="M39 85L25 77 33 48 115 -8 84 24 140 0 106 30 145 19 68 81Z" filter="url(#shine)"/>
 <path d="M21 73L39 41 110 -5 76 27 150 -2 101 35 130 25 59 79 34 87Z"/>
 <path d="M61 84L99 48 148 26ZM18 61L30 38 89 5ZM74 90L120 52 142 44Z"/>
 </g><g fill="#ff7412"><path d="M23 37l26-17-17 16ZM81 80l14-12-6 10ZM51 96l20-13-14 12ZM3 62l14-13-5 11Z"/><circle cx="73" cy="99" r="2"/><circle cx="9" cy="77" r="2"/></g>
 <path d="M20 71L35 46 60 39 91 24 74 47 110 32 73 64 56 82 31 88Z" fill="#ffbd32"/>
 <path d="M18 68L34 45 56 43 70 58 58 79 34 88 20 81Z" fill="#fffb9a"/>
 <path d="M22 67L36 47 56 46 65 58 55 77 33 84 22 78Z" fill="#a82705"/>
 <path d="M24 69L35 53 47 51 46 65 34 75ZM47 69L60 55 61 62 52 73 38 80Z" fill="#270d09"/>
 <path d="M13 88l7-5-3 6ZM20 95l15-7-7 6ZM52 57l15-13-10 13Z" fill="#fff3b1"/></svg>`}function ds(n=Ke){const e=hs(n.ids),t=Hl(e.index,n.loadout);Rt.update(n),ut("#name").textContent=n.name;const i=Ca(Ra(mi,yt,nn(n)[0]),pi,Qr(Lt.wins,Rn));ut("#matchup").innerHTML=`${je("Gauge")} <span>Sen <b>${Nl(e.speed)}</b></span><i>VS</i><span>${i.name} <b>${Nl(_r(i.ids).speed)}</b></span> dev/dk ${je("ChevronRight")}`,ut("#funds").textContent=Ar(Lt.points)+" GP",ut("[data-act=career]").classList.toggle("payable",Pa(cn).some(s=>s.progress===s.goal&&!s.taken));const r=nn(n);ut(".partlist").innerHTML=_n.map((s,a)=>`<button data-act="part" data-id="${a}" class="part"><img src="${Rt.photo(n,a)}" alt=""><span><small>${s}<em class="rank ${fs(a,n.ids[a])>1?"up":""}">Sv. ${fs(a,n.ids[a])}</em></small><b>${In[a][n.ids[a]][0]}</b></span>${je("ChevronRight")}</button>`).join(""),ut("#stats").innerHTML=dr.map((s,a)=>`<div class="stat"><div>${je(["Swords","Gauge","Shield","Zap","Scale"][a])}${s}<strong>${e.scores[a]}</strong></div><div class="track"><div style="width:${e.scores[a]}%"></div></div></div>`).join(""),ut("#skill").innerHTML=`${c1(e.index)}<small>${Vl(n.ids)?.name??"Yetenek seti"} ${je("ChevronRight")}</small><b>${e.skill.name}</b><span>${t.attack.name} · ${t.defense.name}</span>`,ut("#paints").innerHTML=Cn.slice(0,6).map((s,a)=>`<button data-act="paint" data-id="${a}" title="Tümünü boya · ${$r[a]}" style="--sw:${s}" aria-pressed="${r.every(o=>o===a)}"></button>`).join(""),ut("#grounds").innerHTML=Ot.map((s,a)=>`<button class="terrain land${a}" data-act="terrain" data-id="${a}" aria-pressed="${a===yt}" title="${s.info}"><b>${yt===a?fr(yn,s.name):s.name}</b><span>${Ar(e.fits[a])} <em>uyum</em></span>${a===yt?je("Check"):""}</button>`).join("")}function mn(){ds(),Mn("project",Ke),Mn("ground",yt),Mn("world",yn)}function Kn(n,e,t=""){Et.className=t,Et.innerHTML=`<div class="topline"><h2>${n}</h2><button class="icon" data-act="close" aria-label="Kapat">${je("X")}</button></div>${e}`,Et.open||Et.showModal()}function vr(){Et.close()}Et.addEventListener("close",()=>{gn!==-1&&(gn=-1,Rt.select(-1),ds()),di&&di.unpause()});Et.addEventListener("click",n=>{if(n.target===Et){const e=Et.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&vr()}});function Ri(n,e="parts",t=!1){gn=n,Rt.select(n);const i=Ke.ids[n],r=fs(n),s=nn(Ke)[n],a=`<div class="tabs">${[["parts","Parça seç","Layers"],["color","Boya","Palette"],["upgrade","Geliştir","ChevronsUp"]].map(([c,l,f])=>`<button data-act="layer-tab" data-tab="${c}" aria-pressed="${c===e}">${je(f)} ${l}</button>`).join("")}</div>`,o=c=>`<button class="icon" data-tab="${e}" data-act="step-layer" data-id="${c}" aria-label="${c>0?"Sonraki":"Önceki"} katman">${je(c>0?"ChevronRight":"ChevronLeft")}</button>`,u=`<div class="display-part ${t?"raised":""}">${o(-1)}<img alt="" src="${Rt.photo(Ke,n)}">${o(1)}</div>
  <div class="part-label"><h3>${In[n][i][0]}</h3><b>Sv. ${r}</b></div>`;let h;if(e==="color")h=`${u}<p>${_n[n]} rengi &nbsp; · &nbsp; <b>${$r[s]}</b></p>
    <div class="paint-grid">${Cn.map((c,l)=>`<button ${l>=12+cn.cups?"disabled":""} style="--sw:${c}" title="${$r[l]}" aria-label="${$r[l]}" data-act="dye" data-id="${l}" aria-pressed="${l===s}">${l===s?je("Check"):""}</button>`).join("")}</div>
    <p class="panel-note">Son beş rengi lig kupalarıyla açabilirsin.</p>
    <button class="primary" data-act="close">Tamam ${je("Check")}</button>`;else if(e==="upgrade"){const c=wa[r-1],l=r>=fa,f=Lt.points>=c,m=hs(Ke.ids).scores[n],v=Math.min(100-m,2);h=`${u}
     <div class="steps">${Array.from({length:fa},(_,p)=>`<span class="${p<r?"on":""}"></span>`).join("")}</div>
     <div class="level-data"><span>${dr[n]} <strong>${m}${l?"":` → ${m+v}`}</strong></span>
     <span>Bakiye <strong>${Ar(Lt.points)} GP</strong></span></div>
     <p class="panel-note">${t?"Seviye yükseldi! ":""}${l?"Bu parçayı en yüksek seviyeye çıkardın.":v===0?"Bu tasarımda 100 puana ulaştın. Diğer tasarımların gelişmeden yararlanır.":`Her seviye bu parçayı kullanan tüm tasarımlarına +2 ${dr[n].toLocaleLowerCase("tr-TR")} kazandırır.`}</p>
     <button class="primary" data-act="level" ${f&&!l?"":"disabled"}>${je("ChevronsUp")}${l?"En yüksek seviye":`Geliştir · ${c} GP`}</button>
     ${!l&&!f?`<p class="panel-note">${c-Lt.points} GP daha gerekiyor. Botlarla düello yaparak puan kazan.</p>`:""}
     <button class="thin all-levels" data-act="wallet">Tüm parçaları gör</button>`}else h=`<div class="choices">${In[n].map(([l,...f],m)=>{const v=structuredClone(Ke);v.ids[n]=m;const _=hs(v.ids).fits[yt],p=fs(n,m);f[n]+=eh(p);const d=Wl(cn,n,m);return`<button class="choice" ${d>=0?"disabled":""} data-act="equip" data-id="${m}" aria-pressed="${Ke.ids[n]===m}">
      <img alt="" src="${Rt.photo(v,n)}"><span><b>${l}<em>Sv. ${p}</em></b>
      <span class="mods">${f.map((x,S)=>x?`<i class="${x<0?"minus":""}">${x>0?"+":""}${x} ${dr[S]}</i>`:"").join("")}</span>
      <span class="muted">${d>=0?pr[d]+" kupası · ":""}${n===0?`${Ol[m].name} · `:""}${Ot[yt].name} uyumu ${Ar(_)}</span></span>${je(m===i?"Check":"ChevronRight")}</button>`}).join("")}</div>${$l(Ke.ids)}`;Kn(_n[n],a+h,"drawer workshop"),Et.scrollTop=0,Et.querySelectorAll(".choice").forEach((c,l)=>{c.onmouseenter=()=>{const f=structuredClone(Ke);f.ids[n]=l,Rt.update(f)},c.onmouseleave=()=>Rt.update(Ke)})}function rf(){gn=-1,Rt.select(-1),Rt.update(Ke),Kn("Parçaları geliştir",`<div class="balance"><span>${je("Hexagon")} ${Ar(Lt.points)} GP</span><small>${Lt.rounds} maç &nbsp; · &nbsp; ${Lt.wins} zafer</small></div>
  <p>Geliştirme puanı her biten turda verilir. Galibiyet 100, beraberlik 70, mağlubiyet 50 GP kazandırır.</p>
  ${_n.map((n,e)=>{const t=fs(e),i=wa[t-1];return`<button class="choice summary-row" data-act="select-level" data-id="${e}"><img src="${Rt.photo(Ke,e)}" alt=""><span><small>${n} · Sv. ${t}</small><b>${In[e][Ke.ids[e]][0]}</b></span><strong class="${i<=Lt.points?"can":""}">${i?i+" GP":"Maks."}</strong>${je("ChevronRight")}</button>`}).join("")}`,"wallet-modal")}function Ku(){const n=Hl(Ke.ids[0],Ke.loadout),e=(r,s,a)=>`<button class="ability-card ${r}" data-act="kit" data-slot="${r}" data-id="${a}" aria-pressed="${s===n[r]}">
   <div>${je(s.icon)}<b>${s.name}</b><em>${je("Zap")}${s.cost}</em></div><span>${s.desc}</span>
 </button>`,t=(r,s,a)=>`<h3>${s}<kbd>${a}</kbd></h3><div class="ability-options">${Vr[r].map((o,u)=>e(r,o,u)).join("")}</div>`,i=Et.open?Et.scrollTop:0;Kn("Yetenek seti",`<p>Her çarpışma +${Tn.hit}, duvardan sekme +${Tn.wall} yetenek enerjisi verir. Merkezde saniyede +5 kazanırsın. Bir saldırı ve bir savunma seç.</p>
 ${t("attack","Saldırı","Q")}${t("defense","Savunma","E")}
 <h3>Özel · ${In[0][Ke.ids[0]][0]}<kbd>Boşluk</kbd></h3>
 <div class="ability-card special"><div>${je(n.special.icon)}<b>${n.special.name}</b><em>${je("Zap")}${n.special.cost}</em></div><span>${n.special.desc} ${n.special.hint}</span></div>
 ${$l(Ke.ids)}<details><summary>Kaçınma, aldatma ve kombolar</summary>${zl}</details>
 <p class="tip">Özel yetenek saldırı halkasına bağlıdır. Normal bekleme süresi 2 sn, özel yetenekte 3 sn. Kalkan gelen saldırıyı yansıtırsa bekleme biter.</p>
 <button class="primary" data-act="close">Tamam ${je("Check")}</button>`,"skills-modal"),Et.scrollTop=i}function na(){const n=Qr(Lt.wins,Rn),e=ai.map((i,r)=>Ca(Ra(r,yt,nn(Ke)[0]),pi,n)),t=["Oto",...Jr.map((i,r)=>r+1)];Kn("Arena",`<p>Rakibini seç</p><div class="bots">${e.map((i,r)=>`<button data-act="bot" data-id="${r}" aria-pressed="${r===mi}"><img alt="" src="${Rt.photo(i)}"><b>${i.name}</b><small>${_r(i.ids).skill.name}</small></button>`).join("")}</div>
  <div class="difficulty-heading">Bot seviyesi <span>${Rn?"Sabit":"Her 3 galibiyette bir seviye"} · Sv. ${n}</span></div>
  <div class="difficulty">${t.map((i,r)=>`<button data-act="difficulty" data-id="${r}" aria-pressed="${Rn===r}">${i}</button>`).join("")}</div>
  <p class="strategy">${Gl[mi]} · ${Jr[n-1]} ${e[mi].note}</p>
  <div class="world-select">${tn.map((i,r)=>`<button data-act="world" data-id="${r}" aria-pressed="${r===yn}" style="--tint:${i.tint}">${je(i.icon)}${i.name}</button>`).join("")}</div>
  <p class="field-guide">${tn[yn].info} <b>${Ot[yt].name} · ${Ar(hs(Ke.ids).fits[yt])} uyum</b></p>
  <button class="mode" data-act="play">${je("Swords")}<span><b>Hızlı maç</b>${fr(yn,Ot[yt].name)} arenasında tek düello.</span>${je("ChevronRight")}</button>
  <button class="mode" data-act="series">${je("Layers")}<span><b>Üçlü seri</b>Toprak, cam ve buzda üç tur. Bir parça değiştirebilirsin.</span>${je("ChevronRight")}</button>`,"arena-menu")}function qu(){const n=([e,t])=>`<div class="saved"><button data-act="load" data-id="${t}"><img src="${Rt.photo(e)}" alt=""><b>${za(e.name)}</b><small>${hs(e.ids).skill.name}</small></button>${t>=ui.length?`<button data-act="delete" data-id="${t}" title="Sil" class="icon">${je("Trash2")}</button>`:""}</div>`;Kn("Koleksiyon",`<p>Bir tasarımı seçerek atölyede düzenle.</p><div class="shelf">${ui.map((e,t)=>n([e,t])).join("")}</div>
 <div class="topline"><h3>Kayıtlı tasarımlar</h3><button class="thin" data-act="save">${je("BookmarkPlus")}Kaydet</button></div>
 ${ki.length?`<div class="shelf">${ki.map((e,t)=>n([e,t+ui.length])).join("")}</div>`:"<p>Topaçların bu cihazdaki tarayıcıya kaydedilir.</p>"}`,"wide")}function Lo(n){nf=n,Rt.explode(n),ut('[data-act="explode"] span').textContent=n?"Birleştir":"Katmanları ayır",ut('[data-act="explode"]').setAttribute("aria-pressed",n)}function Zu(n){Kn(n?"Koleksiyona kaydet":"Topacın adı",`<form><input aria-label="Topacın adı" required maxlength="14" value="${za(Ke.name)}" autocomplete="off"><button type="submit" class="primary">${n?"Kaydet":"Uygula"} ${je("Check")}</button></form>`);const e=ut("dialog input");e.select(),ut("dialog form").onsubmit=t=>{t.preventDefault();const i=e.value.trim();if(!i){e.focus();return}Ke.name=i,n&&(ki.unshift(structuredClone(Ke)),Ta(Mn("saved",ki)?"Koleksiyona kaydedildi":"Kayıt yalnızca bu oturumda geçerli")),vr(),mn()}}function pc(){const n=ut('[data-act="audio"]');n.innerHTML=je(ba()?"VolumeX":"Volume2"),n.title=ba()?"Sesi aç":"Sesi kapat"}function u1(){di&&di.stop(),di=null,ut("#home").hidden=!1,ut("#battle").hidden=!0,Rt.visible(!0),mn(),document.body.classList.remove("playing"),pc()}function Do(n=!1,e=null){Et.open&&vr(),ut("#home").hidden=!0,ut("#battle").hidden=!1,Rt.visible(!1),document.body.classList.add("playing"),di=s1({player:structuredClone(Ke),botId:mi,match:e,openCareer:kl,locked:(t,i)=>Wl(cn,t,i)>=0,difficulty:e?.level??Rn,memory:pi,profile:Lt,reward:o1,modify:rf,world:e?.world??(n?0:yn),id:e?.ground??(n?0:yt),series:n,icon:je,goHome:u1,esc:za})}document.addEventListener("click",async n=>{let e=n.target.closest("button[data-act]");if(!e)return;const t=e.dataset.act,i=Number(e.dataset.id);switch(t!=="audio"&&jt(),t){case"career":kl(i);break;case"claim":Tf(cn,Lt,i)&&(Fl(),Mn("career",cn),jt("upgrade"),ds()),kl(1);break;case"tournament":Do(!1,ih(cn,Ke,pi));break;case"audio":Kh(),pc(),jt();break;case"fullscreen":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ta("Tam ekran bu tarayıcıda desteklenmiyor.")}break;case"garage":Lo(!1);break;case"explode":Lo(!nf);break;case"paint":Ke.color=i,delete Ke.colors,mn();break;case"difficulty":Rn=i,Mn("difficulty",i),na();break;case"bot":mi=i,Mn("bot",i),ds(),na();break;case"wallet":rf();break;case"select-level":Ri(i,"upgrade");break;case"palette":Ri(0,"color");break;case"layer-tab":Ri(gn,e.dataset.tab);break;case"step-layer":Ri((gn+i+_n.length)%_n.length,e.dataset.tab);break;case"dye":{if(i>=12+cn.cups)break;const r=nn(Ke);r[gn]=i,Ke.colors=r,Ke.color=r[0],jt("equip"),mn(),Ri(gn,"color");break}case"level":{const r=gn;if(!Pf(Lt,r,Ke.ids[r]))break;Fl(),jt("upgrade"),mn(),Ri(r,"upgrade",!0);break}case"part":Ri(i);break;case"world":yn=i,yt=tn[i].ground??yt,mn(),na();break;case"terrain":yn=0,yt=i,mn();break;case"equip":if(Wl(cn,gn,i)>=0)break;Ke.ids[gn]=i,vr(),jt("equip"),mn();break;case"reset":Ke=structuredClone(ui[0]),Lo(!1),mn(),Ta("Kuzgun parçaları geri yüklendi");break;case"close":vr();break;case"skill":Ku();break;case"kit":{const r=e.dataset.slot;Ke.loadout={...Ke.loadout,[r]:i},mn(),Ku(),Et.querySelector(`[data-slot="${r}"][data-id="${i}"]`).focus({preventScroll:!0});break}case"performance":Kn("Performans",`<p>Her özellik 50 puandan başlar. Seçtiğin parçalar 250 temel puanı beş özelliğe dağıtır. Her ek seviye o katmanın özelliğini 2 puan artırır. Bir özelliğin üst sınırı 100 puandır.</p>${dr.map((r,s)=>`<p><b>${r}</b> &nbsp;${["Çarpışmanın gücünü artırır.","Hareketini ve saldırı gücünü artırır.","Darbelerden daha az enerji kaybedersin.","Dönerken daha az enerji harcarsın.","Daha az savrulur, merkeze daha kolay dönersin."][s]}</p>`).join("")}<h3>${Ot[yt].name} uyumu</h3><p>${Ot[yt].info} Uyum puanının yarısı uçtan, kalanı ${["verim ve dengeden","hız ve verimden","denge ve savunmadan"][yt]} gelir.</p>`);break;case"help":Kn("Nasıl oynanır?",`<h3>01 &nbsp; Topacını kur</h3><p>Beş parçadan birini seç ve materyalini değiştir. Boya sekmesinde her katmana ayrı renk ver. Modeli sürükleyerek döndür. Uç ile zemin uyumu, gücü ve enerji kaybını etkiler.</p>
 <h3>02 &nbsp; Fırlat ve yönlendir</h3><p>Arenada hedefe dokunarak fırlat. Basılı tutup sürükle veya WASD ve ok tuşlarıyla yön ver. Topaç kendi ivmesini korur.</p>
 <h3>03 &nbsp; Yeteneklerini kullan</h3><p>Atölyedeki Yetenek seti kartından saldırı ve savunmanı seç. Çarpışmalar 20, duvardan sekmeler 5 enerji verir. Q ile saldır, E ile savun veya Boşluk ile halkanın özel yeteneğini kullan. Aynı düğmelere dokunarak da oynayabilirsin.</p>
 <h3>04 &nbsp; Merkez veya tur</h3><p>F ile yeşil halkaya yerleş. 0,85 saniye tek başına kalırsan devrin %30’a kadar artar. Saniyede 1,5 dönüş enerjisi ve 5 yetenek enerjisi toplar, %20 daha az savrulursun. Z ve X ile sola veya sağa tur at. Kesintisiz turda zemin enerji tüketmez. Her tur %20 devir kazandırır, sınır %40. Darbe alan rakibin turu bozulur. Dört saniye içinde çarparsan Sapan vuruşu yaparsın. Ani ters dönüş hızını düşürür. Aynı düğmeye tekrar dokunmak otomatik takibe döndürür.</p>
 <h3>05 &nbsp; Kamerayı yönet</h3><p>C veya kamera düğmesiyle serbest kameraya geç. Sürükleyerek döndür, tekerlek veya iki parmakla yakınlaş. WASD, sağ tuşla sürükleme veya iki parmakla kaydır. R ile ortala. Bu sırada topacın seçtiğin rotayı izler.</p>
 <h3>06 &nbsp; Düelloyu kazan</h3><p>Duvara çarpan topaç yavaşlar. E ile Kalkan açarsan gelen saldırının %65’i rakibe döner ve bekleme sürelerin sıfırlanır. Darbe ilk 0,3 saniyede gelirse rakip 1,5 saniye sersemler. Çapa da ilk saldıranı sersemletir. Kırmızı şeritte “Vur!” işaretini görünce tekrar vurup onu dışarı atabilirsin. Rakibin dönüşü biterse de kazanırsın. 90 saniye sonunda dönüş enerjisi yüksek olan kazanır.</p>
 ${zl}
 <h3>Parça hasarı</h3><p>İsmin altındaki beş çizgi sırasıyla halka, disk, zırh, çekirdek ve ucu gösterir. Yarı cana inince vuruş, devir, savunma, enerji kazanımı veya yön tutuşu zayıflar. İki parça tamamen kırılmışsa kritik darbe topacı parçalar. Her maç yeni parçalarla başlar.</p>
 <h3>07 &nbsp; Geliştir</h3><p>Her biten turda galibiyet için 100, beraberlik için 70, mağlubiyet için 50 geliştirme puanı (GP) kazanırsın. Sağ üstteki GP düğmesinden bir parça seç. Bir parçanın seviyesi onu kullanan tüm topaçlarına yansır. Arena’da bot seviyesi otomatikse her 3 galibiyette bir artar. İstersen 1 ile 5 arasında sabitleyebilirsin.</p>`);break;case"save":Zu(!0);break;case"rename":Zu(!1);break;case"library":qu();break;case"load":Ke=structuredClone([...ui,...ki][i]),mn(),vr();break;case"delete":{if(!e.dataset.confirm){e.dataset.confirm="1",e.innerHTML=je("Check"),e.title="Silmeyi onayla",e.style.color="var(--orange)";return}ki.splice(i-ui.length,1),Mn("saved",ki),qu();break}case"play":Do();break;case"series":Do(!0);break;case"matchup":case"arena":na();break}});document.addEventListener("fullscreenchange",()=>{ut('[data-act="fullscreen"]').innerHTML=je(document.fullscreenElement?"Minimize":"Maximize")});ds();pc();function sf(n){di?di.frame(n):Rt.render(n),requestAnimationFrame(sf)}requestAnimationFrame(sf);
