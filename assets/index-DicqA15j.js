(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const rn=[{name:"Klasik",icon:"Layers",tint:"#bdc4ce",info:"Arenada yalnızca seçtiğin zemin etkili."},{name:"Volkan",ground:0,icon:"Flame",tint:"#ff7539",info:"Kesik çemberden çık. Lav, ısınınca saniyede 5 dönüş enerjisi tüketir."},{name:"Buzul",ground:2,icon:"Snowflake",tint:"#79d8ff",info:"Darbelerle dış buz çatlar. Çatlak şeritte tutuş azalır."},{name:"Manyetik",ground:1,icon:"Orbit",tint:"#da88ff",info:"Kutuplar dört saniyede bir yön değiştirir. Metal parçalar daha kuvvetli çekilir."},{name:"Fırtına",ground:0,icon:"Tornado",tint:"#92e8cc",info:"Oklar rüzgârı gösterir. Her beş saniyede bir yön değişir. Çapa sürüklenmeyi önler."},{name:"Mekanik",ground:1,icon:"Hammer",tint:"#ffc650",info:"Dönen tamponlardan kaç, turkuaz şeritlerden geçerek 1,3 saniye hız kazan."},{name:"Ay",ground:2,icon:"Orbit",tint:"#a7acff",info:"Düşük yerçekimi. İtiş artar, duvar ve sert darbelerde topaçlar zıplar."}],mr=(n,e)=>rn[n]?.ground===void 0?e:rn[n].name,$i=(n,e)=>({x:Math.cos(n)*e,z:Math.sin(n)*e});function Dc(n,e,t){if(!n)return null;const i={id:n};switch(n){case 1:{const r=e%6,s=Math.floor(e/6);i.lava=[$i(s*2.4,3.6),$i(s*2.4+Math.PI,3.6),$i(s*2.4+1.57,s%2?0:3.6)],i.radius=1.49,i.hot=r>=2.5,i.text=i.hot?"Lav aktif":"Lav · "+Math.ceil(2.5-r)+" sn";break}case 2:i.cracks=Math.min(8,Math.floor(t/3)),i.limit=6.1-i.cracks*.43,i.text="Çatlak "+i.cracks+"/8";break;case 3:i.pole=Math.floor(e/4)%2?-1:1,i.text=i.pole===1?"Çekim →":"← Çekim";break;case 4:{const r=Math.floor(e/5)*3%8;i.wind=$i(r*Math.PI/4,4.2+2*Math.sin(e*2.3)),i.text="Rüzgâr "+["→","↘","↓","↙","←","↖","↑","↗"][r];break}case 5:i.bumpers=[$i(e*.63,3.45),$i(e*.63+Math.PI,3.45)],i.text="Hız şeridi";break;case 6:i.text="Düşük G";break}return i}function Ef(n,e,t){if(!e)return 1;const i=n.active==="anchor",r=Math.hypot(n.x,n.z);if(e.hot&&e.lava.some(s=>Math.hypot(n.x-s.x,n.z-s.z)<e.radius)&&(n.energy=Math.max(0,n.energy-t*5)),e.id===2&&r>e.limit)return .55;if(e.id===3&&!i&&(n.vx+=t*e.pole*(2+n.metal*1.45)),e.wind&&!i&&(n.vx+=t*e.wind.x/n.mass,n.vz+=t*e.wind.z/n.mass),e.id===5){Math.abs(Math.abs(n.z)-4.35)<.42&&Math.abs(n.x)<1.35&&(n.boost=1.3);for(const s of e.bumpers){const a=n.x-s.x,o=n.z-s.z,c=Math.hypot(a,o);if(c>=1.38)continue;const h=c?a/c:1,u=c?o/c:0,l=(n.vx+.63*s.z)*h+(n.vz-.63*s.x)*u;n.x=s.x+1.38*h,n.z=s.z+1.38*u,l<0&&(n.vx-=1.8*l*h,n.vz-=1.8*l*u,n.stagger=.34,n.grace=.28)}}return e.id===6?(n.vertical-=t*6,n.lift=Math.max(0,n.lift+t*n.vertical),n.lift||(n.vertical=0),n.lift?.53:.84):1}const Tf=n=>n.filter((e,t)=>[[0,2,3,4,7,9],[0,1,2,3,4,6],[4],[0,2,3,4,5],[4]][t].includes(e)).length,uh={feint:{id:"feint",name:"Aldat",icon:"Move",cost:10,desc:"Rakibe hamle yapıp 0,3 sn sonra geri çekil. Erken kalkanı boşa çıkar."},dodge:{id:"dodge",name:"Kaçın",icon:"ChevronsRight",cost:15,desc:"0,32 sn yana sıçra. İlk 0,2 sn içinde darbeden kaçarsan 2,5 sn boyunca +%20 devir kazan."},breaker:{id:"breaker",name:"Kırıcı",icon:"Hammer",cost:35,desc:"1 sn hazırlan, ardından kalkanı del. Hazırlanırken vurulursan hamle iptal olur."}};function wf(){return{wind:0,evasion:0,retreat:0,feint:0,haste:0,dodgeWindow:0,riposte:0,combo:null,chain:0,chainTime:0,fury:0,combos:0,parries:0,evades:0,barriers:0,skillHits:0,critical:0,habits:{center:0,left:0,right:0,shield:0,casts:0,rush:0,bluff:0}}}function Af(n,e,t){const i=e.x-n.x,r=e.z-n.z,s=Math.hypot(i,r)||1;if(t==="feint")n.feint=.3,n.vx=i/s*5,n.vz=r/s*5,n.habits.bluff++;else if(t==="breaker")n.wind=1,n.vx*=.25,n.vz*=.25;else if(t==="dodge"){const a=n.x*r-n.z*i>=0?1:-1,o=n.setBonus==="ghost"?12.5:9.5;n.evasion=.32,n.dodgeWindow=1.6,n.vx=-r/s*o*a,n.vz=i/s*o*a}n.habits.casts++,t==="defense"&&n.habits.shield++,t==="attack"&&n.habits.rush++,n.combo=t==="attack"&&n.riposte>0?"İntikam":t==="attack"&&n.dodgeWindow>0&&n.active==="shove"?"Yan darbe":t==="attack"&&n.sling>0?"Girdap":t==="special"&&n.dwell>=5?"Yıldız patlaması":null}function Rf(n,e,t,i,r){for(const s of Cf)n[s]>0&&(n[s]=n[s]>t+1e-9?n[s]-t:0);n.chainTime||(n.chain=0),n.wind>0&&(n.wind=Math.max(0,n.wind-t),n.wind<1e-8&&(n.wind=0,n.chasing=!0,n.buff=1.25,r(n,e,15.5),i.push({kind:"release",s:n,move:uh.breaker,slot:"breaker",angle:Math.atan2(e.z-n.z,e.x-n.x),x:n.x,z:n.z}))),n.feint>0&&(n.feint-=t)<1e-8&&(n.feint=0,n.retreat=.32,r(n,e,-8.5),i.push({kind:"retreat",s:n}))}const Cf=["evasion","retreat","dodgeWindow","haste","riposte","chainTime","fury"];function Ic(n,e,t){if(!n.evasion||e.evasion||n.avoided)return;n.avoided=!0;const i=n.evasion>=.12-1e-9;i&&(n.haste=2.5),n.evades++,e.chasing&&(e.chasing=!1,e.active=null,e.buff=0,e.combo=null),t.push({kind:"avoid",s:n,perfect:i})}function Uc(n,e,t,i,r){if(r||n.stun||!t){n.chain=0;return}n.chasing&&n.skillHits++,n.combo&&n.active&&(n.combos++,i.push({kind:"combo",s:n,label:n.combo})),++n.chain===3&&(n.chain=0,n.fury=3,n.combos++,i.push({kind:"combo",s:n,label:"Üçlü seri"})),n.chainTime=4}const Pf=n=>n.combo==="İntikam"?1.45:n.combo==="Yıldız patlaması"?1.6:n.combo==="Girdap"?1.3:n.combo==="Yan darbe"?1.2:1,Xl=`<h3>Yeni hamleler</h3><p>B · Aldat (10) ile rakibi kalkan açmaya zorla. V · Kırıcı (35) bir saniye sonra kalkana ve Çapa’ya işler. Hazırlık sırasında darbe alırsa iptal olur. Shift · Kaçın (15) ile 0,32 saniye yana sıçra. İlk 0,2 saniyedeki isabeti atlatırsan 2,5 saniye +%20 devir kazanırsın.</p>
<h3>Kombo rehberi</h3><p>Tam turdan sonra Q ile Girdap (+%30 hasar), altın kalkandan sonra 1,5 sn içinde Q ile İntikam (+%45), Kaçın’dan sonra 1,6 sn içinde Savur ile Yan darbe (+%20 hasar, +%50 itiş) yap. Merkezi 5 sn tutup özel hamle kullanırsan Yıldız patlaması (+%60) açılır. En fazla 4 sn arayla üç isabet, 3 sn boyunca +%20 vuruş gücü verir.</p>`,xn=["Saldırı Halkası","Ağırlık Diski","Zırh","Çekirdek","Uç"],gr=["Vuruş","Hız","Savunma","Verim","Denge"],In=[[["Dişli Çelik",16,-10,-6,0,0],["Çift Kanatlı Karbon",-12,16,-4,0,0],["Hilal Titanyum",-10,-4,14,0,0],["Üçlü Krom",12,8,-8,-8,-4],["Sekizgen Nikel",-4,-8,8,-4,8],["Spiral Karbon",-6,14,-6,-6,4],["Çift Hilal",-6,-4,8,8,-6],["Kobalt Pençe",14,-12,-8,-4,10],["Prizma",2,10,-4,-4,-4],["Güneş Tacı",10,2,-4,-6,-2]],[["Tungsten",6,-14,0,0,8],["Alüminyum",0,14,0,0,-14],["Paslanmaz Çelik",0,-10,0,14,-4],["Bakır Volan",6,-12,-6,6,6],["Magnezyum",-6,10,-6,6,-4],["Karbon Petek",-6,12,-4,4,-6],["Osmiyum",6,-12,4,-6,8]],[["Silikon",-6,0,16,-6,-4],["Sert Seramik",10,0,-10,0,0],["Karbon Fiber",0,10,-14,4,0],["Kevlar",-4,-4,10,4,-6],["Kobalt",8,-6,6,-4,-4],["Aerojel",-4,8,6,-6,-4],["Pulsar",2,-6,12,-4,-4]],[["Pirinç",0,-8,0,-8,16],["Seramik Rulman",0,0,0,14,-14],["Çelik Yay",8,0,4,-12,0],["Manyetik Mil",-4,0,-6,6,4],["Bronz Rotor",6,-6,-4,-4,8],["Bakır Bobin",-4,0,-4,10,-2],["Plazma",6,0,-6,4,-4]],[["Geniş Polimer",0,-10,0,0,10],["Sivri Seramik",0,0,0,10,-10],["Yivli Kauçuk",0,10,0,-10,0],["Safir Küre",-4,4,-4,8,-4],["Tırtıklı Çelik",6,-6,0,-6,6],["Çivili Kauçuk",0,-8,4,-6,10],["Elmas Uç",2,4,-6,-4,4]]],Nt=[{name:"Toprak",fit:[95,26,60,49,84,80,58],wear:4.8,slide:.93,tone:16742958,info:"Yüksek sürtünme. Geniş polimer uç ve verimli bir çekirdek seç."},{name:"Cam",fit:[55,96,38,81,39,24,88],wear:3.4,slide:1,tone:5367241,info:"Hızlı, düzgün zemin. Sivri seramik uç ve yüksek hız avantaj sağlar."},{name:"Buz",fit:[32,50,95,73,70,99,74],wear:2.8,slide:1.12,tone:6473471,info:"Sert darbeler daha uzağa savurur. Yivli kauçuk ve denge öne çıkar."}],Yl=[{name:"Meteor",cost:60,desc:"Rakibi 2,6 kat daha güçlü iter.",hint:"Rakibi duvara iterek hızını düşür."},{name:"Makas",cost:60,desc:"Darbe hasarını 3,1 katına çıkarır.",hint:"Rakibin enerjisini son darbeyle tüket."},{name:"Kontra",cost:60,desc:"Darbeyi emer ve 1,55 kat hasar verir.",hint:"Gelen gücü %30 azaltır. Rakip yetenek kullanırsa %58 azaltır."},{name:"Yıldırım",cost:60,desc:"2 kat hasar ve 1,6 kat itiş sağlar.",hint:"Yakın mesafede hızla hücum et."},{name:"Kilit",cost:60,desc:"Rakibi 2,5 saniye yavaşlatır.",hint:"İsabet edince rakibin itiş motoru zayıflar ve dönüşü yavaşlar."},{name:"Kasırga",cost:60,desc:"Rakibin turunu ve devir bonuslarını siler.",hint:"1,8 saniye boyunca merkez ve tur kazanımlarını durdurur."},{name:"Sifon",cost:60,desc:"Verdiğin darbe hasarının iki katı kadar dönüş enerjisi kazanırsın.",hint:"En fazla 6 puan yeniler. Kalkanla durdurulabilir."},{name:"Koçbaşı",cost:60,desc:"Darbe gücünü ve itişi 1,5 katına çıkarır.",hint:"Merkezdeki rakibe karşı ikisi de 2,4 katına çıkar."},{name:"Kırınım",cost:60,desc:"İlk vuruşta rakibin 18 yetenek enerjisini dağıtır.",hint:"Kalkan ve Çapa engeller."},{name:"Gün Doğumu",cost:60,desc:"Vuruş gücü 1,7 katına çıkar.",hint:"İsabet ederse 3 saniye boyunca %20 devir kazanırsın."}],An={max:100,hit:20,wall:5,center:5},Lf=1.5,hh=["Flame","Swords","Shield","Zap","Snowflake","Tornado","Orbit","Hammer","Hexagon","Flame"],ya={duration:2,perfect:.3,reflect:.65},Kl=n=>n.active==="shield"&&n.buff>=ya.duration-ya.perfect-1e-9,Xr={attack:[{id:"rush",name:"Hücum",icon:"Swords",cost:20,desc:"Rakibe atılır. İlk vuruş %65 daha fazla hasar verir."},{id:"shove",name:"Savur",icon:"ChevronsRight",cost:40,desc:"Rakibe atılır. İlk vuruşun itişini 2,1 katına çıkarır."}],defense:[{id:"shield",name:"Kalkan",icon:"Shield",cost:20,desc:"2 sn içinde gelen ilk darbenin %65’ini yansıtır, itişi %30 azaltır ve bekleme sürelerini sıfırlar. İlk 0,3 sn içinde saldıranı 1,5 sn sersemletir."},{id:"anchor",name:"Çapa",icon:"Anchor",cost:40,desc:"Merkeze çeker. 2 saniye Kilit’i önler, savrulmayı %70 azaltır. İlk saldıranı 1,5 saniye sersemletir."}]};function ql(n,e={}){const t=Yl[n];return{attack:Xr.attack[e.attack]??Xr.attack[0],defense:Xr.defense[e.defense]??Xr.defense[0],special:{...t,id:"ring",icon:hh[n]},...uh}}const Pn=["#ff5a0a","#00beff","#a778ff","#ed2458","#89de1d","#e7ebf5","#ffd028","#0ad8ad","#4365ff","#ff86d5","#b47649","#42465a","#68fff5","#fb9944","#d8fe52","#cf59ff","#ffe497"],qr=["Turuncu","Mavi","Mor","Kırmızı","Yeşil","Gümüş","Altın","Turkuaz","Lacivert","Pembe","Bakır","Grafit","Kutup","Amber","Fosfor","Orkide","Şampanya"];function sn(n){return xn.map((e,t)=>n.colors?.[t]??n.color??0)}const pi=[{name:"Kuzgun",ids:[0,0,2,2,0],color:0},{name:"Pars",ids:[2,2,2,0,1],color:1},{name:"Şimşek",ids:[1,1,0,0,2],color:4},{name:"Gölge",ids:[2,0,1,1,2],color:2},{name:"Şafak",ids:[3,4,3,3,3],color:6,colors:[6,5,3,6,11]},{name:"Ayaz",ids:[4,3,4,4,4],color:7,colors:[7,10,8,5,7]},{name:"Bora",ids:[5,1,0,3,2],color:9,colors:[9,5,8,9,1],loadout:{attack:0,defense:0}},{name:"Mercan",ids:[6,2,3,4,3],color:4,colors:[4,11,7,5,4],loadout:{attack:0,defense:1}},{name:"Atlas",ids:[7,0,4,2,4],color:3,colors:[3,10,11,6,3],loadout:{attack:1,defense:0}},{name:"Tayf",ids:[8,5,5,5,5],color:8,colors:[8,1,7,6,5]},{name:"Kutup",ids:[4,4,5,1,5],color:5,colors:[5,1,8,7,1]},{name:"Hayalet",ids:[5,5,2,1,3],color:2,colors:[2,11,5,8,3]}],hi=[{name:"Pars",ids:[2,2,2,0,1],color:1,tip:2},{name:"Şafak",ids:[3,3,3,4,4],color:6,tip:3,loadout:{attack:1,defense:0}},{name:"Ayaz",ids:[4,1,4,3,3],color:7,tip:2,loadout:{attack:0,defense:1}},...pi.slice(6,9).map((n,e)=>({...n,tip:[2,3,2][e]}))],fh=[{id:"titan",name:"Titan",need:"Çelik veya Kobalt Pençe + Tungsten veya Osmiyum + Kobalt zırh",effect:"%18 daha az savrulma",parts:[[0,7],[0,6],[4],null,null]},{id:"ghost",name:"Hayalet",need:"Karbon halka + Karbon Petek + Karbon Fiber",effect:"%32 daha uzağa kaçış",parts:[[1,5],[5],[2],null,null]},{id:"reactor",name:"Reaktör",need:"Bakır Volan + Bakır Bobin veya Plazma",effect:"%20 fazla yetenek enerjisi, −5 savunma",parts:[null,[3],null,[5,6],null]},{id:"ice",name:"Buz avcısı",need:"Sekizgen Nikel + Aerojel + Çivili Kauçuk",effect:"Buz üzerinde %20 daha fazla tutuş",parts:[[4],null,[5],null,[5]]}],Zl=n=>fh.find(e=>e.parts.every((t,i)=>!t||t.includes(n[i]))),Ua=[50,90,150,240],ba=Ua.length+1,Na=(n,e,t)=>n?.[e+"-"+t]??1,dh=n=>(n-1)*2;function br(n,e={}){const t=gr.map((u,l)=>n.reduce((f,p,v)=>f+In[v][p][l+1],50)),i=t.slice();n.forEach((u,l)=>{t[l]=Math.min(100,t[l]+dh(Na(e,l,u)))});const[r,s,a,o,c]=t,h=Nt.map((u,l)=>Math.round(10*(u.fit[n[4]]*.5+[o,s,c][l]*.3+[c,o,a][l]*.2))/10);return{setBonus:Zl(n)?.id,base:i,scores:t,hit:r,speed:s,guard:a,eff:o,bal:c,fits:h,skill:Yl[n[0]],index:n[0]}}function ka(n,e,t){const i=hi[n],r=sn(i);r[0]===t&&(r[0]=t===3?1:3);const s=i.ids.slice();return e===2&&(s[4]=i.tip),{...i,ids:s,colors:r}}const ts=["Temel rotalarla yaklaşır, aralıklı saldırır.","Boş merkezi tutar ve enerji toplamaya çalışır.","Tur yönünü okuyup bir sonraki virajda önünü keser.","Kalkanından sakınır, hücumlarına savunmayla karşılık verir.","Savunma açıklarını kollar ve kenardaki sersemlemeleri değerlendirir."];function ns(n,e=0){return Number.isInteger(e)&&e>=1&&e<=ts.length?e:Math.min(ts.length,1+Math.floor(n/3))}const Ho=n=>n.active==="shield"||n.active==="anchor"||n.active==="ring"&&n.index===2;function Df(n,e,t){if(e.level<2)return null;if(t<e.thinkAt)return e.tactic;e.thinkAt=t+[0,0,.55,.36,.24,.16][e.level];const i=Math.hypot(n.x-e.x,n.z-e.z),r=n.flow==="orbit"&&(n.lap>.18||n.orbitBoost>.065),s=e.energy<n.energy-3||e.charge<40,a=e.capture>0&&(s||e.dwell<3.8)&&n.lap<.84;let o=null;return e.level>=4&&Ho(n)?o=i<3.9?"evade":"center":e.level===5&&(n.stun>0||n.cooldown>.7&&!n.chasing&&i<4.5)?o="cut":e.level>=3&&r&&!a&&(!s||n.lap>.68&&i<4)?o="intercept":n.capture>(e.level===2?.72:.15)||n.stationed||e.sling>0?o="cut":(e.capture>0||s)&&i>2.1&&n.capture===0&&(e.level>2||e.dwell<3)&&(o="center"),e.tactic=o,o}function ph(n,e,t,i){const r=e.x*e.x+e.z*e.z,s=(e.x*e.vz-e.z*e.vx)/Math.max(1,r),a=i??Math.min(.68,Math.max(.08,(t-1)/10+.13)),o=Math.cos(s*a),c=Math.sin(s*a);return Math.atan2(e.z*o+e.x*c-n.z,e.x*o-e.z*c-n.x)}const jl=["Sabırlı","Atak","Fırsatçı","Atak","Savunmacı","Fırsatçı"];function If(n={},e){const t=e.a.habits,i={center:t.center/e.time,left:t.left/e.time,right:t.right/e.time,shield:t.shield/Math.max(1,t.casts),rush:t.rush/Math.max(1,t.casts),bluff:t.bluff/Math.max(1,t.casts)};for(const r of Object.keys(i))i[r]=Math.min(1,n.games?.55*(n[r]||0)+.45*i[r]:i[r]);return{...i,games:(n.games||0)+1}}function Uf(n={}){return n.shield>.55?"shield":n.center>.45?"center":n.left>.42?"left":n.right>.42?"right":n.rush>.6?"rush":null}function Fa(n,e,t){const i=t>=2&&e?.games?Uf(e):null,r=n.ids.slice();let s="";return i==="center"&&(r[0]=7,s="Merkeze karşı Koçbaşı"),i==="shield"&&(r[1]=1,s="Kalkana karşı aldatma"),(i==="left"||i==="right")&&(r[1]=4,s=(i==="left"?"Sol":"Sağ")+" tura karşı ön kesme"),i==="rush"&&(r[2]=0,s="Hücuma karşı silikon zırh"),{...n,ids:r,note:s,style:i}}const vr=["Bronz","Gümüş","Altın","Elmas","Usta"],Sa=["Çeyrek final","Yarı final","Final"],Vo=[[4,6],[1,6],[2,6],[3,6],[0,9]],mh=[{name:"Kıvılcım",ids:[3,4,3,1,6],color:12,style:"Atak"},{name:"Bazalt",ids:[7,6,4,4,4],color:13,style:"Sabırlı"},{name:"Siper",ids:[2,3,6,5,5],color:14,style:"Savunmacı"},{name:"Vega",ids:[8,3,2,6,6],color:15,style:"Fırsatçı"},{name:"Helios",ids:[9,6,6,6,6],color:16,style:"Atak"}],Ka=[["rounds","İki düelloyu tamamla",2,60],["wins","Bir düello kazan",1,50],["laps","Üç tam tur at",3,70],["center","Merkezi 8 saniye tut",8,75],["combos","İki kombo yap",2,90],["parries","Bir altın kalkan yap",1,95],["skillHits","Üç saldırı isabet ettir",3,70]];function Nf(n={}){return{cups:Math.max(0,Math.floor(n?.cups||0)),round:[0,1,2].includes(n?.round)?n.round:0,attempt:Math.max(0,Math.floor(n?.attempt||0)),totals:n?.totals||{},log:Array.isArray(n?.log)?n.log.slice(0,20):[],daily:n?.daily??{}}}const kf=n=>Math.min(4,n.cups),Jl=(n,e,t)=>Vo.findIndex(([i,r],s)=>s>=n.cups&&e===i&&t===r),Go=n=>In[Vo[n][0]][Vo[n][1]][0]+" + "+qr[12+n]+" boya";function za(n,e=new Date){const t=e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate();return n.daily.date!==t&&(n.daily={date:t,progress:{},taken:[]}),[Ka[0],Ka[1+t%3],Ka[4+t%3]].map(([i,r,s,a])=>({key:i,text:r,goal:s,gp:a,progress:Math.min(s,Math.floor(n.daily.progress[i]||0)),taken:n.daily.taken.includes(i)}))}function Ff(n,e,t,i){const r=za(n,i)[t];return!r||r.taken||r.progress<r.goal?!1:(n.daily.taken.push(r.key),e.points+=r.gp,!0)}function gh(n,e,t){const i=kf(n),r=n.round,s=Math.min(5,i+1+(r===2?1:0)),a=hi.map((d,_)=>(_+i+n.attempt)%hi.length),o=a[1+(i+n.attempt)%2],c=a[3+n.attempt%2],h=mh[i],l=[["Sen",...a.map(d=>hi[d].name),h.name],["Sen",hi[o].name,hi[c].name,h.name],["Sen",h.name]],f=r===0?a[0]:o,p=[[0,0,1],[0,2,5],[4,1,3],[3,5,6],[2,4,6]][i][r],v=rn[p].ground??(r+i)%3,x=sn(e)[0],m=r===2?{...h,colors:[h.color===x?3:h.color,11,5,h.color,6],note:"Lig şampiyonu"}:Fa(ka(f,v,x),t,s);return{stages:l,rank:i,round:r,level:s,bot:m,ground:v,world:p,boss:h,personality:r===2?h.style:jl[f],label:vr[i]+" · "+Sa[r]}}function zf(n,e,t,i=new Date){if(!e.result||e.recorded)return"";e.recorded=!0,za(n,i);const r=e.a,s=e.result.winner===1,a={rounds:1,wins:+s,center:r.centerTime,laps:r.laps,combos:r.combos,parries:r.parries,skillHits:r.skillHits,evades:r.evades,critical:r.critical,breaks:+(s&&e.b.shattered),hits:e.hits};for(const[c,h]of Object.entries(a))for(const u of[n.totals,n.daily.progress])u[c]=(u[c]||0)+h;if(n.log.unshift({bot:t.name,arena:t.arena,mode:t.match?.label??t.mode,result:e.result.winner,reason:e.result.reason,duration:Math.round(e.time),combos:r.combos,date:i.toLocaleDateString("tr-TR")}),n.log.length=Math.min(n.log.length,20),!t.match)return"";if(!e.result.winner)return"Beraberlik · Aynı turu tekrar oyna";if(!s)return n.round=0,n.attempt++,"Elendin · Yeni eşleşmeler hazır";if(++n.round<3)return Sa[n.round]+" için hazırsın";n.round=0,n.attempt++;const o=n.cups++;return o<5?vr[o]+" kupası · "+Go(o)+" açıldı":"Usta kupası · "+n.cups+". şampiyonluk"}function Ql(n){const e=Zl(n);return`<details class="sets" ${e?"open":""}><summary>Set bonusu · ${e?.name??"4 kombinasyon"}</summary>${fh.map(t=>`<p class="${t===e?"lit":""}"><b>${t.name} ${t===e?"✓":""}</b> · ${t.effect}<br>${t.need}</p>`).join("")}</details>`}function Of(n,e,t,i,{icon:r,preview:s,esc:a}){const o=gh(n,e,t),{rank:c,round:h,bot:u,level:l}=o,f=za(n),p=["Turnuva","Görevler","Garaj","Geçmiş"],v=`<div class="champion" style="--medal:${Pn[12+c]}"><div>${r("Trophy")}</div><section><small>${n.cups} KUPA · 8 YARIŞMACI</small><h3>${vr[c]} Ligi</h3><p>${Sa[h]} · ${mr(o.world,Nt[o.ground].name)} · Sv. ${l}</p></section><img src="${s.photo(u)}" alt="${u.name}"></div>`,x=`<div class="career-tabs">${p.map((d,_)=>`<button data-act="career" data-id="${_}" aria-pressed="${i===_}">${d}${_===1&&f.some(b=>b.progress>=b.goal&&!b.taken)?" •":""}</button>`).join("")}</div>`;let m;if(i===0){const d=o.stages.map((_,b)=>`<div class="${h===b?"now":""}"><small>${Sa[b]}</small>${_.map((y,T)=>T%2?"":`<span>${T===0||b<=h?a(y):"Bekliyor"}<b>${b<=h?a(_[T+1]):"—"}</b></span>`).join("")}</div>`).join("");m=`${v}<div class="tree">${d}</div>
 <p>${o.world?rn[o.world].info+"<br>":""}Şampiyon <b>${o.boss.name}</b> · ${n.cups<5?Go(c):"Usta kupası"}<br>Üç maç kazanarak kupayı al. Yenilirsen çeyrek finale dönersin. Her turdan önce topacını düzenleyebilirsin.</p>
 <button class="primary" data-act="tournament">${u.name} ile savaş ${r("ChevronsRight")}</button>`}else i===1?m=`<p>Her gün yerel saatle gece yarısında yenilenir. Tüm oyun modlarında ilerleyebilirsin.</p>${f.map((d,_)=>`<div class="quest"><div><b>${d.text}</b><small>${d.progress} / ${d.goal}</small><div class="track"><div style="width:${100*d.progress/d.goal}%"></div></div></div><button class="thin" data-act="claim" data-id="${_}" ${d.progress<d.goal||d.taken?"disabled":""}>${d.taken?"Alındı":(d.progress>=d.goal?"Al · ":"")+d.gp+" GP"}</button></div>`).join("")}`:i===2?m=`<div class="cups">${vr.map((d,_)=>`<span style="--medal:${Pn[12+_]}" class="${_<n.cups?"won":""}">${r("Trophy")}${d}</span>`).join("")}</div>
 <p>Şampiyonları yenerek nadir parçaları ve özel boyaları aç.</p>${vr.map((d,_)=>`<div class="prize"><i style="background:${Pn[_+12]}"></i><b>${mh[_].name}</b><span>${Go(_)}</span>${r(_<n.cups?"Check":"Lock")}</div>`).join("")}${Ql(e.ids)}`:m=`<div class="totals">${Object.entries({wins:"Zafer",combos:"Kombo",center:"Merkez (sn)",laps:"Tam tur",parries:"Altın kalkan",evades:"Kaçış",critical:"Kritik",breaks:"Parçalama"}).map(([_,b])=>`<span>${b}<b>${Math.floor(n.totals[_]||0)}</b></span>`).join("")}</div>
 <p>Kariyer istatistikleri · Son 20 düello</p>${n.log.map(_=>`<div class="history"><b data-w="${Number(_.result)}">${["Yenilgi","Berabere","Zafer"][_.result+1]}</b><div>${a(_.bot)} · ${a(_.arena)}<small>${a(_.mode)} · ${a(_.reason)}</small></div><span>${Number(_.duration)} sn<small>${a(_.date)}</small></span></div>`).join("")||"<p>İlk maçını tamamladığında geçmişin burada görünecek.</p>"}`;return x+m}function Bf(n={}){const e={};for(const[i,r]of In.entries())for(const s of r.keys()){const a=Na(n?.levels,i,s);Number.isInteger(a)&&a>1&&a<=ba&&(e[i+"-"+s]=a)}const t=i=>Number.isSafeInteger(i)&&i>0?i:0;return{points:t(n?.points),rounds:t(n?.rounds),wins:t(n?.wins),levels:e}}function Hf(n,e){if(!e.result||e.paid)return 0;const t=e.result.winner,i=t===1?100:t===0?70:50;return n.points+=i,n.rounds++,t===1&&n.wins++,e.paid=!0,i}function Vf(n,e,t){if(!In[e]?.[t])return!1;const i=Na(n.levels,e,t),r=Ua[i-1];return i>=ba||n.points<r?!1:(n.points-=r,n.levels[e+"-"+t]=i+1,!0)}const Gf=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];const Wf=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const $f=[["path",{d:"M12 7v6"}],["path",{d:"M15 10H9"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];const Xf=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];const Yf=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Kf=[["path",{d:"M20 6 9 17l-5-5"}]];const qf=[["path",{d:"m15 18-6-6 6-6"}]];const Zf=[["path",{d:"m9 18 6-6-6-6"}]];const jf=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];const Jf=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];const Qf=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const ed=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]];const td=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const nd=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];const id=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];const rd=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16"}]];const sd=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const ad=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const od=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];const ld=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const cd=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const ud=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];const hd=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const fd=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];const dd=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const pd=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const md=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const gd=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const vd=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const _d=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];const xd=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const Md=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const yd=[["path",{d:"m13 19 6-6"}],["path",{d:"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5"}],["path",{d:"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586"}],["path",{d:"m16 16 4 4"}],["path",{d:"m19 21 2-2"}],["path",{d:"m5 14 4 4"}],["path",{d:"m5 21-2-2"}],["path",{d:"M7.5 16.5 4 20"}]];const bd=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];const Sd=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const Ed=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];const Td=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const wd=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const Ad=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const Rd=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Cd=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];const Pd=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const Ld=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const ec="180",Dd=0,Nc=1,Id=2,vh=1,Ud=2,$n=3,yi=0,Xt=1,Vt=2,mi=0,gi=1,jn=2,kc=3,Fc=4,Nd=5,Ui=100,kd=101,Fd=102,zd=103,Od=104,Bd=200,Hd=201,Vd=202,Gd=203,Wo=204,$o=205,Wd=206,$d=207,Xd=208,Yd=209,Kd=210,qd=211,Zd=212,jd=213,Jd=214,Xo=0,Yo=1,Ko=2,Sr=3,qo=4,Zo=5,jo=6,Jo=7,_h=0,Qd=1,ep=2,vi=0,tp=1,np=2,ip=3,rp=4,sp=5,ap=6,xh=7,Mh=300,Er=301,Tr=302,Ea=303,Qo=304,Oa=306,el=1e3,ki=1001,tl=1002,en=1003,op=1004,As=1005,Mn=1006,qa=1007,Fi=1008,Un=1009,yh=1010,bh=1011,is=1012,tc=1013,Bi=1014,yn=1015,Ms=1016,nc=1017,ic=1018,rs=1020,Sh=35902,Eh=35899,Th=1021,wh=1022,hn=1023,ss=1026,as=1027,rc=1028,sc=1029,Ah=1030,ac=1031,oc=1033,da=33776,pa=33777,ma=33778,ga=33779,nl=35840,il=35841,rl=35842,sl=35843,al=36196,ol=37492,ll=37496,cl=37808,ul=37809,hl=37810,fl=37811,dl=37812,pl=37813,ml=37814,gl=37815,vl=37816,_l=37817,xl=37818,Ml=37819,yl=37820,bl=37821,Sl=36492,El=36494,Tl=36495,wl=36283,Al=36284,Rl=36285,Cl=36286,lp=3200,cp=3201,Rh=0,up=1,fi="",jt="srgb",wr="srgb-linear",Ta="linear",at="srgb",Xi=7680,zc=519,hp=512,fp=513,dp=514,Ch=515,pp=516,mp=517,gp=518,vp=519,Pl=35044,os=35048,Oc="300 es",Rn=2e3,wa=2001;class Lr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bc=1234567;const _r=Math.PI/180,ls=180/Math.PI;function Ln(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function lc(n,e){return(n%e+e)%e}function _p(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function xp(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function Mp(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function yp(n,e=1){return e-Math.abs(lc(n,e*2)-e)}function bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ep(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Tp(n,e){return n+Math.random()*(e-n)}function wp(n){return n*(.5-Math.random())}function Ap(n){n!==void 0&&(Bc=n);let e=Bc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rp(n){return n*_r}function Cp(n){return n*ls}function Pp(n){return(n&n-1)===0&&n!==0}function Lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ip(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),h=s((e+i)/2),u=a((e+i)/2),l=s((e-i)/2),f=a((e-i)/2),p=s((i-e)/2),v=a((i-e)/2);switch(r){case"XYX":n.set(o*u,c*l,c*f,o*h);break;case"YZY":n.set(c*f,o*u,c*l,o*h);break;case"ZXZ":n.set(c*l,c*f,o*u,o*h);break;case"XZX":n.set(o*u,c*v,c*p,o*h);break;case"YXY":n.set(c*p,o*u,c*v,o*h);break;case"ZYZ":n.set(c*v,c*p,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function it(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const oi={DEG2RAD:_r,RAD2DEG:ls,generateUUID:Ln,clamp:Ke,euclideanModulo:lc,mapLinear:_p,inverseLerp:xp,lerp:Zr,damp:Mp,pingpong:yp,smoothstep:bp,smootherstep:Sp,randInt:Ep,randFloat:Tp,randFloatSpread:wp,seededRandom:Ap,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Ip,normalize:it,denormalize:_n};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ys{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],h=i[r+1],u=i[r+2],l=i[r+3];const f=s[a+0],p=s[a+1],v=s[a+2],x=s[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=l;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=v,e[t+3]=x;return}if(l!==x||c!==f||h!==p||u!==v){let m=1-o;const d=c*f+h*p+u*v+l*x,_=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const T=Math.sqrt(b),w=Math.atan2(T,d*_);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}const y=o*_;if(c=c*m+f*y,h=h*m+p*y,u=u*m+v*y,l=l*m+x*y,m===1-o){const T=1/Math.sqrt(c*c+h*h+u*u+l*l);c*=T,h*=T,u*=T,l*=T}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],h=i[r+2],u=i[r+3],l=s[a],f=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+u*l+c*p-h*f,e[t+1]=c*v+u*f+h*l-o*p,e[t+2]=h*v+u*p+o*f-c*l,e[t+3]=u*v-o*l-c*f-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),u=o(r/2),l=o(s/2),f=c(i/2),p=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=f*u*l+h*p*v,this._y=h*p*l-f*u*v,this._z=h*u*v+f*p*l,this._w=h*u*l-f*p*v;break;case"YXZ":this._x=f*u*l+h*p*v,this._y=h*p*l-f*u*v,this._z=h*u*v-f*p*l,this._w=h*u*l+f*p*v;break;case"ZXY":this._x=f*u*l-h*p*v,this._y=h*p*l+f*u*v,this._z=h*u*v+f*p*l,this._w=h*u*l-f*p*v;break;case"ZYX":this._x=f*u*l-h*p*v,this._y=h*p*l+f*u*v,this._z=h*u*v-f*p*l,this._w=h*u*l+f*p*v;break;case"YZX":this._x=f*u*l+h*p*v,this._y=h*p*l+f*u*v,this._z=h*u*v-f*p*l,this._w=h*u*l-f*p*v;break;case"XZY":this._x=f*u*l-h*p*v,this._y=h*p*l-f*u*v,this._z=h*u*v+f*p*l,this._w=h*u*l+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],h=t[2],u=t[6],l=t[10],f=i+o+l;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>l){const p=2*Math.sqrt(1+i-o-l);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>l){const p=2*Math.sqrt(1+o-i-l);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+l-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+a*o+r*h-s*c,this._y=r*u+a*c+s*o-i*h,this._z=s*u+a*h+i*c-r*o,this._w=a*u-i*o-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const h=Math.sqrt(c),u=Math.atan2(h,o),l=Math.sin((1-t)*u)/h,f=Math.sin(t*u)/h;return this._w=a*l+this._w*f,this._x=i*l+this._x*f,this._y=r*l+this._y*f,this._z=s*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*r-o*i),u=2*(o*t-s*r),l=2*(s*i-a*t);return this.x=t+c*h+a*l-o*u,this.y=i+c*u+o*h-s*l,this.z=r+c*l+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Za=new U,Hc=new ys;class $e{constructor(e,t,i,r,s,a,o,c,h){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h)}set(e,t,i,r,s,a,o,c,h){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],u=i[4],l=i[7],f=i[2],p=i[5],v=i[8],x=r[0],m=r[3],d=r[6],_=r[1],b=r[4],y=r[7],T=r[2],w=r[5],A=r[8];return s[0]=a*x+o*_+c*T,s[3]=a*m+o*b+c*w,s[6]=a*d+o*y+c*A,s[1]=h*x+u*_+l*T,s[4]=h*m+u*b+l*w,s[7]=h*d+u*y+l*A,s[2]=f*x+p*_+v*T,s[5]=f*m+p*b+v*w,s[8]=f*d+p*y+v*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-i*s*u+i*o*c+r*s*h-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],l=u*a-o*h,f=o*c-u*s,p=h*s-a*c,v=t*l+i*f+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=l*x,e[1]=(r*h-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*c-h*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-r*h,r*c,-r*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ja.makeScale(e,t)),this}rotate(e){return this.premultiply(ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ja=new $e;function Ph(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Up(){const n=Aa("canvas");return n.style.display="block",n}const Vc={};function cs(n){n in Vc||(Vc[n]=!0,console.warn(n))}function Np(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Gc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){const n={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=Zn(r.r),r.g=Zn(r.g),r.b=Zn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fi?Ta:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wr]:{primaries:e,whitePoint:i,transfer:Ta,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}const et=kp();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yi;class Fp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yi===void 0&&(Yi=Aa("canvas")),Yi.width=e.width,Yi.height=e.height;const r=Yi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Yi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Zn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zp=0;class cc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ja(r[a].image)):s.push(Ja(r[a]))}else s=Ja(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ja(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Op=0;const Qa=new U;class Ft extends Lr{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=ki,r=ki,s=Mn,a=Fi,o=hn,c=Un,h=Ft.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ln(),this.name="",this.source=new cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case el:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case el:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Mh;Ft.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,r=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,h=c[0],u=c[4],l=c[8],f=c[1],p=c[5],v=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(l-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(l+x)<.1&&Math.abs(v+m)<.1&&Math.abs(h+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(h+1)/2,y=(p+1)/2,T=(d+1)/2,w=(u+f)/4,A=(l+x)/4,C=(v+m)/4;return b>y&&b>T?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=w/i,s=A/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=C/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=C/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-v)*(m-v)+(l-x)*(l-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(l-x)/_,this.z=(f-u)/_,this.w=Math.acos((h+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bp extends Lr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Ft(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new cc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends Bp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Lh extends Ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hp extends Ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rs.copy(i.boundingBox)),Rs.applyMatrix4(e.matrixWorld),this.union(Rs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Cs.subVectors(this.max,kr),Ki.subVectors(e.a,kr),qi.subVectors(e.b,kr),Zi.subVectors(e.c,kr),ei.subVectors(qi,Ki),ti.subVectors(Zi,qi),Ti.subVectors(Ki,Zi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-Ti.z,Ti.y,ei.z,0,-ei.x,ti.z,0,-ti.x,Ti.z,0,-Ti.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-Ti.y,Ti.x,0];return!eo(t,Ki,qi,Zi,Cs)||(t=[1,0,0,0,1,0,0,0,1],!eo(t,Ki,qi,Zi,Cs))?!1:(Ps.crossVectors(ei,ti),t=[Ps.x,Ps.y,Ps.z],eo(t,Ki,qi,Zi,Cs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new U,new U,new U,new U,new U,new U,new U,new U],dn=new U,Rs=new bi,Ki=new U,qi=new U,Zi=new U,ei=new U,ti=new U,Ti=new U,kr=new U,Cs=new U,Ps=new U,wi=new U;function eo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){wi.fromArray(n,s);const o=r.x*Math.abs(wi.x)+r.y*Math.abs(wi.y)+r.z*Math.abs(wi.z),c=e.dot(wi),h=t.dot(wi),u=i.dot(wi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}const Vp=new bi,Fr=new U,to=new U;class Dr{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Vp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);const t=Fr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Fr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(to)),this.expandByPoint(Fr.copy(e.center).sub(to))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Bn=new U,no=new U,Ls=new U,ni=new U,io=new U,Ds=new U,ro=new U;class uc{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){no.copy(e).add(t).multiplyScalar(.5),Ls.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(no);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ls),o=ni.dot(this.direction),c=-ni.dot(Ls),h=ni.lengthSq(),u=Math.abs(1-a*a);let l,f,p,v;if(u>0)if(l=a*c-o,f=a*o-c,v=s*u,l>=0)if(f>=-v)if(f<=v){const x=1/u;l*=x,f*=x,p=l*(l+a*f+2*o)+f*(a*l+f+2*c)+h}else f=s,l=Math.max(0,-(a*f+o)),p=-l*l+f*(f+2*c)+h;else f=-s,l=Math.max(0,-(a*f+o)),p=-l*l+f*(f+2*c)+h;else f<=-v?(l=Math.max(0,-(-a*s+o)),f=l>0?-s:Math.min(Math.max(-s,-c),s),p=-l*l+f*(f+2*c)+h):f<=v?(l=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+h):(l=Math.max(0,-(a*s+o)),f=l>0?s:Math.min(Math.max(-s,-c),s),p=-l*l+f*(f+2*c)+h);else f=a>0?-s:s,l=Math.max(0,-(a*f+o)),p=-l*l+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(no).addScaledVector(Ls,f),p}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const i=Bn.dot(this.direction),r=Bn.dot(Bn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const h=1/this.direction.x,u=1/this.direction.y,l=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,r=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,r=(e.min.x-f.x)*h),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),l>=0?(o=(e.min.z-f.z)*l,c=(e.max.z-f.z)*l):(o=(e.max.z-f.z)*l,c=(e.min.z-f.z)*l),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,i,r,s){io.subVectors(t,e),Ds.subVectors(i,e),ro.crossVectors(io,Ds);let a=this.direction.dot(ro),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);const c=o*this.direction.dot(Ds.crossVectors(ni,Ds));if(c<0)return null;const h=o*this.direction.dot(io.cross(ni));if(h<0||c+h>a)return null;const u=-o*ni.dot(ro);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,i,r,s,a,o,c,h,u,l,f,p,v,x,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h,u,l,f,p,v,x,m)}set(e,t,i,r,s,a,o,c,h,u,l,f,p,v,x,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=h,d[6]=u,d[10]=l,d[14]=f,d[3]=p,d[7]=v,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ji.setFromMatrixColumn(e,0).length(),s=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),h=Math.sin(r),u=Math.cos(s),l=Math.sin(s);if(e.order==="XYZ"){const f=a*u,p=a*l,v=o*u,x=o*l;t[0]=c*u,t[4]=-c*l,t[8]=h,t[1]=p+v*h,t[5]=f-x*h,t[9]=-o*c,t[2]=x-f*h,t[6]=v+p*h,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,p=c*l,v=h*u,x=h*l;t[0]=f+x*o,t[4]=v*o-p,t[8]=a*h,t[1]=a*l,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,p=c*l,v=h*u,x=h*l;t[0]=f-x*o,t[4]=-a*l,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,p=a*l,v=o*u,x=o*l;t[0]=c*u,t[4]=v*h-p,t[8]=f*h+x,t[1]=c*l,t[5]=x*h+f,t[9]=p*h-v,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*h,v=o*c,x=o*h;t[0]=c*u,t[4]=x-f*l,t[8]=v*l+p,t[1]=l,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=p*l+v,t[10]=f-x*l}else if(e.order==="XZY"){const f=a*c,p=a*h,v=o*c,x=o*h;t[0]=c*u,t[4]=-l,t[8]=h*u,t[1]=f*l+x,t[5]=a*u,t[9]=p*l-v,t[2]=v*l-p,t[6]=o*u,t[10]=x*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gp,e,Wp)}lookAt(e,t,i){const r=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),ii.crossVectors(i,qt),ii.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),ii.crossVectors(i,qt)),ii.normalize(),Is.crossVectors(qt,ii),r[0]=ii.x,r[4]=Is.x,r[8]=qt.x,r[1]=ii.y,r[5]=Is.y,r[9]=qt.y,r[2]=ii.z,r[6]=Is.z,r[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],u=i[1],l=i[5],f=i[9],p=i[13],v=i[2],x=i[6],m=i[10],d=i[14],_=i[3],b=i[7],y=i[11],T=i[15],w=r[0],A=r[4],C=r[8],g=r[12],M=r[1],S=r[5],L=r[9],F=r[13],O=r[2],I=r[6],k=r[10],Y=r[14],B=r[3],ie=r[7],ue=r[11],K=r[15];return s[0]=a*w+o*M+c*O+h*B,s[4]=a*A+o*S+c*I+h*ie,s[8]=a*C+o*L+c*k+h*ue,s[12]=a*g+o*F+c*Y+h*K,s[1]=u*w+l*M+f*O+p*B,s[5]=u*A+l*S+f*I+p*ie,s[9]=u*C+l*L+f*k+p*ue,s[13]=u*g+l*F+f*Y+p*K,s[2]=v*w+x*M+m*O+d*B,s[6]=v*A+x*S+m*I+d*ie,s[10]=v*C+x*L+m*k+d*ue,s[14]=v*g+x*F+m*Y+d*K,s[3]=_*w+b*M+y*O+T*B,s[7]=_*A+b*S+y*I+T*ie,s[11]=_*C+b*L+y*k+T*ue,s[15]=_*g+b*F+y*Y+T*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],h=e[13],u=e[2],l=e[6],f=e[10],p=e[14],v=e[3],x=e[7],m=e[11],d=e[15];return v*(+s*c*l-r*h*l-s*o*f+i*h*f+r*o*p-i*c*p)+x*(+t*c*p-t*h*f+s*a*f-r*a*p+r*h*u-s*c*u)+m*(+t*h*l-t*o*p-s*a*l+i*a*p+s*o*u-i*h*u)+d*(-r*o*u-t*c*l+t*o*f+r*a*l-i*a*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],l=e[9],f=e[10],p=e[11],v=e[12],x=e[13],m=e[14],d=e[15],_=l*m*h-x*f*h+x*c*p-o*m*p-l*c*d+o*f*d,b=v*f*h-u*m*h-v*c*p+a*m*p+u*c*d-a*f*d,y=u*x*h-v*l*h+v*o*p-a*x*p-u*o*d+a*l*d,T=v*l*c-u*x*c-v*o*f+a*x*f+u*o*m-a*l*m,w=t*_+i*b+r*y+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=_*A,e[1]=(x*f*s-l*m*s-x*r*p+i*m*p+l*r*d-i*f*d)*A,e[2]=(o*m*s-x*c*s+x*r*h-i*m*h-o*r*d+i*c*d)*A,e[3]=(l*c*s-o*f*s-l*r*h+i*f*h+o*r*p-i*c*p)*A,e[4]=b*A,e[5]=(u*m*s-v*f*s+v*r*p-t*m*p-u*r*d+t*f*d)*A,e[6]=(v*c*s-a*m*s-v*r*h+t*m*h+a*r*d-t*c*d)*A,e[7]=(a*f*s-u*c*s+u*r*h-t*f*h-a*r*p+t*c*p)*A,e[8]=y*A,e[9]=(v*l*s-u*x*s-v*i*p+t*x*p+u*i*d-t*l*d)*A,e[10]=(a*x*s-v*o*s+v*i*h-t*x*h-a*i*d+t*o*d)*A,e[11]=(u*o*s-a*l*s-u*i*h+t*l*h+a*i*p-t*o*p)*A,e[12]=T*A,e[13]=(u*x*r-v*l*r+v*i*f-t*x*f-u*i*m+t*l*m)*A,e[14]=(v*o*r-a*x*r-v*i*c+t*x*c+a*i*m-t*o*m)*A,e[15]=(a*l*r-u*o*r+u*i*c-t*l*c-a*i*f+t*o*f)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,h=s*a,u=s*o;return this.set(h*a+i,h*o-r*c,h*c+r*o,0,h*o+r*c,u*o+i,u*c-r*a,0,h*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,h=s+s,u=a+a,l=o+o,f=s*h,p=s*u,v=s*l,x=a*u,m=a*l,d=o*l,_=c*h,b=c*u,y=c*l,T=i.x,w=i.y,A=i.z;return r[0]=(1-(x+d))*T,r[1]=(p+y)*T,r[2]=(v-b)*T,r[3]=0,r[4]=(p-y)*w,r[5]=(1-(f+d))*w,r[6]=(m+_)*w,r[7]=0,r[8]=(v+b)*A,r[9]=(m-_)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ji.set(r[0],r[1],r[2]).length();const a=ji.set(r[4],r[5],r[6]).length(),o=ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],pn.copy(this);const h=1/s,u=1/a,l=1/o;return pn.elements[0]*=h,pn.elements[1]*=h,pn.elements[2]*=h,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=l,pn.elements[9]*=l,pn.elements[10]*=l,t.setFromRotationMatrix(pn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Rn,c=!1){const h=this.elements,u=2*s/(t-e),l=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let v,x;if(c)v=s/(a-s),x=a*s/(a-s);else if(o===Rn)v=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===wa)v=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=l,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Rn,c=!1){const h=this.elements,u=2/(t-e),l=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let v,x;if(c)v=1/(a-s),x=a/(a-s);else if(o===Rn)v=-2/(a-s),x=-(a+s)/(a-s);else if(o===wa)v=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=l,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=v,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ji=new U,pn=new rt,Gp=new U(0,0,0),Wp=new U(1,1,1),ii=new U,Is=new U,qt=new U,$c=new rt,Xc=new ys;class Nn{constructor(e=0,t=0,i=0,r=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],h=r[5],u=r[9],l=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $p=0;const Yc=new U,Ji=new ys,Hn=new rt,Us=new U,zr=new U,Xp=new U,Yp=new ys,Kc=new U(1,0,0),qc=new U(0,1,0),Zc=new U(0,0,1),jc={type:"added"},Kp={type:"removed"},Qi={type:"childadded",child:null},so={type:"childremoved",child:null};class yt extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new U,t=new Nn,i=new ys,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new $e}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Zc,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Us.copy(e):Us.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(zr,Us,this.up):Hn.lookAt(Us,zr,this.up),this.quaternion.setFromRotationMatrix(Hn),r&&(Hn.extractRotation(r.matrixWorld),Ji.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kp),so.child=e,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){const l=c[h];s(e.shapes,l)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),h=a(e.textures),u=a(e.images),l=a(e.shapes),f=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const c=[];for(const h in o){const u=o[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}yt.DEFAULT_UP=new U(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new U,Vn=new U,ao=new U,Gn=new U,er=new U,tr=new U,Jc=new U,oo=new U,lo=new U,co=new U,uo=new dt,ho=new dt,fo=new dt;class Jt{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),mn.subVectors(e,t),r.cross(mn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){mn.subVectors(r,t),Vn.subVectors(i,t),ao.subVectors(e,t);const a=mn.dot(mn),o=mn.dot(Vn),c=mn.dot(ao),h=Vn.dot(Vn),u=Vn.dot(ao),l=a*h-o*o;if(l===0)return s.set(0,0,0),null;const f=1/l,p=(h*c-o*u)*f,v=(a*u-o*c)*f;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Gn.x),c.addScaledVector(a,Gn.y),c.addScaledVector(o,Gn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return uo.setScalar(0),ho.setScalar(0),fo.setScalar(0),uo.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,i),fo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(uo,s.x),a.addScaledVector(ho,s.y),a.addScaledVector(fo,s.z),a}static isFrontFacing(e,t,i,r){return mn.subVectors(i,t),Vn.subVectors(e,t),mn.cross(Vn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),mn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Jt.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;er.subVectors(r,i),tr.subVectors(s,i),oo.subVectors(e,i);const c=er.dot(oo),h=tr.dot(oo);if(c<=0&&h<=0)return t.copy(i);lo.subVectors(e,r);const u=er.dot(lo),l=tr.dot(lo);if(u>=0&&l<=u)return t.copy(r);const f=c*l-u*h;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(er,a);co.subVectors(e,s);const p=er.dot(co),v=tr.dot(co);if(v>=0&&p<=v)return t.copy(s);const x=p*h-c*v;if(x<=0&&h>=0&&v<=0)return o=h/(h-v),t.copy(i).addScaledVector(tr,o);const m=u*v-p*l;if(m<=0&&l-u>=0&&p-v>=0)return Jc.subVectors(s,r),o=(l-u)/(l-u+(p-v)),t.copy(r).addScaledVector(Jc,o);const d=1/(m+x+f);return a=x*d,o=f*d,t.copy(i).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function po(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=lc(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=po(a,s,e+1/3),this.g=po(a,s,e),this.b=po(a,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=Dh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return et.workingToColorSpace(It.copy(this),e),Math.round(Ke(It.r*255,0,255))*65536+Math.round(Ke(It.g*255,0,255))*256+Math.round(Ke(It.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(It.copy(this),t);const i=It.r,r=It.g,s=It.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,h;const u=(o+a)/2;if(o===a)c=0,h=0;else{const l=a-o;switch(h=u<=.5?l/(a+o):l/(2-a-o),a){case i:c=(r-s)/l+(r<s?6:0);break;case r:c=(s-i)/l+2;break;case s:c=(i-r)/l+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=jt){et.workingToColorSpace(It.copy(this),e);const t=It.r,i=It.g,r=It.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Ns);const i=Zr(ri.h,Ns.h,t),r=Zr(ri.s,Ns.s,t),s=Zr(ri.l,Ns.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Xe;Xe.NAMES=Dh;let qp=0;class Gi extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=gi,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=$o,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wo&&(i.blendSrc=this.blendSrc),this.blendDst!==$o&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kt extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new U,ks=new ve;let Zp=0;class Ct{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ks.fromBufferAttribute(this,t),ks.applyMatrix3(e),this.setXY(t,ks.x,ks.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=it(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pl&&(e.usage=this.usage),e}}class Ih extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Uh extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Je extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}}let jp=0;const ln=new rt,mo=new yt,nr=new U,Zt=new bi,Or=new bi,At=new U;class pt extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?Uh:Ih)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Zt.min,Or.min),Zt.expandByPoint(At),At.addVectors(Zt.max,Or.max),Zt.expandByPoint(At)):(Zt.expandByPoint(Or.min),Zt.expandByPoint(Or.max))}Zt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)At.fromBufferAttribute(o,h),c&&(nr.fromBufferAttribute(e,h),At.add(nr)),r=Math.max(r,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new U,c[C]=new U;const h=new U,u=new U,l=new U,f=new ve,p=new ve,v=new ve,x=new U,m=new U;function d(C,g,M){h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,g),v.fromBufferAttribute(s,M),u.sub(h),l.sub(h),p.sub(f),v.sub(f);const S=1/(p.x*v.y-v.x*p.y);isFinite(S)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(l,-p.y).multiplyScalar(S),m.copy(l).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(S),o[C].add(x),o[g].add(x),o[M].add(x),c[C].add(m),c[g].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,g=_.length;C<g;++C){const M=_[C],S=M.start,L=M.count;for(let F=S,O=S+L;F<O;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new U,y=new U,T=new U,w=new U;function A(C){T.fromBufferAttribute(r,C),w.copy(T);const g=o[C];b.copy(g),b.sub(T.multiplyScalar(T.dot(g))).normalize(),y.crossVectors(w,g);const S=y.dot(c[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,S)}for(let C=0,g=_.length;C<g;++C){const M=_[C],S=M.start,L=M.count;for(let F=S,O=S+L;F<O;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new U,s=new U,a=new U,o=new U,c=new U,h=new U,u=new U,l=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const v=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),l.subVectors(r,s),u.cross(l),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(u),c.add(u),h.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),l.subVectors(r,s),u.cross(l),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){const h=o.array,u=o.itemSize,l=o.normalized,f=new h.constructor(c.length*u);let p=0,v=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let d=0;d<u;d++)f[v++]=h[p++]}return new Ct(f,u,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],h=e(c,i);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const c=[],h=s[o];for(let u=0,l=h.length;u<l;u++){const f=h[u],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const h=i[c];e.data.attributes[c]=h.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],u=[];for(let l=0,f=h.length;l<f;l++){const p=h[l];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const h in r){const u=r[h];this.setAttribute(h,u.clone(t))}const s=e.morphAttributes;for(const h in s){const u=[],l=s[h];for(let f=0,p=l.length;f<p;f++)u.push(l[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,u=a.length;h<u;h++){const l=a[h];this.addGroup(l.start,l.count,l.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new rt,Ai=new uc,Fs=new Dr,eu=new U,zs=new U,Os=new U,Bs=new U,go=new U,Hs=new U,tu=new U,Vs=new U;class ot extends yt{constructor(e=new pt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Hs.set(0,0,0);for(let c=0,h=s.length;c<h;c++){const u=o[c],l=s[c];u!==0&&(go.fromBufferAttribute(l,e),a?Hs.addScaledVector(go,u):Hs.addScaledVector(go.sub(t),u))}t.add(Hs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fs.copy(i.boundingSphere),Fs.applyMatrix4(s),Ai.copy(e.ray).recast(e.near),!(Fs.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Fs,eu)===null||Ai.origin.distanceToSquared(eu)>(e.far-e.near)**2))&&(Qc.copy(s).invert(),Ai.copy(e.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,l=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){const m=f[v],d=a[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,T=b;y<T;y+=3){const w=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);r=Gs(this,d,e,i,h,u,l,w,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=v,d=x;m<d;m+=3){const _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);r=Gs(this,a,e,i,h,u,l,_,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){const m=f[v],d=a[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,T=b;y<T;y+=3){const w=y,A=y+1,C=y+2;r=Gs(this,d,e,i,h,u,l,w,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=v,d=x;m<d;m+=3){const _=m,b=m+1,y=m+2;r=Gs(this,a,e,i,h,u,l,_,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Jp(n,e,t,i,r,s,a,o){let c;if(e.side===Xt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===yi,o),c===null)return null;Vs.copy(o),Vs.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Vs);return h<t.near||h>t.far?null:{distance:h,point:Vs.clone(),object:n}}function Gs(n,e,t,i,r,s,a,o,c,h){n.getVertexPosition(o,zs),n.getVertexPosition(c,Os),n.getVertexPosition(h,Bs);const u=Jp(n,e,t,i,zs,Os,Bs,tu);if(u){const l=new U;Jt.getBarycoord(tu,zs,Os,Bs,l),r&&(u.uv=Jt.getInterpolatedAttribute(r,o,c,h,l,new ve)),s&&(u.uv1=Jt.getInterpolatedAttribute(s,o,c,h,l,new ve)),a&&(u.normal=Jt.getInterpolatedAttribute(a,o,c,h,l,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:h,normal:new U,materialIndex:0};Jt.getNormal(zs,Os,Bs,f.normal),u.face=f,u.barycoord=l}return u}class Qt extends pt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],h=[],u=[],l=[];let f=0,p=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(l,2));function v(x,m,d,_,b,y,T,w,A,C,g){const M=y/A,S=T/C,L=y/2,F=T/2,O=w/2,I=A+1,k=C+1;let Y=0,B=0;const ie=new U;for(let ue=0;ue<k;ue++){const K=ue*S-F;for(let he=0;he<I;he++){const Te=he*M-L;ie[x]=Te*_,ie[m]=K*b,ie[d]=O,h.push(ie.x,ie.y,ie.z),ie[x]=0,ie[m]=0,ie[d]=w>0?1:-1,u.push(ie.x,ie.y,ie.z),l.push(he/A),l.push(1-ue/C),Y+=1}}for(let ue=0;ue<C;ue++)for(let K=0;K<A;K++){const he=f+K+I*ue,Te=f+K+I*(ue+1),Re=f+(K+1)+I*(ue+1),pe=f+(K+1)+I*ue;c.push(he,Te,pe),c.push(Te,Re,pe),B+=6}o.addGroup(p,B,g),p+=B,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ar(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ht(n){const e={};for(let t=0;t<n.length;t++){const i=Ar(n[t]);for(const r in i)e[r]=i[r]}return e}function Qp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const e0={clone:Ar,merge:Ht};var t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class kh extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new U,nu=new ve,iu=new ve;class $t extends kh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,nu,iu),t.subVectors(iu,nu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_r*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ir=-90,rr=1;class i0 extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $t(ir,rr,e,t);r.layers=this.layers,this.add(r);const s=new $t(ir,rr,e,t);s.layers=this.layers,this.add(s);const a=new $t(ir,rr,e,t);a.layers=this.layers,this.add(a);const o=new $t(ir,rr,e,t);o.layers=this.layers,this.add(o);const c=new $t(ir,rr,e,t);c.layers=this.layers,this.add(c);const h=new $t(ir,rr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const h of t)this.remove(h);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,h,u]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(l,f,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Fh extends Ft{constructor(e=[],t=Er,i,r,s,a,o,c,h,u){super(e,t,i,r,s,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class r0 extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qt(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:mi});s.uniforms.tEquirect.value=t;const a=new ot(r,s),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Mn),new i0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Pt extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const s0={type:"move"};class vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),d=this._getHandJoint(h,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=h.joints["index-finger-tip"],l=h.joints["thumb-tip"],f=u.position.distanceTo(l.position),p=.02,v=.005;h.inputState.pinching&&f>p+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=p-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ll extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class a0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new U;class Ra{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=it(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zh extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let sr;const Br=new U,ar=new U,or=new U,lr=new ve,Hr=new ve,Oh=new rt,Ws=new U,Vr=new U,$s=new U,ru=new ve,_o=new ve,su=new ve;class o0 extends yt{constructor(e=new zh){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new a0(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Ra(i,3,0,!1)),sr.setAttribute("uv",new Ra(i,2,3,!1))}this.geometry=sr,this.material=e,this.center=new ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Oh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-or.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Xs(Ws.set(-.5,-.5,0),or,a,ar,r,s),Xs(Vr.set(.5,-.5,0),or,a,ar,r,s),Xs($s.set(.5,.5,0),or,a,ar,r,s),ru.set(0,0),_o.set(1,0),su.set(1,1);let o=e.ray.intersectTriangle(Ws,Vr,$s,!1,Br);if(o===null&&(Xs(Vr.set(-.5,.5,0),or,a,ar,r,s),_o.set(0,1),o=e.ray.intersectTriangle(Ws,$s,Vr,!1,Br),o===null))return;const c=e.ray.origin.distanceTo(Br);c<e.near||c>e.far||t.push({distance:c,point:Br.clone(),uv:Jt.getInterpolation(Br,Ws,Vr,$s,ru,_o,su,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Xs(n,e,t,i,r,s){lr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Hr.x=s*lr.x-r*lr.y,Hr.y=r*lr.x+s*lr.y):Hr.copy(lr),n.copy(e),n.x+=Hr.x,n.y+=Hr.y,n.applyMatrix4(Oh)}class fc extends Ft{constructor(e=null,t=1,i=1,r,s,a,o,c,h=en,u=en,l,f){super(null,a,o,c,h,u,r,s,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class au extends Ct{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new rt,ou=new rt,Ys=[],lu=new bi,l0=new rt,Gr=new ot,Wr=new Dr;class us extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new au(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,l0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),lu.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(lu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),Wr.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),e.ray.intersectsSphere(Wr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,cr),ou.multiplyMatrices(i,cr),Gr.matrixWorld=ou,Gr.raycast(e,Ys);for(let a=0,o=Ys.length;a<o;a++){const c=Ys[a];c.instanceId=s,c.object=this,t.push(c)}Ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new au(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new fc(new Float32Array(r*this.count),r,this.count,rc,yn));const s=this.morphTexture.source.data.data;let a=0;for(let h=0;h<i.length;h++)a+=i[h];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xo=new U,c0=new U,u0=new $e;class ui{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=xo.subVectors(i,t).cross(c0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(xo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||u0.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Dr,h0=new ve(.5,.5),Ks=new U;class dc{constructor(e=new ui,t=new ui,i=new ui,r=new ui,s=new ui,a=new ui){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],h=s[3],u=s[4],l=s[5],f=s[6],p=s[7],v=s[8],x=s[9],m=s[10],d=s[11],_=s[12],b=s[13],y=s[14],T=s[15];if(r[0].setComponents(h-a,p-u,d-v,T-_).normalize(),r[1].setComponents(h+a,p+u,d+v,T+_).normalize(),r[2].setComponents(h+o,p+l,d+x,T+b).normalize(),r[3].setComponents(h-o,p-l,d-x,T-b).normalize(),i)r[4].setComponents(c,f,m,y).normalize(),r[5].setComponents(h-c,p-f,d-m,T-y).normalize();else if(r[4].setComponents(h-c,p-f,d-m,T-y).normalize(),t===Rn)r[5].setComponents(h+c,p+f,d+m,T+y).normalize();else if(t===wa)r[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);const t=h0.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ks.x=r.normal.x>0?e.max.x:e.min.x,Ks.y=r.normal.y>0?e.max.y:e.min.y,Ks.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bs extends Gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ca=new U,Pa=new U,cu=new rt,$r=new uc,qs=new Dr,Mo=new U,uu=new U;class f0 extends yt{constructor(e=new pt,t=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ca.fromBufferAttribute(t,r-1),Pa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ca.distanceTo(Pa);e.setAttribute("lineDistance",new Je(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(r),qs.radius+=s,e.ray.intersectsSphere(qs)===!1)return;cu.copy(r).invert(),$r.copy(e.ray).applyMatrix4(cu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let x=p,m=v-1;x<m;x+=h){const d=u.getX(x),_=u.getX(x+1),b=Zs(this,e,$r,c,d,_,x);b&&t.push(b)}if(this.isLineLoop){const x=u.getX(v-1),m=u.getX(p),d=Zs(this,e,$r,c,x,m,v-1);d&&t.push(d)}}else{const p=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let x=p,m=v-1;x<m;x+=h){const d=Zs(this,e,$r,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){const x=Zs(this,e,$r,c,v-1,p,v-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Zs(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Ca.fromBufferAttribute(o,r),Pa.fromBufferAttribute(o,s),t.distanceSqToSegment(Ca,Pa,Mo,uu)>i)return;Mo.applyMatrix4(n.matrixWorld);const h=e.ray.origin.distanceTo(Mo);if(!(h<e.near||h>e.far))return{distance:h,point:uu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const hu=new U,fu=new U;class Ba extends f0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)hu.fromBufferAttribute(t,r),fu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+hu.distanceTo(fu);e.setAttribute("lineDistance",new Je(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bh extends Ft{constructor(e,t,i,r,s,a,o,c,h){super(e,t,i,r,s,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hh extends Ft{constructor(e,t,i=Bi,r,s,a,o=en,c=en,h,u=ss,l=1){if(u!==ss&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:l};super(f,r,s,a,o,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Vh extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pc extends pt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],h=new U,u=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const p=i+l/t*r;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let l=1;l<=t;l++)s.push(l,l+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ir extends pt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const h=this;r=Math.floor(r),s=Math.floor(s);const u=[],l=[],f=[],p=[];let v=0;const x=[],m=i/2;let d=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2));function _(){const y=new U,T=new U;let w=0;const A=(t-e)/i;for(let C=0;C<=s;C++){const g=[],M=C/s,S=M*(t-e)+e;for(let L=0;L<=r;L++){const F=L/r,O=F*c+o,I=Math.sin(O),k=Math.cos(O);T.x=S*I,T.y=-M*i+m,T.z=S*k,l.push(T.x,T.y,T.z),y.set(I,A,k).normalize(),f.push(y.x,y.y,y.z),p.push(F,1-M),g.push(v++)}x.push(g)}for(let C=0;C<r;C++)for(let g=0;g<s;g++){const M=x[g][C],S=x[g+1][C],L=x[g+1][C+1],F=x[g][C+1];(e>0||g!==0)&&(u.push(M,S,F),w+=3),(t>0||g!==s-1)&&(u.push(S,L,F),w+=3)}h.addGroup(d,w,0),d+=w}function b(y){const T=v,w=new ve,A=new U;let C=0;const g=y===!0?e:t,M=y===!0?1:-1;for(let L=1;L<=r;L++)l.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),v++;const S=v;for(let L=0;L<=r;L++){const O=L/r*c+o,I=Math.cos(O),k=Math.sin(O);A.x=g*k,A.y=m*M,A.z=g*I,l.push(A.x,A.y,A.z),f.push(0,M,0),w.x=I*.5+.5,w.y=k*.5*M+.5,p.push(w.x,w.y),v++}for(let L=0;L<r;L++){const F=T+L,O=S+L;y===!0?u.push(O,O+1,F):u.push(O+1,O,F),C+=3}h.addGroup(d,C,y===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ha extends pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),h(i),u(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const b=new U,y=new U,T=new U;for(let w=0;w<t.length;w+=3)p(t[w+0],b),p(t[w+1],y),p(t[w+2],T),c(b,y,T,_)}function c(_,b,y,T){const w=T+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const g=_.clone().lerp(y,C/w),M=b.clone().lerp(y,C/w),S=w-C;for(let L=0;L<=S;L++)L===0&&C===w?A[C][L]=g:A[C][L]=g.clone().lerp(M,L/S)}for(let C=0;C<w;C++)for(let g=0;g<2*(w-C)-1;g++){const M=Math.floor(g/2);g%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function h(_){const b=new U;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(_),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function u(){const _=new U;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];const y=m(_)/2/Math.PI+.5,T=d(_)/Math.PI+.5;a.push(y,1-T)}v(),l()}function l(){for(let _=0;_<a.length;_+=6){const b=a[_+0],y=a[_+2],T=a[_+4],w=Math.max(b,y,T),A=Math.min(b,y,T);w>.9&&A<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function p(_,b){const y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function v(){const _=new U,b=new U,y=new U,T=new U,w=new ve,A=new ve,C=new ve;for(let g=0,M=0;g<s.length;g+=9,M+=6){_.set(s[g+0],s[g+1],s[g+2]),b.set(s[g+3],s[g+4],s[g+5]),y.set(s[g+6],s[g+7],s[g+8]),w.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),T.copy(_).add(b).add(y).divideScalar(3);const S=m(T);x(w,M+0,_,S),x(A,M+2,b,S),x(C,M+4,y,S)}}function x(_,b,y,T){T<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.vertices,e.indices,e.radius,e.details)}}const js=new U,Js=new U,yo=new U,Qs=new Jt;class d0 extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(_r*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,h=[0,0,0],u=["a","b","c"],l=new Array(3),f={},p=[];for(let v=0;v<c;v+=3){a?(h[0]=a.getX(v),h[1]=a.getX(v+1),h[2]=a.getX(v+2)):(h[0]=v,h[1]=v+1,h[2]=v+2);const{a:x,b:m,c:d}=Qs;if(x.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),d.fromBufferAttribute(o,h[2]),Qs.getNormal(yo),l[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,l[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,l[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let _=0;_<3;_++){const b=(_+1)%3,y=l[_],T=l[b],w=Qs[u[_]],A=Qs[u[b]],C=`${y}_${T}`,g=`${T}_${y}`;g in f&&f[g]?(yo.dot(f[g].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(A.x,A.y,A.z)),f[g]=null):C in f||(f[C]={index0:h[_],index1:h[b],normal:yo.clone()})}}for(const v in f)if(f[v]){const{index0:x,index1:m}=f[v];js.fromBufferAttribute(o,x),Js.fromBufferAttribute(o,m),p.push(js.x,js.y,js.z),p.push(Js.x,Js.y,Js.z)}this.setAttribute("position",new Je(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,c=s-1,h;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),h=i[r]-a,h<0)o=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(a-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new ve:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],a=[],o=new U,c=new rt;for(let p=0;p<=e;p++){const v=p/e;r[p]=this.getTangentAt(v,new U)}s[0]=new U,a[0]=new U;let h=Number.MAX_VALUE;const u=Math.abs(r[0].x),l=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=h&&(h=u,i.set(1,0,0)),l<=h&&(h=l,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Ke(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,v))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ke(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],p*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class mc extends Fn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=c-this.aX,p=h-this.aY;c=f*u-p*l+this.aX,h=f*l+p*u+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class p0 extends mc{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function gc(){let n=0,e=0,t=0,i=0;function r(s,a,o,c){n=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,h){r(a,o,h*(o-s),h*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,h,u,l){let f=(a-s)/h-(o-s)/(h+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+l)+(c-o)/l;f*=u,p*=u,r(a,o,f,p)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const ea=new U,bo=new gc,So=new gc,Eo=new gc;class m0 extends Fn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let h,u;this.closed||o>0?h=r[(o-1)%s]:(ea.subVectors(r[0],r[1]).add(r[0]),h=ea);const l=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(ea.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ea),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(h.distanceToSquared(l),p),x=Math.pow(l.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),v<1e-4&&(v=x),m<1e-4&&(m=x),bo.initNonuniformCatmullRom(h.x,l.x,f.x,u.x,v,x,m),So.initNonuniformCatmullRom(h.y,l.y,f.y,u.y,v,x,m),Eo.initNonuniformCatmullRom(h.z,l.z,f.z,u.z,v,x,m)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(h.x,l.x,f.x,u.x,this.tension),So.initCatmullRom(h.y,l.y,f.y,u.y,this.tension),Eo.initCatmullRom(h.z,l.z,f.z,u.z,this.tension));return i.set(bo.calc(c),So.calc(c),Eo.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function du(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,c=n*o;return(2*t-2*i+s+a)*c+(-3*t+3*i-2*s-a)*o+s*n+t}function g0(n,e){const t=1-n;return t*t*e}function v0(n,e){return 2*(1-n)*n*e}function _0(n,e){return n*n*e}function jr(n,e,t,i){return g0(n,e)+v0(n,t)+_0(n,i)}function x0(n,e){const t=1-n;return t*t*t*e}function M0(n,e){const t=1-n;return 3*t*t*n*e}function y0(n,e){return 3*(1-n)*n*n*e}function b0(n,e){return n*n*n*e}function Jr(n,e,t,i,r){return x0(n,e)+M0(n,t)+y0(n,i)+b0(n,r)}class Gh extends Fn{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Jr(e,r.x,s.x,a.x,o.x),Jr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class S0 extends Fn{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Jr(e,r.x,s.x,a.x,o.x),Jr(e,r.y,s.y,a.y,o.y),Jr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wh extends Fn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class E0 extends Fn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $h extends Fn{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(jr(e,r.x,s.x,a.x),jr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class T0 extends Fn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(jr(e,r.x,s.x,a.x),jr(e,r.y,s.y,a.y),jr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xh extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],h=r[a],u=r[a>r.length-2?r.length-1:a+1],l=r[a>r.length-3?r.length-1:a+2];return i.set(du(o,c.x,h.x,u.x,l.x),du(o,c.y,h.y,u.y,l.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ve().fromArray(r))}return this}}var Dl=Object.freeze({__proto__:null,ArcCurve:p0,CatmullRomCurve3:m0,CubicBezierCurve:Gh,CubicBezierCurve3:S0,EllipseCurve:mc,LineCurve:Wh,LineCurve3:E0,QuadraticBezierCurve:$h,QuadraticBezierCurve3:T0,SplineCurve:Xh});class w0 extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){const u=c[h];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Dl[r.type]().fromJSON(r))}return this}}class pu extends w0{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Wh(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new $h(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Gh(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Xh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,c){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,i,r,s,a,o,c),this}absellipse(e,t,i,r,s,a,o,c){const h=new mc(e,t,i,r,s,a,o,c);if(this.curves.length>0){const l=h.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(h);const u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Yh extends pu{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new pu().fromJSON(r))}return this}}function A0(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Kh(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,h;if(i&&(s=D0(n,e,s,t)),n.length>80*t){o=1/0,c=1/0;let u=-1/0,l=-1/0;for(let f=t;f<r;f+=t){const p=n[f],v=n[f+1];p<o&&(o=p),v<c&&(c=v),p>u&&(u=p),v>l&&(l=v)}h=Math.max(u-o,l-c),h=h!==0?32767/h:0}return hs(s,a,t,o,c,h,0),a}function Kh(n,e,t,i,r){let s;if(r===G0(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=mu(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=mu(a/i|0,n[a],n[a+1],s);return s&&Rr(s,s.next)&&(ds(s),s=s.next),s}function Vi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Rr(t,t.next)||vt(t.prev,t,t.next)===0)){if(ds(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function hs(n,e,t,i,r,s,a){if(!n)return;!a&&s&&F0(n,i,r,s);let o=n;for(;n.prev!==n.next;){const c=n.prev,h=n.next;if(s?C0(n,i,r,s):R0(n)){e.push(c.i,n.i,h.i),ds(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=P0(Vi(n),e),hs(n,e,t,i,r,s,2)):a===2&&L0(n,e,t,i,r,s):hs(Vi(n),e,t,i,r,s,1);break}}}function R0(n){const e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,c=t.y,h=i.y,u=Math.min(r,s,a),l=Math.min(o,c,h),f=Math.max(r,s,a),p=Math.max(o,c,h);let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=l&&v.y<=p&&Yr(r,o,s,c,a,h,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function C0(n,e,t,i){const r=n.prev,s=n,a=n.next;if(vt(r,s,a)>=0)return!1;const o=r.x,c=s.x,h=a.x,u=r.y,l=s.y,f=a.y,p=Math.min(o,c,h),v=Math.min(u,l,f),x=Math.max(o,c,h),m=Math.max(u,l,f),d=Il(p,v,e,t,i),_=Il(x,m,e,t,i);let b=n.prevZ,y=n.nextZ;for(;b&&b.z>=d&&y&&y.z<=_;){if(b.x>=p&&b.x<=x&&b.y>=v&&b.y<=m&&b!==r&&b!==a&&Yr(o,u,c,l,h,f,b.x,b.y)&&vt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=x&&y.y>=v&&y.y<=m&&y!==r&&y!==a&&Yr(o,u,c,l,h,f,y.x,y.y)&&vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=x&&b.y>=v&&b.y<=m&&b!==r&&b!==a&&Yr(o,u,c,l,h,f,b.x,b.y)&&vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=v&&y.y<=m&&y!==r&&y!==a&&Yr(o,u,c,l,h,f,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function P0(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Rr(i,r)&&Zh(i,t,t.next,r)&&fs(i,r)&&fs(r,i)&&(e.push(i.i,t.i,r.i),ds(t),ds(t.next),t=n=r),t=t.next}while(t!==n);return Vi(t)}function L0(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&B0(a,o)){let c=jh(a,o);a=Vi(a,a.next),c=Vi(c,c.next),hs(a,e,t,i,r,s,0),hs(c,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function D0(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,c=s<a-1?e[s+1]*i:n.length,h=Kh(n,o,c,i,!1);h===h.next&&(h.steiner=!0),r.push(O0(h))}r.sort(I0);for(let s=0;s<r.length;s++)t=U0(r[s],t);return t}function I0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function U0(n,e){const t=N0(n,e);if(!t)return e;const i=jh(t,n);return Vi(i,i.next),Vi(t,t.next)}function N0(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(Rr(n,t))return t;do{if(Rr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const l=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=i&&l>s&&(s=l,a=t.x<t.next.x?t:t.next,l===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,h=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&qh(r<h?i:s,r,c,h,r<h?s:i,r,t.x,t.y)){const l=Math.abs(r-t.y)/(i-t.x);fs(t,n)&&(l<u||l===u&&(t.x>a.x||t.x===a.x&&k0(a,t)))&&(a=t,u=l)}t=t.next}while(t!==o);return a}function k0(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function F0(n,e,t,i){let r=n;do r.z===0&&(r.z=Il(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,z0(r)}function z0(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Il(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function O0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qh(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Yr(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&qh(n,e,t,i,r,s,a,o)}function B0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!H0(n,e)&&(fs(n,e)&&fs(e,n)&&V0(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||Rr(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Rr(n,e){return n.x===e.x&&n.y===e.y}function Zh(n,e,t,i){const r=na(vt(n,e,t)),s=na(vt(n,e,i)),a=na(vt(t,i,n)),o=na(vt(t,i,e));return!!(r!==s&&a!==o||r===0&&ta(n,t,e)||s===0&&ta(n,i,e)||a===0&&ta(t,n,i)||o===0&&ta(t,e,i))}function ta(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function na(n){return n>0?1:n<0?-1:0}function H0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Zh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function fs(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function V0(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jh(n,e){const t=Ul(n.i,n.x,n.y),i=Ul(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function mu(n,e,t,i){const r=Ul(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ds(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ul(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class W0{static triangulate(e,t,i=2){return A0(e,t,i)}}class dr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return dr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];gu(e),vu(i,e);let a=e.length;t.forEach(gu);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,vu(i,t[c]);const o=W0.triangulate(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function gu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function vu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class vc extends pt{constructor(e=new Yh([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){const h=e[o];a(h)}this.setAttribute("position",new Je(r,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals();function a(o){const c=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:$0;let b,y=!1,T,w,A,C;d&&(b=d.getSpacedPoints(u),y=!0,f=!1,T=d.computeFrenetFrames(u,!1),w=new U,A=new U,C=new U),f||(m=0,p=0,v=0,x=0);const g=o.extractPoints(h);let M=g.shape;const S=g.holes;if(!dr.isClockWise(M)){M=M.reverse();for(let ae=0,re=S.length;ae<re;ae++){const ne=S[ae];dr.isClockWise(ne)&&(S[ae]=ne.reverse())}}function F(ae){const ne=10000000000000001e-36;let se=ae[0];for(let _e=1;_e<=ae.length;_e++){const $=_e%ae.length,oe=ae[$],ke=oe.x-se.x,Ne=oe.y-se.y,P=ke*ke+Ne*Ne,E=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(se.x),Math.abs(se.y)),V=ne*E*E;if(P<=V){ae.splice($,1),_e--;continue}se=oe}}F(M),S.forEach(F);const O=S.length,I=M;for(let ae=0;ae<O;ae++){const re=S[ae];M=M.concat(re)}function k(ae,re,ne){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(re,ne)}const Y=M.length;function B(ae,re,ne){let se,_e,$;const oe=ae.x-re.x,ke=ae.y-re.y,Ne=ne.x-ae.x,P=ne.y-ae.y,E=oe*oe+ke*ke,V=oe*P-ke*Ne;if(Math.abs(V)>Number.EPSILON){const J=Math.sqrt(E),fe=Math.sqrt(Ne*Ne+P*P),ee=re.x-ke/J,Ie=re.y+oe/J,Me=ne.x-P/fe,N=ne.y+Ne/fe,q=((Me-ee)*P-(N-Ie)*Ne)/(oe*P-ke*Ne);se=ee+oe*q-ae.x,_e=Ie+ke*q-ae.y;const X=se*se+_e*_e;if(X<=2)return new ve(se,_e);$=Math.sqrt(X/2)}else{let J=!1;oe>Number.EPSILON?Ne>Number.EPSILON&&(J=!0):oe<-Number.EPSILON?Ne<-Number.EPSILON&&(J=!0):Math.sign(ke)===Math.sign(P)&&(J=!0),J?(se=-ke,_e=oe,$=Math.sqrt(E)):(se=oe,_e=ke,$=Math.sqrt(E/2))}return new ve(se/$,_e/$)}const ie=[];for(let ae=0,re=I.length,ne=re-1,se=ae+1;ae<re;ae++,ne++,se++)ne===re&&(ne=0),se===re&&(se=0),ie[ae]=B(I[ae],I[ne],I[se]);const ue=[];let K,he=ie.concat();for(let ae=0,re=O;ae<re;ae++){const ne=S[ae];K=[];for(let se=0,_e=ne.length,$=_e-1,oe=se+1;se<_e;se++,$++,oe++)$===_e&&($=0),oe===_e&&(oe=0),K[se]=B(ne[se],ne[$],ne[oe]);ue.push(K),he=he.concat(K)}let Te;if(m===0)Te=dr.triangulateShape(I,S);else{const ae=[],re=[];for(let ne=0;ne<m;ne++){const se=ne/m,_e=p*Math.cos(se*Math.PI/2),$=v*Math.sin(se*Math.PI/2)+x;for(let oe=0,ke=I.length;oe<ke;oe++){const Ne=k(I[oe],ie[oe],$);we(Ne.x,Ne.y,-_e),se===0&&ae.push(Ne)}for(let oe=0,ke=O;oe<ke;oe++){const Ne=S[oe];K=ue[oe];const P=[];for(let E=0,V=Ne.length;E<V;E++){const J=k(Ne[E],K[E],$);we(J.x,J.y,-_e),se===0&&P.push(J)}se===0&&re.push(P)}}Te=dr.triangulateShape(ae,re)}const Re=Te.length,pe=v+x;for(let ae=0;ae<Y;ae++){const re=f?k(M[ae],he[ae],pe):M[ae];y?(A.copy(T.normals[0]).multiplyScalar(re.x),w.copy(T.binormals[0]).multiplyScalar(re.y),C.copy(b[0]).add(A).add(w),we(C.x,C.y,C.z)):we(re.x,re.y,0)}for(let ae=1;ae<=u;ae++)for(let re=0;re<Y;re++){const ne=f?k(M[re],he[re],pe):M[re];y?(A.copy(T.normals[ae]).multiplyScalar(ne.x),w.copy(T.binormals[ae]).multiplyScalar(ne.y),C.copy(b[ae]).add(A).add(w),we(C.x,C.y,C.z)):we(ne.x,ne.y,l/u*ae)}for(let ae=m-1;ae>=0;ae--){const re=ae/m,ne=p*Math.cos(re*Math.PI/2),se=v*Math.sin(re*Math.PI/2)+x;for(let _e=0,$=I.length;_e<$;_e++){const oe=k(I[_e],ie[_e],se);we(oe.x,oe.y,l+ne)}for(let _e=0,$=S.length;_e<$;_e++){const oe=S[_e];K=ue[_e];for(let ke=0,Ne=oe.length;ke<Ne;ke++){const P=k(oe[ke],K[ke],se);y?we(P.x,P.y+b[u-1].y,b[u-1].x+ne):we(P.x,P.y,l+ne)}}}G(),Q();function G(){const ae=r.length/3;if(f){let re=0,ne=Y*re;for(let se=0;se<Re;se++){const _e=Te[se];de(_e[2]+ne,_e[1]+ne,_e[0]+ne)}re=u+m*2,ne=Y*re;for(let se=0;se<Re;se++){const _e=Te[se];de(_e[0]+ne,_e[1]+ne,_e[2]+ne)}}else{for(let re=0;re<Re;re++){const ne=Te[re];de(ne[2],ne[1],ne[0])}for(let re=0;re<Re;re++){const ne=Te[re];de(ne[0]+Y*u,ne[1]+Y*u,ne[2]+Y*u)}}i.addGroup(ae,r.length/3-ae,0)}function Q(){const ae=r.length/3;let re=0;le(I,re),re+=I.length;for(let ne=0,se=S.length;ne<se;ne++){const _e=S[ne];le(_e,re),re+=_e.length}i.addGroup(ae,r.length/3-ae,1)}function le(ae,re){let ne=ae.length;for(;--ne>=0;){const se=ne;let _e=ne-1;_e<0&&(_e=ae.length-1);for(let $=0,oe=u+m*2;$<oe;$++){const ke=Y*$,Ne=Y*($+1),P=re+se+ke,E=re+_e+ke,V=re+_e+Ne,J=re+se+Ne;Pe(P,E,V,J)}}}function we(ae,re,ne){c.push(ae),c.push(re),c.push(ne)}function de(ae,re,ne){Ue(ae),Ue(re),Ue(ne);const se=r.length/3,_e=_.generateTopUV(i,r,se-3,se-2,se-1);D(_e[0]),D(_e[1]),D(_e[2])}function Pe(ae,re,ne,se){Ue(ae),Ue(re),Ue(se),Ue(re),Ue(ne),Ue(se);const _e=r.length/3,$=_.generateSideWallUV(i,r,_e-6,_e-3,_e-2,_e-1);D($[0]),D($[1]),D($[3]),D($[1]),D($[2]),D($[3])}function Ue(ae){r.push(c[ae*3+0]),r.push(c[ae*3+1]),r.push(c[ae*3+2])}function D(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return X0(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Dl[r.type]().fromJSON(r)),new vc(i,e.options)}}const $0={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],h=e[r*3],u=e[r*3+1];return[new ve(s,a),new ve(o,c),new ve(h,u)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],h=e[i*3],u=e[i*3+1],l=e[i*3+2],f=e[r*3],p=e[r*3+1],v=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new ve(a,1-c),new ve(h,1-l),new ve(f,1-v),new ve(x,1-d)]:[new ve(o,1-c),new ve(u,1-l),new ve(p,1-v),new ve(m,1-d)]}};function X0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class _c extends Ha{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _c(e.radius,e.detail)}}class xc extends pt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ke(r,0,Math.PI*2);const s=[],a=[],o=[],c=[],h=[],u=1/t,l=new U,f=new ve,p=new U,v=new U,x=new U;let m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(v)}for(let _=0;_<=t;_++){const b=i+_*u*r,y=Math.sin(b),T=Math.cos(b);for(let w=0;w<=e.length-1;w++){l.x=e[w].x*y,l.y=e[w].y,l.z=e[w].x*T,a.push(l.x,l.y,l.z),f.x=_/t,f.y=w/(e.length-1),o.push(f.x,f.y);const A=c[3*w+0]*y,C=c[3*w+1],g=c[3*w+0]*T;h.push(A,C,g)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){const y=b+_*e.length,T=y,w=y+e.length,A=y+e.length+1,C=y+1;s.push(T,w,C),s.push(A,C,w)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ss extends Ha{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class Es extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),h=o+1,u=c+1,l=e/o,f=t/c,p=[],v=[],x=[],m=[];for(let d=0;d<u;d++){const _=d*f-a;for(let b=0;b<h;b++){const y=b*l-s;v.push(y,-_,0),x.push(0,0,1),m.push(b/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<o;_++){const b=_+h*d,y=_+h*(d+1),T=_+1+h*(d+1),w=_+1+h*d;p.push(b,y,w),p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new Je(v,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.width,e.height,e.widthSegments,e.heightSegments)}}class tn extends pt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],h=[],u=[];let l=e;const f=(t-e)/r,p=new U,v=new ve;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const d=s+m/i*a;p.x=l*Math.cos(d),p.y=l*Math.sin(d),c.push(p.x,p.y,p.z),h.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,u.push(v.x,v.y)}l+=f}for(let x=0;x<r;x++){const m=x*(i+1);for(let d=0;d<i;d++){const _=d+m,b=_,y=_+i+1,T=_+i+2,w=_+1;o.push(b,y,w),o.push(y,T,w)}}this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Va extends pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let h=0;const u=[],l=new U,f=new U,p=[],v=[],x=[],m=[];for(let d=0;d<=i;d++){const _=[],b=d/i;let y=0;d===0&&a===0?y=.5/t:d===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const w=T/t;l.x=-e*Math.cos(r+w*s)*Math.sin(a+b*o),l.y=e*Math.cos(a+b*o),l.z=e*Math.sin(r+w*s)*Math.sin(a+b*o),v.push(l.x,l.y,l.z),f.copy(l).normalize(),x.push(f.x,f.y,f.z),m.push(w+y,1-b),_.push(h++)}u.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){const b=u[d][_+1],y=u[d][_],T=u[d+1][_],w=u[d+1][_+1];(d!==0||a>0)&&p.push(b,y,w),(d!==i-1||c<Math.PI)&&p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new Je(v,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mc extends pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],c=[],h=[],u=new U,l=new U,f=new U;for(let p=0;p<=i;p++)for(let v=0;v<=r;v++){const x=v/r*s,m=p/i*Math.PI*2;l.x=(e+t*Math.cos(m))*Math.cos(x),l.y=(e+t*Math.cos(m))*Math.sin(x),l.z=t*Math.sin(m),o.push(l.x,l.y,l.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(l,u).normalize(),c.push(f.x,f.y,f.z),h.push(v/r),h.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=r;v++){const x=(r+1)*p+v-1,m=(r+1)*(p-1)+v-1,d=(r+1)*(p-1)+v,_=(r+1)*p+v;a.push(x,m,_),a.push(m,d,_)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ps extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Y0 extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class K0 extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Jh extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class q0 extends Jh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const To=new rt,_u=new U,xu=new U;class Z0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dc,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),To.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ga extends kh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class j0 extends Z0{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class J0 extends Jh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new j0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Q0 extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Mu=new rt;class em{constructor(e,t,i=0,r=1/0){this.ray=new uc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new hc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(e,t=!0,i=[]){return Nl(e,this,i,t),i.sort(yu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Nl(e[r],this,i,t);return i.sort(yu),i}}function yu(n,e){return n.distance-e.distance}function Nl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)Nl(s[a],e,t,!0)}}function bu(n,e,t,i){const r=tm(i);switch(t){case Th:return n*e;case rc:return n*e/r.components*r.byteLength;case sc:return n*e/r.components*r.byteLength;case Ah:return n*e*2/r.components*r.byteLength;case ac:return n*e*2/r.components*r.byteLength;case wh:return n*e*3/r.components*r.byteLength;case hn:return n*e*4/r.components*r.byteLength;case oc:return n*e*4/r.components*r.byteLength;case da:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:case sl:return Math.max(n,16)*Math.max(e,8)/4;case nl:case rl:return Math.max(n,8)*Math.max(e,8)/2;case al:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sl:case El:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(n){switch(n){case Un:case yh:return{byteLength:1,components:1};case is:case bh:case Ms:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Bi:case tc:case yn:return{byteLength:4,components:1};case Sh:case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);function Qh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function nm(n){const e=new WeakMap;function t(o,c){const h=o.array,u=o.usage,l=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:l}}function i(o,c,h){const u=c.array,l=c.updateRanges;if(n.bindBuffer(h,o),l.length===0)n.bufferSubData(h,0,u);else{l.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<l.length;p++){const v=l[f],x=l[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,l[f]=x)}l.length=f+1;for(let p=0,v=l.length;p<v;p++){const x=l[p];n.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:s,update:a}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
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
#endif`,tg=`struct PhysicalMaterial {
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,hv=`#define DISTANCE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,vv=`uniform vec3 diffuse;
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
}`,_v=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,bv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,wv=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Cv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Iv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:im,alphahash_pars_fragment:rm,alphamap_fragment:sm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:um,batching_pars_vertex:hm,batching_vertex:fm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:vm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:ym,color_fragment:bm,color_pars_fragment:Sm,color_pars_vertex:Em,color_vertex:Tm,common:wm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Dm,colorspace_fragment:Im,colorspace_pars_fragment:Um,envmap_fragment:Nm,envmap_common_pars_fragment:km,envmap_pars_fragment:Fm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:qm,envmap_vertex:Om,fog_vertex:Bm,fog_pars_vertex:Hm,fog_fragment:Vm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:$m,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Km,lights_toon_fragment:Zm,lights_toon_pars_fragment:jm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:eg,lights_physical_pars_fragment:tg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:rg,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:ug,map_particle_fragment:hg,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:vg,morphtarget_pars_vertex:_g,morphtarget_vertex:xg,normal_fragment_begin:Mg,normal_fragment_maps:yg,normal_pars_fragment:bg,normal_pars_vertex:Sg,normal_vertex:Eg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Pg,packing:Lg,premultiplied_alpha_fragment:Dg,project_vertex:Ig,dithering_fragment:Ug,dithering_pars_fragment:Ng,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:Hg,skinbase_vertex:Vg,skinning_pars_vertex:Gg,skinning_vertex:Wg,skinnormal_vertex:$g,specularmap_fragment:Xg,specularmap_pars_fragment:Yg,tonemapping_fragment:Kg,tonemapping_pars_fragment:qg,transmission_fragment:Zg,transmission_pars_fragment:jg,uv_pars_fragment:Jg,uv_pars_vertex:Qg,uv_vertex:ev,worldpos_vertex:tv,background_vert:nv,background_frag:iv,backgroundCube_vert:rv,backgroundCube_frag:sv,cube_vert:av,cube_frag:ov,depth_vert:lv,depth_frag:cv,distanceRGBA_vert:uv,distanceRGBA_frag:hv,equirect_vert:fv,equirect_frag:dv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:vv,meshlambert_vert:_v,meshlambert_frag:xv,meshmatcap_vert:Mv,meshmatcap_frag:yv,meshnormal_vert:bv,meshnormal_frag:Sv,meshphong_vert:Ev,meshphong_frag:Tv,meshphysical_vert:wv,meshphysical_frag:Av,meshtoon_vert:Rv,meshtoon_frag:Cv,points_vert:Pv,points_frag:Lv,shadow_vert:Dv,shadow_frag:Iv,sprite_vert:Uv,sprite_frag:Nv},Ae={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},wn={basic:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ht([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ht([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ht([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ht([Ae.points,Ae.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ht([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ht([Ae.common,Ae.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ht([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ht([Ae.sprite,Ae.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ht([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ht([Ae.lights,Ae.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};wn.physical={uniforms:Ht([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const ia={r:0,b:0,g:0},Ci=new Nn,kv=new rt;function Fv(n,e,t,i,r,s,a){const o=new Xe(0);let c=s===!0?0:1,h,u,l=null,f=0,p=null;function v(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1;const T=v(b);T===null?d(o,c):T&&T.isColor&&(d(T,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){const T=v(y);T&&(T.isCubeTexture||T.mapping===Oa)?(u===void 0&&(u=new ot(new Qt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ar(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ci.copy(y.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(Ci)),u.material.toneMapped=et.getTransfer(T.colorSpace)!==at,(l!==T||f!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,l=T,f=T.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new ot(new Es(2,2),new kn({name:"BackgroundMaterial",uniforms:Ar(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=et.getTransfer(T.colorSpace)!==at,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(l!==T||f!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,l=T,f=T.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function d(b,y){b.getRGB(ia,Nh(n)),i.buffers.color.setClear(ia.r,ia.g,ia.b,y,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),c=y,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(o,c)},render:x,addToRenderList:m,dispose:_}}function zv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(M,S,L,F,O){let I=!1;const k=l(F,L,S);s!==k&&(s=k,h(s.object)),I=p(M,F,L,O),I&&v(M,F,L,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,y(M,S,L,F),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function h(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function l(M,S,L){const F=L.wireframe===!0;let O=i[M.id];O===void 0&&(O={},i[M.id]=O);let I=O[S.id];I===void 0&&(I={},O[S.id]=I);let k=I[F];return k===void 0&&(k=f(c()),I[F]=k),k}function f(M){const S=[],L=[],F=[];for(let O=0;O<t;O++)S[O]=0,L[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:L,attributeDivisors:F,object:M,attributes:{},index:null}}function p(M,S,L,F){const O=s.attributes,I=S.attributes;let k=0;const Y=L.getAttributes();for(const B in Y)if(Y[B].location>=0){const ue=O[B];let K=I[B];if(K===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),ue===void 0||ue.attribute!==K||K&&ue.data!==K.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function v(M,S,L,F){const O={},I=S.attributes;let k=0;const Y=L.getAttributes();for(const B in Y)if(Y[B].location>=0){let ue=I[B];ue===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));const K={};K.attribute=ue,ue&&ue.data&&(K.data=ue.data),O[B]=K,k++}s.attributes=O,s.attributesNum=k,s.index=F}function x(){const M=s.newAttributes;for(let S=0,L=M.length;S<L;S++)M[S]=0}function m(M){d(M,0)}function d(M,S){const L=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;L[M]=1,F[M]===0&&(n.enableVertexAttribArray(M),F[M]=1),O[M]!==S&&(n.vertexAttribDivisor(M,S),O[M]=S)}function _(){const M=s.newAttributes,S=s.enabledAttributes;for(let L=0,F=S.length;L<F;L++)S[L]!==M[L]&&(n.disableVertexAttribArray(L),S[L]=0)}function b(M,S,L,F,O,I,k){k===!0?n.vertexAttribIPointer(M,S,L,O,I):n.vertexAttribPointer(M,S,L,F,O,I)}function y(M,S,L,F){x();const O=F.attributes,I=L.getAttributes(),k=S.defaultAttributeValues;for(const Y in I){const B=I[Y];if(B.location>=0){let ie=O[Y];if(ie===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const ue=ie.normalized,K=ie.itemSize,he=e.get(ie);if(he===void 0)continue;const Te=he.buffer,Re=he.type,pe=he.bytesPerElement,G=Re===n.INT||Re===n.UNSIGNED_INT||ie.gpuType===tc;if(ie.isInterleavedBufferAttribute){const Q=ie.data,le=Q.stride,we=ie.offset;if(Q.isInstancedInterleavedBuffer){for(let de=0;de<B.locationSize;de++)d(B.location+de,Q.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<B.locationSize;de++)m(B.location+de);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let de=0;de<B.locationSize;de++)b(B.location+de,K/B.locationSize,Re,ue,le*pe,(we+K/B.locationSize*de)*pe,G)}else{if(ie.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)d(B.location+Q,ie.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Q=0;Q<B.locationSize;Q++)b(B.location+Q,K/B.locationSize,Re,ue,K*pe,K/B.locationSize*Q*pe,G)}}else if(k!==void 0){const ue=k[Y];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(B.location,ue);break;case 3:n.vertexAttrib3fv(B.location,ue);break;case 4:n.vertexAttrib4fv(B.location,ue);break;default:n.vertexAttrib1fv(B.location,ue)}}}}_()}function T(){C();for(const M in i){const S=i[M];for(const L in S){const F=S[L];for(const O in F)u(F[O].object),delete F[O];delete S[L]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const S=i[M.id];for(const L in S){const F=S[L];for(const O in F)u(F[O].object),delete F[O];delete S[L]}delete i[M.id]}function A(M){for(const S in i){const L=i[S];if(L[M.id]===void 0)continue;const F=L[M.id];for(const O in F)u(F[O].object),delete F[O];delete L[M.id]}}function C(){g(),a=!0,s!==r&&(s=r,h(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:g,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Ov(n,e,t){let i;function r(h){i=h}function s(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function a(h,u,l){l!==0&&(n.drawArraysInstanced(i,h,u,l),t.update(u,i,l))}function o(h,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,l);let p=0;for(let v=0;v<l;v++)p+=u[v];t.update(p,i,1)}function c(h,u,l,f){if(l===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)a(h[v],u[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,u,0,f,0,l);let v=0;for(let x=0;x<l;x++)v+=u[x]*f[x];t.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Bv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==hn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Un&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yn&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const l=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=v>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function Hv(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ui,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const p=l.length!==0||f||i!==0||r;return r=f,i=l.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,f){t=u(l,f,0)},this.setState=function(l,f,p){const v=l.clippingPlanes,x=l.clipIntersection,m=l.clipShadows,d=n.get(l);if(!r||v===null||v.length===0||s&&!m)s?u(null):h();else{const _=s?0:i,b=_*4;let y=d.clippingState||null;c.value=y,y=u(v,f,b,p);for(let T=0;T!==b;++T)y[T]=t[T];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(l,f,p,v){const x=l!==null?l.length:0;let m=null;if(x!==0){if(m=c.value,v!==!0||m===null){const d=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,y=p;b!==x;++b,y+=4)a.copy(l[b]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Vv(n){let e=new WeakMap;function t(a,o){return o===Ea?a.mapping=Er:o===Qo&&(a.mapping=Tr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ea||o===Qo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new r0(c.height);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const pr=4,Su=[.125,.215,.35,.446,.526,.582],Ni=20,wo=new Ga,Eu=new Xe;let Ao=null,Ro=0,Co=0,Po=!1;const Ii=(1+Math.sqrt(5))/2,ur=1/Ii,Tu=[new U(-Ii,ur,0),new U(Ii,ur,0),new U(-ur,0,Ii),new U(ur,0,Ii),new U(0,Ii,-ur),new U(0,Ii,ur),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Gv=new U;class kl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Gv}=s;Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Ro,Co),this._renderer.xr.enabled=Po,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Ms,format:hn,colorSpace:wr,depthBuffer:!1},r=wu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wv(s)),this._blurMaterial=$v(s,e,t)}return r}_compileMaterial(e){const t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,wo)}_sceneToCubeUV(e,t,i,r,s){const c=new $t(90,1,t,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,p=l.toneMapping;l.getClearColor(Eu),l.toneMapping=vi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));const x=new kt({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new ot(new Qt,x);let d=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,d=!0):(x.color.copy(Eu),d=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(c.up.set(0,h[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[b],s.y,s.z)):y===1?(c.up.set(0,0,h[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[b],s.z)):(c.up.set(0,h[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[b]));const T=this._cubeSize;ra(r,y*T,b>2?T:0,T,T),l.setRenderTarget(r),d&&l.render(m,c),l.render(e,c)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=p,l.autoClear=f,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Er||e.mapping===Tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ot(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;ra(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,wo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Tu[(r-s-1)%Tu.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,l=new ot(this._lodPlanes[r],h),f=h.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ni-1),x=s/v,m=isFinite(s)?1+Math.floor(u*x):Ni;m>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);const d=[];let _=0;for(let A=0;A<Ni;++A){const C=A/x,g=Math.exp(-C*C/2);d.push(g),A===0?_+=g:A<m&&(_+=2*g)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=v,f.mipInt.value=b-i;const y=this._sizeLods[r],T=3*y*(r>b-pr?r-b+pr:0),w=4*(this._cubeSize-y);ra(t,T,w,3*y,2*y),c.setRenderTarget(t),c.render(l,wo)}}function Wv(n){const e=[],t=[],i=[];let r=n;const s=n-pr+1+Su.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-pr?c=Su[a-n+pr-1]:a===0&&(c=0),i.push(c);const h=1/(o-2),u=-h,l=1+h,f=[u,u,l,u,l,l,u,u,l,l,u,l],p=6,v=6,x=3,m=2,d=1,_=new Float32Array(x*v*p),b=new Float32Array(m*v*p),y=new Float32Array(d*v*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,C=w>2?0:-1,g=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(g,x*v*w),b.set(f,m*v*w);const M=[w,w,w,w,w,w];y.set(M,d*v*w)}const T=new pt;T.setAttribute("position",new Ct(_,x)),T.setAttribute("uv",new Ct(b,m)),T.setAttribute("faceIndex",new Ct(y,d)),e.push(T),r>pr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function wu(n,e,t){const i=new Hi(n,e,t);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ra(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function $v(n,e,t){const i=new Float32Array(Ni),r=new U(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Au(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ru(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function yc(){return`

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
	`}function Xv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,h=c===Ea||c===Qo,u=c===Er||c===Tr;if(h||u){let l=e.get(o);const f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new kl(n)),l=h?t.fromEquirectangular(o,l):t.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),l.texture;if(l!==void 0)return l.texture;{const p=o.image;return h&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new kl(n)),l=h?t.fromEquirectangular(o):t.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),o.addEventListener("dispose",s),l.texture):null}}}return o}function r(o){let c=0;const h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function s(o){const c=o.target;c.removeEventListener("dispose",s);const h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Yv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&cs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Kv(n,e,t,i){const r={},s=new WeakMap;function a(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(l,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(l){const f=l.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function h(l){const f=[],p=l.index,v=l.attributes.position;let x=0;if(p!==null){const _=p.array;x=p.version;for(let b=0,y=_.length;b<y;b+=3){const T=_[b+0],w=_[b+1],A=_[b+2];f.push(T,w,w,A,A,T)}}else if(v!==void 0){const _=v.array;x=v.version;for(let b=0,y=_.length/3-1;b<y;b+=3){const T=b+0,w=b+1,A=b+2;f.push(T,w,w,A,A,T)}}else return;const m=new(Ph(f)?Uh:Ih)(f,1);m.version=x;const d=s.get(l);d&&e.remove(d),s.set(l,m)}function u(l){const f=s.get(l);if(f){const p=l.index;p!==null&&f.version<p.version&&h(l)}else h(l);return s.get(l)}return{get:o,update:c,getWireframeAttribute:u}}function qv(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,p){n.drawElements(i,p,s,f*a),t.update(p,i,1)}function h(f,p,v){v!==0&&(n.drawElementsInstanced(i,p,s,f*a,v),t.update(p,i,v))}function u(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,v);let m=0;for(let d=0;d<v;d++)m+=p[d];t.update(m,i,1)}function l(f,p,v,x){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)h(f[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,v);let d=0;for(let _=0;_<v;_++)d+=p[_]*x[_];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=l}function Zv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function jv(n,e,t){const i=new WeakMap,r=new dt;function s(a,o,c){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==l){let M=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var p=M;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let T=o.attributes.position.count*y,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*w*4*l),C=new Lh(A,T,w,l);C.type=yn,C.needsUpdate=!0;const g=y*4;for(let S=0;S<l;S++){const L=d[S],F=_[S],O=b[S],I=T*w*4*S;for(let k=0;k<L.count;k++){const Y=k*g;v===!0&&(r.fromBufferAttribute(L,k),A[I+Y+0]=r.x,A[I+Y+1]=r.y,A[I+Y+2]=r.z,A[I+Y+3]=0),x===!0&&(r.fromBufferAttribute(F,k),A[I+Y+4]=r.x,A[I+Y+5]=r.y,A[I+Y+6]=r.z,A[I+Y+7]=0),m===!0&&(r.fromBufferAttribute(O,k),A[I+Y+8]=r.x,A[I+Y+9]=r.y,A[I+Y+10]=r.z,A[I+Y+11]=O.itemSize===4?r.w:1)}}f={count:l,texture:C,size:new ve(T,w)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let m=0;m<h.length;m++)v+=h[m];const x=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Jv(n,e,t,i){let r=new WeakMap;function s(c){const h=i.render.frame,u=c.geometry,l=e.get(c,u);if(r.get(l)!==h&&(e.update(l),r.set(l,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return l}function a(){r=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}const ef=new Ft,Cu=new Hh(1,1),tf=new Lh,nf=new Hp,rf=new Fh,Pu=[],Lu=[],Du=new Float32Array(16),Iu=new Float32Array(9),Uu=new Float32Array(4);function Ur(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Pu[r];if(s===void 0&&(s=new Float32Array(r),Pu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wa(n,e){let t=Lu[e];t===void 0&&(t=new Int32Array(e),Lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function t1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function n1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function i1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),wt(t,i)}}function r1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;Iu.set(i),n.uniformMatrix3fv(this.addr,!1,Iu),wt(t,i)}}function s1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),wt(t,i)}}function a1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function l1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function c1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function u1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function h1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function f1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function d1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function p1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Cu.compareFunction=Ch,s=Cu):s=ef,t.setTexture2D(e||s,r)}function m1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||nf,r)}function g1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||rf,r)}function v1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||tf,r)}function _1(n){switch(n){case 5126:return Qv;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return i1;case 35675:return r1;case 35676:return s1;case 5124:case 35670:return a1;case 35667:case 35671:return o1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return u1;case 36294:return h1;case 36295:return f1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return v1}}function x1(n,e){n.uniform1fv(this.addr,e)}function M1(n,e){const t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function y1(n,e){const t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function b1(n,e){const t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function S1(n,e){const t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function E1(n,e){const t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T1(n,e){const t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function w1(n,e){n.uniform1iv(this.addr,e)}function A1(n,e){n.uniform2iv(this.addr,e)}function R1(n,e){n.uniform3iv(this.addr,e)}function C1(n,e){n.uniform4iv(this.addr,e)}function P1(n,e){n.uniform1uiv(this.addr,e)}function L1(n,e){n.uniform2uiv(this.addr,e)}function D1(n,e){n.uniform3uiv(this.addr,e)}function I1(n,e){n.uniform4uiv(this.addr,e)}function U1(n,e,t){const i=this.cache,r=e.length,s=Wa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ef,s[a])}function N1(n,e,t){const i=this.cache,r=e.length,s=Wa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||nf,s[a])}function k1(n,e,t){const i=this.cache,r=e.length,s=Wa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||rf,s[a])}function F1(n,e,t){const i=this.cache,r=e.length,s=Wa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||tf,s[a])}function z1(n){switch(n){case 5126:return x1;case 35664:return M1;case 35665:return y1;case 35666:return b1;case 35674:return S1;case 35675:return E1;case 35676:return T1;case 5124:case 35670:return w1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return L1;case 36295:return D1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return F1}}class O1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_1(t.type)}}class B1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z1(t.type)}}class H1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function Nu(n,e){n.seq.push(e),n.map[e.id]=e}function V1(n,e,t){const i=n.name,r=i.length;for(Lo.lastIndex=0;;){const s=Lo.exec(i),a=Lo.lastIndex;let o=s[1];const c=s[2]==="]",h=s[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===r){Nu(t,h===void 0?new O1(o,n,e):new B1(o,n,e));break}else{let l=t.map[o];l===void 0&&(l=new H1(o),Nu(t,l)),t=l}}}class va{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);V1(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ku(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const G1=37297;let W1=0;function $1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Fu=new $e;function X1(n){et._getMatrix(Fu,et.workingColorSpace,n);const e=`mat3( ${Fu.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Ta:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+$1(n.getShaderSource(e),o)}else return s}function Y1(n,e){const t=X1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K1(n,e){let t;switch(e){case tp:t="Linear";break;case np:t="Reinhard";break;case ip:t="Cineon";break;case rp:t="ACESFilmic";break;case ap:t="AgX";break;case xh:t="Neutral";break;case sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sa=new U;function q1(){et.getLuminanceCoefficients(sa);const n=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function j1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Kr(n){return n!==""}function Ou(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(n){return n.replace(Q1,t_)}const e_=new Map;function t_(n,e){let t=Ye[e];if(t===void 0){const i=e_.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fl(t)}const n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(n){return n.replace(n_,i_)}function i_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function r_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function s_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Er:case Tr:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Tr&&(e="ENVMAP_MODE_REFRACTION"),e}function o_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _h:e="ENVMAP_BLENDING_MULTIPLY";break;case Qd:e="ENVMAP_BLENDING_MIX";break;case ep:e="ENVMAP_BLENDING_ADD";break}return e}function l_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function c_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=r_(t),h=s_(t),u=a_(t),l=o_(t),f=l_(t),p=Z1(t),v=j1(s),x=r.createProgram();let m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Kr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Kr).join(`
`),d.length>0&&(d+=`
`)):(m=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),d=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==vi?K1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Y1("linearToOutputTexel",t.outputColorSpace),q1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Fl(a),a=Ou(a,t),a=Bu(a,t),o=Fl(o),o=Ou(o,t),o=Bu(o,t),a=Hu(a),o=Hu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=_+m+a,y=_+d+o,T=ku(r,r.VERTEX_SHADER,b),w=ku(r,r.FRAGMENT_SHADER,y);r.attachShader(x,T),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(S){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(T)||"",O=r.getShaderInfoLog(w)||"",I=L.trim(),k=F.trim(),Y=O.trim();let B=!0,ie=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,w);else{const ue=zu(r,T,"vertex"),K=zu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+ue+`
`+K)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(k===""||Y==="")&&(ie=!1);ie&&(S.diagnostics={runnable:B,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:Y,prefix:d}})}r.deleteShader(T),r.deleteShader(w),C=new va(r,x),g=J1(r,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let g;this.getAttributes=function(){return g===void 0&&A(this),g};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,G1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}let u_=0;class h_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new f_(e),t.set(e,i)),i}}class f_{constructor(e){this.id=u_++,this.code=e,this.usedTimes=0}}function d_(n,e,t,i,r,s,a){const o=new hc,c=new h_,h=new Set,u=[],l=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return h.add(g),g===0?"uv":`uv${g}`}function m(g,M,S,L,F){const O=L.fog,I=F.geometry,k=g.isMeshStandardMaterial?L.environment:null,Y=(g.isMeshStandardMaterial?t:e).get(g.envMap||k),B=Y&&Y.mapping===Oa?Y.image.height:null,ie=v[g.type];g.precision!==null&&(p=r.getMaxPrecision(g.precision),p!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",p,"instead."));const ue=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=ue!==void 0?ue.length:0;let he=0;I.morphAttributes.position!==void 0&&(he=1),I.morphAttributes.normal!==void 0&&(he=2),I.morphAttributes.color!==void 0&&(he=3);let Te,Re,pe,G;if(ie){const nt=wn[ie];Te=nt.vertexShader,Re=nt.fragmentShader}else Te=g.vertexShader,Re=g.fragmentShader,c.update(g),pe=c.getVertexShaderID(g),G=c.getFragmentShaderID(g);const Q=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),we=F.isInstancedMesh===!0,de=F.isBatchedMesh===!0,Pe=!!g.map,Ue=!!g.matcap,D=!!Y,ae=!!g.aoMap,re=!!g.lightMap,ne=!!g.bumpMap,se=!!g.normalMap,_e=!!g.displacementMap,$=!!g.emissiveMap,oe=!!g.metalnessMap,ke=!!g.roughnessMap,Ne=g.anisotropy>0,P=g.clearcoat>0,E=g.dispersion>0,V=g.iridescence>0,J=g.sheen>0,fe=g.transmission>0,ee=Ne&&!!g.anisotropyMap,Ie=P&&!!g.clearcoatMap,Me=P&&!!g.clearcoatNormalMap,N=P&&!!g.clearcoatRoughnessMap,q=V&&!!g.iridescenceMap,X=V&&!!g.iridescenceThicknessMap,te=J&&!!g.sheenColorMap,Se=J&&!!g.sheenRoughnessMap,Ee=!!g.specularMap,ye=!!g.specularColorMap,Be=!!g.specularIntensityMap,z=fe&&!!g.transmissionMap,ge=fe&&!!g.thicknessMap,be=!!g.gradientMap,Le=!!g.alphaMap,me=g.alphaTest>0,ce=!!g.alphaHash,ze=!!g.extensions;let We=vi;g.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(We=n.toneMapping);const ct={shaderID:ie,shaderType:g.type,shaderName:g.name,vertexShader:Te,fragmentShader:Re,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:G,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:p,batching:de,batchingColor:de&&F._colorsTexture!==null,instancing:we,instancingColor:we&&F.instanceColor!==null,instancingMorph:we&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:wr,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:Ue,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:B,aoMap:ae,lightMap:re,bumpMap:ne,normalMap:se,displacementMap:f&&_e,emissiveMap:$,normalMapObjectSpace:se&&g.normalMapType===up,normalMapTangentSpace:se&&g.normalMapType===Rh,metalnessMap:oe,roughnessMap:ke,anisotropy:Ne,anisotropyMap:ee,clearcoat:P,clearcoatMap:Ie,clearcoatNormalMap:Me,clearcoatRoughnessMap:N,dispersion:E,iridescence:V,iridescenceMap:q,iridescenceThicknessMap:X,sheen:J,sheenColorMap:te,sheenRoughnessMap:Se,specularMap:Ee,specularColorMap:ye,specularIntensityMap:Be,transmission:fe,transmissionMap:z,thicknessMap:ge,gradientMap:be,opaque:g.transparent===!1&&g.blending===gi&&g.alphaToCoverage===!1,alphaMap:Le,alphaTest:me,alphaHash:ce,combine:g.combine,mapUv:Pe&&x(g.map.channel),aoMapUv:ae&&x(g.aoMap.channel),lightMapUv:re&&x(g.lightMap.channel),bumpMapUv:ne&&x(g.bumpMap.channel),normalMapUv:se&&x(g.normalMap.channel),displacementMapUv:_e&&x(g.displacementMap.channel),emissiveMapUv:$&&x(g.emissiveMap.channel),metalnessMapUv:oe&&x(g.metalnessMap.channel),roughnessMapUv:ke&&x(g.roughnessMap.channel),anisotropyMapUv:ee&&x(g.anisotropyMap.channel),clearcoatMapUv:Ie&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&x(g.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:te&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(g.sheenRoughnessMap.channel),specularMapUv:Ee&&x(g.specularMap.channel),specularColorMapUv:ye&&x(g.specularColorMap.channel),specularIntensityMapUv:Be&&x(g.specularIntensityMap.channel),transmissionMapUv:z&&x(g.transmissionMap.channel),thicknessMapUv:ge&&x(g.thicknessMap.channel),alphaMapUv:Le&&x(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(se||Ne),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(Pe||Le),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:le,skinning:F.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:he,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&et.getTransfer(g.map.colorSpace)===at,decodeVideoTextureEmissive:$&&g.emissiveMap.isVideoTexture===!0&&et.getTransfer(g.emissiveMap.colorSpace)===at,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Vt,flipSided:g.side===Xt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ze&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&g.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ct.vertexUv1s=h.has(1),ct.vertexUv2s=h.has(2),ct.vertexUv3s=h.has(3),h.clear(),ct}function d(g){const M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(const S in g.defines)M.push(S),M.push(g.defines[S]);return g.isRawShaderMaterial===!1&&(_(M,g),b(M,g),M.push(n.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function _(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapCubeUVHeight),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.morphAttributeCount),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function b(g,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),g.push(o.mask)}function y(g){const M=v[g.type];let S;if(M){const L=wn[M];S=e0.clone(L.uniforms)}else S=g.uniforms;return S}function T(g,M){let S;for(let L=0,F=u.length;L<F;L++){const O=u[L];if(O.cacheKey===M){S=O,++S.usedTimes;break}}return S===void 0&&(S=new c_(n,M,g,s),u.push(S)),S}function w(g){if(--g.usedTimes===0){const M=u.indexOf(g);u[M]=u[u.length-1],u.pop(),g.destroy()}}function A(g){c.remove(g)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:C}}function p_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function m_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(l,f,p,v,x,m){let d=n[e];return d===void 0?(d={id:l.id,object:l,geometry:f,material:p,groupOrder:v,renderOrder:l.renderOrder,z:x,group:m},n[e]=d):(d.id=l.id,d.object=l,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=l.renderOrder,d.z=x,d.group=m),e++,d}function o(l,f,p,v,x,m){const d=a(l,f,p,v,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(l,f,p,v,x,m){const d=a(l,f,p,v,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function h(l,f){t.length>1&&t.sort(l||m_),i.length>1&&i.sort(f||Gu),r.length>1&&r.sort(f||Gu)}function u(){for(let l=e,f=n.length;l<f;l++){const p=n[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:h}}function g_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Wu,n.set(i,[a])):r>=s.length?(a=new Wu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function v_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Xe};break;case"SpotLight":t={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function __(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let x_=0;function M_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function y_(n){const e=new v_,t=__(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new U);const r=new U,s=new rt,a=new rt;function o(h){let u=0,l=0,f=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let p=0,v=0,x=0,m=0,d=0,_=0,b=0,y=0,T=0,w=0,A=0;h.sort(M_);for(let g=0,M=h.length;g<M;g++){const S=h[g],L=S.color,F=S.intensity,O=S.distance,I=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=L.r*F,l+=L.g*F,f+=L.b*F;else if(S.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(S.sh.coefficients[k],F);A++}else if(S.isDirectionalLight){const k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const Y=S.shadow,B=t.get(S);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=S.shadow.matrix,_++}i.directional[p]=k,p++}else if(S.isSpotLight){const k=e.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(L).multiplyScalar(F),k.distance=O,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,i.spot[x]=k;const Y=S.shadow;if(S.map&&(i.spotLightMap[T]=S.map,T++,Y.updateMatrices(S),S.castShadow&&w++),i.spotLightMatrix[x]=Y.matrix,S.castShadow){const B=t.get(S);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=I,y++}x++}else if(S.isRectAreaLight){const k=e.get(S);k.color.copy(L).multiplyScalar(F),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=k,m++}else if(S.isPointLight){const k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){const Y=S.shadow,B=t.get(S);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,i.pointShadow[v]=B,i.pointShadowMap[v]=I,i.pointShadowMatrix[v]=S.shadow.matrix,b++}i.point[v]=k,v++}else if(S.isHemisphereLight){const k=e.get(S);k.skyColor.copy(S.color).multiplyScalar(F),k.groundColor.copy(S.groundColor).multiplyScalar(F),i.hemi[d]=k,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=l,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==p||C.pointLength!==v||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==_||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,C.directionalLength=p,C.pointLength=v,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=_,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=A,i.version=x_++)}function c(h,u){let l=0,f=0,p=0,v=0,x=0;const m=u.matrixWorldInverse;for(let d=0,_=h.length;d<_;d++){const b=h[d];if(b.isDirectionalLight){const y=i.directional[l];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),l++}else if(b.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function $u(n){const e=new y_(n),t=[],i=[];function r(u){h.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function b_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new $u(n),e.set(r,[o])):s>=a.length?(o=new $u(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;function T_(n,e,t){let i=new dc;const r=new ve,s=new ve,a=new dt,o=new Y0({depthPacking:cp}),c=new K0,h={},u=t.maxTextureSize,l={[yi]:Xt,[Xt]:yi,[Vt]:Vt},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:S_,fragmentShader:E_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new pt;v.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ot(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vh;let d=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const g=n.getRenderTarget(),M=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),L=n.state;L.setBlending(mi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=d!==$n&&this.type===$n,O=d===$n&&this.type!==$n;for(let I=0,k=w.length;I<k;I++){const Y=w[I],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const ie=B.getFrameExtents();if(r.multiply(ie),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ie.x),r.x=s.x*ie.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ie.y),r.y=s.y*ie.y,B.mapSize.y=s.y)),B.map===null||F===!0||O===!0){const K=this.type!==$n?{minFilter:en,magFilter:en}:{};B.map!==null&&B.map.dispose(),B.map=new Hi(r.x,r.y,K),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const ue=B.getViewportCount();for(let K=0;K<ue;K++){const he=B.getViewport(K);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),L.viewport(a),B.updateMatrices(Y,K),i=B.getFrustum(),y(A,C,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===$n&&_(B,C),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(g,M,S)};function _(w,A){const C=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Hi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,C,p,x,null)}function b(w,A,C,g){let M=null;const S=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)M=S;else if(M=C.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=M.uuid,F=A.uuid;let O=h[L];O===void 0&&(O={},h[L]=O);let I=O[F];I===void 0&&(I=M.clone(),O[F]=I,A.addEventListener("dispose",T)),M=I}if(M.visible=A.visible,M.wireframe=A.wireframe,g===$n?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:l[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=n.properties.get(M);L.light=C}return M}function y(w,A,C,g,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===$n)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const F=e.update(w),O=w.material;if(Array.isArray(O)){const I=F.groups;for(let k=0,Y=I.length;k<Y;k++){const B=I[k],ie=O[B.materialIndex];if(ie&&ie.visible){const ue=b(w,ie,g,M);w.onBeforeShadow(n,w,A,C,F,ue,B),n.renderBufferDirect(C,null,F,ue,w,B),w.onAfterShadow(n,w,A,C,F,ue,B)}}}else if(O.visible){const I=b(w,O,g,M);w.onBeforeShadow(n,w,A,C,F,I,null),n.renderBufferDirect(C,null,F,I,w,null),w.onAfterShadow(n,w,A,C,F,I,null)}}const L=w.children;for(let F=0,O=L.length;F<O;F++)y(L[F],A,C,g,M)}function T(w){w.target.removeEventListener("dispose",T);for(const C in h){const g=h[C],M=w.target.uuid;M in g&&(g[M].dispose(),delete g[M])}}}const w_={[Xo]:Yo,[Ko]:jo,[qo]:Jo,[Sr]:Zo,[Yo]:Xo,[jo]:Ko,[Jo]:qo,[Zo]:Sr};function A_(n,e){function t(){let z=!1;const ge=new dt;let be=null;const Le=new dt(0,0,0,0);return{setMask:function(me){be!==me&&!z&&(n.colorMask(me,me,me,me),be=me)},setLocked:function(me){z=me},setClear:function(me,ce,ze,We,ct){ct===!0&&(me*=We,ce*=We,ze*=We),ge.set(me,ce,ze,We),Le.equals(ge)===!1&&(n.clearColor(me,ce,ze,We),Le.copy(ge))},reset:function(){z=!1,be=null,Le.set(-1,0,0,0)}}}function i(){let z=!1,ge=!1,be=null,Le=null,me=null;return{setReversed:function(ce){if(ge!==ce){const ze=e.get("EXT_clip_control");ce?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ge=ce;const We=me;me=null,this.setClear(We)}},getReversed:function(){return ge},setTest:function(ce){ce?Q(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(ce){be!==ce&&!z&&(n.depthMask(ce),be=ce)},setFunc:function(ce){if(ge&&(ce=w_[ce]),Le!==ce){switch(ce){case Xo:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case Ko:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case qo:n.depthFunc(n.EQUAL);break;case Zo:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=ce}},setLocked:function(ce){z=ce},setClear:function(ce){me!==ce&&(ge&&(ce=1-ce),n.clearDepth(ce),me=ce)},reset:function(){z=!1,be=null,Le=null,me=null,ge=!1}}}function r(){let z=!1,ge=null,be=null,Le=null,me=null,ce=null,ze=null,We=null,ct=null;return{setTest:function(nt){z||(nt?Q(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(nt){ge!==nt&&!z&&(n.stencilMask(nt),ge=nt)},setFunc:function(nt,zn,En){(be!==nt||Le!==zn||me!==En)&&(n.stencilFunc(nt,zn,En),be=nt,Le=zn,me=En)},setOp:function(nt,zn,En){(ce!==nt||ze!==zn||We!==En)&&(n.stencilOp(nt,zn,En),ce=nt,ze=zn,We=En)},setLocked:function(nt){z=nt},setClear:function(nt){ct!==nt&&(n.clearStencil(nt),ct=nt)},reset:function(){z=!1,ge=null,be=null,Le=null,me=null,ce=null,ze=null,We=null,ct=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,h=new WeakMap;let u={},l={},f=new WeakMap,p=[],v=null,x=!1,m=null,d=null,_=null,b=null,y=null,T=null,w=null,A=new Xe(0,0,0),C=0,g=!1,M=null,S=null,L=null,F=null,O=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Y=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=Y>=2);let ie=null,ue={};const K=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Te=new dt().fromArray(K),Re=new dt().fromArray(he);function pe(z,ge,be,Le){const me=new Uint8Array(4),ce=n.createTexture();n.bindTexture(z,ce),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<be;ze++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(ge+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ce}const G={};G[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Sr),ne(!1),se(Nc),Q(n.CULL_FACE),ae(mi);function Q(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function le(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function we(z,ge){return l[z]!==ge?(n.bindFramebuffer(z,ge),l[z]=ge,z===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=ge),z===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function de(z,ge){let be=p,Le=!1;if(z){be=f.get(ge),be===void 0&&(be=[],f.set(ge,be));const me=z.textures;if(be.length!==me.length||be[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,ze=me.length;ce<ze;ce++)be[ce]=n.COLOR_ATTACHMENT0+ce;be.length=me.length,Le=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,Le=!0);Le&&n.drawBuffers(be)}function Pe(z){return v!==z?(n.useProgram(z),v=z,!0):!1}const Ue={[Ui]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[Fd]:n.FUNC_REVERSE_SUBTRACT};Ue[zd]=n.MIN,Ue[Od]=n.MAX;const D={[Bd]:n.ZERO,[Hd]:n.ONE,[Vd]:n.SRC_COLOR,[Wo]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[Xd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Gd]:n.ONE_MINUS_SRC_COLOR,[$o]:n.ONE_MINUS_SRC_ALPHA,[Yd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[qd]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[jd]:n.CONSTANT_ALPHA,[Jd]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(z,ge,be,Le,me,ce,ze,We,ct,nt){if(z===mi){x===!0&&(le(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),z!==Nd){if(z!==m||nt!==g){if((d!==Ui||y!==Ui)&&(n.blendEquation(n.FUNC_ADD),d=Ui,y=Ui),nt)switch(z){case gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFunc(n.ONE,n.ONE);break;case kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,b=null,T=null,w=null,A.set(0,0,0),C=0,m=z,g=nt}return}me=me||ge,ce=ce||be,ze=ze||Le,(ge!==d||me!==y)&&(n.blendEquationSeparate(Ue[ge],Ue[me]),d=ge,y=me),(be!==_||Le!==b||ce!==T||ze!==w)&&(n.blendFuncSeparate(D[be],D[Le],D[ce],D[ze]),_=be,b=Le,T=ce,w=ze),(We.equals(A)===!1||ct!==C)&&(n.blendColor(We.r,We.g,We.b,ct),A.copy(We),C=ct),m=z,g=!1}function re(z,ge){z.side===Vt?le(n.CULL_FACE):Q(n.CULL_FACE);let be=z.side===Xt;ge&&(be=!be),ne(be),z.blending===gi&&z.transparent===!1?ae(mi):ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);const Le=z.stencilWrite;o.setTest(Le),Le&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),$(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function se(z){z!==Dd?(Q(n.CULL_FACE),z!==S&&(z===Nc?n.cullFace(n.BACK):z===Id?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),S=z}function _e(z){z!==L&&(k&&n.lineWidth(z),L=z)}function $(z,ge,be){z?(Q(n.POLYGON_OFFSET_FILL),(F!==ge||O!==be)&&(n.polygonOffset(ge,be),F=ge,O=be)):le(n.POLYGON_OFFSET_FILL)}function oe(z){z?Q(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function ke(z){z===void 0&&(z=n.TEXTURE0+I-1),ie!==z&&(n.activeTexture(z),ie=z)}function Ne(z,ge,be){be===void 0&&(ie===null?be=n.TEXTURE0+I-1:be=ie);let Le=ue[be];Le===void 0&&(Le={type:void 0,texture:void 0},ue[be]=Le),(Le.type!==z||Le.texture!==ge)&&(ie!==be&&(n.activeTexture(be),ie=be),n.bindTexture(z,ge||G[z]),Le.type=z,Le.texture=ge)}function P(){const z=ue[ie];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function N(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(z){Te.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Te.copy(z))}function Se(z){Re.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Re.copy(z))}function Ee(z,ge){let be=h.get(ge);be===void 0&&(be=new WeakMap,h.set(ge,be));let Le=be.get(z);Le===void 0&&(Le=n.getUniformBlockIndex(ge,z.name),be.set(z,Le))}function ye(z,ge){const Le=h.get(ge).get(z);c.get(ge)!==Le&&(n.uniformBlockBinding(ge,Le,z.__bindingPointIndex),c.set(ge,Le))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,ue={},l={},f=new WeakMap,p=[],v=null,x=!1,m=null,d=null,_=null,b=null,y=null,T=null,w=null,A=new Xe(0,0,0),C=0,g=!1,M=null,S=null,L=null,F=null,O=null,Te.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:le,bindFramebuffer:we,drawBuffers:de,useProgram:Pe,setBlending:ae,setMaterial:re,setFlipSided:ne,setCullFace:se,setLineWidth:_e,setPolygonOffset:$,setScissorTest:oe,activeTexture:ke,bindTexture:Ne,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:q,texImage3D:X,updateUBOMapping:Ee,uniformBlockBinding:ye,texStorage2D:Me,texStorage3D:N,texSubImage2D:J,texSubImage3D:fe,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ie,scissor:te,viewport:Se,reset:Be}}function R_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ve,u=new WeakMap;let l;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,E){return p?new OffscreenCanvas(P,E):Aa("canvas")}function x(P,E,V){let J=1;const fe=Ne(P);if((fe.width>V||fe.height>V)&&(J=V/Math.max(fe.width,fe.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ee=Math.floor(J*fe.width),Ie=Math.floor(J*fe.height);l===void 0&&(l=v(ee,Ie));const Me=E?v(ee,Ie):l;return Me.width=ee,Me.height=Ie,Me.getContext("2d").drawImage(P,0,0,ee,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ee+"x"+Ie+")."),Me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,E,V,J,fe=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=E;if(E===n.RED&&(V===n.FLOAT&&(ee=n.R32F),V===n.HALF_FLOAT&&(ee=n.R16F),V===n.UNSIGNED_BYTE&&(ee=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.R8UI),V===n.UNSIGNED_SHORT&&(ee=n.R16UI),V===n.UNSIGNED_INT&&(ee=n.R32UI),V===n.BYTE&&(ee=n.R8I),V===n.SHORT&&(ee=n.R16I),V===n.INT&&(ee=n.R32I)),E===n.RG&&(V===n.FLOAT&&(ee=n.RG32F),V===n.HALF_FLOAT&&(ee=n.RG16F),V===n.UNSIGNED_BYTE&&(ee=n.RG8)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RG8UI),V===n.UNSIGNED_SHORT&&(ee=n.RG16UI),V===n.UNSIGNED_INT&&(ee=n.RG32UI),V===n.BYTE&&(ee=n.RG8I),V===n.SHORT&&(ee=n.RG16I),V===n.INT&&(ee=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),V===n.UNSIGNED_INT&&(ee=n.RGB32UI),V===n.BYTE&&(ee=n.RGB8I),V===n.SHORT&&(ee=n.RGB16I),V===n.INT&&(ee=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),V===n.UNSIGNED_INT&&(ee=n.RGBA32UI),V===n.BYTE&&(ee=n.RGBA8I),V===n.SHORT&&(ee=n.RGBA16I),V===n.INT&&(ee=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),E===n.RGBA){const Ie=fe?Ta:et.getTransfer(J);V===n.FLOAT&&(ee=n.RGBA32F),V===n.HALF_FLOAT&&(ee=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ee=Ie===at?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(P,E){let V;return P?E===null||E===Bi||E===rs?V=n.DEPTH24_STENCIL8:E===yn?V=n.DEPTH32F_STENCIL8:E===is&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bi||E===rs?V=n.DEPTH_COMPONENT24:E===yn?V=n.DEPTH_COMPONENT32F:E===is&&(V=n.DEPTH_COMPONENT16),V}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==Mn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){const E=P.target;E.removeEventListener("dispose",w),C(E),E.isVideoTexture&&u.delete(E)}function A(P){const E=P.target;E.removeEventListener("dispose",A),M(E)}function C(P){const E=i.get(P);if(E.__webglInit===void 0)return;const V=P.source,J=f.get(V);if(J){const fe=J[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&g(P),Object.keys(J).length===0&&f.delete(V)}i.remove(P)}function g(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const V=P.source,J=f.get(V);delete J[E.__cacheKey],a.memory.textures--}function M(P){const E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let fe=0;fe<E.__webglFramebuffer[J].length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[J][fe]);else n.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)n.deleteFramebuffer(E.__webglFramebuffer[J]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=P.textures;for(let J=0,fe=V.length;J<fe;J++){const ee=i.get(V[J]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(P)}let S=0;function L(){S=0}function F(){const P=S;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),S+=1,P}function O(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function I(P,E){const V=i.get(P);if(P.isVideoTexture&&oe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function k(P,E){const V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){G(V,P,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function Y(P,E){const V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){G(V,P,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function B(P,E){const V=i.get(P);if(P.version>0&&V.__version!==P.version){Q(V,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}const ie={[el]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},ue={[en]:n.NEAREST,[op]:n.NEAREST_MIPMAP_NEAREST,[As]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[qa]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},K={[hp]:n.NEVER,[vp]:n.ALWAYS,[fp]:n.LESS,[Ch]:n.LEQUAL,[dp]:n.EQUAL,[gp]:n.GEQUAL,[pp]:n.GREATER,[mp]:n.NOTEQUAL};function he(P,E){if(E.type===yn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Mn||E.magFilter===qa||E.magFilter===As||E.magFilter===Fi||E.minFilter===Mn||E.minFilter===qa||E.minFilter===As||E.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ie[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ie[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ie[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ue[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==As&&E.minFilter!==Fi||E.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Te(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));const J=E.source;let fe=f.get(J);fe===void 0&&(fe={},f.set(J,fe));const ee=O(E);if(ee!==P.__cacheKey){fe[ee]===void 0&&(fe[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),fe[ee].usedTimes++;const Ie=fe[P.__cacheKey];Ie!==void 0&&(fe[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&g(E)),P.__cacheKey=ee,P.__webglTexture=fe[ee].texture}return V}function Re(P,E,V){return Math.floor(Math.floor(P/V)/E)}function pe(P,E,V,J){const ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,J,E.data);else{ee.sort((X,te)=>X.start-te.start);let Ie=0;for(let X=1;X<ee.length;X++){const te=ee[Ie],Se=ee[X],Ee=te.start+te.count,ye=Re(Se.start,E.width,4),Be=Re(te.start,E.width,4);Se.start<=Ee+1&&ye===Be&&Re(Se.start+Se.count-1,E.width,4)===ye?te.count=Math.max(te.count,Se.start+Se.count-te.start):(++Ie,ee[Ie]=Se)}ee.length=Ie+1;const Me=n.getParameter(n.UNPACK_ROW_LENGTH),N=n.getParameter(n.UNPACK_SKIP_PIXELS),q=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let X=0,te=ee.length;X<te;X++){const Se=ee[X],Ee=Math.floor(Se.start/4),ye=Math.ceil(Se.count/4),Be=Ee%E.width,z=Math.floor(Ee/E.width),ge=ye,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,Be,z,ge,be,V,J,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,N),n.pixelStorei(n.UNPACK_SKIP_ROWS,q)}}function G(P,E,V){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);const fe=Te(P,E),ee=E.source;t.bindTexture(J,P.__webglTexture,n.TEXTURE0+V);const Ie=i.get(ee);if(ee.version!==Ie.__version||fe===!0){t.activeTexture(n.TEXTURE0+V);const Me=et.getPrimaries(et.workingColorSpace),N=E.colorSpace===fi?null:et.getPrimaries(E.colorSpace),q=E.colorSpace===fi||Me===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let X=x(E.image,!1,r.maxTextureSize);X=ke(E,X);const te=s.convert(E.format,E.colorSpace),Se=s.convert(E.type);let Ee=b(E.internalFormat,te,Se,E.colorSpace,E.isVideoTexture);he(J,E);let ye;const Be=E.mipmaps,z=E.isVideoTexture!==!0,ge=Ie.__version===void 0||fe===!0,be=ee.dataReady,Le=T(E,X);if(E.isDepthTexture)Ee=y(E.format===as,E.type),ge&&(z?t.texStorage2D(n.TEXTURE_2D,1,Ee,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,Ee,X.width,X.height,0,te,Se,null));else if(E.isDataTexture)if(Be.length>0){z&&ge&&t.texStorage2D(n.TEXTURE_2D,Le,Ee,Be[0].width,Be[0].height);for(let me=0,ce=Be.length;me<ce;me++)ye=Be[me],z?be&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ye.width,ye.height,te,Se,ye.data):t.texImage2D(n.TEXTURE_2D,me,Ee,ye.width,ye.height,0,te,Se,ye.data);E.generateMipmaps=!1}else z?(ge&&t.texStorage2D(n.TEXTURE_2D,Le,Ee,X.width,X.height),be&&pe(E,X,te,Se)):t.texImage2D(n.TEXTURE_2D,0,Ee,X.width,X.height,0,te,Se,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ee,Be[0].width,Be[0].height,X.depth);for(let me=0,ce=Be.length;me<ce;me++)if(ye=Be[me],E.format!==hn)if(te!==null)if(z){if(be)if(E.layerUpdates.size>0){const ze=bu(ye.width,ye.height,E.format,E.type);for(const We of E.layerUpdates){const ct=ye.data.subarray(We*ze/ye.data.BYTES_PER_ELEMENT,(We+1)*ze/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,We,ye.width,ye.height,1,te,ct)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ye.width,ye.height,X.depth,te,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Ee,ye.width,ye.height,X.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ye.width,ye.height,X.depth,te,Se,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Ee,ye.width,ye.height,X.depth,0,te,Se,ye.data)}else{z&&ge&&t.texStorage2D(n.TEXTURE_2D,Le,Ee,Be[0].width,Be[0].height);for(let me=0,ce=Be.length;me<ce;me++)ye=Be[me],E.format!==hn?te!==null?z?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,ye.width,ye.height,te,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Ee,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?be&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ye.width,ye.height,te,Se,ye.data):t.texImage2D(n.TEXTURE_2D,me,Ee,ye.width,ye.height,0,te,Se,ye.data)}else if(E.isDataArrayTexture)if(z){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ee,X.width,X.height,X.depth),be)if(E.layerUpdates.size>0){const me=bu(X.width,X.height,E.format,E.type);for(const ce of E.layerUpdates){const ze=X.data.subarray(ce*me/X.data.BYTES_PER_ELEMENT,(ce+1)*me/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,X.width,X.height,1,te,Se,ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,te,Se,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,X.width,X.height,X.depth,0,te,Se,X.data);else if(E.isData3DTexture)z?(ge&&t.texStorage3D(n.TEXTURE_3D,Le,Ee,X.width,X.height,X.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,te,Se,X.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,X.width,X.height,X.depth,0,te,Se,X.data);else if(E.isFramebufferTexture){if(ge)if(z)t.texStorage2D(n.TEXTURE_2D,Le,Ee,X.width,X.height);else{let me=X.width,ce=X.height;for(let ze=0;ze<Le;ze++)t.texImage2D(n.TEXTURE_2D,ze,Ee,me,ce,0,te,Se,null),me>>=1,ce>>=1}}else if(Be.length>0){if(z&&ge){const me=Ne(Be[0]);t.texStorage2D(n.TEXTURE_2D,Le,Ee,me.width,me.height)}for(let me=0,ce=Be.length;me<ce;me++)ye=Be[me],z?be&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,te,Se,ye):t.texImage2D(n.TEXTURE_2D,me,Ee,te,Se,ye);E.generateMipmaps=!1}else if(z){if(ge){const me=Ne(X);t.texStorage2D(n.TEXTURE_2D,Le,Ee,me.width,me.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,Se,X)}else t.texImage2D(n.TEXTURE_2D,0,Ee,te,Se,X);m(E)&&d(J),Ie.__version=ee.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Q(P,E,V){if(E.image.length!==6)return;const J=Te(P,E),fe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);const ee=i.get(fe);if(fe.version!==ee.__version||J===!0){t.activeTexture(n.TEXTURE0+V);const Ie=et.getPrimaries(et.workingColorSpace),Me=E.colorSpace===fi?null:et.getPrimaries(E.colorSpace),N=E.colorSpace===fi||Ie===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);const q=E.isCompressedTexture||E.image[0].isCompressedTexture,X=E.image[0]&&E.image[0].isDataTexture,te=[];for(let ce=0;ce<6;ce++)!q&&!X?te[ce]=x(E.image[ce],!0,r.maxCubemapSize):te[ce]=X?E.image[ce].image:E.image[ce],te[ce]=ke(E,te[ce]);const Se=te[0],Ee=s.convert(E.format,E.colorSpace),ye=s.convert(E.type),Be=b(E.internalFormat,Ee,ye,E.colorSpace),z=E.isVideoTexture!==!0,ge=ee.__version===void 0||J===!0,be=fe.dataReady;let Le=T(E,Se);he(n.TEXTURE_CUBE_MAP,E);let me;if(q){z&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Be,Se.width,Se.height);for(let ce=0;ce<6;ce++){me=te[ce].mipmaps;for(let ze=0;ze<me.length;ze++){const We=me[ze];E.format!==hn?Ee!==null?z?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,We.width,We.height,Ee,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,Be,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,We.width,We.height,Ee,ye,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,Be,We.width,We.height,0,Ee,ye,We.data)}}}else{if(me=E.mipmaps,z&&ge){me.length>0&&Le++;const ce=Ne(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Be,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(X){z?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,te[ce].width,te[ce].height,Ee,ye,te[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Be,te[ce].width,te[ce].height,0,Ee,ye,te[ce].data);for(let ze=0;ze<me.length;ze++){const ct=me[ze].image[ce].image;z?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,ct.width,ct.height,Ee,ye,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,Be,ct.width,ct.height,0,Ee,ye,ct.data)}}else{z?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ee,ye,te[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Be,Ee,ye,te[ce]);for(let ze=0;ze<me.length;ze++){const We=me[ze];z?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,Ee,ye,We.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,Be,Ee,ye,We.image[ce])}}}m(E)&&d(n.TEXTURE_CUBE_MAP),ee.__version=fe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function le(P,E,V,J,fe,ee){const Ie=s.convert(V.format,V.colorSpace),Me=s.convert(V.type),N=b(V.internalFormat,Ie,Me,V.colorSpace),q=i.get(E),X=i.get(V);if(X.__renderTarget=E,!q.__hasExternalTextures){const te=Math.max(1,E.width>>ee),Se=Math.max(1,E.height>>ee);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,ee,N,te,Se,E.depth,0,Ie,Me,null):t.texImage2D(fe,ee,N,te,Se,0,Ie,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),$(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,fe,X.__webglTexture,0,_e(E)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,fe,X.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(P,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const J=E.depthTexture,fe=J&&J.isDepthTexture?J.type:null,ee=y(E.stencilBuffer,fe),Ie=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=_e(E);$(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ee,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,P)}else{const J=E.textures;for(let fe=0;fe<J.length;fe++){const ee=J[fe],Ie=s.convert(ee.format,ee.colorSpace),Me=s.convert(ee.type),N=b(ee.internalFormat,Ie,Me,ee.colorSpace),q=_e(E);V&&$(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,q,N,E.width,E.height):$(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,q,N,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,N,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);const fe=J.__webglTexture,ee=_e(E);if(E.depthTexture.format===ss)$(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(E.depthTexture.format===as)$(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Pe(P){const E=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const fe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",fe)};J.addEventListener("dispose",fe),E.__depthDisposeCallback=fe}E.__boundDepthTexture=J}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const J=P.texture.mipmaps;J&&J.length>0?de(E.__webglFramebuffer[0],P):de(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),we(E.__webglDepthbuffer[J],P,!1);else{const fe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,ee)}}else{const J=P.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),we(E.__webglDepthbuffer,P,!1);else{const fe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(P,E,V){const J=i.get(P);E!==void 0&&le(J.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Pe(P)}function D(P){const E=P.texture,V=i.get(P),J=i.get(E);P.addEventListener("dispose",A);const fe=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Ie=fe.length>1;if(Ie||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,a.memory.textures++),ee){V.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Me]=[];for(let N=0;N<E.mipmaps.length;N++)V.__webglFramebuffer[Me][N]=n.createFramebuffer()}else V.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Me=0;Me<E.mipmaps.length;Me++)V.__webglFramebuffer[Me]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let Me=0,N=fe.length;Me<N;Me++){const q=i.get(fe[Me]);q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&$(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Me=0;Me<fe.length;Me++){const N=fe[Me];V.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Me]);const q=s.convert(N.format,N.colorSpace),X=s.convert(N.type),te=b(N.internalFormat,q,X,N.colorSpace,P.isXRRenderTarget===!0),Se=_e(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,V.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),we(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),he(n.TEXTURE_CUBE_MAP,E);for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0)for(let N=0;N<E.mipmaps.length;N++)le(V.__webglFramebuffer[Me][N],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,N);else le(V.__webglFramebuffer[Me],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(E)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let Me=0,N=fe.length;Me<N;Me++){const q=fe[Me],X=i.get(q);let te=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,X.__webglTexture),he(te,q),le(V.__webglFramebuffer,P,q,n.COLOR_ATTACHMENT0+Me,te,0),m(q)&&d(te)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,J.__webglTexture),he(Me,E),E.mipmaps&&E.mipmaps.length>0)for(let N=0;N<E.mipmaps.length;N++)le(V.__webglFramebuffer[N],P,E,n.COLOR_ATTACHMENT0,Me,N);else le(V.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,Me,0);m(E)&&d(Me),t.unbindTexture()}P.depthBuffer&&Pe(P)}function ae(P){const E=P.textures;for(let V=0,J=E.length;V<J;V++){const fe=E[V];if(m(fe)){const ee=_(P),Ie=i.get(fe).__webglTexture;t.bindTexture(ee,Ie),d(ee),t.unbindTexture()}}}const re=[],ne=[];function se(P){if(P.samples>0){if($(P)===!1){const E=P.textures,V=P.width,J=P.height;let fe=n.COLOR_BUFFER_BIT;const ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(P),Me=E.length>1;if(Me)for(let q=0;q<E.length;q++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const N=P.texture.mipmaps;N&&N.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let q=0;q<E.length;q++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[q]);const X=i.get(E[q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,fe,n.NEAREST),c===!0&&(re.length=0,ne.length=0,re.push(n.COLOR_ATTACHMENT0+q),P.depthBuffer&&P.resolveDepthBuffer===!1&&(re.push(ee),ne.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let q=0;q<E.length;q++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[q]);const X=i.get(E[q]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function _e(P){return Math.min(r.maxSamples,P.samples)}function $(P){const E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function oe(P){const E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function ke(P,E){const V=P.colorSpace,J=P.format,fe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==wr&&V!==fi&&(et.getTransfer(V)===at?(J!==hn||fe!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Ne(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=Ue,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=$}function C_(n,e){function t(i,r=fi){let s;const a=et.getTransfer(r);if(i===Un)return n.UNSIGNED_BYTE;if(i===nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return n.BYTE;if(i===bh)return n.SHORT;if(i===is)return n.UNSIGNED_SHORT;if(i===tc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===Ms)return n.HALF_FLOAT;if(i===Th)return n.ALPHA;if(i===wh)return n.RGB;if(i===hn)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===rc)return n.RED;if(i===sc)return n.RED_INTEGER;if(i===Ah)return n.RG;if(i===ac)return n.RG_INTEGER;if(i===oc)return n.RGBA_INTEGER;if(i===da||i===pa||i===ma||i===ga)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===il||i===rl||i===sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ol||i===ll)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===al||i===ol)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ll)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===ul||i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===Ml||i===yl||i===bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===El||i===Tl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sl)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Al||i===Rl||i===Cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`;class D_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Vh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new kn({vertexShader:P_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I_ extends Lr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,h=null,u=null,l=null,f=null,p=null,v=null;const x=typeof XRWebGLBinding<"u",m=new D_,d={},_=t.getContextAttributes();let b=null,y=null;const T=[],w=[],A=new ve;let C=null;const g=new $t;g.viewport=new dt;const M=new $t;M.viewport=new dt;const S=[g,M],L=new Q0;let F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=T[G];return Q===void 0&&(Q=new vo,T[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=T[G];return Q===void 0&&(Q=new vo,T[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=T[G];return Q===void 0&&(Q=new vo,T[G]=Q),Q.getHandSpace()};function I(G){const Q=w.indexOf(G.inputSource);if(Q===-1)return;const le=T[Q];le!==void 0&&(le.update(G.inputSource,G.frame,h||a),le.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Y);for(let G=0;G<T.length;G++){const Q=w[G];Q!==null&&(w[G]=null,T[G].disconnect(Q))}F=null,O=null,m.reset();for(const G in d)delete d[G];e.setRenderTarget(b),p=null,f=null,l=null,r=null,y=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return l===null&&x&&(l=new XRWebGLBinding(r,t)),l},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,we=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?as:ss,we=_.stencil?rs:Bi);const Pe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};l=this.getBinding(),f=l.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Hi(f.textureWidth,f.textureHeight,{format:hn,type:Un,depthTexture:new Hh(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Hi(p.framebufferWidth,p.framebufferHeight,{format:hn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(G){for(let Q=0;Q<G.removed.length;Q++){const le=G.removed[Q],we=w.indexOf(le);we>=0&&(w[we]=null,T[we].disconnect(le))}for(let Q=0;Q<G.added.length;Q++){const le=G.added[Q];let we=w.indexOf(le);if(we===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=w.length){w.push(le),we=Pe;break}else if(w[Pe]===null){w[Pe]=le,we=Pe;break}if(we===-1)break}const de=T[we];de&&de.connect(le)}}const B=new U,ie=new U;function ue(G,Q,le){B.setFromMatrixPosition(Q.matrixWorld),ie.setFromMatrixPosition(le.matrixWorld);const we=B.distanceTo(ie),de=Q.projectionMatrix.elements,Pe=le.projectionMatrix.elements,Ue=de[14]/(de[10]-1),D=de[14]/(de[10]+1),ae=(de[9]+1)/de[5],re=(de[9]-1)/de[5],ne=(de[8]-1)/de[0],se=(Pe[8]+1)/Pe[0],_e=Ue*ne,$=Ue*se,oe=we/(-ne+se),ke=oe*-ne;if(Q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ke),G.translateZ(oe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),de[10]===-1)G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ne=Ue+oe,P=D+oe,E=_e-ke,V=$+(we-ke),J=ae*D/P*Ne,fe=re*D/P*Ne;G.projectionMatrix.makePerspective(E,V,J,fe,Ne,P),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function K(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let Q=G.near,le=G.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(le=m.depthFar)),L.near=M.near=g.near=Q,L.far=M.far=g.far=le,(F!==L.near||O!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,O=L.far),L.layers.mask=G.layers.mask|6,g.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;const we=G.parent,de=L.cameras;K(L,we);for(let Pe=0;Pe<de.length;Pe++)K(de[Pe],we);de.length===2?ue(L,g,M):L.projectionMatrix.copy(g.projectionMatrix),he(G,L,we)};function he(G,Q,le){le===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ls*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(G){return d[G]};let Te=null;function Re(G,Q){if(u=Q.getViewerPose(h||a),v=Q,u!==null){const le=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let we=!1;le.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let D=0;D<le.length;D++){const ae=le[D];let re=null;if(p!==null)re=p.getViewport(ae);else{const se=l.getViewSubImage(f,ae);re=se.viewport,D===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let ne=S[D];ne===void 0&&(ne=new $t,ne.layers.enable(D),ne.viewport=new dt,S[D]=ne),ne.matrix.fromArray(ae.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ae.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),D===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(ne)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){l=i.getBinding();const D=l.getDepthInformation(le[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),l=i.getBinding();for(let D=0;D<le.length;D++){const ae=le[D].camera;if(ae){let re=d[ae];re||(re=new Vh,d[ae]=re);const ne=l.getCameraImage(ae);re.sourceTexture=ne}}}}for(let le=0;le<T.length;le++){const we=w[le],de=T[le];we!==null&&de!==void 0&&de.update(we,Q,h||a)}Te&&Te(G,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),v=null}const pe=new Qh;pe.setAnimationLoop(Re),this.setAnimationLoop=function(G){Te=G},this.dispose=function(){}}}const Pi=new Nn,U_=new rt;function N_(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Nh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,_,b,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),l(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(s(m,d),v(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,_,b):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=e.get(d),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,Pi.copy(y),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(Pi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function l(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function k_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){const y=b.program;i.uniformBlockBinding(_,y)}function h(_,b){let y=r[_.id];y===void 0&&(v(_),y=u(_),r[_.id]=y,_.addEventListener("dispose",m));const T=b.program;i.updateUBOMapping(_,T);const w=e.render.frame;s[_.id]!==w&&(f(_),s[_.id]=w)}function u(_){const b=l();_.__bindingPointIndex=b;const y=n.createBuffer(),T=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function l(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const b=r[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,A=y.length;w<A;w++){const C=Array.isArray(y[w])?y[w]:[y[w]];for(let g=0,M=C.length;g<M;g++){const S=C[g];if(p(S,w,g,T)===!0){const L=S.__offset,F=Array.isArray(S.value)?S.value:[S.value];let O=0;for(let I=0;I<F.length;I++){const k=F[I],Y=x(k);typeof k=="number"||typeof k=="boolean"?(S.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,L+O,S.__data)):k.isMatrix3?(S.__data[0]=k.elements[0],S.__data[1]=k.elements[1],S.__data[2]=k.elements[2],S.__data[3]=0,S.__data[4]=k.elements[3],S.__data[5]=k.elements[4],S.__data[6]=k.elements[5],S.__data[7]=0,S.__data[8]=k.elements[6],S.__data[9]=k.elements[7],S.__data[10]=k.elements[8],S.__data[11]=0):(k.toArray(S.__data,O),O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,b,y,T){const w=_.value,A=b+"_"+y;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const C=T[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function v(_){const b=_.uniforms;let y=0;const T=16;for(let A=0,C=b.length;A<C;A++){const g=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,S=g.length;M<S;M++){const L=g[M],F=Array.isArray(L.value)?L.value:[L.value];for(let O=0,I=F.length;O<I;O++){const k=F[O],Y=x(k),B=y%T,ie=B%Y.boundary,ue=B+ie;y+=ie,ue!==0&&T-ue<Y.storage&&(y+=T-ue),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=Y.storage}}}const w=y%T;return w>0&&(y+=T-w),_.__size=y,_.__cache={},this}function x(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(const _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:c,update:h,dispose:d}}class sf{constructor(e={}){const{canvas:t=Up(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let T=!1;this._outputColorSpace=jt;let w=0,A=0,C=null,g=-1,M=null;const S=new dt,L=new dt;let F=null;const O=new Xe(0);let I=0,k=t.width,Y=t.height,B=1,ie=null,ue=null;const K=new dt(0,0,k,Y),he=new dt(0,0,k,Y);let Te=!1;const Re=new dc;let pe=!1,G=!1;const Q=new rt,le=new U,we=new dt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function Ue(){return C===null?B:1}let D=i;function ae(R,H){return t.getContext(R,H)}try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ec}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",me,!1),D===null){const H="webgl2";if(D=ae(H,R),D===null)throw ae(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,ne,se,_e,$,oe,ke,Ne,P,E,V,J,fe,ee,Ie,Me,N,q,X,te,Se,Ee,ye,Be;function z(){re=new Yv(D),re.init(),Ee=new C_(D,re),ne=new Bv(D,re,e,Ee),se=new A_(D,re),ne.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),_e=new Zv(D),$=new p_,oe=new R_(D,re,se,$,ne,Ee,_e),ke=new Vv(y),Ne=new Xv(y),P=new nm(D),ye=new zv(D,P),E=new Kv(D,P,_e,ye),V=new Jv(D,E,P,_e),X=new jv(D,ne,oe),Me=new Hv($),J=new d_(y,ke,Ne,re,ne,ye,Me),fe=new N_(y,$),ee=new g_,Ie=new b_(re),q=new Fv(y,ke,Ne,se,V,p,c),N=new T_(y,V,ne),Be=new k_(D,_e,ne,se),te=new Ov(D,re,_e),Se=new qv(D,re,_e),_e.programs=J.programs,y.capabilities=ne,y.extensions=re,y.properties=$,y.renderLists=ee,y.shadowMap=N,y.state=se,y.info=_e}z();const ge=new I_(y,D);this.xr=ge,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(k,Y,!1))},this.getSize=function(R){return R.set(k,Y)},this.setSize=function(R,H,Z=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,Y=H,t.width=Math.floor(R*B),t.height=Math.floor(H*B),Z===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(k*B,Y*B).floor()},this.setDrawingBufferSize=function(R,H,Z){k=R,Y=H,B=Z,t.width=Math.floor(R*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,H,Z,j){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,H,Z,j),se.viewport(S.copy(K).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(he)},this.setScissor=function(R,H,Z,j){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,H,Z,j),se.scissor(L.copy(he).multiplyScalar(B).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(R){se.setScissorTest(Te=R)},this.setOpaqueSort=function(R){ie=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,Z=!0){let j=0;if(R){let W=!1;if(C!==null){const xe=C.texture.format;W=xe===oc||xe===ac||xe===sc}if(W){const xe=C.texture.type,Ce=xe===Un||xe===Bi||xe===is||xe===rs||xe===nc||xe===ic,Fe=q.getClearColor(),De=q.getClearAlpha(),Ve=Fe.r,Ge=Fe.g,Oe=Fe.b;Ce?(v[0]=Ve,v[1]=Ge,v[2]=Oe,v[3]=De,D.clearBufferuiv(D.COLOR,0,v)):(x[0]=Ve,x[1]=Ge,x[2]=Oe,x[3]=De,D.clearBufferiv(D.COLOR,0,x))}else j|=D.COLOR_BUFFER_BIT}H&&(j|=D.DEPTH_BUFFER_BIT),Z&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",me,!1),q.dispose(),ee.dispose(),Ie.dispose(),$.dispose(),ke.dispose(),Ne.dispose(),V.dispose(),ye.dispose(),Be.dispose(),J.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",En),ge.removeEventListener("sessionend",wc),Si.stop()};function be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=_e.autoReset,H=N.enabled,Z=N.autoUpdate,j=N.needsUpdate,W=N.type;z(),_e.autoReset=R,N.enabled=H,N.autoUpdate=Z,N.needsUpdate=j,N.type=W}function me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){const H=R.target;H.removeEventListener("dispose",ce),ze(H)}function ze(R){We(R),$.remove(R)}function We(R){const H=$.get(R).programs;H!==void 0&&(H.forEach(function(Z){J.releaseProgram(Z)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Z,j,W,xe){H===null&&(H=de);const Ce=W.isMesh&&W.matrixWorld.determinant()<0,Fe=_f(R,H,Z,j,W);se.setMaterial(j,Ce);let De=Z.index,Ve=1;if(j.wireframe===!0){if(De=E.getWireframeAttribute(Z),De===void 0)return;Ve=2}const Ge=Z.drawRange,Oe=Z.attributes.position;let Ze=Ge.start*Ve,st=(Ge.start+Ge.count)*Ve;xe!==null&&(Ze=Math.max(Ze,xe.start*Ve),st=Math.min(st,(xe.start+xe.count)*Ve)),De!==null?(Ze=Math.max(Ze,0),st=Math.min(st,De.count)):Oe!=null&&(Ze=Math.max(Ze,0),st=Math.min(st,Oe.count));const _t=st-Ze;if(_t<0||_t===1/0)return;ye.setup(W,j,Fe,Z,De);let ut,lt=te;if(De!==null&&(ut=P.get(De),lt=Se,lt.setIndex(ut)),W.isMesh)j.wireframe===!0?(se.setLineWidth(j.wireframeLinewidth*Ue()),lt.setMode(D.LINES)):lt.setMode(D.TRIANGLES);else if(W.isLine){let He=j.linewidth;He===void 0&&(He=1),se.setLineWidth(He*Ue()),W.isLineSegments?lt.setMode(D.LINES):W.isLineLoop?lt.setMode(D.LINE_LOOP):lt.setMode(D.LINE_STRIP)}else W.isPoints?lt.setMode(D.POINTS):W.isSprite&&lt.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const He=W._multiDrawStarts,mt=W._multiDrawCounts,Qe=W._multiDrawCount,Yt=De?P.get(De).bytesPerElement:1,Wi=$.get(j).currentProgram.getUniforms();for(let Kt=0;Kt<Qe;Kt++)Wi.setValue(D,"_gl_DrawID",Kt),lt.render(He[Kt]/Yt,mt[Kt])}else if(W.isInstancedMesh)lt.renderInstances(Ze,_t,W.count);else if(Z.isInstancedBufferGeometry){const He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,mt=Math.min(Z.instanceCount,He);lt.renderInstances(Ze,_t,mt)}else lt.render(Ze,_t)};function ct(R,H,Z){R.transparent===!0&&R.side===Vt&&R.forceSinglePass===!1?(R.side=Xt,R.needsUpdate=!0,ws(R,H,Z),R.side=yi,R.needsUpdate=!0,ws(R,H,Z),R.side=Vt):ws(R,H,Z)}this.compile=function(R,H,Z=null){Z===null&&(Z=R),d=Ie.get(Z),d.init(H),b.push(d),Z.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),R!==Z&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();const j=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const xe=W.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){const Fe=xe[Ce];ct(Fe,Z,W),j.add(Fe)}else ct(xe,Z,W),j.add(xe)}),d=b.pop(),j},this.compileAsync=function(R,H,Z=null){const j=this.compile(R,H,Z);return new Promise(W=>{function xe(){if(j.forEach(function(Ce){$.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){W(R);return}setTimeout(xe,10)}re.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let nt=null;function zn(R){nt&&nt(R)}function En(){Si.stop()}function wc(){Si.start()}const Si=new Qh;Si.setAnimationLoop(zn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(R){nt=R,ge.setAnimationLoop(R),R===null?Si.stop():Si.start()},ge.addEventListener("sessionstart",En),ge.addEventListener("sessionend",wc),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(H),H=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,C),d=Ie.get(R,b.length),d.init(H),b.push(d),Q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Re.setFromProjectionMatrix(Q,Rn,H.reversedDepth),G=this.localClippingEnabled,pe=Me.init(this.clippingPlanes,G),m=ee.get(R,_.length),m.init(),_.push(m),ge.enabled===!0&&ge.isPresenting===!0){const xe=y.xr.getDepthSensingMesh();xe!==null&&Xa(xe,H,-1/0,y.sortObjects)}Xa(R,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ie,ue),Pe=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Pe&&q.addToRenderList(m,R),this.info.render.frame++,pe===!0&&Me.beginShadows();const Z=d.state.shadowsArray;N.render(Z,R,H),pe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,W=m.transmissive;if(d.setupLights(),H.isArrayCamera){const xe=H.cameras;if(W.length>0)for(let Ce=0,Fe=xe.length;Ce<Fe;Ce++){const De=xe[Ce];Rc(j,W,R,De)}Pe&&q.render(R);for(let Ce=0,Fe=xe.length;Ce<Fe;Ce++){const De=xe[Ce];Ac(m,R,De,De.viewport)}}else W.length>0&&Rc(j,W,R,H),Pe&&q.render(R),Ac(m,R,H);C!==null&&A===0&&(oe.updateMultisampleRenderTarget(C),oe.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,H),ye.resetDefaultState(),g=-1,M=null,b.pop(),b.length>0?(d=b[b.length-1],pe===!0&&Me.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Xa(R,H,Z,j){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Re.intersectsSprite(R)){j&&we.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Q);const Ce=V.update(R),Fe=R.material;Fe.visible&&m.push(R,Ce,Fe,Z,we.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Re.intersectsObject(R))){const Ce=V.update(R),Fe=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),we.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),we.copy(Ce.boundingSphere.center)),we.applyMatrix4(R.matrixWorld).applyMatrix4(Q)),Array.isArray(Fe)){const De=Ce.groups;for(let Ve=0,Ge=De.length;Ve<Ge;Ve++){const Oe=De[Ve],Ze=Fe[Oe.materialIndex];Ze&&Ze.visible&&m.push(R,Ce,Ze,Z,we.z,Oe)}}else Fe.visible&&m.push(R,Ce,Fe,Z,we.z,null)}}const xe=R.children;for(let Ce=0,Fe=xe.length;Ce<Fe;Ce++)Xa(xe[Ce],H,Z,j)}function Ac(R,H,Z,j){const W=R.opaque,xe=R.transmissive,Ce=R.transparent;d.setupLightsView(Z),pe===!0&&Me.setGlobalState(y.clippingPlanes,Z),j&&se.viewport(S.copy(j)),W.length>0&&Ts(W,H,Z),xe.length>0&&Ts(xe,H,Z),Ce.length>0&&Ts(Ce,H,Z),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Rc(R,H,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new Hi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ms:Un,minFilter:Fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const xe=d.state.transmissionRenderTarget[j.id],Ce=j.viewport||S;xe.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);const Fe=y.getRenderTarget(),De=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(xe),y.getClearColor(O),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),Pe&&q.render(Z);const Ge=y.toneMapping;y.toneMapping=vi;const Oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),pe===!0&&Me.setGlobalState(y.clippingPlanes,j),Ts(R,Z,j),oe.updateMultisampleRenderTarget(xe),oe.updateRenderTargetMipmap(xe),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let st=0,_t=H.length;st<_t;st++){const ut=H[st],lt=ut.object,He=ut.geometry,mt=ut.material,Qe=ut.group;if(mt.side===Vt&&lt.layers.test(j.layers)){const Yt=mt.side;mt.side=Xt,mt.needsUpdate=!0,Cc(lt,Z,j,He,mt,Qe),mt.side=Yt,mt.needsUpdate=!0,Ze=!0}}Ze===!0&&(oe.updateMultisampleRenderTarget(xe),oe.updateRenderTargetMipmap(xe))}y.setRenderTarget(Fe,De,Ve),y.setClearColor(O,I),Oe!==void 0&&(j.viewport=Oe),y.toneMapping=Ge}function Ts(R,H,Z){const j=H.isScene===!0?H.overrideMaterial:null;for(let W=0,xe=R.length;W<xe;W++){const Ce=R[W],Fe=Ce.object,De=Ce.geometry,Ve=Ce.group;let Ge=Ce.material;Ge.allowOverride===!0&&j!==null&&(Ge=j),Fe.layers.test(Z.layers)&&Cc(Fe,H,Z,De,Ge,Ve)}}function Cc(R,H,Z,j,W,xe){R.onBeforeRender(y,H,Z,j,W,xe),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(y,H,Z,j,R,xe),W.transparent===!0&&W.side===Vt&&W.forceSinglePass===!1?(W.side=Xt,W.needsUpdate=!0,y.renderBufferDirect(Z,H,j,W,R,xe),W.side=yi,W.needsUpdate=!0,y.renderBufferDirect(Z,H,j,W,R,xe),W.side=Vt):y.renderBufferDirect(Z,H,j,W,R,xe),R.onAfterRender(y,H,Z,j,W,xe)}function ws(R,H,Z){H.isScene!==!0&&(H=de);const j=$.get(R),W=d.state.lights,xe=d.state.shadowsArray,Ce=W.state.version,Fe=J.getParameters(R,W.state,xe,H,Z),De=J.getProgramCacheKey(Fe);let Ve=j.programs;j.environment=R.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(R.isMeshStandardMaterial?Ne:ke).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",ce),Ve=new Map,j.programs=Ve);let Ge=Ve.get(De);if(Ge!==void 0){if(j.currentProgram===Ge&&j.lightsStateVersion===Ce)return Lc(R,Fe),Ge}else Fe.uniforms=J.getUniforms(R),R.onBeforeCompile(Fe,y),Ge=J.acquireProgram(Fe,De),Ve.set(De,Ge),j.uniforms=Fe.uniforms;const Oe=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=Me.uniform),Lc(R,Fe),j.needsLights=Mf(R),j.lightsStateVersion=Ce,j.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.directionalShadowMap.value=W.state.directionalShadowMap,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotShadowMap.value=W.state.spotShadowMap,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMap.value=W.state.pointShadowMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Ge,j.uniformsList=null,Ge}function Pc(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=va.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Lc(R,H){const Z=$.get(R);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function _f(R,H,Z,j,W){H.isScene!==!0&&(H=de),oe.resetTextureUnits();const xe=H.fog,Ce=j.isMeshStandardMaterial?H.environment:null,Fe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:wr,De=(j.isMeshStandardMaterial?Ne:ke).get(j.envMap||Ce),Ve=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ge=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!Z.morphAttributes.position,Ze=!!Z.morphAttributes.normal,st=!!Z.morphAttributes.color;let _t=vi;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_t=y.toneMapping);const ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,lt=ut!==void 0?ut.length:0,He=$.get(j),mt=d.state.lights;if(pe===!0&&(G===!0||R!==M)){const zt=R===M&&j.id===g;Me.setState(j,R,zt)}let Qe=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==mt.state.version||He.outputColorSpace!==Fe||W.isBatchedMesh&&He.batching===!1||!W.isBatchedMesh&&He.batching===!0||W.isBatchedMesh&&He.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&He.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&He.instancing===!1||!W.isInstancedMesh&&He.instancing===!0||W.isSkinnedMesh&&He.skinning===!1||!W.isSkinnedMesh&&He.skinning===!0||W.isInstancedMesh&&He.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&He.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&He.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&He.instancingMorph===!1&&W.morphTexture!==null||He.envMap!==De||j.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Me.numPlanes||He.numIntersection!==Me.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==Ge||He.morphTargets!==Oe||He.morphNormals!==Ze||He.morphColors!==st||He.toneMapping!==_t||He.morphTargetsCount!==lt)&&(Qe=!0):(Qe=!0,He.__version=j.version);let Yt=He.currentProgram;Qe===!0&&(Yt=ws(j,H,W));let Wi=!1,Kt=!1,Nr=!1;const gt=Yt.getUniforms(),an=He.uniforms;if(se.useProgram(Yt.program)&&(Wi=!0,Kt=!0,Nr=!0),j.id!==g&&(g=j.id,Kt=!0),Wi||M!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(D,"projectionMatrix",R.projectionMatrix),gt.setValue(D,"viewMatrix",R.matrixWorldInverse);const Gt=gt.map.cameraPosition;Gt!==void 0&&Gt.setValue(D,le.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&gt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Kt=!0,Nr=!0)}if(W.isSkinnedMesh){gt.setOptional(D,W,"bindMatrix"),gt.setOptional(D,W,"bindMatrixInverse");const zt=W.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),gt.setValue(D,"boneTexture",zt.boneTexture,oe))}W.isBatchedMesh&&(gt.setOptional(D,W,"batchingTexture"),gt.setValue(D,"batchingTexture",W._matricesTexture,oe),gt.setOptional(D,W,"batchingIdTexture"),gt.setValue(D,"batchingIdTexture",W._indirectTexture,oe),gt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(D,"batchingColorTexture",W._colorsTexture,oe));const on=Z.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&X.update(W,Z,Yt),(Kt||He.receiveShadow!==W.receiveShadow)&&(He.receiveShadow=W.receiveShadow,gt.setValue(D,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(an.envMap.value=De,an.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(an.envMapIntensity.value=H.environmentIntensity),Kt&&(gt.setValue(D,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&xf(an,Nr),xe&&j.fog===!0&&fe.refreshFogUniforms(an,xe),fe.refreshMaterialUniforms(an,j,B,Y,d.state.transmissionRenderTarget[R.id]),va.upload(D,Pc(He),an,oe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(va.upload(D,Pc(He),an,oe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&gt.setValue(D,"center",W.center),gt.setValue(D,"modelViewMatrix",W.modelViewMatrix),gt.setValue(D,"normalMatrix",W.normalMatrix),gt.setValue(D,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const zt=j.uniformsGroups;for(let Gt=0,Ya=zt.length;Gt<Ya;Gt++){const Ei=zt[Gt];Be.update(Ei,Yt),Be.bind(Ei,Yt)}}return Yt}function xf(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Mf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,Z){const j=$.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$.get(R.texture).__webglTexture=H,$.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const Z=$.get(R);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};const yf=D.createFramebuffer();this.setRenderTarget=function(R,H=0,Z=0){C=R,w=H,A=Z;let j=!0,W=null,xe=!1,Ce=!1;if(R){const De=$.get(R);if(De.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(De.__webglFramebuffer===void 0)oe.setupRenderTarget(R);else if(De.__hasExternalTextures)oe.rebindTextures(R,$.get(R.texture).__webglTexture,$.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Oe=R.depthTexture;if(De.__boundDepthTexture!==Oe){if(Oe!==null&&$.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(R)}}const Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);const Ge=$.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[H])?W=Ge[H][Z]:W=Ge[H],xe=!0):R.samples>0&&oe.useMultisampledRTT(R)===!1?W=$.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?W=Ge[Z]:W=Ge,S.copy(R.viewport),L.copy(R.scissor),F=R.scissorTest}else S.copy(K).multiplyScalar(B).floor(),L.copy(he).multiplyScalar(B).floor(),F=Te;if(Z!==0&&(W=yf),se.bindFramebuffer(D.FRAMEBUFFER,W)&&j&&se.drawBuffers(R,W),se.viewport(S),se.scissor(L),se.setScissorTest(F),xe){const De=$.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,De.__webglTexture,Z)}else if(Ce){const De=H;for(let Ve=0;Ve<R.textures.length;Ve++){const Ge=$.get(R.textures[Ve]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,Z,De)}}else if(R!==null&&Z!==0){const De=$.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,Z)}g=-1},this.readRenderTargetPixels=function(R,H,Z,j,W,xe,Ce,Fe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){se.bindFramebuffer(D.FRAMEBUFFER,De);try{const Ve=R.textures[Fe],Ge=Ve.format,Oe=Ve.type;if(!ne.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-j&&Z>=0&&Z<=R.height-W&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe),D.readPixels(H,Z,j,W,Ee.convert(Ge),Ee.convert(Oe),xe))}finally{const Ve=C!==null?$.get(C).__webglFramebuffer:null;se.bindFramebuffer(D.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,H,Z,j,W,xe,Ce,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(H>=0&&H<=R.width-j&&Z>=0&&Z<=R.height-W){se.bindFramebuffer(D.FRAMEBUFFER,De);const Ve=R.textures[Fe],Ge=Ve.format,Oe=Ve.type;if(!ne.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe),D.readPixels(H,Z,j,W,Ee.convert(Ge),Ee.convert(Oe),0);const st=C!==null?$.get(C).__webglFramebuffer:null;se.bindFramebuffer(D.FRAMEBUFFER,st);const _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Np(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.deleteBuffer(Ze),D.deleteSync(_t),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,Z=0){const j=Math.pow(2,-Z),W=Math.floor(R.image.width*j),xe=Math.floor(R.image.height*j),Ce=H!==null?H.x:0,Fe=H!==null?H.y:0;oe.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Ce,Fe,W,xe),se.unbindTexture()};const bf=D.createFramebuffer(),Sf=D.createFramebuffer();this.copyTextureToTexture=function(R,H,Z=null,j=null,W=0,xe=null){xe===null&&(W!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=W,W=0):xe=0);let Ce,Fe,De,Ve,Ge,Oe,Ze,st,_t;const ut=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(Z!==null)Ce=Z.max.x-Z.min.x,Fe=Z.max.y-Z.min.y,De=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,Ge=Z.min.y,Oe=Z.isBox3?Z.min.z:0;else{const on=Math.pow(2,-W);Ce=Math.floor(ut.width*on),Fe=Math.floor(ut.height*on),R.isDataArrayTexture?De=ut.depth:R.isData3DTexture?De=Math.floor(ut.depth*on):De=1,Ve=0,Ge=0,Oe=0}j!==null?(Ze=j.x,st=j.y,_t=j.z):(Ze=0,st=0,_t=0);const lt=Ee.convert(H.format),He=Ee.convert(H.type);let mt;H.isData3DTexture?(oe.setTexture3D(H,0),mt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(oe.setTexture2DArray(H,0),mt=D.TEXTURE_2D_ARRAY):(oe.setTexture2D(H,0),mt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const Qe=D.getParameter(D.UNPACK_ROW_LENGTH),Yt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=D.getParameter(D.UNPACK_SKIP_PIXELS),Kt=D.getParameter(D.UNPACK_SKIP_ROWS),Nr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ut.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);const gt=R.isDataArrayTexture||R.isData3DTexture,an=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const on=$.get(R),zt=$.get(H),Gt=$.get(on.__renderTarget),Ya=$.get(zt.__renderTarget);se.bindFramebuffer(D.READ_FRAMEBUFFER,Gt.__webglFramebuffer),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let Ei=0;Ei<De;Ei++)gt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$.get(R).__webglTexture,W,Oe+Ei),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$.get(H).__webglTexture,xe,_t+Ei)),D.blitFramebuffer(Ve,Ge,Ce,Fe,Ze,st,Ce,Fe,D.DEPTH_BUFFER_BIT,D.NEAREST);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||$.has(R)){const on=$.get(R),zt=$.get(H);se.bindFramebuffer(D.READ_FRAMEBUFFER,bf),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sf);for(let Gt=0;Gt<De;Gt++)gt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,W,Oe+Gt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,W),an?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zt.__webglTexture,xe,_t+Gt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,zt.__webglTexture,xe),W!==0?D.blitFramebuffer(Ve,Ge,Ce,Fe,Ze,st,Ce,Fe,D.COLOR_BUFFER_BIT,D.NEAREST):an?D.copyTexSubImage3D(mt,xe,Ze,st,_t+Gt,Ve,Ge,Ce,Fe):D.copyTexSubImage2D(mt,xe,Ze,st,Ve,Ge,Ce,Fe);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else an?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(mt,xe,Ze,st,_t,Ce,Fe,De,lt,He,ut.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(mt,xe,Ze,st,_t,Ce,Fe,De,lt,ut.data):D.texSubImage3D(mt,xe,Ze,st,_t,Ce,Fe,De,lt,He,ut):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,Ze,st,Ce,Fe,lt,He,ut.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,Ze,st,ut.width,ut.height,lt,ut.data):D.texSubImage2D(D.TEXTURE_2D,xe,Ze,st,Ce,Fe,lt,He,ut);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Yt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nr),xe===0&&H.generateMipmaps&&D.generateMipmap(mt),se.unbindTexture()},this.initRenderTarget=function(R){$.get(R).__webglFramebuffer===void 0&&oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?oe.setTextureCube(R,0):R.isData3DTexture?oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?oe.setTexture2DArray(R,0):oe.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function F_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,c=new pt;let h=0;for(let u=0;u<n.length;++u){const l=n[u];let f=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in l.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(l.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in l.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(l.morphAttributes[p])}if(e){let p;if(t)p=l.index.count;else if(l.attributes.position!==void 0)p=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,p,u),h+=p}}if(t){let u=0;const l=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let v=0;v<p.count;++v)l.push(p.getX(v)+u);u+=n[f].attributes.position.count}c.setIndex(l)}for(const u in s){const l=Xu(s[u]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,l)}for(const u in a){const l=a[u][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<l;++f){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);const v=Xu(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function Xu(n){let e,t,i,r=-1,s=0;for(let h=0;h<n.length;++h){const u=n[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Ct(a,t,i);let c=0;for(let h=0;h<n.length;++h){const u=n[h];if(u.isInterleavedBufferAttribute){const l=c/t;for(let f=0,p=u.count;f<p;f++)for(let v=0;v<t;v++){const x=u.getComponent(f,v);o.setComponent(f+l,v,x)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}const _a=Math.PI,Tn=2*_a,aa=new Map,Do=new Map;function z_(n){n.vertexShader=`varying vec3 partPos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
partPos = position;`),n.fragmentShader=`varying vec3 partPos;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    float lathe=length(partPos.xz)*148.0 + partPos.y*81.0;
    float fine=sin(lathe)*(1.0-smoothstep(.45,2.6,fwidth(lathe)));
    float grain=.013+.032*smoothstep(.55,.88,metalness);
    roughnessFactor = clamp(roughnessFactor+fine*grain,.13,1.);
    diffuseColor.rgb *= 1.0 + .031*fine;
  `)}function fn(n,e=.72,t=.27,i=0){const r=[n,e,t,i].join();return aa.has(r)||(aa.set(r,new ps({color:n,metalness:e,roughness:t,emissive:n,emissiveIntensity:i})),aa.get(r).onBeforeCompile=z_),aa.get(r)}const Xn=fn(11845582,.91,.24),li=fn(15199730,.95,.18),Wt=fn(6910592,.92,.31),Mt=fn(2699065,.78,.265),Wn=fn(1448227,.48,.32),xt=fn(329227,.38,.43),Yn=fn(14979125,.78,.26),ci=fn(14869478,.36,.23);function af(n,e){e.toneMapping=xh,e.toneMappingExposure=1.08;const t=512,i=256,r=new Float32Array(t*i*4);for(let c=0;c<i;c++)for(let h=0;h<t;h++){const u=h/t,l=c/i,f=(h+c*t)*4;let p=.035+.18*l+.37*Math.pow(l,6);l>.53&&l<.89&&(u>.045&&u<.11||u>.47&&u<.61||u>.765&&u<.81)&&(p=3.5),l>.73&&l<.82&&u>.15&&u<.38&&(p=5),l>.3&&l<.47&&(u>.8||u<.21)&&(p=1.7),l>.44&&l<.5&&u>.28&&u<.74&&(p=1.8),l>.89&&(p=1.12),l<.15&&(p=.07);const v=Math.max(0,1-Math.abs(u-.712)*67)*Math.max(0,1-Math.abs(l-.58)*3.7),x=Math.max(0,1-Math.abs(u-.24)*49)*Math.max(0,1-Math.abs(l-.57)*4.8);r.set([p*.92+v*2+x*4,p*.98+v*3.1+x*2.4,p*1.12+v*5+x,1],f)}const s=new fc(r,t,i,hn,yn);s.mapping=Ea,s.needsUpdate=!0;const a=new kl(e);n.environment=a.fromEquirectangular(s).texture,s.dispose(),a.dispose(),n.environmentIntensity=.72;const o=(c,h,u)=>{let l=new J0(h,u);l.position.set(...c),n.add(l)};o([-3,6,4],16774629,1.76),o([2,2,-3],11194367,2.62),o([-4,-2,-2],16738844,1.18),n.add(new q0(15265023,9987139,.43))}function O_(n,e){const t=n+"-"+e;if(Do.has(t))return Do.get(t);const i=new Map;function r(u,l,f=0,p=0,v=0,x=0){const m=u.index?u.toNonIndexed():u;m.translate(f,p,v).rotateY(x),i.has(l)||i.set(l,[]),i.get(l).push(m)}function s(u,l,f,p,v=u,x=80,m=0,d=0,_=0){r(new Ir(v,u,f-l,x),p,m,(l+f)*.5,d,_)}function a(u,l,f,p,v=80){r(new Mc(u,l,6,v).rotateX(_a/2),p,0,f)}function o(u,l,f,p,v,x=0,m=0){let d=new Yh(u.map(([b,y])=>new ve(b,-y))),_=new vc(d,{depth:f,bevelThickness:p,bevelSize:p,bevelSegments:1,curveSegments:4});_.rotateX(-_a/2),m&&_.applyMatrix4(new rt().makeShear(m,0,0,0,0,0)).computeVertexNormals(),r(_,v,0,l,0,x)}function c(u,l,f,p,v=.084){s(v*1.2,f-.02,f+.008,xt,v*1.2,12,u,l,p),s(v,f+.009,f+.042,Xn,v*.94,8,u,l,p),s(v*.58,f+.042,f+.044,xt,v*.58,6,u,l,p)}if(e>=(n===0?8:5)){const u=e===(n===0?9:6),l=u?10:6,f=u?Yn:ci;for(let p=0;p<l;p++){const v=p*Tn/l;n===0?(o([[1.1,-.15],[1.94,-.25],[2.41,.13],[1.65,.18]],.68,.1,.035,f,v),o([[1.28,-.066],[1.88,-.15],[2.26,.081],[1.72,.094]],.81,.05,.018,p%2?"glow":"paint",v),c(1.46,0,.87,v)):n===1?(s(.21,-.12,.135,u?Mt:Wn,.16,6,1.7,0,v),c(1.7,0,.14,v,.12)):n===2?(o([[1.33,-.29],[1.66,-.29],[1.84,.04],[1.61,.34],[1.33,.25]],-.54,.34,.043,"paint",v),s(.09,-.2,-.144,f,.12,6,1.61,0,v)):n===3?r(new Qt(.095,.54,.135).rotateX(.34),f,.85,-.84,0,v):s(.042,-1.56,-1.39,f,.075,6,.22,0,v)}if(n===0&&a(1.09,.047,.88,"glow",l),n===1&&a(1.81,.035,.035,"glow",40),n===3)for(let p=0;p<4;p++)a(.83,.047,-.65-.125*p,p%2?f:"glow");n===4&&a(.28,.045,-1.49,"glow",l),e=(u?[3,0,3,4,3]:[1,4,0,3,2])[n]}if(n===0){const u=[6,4,5,3,8,6,2,4][e],l=[Xn,Mt,li,li,Wt,li,Xn,Wt][e];s(1.65,.14,.295,xt,1.69,36),s(1.69,.295,.36,"glow",1.68),s(1.67,.36,.43,Mt,1.57,36),s(1.27,.425,.545,xt,1.12,24);for(let f=0;f<u;f++){let p=f*Tn/u;const v=[1,1.18,1.1,1.32,.74,1,1,1][e],x=(d,_,b,y,T,w=0)=>o(d.map(([A,C])=>[A,C*v]),_,b,y,T,p,w);if(e>=5){const d=e===5?[[1,-.46],[1.45,-.98],[2,-1.19],[2.27,-1.13],[1.96,-.64],[2.08,.23],[1.75,.94],[1.2,.71],[1.55,.17],[1.48,-.19]]:e===6?[[.24,-1.26],[.57,-2.13],[1.38,-2.08],[2.1,-1.37],[2.51,-.48],[2.42,.57],[1.92,1.52],[1.14,2.05],[.25,2.27],[.99,1.58],[1.28,.61],[1.07,-.26],[.49,-.79]]:[[.8,-.7],[1.69,-1.18],[2.15,-1.05],[2.4,-.8],[2.4,-.27],[2.14,-.18],[2.14,.18],[2.4,.27],[2.4,.8],[2.15,1.05],[1.69,1.18],[.8,.7]],_=b=>d.map(([y,T])=>[1.52+(y-1.52)*b,T*b]);if(x(_(.96),.035,.14,.035,Wn),x(d,.235,.126,.051,l),x(_(.9),.402,.038,.019,"shade"),e===5)x([[.82,-.34],[1.45,-.83],[2.05,-1.04],[1.73,-.51],[1.86,.24],[1.53,.65],[1.33,.47],[1.43,.06],[.85,.13]],.46,.14,.033,"paint"),x([[1.1,-.32],[1.82,-.88],[1.58,-.4],[1.65,.18],[1.42,-.17]],.613,.04,.015,"glow"),x([[1.74,.51],[1.96,.19],[1.83,-.4],[2.03,.2]],.46,.078,.009,Mt),c(1.12,-.12,.648,p);else if(e===6)x([[.61,-1.46],[.86,-1.93],[1.55,-1.66],[2.14,-.84],[2.27,.16],[1.92,1.19],[.96,1.88],[1.5,.95],[1.45,.28],[.84,-.02],[.65,-.64]],.46,.145,.035,"paint"),x([[1.37,-1.67],[2.01,-.79],[2.13,.09],[1.86,1.03],[1.44,1.41],[1.84,.33],[1.79,-.54]],.608,.042,.017,Mt),x([[1.91,-.66],[2.07,.06],[1.86,.91],[1.95,.055]],.65,.014,.012,"glow"),s(.33,.6,.67,Yn,.295,12,1.26,-.96,p),c(1.26,-.96,.67,p,.165),c(1.71,.66,.627,p);else{x([[.83,-.6],[1.65,-1],[1.98,-.84],[1.96,.84],[1.65,1],[.83,.6]],.455,.145,.04,"paint");for(const b of[-1,1])x([[1.88,.34],[2.35,.34],[2.35,.73],[2.1,.97],[1.84,.85]].map(([y,T])=>[y,T*b]),.468,.17,.032,li),c(1.61,.694*b,.633,p,.11);x([[1,-.28],[1.32,-.52],[1.88,-.44],[1.88,.44],[1.32,.52],[1,.28]],.59,.05,.024,Mt);for(let b=0;b<3;b++){const y=1.16+b*.22;x([[y,-.31],[y+.105,-.31],[y+.25,0],[y+.105,.31],[y,.31],[y+.13,0]],.652,.015,.01,b===2?"glow":Yn)}}continue}const m=e===3?[[.88,-.44],[1.61,-1.19],[2.35,-.71],[2.56,-.37],[2.18,-.44],[2.04,.1],[1.32,1.38],[.99,1.15],[1.13,.64]]:e===4?[[1,-.4],[1.94,-1.25],[2.4,-.98],[2.41,.4],[2.06,1.28],[1.4,1.29],[.89,.67]]:e===2?[[1,-.3],[1.4,-.9],[2.26,-.91],[2.1,-.46],[2.13,.06],[2.5,.54],[1.83,.6],[1.54,1.14],[1.17,.88]]:[[1.13,-.56],[1.84,-.91],[2.36,-.66],[2.47,-.17],[2.16,-.23],[2.02,.53],[1.44,1.23],[1.18,.95]];e===3&&(x([[.63,1.04],[.79,1.14],[1.15,1.2],[1.32,1.52],[.56,1.37],[.33,1.21]],.185,.16,.035,"paint"),x([[.53,1.22],[.87,1.25],[1.06,1.37],[.66,1.32]],.37,.012,.008,"glow"),x([[1.58,-.91],[1.68,-1.085],[2.25,-.737],[1.97,-.776]],.404,.02,.012,"glow")),e===4&&(x([[2.12,.13],[2.32,-.042],[2.29,.35],[2.11,.75]],.4,.06,.022,"paint"),c(2.2,.29,.483,p,.06)),x(m,.045,.225,.053,Wn),x(m,.268,.15,.045,l,-.03),x([[1.06,-.48],[1.56,-.935],[2.01,-.73],[2.225,-.56],[1.99,.09],[1.72,.46],[1.33,.44],[1.12,.24]],.409,.117,.045,xt,-.01),x([[1.05,-.41],[1.5,-.86],[1.94,-.68],[2.12,-.49],[1.87,.058],[1.53,.44],[1.08,.24]],.57,.15,.045,"paint",-.074),x([[1.31,-.46],[1.56,-.732],[1.91,-.57],[1.78,-.493],[1.52,-.495]],.766,.013,.01,"light",-.074),x([[1.63,-.13],[2,-.41],[1.82,.015],[1.53,.28]],.767,.014,.01,"shade",-.074),x([[.8,-.486],[1.21,-.56],[1.53,-.41],[1.17,.12],[.94,.69],[.677,.49]],.586,.16,.04,Mt,-.056),x([[.745,.335],[1.12,-.266],[1.434,-.39],[1.14,.04],[.98,.45]],.777,.022,.012,li,-.056),x([[1.473,.619],[1.96,.135],[1.936,.385],[1.51,.919]],.38,.097,.02,Mt);for(let d=0;d<3;d++){const _=1.57+.104*d,b=.642-.11*d;x([[_-.02,b+.046],[_+.04,b-.02],[_+.061,b+.072],[_,b+.14]],.497,.01,.007,xt)}x([[2.074,-.691],[2.314,-.567],[2.374,-.31],[2.27,-.365]],.418,.05,.012,Mt,-.025),c(1.34,.552,.452,p,.076),c(1.399,-.26,.672,p,.06)}s(.99,.43,.63,xt,.959,12),s(.944,.624,.743,Wt,.87,12),s(.88,.742,.789,"paint",.858,12),s(.824,.79,.829,xt,.81,12),s(.747,.83,.891,Xn,.705,12),s(.659,.89,.917,Mt,.636,12),s(.6,.912,.933,xt,.581,12),a(.558,.014,.931,"glow",48);for(let f=0;f<12;f++){let p=f*_a/6;o([[.746,-.099],[.809,-.074],[.805,.141],[.757,.116]],.83,.016,.006,f%2?"glow":Wt,p)}o([[-.443,-.239],[-.217,-.239],[.011,.111],[.22,-.239],[.435,-.239],[.067,.339],[-.056,.339]],.94,.024,.011,"paint"),o([[-.13,-.237],[.131,-.237],[0,-.028]],.944,.023,.006,"glow")}else if(n===1){const u=[Wt,li,Xn,Yn,ci][e];s(1.71,-.28,.09,xt,1.77),s(1.77,-.19,.045,u,1.829,48),a(1.781,.029,-.098,xt);const l=[12,8,16,10,6][e];for(let f=0;f<l;f++){const p=f*Tn/l,v=4.53/l;o([[1.38,-v*.96],[1.95,-v],[2.013,-v*.29],[1.96,v],[1.4,v*.9]],-.162,.215,.039,u,p),o([[1.86,-v*.6],[2.016,-v*.22],[1.995,v*.37],[1.86,v*.06]],-.12,.074,.01,f%2?Mt:"paint",p)}if(e===3&&(a(1.55,.082,.08,Yn,56),a(1.42,.021,.108,"glow")),e===4)for(let f=0;f<6;f++){const p=f*Tn/6;s(.22,.094,.142,xt,.21,8,1.53,0,p),s(.125,.143,.155,"paint",.09,8,1.53,0,p)}a(1.24,.068,.084,Mt),a(.93,.025,.087,"paint"),s(.74,.087,.12,Wt,.7,12),s(.645,.12,.151,Mt,.638,12),s(.436,.151,.17,xt,.423,8);for(let f=0;f<8;f++)c(1.095,0,.079,f*Tn/8)}else if(n===2){let u=[Wn,ci,Mt,xt,Wt][e];s(1.17,-.645,-.214,xt,1.74,48),s(1.386,-.534,-.33,u,1.695,36),s(1.54,-.334,-.263,"glow",1.7),s(1.45,-.272,-.19,Wn,1.65),s(1.39,-.196,-.166,u,1.34,24),a(1.42,.019,-.172,"paint"),s(.93,-.166,-.132,xt,.912,24),a(.78,.055,-.126,Wt,24),s(.52,-.132,-.084,Mt,.48,12),s(.34,-.084,-.078,xt,.33,6);let l=[8,6,12,10,5][e];for(let f=0;f<l;f++){let p=f*Tn/l,v=3.63/l;o([[.93,-.08],[1.255,-.168],[1.32,.014],[1.21,.14],[.94,.144]],-.16,.038,.014,f%3===0?"paint":Wn,p),c(1.53,-.04,-.196,p,.062),o([[1.08,-v*.6],[1.56,-v],[1.785,-v*.73],[1.698,v*.35],[1.325,v]],-.475,.191,.035,f%3===0?"paint":u,p),o([[1.49,-v*.74],[1.799,-v*.65],[1.732,-v*.119],[1.57,v*.14]],-.453,.09,.014,xt,p)}if(s(1.24,-.635,-.546,Wt,1.33,24),e===3)for(let f=0;f<3;f++)a(1.384+.1*f,.043,-.55+f*.085,f===1?"paint":Mt,30);if(e===4)for(let f=0;f<5;f++)o([[1.1,-.38],[1.74,-.5],[1.91,0],[1.74,.5],[1.22,.35]],-.51,.149,.052,"paint",Tn*f/5);a(1.21,.036,-.623,"paint")}else if(n===3){let u=[Yn,ci,Xn,Mt,Yn][e];s(.57,-1.21,-.5,Mt,1.15,14),s(1.06,-.51,-.471,u,1.018,14),s(.88,-.471,-.457,Wn,.854,14),a(.75,.03,-.455,"glow"),s(.56,-.459,-.398,"paint",.526,8),s(.43,-.397,-.371,Wt,.42,6),s(.27,-.37,-.356,xt,.26,6),s(.68,-1.071,-.924,"paint",.856,12),s(.868,-.921,-.76,u,1.036,12),s(.993,-.79,-.63,Wn,1.147,12);for(let l=0;l<12;l++){let f=l*Tn/12;o([[.573,-.118],[.8,-.096],[.841,.124],[.632,.105]],-1.024,.26,.028,l%2?"paint":u,f)}if(e===3)for(let l=0;l<3;l++)a(.686+l*.117,.044,-1.04+l*.14,l===1?"glow":"paint",48);if(e===4)for(let l=0;l<8;l++)o([[.51,-.05],[.97,-.22],[.88,.19],[.63,.25]],-1.002,.201,.025,Yn,l*Tn/8);a(.616,.048,-1.098,xt),a(.526,.058,-1.135,u)}else{const u=[.202,.041,.255,.14,.211][e];if(s(.32,-1.31,-1.04,Wt,.486,16),s(.417,-1.047,-1.01,Mt,.38,12),a(.33,.022,-1.009,"paint",24),s(.23,-1.014,-.95,xt,.208,8),s(.12,-.95,-.922,Xn,.112,6),s(.33,-1.347,-1.284,"paint",.422,16),e===3?(s(.26,-1.426,-1.34,li,.383,24),r(new Va(.195,32,16),"paint",0,-1.419)):s(u,-1.581,-1.346,[Wn,ci,xt,ci,Xn][e],.392,16),e===4)for(let l=0;l<10;l++)o([[.17,-.055],[.301,-.076],[.264,.02],[.19,.07]],-1.568,.122,.012,Wt,Tn*l/10);a(.342,.027,-1.405,Mt,28),s(u*.7,-1.615,-1.575,e===1?ci:Mt,u,16),e===2&&a(.291,.034,-1.495,"paint",32)}const h=Array.from(i,([u,l])=>[u,F_(l)]);return Do.set(t,h),h}function zl(n,e=0){const t=new Pt;return n.forEach((i,r)=>{const s=Array.isArray(e)?e[r]:e,a=new Xe(Pn[s]),o={paint:fn(Pn[s],.5,.246,.12),glow:fn(Pn[s],.36,.24,1.25),light:fn("#"+a.clone().lerp(new Xe("#fffcde"),.25).getHexString(),.63,.21),shade:fn("#"+a.clone().multiplyScalar(.29).getHexString(),.76,.26)};let c=new Pt;for(const[h,u]of O_(r,i)){const l=r===1&&[Wt,li,Xn,Yn,ci][i]===h?o.paint:r===2&&h===Mt?o.shade:r===4&&h===Wt?o.paint:null;c.add(new ot(u,l||o[h]||h))}t.add(c)}),t}function B_(n){const e=new sf({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),t=new Ll,i=new $t(30,1,.1,100),r=window.matchMedia("(prefers-reduced-motion: reduce)");af(t,e);const s=new Pt;t.add(s);const a=new Map,o=new Ll;o.environment=t.environment,o.environmentIntensity=1.1;for(const M of t.children)M.isLight&&o.add(M.clone());const c=new Ga(-1,1,.8,-.8,.01,100);c.position.set(-2,6,10),c.lookAt(0,0,0);const h=document.createElement("canvas"),u=h.getContext("2d");function l(M,S=-1){const{ids:L}=M,F=sn(M),O=[S<0?F:F[S],S,S<0?L.join(""):L[S]].join();if(a.has(O))return a.get(O);c.position.set(-2,S>=2?-3.75:6,10),c.lookAt(0,0,0);let I=zl(L,F);S>=0&&(I=I.children[S]);const k=new bi().setFromObject(I),Y=2/Math.max(k.max.x-k.min.x,k.max.z-k.min.z,(k.max.y-k.min.y)*1.6);I.scale.setScalar(Y*.94),I.position.copy(k.getCenter(new U)).multiplyScalar(-Y*.94),o.add(I);let B=S<0?312:180,ie=B*.8;e.setSize(B,ie,!1),e.render(o,c),h.width=B,h.height=ie,u.drawImage(n,0,0),o.remove(I);const ue=h.toDataURL();return a.size>110&&a.clear(),a.set(O,ue),ue}const f=[{seat:0,travel:2.07,delay:0},{seat:-.04,travel:.61,delay:.06},{seat:-.095,travel:-.3,delay:.12},{seat:-.18,travel:-1.12,delay:.06},{seat:-.29,travel:-1.87,delay:0}].map(M=>({...M,scale:1,insertion:1}));let p,v,x=!1,m=0,d=.12,_=.41,b=0,y=0,T=null,w=-1,A=!0;s.rotation.x=_;function C(M){const S=sn(M),L=[M.ids,S].join("/");L!==v&&(f.forEach((F,O)=>{p&&F.id!==M.ids[O]&&(F.insertion=0),F.id=M.ids[O]}),v=L,p=zl(M.ids,S),s.clear(),s.add(p))}function g(M){const S=Math.min(.05,(M-y)*.001);y=M;let L=n.clientWidth,F=n.clientHeight;if(!A||!L||!F||!p)return;const O=Math.min(devicePixelRatio,1.75);(n.width!==Math.floor(L*O)||n.height!==Math.floor(F*O))&&e.setSize(Math.floor(L*O),Math.floor(F*O),!1),i.aspect=L/F;const I=x||w>=0,k=r.matches;m=k?Number(I):oi.clamp(m+S*(I?2.1:-2.5),0,1);const Y=oi.smoothstep(m,0,.88),B=Math.max(6.24,i.aspect*6.12)+Y*Math.max(.2,i.aspect*3.5);i.position.z=B/(2*Math.tan(Math.PI/12)*i.aspect),i.updateProjectionMatrix(),k&&(b=0),!T&&!k&&(d+=b*S,b*=Math.exp(-S*4),I||(d+=S*.205)),s.rotation.x=T||k?_:oi.damp(s.rotation.x,_,15,S),s.rotation.z=-.145+Y*.145,s.position.y=.2+(k?0:Math.sin(M*.0019)*.047),p.rotation.y=d,p.children.forEach((ie,ue)=>{const K=f[ue],he=oi.smootherstep(m,K.delay,K.delay+.88),Te=ue===w?1+.13*he:1;K.scale=k?Te:oi.damp(K.scale,Te,16,S),K.insertion=k?1:Math.min(1,K.insertion+S/.32);const Re=Math.cos(K.insertion*7)*(1-K.insertion)**3,pe=.13*Math.sin(Math.PI*he)+.23*Re;ie.rotation.y=ue%2?-pe:pe,ie.position.y=K.seat+(K.travel+Math.sign(K.travel)*.16*Re)*he,ie.scale.setScalar(K.scale)}),e.render(t,i)}return n.onpointerdown=M=>{M.preventDefault(),n.setPointerCapture(M.pointerId),T={x:M.clientX,y:M.clientY},b=0},n.onpointermove=M=>{if(!T)return;const S=M.clientX-T.x,L=M.clientY-T.y;d+=S*.012,_=oi.clamp(_+L*.008,-.81,1.46),b=oi.clamp(S*.29,-5,5),T={x:M.clientX,y:M.clientY}},n.onlostpointercapture=()=>T=null,n.ondblclick=()=>{_=.41,d=0,b=0},{photo:l,update:C,render:g,explode(M){x=M,_=M?.31:.41},select(M){w=M,_=M>=0||x?.32:.41},visible(M){A=M}}}let tt,Kn,xa,Mr,Ol,di=!1,Bl=[];try{di=localStorage.getItem("vortex.sound")==="off"}catch{}const bc=(n,e,t)=>Math.min(t,Math.max(e,n));function Sc(){if(di||!window.AudioContext)return!1;if(!tt){tt=new AudioContext({latencyHint:"interactive"});const n=tt.createDynamicsCompressor();n.threshold.value=-13,n.ratio.value=6,n.attack.value=.003,n.release.value=.14,Kn=tt.createGain(),Kn.gain.value=.44,Kn.connect(n).connect(tt.destination),Mr=tt.createGain(),Mr.connect(Kn),xa=tt.createGain(),xa.connect(Kn);const e=tt.createBiquadFilter();e.type="lowpass",e.frequency.value=3200,e.channelCount=1,e.channelCountMode="explicit",xa.connect(e);for(const[i,r,s]of[[.021,-4,.14],[.043,4,.085]]){const a=tt.createDelay(.05),o=tt.createGain();a.delayTime.value=i,o.gain.value=s,e.connect(a).connect(o).connect(Ec(r))}Ol=tt.createBuffer(1,tt.sampleRate*2,tt.sampleRate);const t=Ol.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}return tt.state==="suspended"&&tt.resume(),!0}function of(){di=!di;try{localStorage.setItem("vortex.sound",di?"off":"on")}catch{}Kn&&Kn.gain.setTargetAtTime(di?0:.44,tt.currentTime,.012),di&&Ma()}function La(){return di}function Ec(n,e=Kn){const t=tt.createStereoPanner();return t.pan.value=bc(n/7,-.85,.85),t.connect(e),t}function lf(n,e,t="bandpass"){const i=tt.createBufferSource(),r=tt.createBiquadFilter();return i.buffer=Ol,i.loop=!0,r.type=t,r.frequency.value=n,r.Q.value=e,i.connect(r),{source:i,filter:r}}function cf(n,e,t=Kn){const i=Ec(n,t),r=tt.currentTime;function s(c,h,u,l){const f=tt.createGain(),p=u*e;return f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(p,c+l),p>0&&f.gain.exponentialRampToValueAtTime(p*.002,c+h*.91),f.gain.linearRampToValueAtTime(0,c+h),f.connect(i),f}function a(c,h,u,l,f=0,p="sine"){const v=tt.createOscillator(),x=r+f;v.type=p,v.frequency.setValueAtTime(c,x),v.frequency.exponentialRampToValueAtTime(h,x+u*.84),v.connect(s(x,u,l,.0015)),v.start(x),v.stop(x+u)}function o(c,h,u,l,f,p=0,v=.001){const{source:x,filter:m}=lf(c,u),d=r+p;m.frequency.setValueAtTime(c,d),m.frequency.exponentialRampToValueAtTime(h,d+l),m.connect(s(d,l,f,v)),x.start(d,Math.random()),x.stop(d+l)}return{tone:a,spray:o}}function Yu({x:n,intensity:e,kind:t,special:i,ground:r,ability:s,blocked:a,boosted:o,critical:c,parried:h,ejected:u}){if(!Sc())return;const l=t==="wall",f=e,{tone:p,spray:v}=cf(n,(l?.47:i?1.02:.94)*(.34+.66*f),xa);if(!l){const _=tt.currentTime;Mr.gain.cancelScheduledValues(_),Mr.gain.setTargetAtTime(1-.56*f,_,.004),Mr.gain.setTargetAtTime(1,_+.034,.056)}const x=(l?.66:1)*(.91+Math.random()*.18)*(1.1-f*.17);v([4300,7350,6100][r],1550,.67,.056,1.04),v(1340,280,1,.13,.75,.003),p((l?113:167)+f*54,41,.19+.11*f,o?.96:.8);const m=x*[725,922,818][r];[1,1.743,2.31,3.76,5.12].forEach((_,b)=>{const y=m*_;p(y,y*.994,(.26+f*.12)*[.9,1.35,1.16][r]/(1+.22*b),.23/(1+b*.56),.002+b*9e-4)});const d=l?2:[3,4,3][r];for(let _=0;_<d;_++){const b=.019+_*.026+Math.random()*.022;v([1180,7580,4950][r]*(.75+Math.random()*.55),[380,4620,1800][r],1.8,.047,.47/(1+_*.34),b)}if(l)v([940,3400,5700][r],[260,1400,2200][r],.85,.13+f*.23,.63,.014,.021);else if(u)v(2950,175,1.05,.68,.86,.051,.098),p(491,61,.54,.28,.067,"triangle");else if(h)p(1620,1700,.51,.24,.017),p(2840,2824,.36,.13,.021),v(740,6200,1.4,.3,.74,.013,.04);else if(a)p(770,430,.28,.37),v(5600,250,.81,.32,.59,.006),s===2&&p(245,920,.24,.21,.046,"triangle");else if(i)switch(p(106,38,.54,.78,.024),s){case 0:v(4200,150,.64,.48,.95,.011,.034);break;case 1:for(const _ of[.012,.074])v(7100,1560,1.7,.14,.87,_);break;case 3:for(const _ of[.018,.056,.079,.153])v(8800,740,1,.076,.64,_);break;case 4:v(2200,7600,2,.49,.67,.074,.078),p(2582,2334,.62,.11,.079);break;case 5:v(2940,390,1.2,.4,.7,.013,.06),v(390,3030,1.2,.28,.51,.119,.048);break;case 6:v(210,2940,2.1,.39,.83,.027,.13),p(256,836,.32,.18,.075);break;case 7:p(290,82,.27,.52,.048,"triangle"),v(1270,192,.86,.25,.7,.042);break;case 8:for(const _ of[2498,2527,4136])p(_,_*.95,.36,.083,.035);break;case 9:v(490,5200,.86,.45,.74,.021,.096),p(125,384,.39,.28,.067,"triangle");break}else c&&(v(4200,670,.85,.18,.88,.013),p(227,42,.42,.74,.04),p(1650,680,.18,.16,.074,"triangle"))}function Ut(n="click",e=1,t=1){if(!Sc())return;const{tone:i,spray:r}=cf(0,e);if(n==="warning")r(550,3650,3,.32,.7),i(215,550,.28,.25,0,"triangle");else if(n==="brake")r(3200,280,1.23,.45,1.1),i(243,65,.37,.28,0,"triangle");else if(n==="claim"||n==="lap")r(380,2900,1.6,.47,.65,0,.1),i(180,n==="claim"?555:908,.38,.23,0,"triangle");else if(n==="start")r(380,5400,1.15,.65,1.55,0,.066),i(54,344,.56,.38,0,"triangle"),i(224,53,.33,.72,.025);else if(n==="attack"||n==="feint")r(310,4120,1.7,.32,1.46,.002,.052),i(150,52,.24,.65);else if(n==="dodge")r(3700,530,1.35,.25,.93,0,.024),r(470,3e3,1.6,.17,.49,.061,.026);else if(n==="avoid")r(1550,6650,1.65,.24,.57,0,.04),i(790,1460,.19,.093,.008);else if(n==="breaker")i(335,118,.15,.32,0,"triangle"),r(1530,390,1.45,.18,.9,.017);else if(n==="release")r(5700,320,.8,.3,1.11,0,.014),i(193,41,.32,.66,.012);else if(n==="breakGuard")r(6900,2400,1.5,.13,.75,.045),i(2360,418,.24,.16,.038,"triangle");else if(n==="combo")r(720,4500,1.3,.23,.56,.033,.054),i(245,809,.21,.13,.072,"triangle");else if(n==="shatter"){const s=[.662,.683,.713,.743,.775],a=bc(t,.5,2);for(const[o,c]of s.entries()){const h=(810+Math.random()*1750)*a;i(h,h*.97,.19/a,.126/(1+o*.34),c/a),r(4800*a,650*a,1.1,.061/a,.64/(1+o*.31),c/a)}}else n==="defense"?(r(5200,720,1.3,.46,.88),i(260,645,.33,.26),i(911,1660,.21,.093)):n==="special"?(r(270,5100,.82,.51,1.42,0,.13),i(76,622,.46,.24,0,"triangle"),i(128,38,.32,.63,.09)):n==="equip"||n==="upgrade"?(r(4100,540,1.3,.096,.43),i(187,66,.19,.46),i(1717,1480,.085,.096,.026),n==="upgrade"&&(r(320,3800,.73,.46,.57,.02,.084),i(286,917,.35,.18,.07),i(795,750,.44,.134,.15))):i(743,403,.075,.12,0,"triangle")}function H_(){const n=tt.createOscillator(),e=tt.createOscillator(),t=tt.createGain(),i=tt.createGain(),r=Ec(0,Mr),{source:s,filter:a}=lf(520,1.23),o=tt.createGain();return i.gain.value=0,o.gain.value=.48,t.gain.value=.26,n.type="triangle",n.connect(i),e.connect(t).connect(i),a.connect(o).connect(i),i.connect(r),n.start(),e.start(),s.start(0,Math.random()),{o:n,h:e,layer:t,amp:i,filter:a,drag:o,balance:r,source:s}}function V_(n,e,t){if(!Sc())return;const i=tt.currentTime,r=(s,a)=>s.setTargetAtTime(a,i,.044);n.forEach((s,a)=>{const o=Bl[a]??=H_(),c=Math.min(1,Math.hypot(s.vx,s.vz)/11),h=s.rpm/600,u=s.hp?.[4]<=50||s.stun>0,l=Math.sin(s.spin??0)*(u?.12:.015),f=s.evasion||s.lift>0?0:1,p=s.wind>0?1-s.wind:0,v=(36+h*103+c*18+a*8)*(1+l);r(o.o.frequency,v),r(o.h.frequency,v*(2.87+3.8*p)),r(o.layer.gain,.22+p*.6+(s.flow==="orbit"?.11:0)),r(o.filter.frequency,[512,1140,2100][e]+c*710+h*420),r(o.drag.gain,[.99,.45,.72][e]*(.82+c+l*3)*f),r(o.amp.gain,.021+h*.05+c*.024+(s.buff>0?.026:0)),r(o.balance.pan,bc(t(s)/7,-.82,.82))})}function Ma(){for(const{o:n,h:e,amp:t,source:i}of Bl){t.gain.setTargetAtTime(0,tt.currentTime,.016);for(const r of[n,e,i])r.stop(tt.currentTime+.11)}Bl=[]}function G_(){let n=[],e=[],t=0,i=[];const r=o=>({...o,hp:o.hp.slice()});function s(o){o.kind==="ability"||o.kind==="release"?i.push({...o,s:{sign:o.s.sign,index:o.s.index}}):(o.kind==="hit"||o.kind==="wall")&&i.push({...o})}function a(o,c){for(let u=c;u<o.events.length;u++)s(o.events[u]);if(++t%3&&!o.result&&!i.length)return;const h={a:r(o.a),b:r(o.b),time:o.time,field:o.field,result:o.result,launched:!0,events:i};for(i.some(u=>u.kind==="hit")?e=[...n,h]:e.length&&h.time-e[0].time<2.3&&e.push(h),i=[],n.push(h);n[0].time<o.time-1.55;)n.shift()}return{record:a,capture:s,get frames(){return e.length?e:n}}}const W_=["x","z","spin","lift","stagger","energy","vx","vz"];function Ku(n,e,t){const i={...n};for(const r of W_)i[r]=n[r]+(e[r]-n[r])*t;return i}function $_(n,e,t){const i=n[e],r=n[e+1];if(!r||t<=i.time)return i;const s=Math.min(1,(t-i.time)/(r.time-i.time));return{...i,time:t,a:Ku(i.a,r.a,s),b:Ku(i.b,r.b,s)}}const qu=["Vuruş −%25","Devir −%15","Savunma −%25","Enerji kazanımı −%25","Yön tutuşu zayıf"],ms=(n,e)=>n.hp[e]<=50;function Zu(n,e,t,i,r){const s=!r&&!e.stun&&(e.chasing||e.sling>0)&&t>=2;s&&e.critical++;const a=(i+e.index%5)%5,o=(t*4.8+1.2)*(s?1.4:1);for(let c=0;c<5;c++){const h=ms(n,c);n.hp[c]=Math.max(0,n.hp[c]-o*(c===a?.64:.09)),!h&&ms(n,c)&&(c===0&&(n.hit*=.75),c===2&&(n.guard*=.75))}return s&&n.hp.filter(c=>c===0).length>=2&&(n.shattered=!0,n.energy=0),s}const Io=oi.clamp,X_=Math.tan(Math.PI/9);function Y_(){const n=new Ga(-9,9,7,-7,.1,100),e=new $t(40,1,.09,180),t=new U,i=new em,r=new ui(new U(0,1,0),0);let s,a,o,c=!1,h=20;function u(){s=.48,a=.7,o=1,t.set(0,.48,0)}function l(_){c=_,u()}function f(_,b){t.x+=Math.cos(s)*_+Math.sin(s)*b,t.z+=Math.cos(s)*b-Math.sin(s)*_;const y=Math.hypot(t.x,t.z);y>6.6&&(t.x*=6.6/y,t.z*=6.6/y)}function p(_,b){s-=_*.008,a=Io(a+b*.006,.09,1.54)}function v(_){o=Io(o*Math.exp(Io(_,-.65,.65)),3.8/h,1.65)}function x(_,b,y,T,w=0){const A=c?e:n;if(c){e.aspect=_/b,h=7.65/(X_*Math.min(1,e.aspect));const C=Math.max(3.8,h*o),g=C*Math.cos(a);e.position.set(g*Math.sin(s),C*Math.sin(a),g*Math.cos(s)).add(t),e.lookAt(t)}else{const C=Math.max(14.95,_/b*13.2),g=C*b/_;n.left=-C*.5,n.right=C*.5,n.top=g*.5,n.bottom=-g*.5,n.position.set(y*.57,17,11.3+w*.57),n.lookAt(y*.57,0,.04+w*.57)}return A.zoom=c?1:1+T,A.updateProjectionMatrix(),A.updateMatrixWorld(),A}function m(_){const b=_.currentTarget.getBoundingClientRect();return i.setFromCamera(new ve((_.clientX-b.left)/b.width*2-1,1-(_.clientY-b.top)/b.height*2),n),i.ray.intersectPlane(r,new U)}function d(_){return c?(_.x-t.x)*Math.cos(s)-(_.z-t.z)*Math.sin(s):_.x}return l(!1),{draw:x,target:m,toggle:l,reset:u,pan:f,orbit:p,dolly:v,stereo:d,get enabled(){return c}}}function K_(n,e,t,i){const r=new Map;function s(c){r.delete(c.pointerId)}function a(){r.clear()}function o(c,h){const u=15/Math.min(e.clientWidth,e.clientHeight);n.pan(-c*u,-h*u)}t(e,"pointerdown",c=>{i()&&(c.preventDefault(),e.setPointerCapture(c.pointerId),r.set(c.pointerId,c))}),t(e,"pointermove",c=>{const h=r.get(c.pointerId);if(!h||!i())return;const u=c.clientX-h.clientX,l=c.clientY-h.clientY;if(r.set(c.pointerId,c),r.size===2){const f=[...r.values()].find(v=>v.pointerId!==c.pointerId),p=v=>Math.max(10,Math.hypot(v.clientX-f.clientX,v.clientY-f.clientY));n.dolly(Math.log(p(h)/p(c))),o(u*.5,l*.5)}else r.size===1&&(c.buttons&6||c.shiftKey?o(u,l):n.orbit(u,l))});for(const c of["pointerup","pointercancel","lostpointercapture"])t(e,c,s);return t(e,"contextmenu",c=>{i()&&c.preventDefault()}),t(e,"wheel",c=>{i()&&(c.preventDefault(),n.dolly(c.deltaY*(c.deltaMode===0?.0014:.045)))}),a}const Uo=2*Math.PI,uf=(n,e,t)=>Math.max(e,Math.min(t,n)),cn={radius:1.48,hold:.85,inner:2.22,outer:5.65,lapWindow:4},q_={center:"Merkez",left:"Sol tur",right:"Sağ tur",pursue:"Takip",cut:"Ön kesme",evade:"Kaçınma",intercept:"Tur kesme"};function Z_(){return{route:"pursue",flow:null,disrupted:0,centerClock:0,intent:null,capture:0,centerTime:0,centerBoost:0,lap:0,winding:0,orbitBoost:0,sling:0,laps:0,launches:0,braking:0,wallDrag:0,recoil:0,stun:0,brakes:0,grace:0,lastInput:null,lastBearing:null,idle:0,planUntil:0,plan:"pursue",dwell:0,stationed:!1}}function gs(n){return(n.boost>0?1.23:1)*(n.haste>0?1.2:1)*(1+Math.max(n.centerBoost,n.orbitBoost))*(1-.25*n.braking/1.2)*(1-.2*n.wallDrag)}function Dn(n){return!n.out&&Math.hypot(n.x,n.z)<=cn.radius}function nn(n){return n==="left"||n==="right"}function Da(n){n.lap=0,n.winding=0,n.lastBearing=null,n.idle=0}function j_(n,e,t=!1){if(t||n.lap>0||n.orbitBoost>0){const i=n.lap>.23||n.orbitBoost>=.06;Da(n),n.flow=null,n.orbitBoost=0,t&&(n.centerBoost=0,n.disrupted=1.8),(t||i)&&e.push({kind:"interrupt",s:n,cyclone:t})}}function J_(n,e,t,i,r){const s=n.lastInput;if(n.grace=Math.max(0,n.grace-e),!t||n.chasing){s&&(s.age+=e)>.18&&(n.lastInput=null);return}const a=Math.hypot(n.vx,n.vz),o=i,c=(n.vx*o.x+n.vz*o.z)/Math.max(.001,a),h=s&&(s.x*o.x+s.z*o.z<-.45||nn(o.mode)&&nn(s.mode)&&o.mode!==s.mode);a>3.2&&n.recoil<=0&&n.grace<=0&&n.braking<=0&&(h&&c<-.32||o.mode==="manual"&&c<-.84)&&(n.braking=1.2,n.brakes++,n.vx*=.55,n.vz*=.55,n.sling=0,n.orbitBoost=n.centerBoost=0,Da(n),r.push({kind:"brake",s:n})),n.lastInput={...o,age:0}}function Q_(n,e){const{a:t,b:i,time:r}=n;if(r<.65||i.stun>0)return;if(i.read&&(i.read==="right"||i.read==="left")&&t.route===i.read&&t.lap>.04&&!t.active&&!i.stationed){i.plan="intercept",i.planUntil=r+.22;return}const s=Df(t,i,r);if(s){i.plan=s,i.planUntil=r;return}const a=[2,6].includes(i.index)?"guard":[3,5].includes(i.index)?"racer":"hunter";if(r<i.planUntil)return;const o=Math.floor(r/5.8)+e,c=o%2?"left":"right";let h="pursue",u=.65;i.level===1&&a==="guard"&&o%3!==1?u=1.2:i.sling>0||t.sling>0?(h="cut",u=.85):nn(t.route)&&t.lap>.38?(h="cut",u=1.35):t.stationed&&i.plan!=="pursue"?(h="pursue",u=1.65):i.plan==="center"&&!i.stationed&&Dn(t)?(h=c,u=3.95):i.capture>=1&&i.dwell<2.8?(h="center",u=.5):a==="guard"&&i.dwell<2.8&&(o%3!==0||r<4)?(h="center",u=2.8):a==="racer"&&!nn(i.plan)&&i.sling<=0&&o%3!==2?(h=c,u=4.4):a==="hunter"&&o%3===1&&!Dn(t)?(h="center",u=2.35):r>4&&o%4===0&&!nn(i.plan)&&!Dn(t)?(h=c,u=3.95):u=1.25,i.plan=h,i.planUntil=r+u}function ex(n,e,t,i,r,s,a){const o=!!t||nn(n.plan),c=n.chasing?"cut":t?.mode??(t?"manual":n.plan),h=Math.hypot(n.x,n.z),u=h>1e-5?n.x/h:n.sign,l=h>1e-5?n.z/h:0,f=c==="right"?1:-1,p=Math.hypot(e.x-n.x,e.z-n.z)||1;let v=0,x=0;if(n.chasing)v=(e.x-n.x)/p,x=(e.z-n.z)/p;else if(c==="center")v=-u,x=-l;else if(nn(c))v=-f*l,x=f*u;else if(c==="manual")v=t.x,x=t.z;else if(c==="evade"){const m=Math.atan2(n.z-e.z,n.x-e.x),d=(n.z*e.x-n.x*e.z>0?1:-1)*.85;v=Math.cos(m+d)-.22*n.x,x=Math.sin(m+d)-.22*n.z;const _=Math.max(1,Math.hypot(v,x));v/=_,x/=_}else if(c==="intercept"){const m=ph(n,e,p);v=Math.cos(m),x=Math.sin(m)}else if(c==="cut"){const m=uf(p/12,.06,.38),d=Math.atan2(e.z-n.z+e.vz*m,e.x-n.x+e.vx*m);v=Math.cos(d),x=Math.sin(d)}else{const m=Math.sin(i*(n.sign===1?1.24:1.42)+n.sign*1.8+r*.7),d=Math.atan2(e.z-n.z+e.vz*.15,e.x-n.x+e.vx*.15)+n.sign*(.96-1.04*m);v=Math.cos(d),x=Math.sin(d)}return J_(n,s,o&&c!=="center",{x:v,z:x,mode:c},a),n.route=c,{tx:v,tz:x,nx:u,nz:l,side:f,mode:c}}function tx(n,e,t,i,r,s,a,o){const{tx:c,tz:h,nx:u,nz:l,side:f,mode:p}=e,v=Math.hypot(n.x,n.z),x=gs(n);let m=c*s*a*x-n.vx*o-n.x*r,d=h*s*a*x-n.vz*o-n.z*r;if(!n.recoil&&(p==="center"||nn(p))){const _=(5.9+n.speed*.031)*x*(n.slow>0?.55:1)*(.82+.18*n.energy/100);if(p==="center"){const T=Math.min(_*1.12,v*4.2);m=(-u*T-n.vx)*6.2*i,d=(-l*T-n.vz)*6.2*i}else{const T=n.vx*u+n.vz*l,w=-n.vx*l+n.vz*u,A=uf((3.85-v)*14-5.7*T,-32,28)*i-w*w/Math.max(v,1.8),C=(f*_-w)*4.4*i;m=u*A-l*C,d=l*A+u*C}const b=(p==="center"?32:35)*i*(n.slow>0?.62:1),y=Math.max(1,Math.hypot(m,d)/b);m/=y,d/=y}n.vx+=t*m,n.vz+=t*d}function ju(n,e,t,i){n.braking=Math.max(0,n.braking-t),n.sling=Math.max(0,n.sling-t);const r=Math.hypot(n.x,n.z);n.flow=null,n.disrupted=Math.max(0,n.disrupted-t);const s=!n.disrupted&&Dn(n)&&!Dn(e)&&Math.hypot(n.vx,n.vz)<3.6&&!n.recoil&&!n.stun,a=n.capture;n.capture=s?Math.min(1,n.capture+t/cn.hold):0,n.capture>1-1e-8&&(n.capture=1),n.stationed=n.capture===1,n.stationed?(n.flow="center",n.dwell+=t,n.centerTime+=t,n.centerBoost=Math.min(.3,n.centerBoost+t*.15),a<1&&(n.centerBoost=Math.max(.15,n.centerBoost),i.push({kind:"claim",s:n}))):(n.dwell=0,n.centerClock=0);const o=Math.atan2(n.z,n.x);let c=!1;if(r<cn.inner||r>cn.outer||n.out||n.disrupted||n.stun>0||n.braking>0)Da(n);else{if(n.lastBearing!==null){const h=Math.atan2(Math.sin(o-n.lastBearing),Math.cos(o-n.lastBearing));Math.abs(h)>1e-4&&(n.winding||(n.winding=Math.sign(h)),n.lap+=h*n.winding/Uo,n.lap<0&&(n.winding*=-1,n.lap*=-1),n.lap>=1-1e-8&&(n.lap=Math.max(0,n.lap-1),n.laps++,n.sling=cn.lapWindow,i.push({kind:"lap",s:n})),c=h*n.winding>0&&Math.abs(h)/t>.5,c?n.orbitBoost=Math.min(.4,n.orbitBoost+.2*Math.abs(h)/Uo):n.orbitBoost=Math.max(0,n.orbitBoost-.25*Math.abs(h)/Uo))}n.lastBearing=o,n.idle=c?0:n.idle+t,n.idle>.48&&Da(n)}!c&&(n.lastBearing===null||n.idle>.15)&&(n.orbitBoost=Math.max(0,n.orbitBoost-t*.115)),c&&!n.recoil&&!n.chasing&&(nn(n.route)||n.route==="manual"||n.lap>.12)&&(n.flow="orbit",n.orbitBoost=Math.max(n.orbitBoost,n.centerBoost)),n.stationed||(n.centerBoost=Math.max(0,n.centerBoost-t*.115))}const Qr=6,Ju=.83,Hl=5.25,hf=1.5,Qu=.36,oa=n=>n*.65,Cr=n=>!n.out&&n.stun>0&&Math.hypot(n.x,n.z)>=Hl,Vl=(n,e)=>Math.max(n.stun,e==="attack"?n.attackWait:n.cooldown),hr=(n,e,t)=>Math.min(t,Math.max(e,n)),Bt=(n,e)=>Object.hasOwn(n.set,e)&&n.charge>=n.set[e].cost&&Vl(n,e)<=0&&n.energy>0&&!n.out;function la(n,e){n.setBonus==="reactor"&&(e=Math.round(e*1.2)),ms(n,3)&&(e=Math.round(e*.75));const t=n.charge;return n.charge=Math.min(An.max,t+e),n.charge-t}const ff=(n,e)=>1.85*(6+e*.01*(13+n*.13)),Gl=n=>Math.round(ff(n,100)*30/Math.PI),nx=n=>(ms(n,1)?.85:1)*gs(n)*ff(n.speed,n.energy)*(n.active==="ring"?1.27:n.chasing?1.12:1)*(n.slow>0?.57:1);function ix(n,e,t,i=1,r={},s=[],a=1,o={}){const c=Nt[t];function h(g,M){const S=br(g,M===1?r:{}),L=S.fits[t];return{...S,...Z_(),guard:S.setBonus==="reactor"?Math.max(0,S.guard-5):S.guard,...wf(),metal:Tf(g),boost:0,lift:0,vertical:0,hp:[100,100,100,100,100],shattered:!1,fit:L,x:-3.15*M,z:1.9*M,vx:0,vz:0,energy:100,mass:1+(S.bal+S.hit-100)/290,loss:0,set:ql(S.index,s[M===1?0:1]),charge:0,cooldown:0,attackWait:0,parryReady:!1,recovery:0,active:null,chasing:!1,casts:0,wallTimer:0,buff:0,spin:0,rpm:Gl(S.speed),slow:0,stagger:0,out:!1,sign:M}}const u=h(n,1),l=h(e,-1);l.level=ns(0,a),l.read=o.read,l.personality=o.personality,l.thinkAt=0,l.threatAt=null,l.guardedAt=null;const f={a:u,b:l,field:Dc(o.world,0,0),time:0,hits:0,events:[],result:null,launched:!1};let p=2.7+i%7*.43,v=0,x=!1,m=null;function d(g,M,S){const L=Math.hypot(M.x-g.x,M.z-g.z)||1;if(g.level>=3&&g.chasing&&M.flow==="orbit"){const F=Math.min(.46,L/S)*(.57+.08*g.level),O=ph(g,M,L,F);g.vx=Math.cos(O)*S,g.vz=Math.sin(O)*S;return}g.vx=(M.x-g.x)/L*S,g.vz=(M.z-g.z)/L*S}f.launch=(g=0,M=0,S)=>{f.launched||(f.launched=!0,u.grace=l.grace=.32,d(u,{x:g,z:M},8+u.speed*.042),o.pvp?d(l,S??{x:0,z:0},8+l.speed*.042):d(l,{x:-.7,z:-1.2},7.6+l.speed*.034))};function _(g,M,S){if(!f.launched||f.result||!Bt(g,S))return!1;const L=g.set[S],F=S==="special",O=F&&g.index===2;return g.charge-=L.cost,g.casts++,g.active=L.id,g.chasing=S==="attack"||F&&!O,g.cooldown=g.attackWait=g.recovery=F?3:2,g.parryReady=S==="defense",g.avoided=!1,Af(g,M,S),g.buff=g.active==="shield"?ya.duration:O?3:g.chasing?1.45:2,(S==="dodge"||S==="feint")&&(g.buff=S==="dodge"?.32:.62,g.attackWait=g.cooldown=g.recovery=S==="dodge"?.68:.82),S==="breaker"&&(g.buff=2.25,g.cooldown=g.attackWait=g.recovery=3),g.recoil=0,g.lastInput=null,g.grace=.45,g.chasing&&d(g,M,(F?13.5:11.5)+g.speed*.022),g.active==="anchor"&&(g.slow=0,d(g,{x:0,z:0},Math.min(7,2*Math.hypot(g.x,g.z)))),f.events.push({kind:"ability",s:g,move:L,slot:S,x:g.x,z:g.z,angle:Math.atan2(M.z-g.z,M.x-g.x)}),!0}f.use=(g="special")=>_(u,l,g),o.pvp&&(f.useRival=g=>_(l,u,g));function b(){if(l.stun>0)return;const g=Math.hypot(l.x-u.x,l.z-u.z),M=l.level>=4,S=l.level===5,L=(S||l.personality==="Fırsatçı"&&l.level>=2)&&u.stun>0,F=l.read==="shield"||u.habits.shield>=2&&u.habits.shield>=u.habits.casts*.5,O=u.chasing||u.feint>0&&u.habits.bluff<=2;if(M){l.threatAt=O?l.threatAt??f.time:null;const K=(S?.16:.26)-(l.personality==="Savunmacı"?.05:0);if(l.threatAt!==null&&f.time-l.threatAt>=K&&g<(S?4.7:5.6)&&(Bt(l,"defense")||Bt(l,"dodge"))){l.intent=null,_(l,u,u.active==="breaker"||!Bt(l,"defense")||l.personality==="Atak"&&l.casts%3===1?"dodge":"defense"),p=f.time+2;return}if(l.guardedAt=Ho(u)?l.guardedAt??f.time:null,l.guardedAt!==null&&f.time-l.guardedAt>=K){l.intent=null,u.buff>1.25&&g>2.75&&Bt(l,"breaker")&&_(l,u,"breaker");return}}if(l.level>=2&&!M&&u.feint>0&&u.feint<.12&&g<5&&Bt(l,"defense")){l.intent=null,_(l,u,"defense"),p=f.time+2;return}if(l.intent){f.time>=l.intent.at&&(_(l,u,l.intent.slot),l.intent=null,p=f.time+[0,5,3.5,3,2.65,2][l.level]+(i+l.casts)%5*(S?.08:.45),l.personality==="Atak"&&(p-=.38),l.personality==="Sabırlı"&&(p+=.35));return}if(!L&&f.time<p||(L?l.attackWait:l.cooldown)>0||l.charge<An.hit)return;if(l.level>=2&&F&&u.charge>=u.set.defense.cost&&g<5.8&&g>2.1&&!L&&!u.chasing&&Bt(l,"feint")&&l.habits.bluff<1+Math.floor(f.time/12)){l.intent={slot:"feint",at:f.time+.72},f.events.push({kind:"warning",s:l,move:l.set.attack});return}if(nn(l.plan)&&l.sling===0&&!u.chasing&&!L||l.level>=3&&l.stationed&&g>3&&!u.chasing&&!L&&(l.energy<u.energy-3||u.flow==="orbit"&&l.dwell<2.6))return;const I=Math.hypot(l.x,l.z)>4.4||l.slow>0,k=(l.casts+i)%4;if(M&&u.chasing)return;if(l.level>=2&&u.active==="shield"&&u.buff>1.4&&Bt(l,"breaker")&&g>2.85){_(l,u,"breaker"),p=f.time+3;return}if(l.level>=2&&u.habits.rush>=2&&!u.charge&&g<4.6&&Bt(l,"special")&&l.index!==2){l.intent={slot:"special",at:f.time+.72},f.events.push({kind:"warning",s:l,move:l.set.special});return}const Y=((u.x-l.x)*(l.vx-u.vx)+(u.z-l.z)*(l.vz-u.vz))/Math.max(.001,g),B=l.level>=3&&u.sling>0&&Y>2&&g<(u.flow==="orbit"?2.12:4.3)&&!L&&Bt(l,"defense"),ie=l.personality==="Savunmacı"&&!L&&Y>3&&g<3.8||B||(M?I&&!L:I||u.chasing&&(l.stationed||u.sling>0||k===1)||l.stationed&&l.dwell<1.4);let ue=ie||k===3?"defense":"attack";if(!ie&&Bt(l,"special")&&k!==2&&(ue="special"),!B&&l.sling>0&&Bt(l,"attack")&&(ue="attack"),!(l.level===1&&l.charge<40&&!I&&!l.sling)){if(l.level>=3&&!ie){const K=l.index===2?u.sling>0:l.index===6?l.energy<95:!0;if(ue=Bt(l,"special")&&K&&!L?"special":"attack",S&&!L&&u.cooldown===0&&u.charge>=u.set.defense.cost&&l.charge<l.set[ue].cost+l.set.defense.cost&&l.energy>=u.energy&&!u.flow)return}(g<4.8||I||l.sling>0||L||l.level>=3&&(u.flow||l.plan==="intercept"))&&Bt(l,ue)?ue==="defense"||ue==="special"&&l.index===2?(_(l,u,ue),p=f.time+3.8):(l.intent={slot:ue,at:f.time+.72},f.events.push({kind:"warning",s:l,move:l.set[ue]})):p=f.time+.24}}function y(g,M,S,L){const F=Math.hypot(g.x,g.z)||1e-4,O=g.energy*.01;Rf(g,M,S,f.events,d),g.cooldown=g.cooldown>S+1e-9?g.cooldown-S:0,g.attackWait=g.attackWait>S+1e-9?g.attackWait-S:0,g.wallTimer=Math.max(0,g.wallTimer-S),g.wallDrag=Math.max(0,g.wallDrag-S),g.buff=g.buff>S+1e-9?g.buff-S:0,g.buff===0&&(g.parryReady=!1,g.active=null,g.combo=null,g.chasing=!1),g.stun=g.stun>S+1e-9?g.stun-S:0,g.recoil=Math.max(0,g.recoil-S),g.stagger=Math.max(0,g.stagger-S*2),g.slow=Math.max(0,g.slow-S),g.boost=Math.max(0,g.boost-S);const I=Ef(g,f.field,S)*((t===2&&g.setBonus==="ice"?1.2:1)*(.77+g.fit*.0046))/c.slide;if(g.wind||g.evasion||g.retreat||g.feint>0){const Y=Math.exp(-(g.wind?6:.85)*S);g.vx*=Y,g.vz*=Y}else if(g.stun>0){const Y=Math.exp(-1.9*I*S);g.vx*=Y,g.vz*=Y}else{const Y=ex(g,M,L,f.time,i,S,f.events);if(ms(g,4)&&!g.chasing){const G=.32*Math.sin(f.time*12)*I;Y.tx+=G,Y.tz-=G}const B=g.chasing,ie=Math.max(0,F-4.52),ue=(1.18+g.bal*.011+ie*ie*4.6)*I,K=B?42:(12.9+g.speed*.081)*I*(.74+.26*O),he=g.recoil>0?.11:g.slow>0?.45:1,Te=(g.recoil>0?.31:B?1.67:1.08)*I*(g.slow>0?1.45:1);tx(g,Y,S,I,ue,K,he,Te);const Re=Math.hypot(g.vx,g.vz),pe=B?16:g.recoil>0?21:(9.8+g.speed*.043)*gs(g);Re>pe&&(g.vx*=pe/Re,g.vz*=pe/Re)}g.x+=g.vx*S,g.z+=g.vz*S;const k=Math.hypot(g.x,g.z);if(k>=Qr){const Y=g.x/k,B=g.z/k,ie=g.vx*Y+g.vz*B;if(g.x=Y*(Qr-.02),g.z=B*(Qr-.02),ie<=0)return;const ue=g.stun>0?.22:o.world===6?.72:.4;o.world===6&&(g.vertical=Math.min(2.8,ie*.26));const K=g.stun>0?.4:.72;g.vx=(g.vx-Y*ie)*K-Y*ie*ue,g.vz=(g.vz-B*ie)*K-B*ie*ue,g.grace=.35;const he=hr(ie/10,.12,1);if(g.wallDrag=Math.max(g.wallDrag,he),g.wallTimer>0)return;g.energy=Math.max(0,g.energy-oa(1.1)),g.wallTimer=.45,f.events.push({kind:"wall",s:g,added:la(g,An.wall),x:g.x,z:g.z,nx:-Y,nz:-B,intensity:he,ground:t})}}function T(g,M){if(g.energy>0&&!g.out){if(g.flow==="center"){if(g.energy=Math.min(100,g.energy+M*Lf),g.centerClock-=M,g.centerClock<-1e-9){g.centerClock+=1;const L=la(g,An.center);L&&f.events.push({kind:"recharge",s:g,added:L})}}else if(!g.flow){const L=M*c.wear*(1.5-g.eff/100)*(1.3-g.fit/200)/4;g.energy=Math.max(0,g.energy-oa(L))}}const S=g.energy>0?nx(g):0;g.spin+=M*g.sign*S,g.rpm=Math.round(S*30/Math.PI)}function w(g,M,S,L,F){M.stun=hf,M.intent=null,M.lastInput=null,M.planUntil=0,M.grace=.2;const O=hr(F*.5,3,9),I=Math.max(0,O-(M.vx*S+M.vz*L));M.vx+=I*S,M.vz+=I*L,g.attackWait=Math.min(g.attackWait,Qu)}function A(g){const M=13/Math.hypot(g.x,g.z);g.vx=g.x*M,g.vz=g.z*M,g.out=!0}function C(){const g=l.x-u.x,M=l.z-u.z,S=Math.hypot(g,M)||1e-5;if(S>=2*Ju){x=!0;return}if(u.evasion||l.evasion){Ic(u,l,f.events),Ic(l,u,f.events);return}const L=v<=0||x&&(u.active==="shield"||l.active==="shield"||m?.chasing);x=!1;const F=g/S,O=M/S,I=(2*Ju-S)/2,k=Cr(l)?l:Cr(u)?u:null;u.x-=F*I,u.z-=O*I,l.x+=F*I,l.z+=O*I;const Y=u.vx*F+u.vz*O,B=-l.vx*F-l.vz*O,ie=B+Y;if(ie<=0)return;const ue=ie*1.69/(1/u.mass+1/l.mass);if(L)for(const[$,oe]of[[u,l],[l,u]])$.active==="breaker"&&$.chasing&&(oe.active==="shield"||oe.active==="anchor")&&(oe.active=null,oe.parryReady=!1,oe.buff=0,$.barriers++,f.events.push({kind:"breakGuard",s:$}));const K=($,oe)=>{const ke=oe.active==="ring"&&oe.index===2,Ne=oe.active==="shield",P=oe.active==="anchor",E=$.active==="ring",J=(.6*$.hit+.4*$.speed)*(.7+$.fit*.005)*(.6+$.energy*.004)*($.fury>0?1.2:1)*Pf($)*($.active==="breaker"&&$.chasing?2.25:1)*($.wind?.5:1)*(1+(gs($)-1)*.68)*(ke?$.buff>0?.42:.7:1)*hr(.48+ie*.055,.55,1.42),fe=Dn(oe)?2.4:1.5,ee=E?[1,3.1,1.55,2,1.28,1.35,1.4,fe,1.25,1.7][$.index]:$.active==="rush"?1.65:1,Ie=E?[2.6,1,1,1.6,1,1.3,1,fe,1.15,1.35][$.index]:$.active==="shove"?2.1:1,Me=(Ne?.7:P?.3:1)*(oe.stationed?.8:1),N=J*.034*(1.5-oe.guard/100)*ee*($.sling>0?1.25:1),q=Ne?N*ya.reflect:0,X=J*($.combo==="Yan darbe"?1.5:1)*.064*(1.5-oe.bal/100)*c.slide*Ie*($.sling>0?1.5:1)*Me;return{damage:oa(N-q),absorbed:oa(q),stagger:hr((N-q)*.076,.16,.9),push:X,recoil:ke?.63:Me,slow:E&&$.index===4&&!P}},he=K(u,l),Te=K(l,u);function Re($,oe,ke){const Ne=(o.world===6?1.21:1)*(($.setBonus==="titan"?.82:1)*(ue*oe.recoil+(L?oe.push:0)))/$.mass;$.vx+=ke*F*Ne,$.vz+=ke*O*Ne,L&&(o.world===6&&Ne>5&&($.vertical=Math.min(3,Ne*.24)),$.grace=.45,$.wind=$.feint=$.retreat=0,$.combo=null,$.sling>0&&($.launches++,$.sling=0),$.parryReady=!1,$.recoil=hr(oe.push*.035,.03,.32),$.stagger=oe.stagger,$.energy=Math.max(0,$.energy-oe.damage),oe.slow&&($.slow=2.5),$.loss+=oe.damage,$.active!=="anchor"&&($.buff=0,$.active=null,$.chasing=!1))}const pe=u.active==="ring"?u.index:l.active==="ring"?l.index:-1,G=pe>=0,Q=Ho,le=Q(u)||Q(l),we=($,oe,ke)=>L&&$.parryReady&&!Q(oe)&&!oe.stun&&ke>ie*.25,de=we(u,l,B)?u:we(l,u,Y)?l:null,Pe=de?.active==="shield"?de:null,Ue=de&&(!Pe||Kl(Pe))?de===u?l:u:null,D=Pe===u?Te.absorbed:Pe===l?he.absorbed:0;if(Pe){const $=Pe===u?he:Te;$.damage+=D,Pe.cooldown=Pe.attackWait=Pe.recovery=0,Pe===l&&(p=f.time+.45)}const ae=k&&(k===l?Y:B)>0?k:null,re=u.sling>0||l.sling>0,ne=u.chasing||l.chasing||re;function se($,oe,ke,Ne){if(!L||Q(oe)||$.stun)return;const P=$.active==="ring";if((Ne>ie*.25||$.chasing)&&j_(oe,f.events,P&&$.index===5),P&&$.index===8&&(oe.charge=Math.max(0,oe.charge-18)),P&&$.index===9&&($.haste=3),P&&$.index===6){const E=Math.min(100-$.energy,6,ke.damage*2);$.energy+=E,f.events.push({kind:"heal",s:$,healed:E})}}se(u,l,he,Y),se(l,u,Te,B),L&&(Uc(u,l,Y>ie*.25||u.chasing,f.events,Q(l)),Uc(l,u,B>ie*.25||l.chasing,f.events,Q(u)),Ue&&Pe&&(Pe.riposte=1.5,Pe.parries++));let _e=!1;if(L&&!ae){const $=Zu(u,l,Te.damage,f.hits,Q(u)),oe=Zu(l,u,he.damage,f.hits,Q(l));_e=$||oe}Re(u,Te,-1),Re(l,he,1),L&&(f.hits++,v=Qu,m=Pe,Ue===l&&w(u,l,F,O,ie),Ue===u&&w(l,u,-F,-O,ie),ae&&A(ae),f.events.push({kind:"hit",critical:_e,shield:Pe,reflected:D,parried:Ue,ejected:ae,sling:re,blocked:le,boosted:ne,added:la(u,An.hit),rivalAdded:la(l,An.hit),nx:F,nz:O,ground:t,intensity:hr(.12+ie/20+(G?.21:0),.16,1),x:(u.x+l.x)*.5,z:(u.z+l.z)*.5,special:G,ability:pe,ab:he.damage,ba:Te.damage}))}return f.step=(g,M,S=null)=>{if(!f.launched||f.result)return;f.time+=g,f.field=Dc(o.world,f.time,f.hits),v-=g,o.pvp||(Q_(f,i),l.level>=3&&f.field?.hot&&f.field.lava.some(O=>Math.hypot(O.x-l.x,O.z-l.z)<1.8)&&(l.plan=Math.hypot(l.x,l.z)<2?"left":"center",l.planUntil=f.time+.46),b()),y(u,l,g,M),y(l,u,g,S),["center","left","right"].includes(u.route)&&(u.habits[u.route]+=g),C(),ju(u,l,g,f.events),ju(l,u,g,f.events),T(u,g),T(l,g);const L=u.out||u.energy<=0,F=l.out||l.energy<=0;if(F||L||f.time>=90){const O=F||L?Number(F)-Number(L):Math.sign(u.energy-l.energy),I=F&&L?"Çift eleme":u.out||l.out?"Arena dışı":u.shattered||l.shattered?"Parçalanma":F||L?"Dönüş durdu":"Süre doldu";f.result={winner:O,reason:I}}},f}const rx=Math.PI*2;function sx(n){const e=[[6.63,.002],[6.64,.048],[6.67,.077],[6.71,.073],[6.72,.016],[6.86,.016],[6.88,.074],[6.92,.09],[7,.09],[7.05,.045],[7.05,-.13],[7.01,-.165]],t=new ot(new xc(e.map(([c,h])=>new ve(c,h)),192),new ps({color:5858417,metalness:.88,roughness:.31,side:Vt}));n.add(t);const i=new us(new Ir(.039,.049,.026,6),new ps({color:2107448,metalness:.8,roughness:.23}),36),r=new yt;for(let c=0;c<36;c++){const h=c*rx/36;r.position.set(Math.cos(h)*6.96,.095,Math.sin(h)*6.96),r.rotation.y=-h,r.updateMatrix(),i.setMatrixAt(c,r.matrix)}n.add(i);const s=[new dt(1,0,2,0),new dt(-1,0,2,0)],a=new Xe,o=new ot(new tn(5.86,6.89,192).rotateX(-Math.PI/2),new kn({uniforms:{pulses:{value:s},hue:{value:a}},vertexShader:`
      varying vec2 loc;
      void main(){
        loc=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 loc;
      uniform vec3 hue;
      uniform vec4 pulses[2];
      void main(){
        float radius=length(loc);
        vec2 dir=loc/radius;
        float flash=0.;
        for(int j=0;j<2;j++){
          vec4 wave=pulses[j];
          float front=length(dir-wave.xy);
          float dt=wave.z;
          float fade=1.-smoothstep(0.,.6,dt);
          flash+=wave.w*fade*(exp(-15.*front)+exp(-27.*abs(front-dt*1.52)));
        }
        float led=abs(radius-6.79);
        float rim=exp(-11.*led);
        float gain=.42*rim+flash*(rim+exp(-4.*abs(radius-6.34)));
        vec3 tint=mix(hue,vec3(1.,.87,.65),clamp(flash*.6,0.,.86));
        gl_FragColor=vec4(tint,gain);
        #include <colorspace_fragment>
      }`,blending:jn,transparent:!0,depthWrite:!1}));return o.position.y=.025,n.add(o),{reset(c){a.set(Nt[c].tone),s.forEach(h=>h.w=0)},contact(c){const h=Math.hypot(c.x,c.z)||1;s[c.s.sign===1?0:1].set(c.x/h,c.z/h,0,c.intensity)},update(c){for(const h of s)h.z=Math.min(.61,h.z+c)}}}function eh(n){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(64,64,0,64,64,64);for(const[r,s]of n)i.addColorStop(r,`rgba(255,255,255,${s})`);return t.fillStyle=i,t.fillRect(0,0,128,128),new Bh(e)}function ax(n){const e=eh([[0,1],[.1,.95],[.24,.72],[.5,.59],[.78,.22],[1,0]]),t=eh([[0,.07],[.24,.28],[.46,.48],[.7,.13],[1,0]]),i=new Es(2,2).rotateX(-Math.PI/2);function r(s,a){const o=new ot(i,new kt({map:s,transparent:!0,depthWrite:!1,blending:a?jn:gi,color:a?16777215:66569,toneMapped:!1}));return n.add(o),o.renderOrder=a?-1:-2,o}return()=>{const s=r(e,!1),a=r(t,!0),o=new ot(new tn(.93,.98,80).rotateX(-Math.PI/2),new kt({transparent:!0,opacity:0,blending:jn,depthWrite:!1,toneMapped:!1}));return n.add(o),(c,h,u,l,f)=>{const p=!c.out&&!c.shattered,v=h.height;if(s.visible=a.visible=p,s.position.set(h.x+.075+v*.16,.031,h.z-.039-v*.13),s.scale.set(1.21+v*.31,1,1.07+v*.27),s.material.opacity=.94/(1+v*1.72),a.position.set(h.x,.034,h.z+[.025,.24,.14][u]),a.scale.set(1.3,1,u===1?1.72:1.36),a.material.color.set(l),a.material.opacity=([.19,.64,.39][u]+(c.buff?.38:0))/(1+v),f<0&&o.position.set(c.x,.045,c.z),o.visible=f>=0&&f<.38,o.visible){const x=f/.38;o.material.color.set(l),o.material.opacity=(1-x)**2,o.scale.setScalar(.62+1.52*(1-(1-x)**2))}}}}const ox=n=>Math.max(0,Math.min(1,n)),df=n=>(n.lift??0)+(n.evasion?.36*Math.sin(Math.PI*n.evasion/.32):0);function lx(n,e,t,i,r=!1){const s=1-n.energy/100,a=Math.hypot(n.vx,n.vz),o=n.energy===0&&!n.out&&!n.shattered,h=(e+(o?0:t))*(n.sign*7.6)+n.sign*1.3,u=n.flow==="orbit"?.082:0,l=Math.max(1,Math.hypot(n.x,n.z)),f=(n.chasing?.19:.055)*Math.min(1,a/7)-n.stagger*.32,p=r?.42:1,v=i?p*(.026+(n.stun>0?.21:0)+n.stagger*.27+s**4*.29+(n.hp[4]<=50?.067:0)):.018;let x=Math.cos(h)*v+p*(f*n.vx/Math.max(1,a)-u*n.x/l),m=Math.sin(h)*v+p*(f*n.vz/Math.max(1,a)-u*n.z/l);const d=ox(t/.52);if(o){const M=d*d*(3-2*d),S=1.32+.13*Math.sin(21*t)*Math.exp(-4*Math.max(0,t-.4));x=x*(1-M)+S*M*n.sign,m=m*(1-M)+.31*M}const _=Math.hypot(x,m),b=Math.sin(_),y=Math.cos(_),T=df(n),w=Math.max(.565*y+.041*b,.214*y+.55*b,.05*y+.647*b,.846*b-.07*y),A=(.5-.29*d)*(b/(_||1)),C=i?n.spin:e*.39*n.sign,g=o?n.sign*2.2*(1-Math.exp(-6*t)):n.sign*n.rpm*Math.PI/30*(1-Math.exp(-1.9*t))/1.9;return{x:n.x+x*A,y:w+T,z:n.z+m*A,yaw:C+g,pitch:m,roll:-x,height:T}}function cx(n,e){const t=[.5,0,-.41,-.86,-1.31][n],i=[2.31,1.78,1.58,1.07,.45],r=9+n*1.2,s=36,a=-1.43-t;let o=e,c=r,h=0;for(let v=0;v<3;v++){const x=(c+Math.sqrt(c*c+2*s*(h-a)))/s;if(o<x)break;o-=x,c=(s*x-c)*.32,h=a}const u=Math.max(0,h+c*o-.5*s*o*o-a),l=Math.sin(e*(6+n)+n)*Math.min(.74,u*.66),f=n*2.4,p=(7.7+n*.68)*(1-Math.exp(-2.2*e));return{x:Math.cos(f)*p,z:Math.sin(f)*p,y:a+u+.44*i[n]*Math.abs(l),tilt:l,yaw:(7+3*n)*(1-Math.exp(-2*e))*.5}}const pf=[16756265,16726380,6815694,9547007,7925759,15891455,10419777,16730160,4128732,16764752],No=2*Math.PI,zi=36;function ux(){const n=new pt,e=new Ct(new Float32Array(zi*9),3),t=new Ct(new Float32Array(zi*9),3);e.setUsage(os),n.setAttribute("position",e),n.setAttribute("color",t);const i=[];for(let s=0;s<zi-1;s++)for(const a of[3*s,3*s+1])i.push(a,a+1,a+3,a+3,a+1,a+4);n.setIndex(i);const r=new ot(n,new kt({transparent:!0,vertexColors:!0,blending:jn,depthWrite:!1,side:Vt}));return r.frustumCulled=!1,r}function hx(n){const e=new Pt,t=Array.from({length:6},ux);e.add(...t),n.add(e);const i=new Xe;let r,s,a,o,c,h,u;function l(){e.visible=!1}l();function f(v){s=v.slot==="special"?v.s.index:v.move.id,s==="feint"&&(s="rush"),i.set({combo:16762934,dodge:5242862,breaker:16725576}[s]??pf[s]??(s==="rush"?16746041:16765558)),a=s===4||s===9?6:s===5||s===0?4:s==="shove"||s===6||s===3?3:2,o=v.angle,c=v.x,h=v.z,r=0,u=v.slot==="special"?.68:.45,e.visible=!0,t.forEach((x,m)=>{if(x.visible=m<a,!x.visible)return;const{color:d}=x.geometry.attributes;for(let _=0;_<zi;_++){const b=Math.sin(_/(zi-1)*Math.PI)**.5;d.setXYZ(_*3,0,0,0),d.setXYZ(_*3+1,b*i.r*1.7,b*i.g*1.7,b*i.b*1.7),d.setXYZ(_*3+2,b*(i.r+.64),b*(i.g+.64),b*(i.b+.64))}d.needsUpdate=!0})}function p(v,x){if(!e.visible)return;if(r>=u)return l();const m=r/u;r+=x,(v.chasing||s===2||s==="breaker"||s==="dodge"||s==="combo")&&(c=v.x,h=v.z,v.chasing&&(o=Math.atan2(v.vz,v.vx))),e.position.set(c,0,h),e.rotation.y=-o;for(let d=0;d<a;d++){const _=t[d],b=_.geometry.attributes.position,y=d%2?1:-1,T=No*d/a;_.material.opacity=Math.min(1,(1-m)*2.1);for(let w=0;w<zi;w++){const A=w/(zi-1),C=1-A;let g=T+m*6-A*2,M=1+m*.75,S=.6,L=.26;switch(s){case"combo":M=.87+m*1.6,g=T+A*3.1+7*m,S=.18+A*1.22;break;case"breaker":M=.88+m*.56,g=y*(A*3.14+m*4),S=.35+.96*C;break;case"dodge":M=1+A*2,g=Math.PI+y*(.2+.65*A),S=.18+.45*A;break;case"rush":g=y*(.19+A*2.7+m*.68),M=1.08+A*A*1.64+m*.38,S=.32+.59*A;break;case"shove":{const k=Math.max(0,m-d*.14);g=(A-.5)*2.83,M=.9+k*2,S=.16+d*.18,L=.25;break}case 0:g=Math.PI+y*(.95-A*.78),S=.42+Math.floor(d/2)*.31+.22*Math.sin(9*m+A*4),M=1+A*(3-d*.42)+m*.35;break;case 1:g=y*((A-.46)*2.56+.67-2*m),S=.4+(y*(A-.5)+.5)*.46,M=1.15+m*.75,L=.42;break;case 2:g=T+A*2.7+m*8,S=.76+.5*Math.sin(g),M=1.24;break;case 3:g=y*(.14+d*.27+A*2.5)+Math.sin(Math.round(A*8)*16+d+m*22)*.17,M=1+A*1.54,L=.16;break;case 4:g=T+.24*C+m*1.6,M=.87+A*(.64+1.25*m),S=.32+.6*A,L=.34;break;case 5:g=T-A*3.9+m*10,S=.13+A*1.42,M=.9+A*.72+m*.48;break;case 6:g=T+m*6+A*3.6,M=.65+C*1.7*(1-m),S=.22+A*.78;break;case 8:g=T+A*No+m*4,M=.68+A*1.2,S=.78+y*.62*Math.sin(A*No*2);break;case 9:g=T+A*.92+m*5,M=.75+Math.sin(A*Math.PI)*1.56,S=.39+A*.56;break;case 7:g=y*(.05+1.98*A),M=(1.01+m*.43)/Math.max(.62,Math.cos(g)),S=.33+.56*A,L=.45;break}const F=Math.cos(g),O=Math.sin(g),I=L*Math.sin(Math.PI*A)**.6;b.setXYZ(w*3,(M-I)*F,S-.1,(M-I)*O),b.setXYZ(w*3+1,(M-I*.21)*F,S,(M-I*.21)*O),b.setXYZ(w*3+2,M*F,S+.03,M*O)}b.needsUpdate=!0}}return{cast:f,update:p,reset:l}}const fx=new U(0,1,0),es=new U,dx=new U(0,0,1),qn={blending:jn,transparent:!0,depthWrite:!1},px=[{hot:16760424,chip:13271889,drag:3.4,rebound:.14,aspect:.76},{hot:11599862,chip:13172727,drag:1.9,rebound:.41,aspect:.33},{hot:11855871,chip:13761279,drag:1.1,rebound:.25,aspect:.57}];function mx(){const e=new Uint8Array(16384).fill(255);for(let i=0;i<4096;i++){const r=(i%64+.5)/64-.5,s=(Math.floor(i/64)+.5)/64-.5,a=(r*r+s*s)*4;e[i*4+3]=Math.round(255*(.77*Math.exp(-15*a)+.23*Math.exp(-4*a)))}const t=new fc(e,64,64);return t.magFilter=t.minFilter=Mn,t.needsUpdate=!0,t}function gx(n,e){const t=new Pt;n.add(t);function i(){const I=new o0(new zh({...qn,map:e,depthTest:!1}));return I.renderOrder=4,t.add(I),I}const r=i(),s=i(),a=new tn(.963,1,80),o=new tn(.938,1,36,1,-1.12,2.24),c=new ot(a,new kt(qn)),h=new ot(a,new kt(qn));for(const I of[c,h])I.rotation.x=-Math.PI/2,I.position.y=.051,t.add(I);const u=new us(new Qt(.021,.021,1),new kt({...qn}),64),l=new us(new Ss(.065),new kt({transparent:!0,depthWrite:!1}),20),f=new yt,p=Array.from({length:u.count},()=>({color:new Xe})),v=Array.from({length:l.count},()=>({color:new Xe}));for(const I of[u,l])I.frustumCulled=!1,I.instanceMatrix.setUsage(os),I.setColorAt(0,p[0].color),I.instanceColor.setUsage(os),t.add(I);let x;function m(){return x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296}const d=new Ct(new Float32Array(324),3),_=new Ba(new pt().setAttribute("position",d),new bs({...qn,color:12446463}));_.frustumCulled=!1,t.add(_);function b(I,k){let Y=0;for(let B=0;B<6;B++){const ie=I+B*Math.PI/3,ue=(1+m()*.9)*k;let K=0,he=.7,Te=0;for(let Re=1;Re<=9;Re++){d.setXYZ(Y++,K,he,Te);const pe=Re/9,G=.48*(m()-.5);K=ue*pe*Math.cos(ie)+G*Math.sin(ie),Te=ue*pe*Math.sin(ie)-G*Math.cos(ie),he=.75+Math.sin(pe*Math.PI)*.5+m()*.21,d.setXYZ(Y++,K,he,Te)}}d.needsUpdate=!0}let y=0,T=0,w=1,A=0,C=0,g,M=!1,S=!1;t.visible=!1;function L(I){const{x:k,z:Y,nx:B,nz:ie,intensity:ue,special:K,ground:he}=I;x=Math.round(42991*k+72383*Y+ue*1e3),M=I.kind==="wall",g=px[he];const Te=!!I.parried;S=Te||I.critical,y=0,T=(.32+.68*ue)*(M?.56:K?1.3:I.boosted?1.12:1),w=.44+T*.94+(S?.13:0),t.position.set(k,0,Y),t.visible=!0;const Re=I.shield&&Te?16764760:I.blocked?5630719:I.boosted&&!K?16733985:pf[I.ability]??[16742937,6225907,9166847][he],pe=Math.atan2(ie,B)+(I.parried?.sign===1||I.shield?.sign===-1?Math.PI:0),G=M||Te||!!I.shield;c.geometry=h.geometry=G?o:a,c.rotation.z=h.rotation.z=-pe,c.material.color.set(I.sling&&!I.shield?16766549:Re),h.material.color.set(Te?16772529:16757841),h.visible=!1,r.material.color.set(I.blocked||K?Re:g.hot),s.material.color.set(I.blocked?15072511:16774877),s.material.rotation=Math.PI/2-pe,_.visible=I.ability===3,_.visible&&b(pe,T),A=Math.min(p.length,Math.round(8+34*T+(S?9:0)));for(let Q=0;Q<A;Q++){const le=p[Q],we=(m()+m()-1)*(G?1.36:1.84),de=pe+(G?0:Q%2?Math.PI/2:-Math.PI/2)+we,Pe=(2+m()*7.5)*(.64+T*.62);le.vx=Math.cos(de)*Pe,le.vz=Math.sin(de)*Pe,le.vy=m()*5.5+.3,le.life=.16+m()*.36,le.thickness=.65+m()*.92,le.length=(.19+Pe*.027)*(S?1.22:1),le.color.set(Q%3?I.blocked?Re:g.hot:Q%2?16777215:Re).multiplyScalar(1.7)}C=Math.min(v.length,Math.ceil((I.blocked?5:13)*T));for(let Q=0;Q<C;Q++){const le=v[Q],we=pe+(m()-.5)*(G?2.6:Math.PI*2),de=m()*5+1;le.vx=Math.cos(we)*de,le.vz=Math.sin(we)*de,le.vy=m()*3.85+1,le.r=.5+m(),le.color.set(g.chip).multiplyScalar(.5+.65*m()),le.land=(le.vy+Math.sqrt(le.vy*le.vy+4))/20,le.rebound=(20*le.land-le.vy)*g.rebound}}function F(I,k,Y,B){const ie=I===u,ue=ie?2.4:g.drag,K=Math.exp(-ue*B),he=(1-K)/ue;let Te=0;for(let Re=0;Re<Y;Re++){const pe=k[Re];if(ie){const G=.64+pe.vy*B-10*B*B;if(B>=pe.life||G<.03)continue;f.position.set(pe.vx*he,G,pe.vz*he),es.set(pe.vx*K,pe.vy-20*B,pe.vz*K).normalize(),f.quaternion.setFromUnitVectors(dx,es);const Q=1-B/pe.life,le=pe.thickness*Q;f.scale.set(le,le,pe.length*Q)}else{const G=B-pe.land;if(G>pe.rebound/10)continue;const Q=G<0?.13+pe.vy*B-10*B*B:.03+pe.rebound*G-10*G*G;f.position.set(pe.vx*he,Q,pe.vz*he),f.rotation.set(pe.vx*B*3,pe.vz*B*2,B*8),f.scale.set(pe.r,pe.r*g.aspect,pe.r*.72)}f.updateMatrix(),I.setColorAt(Te,pe.color),I.setMatrixAt(Te++,f.matrix)}I.count=Te,I.visible=Te>0,Te&&(I.instanceMatrix.needsUpdate=I.instanceColor.needsUpdate=!0)}function O(I){if(!t.visible)return;const k=y;if(y+=I,k>.67){t.visible=!1;return}_.visible&&(_.material.opacity=Math.max(0,1-k/.255)*(.85+.15*Math.cos(k*100)),_.visible=k<.255),r.position.y=s.position.y=.64,r.visible=k<.22,s.visible=k<.14;const Y=Math.min(T,1);r.material.opacity=Math.max(0,1-k/.22)**2*Y,s.material.opacity=Math.max(0,1-k/.14)*Y;const B=(1.92+2*k)*w;r.scale.set(B,B,1),s.scale.set((3.5+7*k)*w,.24*w,1),c.visible=k<.34,c.scale.setScalar((.29+2.15*(1-Math.exp(-k*7)))*w),c.material.opacity=Math.max(0,1-k/.34)**1.5*(M?.44:.73),h.visible=S&&k>.05&&k<.42,h.visible&&(h.scale.setScalar((.23+1.86*(1-Math.exp(-7*(k-.05))))*w),h.material.opacity=.4*(1-(k-.05)/.37)**2),F(u,p,A,k),F(l,v,C,k),l.material.opacity=Math.max(0,1-k/.63)}return{start:L,tick:O,reset(){t.visible=!1}}}function vx(n){const e=mx(),t=Array.from({length:4},()=>gx(n,e));let i=0;return{emit(r){t[i++%t.length].start(r)},tick(r){t.forEach(s=>s.tick(r))},reset(){t.forEach(r=>r.reset())}}}function _x(n){const e=new Pt;n.add(e);const t=new Ba(new d0(new _c(1.13,1)),new bs({...qn,color:3591935})),i=new ot(new Va(1.126,32,18),new kn({...qn,uniforms:{tint:{value:t.material.color}},vertexShader:`
        varying float rim;
        void main() {
          vec4 eye = modelViewMatrix * vec4(position, 1.0);
          vec3 view = isOrthographic ? vec3(0., 0., 1.) : normalize(-eye.xyz);
          float cosine = abs(dot(normalize(normalMatrix * normal), view));
          rim = pow(max(0., 1. - cosine), 2.3);
          gl_Position = projectionMatrix * eye;
        }`,fragmentShader:`
        uniform vec3 tint;
        varying float rim;
        void main() {
          gl_FragColor = vec4(tint, 0.045 + 0.84 * rim);
          #include <colorspace_fragment>
        }`}));e.add(t,i);const r=Array.from({length:3},(y,T)=>{const w=new tn(.94+T*.053,.955+T*.053,46,1,T*2.094,1.46),A=new ot(w,new kt({...qn,side:Vt}));return A.rotation.x=-Math.PI/2,e.add(A),A}),s=new pt,a=30,o=.285,c=[0,.37,.87,.37,0],h=c.length,u=new Ct(new Float32Array(a*h*3),3).setUsage(os),l=new Ct(new Float32Array(a*h*4),4).setUsage(os),f=[];for(let y=0;y<a-1;y++)for(let T=0;T<h-1;T++){const w=y*h+T;f.push(w,w+1,w+h,w+h,w+1,w+h+1)}s.setIndex(f),s.setAttribute("position",u),s.setAttribute("color",l);const p=new ot(s,new kt({...qn,vertexColors:!0,side:Vt,forceSinglePass:!0}));p.frustumCulled=!1,n.add(p);const v=Array.from({length:a},()=>({})),x=new Xe;let m=0,d=0;function _(y){x.set(y),m=d=0,p.visible=!1,e.visible=!1,r.forEach(T=>T.material.color.copy(x))}function b(y,T,w){const A=y.buff>0||y.sling>0?1.5:1,C=df(y);e.position.set(y.x,.71+C,y.z),e.rotation.y=y.spin*.34,e.visible=w&&!y.out&&y.energy>0,e.scale.setScalar(y.buff?1.12:1),t.visible=i.visible=y.active==="shield"||y.active==="anchor"||y.active==="ring"&&y.index===2;const g=Kl(y);t.material.color.set(g?16763456:y.active==="anchor"?3997646:4509183),t.material.opacity=g?.54:.23+.06*Math.sin(15*y.buff),r.forEach((M,S)=>{M.material.opacity=Math.min(1,(1-S*.22)*Math.min(1,y.rpm/490)*A),M.material.color.set(g?16768883:t.visible?6683391:y.sling>0?16765522:y.stationed?5242816:y.chasing?16747061:y.slow>0?10139631:x)});for(let M=0;M<m;M++)v[M].age+=T;for(;m&&v[m-1].age>o;)m--;if(e.visible){d+=T,(!m||d>=1/90)&&(v.unshift(v.pop()),m=Math.min(a,m+1),d=0);const M=v[0];M.x=y.x,M.z=y.z,M.y=.048+C,M.age=0,M.power=A*Math.min(1,Math.hypot(y.vx,y.vz)/6)}if(p.visible=m>1,!!p.visible){for(let M=0;M<m;M++){const S=v[M],L=v[Math.min(M+1,m-1)],F=v[Math.max(0,M-1)],O=1-S.age/o;es.set(L.x-F.x,0,L.z-F.z).cross(fx).normalize().multiplyScalar(.52*O*S.power);for(let I=0;I<h;I++){const k=2*I/(h-1)-1,Y=h*M+I;u.setXYZ(Y,S.x+es.x*k,S.y,S.z+es.z*k);const B=k===0?.08:0;l.setXYZW(Y,x.r+B,x.g+B,x.b+B,Math.min(1,c[I]*O*O*S.power))}}u.needsUpdate=!0,l.needsUpdate=!0,s.setDrawRange(0,(m-1)*(h-1)*6)}}return{reset:_,update:b}}const th=2*Math.PI,ca=160,Li=4389820,fr=16762696,ko=16742489;function xx(n){function e(d,_,b,y,T=!1){const w=new ot(d,new kt({color:_,opacity:y,transparent:!0,side:Vt,depthWrite:!1,blending:T?jn:gi}));return w.position.y=b,n.add(w),w}function t(d,_,b,y,T,w=!1){const A=new tn(d-_,d,ca).rotateX(-Math.PI/2);return e(A,y,b,T,w)}const i=t(cn.radius,cn.radius-.001,.007,Li,.12),r=t(cn.radius,.045,.018,Li,.86),s=t(cn.radius+.105,.085,.02,Li,1,!0),a=t(cn.radius,.04,.026,Li,.8,!0),o=new us(new Qt(.026,.024,.105),new kt({color:Li,transparent:!0,opacity:.84}),40),c=new yt;for(let d=0;d<40;d++){const _=d*th/40;c.position.set(Math.sin(_)*1.66,.022,Math.cos(_)*1.66),c.rotation.y=_,c.updateMatrix(),o.setMatrixAt(d,c.matrix)}n.add(o);const h=[cn.inner,cn.outer].map(d=>t(d,.025,.013,fr,.4)),u=t(Qr+.72,Qr+.72-Hl,.011,16720954,.17),l=t(Hl,.055,.029,16728918,.8),f=t(1.2,.105,.11,fr,1),p=[t(5.55,.071,.022,fr,.97),t(5.44,.052,.025,ko,.93)],v=[0,1].map(()=>t(1.1,.07,.08,fr,.94,!0)),x=new us(new Ss(.037),new kt({color:Li,transparent:!0,opacity:.92,blending:jn,depthWrite:!1}),26);x.frustumCulled=!1,n.add(x);function m(d,_){const{a:b,b:y}=d,T=b.capture>0?b:y.capture>0?y:null,A=Dn(b)&&Dn(y)?16753206:T===y?ko:Li,C=T?.stationed,g=_*1.2%1;for(const S of[i,r,s,a,o,x])S.material.color.set(A);if(s.geometry.setDrawRange(0,Math.floor((T?.capture||0)*ca)*6),i.material.opacity=(C?.32:T?.17:.075)+Math.sin(_*4)*.034,a.visible=!!C,a.scale.setScalar(1+.46*g),a.material.opacity=1-g,o.rotation.y=_*(C?.65:.09),x.visible=!!C,C){for(let S=0;S<26;S++){const L=(_*1.35+S*.619)%1,F=_*.81+S*2.39;c.position.set(Math.cos(F)*1.23,.1+L*1.48,Math.sin(F)*1.23),c.scale.set(1-L,2.6*(1-L),1-L),c.updateMatrix(),x.setMatrixAt(S,c.matrix)}x.instanceMatrix.needsUpdate=!0}for(const S of h)S.visible=!b.stun&&!y.stun&&(nn(b.route)||b.lap>.22);const M=b.stun>0?b:y.stun>0?y:null;if(u.visible=l.visible=f.visible=!!M&&!d.result,u.visible){const S=Cr(M),L=Math.sin(_*19);u.material.opacity=(S?.32:.15)+.055*L,l.material.opacity=.85+L*.15,f.position.set(M.x,.11,M.z),f.material.color.set(S?16724804:fr),f.geometry.setDrawRange(0,Math.ceil(M.stun/hf*ca)*6)}[b,y].forEach((S,L)=>{const F=p[L],O=v[L];F.visible=!M&&S.lap>.025&&(nn(S.route)||S.lap>.22),F.geometry.setDrawRange(0,Math.floor(S.lap*ca)*6),F.rotation.y=-Math.atan2(S.z,S.x)-(S.winding<0?S.lap*th:0),O.visible=!S.stun&&!S.out&&(S.sling>0||S.braking>0||!!S.intent),O.position.set(S.x,.08,S.z),O.scale.setScalar(1.08+Math.sin(_*17)*.1),O.material.color.set(S.intent?16722968:S.braking>0?ko:fr)})}return m}const ua=Math.PI*2;function Mx(n){const e=rn.map(()=>new Pt),[,t,i,r,s,a,o]=e;n.add(...e);function c(m,d,_,b=1,y=.019){const T=new ot(d,new kt({color:_,transparent:!0,opacity:b,depthWrite:!1,side:Vt}));return T.position.y=y,m.add(T),T}function h(m,d,_,b,y,T,w=80){const A=c(m,new tn(d,_,w),b,y,T);return A.rotation.x=-Math.PI/2,A}e.slice(1).forEach((m,d)=>h(m,6.37,6.45,rn[d+1].tint,.92,.012));const u=Array.from({length:3},()=>{const m=new Pt;t.add(m);const d=h(m,0,1,16726032,.2,.011),_=h(m,.95,1,16755554,.9,.016);for(let y=0;y<16;y++){const T=c(m,new tn(.9,.94,9,1,y*ua/16,.24),16769448,.92);T.rotation.x=-Math.PI/2}const b=Array.from({length:9},()=>c(m,new Ss(.045),16758341,.98));return{pool:m,fill:d,rim:_,embers:b}}),l=[];for(let m=0;m<8;m++){const d=new Pt;i.add(d);const _=6.1-m*.43;h(d,_-.43,_,1141668,.28,.011);const b=[];for(let y=0;y<36;y++){const T=ua*(y+m*.45)/36,w=(C,g)=>new U(Math.sin(T+C)*g,.017,Math.cos(T+C)*g),A=w(.025*Math.cos(y*4),_-.2);b.push(w(0,_),A,A,w(-.018,_-.43),A,w(.082,_-.29))}d.add(new Ba(new pt().setFromPoints(b),new bs({color:12645887,transparent:!0,opacity:.82}))),l.push(d)}const f=[-1,1].map(m=>{const d=new Pt;d.position.x=m*5.78,r.add(d);for(let _=0;_<4;_++){const b=c(d,new tn(.48+_*.43,.53+_*.43,56,1,m>0?1.95:-1.2,2.4),16777215,.89);b.rotation.x=-Math.PI/2}return d}),p=Array.from({length:15},(m,d)=>{const _=new Pt;s.add(_);for(const y of[-1,1]){const T=c(_,new Qt(.45,.025,.069),10223597,.63);T.rotation.y=y*.74,T.position.z=.15*y}const b=c(_,new Qt(.66,.022,.048),10551294,.4);return b.position.x=-.44,_}),v=[-1,1].map(m=>{const d=c(a,new Qt(2.7,.01,.84),448681,.59);d.position.z=m*4.35;for(let y=-3;y<=3;y++){const T=c(a,new Qt(.09,.01,.76),12058607,.92,.029);T.rotation.y=.37,T.position.z=d.position.z,T.position.x=y*.36}const _=new Pt;a.add(_);const b=new ot(new Ir(.47,.57,.47,12),new ps({color:3423311,metalness:.72,roughness:.35}));b.position.y=.25,_.add(b),h(_,.26,.47,16757042,1,.5,12),h(_,.13,.19,16736536,1,.51,12);for(let y=0;y<8;y++){const T=c(_,new Qt(.13,.26,.13),16755746,1,.23);T.position.x=.52*Math.cos(y*ua/8),T.position.z=.52*Math.sin(y*ua/8)}return _});h(o,0,6.32,1317448,.5,.009);for(let m=0;m<36;m++){const d=h(o,.17,.23,12832255,.28,.014,16),_=2.1+m%8*.47;d.position.x=_*Math.cos(m*2.4),d.position.z=_*Math.sin(m*2.4),d.scale.setScalar(.4+m%7*.27)}const x=h(o,4.95,4.99,11118591,.7,.014);return x.scale.y=.52,(m,d)=>{e.forEach((_,b)=>_.visible=b===m?.id),m&&(m.lava&&u.forEach(({pool:_,fill:b,rim:y,embers:T},w)=>{_.position.set(m.lava[w].x,0,m.lava[w].z),_.scale.setScalar(m.radius),_.rotation.y=d*.5,b.material.opacity=m.hot?.64+.13*Math.sin(d*9):.18,y.visible=m.hot,T.forEach((A,C)=>{A.visible=m.hot;const g=(d*1.52+C*.33)%1;A.position.set(Math.cos(C*4)*.68,g*.48,Math.sin(C*4)*.68),A.scale.setScalar(1-g)})}),m.id===2&&l.forEach((_,b)=>_.visible=b<m.cracks),m.pole&&f.forEach((_,b)=>_.children.forEach((y,T)=>{y.material.color.set(b===+(m.pole>0)?16742367:7332351),y.material.opacity=.53+.45*Math.cos(d*4+T*1.5)})),m.wind&&p.forEach((_,b)=>{const y=Math.atan2(m.wind.z,m.wind.x),T=(d*2.7+b*3.71)%12-6,w=(b%5-2)*1.77;_.visible=Math.hypot(T,w)<5.55,_.rotation.y=-y,_.position.set(T*Math.cos(y)-w*Math.sin(y),0,T*Math.sin(y)+w*Math.cos(y))}),m.bumpers&&v.forEach((_,b)=>{_.position.set(m.bumpers[b].x,0,m.bumpers[b].z),_.rotation.y=d*3}),m.id===6&&(x.rotation.z=d*.21))}}const ai=2*Math.PI;function yx(n){const e=document.createElement("canvas");e.width=e.height=1536;const t=e.getContext("2d");t.translate(768,768);let i=1123;function r(){return i=i*16807%2147483647,i/2147483647}const s=t.createRadialGradient(-120,-190,0,0,0,687),[a,o,c,h]=[["#ab7650","#684432","#342522","#ff6927"],["#418f98","#245667","#092831","#1cfad6"],["#8eb5cd","#507795","#1a3252","#5bd2ff"]][n];s.addColorStop(0,a),s.addColorStop(.71,o),s.addColorStop(1,c),t.fillStyle=s,t.fillRect(-768,-768,1536,1536);const u=(x,m,d,_=0,b=ai)=>{t.strokeStyle=d,t.lineWidth=m,t.beginPath(),t.arc(0,0,x,_,b),t.stroke()},l=t.getImageData(0,0,1536,1536),f=l.data;for(let x=0;x<f.length;x+=4){let m=1+(r()-.5)*[.41,.038,.15][n];for(let d=0;d<3;d++)f[x+d]*=m}if(t.putImageData(l,0,0),n===0)for(let x=0;x<12500;x++)t.fillStyle=r()<.5?"#25131646":"#ffdda831",t.beginPath(),t.ellipse(r()*1332-666,r()*1332-666,r()**4*6+.6,r()*2+.7,r()*ai,0,ai),t.fill();else if(n===1){t.save(),t.rotate(.56);for(let x=0;x<27;x++)t.fillStyle="#78f4ff0c",t.fillRect(r()*1440-720,-720,r()*120,1440);t.strokeStyle="#a4ffff37",t.lineWidth=2;for(let x=-8;x<9;x++)t.beginPath(),t.moveTo(-720,x*100),t.lineTo(720,x*100),t.stroke(),t.rotate(Math.PI/2);t.restore()}else{let x=function(m,d,_,b,y){t.strokeStyle="#d0f5ff71",t.lineWidth=y;for(let T=0;T<b;T++){const w=_+r()-.5,A=r()*29+5;t.beginPath(),t.moveTo(m,d),m+=Math.cos(w)*A,d+=Math.sin(w)*A,t.lineTo(m,d),t.stroke(),y>1&&r()>.68&&x(m,d,_+r()*2.8-1.4,5,y*.44)}};var v=x;for(let m=0;m<40;m++){let d=r()*ai;x(Math.cos(d)*660,Math.sin(d)*660,d+Math.PI,r()*24,r()*2.6+1)}}for(let x=0;x<490;x++){let m=r()*ai;u(r()*620,r()*2,"#ffffff0c",m,m+r()*1.2)}for(const x of[151,166,437,600,606])u(x,3,"#f2efdd54");for(let x=0;x<8;x++){let m=x*ai/8;u(536,4,"#fffeec96",m+.033,m+.751),u(534,14,"#ecfdff68",m+.12,m+.16),u(534,14,"#ecfdff68",m+.18,m+.22),u(598,20,"#fff8dce0",m-.007,m+.007),u(171,9,"#ffffff88",m+.07,m+.65)}t.fillStyle="#ffffff42",t.fill(new Path2D("M-108 -78H-57L-1 17 57 -78H108L2 88ZM-33 -78H33L0 -26Z")),u(745,208,"#0a0d14"),u(661,14,"#636c7a"),u(666,3,"#c0c6d2"),u(690,37,"#252a33"),u(733,9,"#353e51"),t.shadowColor=h,t.shadowBlur=18,u(640,6,h);for(let x=0;x<12;x++){let m=ai*x/12;u(692,11,h,m+.05,m+.48)}t.shadowBlur=0;for(let x=0;x<180;x++){let m=ai*x/180;u(715,8,"#9da7b179",m,m+.009),x%15===0&&(u(683,70,"#38404c",m-.023,m+.023),u(681,68,"#121721",m-.017,m+.017),u(684,13,"#747f8e",m-.01,m+.01))}const p=new Bh(e);return p.colorSpace=jt,p.anisotropy=4,p}const Fo=(n,e={})=>new kt({color:n,...e});let ha;function bx(){if(ha)return ha;const n=new sf({alpha:!0,antialias:!0}),e=new Ll,t=Y_();af(e,n);const i=matchMedia("(prefers-reduced-motion: reduce)"),r=sx(e),s=ax(e);let a=0;const o=[],c=[],h=[],u=vx(e),l=new U,f=new ot(new Ir(7.05,6.94,.4,128),new ps({color:3423558,metalness:.78,roughness:.37}));f.position.y=-.22,e.add(f);const p=Fo(16777215,{toneMapped:!1}),v=new ot(new pc(7.05,128),p);v.rotation.x=-Math.PI*.5,e.add(v);const x=xx(e),m=Mx(e),d=new Pt;e.add(d);const _=(K,he,Te,Re,pe)=>{const G=new ot(K,he);return e.add(G),G.position.set(Te,Re,pe),G},b=new tn(.965,1,64),y=_(b,Fo(16777215,{transparent:!0,opacity:.48}),0,.035,0);y.rotation.x=-Math.PI/2,y.scale.setScalar(.41),y.visible=!1;for(let K=0;K<2;K++){const he=_(new tn(.91,.96,64),Fo(16777215),0,.055,0);he.rotation.x=-Math.PI/2,c.push({halo:he,contact:s(),wake:_x(e),attack:hx(e)})}const T=new ve;let w=0,A=0,C=0,g=0,M=0,S=0;const L=new $t(44,1,.1,100),F=[];for(let K=0;K<7;K++){const he=(Re,pe)=>new U(Re*Math.cos(pe+K*1.77),.754,Re*Math.sin(pe+K*1.77)),Te=he(1.48,.085);F.push(he(1.16,0),Te,Te,he(1.94,.044))}const O=new pt().setFromPoints(F),I=new bs({color:1905685}),k=[];function Y(K,he,Te){K.replaceChildren(n.domElement),a=he,r.reset(he),M=0,d.clear(),h.length=0,k.length=0,Te.forEach((Re,pe)=>{const G=zl(Re.ids,sn(Re)),Q=new Ba(O,I);G.children[0].add(Q),c[pe].cracks=Q,G.scale.setScalar(.35),d.add(G),h.push(G);const le=Pn[sn(Re)[0]];c[pe].hue=le,c[pe].halo.material.color.set(le),c[pe].wake.reset(le),c[pe].attack.reset();let we=document.createElement("span");we.className="marker",we.innerText=pe?"CPU":"SEN",we.style.setProperty("--hue",le),k.push(we),K.appendChild(we)}),p.map=o[he]??=yx(he),p.needsUpdate=!0,u.reset(),y.visible=!1,A=0,g=0}function B(K){K.slot==="special"&&!t.enabled&&!i.matches&&(g=.065),K.slot!=="defense"&&c[K.s.sign===1?0:1].attack.cast(K)}function ie(K){const he=(K.sling?1.4:1)*K.intensity*(K.kind==="wall"?.035:K.special?.245:.124);K.kind==="wall"&&r.contact(K),!t.enabled&&!i.matches&&(he>=A&&(T.set(K.nx,K.nz),w=0,A=he),g=Math.min(.07,Math.max(g,he*.29))),u.emit(K)}function ue(K,he,Te,Re=!1){const{clientWidth:pe,clientHeight:G}=n.domElement;if(!G||!pe)return;C+=he,K.launched&&he>0&&(S=Math.max(0,Math.min(25,S+(he>.042?1:-.05))));const Q=S>15?740:S>8?980:1500,le=Math.min(devicePixelRatio,1.5,Q/Math.max(pe,G));(n.domElement.width!==Math.floor(pe*le)||n.domElement.height!==Math.floor(G*le))&&n.setSize(Math.floor(pe*le),Math.floor(G*le),!1),M=K.result?M+he:0;const we=A*Math.cos(w*39),de=i.matches;let Pe=t.draw(pe,G,de?0:we*T.x,de?0:g,de?0:we*T.y);if(w+=he,r.update(he),Re){Pe=L;const Ue=(K.a.x+K.b.x)/2,D=(K.a.z+K.b.z)/2,ae=Math.max(6,Math.hypot(K.a.x-K.b.x,K.a.z-K.b.z)*1.42)/Math.min(1,pe/G),re=1.15+(de?0:K.time*.48);Pe.aspect=pe/G,Pe.position.set(Ue+Math.cos(re)*ae,ae*.68,D+Math.sin(re)*ae),Pe.lookAt(Ue,.55,D),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld()}g*=Math.exp(-he*8),A*=Math.exp(-he*11),y.visible=!!Te,Te&&y.position.set(Te.x,.032,Te.z),[K.a,K.b].forEach((Ue,D)=>{const ae=h[D],re=c[D],ne=lx(Ue,K.launched?K.time:de?0:C,M,K.launched,de);ae.position.set(ne.x,ne.y,ne.z),ae.rotation.set(ne.pitch,ne.yaw,ne.roll,"ZXY"),re.cracks.visible=Ue.hp[0]<=50,Ue.shattered&&(ae.position.set(Ue.x,.565,Ue.z),ae.rotation.set(0,Ue.spin,0),ae.children.forEach(($,oe)=>{const{x:ke,y:Ne,z:P,tilt:E,yaw:V}=cx(oe,M);$.position.set(ke,Ne,P),$.rotation.set(E,V,E*.43)})),Ue.out&&(ae.position.x+=Ue.vx*M*.73,ae.position.z+=Ue.vz*M*.73,ae.position.y+=5*M-10*M**2,ae.rotation.z+=M*8),re.halo.visible=!Ue.out&&!Ue.shattered,re.contact(Ue,ne,a,re.hue,K.launched&&!de&&!Re?K.time:-1),re.halo.position.set(Ue.x,.052,Ue.z),re.halo.scale.setScalar(Ue.buff>0?1.16+(de?0:Math.sin(K.time*14)*.072):1),re.attack.update(Ue,he),re.wake.update(Ue,he,K.launched&&!K.result),re.halo.material.color.set(Ue.wind?16727618:Ue.haste?7143391:Ue.fury?16756003:Ue.slow>0?10991871:re.hue);const se=l.set(ne.x,1.76+ne.height,ne.z).project(Pe),_e=Ue.stun>0?Cr(Ue)?"edge":"stun":void 0;k[D].dataset.stun!==_e&&(_e?k[D].dataset.stun=_e:delete k[D].dataset.stun,k[D].textContent=_e==="edge"?D?"VUR!":"TEHLİKE":_e?"SERSEM":D?"CPU":"SEN"),k[D].style.left=(se.x+1)*50+"%",k[D].style.top=(1-se.y)*50+"%",k[D].style.opacity=K.result||Math.abs(se.x)>1||Math.abs(se.y)>1||Math.abs(se.z)>1?0:1}),m(K.field,K.time),x(K,C),u.tick(he),n.render(e,Pe)}return ha={draw:ue,setup:Y,burst:ie,cast:B,view:t,canvas:n.domElement},ha}const nh={KeyF:"center",KeyZ:"left",KeyX:"right"};function ih(n){const e=(t,i,r,s,a)=>`<button data-do="route" data-route="${t}" title="${a}" aria-pressed="false">${n(s)}<span>${r}</span><kbd>${i}</kbd></button>`;return`<div class="routes"><div class="route-heading">Rota <button class="route-help" aria-label="Hareket taktikleri" data-do="guide">${n("CircleHelp")}</button></div>
 ${e("center","F","Merkezi tut","Crosshair","Ortayı 0,85 sn tut. Devir ve enerji kazan.")}
 ${e("left","Z","Sol tur","RotateCcw","Saat yönünün tersine tur at. Tam turdan sonra 4 sn içinde vur.")}
 ${e("right","X","Sağ tur","RotateCw","Saat yönünde tur at. Tam turdan sonra 4 sn içinde vur.")}
 <span id="route-hint">Bir rota seç veya kendin yönlendir</span></div>`}function zo(n){for(const t of document.querySelectorAll("[data-route]"))t.setAttribute("aria-pressed",String(t.dataset.route===n));const e=document.querySelector("#route-hint");e&&(e.textContent=n==="center"?"Tek başına kal, hız ve enerji kazan":n?"Tam turdan sonra saldır":"Bir rota seç veya kendin yönlendir")}function Sx(n,e){return n.stun>0?"Sersem · "+(Math.ceil(n.stun*10)/10).toFixed(1).replace(".",",")+" sn":n.wind?"Kırıcı · "+n.wind.toFixed(1).replace(".",",")+" sn":n.evasion?"Kaçış":n.feint>0?"Hücum":n.fury?"Üçlü seri · +%20":n.boost?"Hız şeridi":n.haste?n.index===9?"Devir artışı":"Kusursuz kaçış":n.riposte?"İntikam hazır":n.dwell>=5?"Yıldız hazır":n.intent?n.set[n.intent.slot==="feint"?"attack":n.intent.slot].name+" geliyor!":n.disrupted?"Kasırga · "+n.disrupted.toFixed(1).replace(".",",")+" sn":n.slow?"Kilitlendi":n.wallDrag>.1?"Duvardan sekti":n.braking>0?"Sert dönüş":n.sling>0?"Sapan · "+n.sling.toFixed(1).replace(".",",")+" sn":Dn(n)&&Dn(e)?"Merkez çekişmeli":n.stationed?n.charge<100?"Merkez +5/sn":"Merkez · Tam şarj":n.capture>0?"Merkez %"+Math.floor(100*n.capture):n.chasing?"Hücum":nn(n.route)||n.lap>.18?(n.winding<0?"↺":"↻")+" Tur %"+Math.floor(n.lap*100):q_[n.route]??"Elle kontrol"}function Ex(n,e,t){const i=document.getElementById("move"+t);if(n.active==="shield"){const o=Kl(n);i.dataset.tone=o?"perfect":"shield",i.textContent=o?"Kalkan · Sersemletir":"Kalkan · "+(Math.ceil(n.buff*10)/10).toFixed(1).replace(".",",")+" sn";return}const r=Sx(n,e),s=Math.round((gs(n)-1)*100),a=Cr(n)?"exposed":n.stun>0||n.wallDrag>.1||n.braking>0||n.intent?"warning":n.sling>0?"sling":n.capture>0?"claim":"";i.dataset.tone=a,i.textContent=r+(!n.stun&&!n.intent&&s?"  ·  "+(s>0?"+":"−")+"%"+Math.abs(s):"")}const Tx=`<h2>Hareket taktikleri</h2>
 <h3>E · Kalkanla karşıla</h3><p>Kalkan 2 saniye içinde gelen ilk saldırının %65’ini geri yansıtır. Tüm bekleme sürelerin sıfırlanır. Kalkan ilk 0,3 saniye altın rengindedir. Bu anda isabet eden rakip 1,5 saniye sersemler. Maviye dönünce yalnızca hasarı yansıtır ve süreleri sıfırlar.</p>
 <h3>Kenarda bitir</h3><p>Sersemleyen rakip kırmızı şeride girince “Vur!” işareti çıkar. Q ile ya da kendin yönlendirerek tekrar vur. Çapa da ilk saldıranı sersemletir. Normal vuruşta duvara çarpan topaç yavaşlayarak seker.</p>
 <h3>F · Merkezi tut</h3><p>Yeşil halkada 0,85 saniye tek başına ve yavaş kal. Devrin önce %15, sonra %30’a kadar artar. Merkezi tutarken her saniye 1,5 dönüş enerjisi ve 5 yetenek enerjisi kazanır, %20 daha az savrulursun. Rakip de girerse üstünlük kesilir.</p>
 <h3>Z / X · Sol veya sağ tur</h3><p>Kesintisiz dönerken zemin enerjini tüketmez. Her tam tur +%20 devir kazandırır. İki turda +%40’a ulaşırsın. Rakibin yolunu kesip vurursan tur ilerlemesi ve tur bonusu sıfırlanır. Tam turdan sonra 4 saniye içinde çarp. Sapan vuruşu %25 daha fazla hasar ve %50 daha güçlü itiş sağlar.</p>
 <h3>Ani yön değişimi</h3><p>Hızla ters yöne çekersen biriken tur avantajını kaybedersin. Devrin %25 düşer ve 1,2 saniyede toparlanır. Geniş dönerek hızını koru.</p>
 <p>Aynı rotaya yeniden basarak takibe dön. Serbest kamerada da rota seçebilirsin. Altın kalkan için E’ye darbeden hemen önce bas.</p>`,rh={attack:"Q",defense:"E",special:"Boşluk",feint:"B",breaker:"V",dodge:"Shift"},sh={KeyB:"feint",KeyV:"breaker",ShiftLeft:"dodge",ShiftRight:"dodge",KeyQ:"attack",KeyE:"defense",Space:"special",Digit1:"attack",Digit2:"defense",Digit3:"special"},ht=n=>document.querySelector(n);function wx({player:n,id:e,series:t,icon:i,goHome:r,esc:s,world:a=0,match:o,openCareer:c,locked:h,botId:u=0,difficulty:l=0,profile:f,reward:p,memory:v,modify:x}){const m=matchMedia("(prefers-reduced-motion: reduce)"),d=bx(),_=d.view,b=ht("#battle"),y=ht("#battle-info"),T=ht("#match");let w,A,C,g,M,S,L,F=!1,O=null,I=null,k=0,Y=0,B=0,ie=0,ue,K=0,he=0;const Te=new AbortController,Re=(N,q,X)=>N.addEventListener(q,X,{signal:Te.signal}),pe=K_(_,d.canvas,Re,()=>_.enabled&&["run","ready"].includes(M)),G=new Set,Q=s(n.name),le=(N,q,X="thin")=>`<button class="${X}" data-do="${N}">${q}</button>`,we=()=>o?.label??(t?`Tur ${e+1}/3 &nbsp; · &nbsp; ${S[0]} – ${S[1]}`:"Hızlı maç"),de=(N,q=1.35)=>{y.textContent=N,ie=q,y.classList.toggle("visible",!!N)};function Pe(){const N=ht("#camera-bar");b.classList.toggle("free",_.enabled);const q=(te,Se,Ee,ye="")=>`<button data-do="${te}" title="${Se}" aria-label="${Se}">${i(Ee)}${ye}</button>`,X=_.enabled?"Sabit kamera":"Serbest kamera";N.innerHTML=q("camera",X+" (C)","Camera",`<span>${X}</span><kbd>C</kbd>`)+(_.enabled?q("center","Ortala (R)","RotateCcw")+q("zoom-in","Yakınlaş","ZoomIn")+q("zoom-out","Uzaklaş","ZoomOut"):"")}function Ue(N){["run","ready"].includes(M)&&(N==="camera"?(_.toggle(!_.enabled),O=null,G.clear(),pe(),Pe(),de(_.enabled?"Serbest kamera":"Sabit kamera")):N==="center"?_.reset():_.dolly(N==="zoom-in"?-.22:.22))}function D(N){M!=="run"&&M!=="ready"||(I=I===N?null:N,I&&(O=null,_.enabled||G.clear()),zo(I))}function ae(){S=[0,0],L=!1,F=!1,t&&(e=0),re()}function re(){w=G_(),g=o?.bot??Fa(ka(u,e,sn(n)[0]),v,ns(f.wins,l)),he=0,K=0,C=ix(n.ids,g.ids,e,1+Math.floor(Math.random()*101),f.levels,[n.loadout,g.loadout],ns(f.wins,l),{world:a,read:g.style,personality:o?.personality??jl[u]}),d.setup(ht("#field"),e,[n,g]);const N=(q,X,te)=>`<div class="fighter" style="--fighter:${Pn[sn(q)[0]]}"><div><b>${s(q.name)}</b><strong id="e${te}">100</strong></div><div class="power"><div class="loss" id="loss${te}"></div><div id="p${te}"></div></div><div class="readout">
      <span class="tach"><span id="rpm${te}">${X.rpm}</span> dev/dk</span>
      <small title="${X.fit.toLocaleString("tr-TR")} uyum">${te?"Sv. "+X.level:"Sen"} · ${X.skill.name}</small>
      <em class="mini-charge">${i("Zap")}<span id="charge${te}">0</span></em>
      </div><div class="integrity" id="parts${te}">${xn.map(Se=>`<i title="${Se}"></i>`).join("")}</div><span class="motion-state" id="move${te}"></span></div>`;ht("#hud").innerHTML=`${le("exit",i("ArrowLeft"),"icon")}${N(n,C.a,0)}<div class="clock"><b id="seconds">1:30</b><small>${mr(a,Nt[e].name)}</small>${a?'<span id="weather"></span>':""}</div>${N(g,C.b,1)}${le("pause",i("Pause"),"icon")}`,ht("#hud [data-do=exit]").ariaLabel="Atölyeye dön",ht("#hud [data-do=pause]").ariaLabel="Duraklat",M="ready",I=null,pe(),Pe(),G.clear(),O=null,B=0,Y=0,de(g.note?g.name+" · "+g.note:"",2.6),ue=`${ih(i)}<div class="foot playpanel"><div><small>${we()}</small><strong><span class="fixed-text">Yön seçmek için arenaya dokun</span><span class="free-text">Kamerayı sürükle, sonra fırlat</span></strong></div>${le("launch",`Fırlat ${i("ChevronsRight")}`,"primary")}</div>`,T.innerHTML=ue,a&&(ht("#weather").textContent=C.field.text),d.draw(C,0)}function ne(N){M==="ready"&&(C.launch(N?.x,N?.z),Ut("start"),M="run",se())}function se(){const N=C.a,q=Object.entries(N.set).map(([X,te])=>`<button data-do="${X}" class="action ${X}" title="${te.desc}" aria-label="${te.name} · ${te.cost} enerji">
      ${i(te.icon)}<span><b>${te.name}</b><small>${i("Zap")} ${te.cost} <i></i></small></span><kbd>${rh[X]}</kbd>
    </button>`).join("");T.innerHTML=`${ih(i)}<div class="deck">
      <div class="meter"><b>${i("Zap")}Yetenek enerjisi</b><div role="meter" aria-label="Yetenek enerjisi" aria-valuemin="0" aria-valuemax="${An.max}" class="segments"><div></div></div><strong><span id="charge-val"></span> / ${An.max}</strong><em id="charge-gain"></em></div>
      <div class="actions">${q}</div>
      </div>
      <div class="piloting"><small>${we()}</small><span class="fixed-text">Sürükle veya WASD ile yönlendir</span><span class="free-text">Rota kontrolü</span></div>
      <div class="camera-guide free-text">Sürükle · Döndür<br>WASD · Kaydır<br>Tekerlek · Yakınlaş</div>`,zo(I),$()}function _e(N){if(M==="run"){if(!C.use(N)){const q=C.a;q.stun>0?de("Sersemledin",.45):Vl(q,N)<=0&&q.charge<q.set[N].cost&&de(`${q.set[N].cost-q.charge} enerji gerekiyor`,.72);return}w.capture(C.events.at(-1)),$()}}function $(){const N=C.a,q=ht(".segments");if(q){q.getAttribute("aria-valuenow")!==String(N.charge)&&(q.setAttribute("aria-valuenow",N.charge),q.firstElementChild.style.width=N.charge+"%",ht("#charge-val").textContent=N.charge);for(const[te,Se]of Object.entries(N.set)){const Ee=ht(`[data-do="${te}"]`),ye=N.active===Se.id,Be=Vl(N,te),z=Ee.disabled;Ee.disabled=!Bt(N,te)||!!C.result,z&&!Ee.disabled&&te==="special"&&!m.matches&&Ee.animate([{filter:"brightness(1)"},{filter:"brightness(1.68)",offset:.31},{filter:"brightness(1)"}],{duration:475}),Ee.classList.toggle("active",ye),Ee.classList.toggle("finish",te==="attack"&&!Ee.disabled&&Cr(C.b)),Ee.style.setProperty("--wait",(Be&&N.recovery?Math.min(100,100*Be/N.recovery):0)+"%"),Ee.querySelector("i").textContent=ye?"Aktif":Be?(Math.ceil(Be*10)/10).toFixed(1).replace(".",",")+" sn":""}}a&&(ht("#weather").textContent=C.field.text);const X=Math.max(0,90-Math.floor(C.time));ht("#seconds").textContent=Math.floor(X/60)+":"+String(X%60).padStart(2,"0"),[C.a,C.b].forEach((te,Se)=>{const Ee=ht("#parts"+Se).children;te.hp.forEach((be,Le)=>{const me=Math.ceil(be),ce=Ee[Le];ce.dataset.value!==String(me)&&(ce.dataset.value=me,ce.style.setProperty("--health",me+"%"),ce.title=xn[Le]+" · %"+me+(be<=50?" · "+qu[Le]:""),ce.style.color=be<=50?"#ff6553":be<75?"#ffc949":"#93dece")}),Ex(te,Se===0?C.b:C.a,Se),ht("#charge"+Se).textContent=te.charge,ht("#e"+Se).textContent=Math.ceil(te.energy);const ye=ht("#rpm"+Se);ye.textContent=te.rpm,ye.parentNode.dataset.flow=te.flow??"";const Be=ht("#p"+Se),z=ht("#loss"+Se),ge=parseFloat(Be.style.width)||100;te.energy<ge-.6&&(z.style.width=ge+"%",z.getAnimations().forEach(be=>be.cancel()),m.matches||z.animate([{width:ge+"%",opacity:.85},{width:ge+"%",opacity:.62,offset:.18},{width:te.energy+"%",opacity:0}],{duration:410,easing:"ease-out"})),Be.style.width=te.energy+"%"})}function oe(){const N=(q,X)=>`<b class="${q.hp[X]<=50?"worn":""}">%${Math.ceil(q.hp[X])}</b>`;return`<details class="condition"><summary>Parça durumu · ${C.a.combos} kombo · ${C.a.evades} kaçış</summary>
    <div><b>Sen</b><span>Katman · Hasar etkisi</span><b>Rakip</b></div>
    ${xn.map((q,X)=>`<div>${N(C.a,X)}<span>${q}<small>${qu[X]}</small></span>${N(C.b,X)}</div>`).join("")}
    <p>Yarı sağlamlıkta zayıflarsın. İki parçan kırıldıktan sonra kritik darbe alırsan parçalanırsın.</p></details>`}function ke(N=!1){if(!(M!=="run"&&M!=="ready")){if(M="pause",pe(),de(""),Ma(),G.clear(),O=null,N){T.innerHTML=`<div class="veil"><div class="result guide">${Xl}${Tx}${le("resume","Devam et "+i("Play"),"primary")}</div></div>`;return}T.innerHTML=`<div class="veil"><div class="result"><h2>Maç duraklatıldı</h2>${oe()}${a?`<p>${rn[a].name} · ${rn[a].info}</p>`:""}<p>Temel enerji kazancı çarpışmada 20, duvardan sekmede 5 puandır.</p><div class="pause-skills">${Object.entries(C.a.set).map(([q,X])=>`<div class="${q}"><b>${rh[q]} · ${X.name} · ${X.cost}</b>${X.desc}</div>`).join("")}</div><p>C ile kamerayı değiştir. Serbest kamerada sürükleyerek dön, iki parmakla veya tekerlekle yakınlaş, R ile ortala.</p>${le("resume","Devam et "+i("Play"),"primary")}${le("sound",La()?"Sesi aç":"Sesi kapat")}${le("home","Atölyeye dön")}</div></div>`}}function Ne(){if(M==="pause"){if(!C.launched){M="ready",T.innerHTML=ue,zo(I);return}M="run",Y=0,se()}}function P(){M="review",b.classList.add("review"),A=-1,k=w.frames[0].time,d.setup(ht("#field"),e,[n,g]),T.innerHTML=`<div class="review-controls"><small>SON DARBE · ½×</small>${le("skip","Sonuca dön")}</div>`}function E(N){const q=w.frames;for(k+=N*.5;A+1<q.length&&q[A+1].time<=k;){const te=q[++A];(te.a.shattered||te.b.shattered)&&Ut("shatter",1,.5);for(const Se of te.events){if(Se.kind==="ability"||Se.kind==="release"){d.cast(Se),Ut(Se.kind==="release"?"release":Se.slot,.78);continue}d.burst(Se),Yu({...Se,x:0})}}d.draw($_(q,A,k),N*.5,null,!0);const X=q.at(-1);k>=X.time+(X.a.shattered||X.b.shattered?1.28:.82)&&V(!1)}function V(N=!0){b.classList.remove("review");const{winner:q,reason:X}=C.result;q&&N&&S[q===1?0:1]++,O=null,G.clear(),M="end",de("");const te=!t||e===2,Se=t&&te?Math.sign(S[0]-S[1]):q,Ee=t&&te?Se>0?"Seriyi kazandın":Se<0?"Seriyi kaybettin":"Seri berabere":Se>0?"Kazandın":Se<0?"Kaybettin":"Berabere",ye=X==="Arena dışı"?q===1?"Kenarda sersemleyen "+g.name+" dışarı savruldu.":"Rakip, sersemlediğin sırada seni kenarda yakaladı.":X==="Dönüş durdu"?q===1?g.name+" durdu.":"Dönüş enerjin tükendi.":X+".";T.innerHTML=`<div class="veil"><div class="result"><small>${t?`Seri &nbsp; ${S[0]} – ${S[1]}`:mr(a,Nt[e].name)}</small>
  <h1>${Ee}</h1><p>${ye} ${C.time.toFixed(1).replace(".",",")} sn &nbsp; · &nbsp; ${C.hits} çarpışma</p>
  <div class="scorecard"><span>${Q}<b>${Math.ceil(C.a.energy)}</b></span><small>Dönüş</small><span>${g.name}<b>${Math.ceil(C.b.energy)}</b></span></div>
  <div class="motion-summary"><span>Merkez<b>${C.a.centerTime.toFixed(1).replace(".",",")} sn</b></span><span>Tam tur<b>${C.a.laps}</b></span><span>Sapan vuruşu<b>${C.a.launches}</b></span></div>
  ${oe()}<div class="earned">${i("Hexagon")} <strong>+${K} GP</strong><span>Toplam ${f.points} GP</span></div>
  ${o?`<p class="prize-msg">${C.prize}</p>${le("career","Turnuvaya dön "+i("Trophy"),"primary")}`:te?le("replay","Tekrar oyna "+i("RotateCw"),"primary"):le("next",Nt[e+1].name+" turuna geç "+i("ChevronRight"),"primary")}
  ${le("highlight","Son darbeyi izle "+i("Play"))}
  ${te?le("upgrade","Parçaları geliştir "+i("ChevronsUp")):""}${!te&&!L?le("swap","Parça değiştir · 1 hak"):""}${le("home","Atölyeye dön")}</div></div>`}function J(){if(L||e>=2)return;F=!0;const N=br(n.ids,f.levels).fits[e+1],q=(X,te)=>`<div class="swap-row"><small>${X}</small>${In[te].map(([Se],Ee)=>{if(h(te,Ee))return"";let ye=n.ids.slice();ye[te]=Ee;const Be=br(ye,f.levels).fits[e+1];return`<button data-do="choose" data-val="${te}${Ee}" ${Ee===n.ids[te]?"disabled":""}>${Se} <b>${Be.toLocaleString("tr-TR")}</b></button>`}).join("")}</div>`;T.innerHTML=`<div class="veil"><div class="result change"><h2>Tek parça değiştir</h2><p>${Nt[e+1].name} uyumun ${N.toLocaleString("tr-TR")}. Seçimin kalan turlarda geçerli.</p>${xn.map(q).join("")}${le("cancel","Geri dön")}</div></div>`}function fe(){!t||e===2||(F=!1,e++,re())}function ee(N){const q=N.s===C.a;if(N.kind==="retreat"){de((q?n.name:g.name)+" · Aldatma",.74);return}if(N.kind==="release"){d.cast(N),Ut("release");return}if(N.kind==="combo"||N.kind==="breakGuard"||N.kind==="avoid"){const X=N.label??(N.kind==="breakGuard"?"Kalkan kırıldı":N.perfect?"Kusursuz kaçış":"Kaçış");de((q?"Sen":g.name)+" · "+X,1),d.cast({...N,move:{id:"combo"},slot:"combo",x:N.s.x,z:N.s.z,angle:0}),Ut(N.kind);return}if(N.kind==="interrupt")N.cyclone?de("Kasırga · 1,8 sn hız bonusu yok",.86):N.s===C.a?de("Turun bozuldu",.86):N.s===C.b&&!C.b.intent&&de("Rakibin turunu kestin",.86);else if(N.kind==="heal")N.healed>0&&de((N.s===C.a?n.name:g.name)+" · +"+N.healed.toFixed(1).replace(".",",")+" dönüş enerjisi",1);else if(N.kind==="warning")de(g.name+" · "+N.move.name+" geliyor!",.72),Ut("warning");else if(["brake","lap","claim"].includes(N.kind))N.s===C.a&&(de({claim:"Merkez sende · Enerji doluyor",lap:"Sapan hazır · 4 sn içinde vur",brake:"Sert dönüş · −%25 devir"}[N.kind],1.1),Ut(N.kind));else if(N.kind==="ability"){const X=!q&&N.slot==="feint"?N.s.set.attack.name:N.move.name;de((q?n.name:g.name)+"  ·  "+X,1),d.cast(N),Ut(N.slot)}else{if(N.added&&(N.kind==="hit"||N.s===C.a)){const X=ht("#charge-gain");X.textContent="+"+N.added,X.getAnimations().forEach(te=>te.cancel()),X.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(-18px)"}],{duration:640,easing:"ease-out"})}if(N.kind==="recharge")return;if(Yu({...N,x:_.stereo(N)}),N.shield){const X=N.reflected.toFixed(1).replace(".",","),te=N.shield===C.a,Se=te?X+" hasar yansıttın":X+" hasar geri döndü",Ee=N.parried?te?"Rakip sersemledi":"Sersemledin":te?"Bekleme bitti":"Rakip hazır";de(Se+" · "+Ee,1.2)}else N.parried?de(N.parried===C.b?"Savunma başarılı · Rakip sersemledi":"Savunmaya çarptın · Sersemledin",.95):N.sling&&!C.events.some(X=>X.kind==="combo")&&de("Sapan vuruşu",.75);N.critical&&!N.blocked&&!N.sling&&de("Kritik vuruş",.68),N.critical&&(he=.25),N.parried?he=.28:(N.special||N.sling)&&(he=Math.max(he,.17)),d.burst(N)}}function Ie(){let N=Number(G.has("KeyD")||G.has("ArrowRight"))-Number(G.has("KeyA")||G.has("ArrowLeft")),q=Number(G.has("KeyS")||G.has("ArrowDown"))-Number(G.has("KeyW")||G.has("ArrowUp"));if(O){if(Math.hypot(O.x,O.z)<1.05)return{mode:"center"};N=O.x-C.a.x,q=O.z-C.a.z}const X=Math.hypot(N,q);return O&&X<.28?{x:0,z:0}:X>.12?{x:N/X,z:q/X}:null}function Me(N){const q=Y?Math.max(0,Math.min(.22,(N-Y)/1e3)):0;if(Y=N,M==="review"){E(q);return}if(["ready","run"].includes(M)&&(ie>0&&(ie-=q)<=0&&de(""),_.enabled)){const X=Ie();X&&_.pan(X.x*q*5.4,X.z*q*5.4)}if(M==="run"){for(B+=q*(he>0?.37:1),he=Math.max(0,he-q);B>=1/120&&!C.result;){const X=C.events.length;C.step(1/120,I?{mode:I}:_.enabled?null:Ie()),w.record(C,X),B-=1/120}for(const X of C.events)ee(X);C.events.length=0,$(),C.result||V_([C.a,C.b],e,_.stereo),C.result&&(Ma(),(C.a.shattered||C.b.shattered)&&Ut("shatter"),K=p(C,{match:o,name:g.name,arena:mr(a,Nt[e].name),mode:t?"Üçlü seri":"Hızlı maç"}),M="slow",k=C.a.shattered||C.b.shattered?1.28:.82,de(C.result.reason==="Arena dışı"?"Bitirici vuruş · Arena dışı":C.result.reason))}else M==="slow"&&(k-=q)<=0&&V();M!=="pause"&&M!=="end"&&d.draw(C,q,O)}return Re(b,"click",N=>{const q=N.target.closest("[data-do]");if(q)switch(q.dataset.do!=="launch"&&!q.classList.contains("action")&&Ut(),q.dataset.do){case"career":r(),c();break;case"highlight":P();break;case"skip":V(!1);break;case"home":r();break;case"exit":M==="run"?ke():r();break;case"guide":ke(!0);break;case"route":D(q.dataset.route);break;case"launch":ne();break;case"camera":case"center":case"zoom-in":case"zoom-out":Ue(q.dataset.do);break;case"attack":case"defense":case"feint":case"dodge":case"breaker":case"special":_e(q.dataset.do);break;case"pause":M==="pause"?Ne():ke();break;case"sound":of(),q.textContent=La()?"Sesi aç":"Sesi kapat";break;case"upgrade":r(),x();break;case"resume":Ne();break;case"next":fe();break;case"swap":J();break;case"cancel":F=!1,V(!1);break;case"replay":ae();break;case"choose":{if(!F||L)return;const[X,te]=q.dataset.val.split("").map(Number);if(h(X,te))return;n.ids[X]=te,L=!0,fe();break}}}),Re(d.canvas,"pointerdown",N=>{_.enabled||!["run","ready"].includes(M)||(N.preventDefault(),d.canvas.setPointerCapture(N.pointerId),D(null),O=_.target(N),M==="ready"&&ne(O))}),Re(d.canvas,"pointermove",N=>{O&&!_.enabled&&(O=_.target(N))}),Re(d.canvas,"lostpointercapture",()=>O=null),Re(window,"blur",()=>{M==="run"&&ke()}),Re(window,"keydown",N=>{if(M==="review"){N.code==="Escape"&&V(!1);return}if(!(N.ctrlKey||N.altKey||N.metaKey)){if(nh[N.code]){N.repeat||D(nh[N.code]);return}if(!_.enabled&&(N.code.startsWith("Arrow")||["KeyW","KeyA","KeyS","KeyD"].includes(N.code))&&I&&D(null),["run","ready"].includes(M)&&(sh[N.code]||N.code==="KeyC"||N.code==="KeyR")){if(N.preventDefault(),N.repeat)return;N.code==="KeyC"?Ue("camera"):N.code==="KeyR"?_.enabled&&Ue("center"):M==="ready"?N.code==="Space"&&ne():_e(sh[N.code]);return}(N.code==="Escape"||N.code==="KeyP")&&(M==="pause"?Ne():ke()),N.code.startsWith("Arrow")&&N.preventDefault(),G.add(N.code)}}),Re(window,"keyup",N=>G.delete(N.code)),ae(),{frame:Me,stop(){Ma(),Te.abort(),_.toggle(!1),b.classList.remove("free","review"),ht("#camera-bar").replaceChildren(),b.querySelector("#field").replaceChildren(),T.replaceChildren(),ht("#hud").replaceChildren(),de("")},unpause:Ne}}const Ax={Wrench:Ad,Boxes:Xf,Swords:yd,Volume2:Td,VolumeX:wd,CircleHelp:Qf,Maximize:ld,Minimize:cd,Pencil:pd,Layers:ad,RotateCcw:gd,Info:sd,BookmarkPlus:$f,ChevronsRight:jf,ChevronRight:Zf,Shield:xd,Gauge:nd,Zap:Cd,Scale:_d,X:Rd,Check:Kf,Trash2:Sd,ArrowLeft:Wf,Pause:dd,Play:md,RotateCw:vd,Palette:fd,ChevronsUp:Jf,Hexagon:rd,ChevronLeft:qf,Snowflake:Md,Anchor:Gf,Flame:td,Camera:Yf,ZoomIn:Pd,ZoomOut:Ld,Crosshair:ed,Move:ud,Tornado:bd,Orbit:hd,Hammer:id,Trophy:Ed,Lock:od},je=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ax[n].map(([e,t])=>`<${e} ${Object.entries(t).map(([i,r])=>`${i}="${r}"`).join(" ")}/>`).join("")}</svg>`,ft=n=>document.querySelector(n),$a=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Pr=n=>n.toLocaleString("tr-TR",{maximumFractionDigits:1});document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=je(n.dataset.icon));function Qn(n,e){try{return JSON.parse(localStorage.getItem("vx."+n))??e}catch{return e}}function bn(n,e){try{return localStorage.setItem("vx."+n,JSON.stringify(e)),!0}catch{return!1}}let qe=Qn("project",structuredClone(pi[0])),bt=Qn("ground",0),Sn=Qn("world",0),Oi=Qn("saved",[]);rn[Sn]||(Sn=0);bt=rn[Sn].ground??(Nt[bt]?bt:0);let mf=!1,vn=-1,_i=null,ah;const Et=ft("#dialog"),Lt=Bf(Qn("progress",{})),un=Nf(Qn("career",{}));function Wl(n=0){Jn("Kariyer",Of(un,qe,xi,n,{icon:je,preview:Rt,esc:$a}),"career"),Et.scrollTop=0}const xi=Qn("memory",{});let Cn=Qn("difficulty",0);(!Number.isInteger(Cn)||Cn<0||Cn>ts.length)&&(Cn=0);let Mi=Qn("bot",0);hi[Mi]||(Mi=0);function $l(){bn("progress",Lt)||Ia("İlerleme yalnızca bu oturumda geçerli")}function Rx(n,e){const t=Hf(Lt,n);return t&&(Object.assign(xi,If(xi,n)),bn("memory",xi),n.prize=zf(un,n,e),bn("career",un),$l()),t}const vs=n=>br(n,Lt.levels);function _s(n,e=qe.ids[n]){return Na(Lt.levels,n,e)}function Cx(){const n=ft("#preview");if(!n.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"}))throw Et.textContent="VORTEX için WebGL 2 gerekiyor. Tarayıcında donanım hızlandırmayı açıp sayfayı yenile.",Et.showModal(),Error("WebGL2 unavailable");return B_(n)}const Rt=Cx();function Ia(n){ft("#toast").textContent=n,ft("#toast").className="up",clearTimeout(ah),ah=setTimeout(()=>ft("#toast").className="",2300)}function Px(n){return n!==0?`<span class="skillfx">${je(hh[n])}</span>`:`<svg class="meteor" viewBox="0 0 140 110" fill="none" aria-hidden="true">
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
 <path d="M13 88l7-5-3 6ZM20 95l15-7-7 6ZM52 57l15-13-10 13Z" fill="#fff3b1"/></svg>`}function xs(n=qe){const e=vs(n.ids),t=ql(e.index,n.loadout);Rt.update(n),ft("#name").textContent=n.name;const i=Fa(ka(Mi,bt,sn(n)[0]),xi,ns(Lt.wins,Cn));ft("#matchup").innerHTML=`${je("Gauge")} <span>Sen <b>${Gl(e.speed)}</b></span><i>VS</i><span>${i.name} <b>${Gl(br(i.ids).speed)}</b></span> dev/dk ${je("ChevronRight")}`,ft("#funds").textContent=Pr(Lt.points)+" GP",ft("[data-act=career]").classList.toggle("payable",za(un).some(s=>s.progress===s.goal&&!s.taken));const r=sn(n);ft(".partlist").innerHTML=xn.map((s,a)=>`<button data-act="part" data-id="${a}" class="part"><img src="${Rt.photo(n,a)}" alt=""><span><small>${s}<em class="rank ${_s(a,n.ids[a])>1?"up":""}">Sv. ${_s(a,n.ids[a])}</em></small><b>${In[a][n.ids[a]][0]}</b></span>${je("ChevronRight")}</button>`).join(""),ft("#stats").innerHTML=gr.map((s,a)=>`<div class="stat"><div>${je(["Swords","Gauge","Shield","Zap","Scale"][a])}${s}<strong>${e.scores[a]}</strong></div><div class="track"><div style="width:${e.scores[a]}%"></div></div></div>`).join(""),ft("#skill").innerHTML=`${Px(e.index)}<small>${Zl(n.ids)?.name??"Yetenek seti"} ${je("ChevronRight")}</small><b>${e.skill.name}</b><span>${t.attack.name} · ${t.defense.name}</span>`,ft("#paints").innerHTML=Pn.slice(0,6).map((s,a)=>`<button data-act="paint" data-id="${a}" title="Tümünü boya · ${qr[a]}" style="--sw:${s}" aria-pressed="${r.every(o=>o===a)}"></button>`).join(""),ft("#grounds").innerHTML=Nt.map((s,a)=>`<button class="terrain land${a}" data-act="terrain" data-id="${a}" aria-pressed="${a===bt}" title="${s.info}"><b>${bt===a?mr(Sn,s.name):s.name}</b><span>${Pr(e.fits[a])} <em>uyum</em></span>${a===bt?je("Check"):""}</button>`).join("")}function gn(){xs(),bn("project",qe),bn("ground",bt),bn("world",Sn)}function Jn(n,e,t=""){Et.className=t,Et.innerHTML=`<div class="topline"><h2>${n}</h2><button class="icon" data-act="close" aria-label="Kapat">${je("X")}</button></div>${e}`,Et.open||Et.showModal()}function yr(){Et.close()}Et.addEventListener("close",()=>{vn!==-1&&(vn=-1,Rt.select(-1),xs()),_i&&_i.unpause()});Et.addEventListener("click",n=>{if(n.target===Et){const e=Et.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&yr()}});function Di(n,e="parts",t=!1){vn=n,Rt.select(n);const i=qe.ids[n],r=_s(n),s=sn(qe)[n],a=`<div class="tabs">${[["parts","Parça seç","Layers"],["color","Boya","Palette"],["upgrade","Geliştir","ChevronsUp"]].map(([u,l,f])=>`<button data-act="layer-tab" data-tab="${u}" aria-pressed="${u===e}">${je(f)} ${l}</button>`).join("")}</div>`,o=u=>`<button class="icon" data-tab="${e}" data-act="step-layer" data-id="${u}" aria-label="${u>0?"Sonraki":"Önceki"} katman">${je(u>0?"ChevronRight":"ChevronLeft")}</button>`,c=`<div class="display-part ${t?"raised":""}">${o(-1)}<img alt="" src="${Rt.photo(qe,n)}">${o(1)}</div>
  <div class="part-label"><h3>${In[n][i][0]}</h3><b>Sv. ${r}</b></div>`;let h;if(e==="color")h=`${c}<p>${xn[n]} rengi &nbsp; · &nbsp; <b>${qr[s]}</b></p>
    <div class="paint-grid">${Pn.map((u,l)=>`<button ${l>=12+un.cups?"disabled":""} style="--sw:${u}" title="${qr[l]}" aria-label="${qr[l]}" data-act="dye" data-id="${l}" aria-pressed="${l===s}">${l===s?je("Check"):""}</button>`).join("")}</div>
    <p class="panel-note">Son beş rengi lig kupalarıyla açabilirsin.</p>
    <button class="primary" data-act="close">Tamam ${je("Check")}</button>`;else if(e==="upgrade"){const u=Ua[r-1],l=r>=ba,f=Lt.points>=u,p=vs(qe.ids).scores[n],v=Math.min(100-p,2);h=`${c}
     <div class="steps">${Array.from({length:ba},(x,m)=>`<span class="${m<r?"on":""}"></span>`).join("")}</div>
     <div class="level-data"><span>${gr[n]} <strong>${p}${l?"":` → ${p+v}`}</strong></span>
     <span>Bakiye <strong>${Pr(Lt.points)} GP</strong></span></div>
     <p class="panel-note">${t?"Seviye yükseldi! ":""}${l?"Bu parçayı en yüksek seviyeye çıkardın.":v===0?"Bu tasarımda 100 puana ulaştın. Diğer tasarımların gelişmeden yararlanır.":`Her seviye bu parçayı kullanan tüm tasarımlarına +2 ${gr[n].toLocaleLowerCase("tr-TR")} kazandırır.`}</p>
     <button class="primary" data-act="level" ${f&&!l?"":"disabled"}>${je("ChevronsUp")}${l?"En yüksek seviye":`Geliştir · ${u} GP`}</button>
     ${!l&&!f?`<p class="panel-note">${u-Lt.points} GP daha gerekiyor. Botlarla düello yaparak puan kazan.</p>`:""}
     <button class="thin all-levels" data-act="wallet">Tüm parçaları gör</button>`}else h=`<div class="choices">${In[n].map(([l,...f],p)=>{const v=structuredClone(qe);v.ids[n]=p;const x=vs(v.ids).fits[bt],m=_s(n,p);f[n]+=dh(m);const d=Jl(un,n,p);return`<button class="choice" ${d>=0?"disabled":""} data-act="equip" data-id="${p}" aria-pressed="${qe.ids[n]===p}">
      <img alt="" src="${Rt.photo(v,n)}"><span><b>${l}<em>Sv. ${m}</em></b>
      <span class="mods">${f.map((_,b)=>_?`<i class="${_<0?"minus":""}">${_>0?"+":""}${_} ${gr[b]}</i>`:"").join("")}</span>
      <span class="muted">${d>=0?vr[d]+" kupası · ":""}${n===0?`${Yl[p].name} · `:""}${Nt[bt].name} uyumu ${Pr(x)}</span></span>${je(p===i?"Check":"ChevronRight")}</button>`}).join("")}</div>${Ql(qe.ids)}`;Jn(xn[n],a+h,"drawer workshop"),Et.scrollTop=0,Et.querySelectorAll(".choice").forEach((u,l)=>{u.onmouseenter=()=>{const f=structuredClone(qe);f.ids[n]=l,Rt.update(f)},u.onmouseleave=()=>Rt.update(qe)})}function gf(){vn=-1,Rt.select(-1),Rt.update(qe),Jn("Parçaları geliştir",`<div class="balance"><span>${je("Hexagon")} ${Pr(Lt.points)} GP</span><small>${Lt.rounds} maç &nbsp; · &nbsp; ${Lt.wins} zafer</small></div>
  <p>Geliştirme puanı her biten turda verilir. Galibiyet 100, beraberlik 70, mağlubiyet 50 GP kazandırır.</p>
  ${xn.map((n,e)=>{const t=_s(e),i=Ua[t-1];return`<button class="choice summary-row" data-act="select-level" data-id="${e}"><img src="${Rt.photo(qe,e)}" alt=""><span><small>${n} · Sv. ${t}</small><b>${In[e][qe.ids[e]][0]}</b></span><strong class="${i<=Lt.points?"can":""}">${i?i+" GP":"Maks."}</strong>${je("ChevronRight")}</button>`}).join("")}`,"wallet-modal")}function oh(){const n=ql(qe.ids[0],qe.loadout),e=(r,s,a)=>`<button class="ability-card ${r}" data-act="kit" data-slot="${r}" data-id="${a}" aria-pressed="${s===n[r]}">
   <div>${je(s.icon)}<b>${s.name}</b><em>${je("Zap")}${s.cost}</em></div><span>${s.desc}</span>
 </button>`,t=(r,s,a)=>`<h3>${s}<kbd>${a}</kbd></h3><div class="ability-options">${Xr[r].map((o,c)=>e(r,o,c)).join("")}</div>`,i=Et.open?Et.scrollTop:0;Jn("Yetenek seti",`<p>Her çarpışma +${An.hit}, duvardan sekme +${An.wall} yetenek enerjisi verir. Merkezde saniyede +5 kazanırsın. Bir saldırı ve bir savunma seç.</p>
 ${t("attack","Saldırı","Q")}${t("defense","Savunma","E")}
 <h3>Özel · ${In[0][qe.ids[0]][0]}<kbd>Boşluk</kbd></h3>
 <div class="ability-card special"><div>${je(n.special.icon)}<b>${n.special.name}</b><em>${je("Zap")}${n.special.cost}</em></div><span>${n.special.desc} ${n.special.hint}</span></div>
 ${Ql(qe.ids)}<details><summary>Kaçınma, aldatma ve kombolar</summary>${Xl}</details>
 <p class="tip">Özel yetenek saldırı halkasına bağlıdır. Normal bekleme süresi 2 sn, özel yetenekte 3 sn. Kalkan gelen saldırıyı yansıtırsa bekleme biter.</p>
 <button class="primary" data-act="close">Tamam ${je("Check")}</button>`,"skills-modal"),Et.scrollTop=i}function fa(){const n=ns(Lt.wins,Cn),e=hi.map((i,r)=>Fa(ka(r,bt,sn(qe)[0]),xi,n)),t=["Oto",...ts.map((i,r)=>r+1)];Jn("Arena",`<p>Rakibini seç</p><div class="bots">${e.map((i,r)=>`<button data-act="bot" data-id="${r}" aria-pressed="${r===Mi}"><img alt="" src="${Rt.photo(i)}"><b>${i.name}</b><small>${br(i.ids).skill.name}</small></button>`).join("")}</div>
  <div class="difficulty-heading">Bot seviyesi <span>${Cn?"Sabit":"Her 3 galibiyette bir seviye"} · Sv. ${n}</span></div>
  <div class="difficulty">${t.map((i,r)=>`<button data-act="difficulty" data-id="${r}" aria-pressed="${Cn===r}">${i}</button>`).join("")}</div>
  <p class="strategy">${jl[Mi]} · ${ts[n-1]} ${e[Mi].note}</p>
  <div class="world-select">${rn.map((i,r)=>`<button data-act="world" data-id="${r}" aria-pressed="${r===Sn}" style="--tint:${i.tint}">${je(i.icon)}${i.name}</button>`).join("")}</div>
  <p class="field-guide">${rn[Sn].info} <b>${Nt[bt].name} · ${Pr(vs(qe.ids).fits[bt])} uyum</b></p>
  <button class="mode" data-act="play">${je("Swords")}<span><b>Hızlı maç</b>${mr(Sn,Nt[bt].name)} arenasında tek düello.</span>${je("ChevronRight")}</button>
  <button class="mode" data-act="series">${je("Layers")}<span><b>Üçlü seri</b>Toprak, cam ve buzda üç tur. Bir parça değiştirebilirsin.</span>${je("ChevronRight")}</button>`,"arena-menu")}function lh(){const n=([e,t])=>`<div class="saved"><button data-act="load" data-id="${t}"><img src="${Rt.photo(e)}" alt=""><b>${$a(e.name)}</b><small>${vs(e.ids).skill.name}</small></button>${t>=pi.length?`<button data-act="delete" data-id="${t}" title="Sil" class="icon">${je("Trash2")}</button>`:""}</div>`;Jn("Koleksiyon",`<p>Bir tasarımı seçerek atölyede düzenle.</p><div class="shelf">${pi.map((e,t)=>n([e,t])).join("")}</div>
 <div class="topline"><h3>Kayıtlı tasarımlar</h3><button class="thin" data-act="save">${je("BookmarkPlus")}Kaydet</button></div>
 ${Oi.length?`<div class="shelf">${Oi.map((e,t)=>n([e,t+pi.length])).join("")}</div>`:"<p>Topaçların bu cihazdaki tarayıcıya kaydedilir.</p>"}`,"wide")}function Oo(n){mf=n,Rt.explode(n),ft('[data-act="explode"] span').textContent=n?"Birleştir":"Katmanları ayır",ft('[data-act="explode"]').setAttribute("aria-pressed",n)}function ch(n){Jn(n?"Koleksiyona kaydet":"Topacın adı",`<form><input aria-label="Topacın adı" required maxlength="14" value="${$a(qe.name)}" autocomplete="off"><button type="submit" class="primary">${n?"Kaydet":"Uygula"} ${je("Check")}</button></form>`);const e=ft("dialog input");e.select(),ft("dialog form").onsubmit=t=>{t.preventDefault();const i=e.value.trim();if(!i){e.focus();return}qe.name=i,n&&(Oi.unshift(structuredClone(qe)),Ia(bn("saved",Oi)?"Koleksiyona kaydedildi":"Kayıt yalnızca bu oturumda geçerli")),yr(),gn()}}function Tc(){const n=ft('[data-act="audio"]');n.innerHTML=je(La()?"VolumeX":"Volume2"),n.title=La()?"Sesi aç":"Sesi kapat"}function Lx(){_i&&_i.stop(),_i=null,ft("#home").hidden=!1,ft("#battle").hidden=!0,Rt.visible(!0),gn(),document.body.classList.remove("playing"),Tc()}function Bo(n=!1,e=null){Et.open&&yr(),ft("#home").hidden=!0,ft("#battle").hidden=!1,Rt.visible(!1),document.body.classList.add("playing"),_i=wx({player:structuredClone(qe),botId:Mi,match:e,openCareer:Wl,locked:(t,i)=>Jl(un,t,i)>=0,difficulty:e?.level??Cn,memory:xi,profile:Lt,reward:Rx,modify:gf,world:e?.world??(n?0:Sn),id:e?.ground??(n?0:bt),series:n,icon:je,goHome:Lx,esc:$a})}document.addEventListener("click",async n=>{let e=n.target.closest("button[data-act]");if(!e)return;const t=e.dataset.act,i=Number(e.dataset.id);switch(t!=="audio"&&Ut(),t){case"career":Wl(i);break;case"claim":Ff(un,Lt,i)&&($l(),bn("career",un),Ut("upgrade"),xs()),Wl(1);break;case"tournament":Bo(!1,gh(un,qe,xi));break;case"audio":of(),Tc(),Ut();break;case"fullscreen":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ia("Tam ekran bu tarayıcıda desteklenmiyor.")}break;case"garage":Oo(!1);break;case"explode":Oo(!mf);break;case"paint":qe.color=i,delete qe.colors,gn();break;case"difficulty":Cn=i,bn("difficulty",i),fa();break;case"bot":Mi=i,bn("bot",i),xs(),fa();break;case"wallet":gf();break;case"select-level":Di(i,"upgrade");break;case"palette":Di(0,"color");break;case"layer-tab":Di(vn,e.dataset.tab);break;case"step-layer":Di((vn+i+xn.length)%xn.length,e.dataset.tab);break;case"dye":{if(i>=12+un.cups)break;const r=sn(qe);r[vn]=i,qe.colors=r,qe.color=r[0],Ut("equip"),gn(),Di(vn,"color");break}case"level":{const r=vn;if(!Vf(Lt,r,qe.ids[r]))break;$l(),Ut("upgrade"),gn(),Di(r,"upgrade",!0);break}case"part":Di(i);break;case"world":Sn=i,bt=rn[i].ground??bt,gn(),fa();break;case"terrain":Sn=0,bt=i,gn();break;case"equip":if(Jl(un,vn,i)>=0)break;qe.ids[vn]=i,yr(),Ut("equip"),gn();break;case"reset":qe=structuredClone(pi[0]),Oo(!1),gn(),Ia("Kuzgun parçaları geri yüklendi");break;case"close":yr();break;case"skill":oh();break;case"kit":{const r=e.dataset.slot;qe.loadout={...qe.loadout,[r]:i},gn(),oh(),Et.querySelector(`[data-slot="${r}"][data-id="${i}"]`).focus({preventScroll:!0});break}case"performance":Jn("Performans",`<p>Her özellik 50 puandan başlar. Seçtiğin parçalar 250 temel puanı beş özelliğe dağıtır. Her ek seviye o katmanın özelliğini 2 puan artırır. Bir özelliğin üst sınırı 100 puandır.</p>${gr.map((r,s)=>`<p><b>${r}</b> &nbsp;${["Çarpışmanın gücünü artırır.","Hareketini ve saldırı gücünü artırır.","Darbelerden daha az enerji kaybedersin.","Dönerken daha az enerji harcarsın.","Daha az savrulur, merkeze daha kolay dönersin."][s]}</p>`).join("")}<h3>${Nt[bt].name} uyumu</h3><p>${Nt[bt].info} Uyum puanının yarısı uçtan, kalanı ${["verim ve dengeden","hız ve verimden","denge ve savunmadan"][bt]} gelir.</p>`);break;case"help":Jn("Nasıl oynanır?",`<h3>01 &nbsp; Topacını kur</h3><p>Beş parçadan birini seç ve materyalini değiştir. Boya sekmesinde her katmana ayrı renk ver. Modeli sürükleyerek döndür. Uç ile zemin uyumu, gücü ve enerji kaybını etkiler.</p>
 <h3>02 &nbsp; Fırlat ve yönlendir</h3><p>Arenada hedefe dokunarak fırlat. Basılı tutup sürükle veya WASD ve ok tuşlarıyla yön ver. Topaç kendi ivmesini korur.</p>
 <h3>03 &nbsp; Yeteneklerini kullan</h3><p>Atölyedeki Yetenek seti kartından saldırı ve savunmanı seç. Çarpışmalar 20, duvardan sekmeler 5 enerji verir. Q ile saldır, E ile savun veya Boşluk ile halkanın özel yeteneğini kullan. Aynı düğmelere dokunarak da oynayabilirsin.</p>
 <h3>04 &nbsp; Merkez veya tur</h3><p>F ile yeşil halkaya yerleş. 0,85 saniye tek başına kalırsan devrin %30’a kadar artar. Saniyede 1,5 dönüş enerjisi ve 5 yetenek enerjisi toplar, %20 daha az savrulursun. Z ve X ile sola veya sağa tur at. Kesintisiz turda zemin enerji tüketmez. Her tur %20 devir kazandırır, sınır %40. Darbe alan rakibin turu bozulur. Dört saniye içinde çarparsan Sapan vuruşu yaparsın. Ani ters dönüş hızını düşürür. Aynı düğmeye tekrar dokunmak otomatik takibe döndürür.</p>
 <h3>05 &nbsp; Kamerayı yönet</h3><p>C veya kamera düğmesiyle serbest kameraya geç. Sürükleyerek döndür, tekerlek veya iki parmakla yakınlaş. WASD, sağ tuşla sürükleme veya iki parmakla kaydır. R ile ortala. Bu sırada topacın seçtiğin rotayı izler.</p>
 <h3>06 &nbsp; Düelloyu kazan</h3><p>Duvara çarpan topaç yavaşlar. E ile Kalkan açarsan gelen saldırının %65’i rakibe döner ve bekleme sürelerin sıfırlanır. Darbe ilk 0,3 saniyede gelirse rakip 1,5 saniye sersemler. Çapa da ilk saldıranı sersemletir. Kırmızı şeritte “Vur!” işaretini görünce tekrar vurup onu dışarı atabilirsin. Rakibin dönüşü biterse de kazanırsın. 90 saniye sonunda dönüş enerjisi yüksek olan kazanır.</p>
 ${Xl}
 <h3>Parça hasarı</h3><p>İsmin altındaki beş çizgi sırasıyla halka, disk, zırh, çekirdek ve ucu gösterir. Yarı cana inince vuruş, devir, savunma, enerji kazanımı veya yön tutuşu zayıflar. İki parça tamamen kırılmışsa kritik darbe topacı parçalar. Her maç yeni parçalarla başlar.</p>
 <h3>07 &nbsp; Geliştir</h3><p>Her biten turda galibiyet için 100, beraberlik için 70, mağlubiyet için 50 geliştirme puanı (GP) kazanırsın. Sağ üstteki GP düğmesinden bir parça seç. Bir parçanın seviyesi onu kullanan tüm topaçlarına yansır. Arena’da bot seviyesi otomatikse her 3 galibiyette bir artar. İstersen 1 ile 5 arasında sabitleyebilirsin.</p>`);break;case"save":ch(!0);break;case"rename":ch(!1);break;case"library":lh();break;case"load":qe=structuredClone([...pi,...Oi][i]),gn(),yr();break;case"delete":{if(!e.dataset.confirm){e.dataset.confirm="1",e.innerHTML=je("Check"),e.title="Silmeyi onayla",e.style.color="var(--orange)";return}Oi.splice(i-pi.length,1),bn("saved",Oi),lh();break}case"play":Bo();break;case"series":Bo(!0);break;case"matchup":case"arena":fa();break}});document.addEventListener("fullscreenchange",()=>{ft('[data-act="fullscreen"]').innerHTML=je(document.fullscreenElement?"Minimize":"Maximize")});xs();Tc();function vf(n){_i?_i.frame(n):Rt.render(n),requestAnimationFrame(vf)}requestAnimationFrame(vf);
