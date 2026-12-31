(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const on=[{name:"Klasik",icon:"Layers",tint:"#bdc4ce",info:"Arenada yalnızca seçtiğin zemin etkili."},{name:"Volkan",ground:0,icon:"Flame",tint:"#ff7539",info:"Kesik çemberden çık. Lav, ısınınca saniyede 5 dönüş enerjisi tüketir."},{name:"Buzul",ground:2,icon:"Snowflake",tint:"#79d8ff",info:"Darbelerle dış buz çatlar. Çatlak şeritte tutuş azalır."},{name:"Manyetik",ground:1,icon:"Orbit",tint:"#da88ff",info:"Kutuplar dört saniyede bir yön değiştirir. Metal parçalar daha kuvvetli çekilir."},{name:"Fırtına",ground:0,icon:"Tornado",tint:"#92e8cc",info:"Oklar rüzgârı gösterir. Her beş saniyede bir yön değişir. Çapa sürüklenmeyi önler."},{name:"Mekanik",ground:1,icon:"Hammer",tint:"#ffc650",info:"Dönen tamponlardan kaç, turkuaz şeritlerden geçerek 1,3 saniye hız kazan."},{name:"Ay",ground:2,icon:"Orbit",tint:"#a7acff",info:"Düşük yerçekimi. İtiş artar, duvar ve sert darbelerde topaçlar zıplar."}],yr=(n,e)=>on[n]?.ground===void 0?e:on[n].name,Zi=(n,e)=>({x:Math.cos(n)*e,z:Math.sin(n)*e});function Nc(n,e,t){if(!n)return null;const i={id:n};switch(n){case 1:{const r=e%6,s=Math.floor(e/6);i.lava=[Zi(s*2.4,3.6),Zi(s*2.4+Math.PI,3.6),Zi(s*2.4+1.57,s%2?0:3.6)],i.radius=1.49,i.hot=r>=2.5,i.text=i.hot?"Lav aktif":"Lav · "+Math.ceil(2.5-r)+" sn";break}case 2:i.cracks=Math.min(8,Math.floor(t/3)),i.limit=6.1-i.cracks*.43,i.text="Çatlak "+i.cracks+"/8";break;case 3:i.pole=Math.floor(e/4)%2?-1:1,i.text=i.pole===1?"Çekim →":"← Çekim";break;case 4:{const r=Math.floor(e/5)*3%8;i.wind=Zi(r*Math.PI/4,4.2+2*Math.sin(e*2.3)),i.text="Rüzgâr "+["→","↘","↓","↙","←","↖","↑","↗"][r];break}case 5:i.bumpers=[Zi(e*.63,3.45),Zi(e*.63+Math.PI,3.45)],i.text="Hız şeridi";break;case 6:i.text="Düşük G";break}return i}function Rd(n,e,t){if(!e)return 1;const i=n.active==="anchor",r=Math.hypot(n.x,n.z);if(e.hot&&e.lava.some(s=>Math.hypot(n.x-s.x,n.z-s.z)<e.radius)&&(n.energy=Math.max(0,n.energy-t*5)),e.id===2&&r>e.limit)return .55;if(e.id===3&&!i&&(n.vx+=t*e.pole*(2+n.metal*1.45)),e.wind&&!i&&(n.vx+=t*e.wind.x/n.mass,n.vz+=t*e.wind.z/n.mass),e.id===5){Math.abs(Math.abs(n.z)-4.35)<.42&&Math.abs(n.x)<1.35&&(n.boost=1.3);for(const s of e.bumpers){const a=n.x-s.x,o=n.z-s.z,c=Math.hypot(a,o);if(c>=1.38)continue;const h=c?a/c:1,u=c?o/c:0,l=(n.vx+.63*s.z)*h+(n.vz-.63*s.x)*u;n.x=s.x+1.38*h,n.z=s.z+1.38*u,l<0&&(n.vx-=1.8*l*h,n.vz-=1.8*l*u,n.stagger=.34,n.grace=.28)}}return e.id===6?(n.vertical-=t*6,n.lift=Math.max(0,n.lift+t*n.vertical),n.lift||(n.vertical=0),n.lift?.53:.84):1}const Cd=n=>n.filter((e,t)=>[[0,2,3,4,7,9],[0,1,2,3,4,6],[4],[0,2,3,4,5],[4]][t].includes(e)).length,fh={feint:{id:"feint",name:"Aldat",icon:"Move",cost:10,desc:"Rakibe hamle yapıp 0,3 sn sonra geri çekil. Erken kalkanı boşa çıkar."},dodge:{id:"dodge",name:"Kaçın",icon:"ChevronsRight",cost:15,desc:"0,32 sn yana sıçra. İlk 0,2 sn içinde darbeden kaçarsan 2,5 sn boyunca +%20 devir kazan."},breaker:{id:"breaker",name:"Kırıcı",icon:"Hammer",cost:35,desc:"1 sn hazırlan, ardından kalkanı del. Hazırlanırken vurulursan hamle iptal olur."}};function Pd(){return{wind:0,evasion:0,retreat:0,feint:0,haste:0,dodgeWindow:0,riposte:0,combo:null,chain:0,chainTime:0,fury:0,combos:0,parries:0,evades:0,barriers:0,skillHits:0,critical:0,habits:{center:0,left:0,right:0,shield:0,casts:0,rush:0,bluff:0}}}function Ld(n,e,t){const i=e.x-n.x,r=e.z-n.z,s=Math.hypot(i,r)||1;if(t==="feint")n.feint=.3,n.vx=i/s*5,n.vz=r/s*5,n.habits.bluff++;else if(t==="breaker")n.wind=1,n.vx*=.25,n.vz*=.25;else if(t==="dodge"){const a=n.x*r-n.z*i>=0?1:-1,o=n.setBonus==="ghost"?12.5:9.5;n.evasion=.32,n.dodgeWindow=1.6,n.vx=-r/s*o*a,n.vz=i/s*o*a}n.habits.casts++,t==="defense"&&n.habits.shield++,t==="attack"&&n.habits.rush++,n.combo=t==="attack"&&n.riposte>0?"İntikam":t==="attack"&&n.dodgeWindow>0&&n.active==="shove"?"Yan darbe":t==="attack"&&n.sling>0?"Girdap":t==="special"&&n.dwell>=5?"Yıldız patlaması":null}function Dd(n,e,t,i,r){for(const s of Id)n[s]>0&&(n[s]=n[s]>t+1e-9?n[s]-t:0);n.chainTime||(n.chain=0),n.wind>0&&(n.wind=Math.max(0,n.wind-t),n.wind<1e-8&&(n.wind=0,n.chasing=!0,n.buff=1.25,r(n,e,15.5),i.push({kind:"release",s:n,move:fh.breaker,slot:"breaker",angle:Math.atan2(e.z-n.z,e.x-n.x),x:n.x,z:n.z}))),n.feint>0&&(n.feint-=t)<1e-8&&(n.feint=0,n.retreat=.32,r(n,e,-8.5),i.push({kind:"retreat",s:n}))}const Id=["evasion","retreat","dodgeWindow","haste","riposte","chainTime","fury"];function kc(n,e,t){if(!n.evasion||e.evasion||n.avoided)return;n.avoided=!0;const i=n.evasion>=.12-1e-9;i&&(n.haste=2.5),n.evades++,e.chasing&&(e.chasing=!1,e.active=null,e.buff=0,e.combo=null),t.push({kind:"avoid",s:n,perfect:i})}function Fc(n,e,t,i,r){if(r||n.stun||!t){n.chain=0;return}n.chasing&&n.skillHits++,n.combo&&n.active&&(n.combos++,i.push({kind:"combo",s:n,label:n.combo})),++n.chain===3&&(n.chain=0,n.fury=3,n.combos++,i.push({kind:"combo",s:n,label:"Üçlü seri"})),n.chainTime=4}const Ud=n=>n.combo==="İntikam"?1.45:n.combo==="Yıldız patlaması"?1.6:n.combo==="Girdap"?1.3:n.combo==="Yan darbe"?1.2:1,Ql=`<h3>Yeni hamleler</h3><p><span class="key-hint">B · </span>Aldat (10) ile rakibi kalkan açmaya zorla. <span class="key-hint">V · </span>Kırıcı (35) bir saniye sonra kalkana ve Çapa’ya işler. Hazırlık sırasında darbe alırsa iptal olur. <span class="key-hint">Shift · </span>Kaçın (15) ile 0,32 saniye yana sıçra. İlk 0,2 saniyedeki isabeti atlatırsan 2,5 saniye +%20 devir kazanırsın.</p>
<h3>Kombo rehberi</h3><p>Tam turdan sonra saldırı tuşuyla Girdap (+%30 hasar), altın kalkandan sonra 1,5 sn içinde saldırı tuşuyla İntikam (+%45), Kaçın’dan sonra 1,6 sn içinde Savur ile Yan darbe (+%20 hasar, +%50 itiş) yap. Merkezi 5 sn tutup özel hamle kullanırsan Yıldız patlaması (+%60) açılır. En fazla 4 sn arayla üç isabet, 3 sn boyunca +%20 vuruş gücü verir.</p>`,Sn=["Saldırı Halkası","Ağırlık Diski","Zırh","Çekirdek","Uç"],Mr=["Vuruş","Hız","Savunma","Verim","Denge"],Nn=[[["Dişli Çelik",16,-10,-6,0,0],["Çift Kanatlı Karbon",-12,16,-4,0,0],["Hilal Titanyum",-10,-4,14,0,0],["Üçlü Krom",12,8,-8,-8,-4],["Sekizgen Nikel",-4,-8,8,-4,8],["Spiral Karbon",-6,14,-6,-6,4],["Çift Hilal",-6,-4,8,8,-6],["Kobalt Pençe",14,-12,-8,-4,10],["Prizma",2,10,-4,-4,-4],["Güneş Tacı",10,2,-4,-6,-2]],[["Tungsten",6,-14,0,0,8],["Alüminyum",0,14,0,0,-14],["Paslanmaz Çelik",0,-10,0,14,-4],["Bakır Volan",6,-12,-6,6,6],["Magnezyum",-6,10,-6,6,-4],["Karbon Petek",-6,12,-4,4,-6],["Osmiyum",6,-12,4,-6,8]],[["Silikon",-6,0,16,-6,-4],["Sert Seramik",10,0,-10,0,0],["Karbon Fiber",0,10,-14,4,0],["Kevlar",-4,-4,10,4,-6],["Kobalt",8,-6,6,-4,-4],["Aerojel",-4,8,6,-6,-4],["Pulsar",2,-6,12,-4,-4]],[["Pirinç",0,-8,0,-8,16],["Seramik Rulman",0,0,0,14,-14],["Çelik Yay",8,0,4,-12,0],["Manyetik Mil",-4,0,-6,6,4],["Bronz Rotor",6,-6,-4,-4,8],["Bakır Bobin",-4,0,-4,10,-2],["Plazma",6,0,-6,4,-4]],[["Geniş Polimer",0,-10,0,0,10],["Sivri Seramik",0,0,0,10,-10],["Yivli Kauçuk",0,10,0,-10,0],["Safir Küre",-4,4,-4,8,-4],["Tırtıklı Çelik",6,-6,0,-6,6],["Çivili Kauçuk",0,-8,4,-6,10],["Elmas Uç",2,4,-6,-4,4]]],Ft=[{name:"Toprak",fit:[95,26,60,49,84,80,58],wear:4.8,slide:.93,tone:16742958,info:"Yüksek sürtünme. Geniş polimer uç ve verimli bir çekirdek seç."},{name:"Cam",fit:[55,96,38,81,39,24,88],wear:3.4,slide:1,tone:5367241,info:"Hızlı, düzgün zemin. Sivri seramik uç ve yüksek hız avantaj sağlar."},{name:"Buz",fit:[32,50,95,73,70,99,74],wear:2.8,slide:1.12,tone:6473471,info:"Sert darbeler daha uzağa savurur. Yivli kauçuk ve denge öne çıkar."}],ec=[{name:"Meteor",cost:60,desc:"Rakibi 2,6 kat daha güçlü iter.",hint:"Rakibi duvara iterek hızını düşür."},{name:"Makas",cost:60,desc:"Darbe hasarını 3,1 katına çıkarır.",hint:"Rakibin enerjisini son darbeyle tüket."},{name:"Kontra",cost:60,desc:"Darbeyi emer ve 1,55 kat hasar verir.",hint:"Gelen gücü %30 azaltır. Rakip yetenek kullanırsa %58 azaltır."},{name:"Yıldırım",cost:60,desc:"2 kat hasar ve 1,6 kat itiş sağlar.",hint:"Yakın mesafede hızla hücum et."},{name:"Kilit",cost:60,desc:"Rakibi 2,5 saniye yavaşlatır.",hint:"İsabet edince rakibin itiş motoru zayıflar ve dönüşü yavaşlar."},{name:"Kasırga",cost:60,desc:"Rakibin turunu ve devir bonuslarını siler.",hint:"1,8 saniye boyunca merkez ve tur kazanımlarını durdurur."},{name:"Sifon",cost:60,desc:"Verdiğin darbe hasarının iki katı kadar dönüş enerjisi kazanırsın.",hint:"En fazla 6 puan yeniler. Kalkanla durdurulabilir."},{name:"Koçbaşı",cost:60,desc:"Darbe gücünü ve itişi 1,5 katına çıkarır.",hint:"Merkezdeki rakibe karşı ikisi de 2,4 katına çıkar."},{name:"Kırınım",cost:60,desc:"İlk vuruşta rakibin 18 yetenek enerjisini dağıtır.",hint:"Kalkan ve Çapa engeller."},{name:"Gün Doğumu",cost:60,desc:"Vuruş gücü 1,7 katına çıkar.",hint:"İsabet ederse 3 saniye boyunca %20 devir kazanırsın."}],Cn={max:100,hit:20,wall:5,center:5},Nd=1.5,ph=["Flame","Swords","Shield","Zap","Snowflake","Tornado","Orbit","Hammer","Hexagon","Flame"],wa={duration:2,perfect:.3,reflect:.65},tc=n=>n.active==="shield"&&n.buff>=wa.duration-wa.perfect-1e-9,jr={attack:[{id:"rush",name:"Hücum",icon:"Swords",cost:20,desc:"Rakibe atılır. İlk vuruş %65 daha fazla hasar verir."},{id:"shove",name:"Savur",icon:"ChevronsRight",cost:40,desc:"Rakibe atılır. İlk vuruşun itişini 2,1 katına çıkarır."}],defense:[{id:"shield",name:"Kalkan",icon:"Shield",cost:20,desc:"2 sn içinde gelen ilk darbenin %65’ini yansıtır, itişi %30 azaltır ve bekleme sürelerini sıfırlar. İlk 0,3 sn içinde saldıranı 1,5 sn sersemletir."},{id:"anchor",name:"Çapa",icon:"Anchor",cost:40,desc:"Merkeze çeker. 2 saniye Kilit’i önler, savrulmayı %70 azaltır. İlk saldıranı 1,5 saniye sersemletir."}]};function nc(n,e={}){const t=ec[n];return{attack:jr.attack[e.attack]??jr.attack[0],defense:jr.defense[e.defense]??jr.defense[0],special:{...t,id:"ring",icon:ph[n]},...fh}}const Dn=["#ff5a0a","#00beff","#a778ff","#ed2458","#89de1d","#e7ebf5","#ffd028","#0ad8ad","#4365ff","#ff86d5","#b47649","#42465a","#68fff5","#fb9944","#d8fe52","#cf59ff","#ffe497"],es=["Turuncu","Mavi","Mor","Kırmızı","Yeşil","Gümüş","Altın","Turkuaz","Lacivert","Pembe","Bakır","Grafit","Kutup","Amber","Fosfor","Orkide","Şampanya"];function ln(n){return Sn.map((e,t)=>n.colors?.[t]??n.color??0)}const gi=[{name:"Kuzgun",ids:[0,0,2,2,0],color:0},{name:"Pars",ids:[2,2,2,0,1],color:1},{name:"Şimşek",ids:[1,1,0,0,2],color:4},{name:"Gölge",ids:[2,0,1,1,2],color:2},{name:"Şafak",ids:[3,4,3,3,3],color:6,colors:[6,5,3,6,11]},{name:"Ayaz",ids:[4,3,4,4,4],color:7,colors:[7,10,8,5,7]},{name:"Bora",ids:[5,1,0,3,2],color:9,colors:[9,5,8,9,1],loadout:{attack:0,defense:0}},{name:"Mercan",ids:[6,2,3,4,3],color:4,colors:[4,11,7,5,4],loadout:{attack:0,defense:1}},{name:"Atlas",ids:[7,0,4,2,4],color:3,colors:[3,10,11,6,3],loadout:{attack:1,defense:0}},{name:"Tayf",ids:[8,5,5,5,5],color:8,colors:[8,1,7,6,5]},{name:"Kutup",ids:[4,4,5,1,5],color:5,colors:[5,1,8,7,1]},{name:"Hayalet",ids:[5,5,2,1,3],color:2,colors:[2,11,5,8,3]}],pi=[{name:"Pars",ids:[2,2,2,0,1],color:1,tip:2},{name:"Şafak",ids:[3,3,3,4,4],color:6,tip:3,loadout:{attack:1,defense:0}},{name:"Ayaz",ids:[4,1,4,3,3],color:7,tip:2,loadout:{attack:0,defense:1}},...gi.slice(6,9).map((n,e)=>({...n,tip:[2,3,2][e]}))],mh=[{id:"titan",name:"Titan",need:"Çelik veya Kobalt Pençe + Tungsten veya Osmiyum + Kobalt zırh",effect:"%18 daha az savrulma",parts:[[0,7],[0,6],[4],null,null]},{id:"ghost",name:"Hayalet",need:"Karbon halka + Karbon Petek + Karbon Fiber",effect:"%32 daha uzağa kaçış",parts:[[1,5],[5],[2],null,null]},{id:"reactor",name:"Reaktör",need:"Bakır Volan + Bakır Bobin veya Plazma",effect:"%20 fazla yetenek enerjisi, −5 savunma",parts:[null,[3],null,[5,6],null]},{id:"ice",name:"Buz avcısı",need:"Sekizgen Nikel + Aerojel + Çivili Kauçuk",effect:"Buz üzerinde %20 daha fazla tutuş",parts:[[4],null,[5],null,[5]]}],ic=n=>mh.find(e=>e.parts.every((t,i)=>!t||t.includes(n[i]))),Oa=[50,90,150,240],Aa=Oa.length+1,Ba=(n,e,t)=>n?.[e+"-"+t]??1,gh=n=>(n-1)*2;function Ar(n,e={}){const t=Mr.map((u,l)=>n.reduce((d,p,g)=>d+Nn[g][p][l+1],50)),i=t.slice();n.forEach((u,l)=>{t[l]=Math.min(100,t[l]+gh(Ba(e,l,u)))});const[r,s,a,o,c]=t,h=Ft.map((u,l)=>Math.round(10*(u.fit[n[4]]*.5+[o,s,c][l]*.3+[c,o,a][l]*.2))/10);return{setBonus:ic(n)?.id,base:i,scores:t,hit:r,speed:s,guard:a,eff:o,bal:c,fits:h,skill:ec[n[0]],index:n[0]}}function Ha(n,e,t){const i=pi[n],r=ln(i);r[0]===t&&(r[0]=t===3?1:3);const s=i.ids.slice();return e===2&&(s[4]=i.tip),{...i,ids:s,colors:r}}const as=["Temel rotalarla yaklaşır, aralıklı saldırır.","Boş merkezi tutar ve enerji toplamaya çalışır.","Tur yönünü okuyup bir sonraki virajda önünü keser.","Kalkanından sakınır, hücumlarına savunmayla karşılık verir.","Savunma açıklarını kollar ve kenardaki sersemlemeleri değerlendirir."];function os(n,e=0){return Number.isInteger(e)&&e>=1&&e<=as.length?e:Math.min(as.length,1+Math.floor(n/3))}const Ko=n=>n.active==="shield"||n.active==="anchor"||n.active==="ring"&&n.index===2;function kd(n,e,t){if(e.level<2)return null;if(t<e.thinkAt)return e.tactic;e.thinkAt=t+[0,0,.55,.36,.24,.16][e.level];const i=Math.hypot(n.x-e.x,n.z-e.z),r=n.flow==="orbit"&&(n.lap>.18||n.orbitBoost>.065),s=e.energy<n.energy-3||e.charge<40,a=e.capture>0&&(s||e.dwell<3.8)&&n.lap<.84;let o=null;return e.level>=4&&Ko(n)?o=i<3.9?"evade":"center":e.level===5&&(n.stun>0||n.cooldown>.7&&!n.chasing&&i<4.5)?o="cut":e.level>=3&&r&&!a&&(!s||n.lap>.68&&i<4)?o="intercept":n.capture>(e.level===2?.72:.15)||n.stationed||e.sling>0?o="cut":(e.capture>0||s)&&i>2.1&&n.capture===0&&(e.level>2||e.dwell<3)&&(o="center"),e.tactic=o,o}function vh(n,e,t,i){const r=e.x*e.x+e.z*e.z,s=(e.x*e.vz-e.z*e.vx)/Math.max(1,r),a=i??Math.min(.68,Math.max(.08,(t-1)/10+.13)),o=Math.cos(s*a),c=Math.sin(s*a);return Math.atan2(e.z*o+e.x*c-n.z,e.x*o-e.z*c-n.x)}const rc=["Sabırlı","Atak","Fırsatçı","Atak","Savunmacı","Fırsatçı"];function Fd(n={},e){const t=e.a.habits,i={center:t.center/e.time,left:t.left/e.time,right:t.right/e.time,shield:t.shield/Math.max(1,t.casts),rush:t.rush/Math.max(1,t.casts),bluff:t.bluff/Math.max(1,t.casts)};for(const r of Object.keys(i))i[r]=Math.min(1,n.games?.55*(n[r]||0)+.45*i[r]:i[r]);return{...i,games:(n.games||0)+1}}function zd(n={}){return n.shield>.55?"shield":n.center>.45?"center":n.left>.42?"left":n.right>.42?"right":n.rush>.6?"rush":null}function Va(n,e,t){const i=t>=2&&e?.games?zd(e):null,r=n.ids.slice();let s="";return i==="center"&&(r[0]=7,s="Merkeze karşı Koçbaşı"),i==="shield"&&(r[1]=1,s="Kalkana karşı aldatma"),(i==="left"||i==="right")&&(r[1]=4,s=(i==="left"?"Sol":"Sağ")+" tura karşı ön kesme"),i==="rush"&&(r[2]=0,s="Hücuma karşı silikon zırh"),{...n,ids:r,note:s,style:i}}const br=["Bronz","Gümüş","Altın","Elmas","Usta"],Ra=["Çeyrek final","Yarı final","Final"],qo=[[4,6],[1,6],[2,6],[3,6],[0,9]],_h=[{name:"Kıvılcım",ids:[3,4,3,1,6],color:12,style:"Atak"},{name:"Bazalt",ids:[7,6,4,4,4],color:13,style:"Sabırlı"},{name:"Siper",ids:[2,3,6,5,5],color:14,style:"Savunmacı"},{name:"Vega",ids:[8,3,2,6,6],color:15,style:"Fırsatçı"},{name:"Helios",ids:[9,6,6,6,6],color:16,style:"Atak"}],eo=[["rounds","İki düelloyu tamamla",2,60],["wins","Bir düello kazan",1,50],["laps","Üç tam tur at",3,70],["center","Merkezi 8 saniye tut",8,75],["combos","İki kombo yap",2,90],["parries","Bir altın kalkan yap",1,95],["skillHits","Üç saldırı isabet ettir",3,70]];function Od(n={}){return{cups:Math.max(0,Math.floor(n?.cups||0)),round:[0,1,2].includes(n?.round)?n.round:0,attempt:Math.max(0,Math.floor(n?.attempt||0)),totals:n?.totals||{},log:Array.isArray(n?.log)?n.log.slice(0,20):[],daily:n?.daily??{}}}const Bd=n=>Math.min(4,n.cups),sc=(n,e,t)=>qo.findIndex(([i,r],s)=>s>=n.cups&&e===i&&t===r),Zo=n=>Nn[qo[n][0]][qo[n][1]][0]+" + "+es[12+n]+" boya";function Ga(n,e=new Date){const t=e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate();return n.daily.date!==t&&(n.daily={date:t,progress:{},taken:[]}),[eo[0],eo[1+t%3],eo[4+t%3]].map(([i,r,s,a])=>({key:i,text:r,goal:s,gp:a,progress:Math.min(s,Math.floor(n.daily.progress[i]||0)),taken:n.daily.taken.includes(i)}))}function Hd(n,e,t,i){const r=Ga(n,i)[t];return!r||r.taken||r.progress<r.goal?!1:(n.daily.taken.push(r.key),e.points+=r.gp,!0)}function xh(n,e,t){const i=Bd(n),r=n.round,s=Math.min(5,i+1+(r===2?1:0)),a=pi.map((f,y)=>(y+i+n.attempt)%pi.length),o=a[1+(i+n.attempt)%2],c=a[3+n.attempt%2],h=_h[i],l=[["Sen",...a.map(f=>pi[f].name),h.name],["Sen",pi[o].name,pi[c].name,h.name],["Sen",h.name]],d=r===0?a[0]:o,p=[[0,0,1],[0,2,5],[4,1,3],[3,5,6],[2,4,6]][i][r],g=on[p].ground??(r+i)%3,M=ln(e)[0],m=r===2?{...h,colors:[h.color===M?3:h.color,11,5,h.color,6],note:"Lig şampiyonu"}:Va(Ha(d,g,M),t,s);return{stages:l,rank:i,round:r,level:s,bot:m,ground:g,world:p,boss:h,personality:r===2?h.style:rc[d],label:br[i]+" · "+Ra[r]}}function Vd(n,e,t,i=new Date){if(!e.result||e.recorded)return"";e.recorded=!0,Ga(n,i);const r=e.a,s=e.result.winner===1,a={rounds:1,wins:+s,center:r.centerTime,laps:r.laps,combos:r.combos,parries:r.parries,skillHits:r.skillHits,evades:r.evades,critical:r.critical,breaks:+(s&&e.b.shattered),hits:e.hits};for(const[c,h]of Object.entries(a))for(const u of[n.totals,n.daily.progress])u[c]=(u[c]||0)+h;if(n.log.unshift({bot:t.name,arena:t.arena,mode:t.match?.label??t.mode,result:e.result.winner,reason:e.result.reason,duration:Math.round(e.time),combos:r.combos,date:i.toLocaleDateString("tr-TR")}),n.log.length=Math.min(n.log.length,20),!t.match)return"";if(!e.result.winner)return"Beraberlik · Aynı turu tekrar oyna";if(!s)return n.round=0,n.attempt++,"Elendin · Yeni eşleşmeler hazır";if(++n.round<3)return Ra[n.round]+" için hazırsın";n.round=0,n.attempt++;const o=n.cups++;return o<5?br[o]+" kupası · "+Zo(o)+" açıldı":"Usta kupası · "+n.cups+". şampiyonluk"}function ac(n){const e=ic(n);return`<details class="sets" ${e?"open":""}><summary>Set bonusu · ${e?.name??"4 kombinasyon"}</summary>${mh.map(t=>`<p class="${t===e?"lit":""}"><b>${t.name} ${t===e?"✓":""}</b> · ${t.effect}<br>${t.need}</p>`).join("")}</details>`}function Gd(n,e,t,i,{icon:r,preview:s,esc:a}){const o=xh(n,e,t),{rank:c,round:h,bot:u,level:l}=o,d=Ga(n),p=["Turnuva","Görevler","Garaj","Geçmiş"],g=`<div class="champion" style="--medal:${Dn[12+c]}"><div>${r("Trophy")}</div><section><small>${n.cups} KUPA · 8 YARIŞMACI</small><h3>${br[c]} Ligi</h3><p>${Ra[h]} · ${yr(o.world,Ft[o.ground].name)} · Sv. ${l}</p></section><img src="${s.photo(u)}" alt="${u.name}"></div>`,M=`<div class="career-tabs">${p.map((f,y)=>`<button data-act="career" data-id="${y}" aria-pressed="${i===y}">${f}${y===1&&d.some(b=>b.progress>=b.goal&&!b.taken)?" •":""}</button>`).join("")}</div>`;let m;if(i===0){const f=o.stages.map((y,b)=>`<div class="${h===b?"now":""}"><small>${Ra[b]}</small>${y.map((x,T)=>T%2?"":`<span>${T===0||b<=h?a(x):"Bekliyor"}<b>${b<=h?a(y[T+1]):"—"}</b></span>`).join("")}</div>`).join("");m=`${g}<div class="tree">${f}</div>
 <p>${o.world?on[o.world].info+"<br>":""}Şampiyon <b>${o.boss.name}</b> · ${n.cups<5?Zo(c):"Usta kupası"}<br>Üç maç kazanarak kupayı al. Yenilirsen çeyrek finale dönersin. Her turdan önce topacını düzenleyebilirsin.</p>
 <button class="primary" data-act="tournament">${u.name} ile savaş ${r("ChevronsRight")}</button>`}else i===1?m=`<p>Her gün yerel saatle gece yarısında yenilenir. Tüm oyun modlarında ilerleyebilirsin.</p>${d.map((f,y)=>`<div class="quest"><div><b>${f.text}</b><small>${f.progress} / ${f.goal}</small><div class="track"><div style="width:${100*f.progress/f.goal}%"></div></div></div><button class="thin" data-act="claim" data-id="${y}" ${f.progress<f.goal||f.taken?"disabled":""}>${f.taken?"Alındı":(f.progress>=f.goal?"Al · ":"")+f.gp+" GP"}</button></div>`).join("")}`:i===2?m=`<div class="cups">${br.map((f,y)=>`<span style="--medal:${Dn[12+y]}" class="${y<n.cups?"won":""}">${r("Trophy")}${f}</span>`).join("")}</div>
 <p>Şampiyonları yenerek nadir parçaları ve özel boyaları aç.</p>${br.map((f,y)=>`<div class="prize"><i style="background:${Dn[y+12]}"></i><b>${_h[y].name}</b><span>${Zo(y)}</span>${r(y<n.cups?"Check":"Lock")}</div>`).join("")}${ac(e.ids)}`:m=`<div class="totals">${Object.entries({wins:"Zafer",combos:"Kombo",center:"Merkez (sn)",laps:"Tam tur",parries:"Altın kalkan",evades:"Kaçış",critical:"Kritik",breaks:"Parçalama"}).map(([y,b])=>`<span>${b}<b>${Math.floor(n.totals[y]||0)}</b></span>`).join("")}</div>
 <p>Kariyer istatistikleri · Son 20 düello</p>${n.log.map(y=>`<div class="history"><b data-w="${Number(y.result)}">${["Yenilgi","Berabere","Zafer"][y.result+1]}</b><div>${a(y.bot)} · ${a(y.arena)}<small>${a(y.mode)} · ${a(y.reason)}</small></div><span>${Number(y.duration)} sn<small>${a(y.date)}</small></span></div>`).join("")||"<p>İlk maçını tamamladığında geçmişin burada görünecek.</p>"}`;return M+m}function Wd(n={}){const e={};for(const[i,r]of Nn.entries())for(const s of r.keys()){const a=Ba(n?.levels,i,s);Number.isInteger(a)&&a>1&&a<=Aa&&(e[i+"-"+s]=a)}const t=i=>Number.isSafeInteger(i)&&i>0?i:0;return{points:t(n?.points),rounds:t(n?.rounds),wins:t(n?.wins),levels:e}}function $d(n,e){if(!e.result||e.paid)return 0;const t=e.result.winner,i=t===1?100:t===0?70:50;return n.points+=i,n.rounds++,t===1&&n.wins++,e.paid=!0,i}function Xd(n,e,t){if(!Nn[e]?.[t])return!1;const i=Ba(n.levels,e,t),r=Oa[i-1];return i>=Aa||n.points<r?!1:(n.points-=r,n.levels[e+"-"+t]=i+1,!0)}const Yd=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];const Kd=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const qd=[["path",{d:"M12 7v6"}],["path",{d:"M15 10H9"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];const Zd=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];const jd=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Jd=[["path",{d:"M20 6 9 17l-5-5"}]];const Qd=[["path",{d:"m15 18-6-6 6-6"}]];const ef=[["path",{d:"m9 18 6-6-6-6"}]];const tf=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];const nf=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];const rf=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const sf=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]];const af=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const of=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];const lf=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];const cf=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16"}]];const uf=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const hf=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const df=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];const ff=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const pf=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const mf=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];const gf=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const vf=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];const _f=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const xf=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const yf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const Mf=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const bf=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const Sf=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];const Ef=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const Tf=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const wf=[["path",{d:"m13 19 6-6"}],["path",{d:"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5"}],["path",{d:"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586"}],["path",{d:"m16 16 4 4"}],["path",{d:"m19 21 2-2"}],["path",{d:"m5 14 4 4"}],["path",{d:"m5 21-2-2"}],["path",{d:"M7.5 16.5 4 20"}]];const Af=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];const Rf=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const Cf=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];const Pf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const Lf=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const Df=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const If=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Uf=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];const Nf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const kf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const oc="180",Ff=0,zc=1,zf=2,yh=1,Of=2,Yn=3,Si=0,qt=1,Wt=2,vi=0,_i=1,ei=2,Oc=3,Bc=4,Bf=5,Oi=100,Hf=101,Vf=102,Gf=103,Wf=104,$f=200,Xf=201,Yf=202,Kf=203,jo=204,Jo=205,qf=206,Zf=207,jf=208,Jf=209,Qf=210,ep=211,tp=212,np=213,ip=214,Qo=0,el=1,tl=2,Rr=3,nl=4,il=5,rl=6,sl=7,Mh=0,rp=1,sp=2,xi=0,ap=1,op=2,lp=3,cp=4,up=5,hp=6,bh=7,Sh=300,Cr=301,Pr=302,Ca=303,al=304,Wa=306,ol=1e3,Hi=1001,ll=1002,rn=1003,dp=1004,Ds=1005,En=1006,to=1007,Vi=1008,kn=1009,Eh=1010,Th=1011,ls=1012,lc=1013,$i=1014,Tn=1015,Ts=1016,cc=1017,uc=1018,cs=1020,wh=35902,Ah=35899,Rh=1021,Ch=1022,pn=1023,us=1026,hs=1027,hc=1028,dc=1029,Ph=1030,fc=1031,pc=1033,_a=33776,xa=33777,ya=33778,Ma=33779,cl=35840,ul=35841,hl=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37808,vl=37809,_l=37810,xl=37811,yl=37812,Ml=37813,bl=37814,Sl=37815,El=37816,Tl=37817,wl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Ll=36494,Dl=36495,Il=36283,Ul=36284,Nl=36285,kl=36286,fp=3200,pp=3201,Lh=0,mp=1,mi="",en="srgb",Lr="srgb-linear",Pa="linear",ot="srgb",ji=7680,Hc=519,gp=512,vp=513,_p=514,Dh=515,xp=516,yp=517,Mp=518,bp=519,Fl=35044,ds=35048,Vc="300 es",Pn=2e3,La=2001;class kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gc=1234567;const Sr=Math.PI/180,fs=180/Math.PI;function In(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function mc(n,e){return(n%e+e)%e}function Sp(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Ep(n,e,t){return n!==e?(t-n)/(e-n):0}function ts(n,e,t){return(1-t)*n+t*e}function Tp(n,e,t,i){return ts(n,e,1-Math.exp(-t*i))}function wp(n,e=1){return e-Math.abs(mc(n,e*2)-e)}function Ap(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Cp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Pp(n,e){return n+Math.random()*(e-n)}function Lp(n){return n*(.5-Math.random())}function Dp(n){n!==void 0&&(Gc=n);let e=Gc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ip(n){return n*Sr}function Up(n){return n*fs}function Np(n){return(n&n-1)===0&&n!==0}function kp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zp(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),h=s((e+i)/2),u=a((e+i)/2),l=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*u,c*l,c*d,o*h);break;case"YZY":n.set(c*d,o*u,c*l,o*h);break;case"ZXZ":n.set(c*l,c*d,o*u,o*h);break;case"XZX":n.set(o*u,c*g,c*p,o*h);break;case"YXY":n.set(c*p,o*u,c*g,o*h);break;case"ZYZ":n.set(c*g,c*p,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ui={DEG2RAD:Sr,RAD2DEG:fs,generateUUID:In,clamp:Ze,euclideanModulo:mc,mapLinear:Sp,inverseLerp:Ep,lerp:ts,damp:Tp,pingpong:wp,smoothstep:Ap,smootherstep:Rp,randInt:Cp,randFloat:Pp,randFloatSpread:Lp,seededRandom:Dp,degToRad:Ip,radToDeg:Up,isPowerOfTwo:Np,ceilPowerOfTwo:kp,floorPowerOfTwo:Fp,setQuaternionFromProperEuler:zp,normalize:rt,denormalize:bn};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ws{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],h=i[r+1],u=i[r+2],l=i[r+3];const d=s[a+0],p=s[a+1],g=s[a+2],M=s[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=l;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=M;return}if(l!==M||c!==d||h!==p||u!==g){let m=1-o;const f=c*d+h*p+u*g+l*M,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const T=Math.sqrt(b),w=Math.atan2(T,f*y);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}const x=o*y;if(c=c*m+d*x,h=h*m+p*x,u=u*m+g*x,l=l*m+M*x,m===1-o){const T=1/Math.sqrt(c*c+h*h+u*u+l*l);c*=T,h*=T,u*=T,l*=T}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],h=i[r+2],u=i[r+3],l=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*l+c*p-h*d,e[t+1]=c*g+u*d+h*l-o*p,e[t+2]=h*g+u*p+o*d-c*l,e[t+3]=u*g-o*l-c*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),u=o(r/2),l=o(s/2),d=c(i/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*u*l+h*p*g,this._y=h*p*l-d*u*g,this._z=h*u*g+d*p*l,this._w=h*u*l-d*p*g;break;case"YXZ":this._x=d*u*l+h*p*g,this._y=h*p*l-d*u*g,this._z=h*u*g-d*p*l,this._w=h*u*l+d*p*g;break;case"ZXY":this._x=d*u*l-h*p*g,this._y=h*p*l+d*u*g,this._z=h*u*g+d*p*l,this._w=h*u*l-d*p*g;break;case"ZYX":this._x=d*u*l-h*p*g,this._y=h*p*l+d*u*g,this._z=h*u*g-d*p*l,this._w=h*u*l+d*p*g;break;case"YZX":this._x=d*u*l+h*p*g,this._y=h*p*l+d*u*g,this._z=h*u*g-d*p*l,this._w=h*u*l-d*p*g;break;case"XZY":this._x=d*u*l-h*p*g,this._y=h*p*l-d*u*g,this._z=h*u*g+d*p*l,this._w=h*u*l+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],h=t[2],u=t[6],l=t[10],d=i+o+l;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>l){const p=2*Math.sqrt(1+i-o-l);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>l){const p=2*Math.sqrt(1+o-i-l);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+l-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+a*o+r*h-s*c,this._y=r*u+a*c+s*o-i*h,this._z=s*u+a*h+i*c-r*o,this._w=a*u-i*o-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const h=Math.sqrt(c),u=Math.atan2(h,o),l=Math.sin((1-t)*u)/h,d=Math.sin(t*u)/h;return this._w=a*l+this._w*d,this._x=i*l+this._x*d,this._y=r*l+this._y*d,this._z=s*l+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*r-o*i),u=2*(o*t-s*r),l=2*(s*i-a*t);return this.x=t+c*h+a*l-o*u,this.y=i+c*u+o*h-s*l,this.z=r+c*l+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return no.copy(this).projectOnVector(e),this.sub(no)}reflect(e){return this.sub(no.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new N,Wc=new ws;class Ye{constructor(e,t,i,r,s,a,o,c,h){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h)}set(e,t,i,r,s,a,o,c,h){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],u=i[4],l=i[7],d=i[2],p=i[5],g=i[8],M=r[0],m=r[3],f=r[6],y=r[1],b=r[4],x=r[7],T=r[2],w=r[5],A=r[8];return s[0]=a*M+o*y+c*T,s[3]=a*m+o*b+c*w,s[6]=a*f+o*x+c*A,s[1]=h*M+u*y+l*T,s[4]=h*m+u*b+l*w,s[7]=h*f+u*x+l*A,s[2]=d*M+p*y+g*T,s[5]=d*m+p*b+g*w,s[8]=d*f+p*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-i*s*u+i*o*c+r*s*h-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],l=u*a-o*h,d=o*c-u*s,p=h*s-a*c,g=t*l+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=l*M,e[1]=(r*h-u*i)*M,e[2]=(o*i-r*a)*M,e[3]=d*M,e[4]=(u*t-r*c)*M,e[5]=(r*s-o*t)*M,e[6]=p*M,e[7]=(i*c-h*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-r*h,r*c,-r*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(io.makeScale(e,t)),this}rotate(e){return this.premultiply(io.makeRotation(-e)),this}translate(e,t){return this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const io=new Ye;function Ih(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Op(){const n=Da("canvas");return n.style.display="block",n}const $c={};function ps(n){n in $c||($c[n]=!0,console.warn(n))}function Bp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Xc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){const n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=Er(r.r),r.g=Er(r.g),r.b=Er(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mi?Pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:Pa,toXYZ:Xc,fromXYZ:Yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Xc,fromXYZ:Yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const it=Hp();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ji;class Vp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ji===void 0&&(Ji=Da("canvas")),Ji.width=e.width,Ji.height=e.height;const r=Ji.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ji}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Da("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qn(t[i]/255)*255):t[i]=Qn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gp=0;class gc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ro(r[a].image)):s.push(ro(r[a]))}else s=ro(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ro(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wp=0;const so=new N;class Ot extends kr{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=Hi,r=Hi,s=En,a=Vi,o=pn,c=kn,h=Ot.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=In(),this.name="",this.source=new gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ol:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ol:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Sh;Ot.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,r=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,h=c[0],u=c[4],l=c[8],d=c[1],p=c[5],g=c[9],M=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(l-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(l+M)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(h+1)/2,x=(p+1)/2,T=(f+1)/2,w=(u+d)/4,A=(l+M)/4,L=(g+m)/4;return b>x&&b>T?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=w/i,s=A/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=L/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=L/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(l-M)*(l-M)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(l-M)/y,this.z=(d-u)/y,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $p extends kr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Ot(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new gc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends $p{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Uh extends Ot{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xp extends Ot{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(s,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Is.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Is.copy(i.boundingBox)),Is.applyMatrix4(e.matrixWorld),this.union(Is)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Us.subVectors(this.max,Hr),Qi.subVectors(e.a,Hr),er.subVectors(e.b,Hr),tr.subVectors(e.c,Hr),ii.subVectors(er,Qi),ri.subVectors(tr,er),Ci.subVectors(Qi,tr);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-Ci.z,Ci.y,ii.z,0,-ii.x,ri.z,0,-ri.x,Ci.z,0,-Ci.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-Ci.y,Ci.x,0];return!ao(t,Qi,er,tr,Us)||(t=[1,0,0,0,1,0,0,0,1],!ao(t,Qi,er,tr,Us))?!1:(Ns.crossVectors(ii,ri),t=[Ns.x,Ns.y,Ns.z],ao(t,Qi,er,tr,Us))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new N,new N,new N,new N,new N,new N,new N,new N],vn=new N,Is=new Ei,Qi=new N,er=new N,tr=new N,ii=new N,ri=new N,Ci=new N,Hr=new N,Us=new N,Ns=new N,Pi=new N;function ao(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Pi.fromArray(n,s);const o=r.x*Math.abs(Pi.x)+r.y*Math.abs(Pi.y)+r.z*Math.abs(Pi.z),c=e.dot(Pi),h=t.dot(Pi),u=i.dot(Pi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}const Yp=new Ei,Vr=new N,oo=new N;class Fr{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Yp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const t=Vr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(oo)),this.expandByPoint(Vr.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Vn=new N,lo=new N,ks=new N,si=new N,co=new N,Fs=new N,uo=new N;class vc{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lo.copy(e).add(t).multiplyScalar(.5),ks.copy(t).sub(e).normalize(),si.copy(this.origin).sub(lo);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ks),o=si.dot(this.direction),c=-si.dot(ks),h=si.lengthSq(),u=Math.abs(1-a*a);let l,d,p,g;if(u>0)if(l=a*c-o,d=a*o-c,g=s*u,l>=0)if(d>=-g)if(d<=g){const M=1/u;l*=M,d*=M,p=l*(l+a*d+2*o)+d*(a*l+d+2*c)+h}else d=s,l=Math.max(0,-(a*d+o)),p=-l*l+d*(d+2*c)+h;else d=-s,l=Math.max(0,-(a*d+o)),p=-l*l+d*(d+2*c)+h;else d<=-g?(l=Math.max(0,-(-a*s+o)),d=l>0?-s:Math.min(Math.max(-s,-c),s),p=-l*l+d*(d+2*c)+h):d<=g?(l=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+h):(l=Math.max(0,-(a*s+o)),d=l>0?s:Math.min(Math.max(-s,-c),s),p=-l*l+d*(d+2*c)+h);else d=a>0?-s:s,l=Math.max(0,-(a*d+o)),p=-l*l+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(lo).addScaledVector(ks,d),p}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const i=Vn.dot(this.direction),r=Vn.dot(Vn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const h=1/this.direction.x,u=1/this.direction.y,l=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,r=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,r=(e.min.x-d.x)*h),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),l>=0?(o=(e.min.z-d.z)*l,c=(e.max.z-d.z)*l):(o=(e.max.z-d.z)*l,c=(e.min.z-d.z)*l),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,i,r,s){co.subVectors(t,e),Fs.subVectors(i,e),uo.crossVectors(co,Fs);let a=this.direction.dot(uo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,e);const c=o*this.direction.dot(Fs.crossVectors(si,Fs));if(c<0)return null;const h=o*this.direction.dot(co.cross(si));if(h<0||c+h>a)return null;const u=-o*si.dot(uo);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,i,r,s,a,o,c,h,u,l,d,p,g,M,m){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h,u,l,d,p,g,M,m)}set(e,t,i,r,s,a,o,c,h,u,l,d,p,g,M,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=h,f[6]=u,f[10]=l,f[14]=d,f[3]=p,f[7]=g,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),s=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),h=Math.sin(r),u=Math.cos(s),l=Math.sin(s);if(e.order==="XYZ"){const d=a*u,p=a*l,g=o*u,M=o*l;t[0]=c*u,t[4]=-c*l,t[8]=h,t[1]=p+g*h,t[5]=d-M*h,t[9]=-o*c,t[2]=M-d*h,t[6]=g+p*h,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,p=c*l,g=h*u,M=h*l;t[0]=d+M*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*l,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=M+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,p=c*l,g=h*u,M=h*l;t[0]=d-M*o,t[4]=-a*l,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=M-d*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,p=a*l,g=o*u,M=o*l;t[0]=c*u,t[4]=g*h-p,t[8]=d*h+M,t[1]=c*l,t[5]=M*h+d,t[9]=p*h-g,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,p=a*h,g=o*c,M=o*h;t[0]=c*u,t[4]=M-d*l,t[8]=g*l+p,t[1]=l,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=p*l+g,t[10]=d-M*l}else if(e.order==="XZY"){const d=a*c,p=a*h,g=o*c,M=o*h;t[0]=c*u,t[4]=-l,t[8]=h*u,t[1]=d*l+M,t[5]=a*u,t[9]=p*l-g,t[2]=g*l-p,t[6]=o*u,t[10]=M*l+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,qp)}lookAt(e,t,i){const r=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ai.crossVectors(i,Jt),ai.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ai.crossVectors(i,Jt)),ai.normalize(),zs.crossVectors(Jt,ai),r[0]=ai.x,r[4]=zs.x,r[8]=Jt.x,r[1]=ai.y,r[5]=zs.y,r[9]=Jt.y,r[2]=ai.z,r[6]=zs.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],u=i[1],l=i[5],d=i[9],p=i[13],g=i[2],M=i[6],m=i[10],f=i[14],y=i[3],b=i[7],x=i[11],T=i[15],w=r[0],A=r[4],L=r[8],v=r[12],_=r[1],S=r[5],P=r[9],k=r[13],H=r[2],I=r[6],F=r[10],X=r[14],z=r[3],ee=r[7],le=r[11],ue=r[15];return s[0]=a*w+o*_+c*H+h*z,s[4]=a*A+o*S+c*I+h*ee,s[8]=a*L+o*P+c*F+h*le,s[12]=a*v+o*k+c*X+h*ue,s[1]=u*w+l*_+d*H+p*z,s[5]=u*A+l*S+d*I+p*ee,s[9]=u*L+l*P+d*F+p*le,s[13]=u*v+l*k+d*X+p*ue,s[2]=g*w+M*_+m*H+f*z,s[6]=g*A+M*S+m*I+f*ee,s[10]=g*L+M*P+m*F+f*le,s[14]=g*v+M*k+m*X+f*ue,s[3]=y*w+b*_+x*H+T*z,s[7]=y*A+b*S+x*I+T*ee,s[11]=y*L+b*P+x*F+T*le,s[15]=y*v+b*k+x*X+T*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],h=e[13],u=e[2],l=e[6],d=e[10],p=e[14],g=e[3],M=e[7],m=e[11],f=e[15];return g*(+s*c*l-r*h*l-s*o*d+i*h*d+r*o*p-i*c*p)+M*(+t*c*p-t*h*d+s*a*d-r*a*p+r*h*u-s*c*u)+m*(+t*h*l-t*o*p-s*a*l+i*a*p+s*o*u-i*h*u)+f*(-r*o*u-t*c*l+t*o*d+r*a*l-i*a*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],l=e[9],d=e[10],p=e[11],g=e[12],M=e[13],m=e[14],f=e[15],y=l*m*h-M*d*h+M*c*p-o*m*p-l*c*f+o*d*f,b=g*d*h-u*m*h-g*c*p+a*m*p+u*c*f-a*d*f,x=u*M*h-g*l*h+g*o*p-a*M*p-u*o*f+a*l*f,T=g*l*c-u*M*c-g*o*d+a*M*d+u*o*m-a*l*m,w=t*y+i*b+r*x+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=y*A,e[1]=(M*d*s-l*m*s-M*r*p+i*m*p+l*r*f-i*d*f)*A,e[2]=(o*m*s-M*c*s+M*r*h-i*m*h-o*r*f+i*c*f)*A,e[3]=(l*c*s-o*d*s-l*r*h+i*d*h+o*r*p-i*c*p)*A,e[4]=b*A,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*f+t*d*f)*A,e[6]=(g*c*s-a*m*s-g*r*h+t*m*h+a*r*f-t*c*f)*A,e[7]=(a*d*s-u*c*s+u*r*h-t*d*h-a*r*p+t*c*p)*A,e[8]=x*A,e[9]=(g*l*s-u*M*s-g*i*p+t*M*p+u*i*f-t*l*f)*A,e[10]=(a*M*s-g*o*s+g*i*h-t*M*h-a*i*f+t*o*f)*A,e[11]=(u*o*s-a*l*s-u*i*h+t*l*h+a*i*p-t*o*p)*A,e[12]=T*A,e[13]=(u*M*r-g*l*r+g*i*d-t*M*d-u*i*m+t*l*m)*A,e[14]=(g*o*r-a*M*r-g*i*c+t*M*c+a*i*m-t*o*m)*A,e[15]=(a*l*r-u*o*r+u*i*c-t*l*c-a*i*d+t*o*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,h=s*a,u=s*o;return this.set(h*a+i,h*o-r*c,h*c+r*o,0,h*o+r*c,u*o+i,u*c-r*a,0,h*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,h=s+s,u=a+a,l=o+o,d=s*h,p=s*u,g=s*l,M=a*u,m=a*l,f=o*l,y=c*h,b=c*u,x=c*l,T=i.x,w=i.y,A=i.z;return r[0]=(1-(M+f))*T,r[1]=(p+x)*T,r[2]=(g-b)*T,r[3]=0,r[4]=(p-x)*w,r[5]=(1-(d+f))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(g+b)*A,r[9]=(m-y)*A,r[10]=(1-(d+M))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=nr.set(r[0],r[1],r[2]).length();const a=nr.set(r[4],r[5],r[6]).length(),o=nr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_n.copy(this);const h=1/s,u=1/a,l=1/o;return _n.elements[0]*=h,_n.elements[1]*=h,_n.elements[2]*=h,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=l,_n.elements[9]*=l,_n.elements[10]*=l,t.setFromRotationMatrix(_n),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Pn,c=!1){const h=this.elements,u=2*s/(t-e),l=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,M;if(c)g=s/(a-s),M=a*s/(a-s);else if(o===Pn)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===La)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=l,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Pn,c=!1){const h=this.elements,u=2/(t-e),l=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,M;if(c)g=1/(a-s),M=a/(a-s);else if(o===Pn)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===La)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=l,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const nr=new N,_n=new st,Kp=new N(0,0,0),qp=new N(1,1,1),ai=new N,zs=new N,Jt=new N,Kc=new st,qc=new ws;class Fn{constructor(e=0,t=0,i=0,r=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],h=r[5],u=r[9],l=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-l,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class _c{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zp=0;const Zc=new N,ir=new ws,Gn=new st,Os=new N,Gr=new N,jp=new N,Jp=new ws,jc=new N(1,0,0),Jc=new N(0,1,0),Qc=new N(0,0,1),eu={type:"added"},Qp={type:"removed"},rr={type:"childadded",child:null},ho={type:"childremoved",child:null};class Mt extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new N,t=new Fn,i=new ws,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new Ye}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Os.copy(e):Os.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Gr,Os,this.up):Gn.lookAt(Os,Gr,this.up),this.quaternion.setFromRotationMatrix(Gn),r&&(Gn.extractRotation(r.matrixWorld),ir.setFromRotationMatrix(Gn),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eu),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qp),ho.child=e,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eu),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,jp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){const l=c[h];s(e.shapes,l)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),h=a(e.textures),u=a(e.images),l=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),l.length>0&&(i.shapes=l),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const h in o){const u=o[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Mt.DEFAULT_UP=new N(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new N,Wn=new N,fo=new N,$n=new N,sr=new N,ar=new N,tu=new N,po=new N,mo=new N,go=new N,vo=new ft,_o=new ft,xo=new ft;class tn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xn.subVectors(e,t),r.cross(xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xn.subVectors(r,t),Wn.subVectors(i,t),fo.subVectors(e,t);const a=xn.dot(xn),o=xn.dot(Wn),c=xn.dot(fo),h=Wn.dot(Wn),u=Wn.dot(fo),l=a*h-o*o;if(l===0)return s.set(0,0,0),null;const d=1/l,p=(h*c-o*u)*d,g=(a*u-o*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$n.x),c.addScaledVector(a,$n.y),c.addScaledVector(o,$n.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return vo.setScalar(0),_o.setScalar(0),xo.setScalar(0),vo.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,i),xo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(vo,s.x),a.addScaledVector(_o,s.y),a.addScaledVector(xo,s.z),a}static isFrontFacing(e,t,i,r){return xn.subVectors(i,t),Wn.subVectors(e,t),xn.cross(Wn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),xn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return tn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;sr.subVectors(r,i),ar.subVectors(s,i),po.subVectors(e,i);const c=sr.dot(po),h=ar.dot(po);if(c<=0&&h<=0)return t.copy(i);mo.subVectors(e,r);const u=sr.dot(mo),l=ar.dot(mo);if(u>=0&&l<=u)return t.copy(r);const d=c*l-u*h;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(sr,a);go.subVectors(e,s);const p=sr.dot(go),g=ar.dot(go);if(g>=0&&p<=g)return t.copy(s);const M=p*h-c*g;if(M<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(ar,o);const m=u*g-p*l;if(m<=0&&l-u>=0&&p-g>=0)return tu.subVectors(s,r),o=(l-u)/(l-u+(p-g)),t.copy(r).addScaledVector(tu,o);const f=1/(m+M+d);return a=M*f,o=d*f,t.copy(i).addScaledVector(sr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function yo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=mc(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=yo(a,s,e+1/3),this.g=yo(a,s,e),this.b=yo(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=en){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const i=Nh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return it.workingToColorSpace(kt.copy(this),e),Math.round(Ze(kt.r*255,0,255))*65536+Math.round(Ze(kt.g*255,0,255))*256+Math.round(Ze(kt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(kt.copy(this),t);const i=kt.r,r=kt.g,s=kt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,h;const u=(o+a)/2;if(o===a)c=0,h=0;else{const l=a-o;switch(h=u<=.5?l/(a+o):l/(2-a-o),a){case i:c=(r-s)/l+(r<s?6:0);break;case r:c=(s-i)/l+2;break;case s:c=(i-r)/l+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=en){it.workingToColorSpace(kt.copy(this),e);const t=kt.r,i=kt.g,r=kt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Bs);const i=ts(oi.h,Bs.h,t),r=ts(oi.s,Bs.s,t),s=ts(oi.l,Bs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Ke;Ke.NAMES=Nh;let e0=0;class Ki extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=In(),this.name="",this.type="Material",this.blending=_i,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Jo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jo&&(i.blendSrc=this.blendSrc),this.blendDst!==Jo&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zt extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new N,Hs=new ve;let t0=0;class Pt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fl,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hs.fromBufferAttribute(this,t),Hs.applyMatrix3(e),this.setXY(t,Hs.x,Hs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fl&&(e.usage=this.usage),e}}class kh extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Fh extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class tt extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let n0=0;const hn=new st,Mo=new Mt,or=new N,Qt=new Ei,Wr=new Ei,Rt=new N;class pt extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ih(e)?Fh:kh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Qt.min,Wr.min),Qt.expandByPoint(Rt),Rt.addVectors(Qt.max,Wr.max),Qt.expandByPoint(Rt)):(Qt.expandByPoint(Wr.min),Qt.expandByPoint(Wr.max))}Qt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Rt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Rt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Rt.fromBufferAttribute(o,h),c&&(or.fromBufferAttribute(e,h),Rt.add(or)),r=Math.max(r,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new N,c[L]=new N;const h=new N,u=new N,l=new N,d=new ve,p=new ve,g=new ve,M=new N,m=new N;function f(L,v,_){h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),d.fromBufferAttribute(s,L),p.fromBufferAttribute(s,v),g.fromBufferAttribute(s,_),u.sub(h),l.sub(h),p.sub(d),g.sub(d);const S=1/(p.x*g.y-g.x*p.y);isFinite(S)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(l,-p.y).multiplyScalar(S),m.copy(l).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(S),o[L].add(M),o[v].add(M),o[_].add(M),c[L].add(m),c[v].add(m),c[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,v=y.length;L<v;++L){const _=y[L],S=_.start,P=_.count;for(let k=S,H=S+P;k<H;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new N,x=new N,T=new N,w=new N;function A(L){T.fromBufferAttribute(r,L),w.copy(T);const v=o[L];b.copy(v),b.sub(T.multiplyScalar(T.dot(v))).normalize(),x.crossVectors(w,v);const S=x.dot(c[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,S)}for(let L=0,v=y.length;L<v;++L){const _=y[L],S=_.start,P=_.count;for(let k=S,H=S+P;k<H;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new N,s=new N,a=new N,o=new N,c=new N,h=new N,u=new N,l=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),u.subVectors(a,s),l.subVectors(r,s),u.cross(l),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,M),h.fromBufferAttribute(i,m),o.add(u),c.add(u),h.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),l.subVectors(r,s),u.cross(l),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){const h=o.array,u=o.itemSize,l=o.normalized,d=new h.constructor(c.length*u);let p=0,g=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?p=c[M]*o.data.stride+o.offset:p=c[M]*u;for(let f=0;f<u;f++)d[g++]=h[p++]}return new Pt(d,u,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],h=e(c,i);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const c=[],h=s[o];for(let u=0,l=h.length;u<l;u++){const d=h[u],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const h=i[c];e.data.attributes[c]=h.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],u=[];for(let l=0,d=h.length;l<d;l++){const p=h[l];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const h in r){const u=r[h];this.setAttribute(h,u.clone(t))}const s=e.morphAttributes;for(const h in s){const u=[],l=s[h];for(let d=0,p=l.length;d<p;d++)u.push(l[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,u=a.length;h<u;h++){const l=a[h];this.addGroup(l.start,l.count,l.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nu=new st,Li=new vc,Vs=new Fr,iu=new N,Gs=new N,Ws=new N,$s=new N,bo=new N,Xs=new N,ru=new N,Ys=new N;class lt extends Mt{constructor(e=new pt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Xs.set(0,0,0);for(let c=0,h=s.length;c<h;c++){const u=o[c],l=s[c];u!==0&&(bo.fromBufferAttribute(l,e),a?Xs.addScaledVector(bo,u):Xs.addScaledVector(bo.sub(t),u))}t.add(Xs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere),Vs.applyMatrix4(s),Li.copy(e.ray).recast(e.near),!(Vs.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Vs,iu)===null||Li.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(s).invert(),Li.copy(e.ray).applyMatrix4(nu),!(i.boundingBox!==null&&Li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,l=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,T=b;x<T;x+=3){const w=o.getX(x),A=o.getX(x+1),L=o.getX(x+2);r=Ks(this,f,e,i,h,u,l,w,A,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){const y=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);r=Ks(this,a,e,i,h,u,l,y,b,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,T=b;x<T;x+=3){const w=x,A=x+1,L=x+2;r=Ks(this,f,e,i,h,u,l,w,A,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){const y=m,b=m+1,x=m+2;r=Ks(this,a,e,i,h,u,l,y,b,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function i0(n,e,t,i,r,s,a,o){let c;if(e.side===qt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Si,o),c===null)return null;Ys.copy(o),Ys.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Ys);return h<t.near||h>t.far?null:{distance:h,point:Ys.clone(),object:n}}function Ks(n,e,t,i,r,s,a,o,c,h){n.getVertexPosition(o,Gs),n.getVertexPosition(c,Ws),n.getVertexPosition(h,$s);const u=i0(n,e,t,i,Gs,Ws,$s,ru);if(u){const l=new N;tn.getBarycoord(ru,Gs,Ws,$s,l),r&&(u.uv=tn.getInterpolatedAttribute(r,o,c,h,l,new ve)),s&&(u.uv1=tn.getInterpolatedAttribute(s,o,c,h,l,new ve)),a&&(u.normal=tn.getInterpolatedAttribute(a,o,c,h,l,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:h,normal:new N,materialIndex:0};tn.getNormal(Gs,Ws,$s,d.normal),u.face=d,u.barycoord=l}return u}class nn extends pt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],h=[],u=[],l=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(l,2));function g(M,m,f,y,b,x,T,w,A,L,v){const _=x/A,S=T/L,P=x/2,k=T/2,H=w/2,I=A+1,F=L+1;let X=0,z=0;const ee=new N;for(let le=0;le<F;le++){const ue=le*S-k;for(let ne=0;ne<I;ne++){const pe=ne*_-P;ee[M]=pe*y,ee[m]=ue*b,ee[f]=H,h.push(ee.x,ee.y,ee.z),ee[M]=0,ee[m]=0,ee[f]=w>0?1:-1,u.push(ee.x,ee.y,ee.z),l.push(ne/A),l.push(1-le/L),X+=1}}for(let le=0;le<L;le++)for(let ue=0;ue<A;ue++){const ne=d+ue+I*le,pe=d+ue+I*(le+1),Pe=d+(ue+1)+I*(le+1),fe=d+(ue+1)+I*le;c.push(ne,pe,fe),c.push(pe,Pe,fe),z+=6}o.addGroup(p,z,v),p+=z,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Gt(n){const e={};for(let t=0;t<n.length;t++){const i=Dr(n[t]);for(const r in i)e[r]=i[r]}return e}function r0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const s0={clone:Dr,merge:Gt};var a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Oh extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new N,su=new ve,au=new ve;class Kt extends Oh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,su,au),t.subVectors(au,su)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const lr=-90,cr=1;class l0 extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kt(lr,cr,e,t);r.layers=this.layers,this.add(r);const s=new Kt(lr,cr,e,t);s.layers=this.layers,this.add(s);const a=new Kt(lr,cr,e,t);a.layers=this.layers,this.add(a);const o=new Kt(lr,cr,e,t);o.layers=this.layers,this.add(o);const c=new Kt(lr,cr,e,t);c.layers=this.layers,this.add(c);const h=new Kt(lr,cr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const h of t)this.remove(h);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,h,u]=this.children,l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(l,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bh extends Ot{constructor(e=[],t=Cr,i,r,s,a,o,c,h,u){super(e,t,i,r,s,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class c0 extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Bh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nn(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:vi});s.uniforms.tEquirect.value=t;const a=new lt(r,s),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=En),new l0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Dt extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u0={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),f=this._getHandJoint(h,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=h.joints["index-finger-tip"],l=h.joints["thumb-tip"],d=u.position.distanceTo(l.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class zl extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class h0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ht=new N;class Ia{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=bn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ia(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hh extends Ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ur;const $r=new N,hr=new N,dr=new N,fr=new ve,Xr=new ve,Vh=new st,qs=new N,Yr=new N,Zs=new N,ou=new ve,Eo=new ve,lu=new ve;class d0 extends Mt{constructor(e=new Hh){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new h0(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Ia(i,3,0,!1)),ur.setAttribute("uv",new Ia(i,2,3,!1))}this.geometry=ur,this.material=e,this.center=new ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),Vh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-dr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;js(qs.set(-.5,-.5,0),dr,a,hr,r,s),js(Yr.set(.5,-.5,0),dr,a,hr,r,s),js(Zs.set(.5,.5,0),dr,a,hr,r,s),ou.set(0,0),Eo.set(1,0),lu.set(1,1);let o=e.ray.intersectTriangle(qs,Yr,Zs,!1,$r);if(o===null&&(js(Yr.set(-.5,.5,0),dr,a,hr,r,s),Eo.set(0,1),o=e.ray.intersectTriangle(qs,Zs,Yr,!1,$r),o===null))return;const c=e.ray.origin.distanceTo($r);c<e.near||c>e.far||t.push({distance:c,point:$r.clone(),uv:tn.getInterpolation($r,qs,Yr,Zs,ou,Eo,lu,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function js(n,e,t,i,r,s){fr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Xr.x=s*fr.x-r*fr.y,Xr.y=r*fr.x+s*fr.y):Xr.copy(fr),n.copy(e),n.x+=Xr.x,n.y+=Xr.y,n.applyMatrix4(Vh)}class xc extends Ot{constructor(e=null,t=1,i=1,r,s,a,o,c,h=rn,u=rn,l,d){super(null,a,o,c,h,u,r,s,l,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cu extends Pt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const pr=new st,uu=new st,Js=[],hu=new Ei,f0=new st,Kr=new lt,qr=new Fr;class ms extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,f0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),hu.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(hu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),qr.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(i),e.ray.intersectsSphere(qr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,pr),uu.multiplyMatrices(i,pr),Kr.matrixWorld=uu,Kr.raycast(e,Js);for(let a=0,o=Js.length;a<o;a++){const c=Js[a];c.instanceId=s,c.object=this,t.push(c)}Js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new xc(new Float32Array(r*this.count),r,this.count,hc,Tn));const s=this.morphTexture.source.data.data;let a=0;for(let h=0;h<i.length;h++)a+=i[h];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const To=new N,p0=new N,m0=new Ye;class fi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=To.subVectors(i,t).cross(p0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(To),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||m0.getNormalMatrix(e),r=this.coplanarPoint(To).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Fr,g0=new ve(.5,.5),Qs=new N;class yc{constructor(e=new fi,t=new fi,i=new fi,r=new fi,s=new fi,a=new fi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],h=s[3],u=s[4],l=s[5],d=s[6],p=s[7],g=s[8],M=s[9],m=s[10],f=s[11],y=s[12],b=s[13],x=s[14],T=s[15];if(r[0].setComponents(h-a,p-u,f-g,T-y).normalize(),r[1].setComponents(h+a,p+u,f+g,T+y).normalize(),r[2].setComponents(h+o,p+l,f+M,T+b).normalize(),r[3].setComponents(h-o,p-l,f-M,T-b).normalize(),i)r[4].setComponents(c,d,m,x).normalize(),r[5].setComponents(h-c,p-d,f-m,T-x).normalize();else if(r[4].setComponents(h-c,p-d,f-m,T-x).normalize(),t===Pn)r[5].setComponents(h+c,p+d,f+m,T+x).normalize();else if(t===La)r[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);const t=g0.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Qs.x=r.normal.x>0?e.max.x:e.min.x,Qs.y=r.normal.y>0?e.max.y:e.min.y,Qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class As extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ua=new N,Na=new N,du=new st,Zr=new vc,ea=new Fr,wo=new N,fu=new N;class v0 extends Mt{constructor(e=new pt,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ua.fromBufferAttribute(t,r-1),Na.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ua.distanceTo(Na);e.setAttribute("lineDistance",new tt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(r),ea.radius+=s,e.ray.intersectsSphere(ea)===!1)return;du.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(du);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=p,m=g-1;M<m;M+=h){const f=u.getX(M),y=u.getX(M+1),b=ta(this,e,Zr,c,f,y,M);b&&t.push(b)}if(this.isLineLoop){const M=u.getX(g-1),m=u.getX(p),f=ta(this,e,Zr,c,M,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=p,m=g-1;M<m;M+=h){const f=ta(this,e,Zr,c,M,M+1,M);f&&t.push(f)}if(this.isLineLoop){const M=ta(this,e,Zr,c,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ta(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Ua.fromBufferAttribute(o,r),Na.fromBufferAttribute(o,s),t.distanceSqToSegment(Ua,Na,wo,fu)>i)return;wo.applyMatrix4(n.matrixWorld);const h=e.ray.origin.distanceTo(wo);if(!(h<e.near||h>e.far))return{distance:h,point:fu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const pu=new N,mu=new N;class $a extends v0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)pu.fromBufferAttribute(t,r),mu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+pu.distanceTo(mu);e.setAttribute("lineDistance",new tt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gh extends Ot{constructor(e,t,i,r,s,a,o,c,h){super(e,t,i,r,s,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wh extends Ot{constructor(e,t,i=$i,r,s,a,o=rn,c=rn,h,u=us,l=1){if(u!==us&&u!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:l};super(d,r,s,a,o,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $h extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mc extends pt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],h=new N,u=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let l=0,d=3;l<=t;l++,d+=3){const p=i+l/t*r;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let l=1;l<=t;l++)s.push(l,l+1,0);this.setIndex(s),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zr extends pt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const h=this;r=Math.floor(r),s=Math.floor(s);const u=[],l=[],d=[],p=[];let g=0;const M=[],m=i/2;let f=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(p,2));function y(){const x=new N,T=new N;let w=0;const A=(t-e)/i;for(let L=0;L<=s;L++){const v=[],_=L/s,S=_*(t-e)+e;for(let P=0;P<=r;P++){const k=P/r,H=k*c+o,I=Math.sin(H),F=Math.cos(H);T.x=S*I,T.y=-_*i+m,T.z=S*F,l.push(T.x,T.y,T.z),x.set(I,A,F).normalize(),d.push(x.x,x.y,x.z),p.push(k,1-_),v.push(g++)}M.push(v)}for(let L=0;L<r;L++)for(let v=0;v<s;v++){const _=M[v][L],S=M[v+1][L],P=M[v+1][L+1],k=M[v][L+1];(e>0||v!==0)&&(u.push(_,S,k),w+=3),(t>0||v!==s-1)&&(u.push(S,P,k),w+=3)}h.addGroup(f,w,0),f+=w}function b(x){const T=g,w=new ve,A=new N;let L=0;const v=x===!0?e:t,_=x===!0?1:-1;for(let P=1;P<=r;P++)l.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;const S=g;for(let P=0;P<=r;P++){const H=P/r*c+o,I=Math.cos(H),F=Math.sin(H);A.x=v*F,A.y=m*_,A.z=v*I,l.push(A.x,A.y,A.z),d.push(0,_,0),w.x=I*.5+.5,w.y=F*.5*_+.5,p.push(w.x,w.y),g++}for(let P=0;P<r;P++){const k=T+P,H=S+P;x===!0?u.push(H,H+1,k):u.push(H+1,H,k),L+=3}h.addGroup(f,L,x===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xa extends pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),h(i),u(),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(s.slice(),3)),this.setAttribute("uv",new tt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new N,x=new N,T=new N;for(let w=0;w<t.length;w+=3)p(t[w+0],b),p(t[w+1],x),p(t[w+2],T),c(b,x,T,y)}function c(y,b,x,T){const w=T+1,A=[];for(let L=0;L<=w;L++){A[L]=[];const v=y.clone().lerp(x,L/w),_=b.clone().lerp(x,L/w),S=w-L;for(let P=0;P<=S;P++)P===0&&L===w?A[L][P]=v:A[L][P]=v.clone().lerp(_,P/S)}for(let L=0;L<w;L++)for(let v=0;v<2*(w-L)-1;v++){const _=Math.floor(v/2);v%2===0?(d(A[L][_+1]),d(A[L+1][_]),d(A[L][_])):(d(A[L][_+1]),d(A[L+1][_+1]),d(A[L+1][_]))}}function h(y){const b=new N;for(let x=0;x<s.length;x+=3)b.x=s[x+0],b.y=s[x+1],b.z=s[x+2],b.normalize().multiplyScalar(y),s[x+0]=b.x,s[x+1]=b.y,s[x+2]=b.z}function u(){const y=new N;for(let b=0;b<s.length;b+=3){y.x=s[b+0],y.y=s[b+1],y.z=s[b+2];const x=m(y)/2/Math.PI+.5,T=f(y)/Math.PI+.5;a.push(x,1-T)}g(),l()}function l(){for(let y=0;y<a.length;y+=6){const b=a[y+0],x=a[y+2],T=a[y+4],w=Math.max(b,x,T),A=Math.min(b,x,T);w>.9&&A<.1&&(b<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function p(y,b){const x=y*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function g(){const y=new N,b=new N,x=new N,T=new N,w=new ve,A=new ve,L=new ve;for(let v=0,_=0;v<s.length;v+=9,_+=6){y.set(s[v+0],s[v+1],s[v+2]),b.set(s[v+3],s[v+4],s[v+5]),x.set(s[v+6],s[v+7],s[v+8]),w.set(a[_+0],a[_+1]),A.set(a[_+2],a[_+3]),L.set(a[_+4],a[_+5]),T.copy(y).add(b).add(x).divideScalar(3);const S=m(T);M(w,_+0,y,S),M(A,_+2,b,S),M(L,_+4,x,S)}}function M(y,b,x,T){T<0&&y.x===1&&(a[b]=y.x-1),x.x===0&&x.z===0&&(a[b]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.vertices,e.indices,e.radius,e.details)}}const na=new N,ia=new N,Ao=new N,ra=new tn;class _0 extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Sr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,h=[0,0,0],u=["a","b","c"],l=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){a?(h[0]=a.getX(g),h[1]=a.getX(g+1),h[2]=a.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);const{a:M,b:m,c:f}=ra;if(M.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),f.fromBufferAttribute(o,h[2]),ra.getNormal(Ao),l[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,l[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,l[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let y=0;y<3;y++){const b=(y+1)%3,x=l[y],T=l[b],w=ra[u[y]],A=ra[u[b]],L=`${x}_${T}`,v=`${T}_${x}`;v in d&&d[v]?(Ao.dot(d[v].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(A.x,A.y,A.z)),d[v]=null):L in d||(d[L]={index0:h[y],index1:h[b],normal:Ao.clone()})}}for(const g in d)if(d[g]){const{index0:M,index1:m}=d[g];na.fromBufferAttribute(o,M),ia.fromBufferAttribute(o,m),p.push(na.x,na.y,na.z),p.push(ia.x,ia.y,ia.z)}this.setAttribute("position",new tt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,c=s-1,h;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),h=i[r]-a,h<0)o=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);const u=i[r],d=i[r+1]-u,p=(a-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new ve:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],a=[],o=new N,c=new st;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new N)}s[0]=new N,a[0]=new N;let h=Number.MAX_VALUE;const u=Math.abs(r[0].x),l=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=h&&(h=u,i.set(1,0,0)),l<=h&&(h=l,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ze(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ze(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class bc extends On{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),l=Math.sin(this.aRotation),d=c-this.aX,p=h-this.aY;c=d*u-p*l+this.aX,h=d*l+p*u+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class x0 extends bc{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Sc(){let n=0,e=0,t=0,i=0;function r(s,a,o,c){n=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,h){r(a,o,h*(o-s),h*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,h,u,l){let d=(a-s)/h-(o-s)/(h+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+l)+(c-o)/l;d*=u,p*=u,r(a,o,d,p)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const sa=new N,Ro=new Sc,Co=new Sc,Po=new Sc;class y0 extends On{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let h,u;this.closed||o>0?h=r[(o-1)%s]:(sa.subVectors(r[0],r[1]).add(r[0]),h=sa);const l=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(sa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=sa),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(l),p),M=Math.pow(l.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),Ro.initNonuniformCatmullRom(h.x,l.x,d.x,u.x,g,M,m),Co.initNonuniformCatmullRom(h.y,l.y,d.y,u.y,g,M,m),Po.initNonuniformCatmullRom(h.z,l.z,d.z,u.z,g,M,m)}else this.curveType==="catmullrom"&&(Ro.initCatmullRom(h.x,l.x,d.x,u.x,this.tension),Co.initCatmullRom(h.y,l.y,d.y,u.y,this.tension),Po.initCatmullRom(h.z,l.z,d.z,u.z,this.tension));return i.set(Ro.calc(c),Co.calc(c),Po.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gu(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,c=n*o;return(2*t-2*i+s+a)*c+(-3*t+3*i-2*s-a)*o+s*n+t}function M0(n,e){const t=1-n;return t*t*e}function b0(n,e){return 2*(1-n)*n*e}function S0(n,e){return n*n*e}function ns(n,e,t,i){return M0(n,e)+b0(n,t)+S0(n,i)}function E0(n,e){const t=1-n;return t*t*t*e}function T0(n,e){const t=1-n;return 3*t*t*n*e}function w0(n,e){return 3*(1-n)*n*n*e}function A0(n,e){return n*n*n*e}function is(n,e,t,i,r){return E0(n,e)+T0(n,t)+w0(n,i)+A0(n,r)}class Xh extends On{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(is(e,r.x,s.x,a.x,o.x),is(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class R0 extends On{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(is(e,r.x,s.x,a.x,o.x),is(e,r.y,s.y,a.y,o.y),is(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yh extends On{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class C0 extends On{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kh extends On{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(ns(e,r.x,s.x,a.x),ns(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class P0 extends On{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(ns(e,r.x,s.x,a.x),ns(e,r.y,s.y,a.y),ns(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qh extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],h=r[a],u=r[a>r.length-2?r.length-1:a+1],l=r[a>r.length-3?r.length-1:a+2];return i.set(gu(o,c.x,h.x,u.x,l.x),gu(o,c.y,h.y,u.y,l.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ve().fromArray(r))}return this}}var Ol=Object.freeze({__proto__:null,ArcCurve:x0,CatmullRomCurve3:y0,CubicBezierCurve:Xh,CubicBezierCurve3:R0,EllipseCurve:bc,LineCurve:Yh,LineCurve3:C0,QuadraticBezierCurve:Kh,QuadraticBezierCurve3:P0,SplineCurve:qh});class L0 extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){const u=c[h];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Ol[r.type]().fromJSON(r))}return this}}class vu extends L0{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Yh(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Kh(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Xh(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new qh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,c){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,i,r,s,a,o,c),this}absellipse(e,t,i,r,s,a,o,c){const h=new bc(e,t,i,r,s,a,o,c);if(this.curves.length>0){const l=h.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(h);const u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Zh extends vu{constructor(e){super(e),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new vu().fromJSON(r))}return this}}function D0(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=jh(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,h;if(i&&(s=F0(n,e,s,t)),n.length>80*t){o=1/0,c=1/0;let u=-1/0,l=-1/0;for(let d=t;d<r;d+=t){const p=n[d],g=n[d+1];p<o&&(o=p),g<c&&(c=g),p>u&&(u=p),g>l&&(l=g)}h=Math.max(u-o,l-c),h=h!==0?32767/h:0}return gs(s,a,t,o,c,h,0),a}function jh(n,e,t,i,r){let s;if(r===K0(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=_u(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=_u(a/i|0,n[a],n[a+1],s);return s&&Ir(s,s.next)&&(_s(s),s=s.next),s}function Yi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ir(t,t.next)||vt(t.prev,t,t.next)===0)){if(_s(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function gs(n,e,t,i,r,s,a){if(!n)return;!a&&s&&V0(n,i,r,s);let o=n;for(;n.prev!==n.next;){const c=n.prev,h=n.next;if(s?U0(n,i,r,s):I0(n)){e.push(c.i,n.i,h.i),_s(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=N0(Yi(n),e),gs(n,e,t,i,r,s,2)):a===2&&k0(n,e,t,i,r,s):gs(Yi(n),e,t,i,r,s,1);break}}}function I0(n){const e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,c=t.y,h=i.y,u=Math.min(r,s,a),l=Math.min(o,c,h),d=Math.max(r,s,a),p=Math.max(o,c,h);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=l&&g.y<=p&&Jr(r,o,s,c,a,h,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function U0(n,e,t,i){const r=n.prev,s=n,a=n.next;if(vt(r,s,a)>=0)return!1;const o=r.x,c=s.x,h=a.x,u=r.y,l=s.y,d=a.y,p=Math.min(o,c,h),g=Math.min(u,l,d),M=Math.max(o,c,h),m=Math.max(u,l,d),f=Bl(p,g,e,t,i),y=Bl(M,m,e,t,i);let b=n.prevZ,x=n.nextZ;for(;b&&b.z>=f&&x&&x.z<=y;){if(b.x>=p&&b.x<=M&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Jr(o,u,c,l,h,d,b.x,b.y)&&vt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=p&&x.x<=M&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&Jr(o,u,c,l,h,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=M&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Jr(o,u,c,l,h,d,b.x,b.y)&&vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=M&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&Jr(o,u,c,l,h,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function N0(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ir(i,r)&&Qh(i,t,t.next,r)&&vs(i,r)&&vs(r,i)&&(e.push(i.i,t.i,r.i),_s(t),_s(t.next),t=n=r),t=t.next}while(t!==n);return Yi(t)}function k0(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$0(a,o)){let c=ed(a,o);a=Yi(a,a.next),c=Yi(c,c.next),gs(a,e,t,i,r,s,0),gs(c,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function F0(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,c=s<a-1?e[s+1]*i:n.length,h=jh(n,o,c,i,!1);h===h.next&&(h.steiner=!0),r.push(W0(h))}r.sort(z0);for(let s=0;s<r.length;s++)t=O0(r[s],t);return t}function z0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function O0(n,e){const t=B0(n,e);if(!t)return e;const i=ed(t,n);return Yi(i,i.next),Yi(t,t.next)}function B0(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(Ir(n,t))return t;do{if(Ir(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const l=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=i&&l>s&&(s=l,a=t.x<t.next.x?t:t.next,l===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,h=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Jh(r<h?i:s,r,c,h,r<h?s:i,r,t.x,t.y)){const l=Math.abs(r-t.y)/(i-t.x);vs(t,n)&&(l<u||l===u&&(t.x>a.x||t.x===a.x&&H0(a,t)))&&(a=t,u=l)}t=t.next}while(t!==o);return a}function H0(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function V0(n,e,t,i){let r=n;do r.z===0&&(r.z=Bl(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,G0(r)}function G0(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Bl(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function W0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Jh(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Jr(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&Jh(n,e,t,i,r,s,a,o)}function $0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!X0(n,e)&&(vs(n,e)&&vs(e,n)&&Y0(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||Ir(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ir(n,e){return n.x===e.x&&n.y===e.y}function Qh(n,e,t,i){const r=oa(vt(n,e,t)),s=oa(vt(n,e,i)),a=oa(vt(t,i,n)),o=oa(vt(t,i,e));return!!(r!==s&&a!==o||r===0&&aa(n,t,e)||s===0&&aa(n,i,e)||a===0&&aa(t,n,i)||o===0&&aa(t,e,i))}function aa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function oa(n){return n>0?1:n<0?-1:0}function X0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vs(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function Y0(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ed(n,e){const t=Hl(n.i,n.x,n.y),i=Hl(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function _u(n,e,t,i){const r=Hl(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function _s(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K0(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class q0{static triangulate(e,t,i=2){return D0(e,t,i)}}class _r{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return _r.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];xu(e),yu(i,e);let a=e.length;t.forEach(xu);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,yu(i,t[c]);const o=q0.triangulate(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function xu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function yu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ec extends pt{constructor(e=new Zh([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){const h=e[o];a(h)}this.setAttribute("position",new tt(r,3)),this.setAttribute("uv",new tt(s,2)),this.computeVertexNormals();function a(o){const c=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Z0;let b,x=!1,T,w,A,L;f&&(b=f.getSpacedPoints(u),x=!0,d=!1,T=f.computeFrenetFrames(u,!1),w=new N,A=new N,L=new N),d||(m=0,p=0,g=0,M=0);const v=o.extractPoints(h);let _=v.shape;const S=v.holes;if(!_r.isClockWise(_)){_=_.reverse();for(let ie=0,re=S.length;ie<re;ie++){const Z=S[ie];_r.isClockWise(Z)&&(S[ie]=Z.reverse())}}function k(ie){const Z=10000000000000001e-36;let se=ie[0];for(let ce=1;ce<=ie.length;ce++){const Y=ce%ie.length,oe=ie[Y],Ne=oe.x-se.x,Fe=oe.y-se.y,C=Ne*Ne+Fe*Fe,E=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(se.x),Math.abs(se.y)),W=Z*E*E;if(C<=W){ie.splice(Y,1),ce--;continue}se=oe}}k(_),S.forEach(k);const H=S.length,I=_;for(let ie=0;ie<H;ie++){const re=S[ie];_=_.concat(re)}function F(ie,re,Z){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(re,Z)}const X=_.length;function z(ie,re,Z){let se,ce,Y;const oe=ie.x-re.x,Ne=ie.y-re.y,Fe=Z.x-ie.x,C=Z.y-ie.y,E=oe*oe+Ne*Ne,W=oe*C-Ne*Fe;if(Math.abs(W)>Number.EPSILON){const J=Math.sqrt(E),he=Math.sqrt(Fe*Fe+C*C),te=re.x-Ne/J,Ue=re.y+oe/J,ge=Z.x-C/he,Ce=Z.y+Fe/he,Le=((ge-te)*C-(Ce-Ue)*Fe)/(oe*C-Ne*Fe);se=te+oe*Le-ie.x,ce=Ue+Ne*Le-ie.y;const me=se*se+ce*ce;if(me<=2)return new ve(se,ce);Y=Math.sqrt(me/2)}else{let J=!1;oe>Number.EPSILON?Fe>Number.EPSILON&&(J=!0):oe<-Number.EPSILON?Fe<-Number.EPSILON&&(J=!0):Math.sign(Ne)===Math.sign(C)&&(J=!0),J?(se=-Ne,ce=oe,Y=Math.sqrt(E)):(se=oe,ce=Ne,Y=Math.sqrt(E/2))}return new ve(se/Y,ce/Y)}const ee=[];for(let ie=0,re=I.length,Z=re-1,se=ie+1;ie<re;ie++,Z++,se++)Z===re&&(Z=0),se===re&&(se=0),ee[ie]=z(I[ie],I[Z],I[se]);const le=[];let ue,ne=ee.concat();for(let ie=0,re=H;ie<re;ie++){const Z=S[ie];ue=[];for(let se=0,ce=Z.length,Y=ce-1,oe=se+1;se<ce;se++,Y++,oe++)Y===ce&&(Y=0),oe===ce&&(oe=0),ue[se]=z(Z[se],Z[Y],Z[oe]);le.push(ue),ne=ne.concat(ue)}let pe;if(m===0)pe=_r.triangulateShape(I,S);else{const ie=[],re=[];for(let Z=0;Z<m;Z++){const se=Z/m,ce=p*Math.cos(se*Math.PI/2),Y=g*Math.sin(se*Math.PI/2)+M;for(let oe=0,Ne=I.length;oe<Ne;oe++){const Fe=F(I[oe],ee[oe],Y);Me(Fe.x,Fe.y,-ce),se===0&&ie.push(Fe)}for(let oe=0,Ne=H;oe<Ne;oe++){const Fe=S[oe];ue=le[oe];const C=[];for(let E=0,W=Fe.length;E<W;E++){const J=F(Fe[E],ue[E],Y);Me(J.x,J.y,-ce),se===0&&C.push(J)}se===0&&re.push(C)}}pe=_r.triangulateShape(ie,re)}const Pe=pe.length,fe=g+M;for(let ie=0;ie<X;ie++){const re=d?F(_[ie],ne[ie],fe):_[ie];x?(A.copy(T.normals[0]).multiplyScalar(re.x),w.copy(T.binormals[0]).multiplyScalar(re.y),L.copy(b[0]).add(A).add(w),Me(L.x,L.y,L.z)):Me(re.x,re.y,0)}for(let ie=1;ie<=u;ie++)for(let re=0;re<X;re++){const Z=d?F(_[re],ne[re],fe):_[re];x?(A.copy(T.normals[ie]).multiplyScalar(Z.x),w.copy(T.binormals[ie]).multiplyScalar(Z.y),L.copy(b[ie]).add(A).add(w),Me(L.x,L.y,L.z)):Me(Z.x,Z.y,l/u*ie)}for(let ie=m-1;ie>=0;ie--){const re=ie/m,Z=p*Math.cos(re*Math.PI/2),se=g*Math.sin(re*Math.PI/2)+M;for(let ce=0,Y=I.length;ce<Y;ce++){const oe=F(I[ce],ee[ce],se);Me(oe.x,oe.y,l+Z)}for(let ce=0,Y=S.length;ce<Y;ce++){const oe=S[ce];ue=le[ce];for(let Ne=0,Fe=oe.length;Ne<Fe;Ne++){const C=F(oe[Ne],ue[Ne],se);x?Me(C.x,C.y+b[u-1].y,b[u-1].x+Z):Me(C.x,C.y,l+Z)}}}K(),q();function K(){const ie=r.length/3;if(d){let re=0,Z=X*re;for(let se=0;se<Pe;se++){const ce=pe[se];ye(ce[2]+Z,ce[1]+Z,ce[0]+Z)}re=u+m*2,Z=X*re;for(let se=0;se<Pe;se++){const ce=pe[se];ye(ce[0]+Z,ce[1]+Z,ce[2]+Z)}}else{for(let re=0;re<Pe;re++){const Z=pe[re];ye(Z[2],Z[1],Z[0])}for(let re=0;re<Pe;re++){const Z=pe[re];ye(Z[0]+X*u,Z[1]+X*u,Z[2]+X*u)}}i.addGroup(ie,r.length/3-ie,0)}function q(){const ie=r.length/3;let re=0;de(I,re),re+=I.length;for(let Z=0,se=S.length;Z<se;Z++){const ce=S[Z];de(ce,re),re+=ce.length}i.addGroup(ie,r.length/3-ie,1)}function de(ie,re){let Z=ie.length;for(;--Z>=0;){const se=Z;let ce=Z-1;ce<0&&(ce=ie.length-1);for(let Y=0,oe=u+m*2;Y<oe;Y++){const Ne=X*Y,Fe=X*(Y+1),C=re+se+Ne,E=re+ce+Ne,W=re+ce+Fe,J=re+se+Fe;Re(C,E,W,J)}}}function Me(ie,re,Z){c.push(ie),c.push(re),c.push(Z)}function ye(ie,re,Z){De(ie),De(re),De(Z);const se=r.length/3,ce=y.generateTopUV(i,r,se-3,se-2,se-1);D(ce[0]),D(ce[1]),D(ce[2])}function Re(ie,re,Z,se){De(ie),De(re),De(se),De(re),De(Z),De(se);const ce=r.length/3,Y=y.generateSideWallUV(i,r,ce-6,ce-3,ce-2,ce-1);D(Y[0]),D(Y[1]),D(Y[3]),D(Y[1]),D(Y[2]),D(Y[3])}function De(ie){r.push(c[ie*3+0]),r.push(c[ie*3+1]),r.push(c[ie*3+2])}function D(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return j0(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ol[r.type]().fromJSON(r)),new Ec(i,e.options)}}const Z0={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],h=e[r*3],u=e[r*3+1];return[new ve(s,a),new ve(o,c),new ve(h,u)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],h=e[i*3],u=e[i*3+1],l=e[i*3+2],d=e[r*3],p=e[r*3+1],g=e[r*3+2],M=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new ve(a,1-c),new ve(h,1-l),new ve(d,1-g),new ve(M,1-f)]:[new ve(o,1-c),new ve(u,1-l),new ve(p,1-g),new ve(m,1-f)]}};function j0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Tc extends Xa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tc(e.radius,e.detail)}}class wc extends pt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ze(r,0,Math.PI*2);const s=[],a=[],o=[],c=[],h=[],u=1/t,l=new N,d=new ve,p=new N,g=new N,M=new N;let m=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,M.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(M.x,M.y,M.z);break;default:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),c.push(p.x,p.y,p.z),M.copy(g)}for(let y=0;y<=t;y++){const b=i+y*u*r,x=Math.sin(b),T=Math.cos(b);for(let w=0;w<=e.length-1;w++){l.x=e[w].x*x,l.y=e[w].y,l.z=e[w].x*T,a.push(l.x,l.y,l.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);const A=c[3*w+0]*x,L=c[3*w+1],v=c[3*w+0]*T;h.push(A,L,v)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){const x=b+y*e.length,T=x,w=x+e.length,A=x+e.length+1,L=x+1;s.push(T,w,L),s.push(A,L,w)}this.setIndex(s),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.points,e.segments,e.phiStart,e.phiLength)}}class Rs extends Xa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rs(e.radius,e.detail)}}class Cs extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),h=o+1,u=c+1,l=e/o,d=t/c,p=[],g=[],M=[],m=[];for(let f=0;f<u;f++){const y=f*d-a;for(let b=0;b<h;b++){const x=b*l-s;g.push(x,-y,0),M.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){const b=y+h*f,x=y+h*(f+1),T=y+1+h*(f+1),w=y+1+h*f;p.push(b,x,w),p.push(x,T,w)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.widthSegments,e.heightSegments)}}class sn extends pt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],h=[],u=[];let l=e;const d=(t-e)/r,p=new N,g=new ve;for(let M=0;M<=r;M++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=l*Math.cos(f),p.y=l*Math.sin(f),c.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}l+=d}for(let M=0;M<r;M++){const m=M*(i+1);for(let f=0;f<i;f++){const y=f+m,b=y,x=y+i+1,T=y+i+2,w=y+1;o.push(b,x,w),o.push(x,T,w)}}this.setIndex(o),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ya extends pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let h=0;const u=[],l=new N,d=new N,p=[],g=[],M=[],m=[];for(let f=0;f<=i;f++){const y=[],b=f/i;let x=0;f===0&&a===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const w=T/t;l.x=-e*Math.cos(r+w*s)*Math.sin(a+b*o),l.y=e*Math.cos(a+b*o),l.z=e*Math.sin(r+w*s)*Math.sin(a+b*o),g.push(l.x,l.y,l.z),d.copy(l).normalize(),M.push(d.x,d.y,d.z),m.push(w+x,1-b),y.push(h++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){const b=u[f][y+1],x=u[f][y],T=u[f+1][y],w=u[f+1][y+1];(f!==0||a>0)&&p.push(b,x,w),(f!==i-1||c<Math.PI)&&p.push(x,T,w)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ac extends pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],c=[],h=[],u=new N,l=new N,d=new N;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const M=g/r*s,m=p/i*Math.PI*2;l.x=(e+t*Math.cos(m))*Math.cos(M),l.y=(e+t*Math.cos(m))*Math.sin(M),l.z=t*Math.sin(m),o.push(l.x,l.y,l.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),d.subVectors(l,u).normalize(),c.push(d.x,d.y,d.z),h.push(g/r),h.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const M=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,y=(r+1)*p+g;a.push(M,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class xs extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class J0 extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Q0 extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class td extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class em extends td{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Lo=new st,Mu=new N,bu=new N;class tm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mu),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),Lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ka extends Oh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nm extends tm{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class im extends td{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new nm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rm extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Su=new st;class sm{constructor(e,t,i=0,r=1/0){this.ray=new vc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new _c,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Su.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(e,t=!0,i=[]){return Vl(e,this,i,t),i.sort(Eu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Vl(e[r],this,i,t);return i.sort(Eu),i}}function Eu(n,e){return n.distance-e.distance}function Vl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)Vl(s[a],e,t,!0)}}function Tu(n,e,t,i){const r=am(i);switch(t){case Rh:return n*e;case hc:return n*e/r.components*r.byteLength;case dc:return n*e/r.components*r.byteLength;case Ph:return n*e*2/r.components*r.byteLength;case fc:return n*e*2/r.components*r.byteLength;case Ch:return n*e*3/r.components*r.byteLength;case pn:return n*e*4/r.components*r.byteLength;case pc:return n*e*4/r.components*r.byteLength;case _a:case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ya:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:case dl:return Math.max(n,16)*Math.max(e,8)/4;case cl:case hl:return Math.max(n,8)*Math.max(e,8)/2;case fl:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Il:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nl:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(n){switch(n){case kn:case Eh:return{byteLength:1,components:1};case ls:case Th:case Ts:return{byteLength:2,components:1};case cc:case uc:return{byteLength:2,components:4};case $i:case lc:case Tn:return{byteLength:4,components:1};case wh:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function nd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function om(n){const e=new WeakMap;function t(o,c){const h=o.array,u=o.usage,l=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:l}}function i(o,c,h){const u=c.array,l=c.updateRanges;if(n.bindBuffer(h,o),l.length===0)n.bufferSubData(h,0,u);else{l.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<l.length;p++){const g=l[d],M=l[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,l[d]=M)}l.length=d+1;for(let p=0,g=l.length;p<g;p++){const M=l[p];n.bufferSubData(h,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:s,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,ag=`struct PhysicalMaterial {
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
}`,og=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,Nv=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,zv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:um,alphamap_pars_fragment:hm,alphatest_fragment:dm,alphatest_pars_fragment:fm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:vm,begin_vertex:_m,beginnormal_vertex:xm,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:wm,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Pm,common:Lm,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:km,emissivemap_pars_fragment:Fm,colorspace_fragment:zm,colorspace_pars_fragment:Om,envmap_fragment:Bm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Vm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:eg,envmap_vertex:Wm,fog_vertex:$m,fog_pars_vertex:Xm,fog_fragment:Ym,fog_pars_fragment:Km,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Zm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Jm,lights_pars_begin:Qm,lights_toon_fragment:tg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:rg,lights_physical_fragment:sg,lights_physical_pars_fragment:ag,lights_fragment_begin:og,lights_fragment_maps:lg,lights_fragment_end:cg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:fg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:vg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:xg,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:Eg,normal_fragment_begin:Tg,normal_fragment_maps:wg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Ug,opaque_fragment:Ng,packing:kg,premultiplied_alpha_fragment:Fg,project_vertex:zg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:$g,shadowmask_pars_fragment:Xg,skinbase_vertex:Yg,skinning_pars_vertex:Kg,skinning_vertex:qg,skinnormal_vertex:Zg,specularmap_fragment:jg,specularmap_pars_fragment:Jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:ev,transmission_fragment:tv,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:rv,uv_vertex:sv,worldpos_vertex:av,background_vert:ov,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:uv,cube_vert:hv,cube_frag:dv,depth_vert:fv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:vv,equirect_frag:_v,linedashed_vert:xv,linedashed_frag:yv,meshbasic_vert:Mv,meshbasic_frag:bv,meshlambert_vert:Sv,meshlambert_frag:Ev,meshmatcap_vert:Tv,meshmatcap_frag:wv,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Lv,meshphysical_frag:Dv,meshtoon_vert:Iv,meshtoon_frag:Uv,points_vert:Nv,points_frag:kv,shadow_vert:Fv,shadow_frag:zv,sprite_vert:Ov,sprite_frag:Bv},we={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Rn={basic:{uniforms:Gt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Gt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ke(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Gt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Gt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Gt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ke(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Gt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Gt([we.points,we.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Gt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Gt([we.common,we.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Gt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Gt([we.sprite,we.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Gt([we.common,we.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Gt([we.lights,we.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Rn.physical={uniforms:Gt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const la={r:0,b:0,g:0},Ii=new Fn,Hv=new st;function Vv(n,e,t,i,r,s,a){const o=new Ke(0);let c=s===!0?0:1,h,u,l=null,d=0,p=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function M(b){let x=!1;const T=g(b);T===null?f(o,c):T&&T.isColor&&(f(T,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Wa)?(u===void 0&&(u=new lt(new nn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Dr(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ii.copy(x.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(Ii)),u.material.toneMapped=it.getTransfer(T.colorSpace)!==ot,(l!==T||d!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,l=T,d=T.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new lt(new Cs(2,2),new zn({name:"BackgroundMaterial",uniforms:Dr(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=it.getTransfer(T.colorSpace)!==ot,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(l!==T||d!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,l=T,d=T.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function f(b,x){b.getRGB(la,zh(n)),i.buffers.color.setClear(la.r,la.g,la.b,x,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),c=x,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:M,addToRenderList:m,dispose:y}}function Gv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(_,S,P,k,H){let I=!1;const F=l(k,P,S);s!==F&&(s=F,h(s.object)),I=p(_,k,P,H),I&&g(_,k,P,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(_,S,P,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function h(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function l(_,S,P){const k=P.wireframe===!0;let H=i[_.id];H===void 0&&(H={},i[_.id]=H);let I=H[S.id];I===void 0&&(I={},H[S.id]=I);let F=I[k];return F===void 0&&(F=d(c()),I[k]=F),F}function d(_){const S=[],P=[],k=[];for(let H=0;H<t;H++)S[H]=0,P[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:P,attributeDivisors:k,object:_,attributes:{},index:null}}function p(_,S,P,k){const H=s.attributes,I=S.attributes;let F=0;const X=P.getAttributes();for(const z in X)if(X[z].location>=0){const le=H[z];let ue=I[z];if(ue===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor)),le===void 0||le.attribute!==ue||ue&&le.data!==ue.data)return!0;F++}return s.attributesNum!==F||s.index!==k}function g(_,S,P,k){const H={},I=S.attributes;let F=0;const X=P.getAttributes();for(const z in X)if(X[z].location>=0){let le=I[z];le===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(le=_.instanceColor));const ue={};ue.attribute=le,le&&le.data&&(ue.data=le.data),H[z]=ue,F++}s.attributes=H,s.attributesNum=F,s.index=k}function M(){const _=s.newAttributes;for(let S=0,P=_.length;S<P;S++)_[S]=0}function m(_){f(_,0)}function f(_,S){const P=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;P[_]=1,k[_]===0&&(n.enableVertexAttribArray(_),k[_]=1),H[_]!==S&&(n.vertexAttribDivisor(_,S),H[_]=S)}function y(){const _=s.newAttributes,S=s.enabledAttributes;for(let P=0,k=S.length;P<k;P++)S[P]!==_[P]&&(n.disableVertexAttribArray(P),S[P]=0)}function b(_,S,P,k,H,I,F){F===!0?n.vertexAttribIPointer(_,S,P,H,I):n.vertexAttribPointer(_,S,P,k,H,I)}function x(_,S,P,k){M();const H=k.attributes,I=P.getAttributes(),F=S.defaultAttributeValues;for(const X in I){const z=I[X];if(z.location>=0){let ee=H[X];if(ee===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){const le=ee.normalized,ue=ee.itemSize,ne=e.get(ee);if(ne===void 0)continue;const pe=ne.buffer,Pe=ne.type,fe=ne.bytesPerElement,K=Pe===n.INT||Pe===n.UNSIGNED_INT||ee.gpuType===lc;if(ee.isInterleavedBufferAttribute){const q=ee.data,de=q.stride,Me=ee.offset;if(q.isInstancedInterleavedBuffer){for(let ye=0;ye<z.locationSize;ye++)f(z.location+ye,q.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ye=0;ye<z.locationSize;ye++)m(z.location+ye);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let ye=0;ye<z.locationSize;ye++)b(z.location+ye,ue/z.locationSize,Pe,le,de*fe,(Me+ue/z.locationSize*ye)*fe,K)}else{if(ee.isInstancedBufferAttribute){for(let q=0;q<z.locationSize;q++)f(z.location+q,ee.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let q=0;q<z.locationSize;q++)m(z.location+q);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let q=0;q<z.locationSize;q++)b(z.location+q,ue/z.locationSize,Pe,le,ue*fe,ue/z.locationSize*q*fe,K)}}else if(F!==void 0){const le=F[X];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(z.location,le);break;case 3:n.vertexAttrib3fv(z.location,le);break;case 4:n.vertexAttrib4fv(z.location,le);break;default:n.vertexAttrib1fv(z.location,le)}}}}y()}function T(){L();for(const _ in i){const S=i[_];for(const P in S){const k=S[P];for(const H in k)u(k[H].object),delete k[H];delete S[P]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const S=i[_.id];for(const P in S){const k=S[P];for(const H in k)u(k[H].object),delete k[H];delete S[P]}delete i[_.id]}function A(_){for(const S in i){const P=i[S];if(P[_.id]===void 0)continue;const k=P[_.id];for(const H in k)u(k[H].object),delete k[H];delete P[_.id]}}function L(){v(),a=!0,s!==r&&(s=r,h(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function Wv(n,e,t){let i;function r(h){i=h}function s(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function a(h,u,l){l!==0&&(n.drawArraysInstanced(i,h,u,l),t.update(u,i,l))}function o(h,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,l);let p=0;for(let g=0;g<l;g++)p+=u[g];t.update(p,i,1)}function c(h,u,l,d){if(l===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)a(h[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,u,0,d,0,l);let g=0;for(let M=0;M<l;M++)g+=u[M]*d[M];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function $v(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==pn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Tn&&!L)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const l=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function Xv(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new fi,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){const p=l.length!==0||d||i!==0||r;return r=d,i=l.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,d){t=u(l,d,0)},this.setState=function(l,d,p){const g=l.clippingPlanes,M=l.clipIntersection,m=l.clipShadows,f=n.get(l);if(!r||g===null||g.length===0||s&&!m)s?u(null):h();else{const y=s?0:i,b=y*4;let x=f.clippingState||null;c.value=x,x=u(g,d,b,p);for(let T=0;T!==b;++T)x[T]=t[T];f.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(l,d,p,g){const M=l!==null?l.length:0;let m=null;if(M!==0){if(m=c.value,g!==!0||m===null){const f=p+M*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,x=p;b!==M;++b,x+=4)a.copy(l[b]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function Yv(n){let e=new WeakMap;function t(a,o){return o===Ca?a.mapping=Cr:o===al&&(a.mapping=Pr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ca||o===al)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new c0(c.height);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const xr=4,wu=[.125,.215,.35,.446,.526,.582],Bi=20,Do=new Ka,Au=new Ke;let Io=null,Uo=0,No=0,ko=!1;const zi=(1+Math.sqrt(5))/2,mr=1/zi,Ru=[new N(-zi,mr,0),new N(zi,mr,0),new N(-mr,0,zi),new N(mr,0,zi),new N(0,zi,-mr),new N(0,zi,mr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Kv=new N;class Gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Kv}=s;Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Io,Uo,No),this._renderer.xr.enabled=ko,e.scissorTest=!1,ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cr||e.mapping===Pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ts,format:pn,colorSpace:Lr,depthBuffer:!1},r=Cu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qv(s)),this._blurMaterial=Zv(s,e,t)}return r}_compileMaterial(e){const t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,i,r,s){const c=new Kt(90,1,t,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,p=l.toneMapping;l.getClearColor(Au),l.toneMapping=xi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));const M=new zt({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),m=new lt(new nn,M);let f=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,f=!0):(M.color.copy(Au),f=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(c.up.set(0,h[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[b],s.y,s.z)):x===1?(c.up.set(0,0,h[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[b],s.z)):(c.up.set(0,h[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[b]));const T=this._cubeSize;ca(r,x*T,b>2?T:0,T,T),l.setRenderTarget(r),f&&l.render(m,c),l.render(e,c)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=p,l.autoClear=d,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Cr||e.mapping===Pr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;ca(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Do)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ru[(r-s-1)%Ru.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,l=new lt(this._lodPlanes[r],h),d=h.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),M=s/g,m=isFinite(s)?1+Math.floor(u*M):Bi;m>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const f=[];let y=0;for(let A=0;A<Bi;++A){const L=A/M,v=Math.exp(-L*L/2);f.push(v),A===0?y+=v:A<m&&(y+=2*v)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const x=this._sizeLods[r],T=3*x*(r>b-xr?r-b+xr:0),w=4*(this._cubeSize-x);ca(t,T,w,3*x,2*x),c.setRenderTarget(t),c.render(l,Do)}}function qv(n){const e=[],t=[],i=[];let r=n;const s=n-xr+1+wu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-xr?c=wu[a-n+xr-1]:a===0&&(c=0),i.push(c);const h=1/(o-2),u=-h,l=1+h,d=[u,u,l,u,l,l,u,u,l,l,u,l],p=6,g=6,M=3,m=2,f=1,y=new Float32Array(M*g*p),b=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,L=w>2?0:-1,v=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(v,M*g*w),b.set(d,m*g*w);const _=[w,w,w,w,w,w];x.set(_,f*g*w)}const T=new pt;T.setAttribute("position",new Pt(y,M)),T.setAttribute("uv",new Pt(b,m)),T.setAttribute("faceIndex",new Pt(x,f)),e.push(T),r>xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Cu(n,e,t){const i=new Xi(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Zv(n,e,t){const i=new Float32Array(Bi),r=new N(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Pu(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Lu(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function jv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,h=c===Ca||c===al,u=c===Cr||c===Pr;if(h||u){let l=e.get(o);const d=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Gl(n)),l=h?t.fromEquirectangular(o,l):t.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),l.texture;if(l!==void 0)return l.texture;{const p=o.image;return h&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Gl(n)),l=h?t.fromEquirectangular(o):t.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),o.addEventListener("dispose",s),l.texture):null}}}return o}function r(o){let c=0;const h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function s(o){const c=o.target;c.removeEventListener("dispose",s);const h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Jv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ps("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Qv(n,e,t,i){const r={},s=new WeakMap;function a(l){const d=l.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(l,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(l){const d=l.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function h(l){const d=[],p=l.index,g=l.attributes.position;let M=0;if(p!==null){const y=p.array;M=p.version;for(let b=0,x=y.length;b<x;b+=3){const T=y[b+0],w=y[b+1],A=y[b+2];d.push(T,w,w,A,A,T)}}else if(g!==void 0){const y=g.array;M=g.version;for(let b=0,x=y.length/3-1;b<x;b+=3){const T=b+0,w=b+1,A=b+2;d.push(T,w,w,A,A,T)}}else return;const m=new(Ih(d)?Fh:kh)(d,1);m.version=M;const f=s.get(l);f&&e.remove(f),s.set(l,m)}function u(l){const d=s.get(l);if(d){const p=l.index;p!==null&&d.version<p.version&&h(l)}else h(l);return s.get(l)}return{get:o,update:c,getWireframeAttribute:u}}function e1(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*a),t.update(p,i,1)}function h(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*a,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function l(d,p,g,M){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/a,p[f],M[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,M,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*M[y];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=l}function t1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function n1(n,e,t){const i=new WeakMap,r=new ft;function s(a,o,c){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==l){let _=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var p=_;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),M===!0&&(x=2),m===!0&&(x=3);let T=o.attributes.position.count*x,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*w*4*l),L=new Uh(A,T,w,l);L.type=Tn,L.needsUpdate=!0;const v=x*4;for(let S=0;S<l;S++){const P=f[S],k=y[S],H=b[S],I=T*w*4*S;for(let F=0;F<P.count;F++){const X=F*v;g===!0&&(r.fromBufferAttribute(P,F),A[I+X+0]=r.x,A[I+X+1]=r.y,A[I+X+2]=r.z,A[I+X+3]=0),M===!0&&(r.fromBufferAttribute(k,F),A[I+X+4]=r.x,A[I+X+5]=r.y,A[I+X+6]=r.z,A[I+X+7]=0),m===!0&&(r.fromBufferAttribute(H,F),A[I+X+8]=r.x,A[I+X+9]=r.y,A[I+X+10]=r.z,A[I+X+11]=H.itemSize===4?r.w:1)}}d={count:l,texture:L,size:new ve(T,w)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const M=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",M),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function i1(n,e,t,i){let r=new WeakMap;function s(c){const h=i.render.frame,u=c.geometry,l=e.get(c,u);if(r.get(l)!==h&&(e.update(l),r.set(l,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return l}function a(){r=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}const id=new Ot,Du=new Wh(1,1),rd=new Uh,sd=new Xp,ad=new Bh,Iu=[],Uu=[],Nu=new Float32Array(16),ku=new Float32Array(9),Fu=new Float32Array(4);function Or(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Iu[r];if(s===void 0&&(s=new Float32Array(r),Iu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=Uu[e];t===void 0&&(t=new Int32Array(e),Uu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function s1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function a1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function l1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(wt(t,i))return;Fu.set(i),n.uniformMatrix2fv(this.addr,!1,Fu),At(t,i)}}function c1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(wt(t,i))return;ku.set(i),n.uniformMatrix3fv(this.addr,!1,ku),At(t,i)}}function u1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(wt(t,i))return;Nu.set(i),n.uniformMatrix4fv(this.addr,!1,Nu),At(t,i)}}function h1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function f1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function p1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function m1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function v1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function _1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function x1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Du.compareFunction=Dh,s=Du):s=id,t.setTexture2D(e||s,r)}function y1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sd,r)}function M1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ad,r)}function b1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||rd,r)}function S1(n){switch(n){case 5126:return r1;case 35664:return s1;case 35665:return a1;case 35666:return o1;case 35674:return l1;case 35675:return c1;case 35676:return u1;case 5124:case 35670:return h1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return v1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}function E1(n,e){n.uniform1fv(this.addr,e)}function T1(n,e){const t=Or(e,this.size,2);n.uniform2fv(this.addr,t)}function w1(n,e){const t=Or(e,this.size,3);n.uniform3fv(this.addr,t)}function A1(n,e){const t=Or(e,this.size,4);n.uniform4fv(this.addr,t)}function R1(n,e){const t=Or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function C1(n,e){const t=Or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P1(n,e){const t=Or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L1(n,e){n.uniform1iv(this.addr,e)}function D1(n,e){n.uniform2iv(this.addr,e)}function I1(n,e){n.uniform3iv(this.addr,e)}function U1(n,e){n.uniform4iv(this.addr,e)}function N1(n,e){n.uniform1uiv(this.addr,e)}function k1(n,e){n.uniform2uiv(this.addr,e)}function F1(n,e){n.uniform3uiv(this.addr,e)}function z1(n,e){n.uniform4uiv(this.addr,e)}function O1(n,e,t){const i=this.cache,r=e.length,s=qa(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||id,s[a])}function B1(n,e,t){const i=this.cache,r=e.length,s=qa(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||sd,s[a])}function H1(n,e,t){const i=this.cache,r=e.length,s=qa(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ad,s[a])}function V1(n,e,t){const i=this.cache,r=e.length,s=qa(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||rd,s[a])}function G1(n){switch(n){case 5126:return E1;case 35664:return T1;case 35665:return w1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return I1;case 35669:case 35673:return U1;case 5125:return N1;case 36294:return k1;case 36295:return F1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}class W1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=S1(t.type)}}class $1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G1(t.type)}}class X1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function zu(n,e){n.seq.push(e),n.map[e.id]=e}function Y1(n,e,t){const i=n.name,r=i.length;for(Fo.lastIndex=0;;){const s=Fo.exec(i),a=Fo.lastIndex;let o=s[1];const c=s[2]==="]",h=s[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===r){zu(t,h===void 0?new W1(o,n,e):new $1(o,n,e));break}else{let l=t.map[o];l===void 0&&(l=new X1(o),zu(t,l)),t=l}}}class ba{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Y1(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Ou(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const K1=37297;let q1=0;function Z1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Bu=new Ye;function j1(n){it._getMatrix(Bu,it.workingColorSpace,n);const e=`mat3( ${Bu.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Z1(n.getShaderSource(e),o)}else return s}function J1(n,e){const t=j1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Q1(n,e){let t;switch(e){case ap:t="Linear";break;case op:t="Reinhard";break;case lp:t="Cineon";break;case cp:t="ACESFilmic";break;case hp:t="AgX";break;case bh:t="Neutral";break;case up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ua=new N;function e_(){it.getLuminanceCoefficients(ua);const n=ua.x.toFixed(4),e=ua.y.toFixed(4),t=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function n_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Qr(n){return n!==""}function Vu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(n){return n.replace(r_,a_)}const s_=new Map;function a_(n,e){let t=qe[e];if(t===void 0){const i=s_.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wl(t)}const o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(n){return n.replace(o_,l_)}function l_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $u(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function c_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function u_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Pr:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pr&&(e="ENVMAP_MODE_REFRACTION"),e}function d_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mh:e="ENVMAP_BLENDING_MULTIPLY";break;case rp:e="ENVMAP_BLENDING_MIX";break;case sp:e="ENVMAP_BLENDING_ADD";break}return e}function f_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function p_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=c_(t),h=u_(t),u=h_(t),l=d_(t),d=f_(t),p=t_(t),g=n_(s),M=r.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),f.length>0&&(f+=`
`)):(m=[$u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),f=[$u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?qe.tonemapping_pars_fragment:"",t.toneMapping!==xi?Q1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,J1("linearToOutputTexel",t.outputColorSpace),e_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),a=Wl(a),a=Vu(a,t),a=Gu(a,t),o=Wl(o),o=Vu(o,t),o=Gu(o,t),a=Wu(a),o=Wu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=y+m+a,x=y+f+o,T=Ou(r,r.VERTEX_SHADER,b),w=Ou(r,r.FRAGMENT_SHADER,x);r.attachShader(M,T),r.attachShader(M,w),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function A(S){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(M)||"",k=r.getShaderInfoLog(T)||"",H=r.getShaderInfoLog(w)||"",I=P.trim(),F=k.trim(),X=H.trim();let z=!0,ee=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,T,w);else{const le=Hu(r,T,"vertex"),ue=Hu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+le+`
`+ue)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||X==="")&&(ee=!1);ee&&(S.diagnostics={runnable:z,programLog:I,vertexShader:{log:F,prefix:m},fragmentShader:{log:X,prefix:f}})}r.deleteShader(T),r.deleteShader(w),L=new ba(r,M),v=i_(r,M)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(M,K1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q1++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=T,this.fragmentShader=w,this}let m_=0;class g_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new v_(e),t.set(e,i)),i}}class v_{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}}function __(n,e,t,i,r,s,a){const o=new _c,c=new g_,h=new Set,u=[],l=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(v){return h.add(v),v===0?"uv":`uv${v}`}function m(v,_,S,P,k){const H=P.fog,I=k.geometry,F=v.isMeshStandardMaterial?P.environment:null,X=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),z=X&&X.mapping===Wa?X.image.height:null,ee=g[v.type];v.precision!==null&&(p=r.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const le=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ue=le!==void 0?le.length:0;let ne=0;I.morphAttributes.position!==void 0&&(ne=1),I.morphAttributes.normal!==void 0&&(ne=2),I.morphAttributes.color!==void 0&&(ne=3);let pe,Pe,fe,K;if(ee){const Xe=Rn[ee];pe=Xe.vertexShader,Pe=Xe.fragmentShader}else pe=v.vertexShader,Pe=v.fragmentShader,c.update(v),fe=c.getVertexShaderID(v),K=c.getFragmentShaderID(v);const q=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Me=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,Re=!!v.map,De=!!v.matcap,D=!!X,ie=!!v.aoMap,re=!!v.lightMap,Z=!!v.bumpMap,se=!!v.normalMap,ce=!!v.displacementMap,Y=!!v.emissiveMap,oe=!!v.metalnessMap,Ne=!!v.roughnessMap,Fe=v.anisotropy>0,C=v.clearcoat>0,E=v.dispersion>0,W=v.iridescence>0,J=v.sheen>0,he=v.transmission>0,te=Fe&&!!v.anisotropyMap,Ue=C&&!!v.clearcoatMap,ge=C&&!!v.clearcoatNormalMap,Ce=C&&!!v.clearcoatRoughnessMap,Le=W&&!!v.iridescenceMap,me=W&&!!v.iridescenceThicknessMap,Ee=J&&!!v.sheenColorMap,He=J&&!!v.sheenRoughnessMap,ze=!!v.specularMap,Te=!!v.specularColorMap,$e=!!v.specularIntensityMap,O=he&&!!v.transmissionMap,_e=he&&!!v.thicknessMap,be=!!v.gradientMap,U=!!v.alphaMap,B=v.alphaTest>0,V=!!v.alphaHash,ae=!!v.extensions;let Se=xi;v.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Se=n.toneMapping);const Ve={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:pe,fragmentShader:Pe,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:Me,instancingColor:Me&&k.instanceColor!==null,instancingMorph:Me&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Lr,alphaToCoverage:!!v.alphaToCoverage,map:Re,matcap:De,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:z,aoMap:ie,lightMap:re,bumpMap:Z,normalMap:se,displacementMap:d&&ce,emissiveMap:Y,normalMapObjectSpace:se&&v.normalMapType===mp,normalMapTangentSpace:se&&v.normalMapType===Lh,metalnessMap:oe,roughnessMap:Ne,anisotropy:Fe,anisotropyMap:te,clearcoat:C,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ce,dispersion:E,iridescence:W,iridescenceMap:Le,iridescenceThicknessMap:me,sheen:J,sheenColorMap:Ee,sheenRoughnessMap:He,specularMap:ze,specularColorMap:Te,specularIntensityMap:$e,transmission:he,transmissionMap:O,thicknessMap:_e,gradientMap:be,opaque:v.transparent===!1&&v.blending===_i&&v.alphaToCoverage===!1,alphaMap:U,alphaTest:B,alphaHash:V,combine:v.combine,mapUv:Re&&M(v.map.channel),aoMapUv:ie&&M(v.aoMap.channel),lightMapUv:re&&M(v.lightMap.channel),bumpMapUv:Z&&M(v.bumpMap.channel),normalMapUv:se&&M(v.normalMap.channel),displacementMapUv:ce&&M(v.displacementMap.channel),emissiveMapUv:Y&&M(v.emissiveMap.channel),metalnessMapUv:oe&&M(v.metalnessMap.channel),roughnessMapUv:Ne&&M(v.roughnessMap.channel),anisotropyMapUv:te&&M(v.anisotropyMap.channel),clearcoatMapUv:Ue&&M(v.clearcoatMap.channel),clearcoatNormalMapUv:ge&&M(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&M(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&M(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&M(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&M(v.sheenColorMap.channel),sheenRoughnessMapUv:He&&M(v.sheenRoughnessMap.channel),specularMapUv:ze&&M(v.specularMap.channel),specularColorMapUv:Te&&M(v.specularColorMap.channel),specularIntensityMapUv:$e&&M(v.specularIntensityMap.channel),transmissionMapUv:O&&M(v.transmissionMap.channel),thicknessMapUv:_e&&M(v.thicknessMap.channel),alphaMapUv:U&&M(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(se||Fe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!I.attributes.uv&&(Re||U),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:de,skinning:k.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===ot,decodeVideoTextureEmissive:Y&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===ot,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wt,flipSided:v.side===qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ve.vertexUv1s=h.has(1),Ve.vertexUv2s=h.has(2),Ve.vertexUv3s=h.has(3),h.clear(),Ve}function f(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const S in v.defines)_.push(S),_.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(y(_,v),b(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function y(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function b(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function x(v){const _=g[v.type];let S;if(_){const P=Rn[_];S=s0.clone(P.uniforms)}else S=v.uniforms;return S}function T(v,_){let S;for(let P=0,k=u.length;P<k;P++){const H=u[P];if(H.cacheKey===_){S=H,++S.usedTimes;break}}return S===void 0&&(S=new p_(n,_,v,s),u.push(S)),S}function w(v){if(--v.usedTimes===0){const _=u.indexOf(v);u[_]=u[u.length-1],u.pop(),v.destroy()}}function A(v){c.remove(v)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:L}}function x_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(l,d,p,g,M,m){let f=n[e];return f===void 0?(f={id:l.id,object:l,geometry:d,material:p,groupOrder:g,renderOrder:l.renderOrder,z:M,group:m},n[e]=f):(f.id=l.id,f.object=l,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=l.renderOrder,f.z=M,f.group=m),e++,f}function o(l,d,p,g,M,m){const f=a(l,d,p,g,M,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(l,d,p,g,M,m){const f=a(l,d,p,g,M,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function h(l,d){t.length>1&&t.sort(l||y_),i.length>1&&i.sort(d||Xu),r.length>1&&r.sort(d||Xu)}function u(){for(let l=e,d=n.length;l<d;l++){const p=n[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:h}}function M_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Yu,n.set(i,[a])):r>=s.length?(a=new Yu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function b_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ke};break;case"SpotLight":t={position:new N,direction:new N,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function S_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let E_=0;function T_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w_(n){const e=new b_,t=S_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new N);const r=new N,s=new st,a=new st;function o(h){let u=0,l=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,g=0,M=0,m=0,f=0,y=0,b=0,x=0,T=0,w=0,A=0;h.sort(T_);for(let v=0,_=h.length;v<_;v++){const S=h[v],P=S.color,k=S.intensity,H=S.distance,I=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=P.r*k,l+=P.g*k,d+=P.b*k;else if(S.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(S.sh.coefficients[F],k);A++}else if(S.isDirectionalLight){const F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const X=S.shadow,z=t.get(S);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=S.shadow.matrix,y++}i.directional[p]=F,p++}else if(S.isSpotLight){const F=e.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(P).multiplyScalar(k),F.distance=H,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,i.spot[M]=F;const X=S.shadow;if(S.map&&(i.spotLightMap[T]=S.map,T++,X.updateMatrices(S),S.castShadow&&w++),i.spotLightMatrix[M]=X.matrix,S.castShadow){const z=t.get(S);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.spotShadow[M]=z,i.spotShadowMap[M]=I,x++}M++}else if(S.isRectAreaLight){const F=e.get(S);F.color.copy(P).multiplyScalar(k),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=F,m++}else if(S.isPointLight){const F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){const X=S.shadow,z=t.get(S);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=S.shadow.matrix,b++}i.point[g]=F,g++}else if(S.isHemisphereLight){const F=e.get(S);F.skyColor.copy(S.color).multiplyScalar(k),F.groundColor.copy(S.groundColor).multiplyScalar(k),i.hemi[f]=F,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=l,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==M||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==y||L.numPointShadows!==b||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=M,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=y,L.numPointShadows=b,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=A,i.version=E_++)}function c(h,u){let l=0,d=0,p=0,g=0,M=0;const m=u.matrixWorldInverse;for(let f=0,y=h.length;f<y;f++){const b=h[f];if(b.isDirectionalLight){const x=i.directional[l];x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),l++}else if(b.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const x=i.hemi[M];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),M++}}}return{setup:o,setupView:c,state:i}}function Ku(n){const e=new w_(n),t=[],i=[];function r(u){h.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function A_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ku(n),e.set(r,[o])):s>=a.length?(o=new Ku(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function P_(n,e,t){let i=new yc;const r=new ve,s=new ve,a=new ft,o=new J0({depthPacking:pp}),c=new Q0,h={},u=t.maxTextureSize,l={[Si]:qt,[qt]:Si,[Wt]:Wt},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new pt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yh;let f=this.type;this.render=function(w,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=n.getRenderTarget(),_=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),P=n.state;P.setBlending(vi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const k=f!==Yn&&this.type===Yn,H=f===Yn&&this.type!==Yn;for(let I=0,F=w.length;I<F;I++){const X=w[I],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ee=z.getFrameExtents();if(r.multiply(ee),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,z.mapSize.y=s.y)),z.map===null||k===!0||H===!0){const ue=this.type!==Yn?{minFilter:rn,magFilter:rn}:{};z.map!==null&&z.map.dispose(),z.map=new Xi(r.x,r.y,ue),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const le=z.getViewportCount();for(let ue=0;ue<le;ue++){const ne=z.getViewport(ue);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),P.viewport(a),z.updateMatrices(X,ue),i=z.getFrustum(),x(A,L,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Yn&&y(z,L),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,_,S)};function y(w,A){const L=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xi(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,L,d,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,L,p,M,null)}function b(w,A,L,v){let _=null;const S=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)_=S;else if(_=L.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const P=_.uuid,k=A.uuid;let H=h[P];H===void 0&&(H={},h[P]=H);let I=H[k];I===void 0&&(I=_.clone(),H[k]=I,A.addEventListener("dispose",T)),_=I}if(_.visible=A.visible,_.wireframe=A.wireframe,v===Yn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:l[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const P=n.properties.get(_);P.light=L}return _}function x(w,A,L,v,_){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Yn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const k=e.update(w),H=w.material;if(Array.isArray(H)){const I=k.groups;for(let F=0,X=I.length;F<X;F++){const z=I[F],ee=H[z.materialIndex];if(ee&&ee.visible){const le=b(w,ee,v,_);w.onBeforeShadow(n,w,A,L,k,le,z),n.renderBufferDirect(L,null,k,le,w,z),w.onAfterShadow(n,w,A,L,k,le,z)}}}else if(H.visible){const I=b(w,H,v,_);w.onBeforeShadow(n,w,A,L,k,I,null),n.renderBufferDirect(L,null,k,I,w,null),w.onAfterShadow(n,w,A,L,k,I,null)}}const P=w.children;for(let k=0,H=P.length;k<H;k++)x(P[k],A,L,v,_)}function T(w){w.target.removeEventListener("dispose",T);for(const L in h){const v=h[L],_=w.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}const L_={[Qo]:el,[tl]:rl,[nl]:sl,[Rr]:il,[el]:Qo,[rl]:tl,[sl]:nl,[il]:Rr};function D_(n,e){function t(){let O=!1;const _e=new ft;let be=null;const U=new ft(0,0,0,0);return{setMask:function(B){be!==B&&!O&&(n.colorMask(B,B,B,B),be=B)},setLocked:function(B){O=B},setClear:function(B,V,ae,Se,Ve){Ve===!0&&(B*=Se,V*=Se,ae*=Se),_e.set(B,V,ae,Se),U.equals(_e)===!1&&(n.clearColor(B,V,ae,Se),U.copy(_e))},reset:function(){O=!1,be=null,U.set(-1,0,0,0)}}}function i(){let O=!1,_e=!1,be=null,U=null,B=null;return{setReversed:function(V){if(_e!==V){const ae=e.get("EXT_clip_control");V?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),_e=V;const Se=B;B=null,this.setClear(Se)}},getReversed:function(){return _e},setTest:function(V){V?q(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(V){be!==V&&!O&&(n.depthMask(V),be=V)},setFunc:function(V){if(_e&&(V=L_[V]),U!==V){switch(V){case Qo:n.depthFunc(n.NEVER);break;case el:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}U=V}},setLocked:function(V){O=V},setClear:function(V){B!==V&&(_e&&(V=1-V),n.clearDepth(V),B=V)},reset:function(){O=!1,be=null,U=null,B=null,_e=!1}}}function r(){let O=!1,_e=null,be=null,U=null,B=null,V=null,ae=null,Se=null,Ve=null;return{setTest:function(Xe){O||(Xe?q(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(Xe){_e!==Xe&&!O&&(n.stencilMask(Xe),_e=Xe)},setFunc:function(Xe,Et,Ut){(be!==Xe||U!==Et||B!==Ut)&&(n.stencilFunc(Xe,Et,Ut),be=Xe,U=Et,B=Ut)},setOp:function(Xe,Et,Ut){(V!==Xe||ae!==Et||Se!==Ut)&&(n.stencilOp(Xe,Et,Ut),V=Xe,ae=Et,Se=Ut)},setLocked:function(Xe){O=Xe},setClear:function(Xe){Ve!==Xe&&(n.clearStencil(Xe),Ve=Xe)},reset:function(){O=!1,_e=null,be=null,U=null,B=null,V=null,ae=null,Se=null,Ve=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,h=new WeakMap;let u={},l={},d=new WeakMap,p=[],g=null,M=!1,m=null,f=null,y=null,b=null,x=null,T=null,w=null,A=new Ke(0,0,0),L=0,v=!1,_=null,S=null,P=null,k=null,H=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,X=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=X>=2);let ee=null,le={};const ue=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),pe=new ft().fromArray(ue),Pe=new ft().fromArray(ne);function fe(O,_e,be,U){const B=new Uint8Array(4),V=n.createTexture();n.bindTexture(O,V),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<be;ae++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,U,0,n.RGBA,n.UNSIGNED_BYTE,B):n.texImage2D(_e+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,B);return V}const K={};K[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(n.DEPTH_TEST),a.setFunc(Rr),Z(!1),se(zc),q(n.CULL_FACE),ie(vi);function q(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function de(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Me(O,_e){return l[O]!==_e?(n.bindFramebuffer(O,_e),l[O]=_e,O===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=_e),O===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function ye(O,_e){let be=p,U=!1;if(O){be=d.get(_e),be===void 0&&(be=[],d.set(_e,be));const B=O.textures;if(be.length!==B.length||be[0]!==n.COLOR_ATTACHMENT0){for(let V=0,ae=B.length;V<ae;V++)be[V]=n.COLOR_ATTACHMENT0+V;be.length=B.length,U=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,U=!0);U&&n.drawBuffers(be)}function Re(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const De={[Oi]:n.FUNC_ADD,[Hf]:n.FUNC_SUBTRACT,[Vf]:n.FUNC_REVERSE_SUBTRACT};De[Gf]=n.MIN,De[Wf]=n.MAX;const D={[$f]:n.ZERO,[Xf]:n.ONE,[Yf]:n.SRC_COLOR,[jo]:n.SRC_ALPHA,[Qf]:n.SRC_ALPHA_SATURATE,[jf]:n.DST_COLOR,[qf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[Jo]:n.ONE_MINUS_SRC_ALPHA,[Jf]:n.ONE_MINUS_DST_COLOR,[Zf]:n.ONE_MINUS_DST_ALPHA,[ep]:n.CONSTANT_COLOR,[tp]:n.ONE_MINUS_CONSTANT_COLOR,[np]:n.CONSTANT_ALPHA,[ip]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(O,_e,be,U,B,V,ae,Se,Ve,Xe){if(O===vi){M===!0&&(de(n.BLEND),M=!1);return}if(M===!1&&(q(n.BLEND),M=!0),O!==Bf){if(O!==m||Xe!==v){if((f!==Oi||x!==Oi)&&(n.blendEquation(n.FUNC_ADD),f=Oi,x=Oi),Xe)switch(O){case _i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.ONE,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case _i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,b=null,T=null,w=null,A.set(0,0,0),L=0,m=O,v=Xe}return}B=B||_e,V=V||be,ae=ae||U,(_e!==f||B!==x)&&(n.blendEquationSeparate(De[_e],De[B]),f=_e,x=B),(be!==y||U!==b||V!==T||ae!==w)&&(n.blendFuncSeparate(D[be],D[U],D[V],D[ae]),y=be,b=U,T=V,w=ae),(Se.equals(A)===!1||Ve!==L)&&(n.blendColor(Se.r,Se.g,Se.b,Ve),A.copy(Se),L=Ve),m=O,v=!1}function re(O,_e){O.side===Wt?de(n.CULL_FACE):q(n.CULL_FACE);let be=O.side===qt;_e&&(be=!be),Z(be),O.blending===_i&&O.transparent===!1?ie(vi):ie(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const U=O.stencilWrite;o.setTest(U),U&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Y(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(O){_!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),_=O)}function se(O){O!==Ff?(q(n.CULL_FACE),O!==S&&(O===zc?n.cullFace(n.BACK):O===zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),S=O}function ce(O){O!==P&&(F&&n.lineWidth(O),P=O)}function Y(O,_e,be){O?(q(n.POLYGON_OFFSET_FILL),(k!==_e||H!==be)&&(n.polygonOffset(_e,be),k=_e,H=be)):de(n.POLYGON_OFFSET_FILL)}function oe(O){O?q(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function Ne(O){O===void 0&&(O=n.TEXTURE0+I-1),ee!==O&&(n.activeTexture(O),ee=O)}function Fe(O,_e,be){be===void 0&&(ee===null?be=n.TEXTURE0+I-1:be=ee);let U=le[be];U===void 0&&(U={type:void 0,texture:void 0},le[be]=U),(U.type!==O||U.texture!==_e)&&(ee!==be&&(n.activeTexture(be),ee=be),n.bindTexture(O,_e||K[O]),U.type=O,U.texture=_e)}function C(){const O=le[ee];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(O){pe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),pe.copy(O))}function He(O){Pe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Pe.copy(O))}function ze(O,_e){let be=h.get(_e);be===void 0&&(be=new WeakMap,h.set(_e,be));let U=be.get(O);U===void 0&&(U=n.getUniformBlockIndex(_e,O.name),be.set(O,U))}function Te(O,_e){const U=h.get(_e).get(O);c.get(_e)!==U&&(n.uniformBlockBinding(_e,U,O.__bindingPointIndex),c.set(_e,U))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ee=null,le={},l={},d=new WeakMap,p=[],g=null,M=!1,m=null,f=null,y=null,b=null,x=null,T=null,w=null,A=new Ke(0,0,0),L=0,v=!1,_=null,S=null,P=null,k=null,H=null,pe.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:q,disable:de,bindFramebuffer:Me,drawBuffers:ye,useProgram:Re,setBlending:ie,setMaterial:re,setFlipSided:Z,setCullFace:se,setLineWidth:ce,setPolygonOffset:Y,setScissorTest:oe,activeTexture:Ne,bindTexture:Fe,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:W,texImage2D:Le,texImage3D:me,updateUBOMapping:ze,uniformBlockBinding:Te,texStorage2D:ge,texStorage3D:Ce,texSubImage2D:J,texSubImage3D:he,compressedTexSubImage2D:te,compressedTexSubImage3D:Ue,scissor:Ee,viewport:He,reset:$e}}function I_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ve,u=new WeakMap;let l;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return p?new OffscreenCanvas(C,E):Da("canvas")}function M(C,E,W){let J=1;const he=Fe(C);if((he.width>W||he.height>W)&&(J=W/Math.max(he.width,he.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const te=Math.floor(J*he.width),Ue=Math.floor(J*he.height);l===void 0&&(l=g(te,Ue));const ge=E?g(te,Ue):l;return ge.width=te,ge.height=Ue,ge.getContext("2d").drawImage(C,0,0,te,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+te+"x"+Ue+")."),ge}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,E,W,J,he=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=E;if(E===n.RED&&(W===n.FLOAT&&(te=n.R32F),W===n.HALF_FLOAT&&(te=n.R16F),W===n.UNSIGNED_BYTE&&(te=n.R8)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.R8UI),W===n.UNSIGNED_SHORT&&(te=n.R16UI),W===n.UNSIGNED_INT&&(te=n.R32UI),W===n.BYTE&&(te=n.R8I),W===n.SHORT&&(te=n.R16I),W===n.INT&&(te=n.R32I)),E===n.RG&&(W===n.FLOAT&&(te=n.RG32F),W===n.HALF_FLOAT&&(te=n.RG16F),W===n.UNSIGNED_BYTE&&(te=n.RG8)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RG8UI),W===n.UNSIGNED_SHORT&&(te=n.RG16UI),W===n.UNSIGNED_INT&&(te=n.RG32UI),W===n.BYTE&&(te=n.RG8I),W===n.SHORT&&(te=n.RG16I),W===n.INT&&(te=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGB8UI),W===n.UNSIGNED_SHORT&&(te=n.RGB16UI),W===n.UNSIGNED_INT&&(te=n.RGB32UI),W===n.BYTE&&(te=n.RGB8I),W===n.SHORT&&(te=n.RGB16I),W===n.INT&&(te=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),W===n.UNSIGNED_INT&&(te=n.RGBA32UI),W===n.BYTE&&(te=n.RGBA8I),W===n.SHORT&&(te=n.RGBA16I),W===n.INT&&(te=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),E===n.RGBA){const Ue=he?Pa:it.getTransfer(J);W===n.FLOAT&&(te=n.RGBA32F),W===n.HALF_FLOAT&&(te=n.RGBA16F),W===n.UNSIGNED_BYTE&&(te=Ue===ot?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(C,E){let W;return C?E===null||E===$i||E===cs?W=n.DEPTH24_STENCIL8:E===Tn?W=n.DEPTH32F_STENCIL8:E===ls&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$i||E===cs?W=n.DEPTH_COMPONENT24:E===Tn?W=n.DEPTH_COMPONENT32F:E===ls&&(W=n.DEPTH_COMPONENT16),W}function T(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==En?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){const E=C.target;E.removeEventListener("dispose",w),L(E),E.isVideoTexture&&u.delete(E)}function A(C){const E=C.target;E.removeEventListener("dispose",A),_(E)}function L(C){const E=i.get(C);if(E.__webglInit===void 0)return;const W=C.source,J=d.get(W);if(J){const he=J[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&v(C),Object.keys(J).length===0&&d.delete(W)}i.remove(C)}function v(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const W=C.source,J=d.get(W);delete J[E.__cacheKey],a.memory.textures--}function _(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let he=0;he<E.__webglFramebuffer[J].length;he++)n.deleteFramebuffer(E.__webglFramebuffer[J][he]);else n.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)n.deleteFramebuffer(E.__webglFramebuffer[J]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=C.textures;for(let J=0,he=W.length;J<he;J++){const te=i.get(W[J]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(W[J])}i.remove(C)}let S=0;function P(){S=0}function k(){const C=S;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),S+=1,C}function H(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function I(C,E){const W=i.get(C);if(C.isVideoTexture&&oe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,C,E);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function F(C,E){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){K(W,C,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function X(C,E){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){K(W,C,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function z(C,E){const W=i.get(C);if(C.version>0&&W.__version!==C.version){q(W,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}const ee={[ol]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},le={[rn]:n.NEAREST,[dp]:n.NEAREST_MIPMAP_NEAREST,[Ds]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[to]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},ue={[gp]:n.NEVER,[bp]:n.ALWAYS,[vp]:n.LESS,[Dh]:n.LEQUAL,[_p]:n.EQUAL,[Mp]:n.GEQUAL,[xp]:n.GREATER,[yp]:n.NOTEQUAL};function ne(C,E){if(E.type===Tn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===En||E.magFilter===to||E.magFilter===Ds||E.magFilter===Vi||E.minFilter===En||E.minFilter===to||E.minFilter===Ds||E.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ee[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ee[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ee[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==Ds&&E.minFilter!==Vi||E.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function pe(C,E){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",w));const J=E.source;let he=d.get(J);he===void 0&&(he={},d.set(J,he));const te=H(E);if(te!==C.__cacheKey){he[te]===void 0&&(he[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),he[te].usedTimes++;const Ue=he[C.__cacheKey];Ue!==void 0&&(he[C.__cacheKey].usedTimes--,Ue.usedTimes===0&&v(E)),C.__cacheKey=te,C.__webglTexture=he[te].texture}return W}function Pe(C,E,W){return Math.floor(Math.floor(C/W)/E)}function fe(C,E,W,J){const te=C.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,J,E.data);else{te.sort((me,Ee)=>me.start-Ee.start);let Ue=0;for(let me=1;me<te.length;me++){const Ee=te[Ue],He=te[me],ze=Ee.start+Ee.count,Te=Pe(He.start,E.width,4),$e=Pe(Ee.start,E.width,4);He.start<=ze+1&&Te===$e&&Pe(He.start+He.count-1,E.width,4)===Te?Ee.count=Math.max(Ee.count,He.start+He.count-Ee.start):(++Ue,te[Ue]=He)}te.length=Ue+1;const ge=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let me=0,Ee=te.length;me<Ee;me++){const He=te[me],ze=Math.floor(He.start/4),Te=Math.ceil(He.count/4),$e=ze%E.width,O=Math.floor(ze/E.width),_e=Te,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,$e,O,_e,be,W,J,E.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function K(C,E,W){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);const he=pe(C,E),te=E.source;t.bindTexture(J,C.__webglTexture,n.TEXTURE0+W);const Ue=i.get(te);if(te.version!==Ue.__version||he===!0){t.activeTexture(n.TEXTURE0+W);const ge=it.getPrimaries(it.workingColorSpace),Ce=E.colorSpace===mi?null:it.getPrimaries(E.colorSpace),Le=E.colorSpace===mi||ge===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let me=M(E.image,!1,r.maxTextureSize);me=Ne(E,me);const Ee=s.convert(E.format,E.colorSpace),He=s.convert(E.type);let ze=b(E.internalFormat,Ee,He,E.colorSpace,E.isVideoTexture);ne(J,E);let Te;const $e=E.mipmaps,O=E.isVideoTexture!==!0,_e=Ue.__version===void 0||he===!0,be=te.dataReady,U=T(E,me);if(E.isDepthTexture)ze=x(E.format===hs,E.type),_e&&(O?t.texStorage2D(n.TEXTURE_2D,1,ze,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,ze,me.width,me.height,0,Ee,He,null));else if(E.isDataTexture)if($e.length>0){O&&_e&&t.texStorage2D(n.TEXTURE_2D,U,ze,$e[0].width,$e[0].height);for(let B=0,V=$e.length;B<V;B++)Te=$e[B],O?be&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Te.width,Te.height,Ee,He,Te.data):t.texImage2D(n.TEXTURE_2D,B,ze,Te.width,Te.height,0,Ee,He,Te.data);E.generateMipmaps=!1}else O?(_e&&t.texStorage2D(n.TEXTURE_2D,U,ze,me.width,me.height),be&&fe(E,me,Ee,He)):t.texImage2D(n.TEXTURE_2D,0,ze,me.width,me.height,0,Ee,He,me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,U,ze,$e[0].width,$e[0].height,me.depth);for(let B=0,V=$e.length;B<V;B++)if(Te=$e[B],E.format!==pn)if(Ee!==null)if(O){if(be)if(E.layerUpdates.size>0){const ae=Tu(Te.width,Te.height,E.format,E.type);for(const Se of E.layerUpdates){const Ve=Te.data.subarray(Se*ae/Te.data.BYTES_PER_ELEMENT,(Se+1)*ae/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,Se,Te.width,Te.height,1,Ee,Ve)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,Te.width,Te.height,me.depth,Ee,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,B,ze,Te.width,Te.height,me.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,Te.width,Te.height,me.depth,Ee,He,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,B,ze,Te.width,Te.height,me.depth,0,Ee,He,Te.data)}else{O&&_e&&t.texStorage2D(n.TEXTURE_2D,U,ze,$e[0].width,$e[0].height);for(let B=0,V=$e.length;B<V;B++)Te=$e[B],E.format!==pn?Ee!==null?O?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,B,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,B,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?be&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Te.width,Te.height,Ee,He,Te.data):t.texImage2D(n.TEXTURE_2D,B,ze,Te.width,Te.height,0,Ee,He,Te.data)}else if(E.isDataArrayTexture)if(O){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,U,ze,me.width,me.height,me.depth),be)if(E.layerUpdates.size>0){const B=Tu(me.width,me.height,E.format,E.type);for(const V of E.layerUpdates){const ae=me.data.subarray(V*B/me.data.BYTES_PER_ELEMENT,(V+1)*B/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,V,me.width,me.height,1,Ee,He,ae)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ee,He,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,me.width,me.height,me.depth,0,Ee,He,me.data);else if(E.isData3DTexture)O?(_e&&t.texStorage3D(n.TEXTURE_3D,U,ze,me.width,me.height,me.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ee,He,me.data)):t.texImage3D(n.TEXTURE_3D,0,ze,me.width,me.height,me.depth,0,Ee,He,me.data);else if(E.isFramebufferTexture){if(_e)if(O)t.texStorage2D(n.TEXTURE_2D,U,ze,me.width,me.height);else{let B=me.width,V=me.height;for(let ae=0;ae<U;ae++)t.texImage2D(n.TEXTURE_2D,ae,ze,B,V,0,Ee,He,null),B>>=1,V>>=1}}else if($e.length>0){if(O&&_e){const B=Fe($e[0]);t.texStorage2D(n.TEXTURE_2D,U,ze,B.width,B.height)}for(let B=0,V=$e.length;B<V;B++)Te=$e[B],O?be&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Ee,He,Te):t.texImage2D(n.TEXTURE_2D,B,ze,Ee,He,Te);E.generateMipmaps=!1}else if(O){if(_e){const B=Fe(me);t.texStorage2D(n.TEXTURE_2D,U,ze,B.width,B.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,He,me)}else t.texImage2D(n.TEXTURE_2D,0,ze,Ee,He,me);m(E)&&f(J),Ue.__version=te.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function q(C,E,W){if(E.image.length!==6)return;const J=pe(C,E),he=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);const te=i.get(he);if(he.version!==te.__version||J===!0){t.activeTexture(n.TEXTURE0+W);const Ue=it.getPrimaries(it.workingColorSpace),ge=E.colorSpace===mi?null:it.getPrimaries(E.colorSpace),Ce=E.colorSpace===mi||Ue===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Le=E.isCompressedTexture||E.image[0].isCompressedTexture,me=E.image[0]&&E.image[0].isDataTexture,Ee=[];for(let V=0;V<6;V++)!Le&&!me?Ee[V]=M(E.image[V],!0,r.maxCubemapSize):Ee[V]=me?E.image[V].image:E.image[V],Ee[V]=Ne(E,Ee[V]);const He=Ee[0],ze=s.convert(E.format,E.colorSpace),Te=s.convert(E.type),$e=b(E.internalFormat,ze,Te,E.colorSpace),O=E.isVideoTexture!==!0,_e=te.__version===void 0||J===!0,be=he.dataReady;let U=T(E,He);ne(n.TEXTURE_CUBE_MAP,E);let B;if(Le){O&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,U,$e,He.width,He.height);for(let V=0;V<6;V++){B=Ee[V].mipmaps;for(let ae=0;ae<B.length;ae++){const Se=B[ae];E.format!==pn?ze!==null?O?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae,0,0,Se.width,Se.height,ze,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae,$e,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae,0,0,Se.width,Se.height,ze,Te,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae,$e,Se.width,Se.height,0,ze,Te,Se.data)}}}else{if(B=E.mipmaps,O&&_e){B.length>0&&U++;const V=Fe(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,U,$e,V.width,V.height)}for(let V=0;V<6;V++)if(me){O?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Ee[V].width,Ee[V].height,ze,Te,Ee[V].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,$e,Ee[V].width,Ee[V].height,0,ze,Te,Ee[V].data);for(let ae=0;ae<B.length;ae++){const Ve=B[ae].image[V].image;O?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae+1,0,0,Ve.width,Ve.height,ze,Te,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae+1,$e,Ve.width,Ve.height,0,ze,Te,Ve.data)}}else{O?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,ze,Te,Ee[V]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,$e,ze,Te,Ee[V]);for(let ae=0;ae<B.length;ae++){const Se=B[ae];O?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae+1,0,0,ze,Te,Se.image[V]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae+1,$e,ze,Te,Se.image[V])}}}m(E)&&f(n.TEXTURE_CUBE_MAP),te.__version=he.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function de(C,E,W,J,he,te){const Ue=s.convert(W.format,W.colorSpace),ge=s.convert(W.type),Ce=b(W.internalFormat,Ue,ge,W.colorSpace),Le=i.get(E),me=i.get(W);if(me.__renderTarget=E,!Le.__hasExternalTextures){const Ee=Math.max(1,E.width>>te),He=Math.max(1,E.height>>te);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,te,Ce,Ee,He,E.depth,0,Ue,ge,null):t.texImage2D(he,te,Ce,Ee,He,0,Ue,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Y(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,he,me.__webglTexture,0,ce(E)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,he,me.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(C,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const J=E.depthTexture,he=J&&J.isDepthTexture?J.type:null,te=x(E.stencilBuffer,he),Ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=ce(E);Y(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,te,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,te,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,te,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,C)}else{const J=E.textures;for(let he=0;he<J.length;he++){const te=J[he],Ue=s.convert(te.format,te.colorSpace),ge=s.convert(te.type),Ce=b(te.internalFormat,Ue,ge,te.colorSpace),Le=ce(E);W&&Y(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Ce,E.width,E.height):Y(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);const he=J.__webglTexture,te=ce(E);if(E.depthTexture.format===us)Y(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(E.depthTexture.format===hs)Y(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Re(C){const E=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",he)};J.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=J}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const J=C.texture.mipmaps;J&&J.length>0?ye(E.__webglFramebuffer[0],C):ye(E.__webglFramebuffer,C)}else if(W){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),Me(E.__webglDepthbuffer[J],C,!1);else{const he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,te)}}else{const J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Me(E.__webglDepthbuffer,C,!1);else{const he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(C,E,W){const J=i.get(C);E!==void 0&&de(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Re(C)}function D(C){const E=C.texture,W=i.get(C),J=i.get(E);C.addEventListener("dispose",A);const he=C.textures,te=C.isWebGLCubeRenderTarget===!0,Ue=he.length>1;if(Ue||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,a.memory.textures++),te){W.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[ge]=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)W.__webglFramebuffer[ge][Ce]=n.createFramebuffer()}else W.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ge=0;ge<E.mipmaps.length;ge++)W.__webglFramebuffer[ge]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ge=0,Ce=he.length;ge<Ce;ge++){const Le=i.get(he[ge]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Y(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ge=0;ge<he.length;ge++){const Ce=he[ge];W.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ge]);const Le=s.convert(Ce.format,Ce.colorSpace),me=s.convert(Ce.type),Ee=b(Ce.internalFormat,Le,me,Ce.colorSpace,C.isXRRenderTarget===!0),He=ce(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,W.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let ge=0;ge<6;ge++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)de(W.__webglFramebuffer[ge][Ce],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ce);else de(W.__webglFramebuffer[ge],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(E)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,Ce=he.length;ge<Ce;ge++){const Le=he[ge],me=i.get(Le);let Ee=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,me.__webglTexture),ne(Ee,Le),de(W.__webglFramebuffer,C,Le,n.COLOR_ATTACHMENT0+ge,Ee,0),m(Le)&&f(Ee)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,J.__webglTexture),ne(ge,E),E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)de(W.__webglFramebuffer[Ce],C,E,n.COLOR_ATTACHMENT0,ge,Ce);else de(W.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,ge,0);m(E)&&f(ge),t.unbindTexture()}C.depthBuffer&&Re(C)}function ie(C){const E=C.textures;for(let W=0,J=E.length;W<J;W++){const he=E[W];if(m(he)){const te=y(C),Ue=i.get(he).__webglTexture;t.bindTexture(te,Ue),f(te),t.unbindTexture()}}}const re=[],Z=[];function se(C){if(C.samples>0){if(Y(C)===!1){const E=C.textures,W=C.width,J=C.height;let he=n.COLOR_BUFFER_BIT;const te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(C),ge=E.length>1;if(ge)for(let Le=0;Le<E.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Ce=C.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<E.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const me=i.get(E[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,W,J,0,0,W,J,he,n.NEAREST),c===!0&&(re.length=0,Z.length=0,re.push(n.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.resolveDepthBuffer===!1&&(re.push(te),Z.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Le=0;Le<E.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const me=i.get(E[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ce(C){return Math.min(r.maxSamples,C.samples)}function Y(C){const E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function oe(C){const E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Ne(C,E){const W=C.colorSpace,J=C.format,he=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Lr&&W!==mi&&(it.getTransfer(W)===ot?(J!==pn||he!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.setTexture2D=I,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=De,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Y}function U_(n,e){function t(i,r=mi){let s;const a=it.getTransfer(r);if(i===kn)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return n.BYTE;if(i===Th)return n.SHORT;if(i===ls)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===Ts)return n.HALF_FLOAT;if(i===Rh)return n.ALPHA;if(i===Ch)return n.RGB;if(i===pn)return n.RGBA;if(i===us)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===hc)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===Ph)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===_a||i===xa||i===ya||i===Ma)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===ul||i===hl||i===dl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===pl||i===ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fl||i===pl)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ml)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gl||i===vl||i===_l||i===xl||i===yl||i===Ml||i===bl||i===Sl||i===El||i===Tl||i===wl||i===Al||i===Rl||i===Cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Ll||i===Dl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Pl)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Ul||i===Nl||i===kl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Il)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class F_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new $h(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new zn({vertexShader:N_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z_ extends kr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,h=null,u=null,l=null,d=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",m=new F_,f={},y=t.getContextAttributes();let b=null,x=null;const T=[],w=[],A=new ve;let L=null;const v=new Kt;v.viewport=new ft;const _=new Kt;_.viewport=new ft;const S=[v,_],P=new rm;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let q=T[K];return q===void 0&&(q=new So,T[K]=q),q.getTargetRaySpace()},this.getControllerGrip=function(K){let q=T[K];return q===void 0&&(q=new So,T[K]=q),q.getGripSpace()},this.getHand=function(K){let q=T[K];return q===void 0&&(q=new So,T[K]=q),q.getHandSpace()};function I(K){const q=w.indexOf(K.inputSource);if(q===-1)return;const de=T[q];de!==void 0&&(de.update(K.inputSource,K.frame,h||a),de.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",X);for(let K=0;K<T.length;K++){const q=w[K];q!==null&&(w[K]=null,T[K].disconnect(q))}k=null,H=null,m.reset();for(const K in f)delete f[K];e.setRenderTarget(b),p=null,d=null,l=null,r=null,x=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return l===null&&M&&(l=new XRWebGLBinding(r,t)),l},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",F),r.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(A),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Me=null,ye=null;y.depth&&(ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?hs:us,Me=y.stencil?cs:$i);const Re={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};l=this.getBinding(),d=l.createProjectionLayer(Re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Xi(d.textureWidth,d.textureHeight,{format:pn,type:kn,depthTexture:new Wh(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Xi(p.framebufferWidth,p.framebufferHeight,{format:pn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(K){for(let q=0;q<K.removed.length;q++){const de=K.removed[q],Me=w.indexOf(de);Me>=0&&(w[Me]=null,T[Me].disconnect(de))}for(let q=0;q<K.added.length;q++){const de=K.added[q];let Me=w.indexOf(de);if(Me===-1){for(let Re=0;Re<T.length;Re++)if(Re>=w.length){w.push(de),Me=Re;break}else if(w[Re]===null){w[Re]=de,Me=Re;break}if(Me===-1)break}const ye=T[Me];ye&&ye.connect(de)}}const z=new N,ee=new N;function le(K,q,de){z.setFromMatrixPosition(q.matrixWorld),ee.setFromMatrixPosition(de.matrixWorld);const Me=z.distanceTo(ee),ye=q.projectionMatrix.elements,Re=de.projectionMatrix.elements,De=ye[14]/(ye[10]-1),D=ye[14]/(ye[10]+1),ie=(ye[9]+1)/ye[5],re=(ye[9]-1)/ye[5],Z=(ye[8]-1)/ye[0],se=(Re[8]+1)/Re[0],ce=De*Z,Y=De*se,oe=Me/(-Z+se),Ne=oe*-Z;if(q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ne),K.translateZ(oe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ye[10]===-1)K.projectionMatrix.copy(q.projectionMatrix),K.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Fe=De+oe,C=D+oe,E=ce-Ne,W=Y+(Me-Ne),J=ie*D/C*Fe,he=re*D/C*Fe;K.projectionMatrix.makePerspective(E,W,J,he,Fe,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ue(K,q){q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let q=K.near,de=K.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(de=m.depthFar)),P.near=_.near=v.near=q,P.far=_.far=v.far=de,(k!==P.near||H!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,H=P.far),P.layers.mask=K.layers.mask|6,v.layers.mask=P.layers.mask&3,_.layers.mask=P.layers.mask&5;const Me=K.parent,ye=P.cameras;ue(P,Me);for(let Re=0;Re<ye.length;Re++)ue(ye[Re],Me);ye.length===2?le(P,v,_):P.projectionMatrix.copy(v.projectionMatrix),ne(K,P,Me)};function ne(K,q,de){de===null?K.matrix.copy(q.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(q.projectionMatrix),K.projectionMatrixInverse.copy(q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(K){return f[K]};let pe=null;function Pe(K,q){if(u=q.getViewerPose(h||a),g=q,u!==null){const de=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Me=!1;de.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let D=0;D<de.length;D++){const ie=de[D];let re=null;if(p!==null)re=p.getViewport(ie);else{const se=l.getViewSubImage(d,ie);re=se.viewport,D===0&&(e.setRenderTargetTextures(x,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(x))}let Z=S[D];Z===void 0&&(Z=new Kt,Z.layers.enable(D),Z.viewport=new ft,S[D]=Z),Z.matrix.fromArray(ie.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ie.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(re.x,re.y,re.width,re.height),D===0&&(P.matrix.copy(Z.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(Z)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){l=i.getBinding();const D=l.getDepthInformation(de[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),l=i.getBinding();for(let D=0;D<de.length;D++){const ie=de[D].camera;if(ie){let re=f[ie];re||(re=new $h,f[ie]=re);const Z=l.getCameraImage(ie);re.sourceTexture=Z}}}}for(let de=0;de<T.length;de++){const Me=w[de],ye=T[de];Me!==null&&ye!==void 0&&ye.update(Me,q,h||a)}pe&&pe(K,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}const fe=new nd;fe.setAnimationLoop(Pe),this.setAnimationLoop=function(K){pe=K},this.dispose=function(){}}}const Ui=new Fn,O_=new st;function B_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,zh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,y,b,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),l(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),M(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,y,b):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),b=y.envMap,x=y.envMapRotation;b&&(m.envMap.value=b,Ui.copy(x),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Ui)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function l(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function H_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){const x=b.program;i.uniformBlockBinding(y,x)}function h(y,b){let x=r[y.id];x===void 0&&(g(y),x=u(y),r[y.id]=x,y.addEventListener("dispose",m));const T=b.program;i.updateUBOMapping(y,T);const w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function u(y){const b=l();y.__bindingPointIndex=b;const x=n.createBuffer(),T=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function l(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const b=r[y.id],x=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,A=x.length;w<A;w++){const L=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,_=L.length;v<_;v++){const S=L[v];if(p(S,w,v,T)===!0){const P=S.__offset,k=Array.isArray(S.value)?S.value:[S.value];let H=0;for(let I=0;I<k.length;I++){const F=k[I],X=M(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+H,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,H),H+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,b,x,T){const w=y.value,A=b+"_"+x;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const L=T[A];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return T[A]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){const b=y.uniforms;let x=0;const T=16;for(let A=0,L=b.length;A<L;A++){const v=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,S=v.length;_<S;_++){const P=v[_],k=Array.isArray(P.value)?P.value:[P.value];for(let H=0,I=k.length;H<I;H++){const F=k[H],X=M(F),z=x%T,ee=z%X.boundary,le=z+ee;x+=ee,le!==0&&T-le<X.storage&&(x+=T-le),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=X.storage}}}const w=x%T;return w>0&&(x+=T-w),y.__size=x,y.__cache={},this}function M(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(const y in r)n.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:c,update:h,dispose:f}}class od{constructor(e={}){const{canvas:t=Op(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),M=new Int32Array(4);let m=null,f=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=en;let w=0,A=0,L=null,v=-1,_=null;const S=new ft,P=new ft;let k=null;const H=new Ke(0);let I=0,F=t.width,X=t.height,z=1,ee=null,le=null;const ue=new ft(0,0,F,X),ne=new ft(0,0,F,X);let pe=!1;const Pe=new yc;let fe=!1,K=!1;const q=new st,de=new N,Me=new ft,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function De(){return L===null?z:1}let D=i;function ie(R,G){return t.getContext(R,G)}try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",B,!1),D===null){const G="webgl2";if(D=ie(G,R),D===null)throw ie(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,Z,se,ce,Y,oe,Ne,Fe,C,E,W,J,he,te,Ue,ge,Ce,Le,me,Ee,He,ze,Te,$e;function O(){re=new Jv(D),re.init(),ze=new U_(D,re),Z=new $v(D,re,e,ze),se=new D_(D,re),Z.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),ce=new t1(D),Y=new x_,oe=new I_(D,re,se,Y,Z,ze,ce),Ne=new Yv(x),Fe=new jv(x),C=new om(D),Te=new Gv(D,C),E=new Qv(D,C,ce,Te),W=new i1(D,E,C,ce),me=new n1(D,Z,oe),ge=new Xv(Y),J=new __(x,Ne,Fe,re,Z,Te,ge),he=new B_(x,Y),te=new M_,Ue=new A_(re),Le=new Vv(x,Ne,Fe,se,W,p,c),Ce=new P_(x,W,Z),$e=new H_(D,ce,Z,se),Ee=new Wv(D,re,ce),He=new e1(D,re,ce),ce.programs=J.programs,x.capabilities=Z,x.extensions=re,x.properties=Y,x.renderLists=te,x.shadowMap=Ce,x.state=se,x.info=ce}O();const _e=new z_(x,D);this.xr=_e,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(F,X,!1))},this.getSize=function(R){return R.set(F,X)},this.setSize=function(R,G,j=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,X=G,t.width=Math.floor(R*z),t.height=Math.floor(G*z),j===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(F*z,X*z).floor()},this.setDrawingBufferSize=function(R,G,j){F=R,X=G,z=j,t.width=Math.floor(R*j),t.height=Math.floor(G*j),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(ue)},this.setViewport=function(R,G,j,Q){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,G,j,Q),se.viewport(S.copy(ue).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,G,j,Q){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,G,j,Q),se.scissor(P.copy(ne).multiplyScalar(z).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){se.setScissorTest(pe=R)},this.setOpaqueSort=function(R){ee=R},this.setTransparentSort=function(R){le=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,j=!0){let Q=0;if(R){let $=!1;if(L!==null){const xe=L.texture.format;$=xe===pc||xe===fc||xe===dc}if($){const xe=L.texture.type,Ae=xe===kn||xe===$i||xe===ls||xe===cs||xe===cc||xe===uc,ke=Le.getClearColor(),Ie=Le.getClearAlpha(),Ge=ke.r,We=ke.g,Oe=ke.b;Ae?(g[0]=Ge,g[1]=We,g[2]=Oe,g[3]=Ie,D.clearBufferuiv(D.COLOR,0,g)):(M[0]=Ge,M[1]=We,M[2]=Oe,M[3]=Ie,D.clearBufferiv(D.COLOR,0,M))}else Q|=D.COLOR_BUFFER_BIT}G&&(Q|=D.DEPTH_BUFFER_BIT),j&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",B,!1),Le.dispose(),te.dispose(),Ue.dispose(),Y.dispose(),Ne.dispose(),Fe.dispose(),W.dispose(),Te.dispose(),$e.dispose(),J.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ut),_e.removeEventListener("sessionend",Ti),$t.stop()};function be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=ce.autoReset,G=Ce.enabled,j=Ce.autoUpdate,Q=Ce.needsUpdate,$=Ce.type;O(),ce.autoReset=R,Ce.enabled=G,Ce.autoUpdate=j,Ce.needsUpdate=Q,Ce.type=$}function B(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function V(R){const G=R.target;G.removeEventListener("dispose",V),ae(G)}function ae(R){Se(R),Y.remove(R)}function Se(R){const G=Y.get(R).programs;G!==void 0&&(G.forEach(function(j){J.releaseProgram(j)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,Q,$,xe){G===null&&(G=ye);const Ae=$.isMesh&&$.matrixWorld.determinant()<0,ke=bd(R,G,j,Q,$);se.setMaterial(Q,Ae);let Ie=j.index,Ge=1;if(Q.wireframe===!0){if(Ie=E.getWireframeAttribute(j),Ie===void 0)return;Ge=2}const We=j.drawRange,Oe=j.attributes.position;let Qe=We.start*Ge,at=(We.start+We.count)*Ge;xe!==null&&(Qe=Math.max(Qe,xe.start*Ge),at=Math.min(at,(xe.start+xe.count)*Ge)),Ie!==null?(Qe=Math.max(Qe,0),at=Math.min(at,Ie.count)):Oe!=null&&(Qe=Math.max(Qe,0),at=Math.min(at,Oe.count));const _t=at-Qe;if(_t<0||_t===1/0)return;Te.setup($,Q,ke,j,Ie);let ut,ct=Ee;if(Ie!==null&&(ut=C.get(Ie),ct=He,ct.setIndex(ut)),$.isMesh)Q.wireframe===!0?(se.setLineWidth(Q.wireframeLinewidth*De()),ct.setMode(D.LINES)):ct.setMode(D.TRIANGLES);else if($.isLine){let Be=Q.linewidth;Be===void 0&&(Be=1),se.setLineWidth(Be*De()),$.isLineSegments?ct.setMode(D.LINES):$.isLineLoop?ct.setMode(D.LINE_LOOP):ct.setMode(D.LINE_STRIP)}else $.isPoints?ct.setMode(D.POINTS):$.isSprite&&ct.setMode(D.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))ct.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Be=$._multiDrawStarts,mt=$._multiDrawCounts,nt=$._multiDrawCount,Zt=Ie?C.get(Ie).bytesPerElement:1,qi=Y.get(Q).currentProgram.getUniforms();for(let jt=0;jt<nt;jt++)qi.setValue(D,"_gl_DrawID",jt),ct.render(Be[jt]/Zt,mt[jt])}else if($.isInstancedMesh)ct.renderInstances(Qe,_t,$.count);else if(j.isInstancedBufferGeometry){const Be=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,mt=Math.min(j.instanceCount,Be);ct.renderInstances(Qe,_t,mt)}else ct.render(Qe,_t)};function Ve(R,G,j){R.transparent===!0&&R.side===Wt&&R.forceSinglePass===!1?(R.side=qt,R.needsUpdate=!0,Ls(R,G,j),R.side=Si,R.needsUpdate=!0,Ls(R,G,j),R.side=Wt):Ls(R,G,j)}this.compile=function(R,G,j=null){j===null&&(j=R),f=Ue.get(j),f.init(G),b.push(f),j.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(f.pushLight($),$.castShadow&&f.pushShadow($))}),R!==j&&R.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(f.pushLight($),$.castShadow&&f.pushShadow($))}),f.setupLights();const Q=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const xe=$.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){const ke=xe[Ae];Ve(ke,j,$),Q.add(ke)}else Ve(xe,j,$),Q.add(xe)}),f=b.pop(),Q},this.compileAsync=function(R,G,j=null){const Q=this.compile(R,G,j);return new Promise($=>{function xe(){if(Q.forEach(function(Ae){Y.get(Ae).currentProgram.isReady()&&Q.delete(Ae)}),Q.size===0){$(R);return}setTimeout(xe,10)}re.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Xe=null;function Et(R){Xe&&Xe(R)}function Ut(){$t.stop()}function Ti(){$t.start()}const $t=new nd;$t.setAnimationLoop(Et),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(R){Xe=R,_e.setAnimationLoop(R),R===null?$t.stop():$t.start()},_e.addEventListener("sessionstart",Ut),_e.addEventListener("sessionend",Ti),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(G),G=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,G,L),f=Ue.get(R,b.length),f.init(G),b.push(f),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Pe.setFromProjectionMatrix(q,Pn,G.reversedDepth),K=this.localClippingEnabled,fe=ge.init(this.clippingPlanes,K),m=te.get(R,y.length),m.init(),y.push(m),_e.enabled===!0&&_e.isPresenting===!0){const xe=x.xr.getDepthSensingMesh();xe!==null&&wi(xe,G,-1/0,x.sortObjects)}wi(R,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,le),Re=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Re&&Le.addToRenderList(m,R),this.info.render.frame++,fe===!0&&ge.beginShadows();const j=f.state.shadowsArray;Ce.render(j,R,G),fe===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,$=m.transmissive;if(f.setupLights(),G.isArrayCamera){const xe=G.cameras;if($.length>0)for(let Ae=0,ke=xe.length;Ae<ke;Ae++){const Ie=xe[Ae];ni(Q,$,R,Ie)}Re&&Le.render(R);for(let Ae=0,ke=xe.length;Ae<ke;Ae++){const Ie=xe[Ae];Ai(m,R,Ie,Ie.viewport)}}else $.length>0&&ni(Q,$,R,G),Re&&Le.render(R),Ai(m,R,G);L!==null&&A===0&&(oe.updateMultisampleRenderTarget(L),oe.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(x,R,G),Te.resetDefaultState(),v=-1,_=null,b.pop(),b.length>0?(f=b[b.length-1],fe===!0&&ge.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function wi(R,G,j,Q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Pe.intersectsSprite(R)){Q&&Me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);const Ae=W.update(R),ke=R.material;ke.visible&&m.push(R,Ae,ke,j,Me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Pe.intersectsObject(R))){const Ae=W.update(R),ke=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Me.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Me.copy(Ae.boundingSphere.center)),Me.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(ke)){const Ie=Ae.groups;for(let Ge=0,We=Ie.length;Ge<We;Ge++){const Oe=Ie[Ge],Qe=ke[Oe.materialIndex];Qe&&Qe.visible&&m.push(R,Ae,Qe,j,Me.z,Oe)}}else ke.visible&&m.push(R,Ae,ke,j,Me.z,null)}}const xe=R.children;for(let Ae=0,ke=xe.length;Ae<ke;Ae++)wi(xe[Ae],G,j,Q)}function Ai(R,G,j,Q){const $=R.opaque,xe=R.transmissive,Ae=R.transparent;f.setupLightsView(j),fe===!0&&ge.setGlobalState(x.clippingPlanes,j),Q&&se.viewport(S.copy(Q)),$.length>0&&Ps($,G,j),xe.length>0&&Ps(xe,G,j),Ae.length>0&&Ps(Ae,G,j),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function ni(R,G,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new Xi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ts:kn,minFilter:Vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const xe=f.state.transmissionRenderTarget[Q.id],Ae=Q.viewport||S;xe.setSize(Ae.z*x.transmissionResolutionScale,Ae.w*x.transmissionResolutionScale);const ke=x.getRenderTarget(),Ie=x.getActiveCubeFace(),Ge=x.getActiveMipmapLevel();x.setRenderTarget(xe),x.getClearColor(H),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Re&&Le.render(j);const We=x.toneMapping;x.toneMapping=xi;const Oe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),fe===!0&&ge.setGlobalState(x.clippingPlanes,Q),Ps(R,j,Q),oe.updateMultisampleRenderTarget(xe),oe.updateRenderTargetMipmap(xe),re.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let at=0,_t=G.length;at<_t;at++){const ut=G[at],ct=ut.object,Be=ut.geometry,mt=ut.material,nt=ut.group;if(mt.side===Wt&&ct.layers.test(Q.layers)){const Zt=mt.side;mt.side=qt,mt.needsUpdate=!0,Dc(ct,j,Q,Be,mt,nt),mt.side=Zt,mt.needsUpdate=!0,Qe=!0}}Qe===!0&&(oe.updateMultisampleRenderTarget(xe),oe.updateRenderTargetMipmap(xe))}x.setRenderTarget(ke,Ie,Ge),x.setClearColor(H,I),Oe!==void 0&&(Q.viewport=Oe),x.toneMapping=We}function Ps(R,G,j){const Q=G.isScene===!0?G.overrideMaterial:null;for(let $=0,xe=R.length;$<xe;$++){const Ae=R[$],ke=Ae.object,Ie=Ae.geometry,Ge=Ae.group;let We=Ae.material;We.allowOverride===!0&&Q!==null&&(We=Q),ke.layers.test(j.layers)&&Dc(ke,G,j,Ie,We,Ge)}}function Dc(R,G,j,Q,$,xe){R.onBeforeRender(x,G,j,Q,$,xe),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(x,G,j,Q,R,xe),$.transparent===!0&&$.side===Wt&&$.forceSinglePass===!1?($.side=qt,$.needsUpdate=!0,x.renderBufferDirect(j,G,Q,$,R,xe),$.side=Si,$.needsUpdate=!0,x.renderBufferDirect(j,G,Q,$,R,xe),$.side=Wt):x.renderBufferDirect(j,G,Q,$,R,xe),R.onAfterRender(x,G,j,Q,$,xe)}function Ls(R,G,j){G.isScene!==!0&&(G=ye);const Q=Y.get(R),$=f.state.lights,xe=f.state.shadowsArray,Ae=$.state.version,ke=J.getParameters(R,$.state,xe,G,j),Ie=J.getProgramCacheKey(ke);let Ge=Q.programs;Q.environment=R.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(R.isMeshStandardMaterial?Fe:Ne).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",V),Ge=new Map,Q.programs=Ge);let We=Ge.get(Ie);if(We!==void 0){if(Q.currentProgram===We&&Q.lightsStateVersion===Ae)return Uc(R,ke),We}else ke.uniforms=J.getUniforms(R),R.onBeforeCompile(ke,x),We=J.acquireProgram(ke,Ie),Ge.set(Ie,We),Q.uniforms=ke.uniforms;const Oe=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=ge.uniform),Uc(R,ke),Q.needsLights=Ed(R),Q.lightsStateVersion=Ae,Q.needsLights&&(Oe.ambientLightColor.value=$.state.ambient,Oe.lightProbe.value=$.state.probe,Oe.directionalLights.value=$.state.directional,Oe.directionalLightShadows.value=$.state.directionalShadow,Oe.spotLights.value=$.state.spot,Oe.spotLightShadows.value=$.state.spotShadow,Oe.rectAreaLights.value=$.state.rectArea,Oe.ltc_1.value=$.state.rectAreaLTC1,Oe.ltc_2.value=$.state.rectAreaLTC2,Oe.pointLights.value=$.state.point,Oe.pointLightShadows.value=$.state.pointShadow,Oe.hemisphereLights.value=$.state.hemi,Oe.directionalShadowMap.value=$.state.directionalShadowMap,Oe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Oe.spotShadowMap.value=$.state.spotShadowMap,Oe.spotLightMatrix.value=$.state.spotLightMatrix,Oe.spotLightMap.value=$.state.spotLightMap,Oe.pointShadowMap.value=$.state.pointShadowMap,Oe.pointShadowMatrix.value=$.state.pointShadowMatrix),Q.currentProgram=We,Q.uniformsList=null,We}function Ic(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=ba.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Uc(R,G){const j=Y.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function bd(R,G,j,Q,$){G.isScene!==!0&&(G=ye),oe.resetTextureUnits();const xe=G.fog,Ae=Q.isMeshStandardMaterial?G.environment:null,ke=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Lr,Ie=(Q.isMeshStandardMaterial?Fe:Ne).get(Q.envMap||Ae),Ge=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Oe=!!j.morphAttributes.position,Qe=!!j.morphAttributes.normal,at=!!j.morphAttributes.color;let _t=xi;Q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_t=x.toneMapping);const ut=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ct=ut!==void 0?ut.length:0,Be=Y.get(Q),mt=f.state.lights;if(fe===!0&&(K===!0||R!==_)){const Bt=R===_&&Q.id===v;ge.setState(Q,R,Bt)}let nt=!1;Q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==mt.state.version||Be.outputColorSpace!==ke||$.isBatchedMesh&&Be.batching===!1||!$.isBatchedMesh&&Be.batching===!0||$.isBatchedMesh&&Be.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Be.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Be.instancing===!1||!$.isInstancedMesh&&Be.instancing===!0||$.isSkinnedMesh&&Be.skinning===!1||!$.isSkinnedMesh&&Be.skinning===!0||$.isInstancedMesh&&Be.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Be.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Be.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Be.instancingMorph===!1&&$.morphTexture!==null||Be.envMap!==Ie||Q.fog===!0&&Be.fog!==xe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ge.numPlanes||Be.numIntersection!==ge.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==We||Be.morphTargets!==Oe||Be.morphNormals!==Qe||Be.morphColors!==at||Be.toneMapping!==_t||Be.morphTargetsCount!==ct)&&(nt=!0):(nt=!0,Be.__version=Q.version);let Zt=Be.currentProgram;nt===!0&&(Zt=Ls(Q,G,$));let qi=!1,jt=!1,Br=!1;const gt=Zt.getUniforms(),cn=Be.uniforms;if(se.useProgram(Zt.program)&&(qi=!0,jt=!0,Br=!0),Q.id!==v&&(v=Q.id,jt=!0),qi||_!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(D,"projectionMatrix",R.projectionMatrix),gt.setValue(D,"viewMatrix",R.matrixWorldInverse);const Xt=gt.map.cameraPosition;Xt!==void 0&&Xt.setValue(D,de.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&gt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,jt=!0,Br=!0)}if($.isSkinnedMesh){gt.setOptional(D,$,"bindMatrix"),gt.setOptional(D,$,"bindMatrixInverse");const Bt=$.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),gt.setValue(D,"boneTexture",Bt.boneTexture,oe))}$.isBatchedMesh&&(gt.setOptional(D,$,"batchingTexture"),gt.setValue(D,"batchingTexture",$._matricesTexture,oe),gt.setOptional(D,$,"batchingIdTexture"),gt.setValue(D,"batchingIdTexture",$._indirectTexture,oe),gt.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&gt.setValue(D,"batchingColorTexture",$._colorsTexture,oe));const un=j.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&me.update($,j,Zt),(jt||Be.receiveShadow!==$.receiveShadow)&&(Be.receiveShadow=$.receiveShadow,gt.setValue(D,"receiveShadow",$.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(cn.envMap.value=Ie,cn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(cn.envMapIntensity.value=G.environmentIntensity),jt&&(gt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Be.needsLights&&Sd(cn,Br),xe&&Q.fog===!0&&he.refreshFogUniforms(cn,xe),he.refreshMaterialUniforms(cn,Q,z,X,f.state.transmissionRenderTarget[R.id]),ba.upload(D,Ic(Be),cn,oe)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ba.upload(D,Ic(Be),cn,oe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&gt.setValue(D,"center",$.center),gt.setValue(D,"modelViewMatrix",$.modelViewMatrix),gt.setValue(D,"normalMatrix",$.normalMatrix),gt.setValue(D,"modelMatrix",$.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Bt=Q.uniformsGroups;for(let Xt=0,Qa=Bt.length;Xt<Qa;Xt++){const Ri=Bt[Xt];$e.update(Ri,Zt),$e.bind(Ri,Zt)}}return Zt}function Sd(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Ed(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,G,j){const Q=Y.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Y.get(R.texture).__webglTexture=G,Y.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const j=Y.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};const Td=D.createFramebuffer();this.setRenderTarget=function(R,G=0,j=0){L=R,w=G,A=j;let Q=!0,$=null,xe=!1,Ae=!1;if(R){const Ie=Y.get(R);if(Ie.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1;else if(Ie.__webglFramebuffer===void 0)oe.setupRenderTarget(R);else if(Ie.__hasExternalTextures)oe.rebindTextures(R,Y.get(R.texture).__webglTexture,Y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Oe=R.depthTexture;if(Ie.__boundDepthTexture!==Oe){if(Oe!==null&&Y.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(R)}}const Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ae=!0);const We=Y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[G])?$=We[G][j]:$=We[G],xe=!0):R.samples>0&&oe.useMultisampledRTT(R)===!1?$=Y.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?$=We[j]:$=We,S.copy(R.viewport),P.copy(R.scissor),k=R.scissorTest}else S.copy(ue).multiplyScalar(z).floor(),P.copy(ne).multiplyScalar(z).floor(),k=pe;if(j!==0&&($=Td),se.bindFramebuffer(D.FRAMEBUFFER,$)&&Q&&se.drawBuffers(R,$),se.viewport(S),se.scissor(P),se.setScissorTest(k),xe){const Ie=Y.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ie.__webglTexture,j)}else if(Ae){const Ie=G;for(let Ge=0;Ge<R.textures.length;Ge++){const We=Y.get(R.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,We.__webglTexture,j,Ie)}}else if(R!==null&&j!==0){const Ie=Y.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ie.__webglTexture,j)}v=-1},this.readRenderTargetPixels=function(R,G,j,Q,$,xe,Ae,ke=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){se.bindFramebuffer(D.FRAMEBUFFER,Ie);try{const Ge=R.textures[ke],We=Ge.format,Oe=Ge.type;if(!Z.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Q&&j>=0&&j<=R.height-$&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ke),D.readPixels(G,j,Q,$,ze.convert(We),ze.convert(Oe),xe))}finally{const Ge=L!==null?Y.get(L).__webglFramebuffer:null;se.bindFramebuffer(D.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,Q,$,xe,Ae,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if(G>=0&&G<=R.width-Q&&j>=0&&j<=R.height-$){se.bindFramebuffer(D.FRAMEBUFFER,Ie);const Ge=R.textures[ke],We=Ge.format,Oe=Ge.type;if(!Z.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Qe),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ke),D.readPixels(G,j,Q,$,ze.convert(We),ze.convert(Oe),0);const at=L!==null?Y.get(L).__webglFramebuffer:null;se.bindFramebuffer(D.FRAMEBUFFER,at);const _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Bp(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.deleteBuffer(Qe),D.deleteSync(_t),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,j=0){const Q=Math.pow(2,-j),$=Math.floor(R.image.width*Q),xe=Math.floor(R.image.height*Q),Ae=G!==null?G.x:0,ke=G!==null?G.y:0;oe.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,Ae,ke,$,xe),se.unbindTexture()};const wd=D.createFramebuffer(),Ad=D.createFramebuffer();this.copyTextureToTexture=function(R,G,j=null,Q=null,$=0,xe=null){xe===null&&($!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=$,$=0):xe=0);let Ae,ke,Ie,Ge,We,Oe,Qe,at,_t;const ut=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(j!==null)Ae=j.max.x-j.min.x,ke=j.max.y-j.min.y,Ie=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,We=j.min.y,Oe=j.isBox3?j.min.z:0;else{const un=Math.pow(2,-$);Ae=Math.floor(ut.width*un),ke=Math.floor(ut.height*un),R.isDataArrayTexture?Ie=ut.depth:R.isData3DTexture?Ie=Math.floor(ut.depth*un):Ie=1,Ge=0,We=0,Oe=0}Q!==null?(Qe=Q.x,at=Q.y,_t=Q.z):(Qe=0,at=0,_t=0);const ct=ze.convert(G.format),Be=ze.convert(G.type);let mt;G.isData3DTexture?(oe.setTexture3D(G,0),mt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(oe.setTexture2DArray(G,0),mt=D.TEXTURE_2D_ARRAY):(oe.setTexture2D(G,0),mt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const nt=D.getParameter(D.UNPACK_ROW_LENGTH),Zt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),qi=D.getParameter(D.UNPACK_SKIP_PIXELS),jt=D.getParameter(D.UNPACK_SKIP_ROWS),Br=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ut.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,We),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);const gt=R.isDataArrayTexture||R.isData3DTexture,cn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const un=Y.get(R),Bt=Y.get(G),Xt=Y.get(un.__renderTarget),Qa=Y.get(Bt.__renderTarget);se.bindFramebuffer(D.READ_FRAMEBUFFER,Xt.__webglFramebuffer),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let Ri=0;Ri<Ie;Ri++)gt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(R).__webglTexture,$,Oe+Ri),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(G).__webglTexture,xe,_t+Ri)),D.blitFramebuffer(Ge,We,Ae,ke,Qe,at,Ae,ke,D.DEPTH_BUFFER_BIT,D.NEAREST);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Y.has(R)){const un=Y.get(R),Bt=Y.get(G);se.bindFramebuffer(D.READ_FRAMEBUFFER,wd),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ad);for(let Xt=0;Xt<Ie;Xt++)gt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,un.__webglTexture,$,Oe+Xt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,un.__webglTexture,$),cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.__webglTexture,xe,_t+Xt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bt.__webglTexture,xe),$!==0?D.blitFramebuffer(Ge,We,Ae,ke,Qe,at,Ae,ke,D.COLOR_BUFFER_BIT,D.NEAREST):cn?D.copyTexSubImage3D(mt,xe,Qe,at,_t+Xt,Ge,We,Ae,ke):D.copyTexSubImage2D(mt,xe,Qe,at,Ge,We,Ae,ke);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else cn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(mt,xe,Qe,at,_t,Ae,ke,Ie,ct,Be,ut.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(mt,xe,Qe,at,_t,Ae,ke,Ie,ct,ut.data):D.texSubImage3D(mt,xe,Qe,at,_t,Ae,ke,Ie,ct,Be,ut):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,Qe,at,Ae,ke,ct,Be,ut.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,Qe,at,ut.width,ut.height,ct,ut.data):D.texSubImage2D(D.TEXTURE_2D,xe,Qe,at,Ae,ke,ct,Be,ut);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Zt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qi),D.pixelStorei(D.UNPACK_SKIP_ROWS,jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Br),xe===0&&G.generateMipmaps&&D.generateMipmap(mt),se.unbindTexture()},this.initRenderTarget=function(R){Y.get(R).__webglFramebuffer===void 0&&oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?oe.setTextureCube(R,0):R.isData3DTexture?oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?oe.setTexture2DArray(R,0):oe.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){w=0,A=0,L=null,se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function V_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,c=new pt;let h=0;for(let u=0;u<n.length;++u){const l=n[u];let d=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in l.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(l.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in l.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(l.morphAttributes[p])}if(e){let p;if(t)p=l.index.count;else if(l.attributes.position!==void 0)p=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,p,u),h+=p}}if(t){let u=0;const l=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)l.push(p.getX(g)+u);u+=n[d].attributes.position.count}c.setIndex(l)}for(const u in s){const l=qu(s[u]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,l)}for(const u in a){const l=a[u][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<l;++d){const p=[];for(let M=0;M<a[u].length;++M)p.push(a[u][M][d]);const g=qu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function qu(n){let e,t,i,r=-1,s=0;for(let h=0;h<n.length;++h){const u=n[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Pt(a,t,i);let c=0;for(let h=0;h<n.length;++h){const u=n[h];if(u.isInterleavedBufferAttribute){const l=c/t;for(let d=0,p=u.count;d<p;d++)for(let g=0;g<t;g++){const M=u.getComponent(d,g);o.setComponent(d+l,g,M)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}const Sa=Math.PI,An=2*Sa,ha=new Map,zo=new Map;function G_(n){n.vertexShader=`varying vec3 partPos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
partPos = position;`),n.fragmentShader=`varying vec3 partPos;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    float lathe=length(partPos.xz)*148.0 + partPos.y*81.0;
    float fine=sin(lathe)*(1.0-smoothstep(.45,2.6,fwidth(lathe)));
    float grain=.013+.032*smoothstep(.55,.88,metalness);
    roughnessFactor = clamp(roughnessFactor+fine*grain,.13,1.);
    diffuseColor.rgb *= 1.0 + .031*fine;
  `)}function mn(n,e=.72,t=.27,i=0){const r=[n,e,t,i].join();return ha.has(r)||(ha.set(r,new xs({color:n,metalness:e,roughness:t,emissive:n,emissiveIntensity:i})),ha.get(r).onBeforeCompile=G_),ha.get(r)}const Kn=mn(11845582,.91,.24),hi=mn(15199730,.95,.18),Yt=mn(6910592,.92,.31),yt=mn(2699065,.78,.265),Xn=mn(1448227,.48,.32),xt=mn(329227,.38,.43),qn=mn(14979125,.78,.26),di=mn(14869478,.36,.23);function ld(n,e){e.toneMapping=bh,e.toneMappingExposure=1.08;const t=512,i=256,r=new Float32Array(t*i*4);for(let c=0;c<i;c++)for(let h=0;h<t;h++){const u=h/t,l=c/i,d=(h+c*t)*4;let p=.035+.18*l+.37*Math.pow(l,6);l>.53&&l<.89&&(u>.045&&u<.11||u>.47&&u<.61||u>.765&&u<.81)&&(p=3.5),l>.73&&l<.82&&u>.15&&u<.38&&(p=5),l>.3&&l<.47&&(u>.8||u<.21)&&(p=1.7),l>.44&&l<.5&&u>.28&&u<.74&&(p=1.8),l>.89&&(p=1.12),l<.15&&(p=.07);const g=Math.max(0,1-Math.abs(u-.712)*67)*Math.max(0,1-Math.abs(l-.58)*3.7),M=Math.max(0,1-Math.abs(u-.24)*49)*Math.max(0,1-Math.abs(l-.57)*4.8);r.set([p*.92+g*2+M*4,p*.98+g*3.1+M*2.4,p*1.12+g*5+M,1],d)}const s=new xc(r,t,i,pn,Tn);s.mapping=Ca,s.needsUpdate=!0;const a=new Gl(e);n.environment=a.fromEquirectangular(s).texture,s.dispose(),a.dispose(),n.environmentIntensity=.72;const o=(c,h,u)=>{let l=new im(h,u);l.position.set(...c),n.add(l)};o([-3,6,4],16774629,1.76),o([2,2,-3],11194367,2.62),o([-4,-2,-2],16738844,1.18),n.add(new em(15265023,9987139,.43))}function W_(n,e){const t=n+"-"+e;if(zo.has(t))return zo.get(t);const i=new Map;function r(u,l,d=0,p=0,g=0,M=0){const m=u.index?u.toNonIndexed():u;m.translate(d,p,g).rotateY(M),i.has(l)||i.set(l,[]),i.get(l).push(m)}function s(u,l,d,p,g=u,M=80,m=0,f=0,y=0){r(new zr(g,u,d-l,M),p,m,(l+d)*.5,f,y)}function a(u,l,d,p,g=80){r(new Ac(u,l,6,g).rotateX(Sa/2),p,0,d)}function o(u,l,d,p,g,M=0,m=0){let f=new Zh(u.map(([b,x])=>new ve(b,-x))),y=new Ec(f,{depth:d,bevelThickness:p,bevelSize:p,bevelSegments:1,curveSegments:4});y.rotateX(-Sa/2),m&&y.applyMatrix4(new st().makeShear(m,0,0,0,0,0)).computeVertexNormals(),r(y,g,0,l,0,M)}function c(u,l,d,p,g=.084){s(g*1.2,d-.02,d+.008,xt,g*1.2,12,u,l,p),s(g,d+.009,d+.042,Kn,g*.94,8,u,l,p),s(g*.58,d+.042,d+.044,xt,g*.58,6,u,l,p)}if(e>=(n===0?8:5)){const u=e===(n===0?9:6),l=u?10:6,d=u?qn:di;for(let p=0;p<l;p++){const g=p*An/l;n===0?(o([[1.1,-.15],[1.94,-.25],[2.41,.13],[1.65,.18]],.68,.1,.035,d,g),o([[1.28,-.066],[1.88,-.15],[2.26,.081],[1.72,.094]],.81,.05,.018,p%2?"glow":"paint",g),c(1.46,0,.87,g)):n===1?(s(.21,-.12,.135,u?yt:Xn,.16,6,1.7,0,g),c(1.7,0,.14,g,.12)):n===2?(o([[1.33,-.29],[1.66,-.29],[1.84,.04],[1.61,.34],[1.33,.25]],-.54,.34,.043,"paint",g),s(.09,-.2,-.144,d,.12,6,1.61,0,g)):n===3?r(new nn(.095,.54,.135).rotateX(.34),d,.85,-.84,0,g):s(.042,-1.56,-1.39,d,.075,6,.22,0,g)}if(n===0&&a(1.09,.047,.88,"glow",l),n===1&&a(1.81,.035,.035,"glow",40),n===3)for(let p=0;p<4;p++)a(.83,.047,-.65-.125*p,p%2?d:"glow");n===4&&a(.28,.045,-1.49,"glow",l),e=(u?[3,0,3,4,3]:[1,4,0,3,2])[n]}if(n===0){const u=[6,4,5,3,8,6,2,4][e],l=[Kn,yt,hi,hi,Yt,hi,Kn,Yt][e];s(1.65,.14,.295,xt,1.69,36),s(1.69,.295,.36,"glow",1.68),s(1.67,.36,.43,yt,1.57,36),s(1.27,.425,.545,xt,1.12,24);for(let d=0;d<u;d++){let p=d*An/u;const g=[1,1.18,1.1,1.32,.74,1,1,1][e],M=(f,y,b,x,T,w=0)=>o(f.map(([A,L])=>[A,L*g]),y,b,x,T,p,w);if(e>=5){const f=e===5?[[1,-.46],[1.45,-.98],[2,-1.19],[2.27,-1.13],[1.96,-.64],[2.08,.23],[1.75,.94],[1.2,.71],[1.55,.17],[1.48,-.19]]:e===6?[[.24,-1.26],[.57,-2.13],[1.38,-2.08],[2.1,-1.37],[2.51,-.48],[2.42,.57],[1.92,1.52],[1.14,2.05],[.25,2.27],[.99,1.58],[1.28,.61],[1.07,-.26],[.49,-.79]]:[[.8,-.7],[1.69,-1.18],[2.15,-1.05],[2.4,-.8],[2.4,-.27],[2.14,-.18],[2.14,.18],[2.4,.27],[2.4,.8],[2.15,1.05],[1.69,1.18],[.8,.7]],y=b=>f.map(([x,T])=>[1.52+(x-1.52)*b,T*b]);if(M(y(.96),.035,.14,.035,Xn),M(f,.235,.126,.051,l),M(y(.9),.402,.038,.019,"shade"),e===5)M([[.82,-.34],[1.45,-.83],[2.05,-1.04],[1.73,-.51],[1.86,.24],[1.53,.65],[1.33,.47],[1.43,.06],[.85,.13]],.46,.14,.033,"paint"),M([[1.1,-.32],[1.82,-.88],[1.58,-.4],[1.65,.18],[1.42,-.17]],.613,.04,.015,"glow"),M([[1.74,.51],[1.96,.19],[1.83,-.4],[2.03,.2]],.46,.078,.009,yt),c(1.12,-.12,.648,p);else if(e===6)M([[.61,-1.46],[.86,-1.93],[1.55,-1.66],[2.14,-.84],[2.27,.16],[1.92,1.19],[.96,1.88],[1.5,.95],[1.45,.28],[.84,-.02],[.65,-.64]],.46,.145,.035,"paint"),M([[1.37,-1.67],[2.01,-.79],[2.13,.09],[1.86,1.03],[1.44,1.41],[1.84,.33],[1.79,-.54]],.608,.042,.017,yt),M([[1.91,-.66],[2.07,.06],[1.86,.91],[1.95,.055]],.65,.014,.012,"glow"),s(.33,.6,.67,qn,.295,12,1.26,-.96,p),c(1.26,-.96,.67,p,.165),c(1.71,.66,.627,p);else{M([[.83,-.6],[1.65,-1],[1.98,-.84],[1.96,.84],[1.65,1],[.83,.6]],.455,.145,.04,"paint");for(const b of[-1,1])M([[1.88,.34],[2.35,.34],[2.35,.73],[2.1,.97],[1.84,.85]].map(([x,T])=>[x,T*b]),.468,.17,.032,hi),c(1.61,.694*b,.633,p,.11);M([[1,-.28],[1.32,-.52],[1.88,-.44],[1.88,.44],[1.32,.52],[1,.28]],.59,.05,.024,yt);for(let b=0;b<3;b++){const x=1.16+b*.22;M([[x,-.31],[x+.105,-.31],[x+.25,0],[x+.105,.31],[x,.31],[x+.13,0]],.652,.015,.01,b===2?"glow":qn)}}continue}const m=e===3?[[.88,-.44],[1.61,-1.19],[2.35,-.71],[2.56,-.37],[2.18,-.44],[2.04,.1],[1.32,1.38],[.99,1.15],[1.13,.64]]:e===4?[[1,-.4],[1.94,-1.25],[2.4,-.98],[2.41,.4],[2.06,1.28],[1.4,1.29],[.89,.67]]:e===2?[[1,-.3],[1.4,-.9],[2.26,-.91],[2.1,-.46],[2.13,.06],[2.5,.54],[1.83,.6],[1.54,1.14],[1.17,.88]]:[[1.13,-.56],[1.84,-.91],[2.36,-.66],[2.47,-.17],[2.16,-.23],[2.02,.53],[1.44,1.23],[1.18,.95]];e===3&&(M([[.63,1.04],[.79,1.14],[1.15,1.2],[1.32,1.52],[.56,1.37],[.33,1.21]],.185,.16,.035,"paint"),M([[.53,1.22],[.87,1.25],[1.06,1.37],[.66,1.32]],.37,.012,.008,"glow"),M([[1.58,-.91],[1.68,-1.085],[2.25,-.737],[1.97,-.776]],.404,.02,.012,"glow")),e===4&&(M([[2.12,.13],[2.32,-.042],[2.29,.35],[2.11,.75]],.4,.06,.022,"paint"),c(2.2,.29,.483,p,.06)),M(m,.045,.225,.053,Xn),M(m,.268,.15,.045,l,-.03),M([[1.06,-.48],[1.56,-.935],[2.01,-.73],[2.225,-.56],[1.99,.09],[1.72,.46],[1.33,.44],[1.12,.24]],.409,.117,.045,xt,-.01),M([[1.05,-.41],[1.5,-.86],[1.94,-.68],[2.12,-.49],[1.87,.058],[1.53,.44],[1.08,.24]],.57,.15,.045,"paint",-.074),M([[1.31,-.46],[1.56,-.732],[1.91,-.57],[1.78,-.493],[1.52,-.495]],.766,.013,.01,"light",-.074),M([[1.63,-.13],[2,-.41],[1.82,.015],[1.53,.28]],.767,.014,.01,"shade",-.074),M([[.8,-.486],[1.21,-.56],[1.53,-.41],[1.17,.12],[.94,.69],[.677,.49]],.586,.16,.04,yt,-.056),M([[.745,.335],[1.12,-.266],[1.434,-.39],[1.14,.04],[.98,.45]],.777,.022,.012,hi,-.056),M([[1.473,.619],[1.96,.135],[1.936,.385],[1.51,.919]],.38,.097,.02,yt);for(let f=0;f<3;f++){const y=1.57+.104*f,b=.642-.11*f;M([[y-.02,b+.046],[y+.04,b-.02],[y+.061,b+.072],[y,b+.14]],.497,.01,.007,xt)}M([[2.074,-.691],[2.314,-.567],[2.374,-.31],[2.27,-.365]],.418,.05,.012,yt,-.025),c(1.34,.552,.452,p,.076),c(1.399,-.26,.672,p,.06)}s(.99,.43,.63,xt,.959,12),s(.944,.624,.743,Yt,.87,12),s(.88,.742,.789,"paint",.858,12),s(.824,.79,.829,xt,.81,12),s(.747,.83,.891,Kn,.705,12),s(.659,.89,.917,yt,.636,12),s(.6,.912,.933,xt,.581,12),a(.558,.014,.931,"glow",48);for(let d=0;d<12;d++){let p=d*Sa/6;o([[.746,-.099],[.809,-.074],[.805,.141],[.757,.116]],.83,.016,.006,d%2?"glow":Yt,p)}o([[-.443,-.239],[-.217,-.239],[.011,.111],[.22,-.239],[.435,-.239],[.067,.339],[-.056,.339]],.94,.024,.011,"paint"),o([[-.13,-.237],[.131,-.237],[0,-.028]],.944,.023,.006,"glow")}else if(n===1){const u=[Yt,hi,Kn,qn,di][e];s(1.71,-.28,.09,xt,1.77),s(1.77,-.19,.045,u,1.829,48),a(1.781,.029,-.098,xt);const l=[12,8,16,10,6][e];for(let d=0;d<l;d++){const p=d*An/l,g=4.53/l;o([[1.38,-g*.96],[1.95,-g],[2.013,-g*.29],[1.96,g],[1.4,g*.9]],-.162,.215,.039,u,p),o([[1.86,-g*.6],[2.016,-g*.22],[1.995,g*.37],[1.86,g*.06]],-.12,.074,.01,d%2?yt:"paint",p)}if(e===3&&(a(1.55,.082,.08,qn,56),a(1.42,.021,.108,"glow")),e===4)for(let d=0;d<6;d++){const p=d*An/6;s(.22,.094,.142,xt,.21,8,1.53,0,p),s(.125,.143,.155,"paint",.09,8,1.53,0,p)}a(1.24,.068,.084,yt),a(.93,.025,.087,"paint"),s(.74,.087,.12,Yt,.7,12),s(.645,.12,.151,yt,.638,12),s(.436,.151,.17,xt,.423,8);for(let d=0;d<8;d++)c(1.095,0,.079,d*An/8)}else if(n===2){let u=[Xn,di,yt,xt,Yt][e];s(1.17,-.645,-.214,xt,1.74,48),s(1.386,-.534,-.33,u,1.695,36),s(1.54,-.334,-.263,"glow",1.7),s(1.45,-.272,-.19,Xn,1.65),s(1.39,-.196,-.166,u,1.34,24),a(1.42,.019,-.172,"paint"),s(.93,-.166,-.132,xt,.912,24),a(.78,.055,-.126,Yt,24),s(.52,-.132,-.084,yt,.48,12),s(.34,-.084,-.078,xt,.33,6);let l=[8,6,12,10,5][e];for(let d=0;d<l;d++){let p=d*An/l,g=3.63/l;o([[.93,-.08],[1.255,-.168],[1.32,.014],[1.21,.14],[.94,.144]],-.16,.038,.014,d%3===0?"paint":Xn,p),c(1.53,-.04,-.196,p,.062),o([[1.08,-g*.6],[1.56,-g],[1.785,-g*.73],[1.698,g*.35],[1.325,g]],-.475,.191,.035,d%3===0?"paint":u,p),o([[1.49,-g*.74],[1.799,-g*.65],[1.732,-g*.119],[1.57,g*.14]],-.453,.09,.014,xt,p)}if(s(1.24,-.635,-.546,Yt,1.33,24),e===3)for(let d=0;d<3;d++)a(1.384+.1*d,.043,-.55+d*.085,d===1?"paint":yt,30);if(e===4)for(let d=0;d<5;d++)o([[1.1,-.38],[1.74,-.5],[1.91,0],[1.74,.5],[1.22,.35]],-.51,.149,.052,"paint",An*d/5);a(1.21,.036,-.623,"paint")}else if(n===3){let u=[qn,di,Kn,yt,qn][e];s(.57,-1.21,-.5,yt,1.15,14),s(1.06,-.51,-.471,u,1.018,14),s(.88,-.471,-.457,Xn,.854,14),a(.75,.03,-.455,"glow"),s(.56,-.459,-.398,"paint",.526,8),s(.43,-.397,-.371,Yt,.42,6),s(.27,-.37,-.356,xt,.26,6),s(.68,-1.071,-.924,"paint",.856,12),s(.868,-.921,-.76,u,1.036,12),s(.993,-.79,-.63,Xn,1.147,12);for(let l=0;l<12;l++){let d=l*An/12;o([[.573,-.118],[.8,-.096],[.841,.124],[.632,.105]],-1.024,.26,.028,l%2?"paint":u,d)}if(e===3)for(let l=0;l<3;l++)a(.686+l*.117,.044,-1.04+l*.14,l===1?"glow":"paint",48);if(e===4)for(let l=0;l<8;l++)o([[.51,-.05],[.97,-.22],[.88,.19],[.63,.25]],-1.002,.201,.025,qn,l*An/8);a(.616,.048,-1.098,xt),a(.526,.058,-1.135,u)}else{const u=[.202,.041,.255,.14,.211][e];if(s(.32,-1.31,-1.04,Yt,.486,16),s(.417,-1.047,-1.01,yt,.38,12),a(.33,.022,-1.009,"paint",24),s(.23,-1.014,-.95,xt,.208,8),s(.12,-.95,-.922,Kn,.112,6),s(.33,-1.347,-1.284,"paint",.422,16),e===3?(s(.26,-1.426,-1.34,hi,.383,24),r(new Ya(.195,32,16),"paint",0,-1.419)):s(u,-1.581,-1.346,[Xn,di,xt,di,Kn][e],.392,16),e===4)for(let l=0;l<10;l++)o([[.17,-.055],[.301,-.076],[.264,.02],[.19,.07]],-1.568,.122,.012,Yt,An*l/10);a(.342,.027,-1.405,yt,28),s(u*.7,-1.615,-1.575,e===1?di:yt,u,16),e===2&&a(.291,.034,-1.495,"paint",32)}const h=Array.from(i,([u,l])=>[u,V_(l)]);return zo.set(t,h),h}function $l(n,e=0){const t=new Dt;return n.forEach((i,r)=>{const s=Array.isArray(e)?e[r]:e,a=new Ke(Dn[s]),o={paint:mn(Dn[s],.5,.246,.12),glow:mn(Dn[s],.36,.24,1.25),light:mn("#"+a.clone().lerp(new Ke("#fffcde"),.25).getHexString(),.63,.21),shade:mn("#"+a.clone().multiplyScalar(.29).getHexString(),.76,.26)};let c=new Dt;for(const[h,u]of W_(r,i)){const l=r===1&&[Yt,hi,Kn,qn,di][i]===h?o.paint:r===2&&h===yt?o.shade:r===4&&h===Yt?o.paint:null;c.add(new lt(u,l||o[h]||h))}t.add(c)}),t}function $_(n){const e=new od({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),t=new zl,i=new Kt(30,1,.1,100),r=window.matchMedia("(prefers-reduced-motion: reduce)");ld(t,e);const s=new Dt;t.add(s);const a=new Map,o=new zl;o.environment=t.environment,o.environmentIntensity=1.1;for(const _ of t.children)_.isLight&&o.add(_.clone());const c=new Ka(-1,1,.8,-.8,.01,100);c.position.set(-2,6,10),c.lookAt(0,0,0);const h=document.createElement("canvas"),u=h.getContext("2d");function l(_,S=-1){const{ids:P}=_,k=ln(_),H=[S<0?k:k[S],S,S<0?P.join(""):P[S]].join();if(a.has(H))return a.get(H);c.position.set(-2,S>=2?-3.75:6,10),c.lookAt(0,0,0);let I=$l(P,k);S>=0&&(I=I.children[S]);const F=new Ei().setFromObject(I),X=2/Math.max(F.max.x-F.min.x,F.max.z-F.min.z,(F.max.y-F.min.y)*1.6);I.scale.setScalar(X*.94),I.position.copy(F.getCenter(new N)).multiplyScalar(-X*.94),o.add(I);let z=S<0?312:180,ee=z*.8;e.setSize(z,ee,!1),e.render(o,c),h.width=z,h.height=ee,u.drawImage(n,0,0),o.remove(I);const le=h.toDataURL();return a.size>110&&a.clear(),a.set(H,le),le}const d=[{seat:0,travel:2.07,delay:0},{seat:-.04,travel:.61,delay:.06},{seat:-.095,travel:-.3,delay:.12},{seat:-.18,travel:-1.12,delay:.06},{seat:-.29,travel:-1.87,delay:0}].map(_=>({..._,scale:1,insertion:1}));let p,g,M=!1,m=0,f=.12,y=.41,b=0,x=0,T=null,w=-1,A=!0;s.rotation.x=y;function L(_){const S=ln(_),P=[_.ids,S].join("/");P!==g&&(d.forEach((k,H)=>{p&&k.id!==_.ids[H]&&(k.insertion=0),k.id=_.ids[H]}),g=P,p=$l(_.ids,S),s.clear(),s.add(p))}function v(_){const S=Math.min(.05,(_-x)*.001);x=_;let P=n.clientWidth,k=n.clientHeight;if(!A||!P||!k||!p)return;const H=Math.min(devicePixelRatio,1.75);if(n.width!==Math.floor(P*H)||n.height!==Math.floor(k*H)){e.setSize(Math.floor(P*H),Math.floor(k*H),!1);const ee=document.scrollingElement;n.classList.toggle("scrollable",ee.scrollHeight>ee.clientHeight+1)}i.aspect=P/k;const I=M||w>=0,F=r.matches;m=F?Number(I):ui.clamp(m+S*(I?2.1:-2.5),0,1);const X=ui.smoothstep(m,0,.88),z=Math.max(6.24,i.aspect*6.12)+X*Math.max(.2,i.aspect*3.5);i.position.z=z/(2*Math.tan(Math.PI/12)*i.aspect),i.updateProjectionMatrix(),F&&(b=0),!T&&!F&&(f+=b*S,b*=Math.exp(-S*4),I||(f+=S*.205)),s.rotation.x=T||F?y:ui.damp(s.rotation.x,y,15,S),s.rotation.z=-.145+X*.145,s.position.y=.2+(F?0:Math.sin(_*.0019)*.047),p.rotation.y=f,p.children.forEach((ee,le)=>{const ue=d[le],ne=ui.smootherstep(m,ue.delay,ue.delay+.88),pe=le===w?1+.13*ne:1;ue.scale=F?pe:ui.damp(ue.scale,pe,16,S),ue.insertion=F?1:Math.min(1,ue.insertion+S/.32);const Pe=Math.cos(ue.insertion*7)*(1-ue.insertion)**3,fe=.13*Math.sin(Math.PI*ne)+.23*Pe;ee.rotation.y=le%2?-fe:fe,ee.position.y=ue.seat+(ue.travel+Math.sign(ue.travel)*.16*Pe)*ne,ee.scale.setScalar(ue.scale)}),e.render(t,i)}return n.onpointerdown=_=>{if(!_.isPrimary)return;const S=_.pointerType==="touch";S||_.preventDefault(),n.setPointerCapture(_.pointerId),T={id:_.pointerId,x:_.clientX,y:_.clientY,pending:S&&n.classList.contains("scrollable")},b=0},n.onpointermove=_=>{if(T?.id!==_.pointerId)return;const S=_.clientX-T.x,P=_.clientY-T.y;if(T.pending){if(Math.hypot(S,P)<6||Math.abs(P)>Math.abs(S))return;T.pending=!1}f+=S*.012,y=ui.clamp(y+P*.008,-.81,1.46),b=ui.clamp(S*.29,-5,5),T.x=_.clientX,T.y=_.clientY},n.onlostpointercapture=_=>{T?.id===_.pointerId&&(T=null)},n.ondblclick=()=>{y=.41,f=0,b=0},{photo:l,update:L,render:v,explode(_){M=_,y=_?.31:.41},select(_){w=_,y=_>=0||M?.32:.41},visible(_){A=_}}}let Je,Zn,Ea,Tr,Xl,jn=!1,Yl=[];try{jn=localStorage.getItem("vortex.sound")==="off"}catch{}const Cc=(n,e,t)=>Math.min(t,Math.max(e,n));async function Za(n){if(!(jn||n?.isTrusted===!1||!Je)&&!(Je.state!=="suspended"&&Je.state!=="interrupted"))try{await Je.resume()}catch{}}function ja(){if(jn||!window.AudioContext)return!1;if(!Je){try{Je=new AudioContext({latencyHint:"interactive"})}catch{return!1}const n=Je.createDynamicsCompressor();n.threshold.value=-13,n.ratio.value=6,n.attack.value=.003,n.release.value=.14,Zn=Je.createGain(),Zn.gain.value=.44,Zn.connect(n).connect(Je.destination),Tr=Je.createGain(),Tr.connect(Zn),Ea=Je.createGain(),Ea.connect(Zn);const e=Je.createBiquadFilter();e.type="lowpass",e.frequency.value=3200,e.channelCount=1,e.channelCountMode="explicit",Ea.connect(e);for(const[i,r,s]of[[.021,-4,.14],[.043,4,.085]]){const a=Je.createDelay(.05),o=Je.createGain();a.delayTime.value=i,o.gain.value=s,e.connect(a).connect(o).connect(Pc(r))}Xl=Je.createBuffer(1,Je.sampleRate*2,Je.sampleRate);const t=Xl.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;Za()}return Je.state==="running"||Je.state==="suspended"&&Je.currentTime===0}function cd(){jn=!jn;try{localStorage.setItem("vortex.sound",jn?"off":"on")}catch{}jn?Ta():Je?Za():ja(),Zn&&Zn.gain.setTargetAtTime(jn?0:.44,Je.currentTime,.012)}function ka(){return jn}function Pc(n,e=Zn){const t=Je.createStereoPanner();return t.pan.value=Cc(n/7,-.85,.85),t.connect(e),t}function ud(n,e,t="bandpass"){const i=Je.createBufferSource(),r=Je.createBiquadFilter();return i.buffer=Xl,i.loop=!0,r.type=t,r.frequency.value=n,r.Q.value=e,i.connect(r),{source:i,filter:r}}function hd(n,e,t=Zn){const i=Pc(n,t),r=Je.currentTime;function s(c,h,u,l){const d=Je.createGain(),p=u*e;return d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(p,c+l),p>0&&d.gain.exponentialRampToValueAtTime(p*.002,c+h*.91),d.gain.linearRampToValueAtTime(0,c+h),d.connect(i),d}function a(c,h,u,l,d=0,p="sine"){const g=Je.createOscillator(),M=r+d;g.type=p,g.frequency.setValueAtTime(c,M),g.frequency.exponentialRampToValueAtTime(h,M+u*.84),g.connect(s(M,u,l,.0015)),g.start(M),g.stop(M+u)}function o(c,h,u,l,d,p=0,g=.001){const{source:M,filter:m}=ud(c,u),f=r+p;m.frequency.setValueAtTime(c,f),m.frequency.exponentialRampToValueAtTime(h,f+l),m.connect(s(f,l,d,g)),M.start(f,Math.random()),M.stop(f+l)}return{tone:a,spray:o}}function Zu({x:n,intensity:e,kind:t,special:i,ground:r,ability:s,blocked:a,boosted:o,critical:c,parried:h,ejected:u}){if(!ja())return;const l=t==="wall",d=e,{tone:p,spray:g}=hd(n,(l?.47:i?1.02:.94)*(.34+.66*d),Ea);if(!l){const y=Je.currentTime;Tr.gain.cancelScheduledValues(y),Tr.gain.setTargetAtTime(1-.56*d,y,.004),Tr.gain.setTargetAtTime(1,y+.034,.056)}const M=(l?.66:1)*(.91+Math.random()*.18)*(1.1-d*.17);g([4300,7350,6100][r],1550,.67,.056,1.04),g(1340,280,1,.13,.75,.003),p((l?113:167)+d*54,41,.19+.11*d,o?.96:.8);const m=M*[725,922,818][r];[1,1.743,2.31,3.76,5.12].forEach((y,b)=>{const x=m*y;p(x,x*.994,(.26+d*.12)*[.9,1.35,1.16][r]/(1+.22*b),.23/(1+b*.56),.002+b*9e-4)});const f=l?2:[3,4,3][r];for(let y=0;y<f;y++){const b=.019+y*.026+Math.random()*.022;g([1180,7580,4950][r]*(.75+Math.random()*.55),[380,4620,1800][r],1.8,.047,.47/(1+y*.34),b)}if(l)g([940,3400,5700][r],[260,1400,2200][r],.85,.13+d*.23,.63,.014,.021);else if(u)g(2950,175,1.05,.68,.86,.051,.098),p(491,61,.54,.28,.067,"triangle");else if(h)p(1620,1700,.51,.24,.017),p(2840,2824,.36,.13,.021),g(740,6200,1.4,.3,.74,.013,.04);else if(a)p(770,430,.28,.37),g(5600,250,.81,.32,.59,.006),s===2&&p(245,920,.24,.21,.046,"triangle");else if(i)switch(p(106,38,.54,.78,.024),s){case 0:g(4200,150,.64,.48,.95,.011,.034);break;case 1:for(const y of[.012,.074])g(7100,1560,1.7,.14,.87,y);break;case 3:for(const y of[.018,.056,.079,.153])g(8800,740,1,.076,.64,y);break;case 4:g(2200,7600,2,.49,.67,.074,.078),p(2582,2334,.62,.11,.079);break;case 5:g(2940,390,1.2,.4,.7,.013,.06),g(390,3030,1.2,.28,.51,.119,.048);break;case 6:g(210,2940,2.1,.39,.83,.027,.13),p(256,836,.32,.18,.075);break;case 7:p(290,82,.27,.52,.048,"triangle"),g(1270,192,.86,.25,.7,.042);break;case 8:for(const y of[2498,2527,4136])p(y,y*.95,.36,.083,.035);break;case 9:g(490,5200,.86,.45,.74,.021,.096),p(125,384,.39,.28,.067,"triangle");break}else c&&(g(4200,670,.85,.18,.88,.013),p(227,42,.42,.74,.04),p(1650,680,.18,.16,.074,"triangle"))}function Lt(n="click",e=1,t=1){if(!ja())return;const{tone:i,spray:r}=hd(0,e);if(n==="warning")r(550,3650,3,.32,.7),i(215,550,.28,.25,0,"triangle");else if(n==="brake")r(3200,280,1.23,.45,1.1),i(243,65,.37,.28,0,"triangle");else if(n==="claim"||n==="lap")r(380,2900,1.6,.47,.65,0,.1),i(180,n==="claim"?555:908,.38,.23,0,"triangle");else if(n==="start")r(380,5400,1.15,.65,1.55,0,.066),i(54,344,.56,.38,0,"triangle"),i(224,53,.33,.72,.025);else if(n==="attack"||n==="feint")r(310,4120,1.7,.32,1.46,.002,.052),i(150,52,.24,.65);else if(n==="dodge")r(3700,530,1.35,.25,.93,0,.024),r(470,3e3,1.6,.17,.49,.061,.026);else if(n==="avoid")r(1550,6650,1.65,.24,.57,0,.04),i(790,1460,.19,.093,.008);else if(n==="breaker")i(335,118,.15,.32,0,"triangle"),r(1530,390,1.45,.18,.9,.017);else if(n==="release")r(5700,320,.8,.3,1.11,0,.014),i(193,41,.32,.66,.012);else if(n==="breakGuard")r(6900,2400,1.5,.13,.75,.045),i(2360,418,.24,.16,.038,"triangle");else if(n==="combo")r(720,4500,1.3,.23,.56,.033,.054),i(245,809,.21,.13,.072,"triangle");else if(n==="shatter"){const s=[.662,.683,.713,.743,.775],a=Cc(t,.5,2);for(const[o,c]of s.entries()){const h=(810+Math.random()*1750)*a;i(h,h*.97,.19/a,.126/(1+o*.34),c/a),r(4800*a,650*a,1.1,.061/a,.64/(1+o*.31),c/a)}}else n==="defense"?(r(5200,720,1.3,.46,.88),i(260,645,.33,.26),i(911,1660,.21,.093)):n==="special"?(r(270,5100,.82,.51,1.42,0,.13),i(76,622,.46,.24,0,"triangle"),i(128,38,.32,.63,.09)):n==="equip"||n==="upgrade"?(r(4100,540,1.3,.096,.43),i(187,66,.19,.46),i(1717,1480,.085,.096,.026),n==="upgrade"&&(r(320,3800,.73,.46,.57,.02,.084),i(286,917,.35,.18,.07),i(795,750,.44,.134,.15))):i(743,403,.075,.12,0,"triangle")}function X_(){const n=Je.createOscillator(),e=Je.createOscillator(),t=Je.createGain(),i=Je.createGain(),r=Pc(0,Tr),{source:s,filter:a}=ud(520,1.23),o=Je.createGain();return i.gain.value=0,o.gain.value=.48,t.gain.value=.26,n.type="triangle",n.connect(i),e.connect(t).connect(i),a.connect(o).connect(i),i.connect(r),n.start(),e.start(),s.start(0,Math.random()),{o:n,h:e,layer:t,amp:i,filter:a,drag:o,balance:r,source:s}}function Y_(n,e,t){if(!ja())return;const i=Je.currentTime,r=(s,a)=>s.setTargetAtTime(a,i,.044);n.forEach((s,a)=>{const o=Yl[a]??=X_(),c=Math.min(1,Math.hypot(s.vx,s.vz)/11),h=s.rpm/600,u=s.hp?.[4]<=50||s.stun>0,l=Math.sin(s.spin??0)*(u?.12:.015),d=s.evasion||s.lift>0?0:1,p=s.wind>0?1-s.wind:0,g=(36+h*103+c*18+a*8)*(1+l);r(o.o.frequency,g),r(o.h.frequency,g*(2.87+3.8*p)),r(o.layer.gain,.22+p*.6+(s.flow==="orbit"?.11:0)),r(o.filter.frequency,[512,1140,2100][e]+c*710+h*420),r(o.drag.gain,[.99,.45,.72][e]*(.82+c+l*3)*d),r(o.amp.gain,.021+h*.05+c*.024+(s.buff>0?.026:0)),r(o.balance.pan,Cc(t(s)/7,-.82,.82))})}function Ta(){for(const{o:n,h:e,amp:t,source:i}of Yl){t.gain.setTargetAtTime(0,Je.currentTime,.016);for(const r of[n,e,i])r.stop(Je.currentTime+.11)}Yl=[]}const dd="(any-pointer: coarse), (max-width: 800px), (max-height: 540px)",K_=`<div class="steering" role="group" aria-label="Yön çubuğu">
  <div class="stick">
    <div class="bearing"><i></i><i></i><i></i><i></i></div>
    <div class="knob"><span></span></div>
  </div>
</div>`;function q_(n,e,t){const i=Math.hypot(n,e);if(t<=0||i<=t*.13)return{x:0,z:0};const r=Math.min(1,(i/t-.13)/.87)/i;return{x:n*r,z:e*r}}function Z_(n,e,t){let i,r,s,a,o,c=null;function h(){r&&(r.classList.remove("steering-now"),r.style.removeProperty("--dx"),r.style.removeProperty("--dy"),r.style.removeProperty("--angle"),c=r=i=null)}function u(l){if(!r||i!==l.pointerId)return;const d=l.clientX-a,p=l.clientY-o;c=q_(d,p,s);const g=s/Math.max(s,Math.hypot(d,p));r.style.setProperty("--dx",d*g+"px"),r.style.setProperty("--dy",p*g+"px"),r.style.setProperty("--angle",Math.atan2(p,d)+Math.PI/2+"rad")}e(n,"pointerdown",l=>{const d=l.target.closest(".steering");if(!d||r||l.button!==0||!t())return;l.preventDefault(),d.setPointerCapture(l.pointerId),i=l.pointerId,r=d.querySelector(".stick");const p=r.getBoundingClientRect();a=p.left+p.width/2,o=p.top+p.height/2,s=Math.max(1,p.width*.32),r.classList.add("steering-now"),u(l)}),e(n,"pointermove",u);for(const l of["pointerup","pointercancel","lostpointercapture"])e(n,l,d=>{d.pointerId===i&&h()});return{cancel:h,read:()=>c}}function j_(){let n=[],e=[],t=0,i=[];const r=o=>({...o,hp:o.hp.slice()});function s(o){o.kind==="ability"||o.kind==="release"?i.push({...o,s:{sign:o.s.sign,index:o.s.index}}):(o.kind==="hit"||o.kind==="wall")&&i.push({...o})}function a(o,c){for(let u=c;u<o.events.length;u++)s(o.events[u]);if(++t%3&&!o.result&&!i.length)return;const h={a:r(o.a),b:r(o.b),time:o.time,field:o.field,result:o.result,launched:!0,events:i};for(i.some(u=>u.kind==="hit")?e=[...n,h]:e.length&&h.time-e[0].time<2.3&&e.push(h),i=[],n.push(h);n[0].time<o.time-1.55;)n.shift()}return{record:a,capture:s,get frames(){return e.length?e:n}}}const J_=["x","z","spin","lift","stagger","energy","vx","vz"];function ju(n,e,t){const i={...n};for(const r of J_)i[r]=n[r]+(e[r]-n[r])*t;return i}function Q_(n,e,t){const i=n[e],r=n[e+1];if(!r||t<=i.time)return i;const s=Math.min(1,(t-i.time)/(r.time-i.time));return{...i,time:t,a:ju(i.a,r.a,s),b:ju(i.b,r.b,s)}}const Ju=["Vuruş −%25","Devir −%15","Savunma −%25","Enerji kazanımı −%25","Yön tutuşu zayıf"],ys=(n,e)=>n.hp[e]<=50;function Qu(n,e,t,i,r){const s=!r&&!e.stun&&(e.chasing||e.sling>0)&&t>=2;s&&e.critical++;const a=(i+e.index%5)%5,o=(t*4.8+1.2)*(s?1.4:1);for(let c=0;c<5;c++){const h=ys(n,c);n.hp[c]=Math.max(0,n.hp[c]-o*(c===a?.64:.09)),!h&&ys(n,c)&&(c===0&&(n.hit*=.75),c===2&&(n.guard*=.75))}return s&&n.hp.filter(c=>c===0).length>=2&&(n.shattered=!0,n.energy=0),s}const Oo=ui.clamp,ex=Math.tan(Math.PI/9);function tx(){const n=new Ka(-9,9,7,-7,.1,100),e=new Kt(40,1,.09,180),t=new N,i=new sm,r=new fi(new N(0,1,0),0);let s,a,o,c=!1,h=20;function u(){s=.48,a=.7,o=1,t.set(0,.48,0)}function l(b){c=b,u()}function d(b,x){return c?{x:Math.cos(s)*b+Math.sin(s)*x,z:Math.cos(s)*x-Math.sin(s)*b}:{x:b,z:x}}function p(b,x){const T=d(b,x);t.x+=T.x,t.z+=T.z;const w=Math.hypot(t.x,t.z);w>6.6&&(t.x*=6.6/w,t.z*=6.6/w)}function g(b,x){s-=b*.008,a=Oo(a+x*.006,.09,1.54)}function M(b){o=Oo(o*Math.exp(Oo(b,-.65,.65)),3.8/h,1.65)}function m(b,x,T,w,A=0){const L=c?e:n;if(c){e.aspect=b/x,h=7.65/(ex*Math.min(1,e.aspect));const v=Math.max(3.8,h*o),_=v*Math.cos(a);e.position.set(_*Math.sin(s),v*Math.sin(a),_*Math.cos(s)).add(t),e.lookAt(t)}else{const v=Math.max(14.95,b/x*13.2),_=v*x/b;n.left=-v*.5,n.right=v*.5,n.top=_*.5,n.bottom=-_*.5,n.position.set(T*.57,17,11.3+A*.57),n.lookAt(T*.57,0,.04+A*.57)}return L.zoom=c?1:1+w,L.updateProjectionMatrix(),L.updateMatrixWorld(),L}function f(b){const x=b.currentTarget.getBoundingClientRect();return i.setFromCamera(new ve((b.clientX-x.left)/x.width*2-1,1-(b.clientY-x.top)/x.height*2),n),i.ray.intersectPlane(r,new N)}function y(b){return c?(b.x-t.x)*Math.cos(s)-(b.z-t.z)*Math.sin(s):b.x}return l(!1),{draw:m,target:f,toggle:l,reset:u,pan:p,direction:d,get panScale(){return o},orbit:g,dolly:M,stereo:y,get enabled(){return c}}}function nx(n,e,t,i){const r=new Map;function s(c){r.delete(c.pointerId)}function a(){r.clear()}function o(c,h){const u=15*n.panScale/Math.max(1,Math.min(e.clientWidth,e.clientHeight));n.pan(-c*u,-h*u)}t(e,"pointerdown",c=>{i()&&(c.preventDefault(),e.setPointerCapture(c.pointerId),r.set(c.pointerId,c))}),t(e,"pointermove",c=>{const h=r.get(c.pointerId);if(!h||!i())return;const u=c.clientX-h.clientX,l=c.clientY-h.clientY;if(r.set(c.pointerId,c),r.size===2){const d=[...r.values()].find(g=>g.pointerId!==c.pointerId),p=g=>Math.max(10,Math.hypot(g.clientX-d.clientX,g.clientY-d.clientY));n.dolly(Math.log(p(h)/p(c))),o(u*.5,l*.5)}else r.size===1&&(c.buttons&6||c.shiftKey?o(u,l):n.orbit(u,l))});for(const c of["pointerup","pointercancel","lostpointercapture"])t(e,c,s);return t(e,"contextmenu",c=>{i()&&c.preventDefault()}),t(e,"wheel",c=>{i()&&(c.preventDefault(),n.dolly(c.deltaY*(c.deltaMode===0?.0014:.045)))}),a}const Bo=2*Math.PI,fd=(n,e,t)=>Math.max(e,Math.min(t,n)),dn={radius:1.48,hold:.85,inner:2.22,outer:5.65,lapWindow:4},ix={center:"Merkez",left:"Sol tur",right:"Sağ tur",pursue:"Takip",cut:"Ön kesme",evade:"Kaçınma",intercept:"Tur kesme"};function rx(){return{route:"pursue",flow:null,disrupted:0,centerClock:0,intent:null,capture:0,centerTime:0,centerBoost:0,lap:0,winding:0,orbitBoost:0,sling:0,laps:0,launches:0,braking:0,wallDrag:0,recoil:0,stun:0,brakes:0,grace:0,lastInput:null,lastBearing:null,idle:0,planUntil:0,plan:"pursue",dwell:0,stationed:!1}}function Ms(n){return(n.boost>0?1.23:1)*(n.haste>0?1.2:1)*(1+Math.max(n.centerBoost,n.orbitBoost))*(1-.25*n.braking/1.2)*(1-.2*n.wallDrag)}function Un(n){return!n.out&&Math.hypot(n.x,n.z)<=dn.radius}function an(n){return n==="left"||n==="right"}function Fa(n){n.lap=0,n.winding=0,n.lastBearing=null,n.idle=0}function sx(n,e,t=!1){if(t||n.lap>0||n.orbitBoost>0){const i=n.lap>.23||n.orbitBoost>=.06;Fa(n),n.flow=null,n.orbitBoost=0,t&&(n.centerBoost=0,n.disrupted=1.8),(t||i)&&e.push({kind:"interrupt",s:n,cyclone:t})}}function ax(n,e,t,i,r){const s=n.lastInput;if(n.grace=Math.max(0,n.grace-e),!t||n.chasing){s&&(s.age+=e)>.18&&(n.lastInput=null);return}const a=Math.hypot(n.vx,n.vz),o=i,c=(n.vx*o.x+n.vz*o.z)/Math.max(.001,a),h=s&&(s.x*o.x+s.z*o.z<-.45||an(o.mode)&&an(s.mode)&&o.mode!==s.mode);a>3.2&&n.recoil<=0&&n.grace<=0&&n.braking<=0&&(h&&c<-.32||o.mode==="manual"&&c<-.84)&&(n.braking=1.2,n.brakes++,n.vx*=.55,n.vz*=.55,n.sling=0,n.orbitBoost=n.centerBoost=0,Fa(n),r.push({kind:"brake",s:n})),n.lastInput={...o,age:0}}function ox(n,e){const{a:t,b:i,time:r}=n;if(r<.65||i.stun>0)return;if(i.read&&(i.read==="right"||i.read==="left")&&t.route===i.read&&t.lap>.04&&!t.active&&!i.stationed){i.plan="intercept",i.planUntil=r+.22;return}const s=kd(t,i,r);if(s){i.plan=s,i.planUntil=r;return}const a=[2,6].includes(i.index)?"guard":[3,5].includes(i.index)?"racer":"hunter";if(r<i.planUntil)return;const o=Math.floor(r/5.8)+e,c=o%2?"left":"right";let h="pursue",u=.65;i.level===1&&a==="guard"&&o%3!==1?u=1.2:i.sling>0||t.sling>0?(h="cut",u=.85):an(t.route)&&t.lap>.38?(h="cut",u=1.35):t.stationed&&i.plan!=="pursue"?(h="pursue",u=1.65):i.plan==="center"&&!i.stationed&&Un(t)?(h=c,u=3.95):i.capture>=1&&i.dwell<2.8?(h="center",u=.5):a==="guard"&&i.dwell<2.8&&(o%3!==0||r<4)?(h="center",u=2.8):a==="racer"&&!an(i.plan)&&i.sling<=0&&o%3!==2?(h=c,u=4.4):a==="hunter"&&o%3===1&&!Un(t)?(h="center",u=2.35):r>4&&o%4===0&&!an(i.plan)&&!Un(t)?(h=c,u=3.95):u=1.25,i.plan=h,i.planUntil=r+u}function lx(n,e,t,i,r,s,a){const o=!!t||an(n.plan),c=n.chasing?"cut":t?.mode??(t?"manual":n.plan),h=Math.hypot(n.x,n.z),u=h>1e-5?n.x/h:n.sign,l=h>1e-5?n.z/h:0,d=c==="right"?1:-1,p=Math.hypot(e.x-n.x,e.z-n.z)||1;let g=0,M=0;if(n.chasing)g=(e.x-n.x)/p,M=(e.z-n.z)/p;else if(c==="center")g=-u,M=-l;else if(an(c))g=-d*l,M=d*u;else if(c==="manual")g=t.x,M=t.z;else if(c==="evade"){const m=Math.atan2(n.z-e.z,n.x-e.x),f=(n.z*e.x-n.x*e.z>0?1:-1)*.85;g=Math.cos(m+f)-.22*n.x,M=Math.sin(m+f)-.22*n.z;const y=Math.max(1,Math.hypot(g,M));g/=y,M/=y}else if(c==="intercept"){const m=vh(n,e,p);g=Math.cos(m),M=Math.sin(m)}else if(c==="cut"){const m=fd(p/12,.06,.38),f=Math.atan2(e.z-n.z+e.vz*m,e.x-n.x+e.vx*m);g=Math.cos(f),M=Math.sin(f)}else{const m=Math.sin(i*(n.sign===1?1.24:1.42)+n.sign*1.8+r*.7),f=Math.atan2(e.z-n.z+e.vz*.15,e.x-n.x+e.vx*.15)+n.sign*(.96-1.04*m);g=Math.cos(f),M=Math.sin(f)}return ax(n,s,o&&c!=="center",{x:g,z:M,mode:c},a),n.route=c,{tx:g,tz:M,nx:u,nz:l,side:d,mode:c}}function cx(n,e,t,i,r,s,a,o){const{tx:c,tz:h,nx:u,nz:l,side:d,mode:p}=e,g=Math.hypot(n.x,n.z),M=Ms(n);let m=c*s*a*M-n.vx*o-n.x*r,f=h*s*a*M-n.vz*o-n.z*r;if(!n.recoil&&(p==="center"||an(p))){const y=(5.9+n.speed*.031)*M*(n.slow>0?.55:1)*(.82+.18*n.energy/100);if(p==="center"){const T=Math.min(y*1.12,g*4.2);m=(-u*T-n.vx)*6.2*i,f=(-l*T-n.vz)*6.2*i}else{const T=n.vx*u+n.vz*l,w=-n.vx*l+n.vz*u,A=fd((3.85-g)*14-5.7*T,-32,28)*i-w*w/Math.max(g,1.8),L=(d*y-w)*4.4*i;m=u*A-l*L,f=l*A+u*L}const b=(p==="center"?32:35)*i*(n.slow>0?.62:1),x=Math.max(1,Math.hypot(m,f)/b);m/=x,f/=x}n.vx+=t*m,n.vz+=t*f}function eh(n,e,t,i){n.braking=Math.max(0,n.braking-t),n.sling=Math.max(0,n.sling-t);const r=Math.hypot(n.x,n.z);n.flow=null,n.disrupted=Math.max(0,n.disrupted-t);const s=!n.disrupted&&Un(n)&&!Un(e)&&Math.hypot(n.vx,n.vz)<3.6&&!n.recoil&&!n.stun,a=n.capture;n.capture=s?Math.min(1,n.capture+t/dn.hold):0,n.capture>1-1e-8&&(n.capture=1),n.stationed=n.capture===1,n.stationed?(n.flow="center",n.dwell+=t,n.centerTime+=t,n.centerBoost=Math.min(.3,n.centerBoost+t*.15),a<1&&(n.centerBoost=Math.max(.15,n.centerBoost),i.push({kind:"claim",s:n}))):(n.dwell=0,n.centerClock=0);const o=Math.atan2(n.z,n.x);let c=!1;if(r<dn.inner||r>dn.outer||n.out||n.disrupted||n.stun>0||n.braking>0)Fa(n);else{if(n.lastBearing!==null){const h=Math.atan2(Math.sin(o-n.lastBearing),Math.cos(o-n.lastBearing));Math.abs(h)>1e-4&&(n.winding||(n.winding=Math.sign(h)),n.lap+=h*n.winding/Bo,n.lap<0&&(n.winding*=-1,n.lap*=-1),n.lap>=1-1e-8&&(n.lap=Math.max(0,n.lap-1),n.laps++,n.sling=dn.lapWindow,i.push({kind:"lap",s:n})),c=h*n.winding>0&&Math.abs(h)/t>.5,c?n.orbitBoost=Math.min(.4,n.orbitBoost+.2*Math.abs(h)/Bo):n.orbitBoost=Math.max(0,n.orbitBoost-.25*Math.abs(h)/Bo))}n.lastBearing=o,n.idle=c?0:n.idle+t,n.idle>.48&&Fa(n)}!c&&(n.lastBearing===null||n.idle>.15)&&(n.orbitBoost=Math.max(0,n.orbitBoost-t*.115)),c&&!n.recoil&&!n.chasing&&(an(n.route)||n.route==="manual"||n.lap>.12)&&(n.flow="orbit",n.orbitBoost=Math.max(n.orbitBoost,n.centerBoost)),n.stationed||(n.centerBoost=Math.max(0,n.centerBoost-t*.115))}const rs=6,th=.83,Kl=5.25,pd=1.5,nh=.36,da=n=>n*.65,Ur=n=>!n.out&&n.stun>0&&Math.hypot(n.x,n.z)>=Kl,ql=(n,e)=>Math.max(n.stun,e==="attack"?n.attackWait:n.cooldown),gr=(n,e,t)=>Math.min(t,Math.max(e,n)),Vt=(n,e)=>Object.hasOwn(n.set,e)&&n.charge>=n.set[e].cost&&ql(n,e)<=0&&n.energy>0&&!n.out;function fa(n,e){n.setBonus==="reactor"&&(e=Math.round(e*1.2)),ys(n,3)&&(e=Math.round(e*.75));const t=n.charge;return n.charge=Math.min(Cn.max,t+e),n.charge-t}const md=(n,e)=>1.85*(6+e*.01*(13+n*.13)),Zl=n=>Math.round(md(n,100)*30/Math.PI),ux=n=>(ys(n,1)?.85:1)*Ms(n)*md(n.speed,n.energy)*(n.active==="ring"?1.27:n.chasing?1.12:1)*(n.slow>0?.57:1);function hx(n,e,t,i=1,r={},s=[],a=1,o={}){const c=Ft[t];function h(v,_){const S=Ar(v,_===1?r:{}),P=S.fits[t];return{...S,...rx(),guard:S.setBonus==="reactor"?Math.max(0,S.guard-5):S.guard,...Pd(),metal:Cd(v),boost:0,lift:0,vertical:0,hp:[100,100,100,100,100],shattered:!1,fit:P,x:-3.15*_,z:1.9*_,vx:0,vz:0,energy:100,mass:1+(S.bal+S.hit-100)/290,loss:0,set:nc(S.index,s[_===1?0:1]),charge:0,cooldown:0,attackWait:0,parryReady:!1,recovery:0,active:null,chasing:!1,casts:0,wallTimer:0,buff:0,spin:0,rpm:Zl(S.speed),slow:0,stagger:0,out:!1,sign:_}}const u=h(n,1),l=h(e,-1);l.level=os(0,a),l.read=o.read,l.personality=o.personality,l.thinkAt=0,l.threatAt=null,l.guardedAt=null;const d={a:u,b:l,field:Nc(o.world,0,0),time:0,hits:0,events:[],result:null,launched:!1};let p=2.7+i%7*.43,g=0,M=!1,m=null;function f(v,_,S){const P=Math.hypot(_.x-v.x,_.z-v.z)||1;if(v.level>=3&&v.chasing&&_.flow==="orbit"){const k=Math.min(.46,P/S)*(.57+.08*v.level),H=vh(v,_,P,k);v.vx=Math.cos(H)*S,v.vz=Math.sin(H)*S;return}v.vx=(_.x-v.x)/P*S,v.vz=(_.z-v.z)/P*S}d.launch=(v=0,_=0,S)=>{d.launched||(d.launched=!0,u.grace=l.grace=.32,f(u,{x:v,z:_},8+u.speed*.042),o.pvp?f(l,S??{x:0,z:0},8+l.speed*.042):f(l,{x:-.7,z:-1.2},7.6+l.speed*.034))};function y(v,_,S){if(!d.launched||d.result||!Vt(v,S))return!1;const P=v.set[S],k=S==="special",H=k&&v.index===2;return v.charge-=P.cost,v.casts++,v.active=P.id,v.chasing=S==="attack"||k&&!H,v.cooldown=v.attackWait=v.recovery=k?3:2,v.parryReady=S==="defense",v.avoided=!1,Ld(v,_,S),v.buff=v.active==="shield"?wa.duration:H?3:v.chasing?1.45:2,(S==="dodge"||S==="feint")&&(v.buff=S==="dodge"?.32:.62,v.attackWait=v.cooldown=v.recovery=S==="dodge"?.68:.82),S==="breaker"&&(v.buff=2.25,v.cooldown=v.attackWait=v.recovery=3),v.recoil=0,v.lastInput=null,v.grace=.45,v.chasing&&f(v,_,(k?13.5:11.5)+v.speed*.022),v.active==="anchor"&&(v.slow=0,f(v,{x:0,z:0},Math.min(7,2*Math.hypot(v.x,v.z)))),d.events.push({kind:"ability",s:v,move:P,slot:S,x:v.x,z:v.z,angle:Math.atan2(_.z-v.z,_.x-v.x)}),!0}d.use=(v="special")=>y(u,l,v),o.pvp&&(d.useRival=v=>y(l,u,v));function b(){if(l.stun>0)return;const v=Math.hypot(l.x-u.x,l.z-u.z),_=l.level>=4,S=l.level===5,P=(S||l.personality==="Fırsatçı"&&l.level>=2)&&u.stun>0,k=l.read==="shield"||u.habits.shield>=2&&u.habits.shield>=u.habits.casts*.5,H=u.chasing||u.feint>0&&u.habits.bluff<=2;if(_){l.threatAt=H?l.threatAt??d.time:null;const ue=(S?.16:.26)-(l.personality==="Savunmacı"?.05:0);if(l.threatAt!==null&&d.time-l.threatAt>=ue&&v<(S?4.7:5.6)&&(Vt(l,"defense")||Vt(l,"dodge"))){l.intent=null,y(l,u,u.active==="breaker"||!Vt(l,"defense")||l.personality==="Atak"&&l.casts%3===1?"dodge":"defense"),p=d.time+2;return}if(l.guardedAt=Ko(u)?l.guardedAt??d.time:null,l.guardedAt!==null&&d.time-l.guardedAt>=ue){l.intent=null,u.buff>1.25&&v>2.75&&Vt(l,"breaker")&&y(l,u,"breaker");return}}if(l.level>=2&&!_&&u.feint>0&&u.feint<.12&&v<5&&Vt(l,"defense")){l.intent=null,y(l,u,"defense"),p=d.time+2;return}if(l.intent){d.time>=l.intent.at&&(y(l,u,l.intent.slot),l.intent=null,p=d.time+[0,5,3.5,3,2.65,2][l.level]+(i+l.casts)%5*(S?.08:.45),l.personality==="Atak"&&(p-=.38),l.personality==="Sabırlı"&&(p+=.35));return}if(!P&&d.time<p||(P?l.attackWait:l.cooldown)>0||l.charge<Cn.hit)return;if(l.level>=2&&k&&u.charge>=u.set.defense.cost&&v<5.8&&v>2.1&&!P&&!u.chasing&&Vt(l,"feint")&&l.habits.bluff<1+Math.floor(d.time/12)){l.intent={slot:"feint",at:d.time+.72},d.events.push({kind:"warning",s:l,move:l.set.attack});return}if(an(l.plan)&&l.sling===0&&!u.chasing&&!P||l.level>=3&&l.stationed&&v>3&&!u.chasing&&!P&&(l.energy<u.energy-3||u.flow==="orbit"&&l.dwell<2.6))return;const I=Math.hypot(l.x,l.z)>4.4||l.slow>0,F=(l.casts+i)%4;if(_&&u.chasing)return;if(l.level>=2&&u.active==="shield"&&u.buff>1.4&&Vt(l,"breaker")&&v>2.85){y(l,u,"breaker"),p=d.time+3;return}if(l.level>=2&&u.habits.rush>=2&&!u.charge&&v<4.6&&Vt(l,"special")&&l.index!==2){l.intent={slot:"special",at:d.time+.72},d.events.push({kind:"warning",s:l,move:l.set.special});return}const X=((u.x-l.x)*(l.vx-u.vx)+(u.z-l.z)*(l.vz-u.vz))/Math.max(.001,v),z=l.level>=3&&u.sling>0&&X>2&&v<(u.flow==="orbit"?2.12:4.3)&&!P&&Vt(l,"defense"),ee=l.personality==="Savunmacı"&&!P&&X>3&&v<3.8||z||(_?I&&!P:I||u.chasing&&(l.stationed||u.sling>0||F===1)||l.stationed&&l.dwell<1.4);let le=ee||F===3?"defense":"attack";if(!ee&&Vt(l,"special")&&F!==2&&(le="special"),!z&&l.sling>0&&Vt(l,"attack")&&(le="attack"),!(l.level===1&&l.charge<40&&!I&&!l.sling)){if(l.level>=3&&!ee){const ue=l.index===2?u.sling>0:l.index===6?l.energy<95:!0;if(le=Vt(l,"special")&&ue&&!P?"special":"attack",S&&!P&&u.cooldown===0&&u.charge>=u.set.defense.cost&&l.charge<l.set[le].cost+l.set.defense.cost&&l.energy>=u.energy&&!u.flow)return}(v<4.8||I||l.sling>0||P||l.level>=3&&(u.flow||l.plan==="intercept"))&&Vt(l,le)?le==="defense"||le==="special"&&l.index===2?(y(l,u,le),p=d.time+3.8):(l.intent={slot:le,at:d.time+.72},d.events.push({kind:"warning",s:l,move:l.set[le]})):p=d.time+.24}}function x(v,_,S,P){const k=Math.hypot(v.x,v.z)||1e-4,H=v.energy*.01;Dd(v,_,S,d.events,f),v.cooldown=v.cooldown>S+1e-9?v.cooldown-S:0,v.attackWait=v.attackWait>S+1e-9?v.attackWait-S:0,v.wallTimer=Math.max(0,v.wallTimer-S),v.wallDrag=Math.max(0,v.wallDrag-S),v.buff=v.buff>S+1e-9?v.buff-S:0,v.buff===0&&(v.parryReady=!1,v.active=null,v.combo=null,v.chasing=!1),v.stun=v.stun>S+1e-9?v.stun-S:0,v.recoil=Math.max(0,v.recoil-S),v.stagger=Math.max(0,v.stagger-S*2),v.slow=Math.max(0,v.slow-S),v.boost=Math.max(0,v.boost-S);const I=Rd(v,d.field,S)*((t===2&&v.setBonus==="ice"?1.2:1)*(.77+v.fit*.0046))/c.slide;if(v.wind||v.evasion||v.retreat||v.feint>0){const X=Math.exp(-(v.wind?6:.85)*S);v.vx*=X,v.vz*=X}else if(v.stun>0){const X=Math.exp(-1.9*I*S);v.vx*=X,v.vz*=X}else{const X=lx(v,_,P,d.time,i,S,d.events);if(ys(v,4)&&!v.chasing){const K=.32*Math.sin(d.time*12)*I;X.tx+=K,X.tz-=K}const z=v.chasing,ee=Math.max(0,k-4.52),le=(1.18+v.bal*.011+ee*ee*4.6)*I,ue=z?42:(12.9+v.speed*.081)*I*(.74+.26*H),ne=v.recoil>0?.11:v.slow>0?.45:1,pe=(v.recoil>0?.31:z?1.67:1.08)*I*(v.slow>0?1.45:1);cx(v,X,S,I,le,ue,ne,pe);const Pe=Math.hypot(v.vx,v.vz),fe=z?16:v.recoil>0?21:(9.8+v.speed*.043)*Ms(v);Pe>fe&&(v.vx*=fe/Pe,v.vz*=fe/Pe)}v.x+=v.vx*S,v.z+=v.vz*S;const F=Math.hypot(v.x,v.z);if(F>=rs){const X=v.x/F,z=v.z/F,ee=v.vx*X+v.vz*z;if(v.x=X*(rs-.02),v.z=z*(rs-.02),ee<=0)return;const le=v.stun>0?.22:o.world===6?.72:.4;o.world===6&&(v.vertical=Math.min(2.8,ee*.26));const ue=v.stun>0?.4:.72;v.vx=(v.vx-X*ee)*ue-X*ee*le,v.vz=(v.vz-z*ee)*ue-z*ee*le,v.grace=.35;const ne=gr(ee/10,.12,1);if(v.wallDrag=Math.max(v.wallDrag,ne),v.wallTimer>0)return;v.energy=Math.max(0,v.energy-da(1.1)),v.wallTimer=.45,d.events.push({kind:"wall",s:v,added:fa(v,Cn.wall),x:v.x,z:v.z,nx:-X,nz:-z,intensity:ne,ground:t})}}function T(v,_){if(v.energy>0&&!v.out){if(v.flow==="center"){if(v.energy=Math.min(100,v.energy+_*Nd),v.centerClock-=_,v.centerClock<-1e-9){v.centerClock+=1;const P=fa(v,Cn.center);P&&d.events.push({kind:"recharge",s:v,added:P})}}else if(!v.flow){const P=_*c.wear*(1.5-v.eff/100)*(1.3-v.fit/200)/4;v.energy=Math.max(0,v.energy-da(P))}}const S=v.energy>0?ux(v):0;v.spin+=_*v.sign*S,v.rpm=Math.round(S*30/Math.PI)}function w(v,_,S,P,k){_.stun=pd,_.intent=null,_.lastInput=null,_.planUntil=0,_.grace=.2;const H=gr(k*.5,3,9),I=Math.max(0,H-(_.vx*S+_.vz*P));_.vx+=I*S,_.vz+=I*P,v.attackWait=Math.min(v.attackWait,nh)}function A(v){const _=13/Math.hypot(v.x,v.z);v.vx=v.x*_,v.vz=v.z*_,v.out=!0}function L(){const v=l.x-u.x,_=l.z-u.z,S=Math.hypot(v,_)||1e-5;if(S>=2*th){M=!0;return}if(u.evasion||l.evasion){kc(u,l,d.events),kc(l,u,d.events);return}const P=g<=0||M&&(u.active==="shield"||l.active==="shield"||m?.chasing);M=!1;const k=v/S,H=_/S,I=(2*th-S)/2,F=Ur(l)?l:Ur(u)?u:null;u.x-=k*I,u.z-=H*I,l.x+=k*I,l.z+=H*I;const X=u.vx*k+u.vz*H,z=-l.vx*k-l.vz*H,ee=z+X;if(ee<=0)return;const le=ee*1.69/(1/u.mass+1/l.mass);if(P)for(const[Y,oe]of[[u,l],[l,u]])Y.active==="breaker"&&Y.chasing&&(oe.active==="shield"||oe.active==="anchor")&&(oe.active=null,oe.parryReady=!1,oe.buff=0,Y.barriers++,d.events.push({kind:"breakGuard",s:Y}));const ue=(Y,oe)=>{const Ne=oe.active==="ring"&&oe.index===2,Fe=oe.active==="shield",C=oe.active==="anchor",E=Y.active==="ring",J=(.6*Y.hit+.4*Y.speed)*(.7+Y.fit*.005)*(.6+Y.energy*.004)*(Y.fury>0?1.2:1)*Ud(Y)*(Y.active==="breaker"&&Y.chasing?2.25:1)*(Y.wind?.5:1)*(1+(Ms(Y)-1)*.68)*(Ne?Y.buff>0?.42:.7:1)*gr(.48+ee*.055,.55,1.42),he=Un(oe)?2.4:1.5,te=E?[1,3.1,1.55,2,1.28,1.35,1.4,he,1.25,1.7][Y.index]:Y.active==="rush"?1.65:1,Ue=E?[2.6,1,1,1.6,1,1.3,1,he,1.15,1.35][Y.index]:Y.active==="shove"?2.1:1,ge=(Fe?.7:C?.3:1)*(oe.stationed?.8:1),Ce=J*.034*(1.5-oe.guard/100)*te*(Y.sling>0?1.25:1),Le=Fe?Ce*wa.reflect:0,me=J*(Y.combo==="Yan darbe"?1.5:1)*.064*(1.5-oe.bal/100)*c.slide*Ue*(Y.sling>0?1.5:1)*ge;return{damage:da(Ce-Le),absorbed:da(Le),stagger:gr((Ce-Le)*.076,.16,.9),push:me,recoil:Ne?.63:ge,slow:E&&Y.index===4&&!C}},ne=ue(u,l),pe=ue(l,u);function Pe(Y,oe,Ne){const Fe=(o.world===6?1.21:1)*((Y.setBonus==="titan"?.82:1)*(le*oe.recoil+(P?oe.push:0)))/Y.mass;Y.vx+=Ne*k*Fe,Y.vz+=Ne*H*Fe,P&&(o.world===6&&Fe>5&&(Y.vertical=Math.min(3,Fe*.24)),Y.grace=.45,Y.wind=Y.feint=Y.retreat=0,Y.combo=null,Y.sling>0&&(Y.launches++,Y.sling=0),Y.parryReady=!1,Y.recoil=gr(oe.push*.035,.03,.32),Y.stagger=oe.stagger,Y.energy=Math.max(0,Y.energy-oe.damage),oe.slow&&(Y.slow=2.5),Y.loss+=oe.damage,Y.active!=="anchor"&&(Y.buff=0,Y.active=null,Y.chasing=!1))}const fe=u.active==="ring"?u.index:l.active==="ring"?l.index:-1,K=fe>=0,q=Ko,de=q(u)||q(l),Me=(Y,oe,Ne)=>P&&Y.parryReady&&!q(oe)&&!oe.stun&&Ne>ee*.25,ye=Me(u,l,z)?u:Me(l,u,X)?l:null,Re=ye?.active==="shield"?ye:null,De=ye&&(!Re||tc(Re))?ye===u?l:u:null,D=Re===u?pe.absorbed:Re===l?ne.absorbed:0;if(Re){const Y=Re===u?ne:pe;Y.damage+=D,Re.cooldown=Re.attackWait=Re.recovery=0,Re===l&&(p=d.time+.45)}const ie=F&&(F===l?X:z)>0?F:null,re=u.sling>0||l.sling>0,Z=u.chasing||l.chasing||re;function se(Y,oe,Ne,Fe){if(!P||q(oe)||Y.stun)return;const C=Y.active==="ring";if((Fe>ee*.25||Y.chasing)&&sx(oe,d.events,C&&Y.index===5),C&&Y.index===8&&(oe.charge=Math.max(0,oe.charge-18)),C&&Y.index===9&&(Y.haste=3),C&&Y.index===6){const E=Math.min(100-Y.energy,6,Ne.damage*2);Y.energy+=E,d.events.push({kind:"heal",s:Y,healed:E})}}se(u,l,ne,X),se(l,u,pe,z),P&&(Fc(u,l,X>ee*.25||u.chasing,d.events,q(l)),Fc(l,u,z>ee*.25||l.chasing,d.events,q(u)),De&&Re&&(Re.riposte=1.5,Re.parries++));let ce=!1;if(P&&!ie){const Y=Qu(u,l,pe.damage,d.hits,q(u)),oe=Qu(l,u,ne.damage,d.hits,q(l));ce=Y||oe}Pe(u,pe,-1),Pe(l,ne,1),P&&(d.hits++,g=nh,m=Re,De===l&&w(u,l,k,H,ee),De===u&&w(l,u,-k,-H,ee),ie&&A(ie),d.events.push({kind:"hit",critical:ce,shield:Re,reflected:D,parried:De,ejected:ie,sling:re,blocked:de,boosted:Z,added:fa(u,Cn.hit),rivalAdded:fa(l,Cn.hit),nx:k,nz:H,ground:t,intensity:gr(.12+ee/20+(K?.21:0),.16,1),x:(u.x+l.x)*.5,z:(u.z+l.z)*.5,special:K,ability:fe,ab:ne.damage,ba:pe.damage}))}return d.step=(v,_,S=null)=>{if(!d.launched||d.result)return;d.time+=v,d.field=Nc(o.world,d.time,d.hits),g-=v,o.pvp||(ox(d,i),l.level>=3&&d.field?.hot&&d.field.lava.some(H=>Math.hypot(H.x-l.x,H.z-l.z)<1.8)&&(l.plan=Math.hypot(l.x,l.z)<2?"left":"center",l.planUntil=d.time+.46),b()),x(u,l,v,_),x(l,u,v,S),["center","left","right"].includes(u.route)&&(u.habits[u.route]+=v),L(),eh(u,l,v,d.events),eh(l,u,v,d.events),T(u,v),T(l,v);const P=u.out||u.energy<=0,k=l.out||l.energy<=0;if(k||P||d.time>=90){const H=k||P?Number(k)-Number(P):Math.sign(u.energy-l.energy),I=k&&P?"Çift eleme":u.out||l.out?"Arena dışı":u.shattered||l.shattered?"Parçalanma":k||P?"Dönüş durdu":"Süre doldu";d.result={winner:H,reason:I}}},d}const dx=Math.PI*2;function fx(n){const e=[[6.63,.002],[6.64,.048],[6.67,.077],[6.71,.073],[6.72,.016],[6.86,.016],[6.88,.074],[6.92,.09],[7,.09],[7.05,.045],[7.05,-.13],[7.01,-.165]],t=new lt(new wc(e.map(([c,h])=>new ve(c,h)),192),new xs({color:5858417,metalness:.88,roughness:.31,side:Wt}));n.add(t);const i=new ms(new zr(.039,.049,.026,6),new xs({color:2107448,metalness:.8,roughness:.23}),36),r=new Mt;for(let c=0;c<36;c++){const h=c*dx/36;r.position.set(Math.cos(h)*6.96,.095,Math.sin(h)*6.96),r.rotation.y=-h,r.updateMatrix(),i.setMatrixAt(c,r.matrix)}n.add(i);const s=[new ft(1,0,2,0),new ft(-1,0,2,0)],a=new Ke,o=new lt(new sn(5.86,6.89,192).rotateX(-Math.PI/2),new zn({uniforms:{pulses:{value:s},hue:{value:a}},vertexShader:`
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
      }`,blending:ei,transparent:!0,depthWrite:!1}));return o.position.y=.025,n.add(o),{reset(c){a.set(Ft[c].tone),s.forEach(h=>h.w=0)},contact(c){const h=Math.hypot(c.x,c.z)||1;s[c.s.sign===1?0:1].set(c.x/h,c.z/h,0,c.intensity)},update(c){for(const h of s)h.z=Math.min(.61,h.z+c)}}}function ih(n){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(64,64,0,64,64,64);for(const[r,s]of n)i.addColorStop(r,`rgba(255,255,255,${s})`);return t.fillStyle=i,t.fillRect(0,0,128,128),new Gh(e)}function px(n){const e=ih([[0,1],[.1,.95],[.24,.72],[.5,.59],[.78,.22],[1,0]]),t=ih([[0,.07],[.24,.28],[.46,.48],[.7,.13],[1,0]]),i=new Cs(2,2).rotateX(-Math.PI/2);function r(s,a){const o=new lt(i,new zt({map:s,transparent:!0,depthWrite:!1,blending:a?ei:_i,color:a?16777215:66569,toneMapped:!1}));return n.add(o),o.renderOrder=a?-1:-2,o}return()=>{const s=r(e,!1),a=r(t,!0),o=new lt(new sn(.93,.98,80).rotateX(-Math.PI/2),new zt({transparent:!0,opacity:0,blending:ei,depthWrite:!1,toneMapped:!1}));return n.add(o),(c,h,u,l,d)=>{const p=!c.out&&!c.shattered,g=h.height;if(s.visible=a.visible=p,s.position.set(h.x+.075+g*.16,.031,h.z-.039-g*.13),s.scale.set(1.21+g*.31,1,1.07+g*.27),s.material.opacity=.94/(1+g*1.72),a.position.set(h.x,.034,h.z+[.025,.24,.14][u]),a.scale.set(1.3,1,u===1?1.72:1.36),a.material.color.set(l),a.material.opacity=([.19,.64,.39][u]+(c.buff?.38:0))/(1+g),d<0&&o.position.set(c.x,.045,c.z),o.visible=d>=0&&d<.38,o.visible){const M=d/.38;o.material.color.set(l),o.material.opacity=(1-M)**2,o.scale.setScalar(.62+1.52*(1-(1-M)**2))}}}}const mx=n=>Math.max(0,Math.min(1,n)),gd=n=>(n.lift??0)+(n.evasion?.36*Math.sin(Math.PI*n.evasion/.32):0);function gx(n,e,t,i,r=!1){const s=1-n.energy/100,a=Math.hypot(n.vx,n.vz),o=n.energy===0&&!n.out&&!n.shattered,h=(e+(o?0:t))*(n.sign*7.6)+n.sign*1.3,u=n.flow==="orbit"?.082:0,l=Math.max(1,Math.hypot(n.x,n.z)),d=(n.chasing?.19:.055)*Math.min(1,a/7)-n.stagger*.32,p=r?.42:1,g=i?p*(.026+(n.stun>0?.21:0)+n.stagger*.27+s**4*.29+(n.hp[4]<=50?.067:0)):.018;let M=Math.cos(h)*g+p*(d*n.vx/Math.max(1,a)-u*n.x/l),m=Math.sin(h)*g+p*(d*n.vz/Math.max(1,a)-u*n.z/l);const f=mx(t/.52);if(o){const _=f*f*(3-2*f),S=1.32+.13*Math.sin(21*t)*Math.exp(-4*Math.max(0,t-.4));M=M*(1-_)+S*_*n.sign,m=m*(1-_)+.31*_}const y=Math.hypot(M,m),b=Math.sin(y),x=Math.cos(y),T=gd(n),w=Math.max(.565*x+.041*b,.214*x+.55*b,.05*x+.647*b,.846*b-.07*x),A=(.5-.29*f)*(b/(y||1)),L=i?n.spin:e*.39*n.sign,v=o?n.sign*2.2*(1-Math.exp(-6*t)):n.sign*n.rpm*Math.PI/30*(1-Math.exp(-1.9*t))/1.9;return{x:n.x+M*A,y:w+T,z:n.z+m*A,yaw:L+v,pitch:m,roll:-M,height:T}}function vx(n,e){const t=[.5,0,-.41,-.86,-1.31][n],i=[2.31,1.78,1.58,1.07,.45],r=9+n*1.2,s=36,a=-1.43-t;let o=e,c=r,h=0;for(let g=0;g<3;g++){const M=(c+Math.sqrt(c*c+2*s*(h-a)))/s;if(o<M)break;o-=M,c=(s*M-c)*.32,h=a}const u=Math.max(0,h+c*o-.5*s*o*o-a),l=Math.sin(e*(6+n)+n)*Math.min(.74,u*.66),d=n*2.4,p=(7.7+n*.68)*(1-Math.exp(-2.2*e));return{x:Math.cos(d)*p,z:Math.sin(d)*p,y:a+u+.44*i[n]*Math.abs(l),tilt:l,yaw:(7+3*n)*(1-Math.exp(-2*e))*.5}}const vd=[16756265,16726380,6815694,9547007,7925759,15891455,10419777,16730160,4128732,16764752],Ho=2*Math.PI,Gi=36;function _x(){const n=new pt,e=new Pt(new Float32Array(Gi*9),3),t=new Pt(new Float32Array(Gi*9),3);e.setUsage(ds),n.setAttribute("position",e),n.setAttribute("color",t);const i=[];for(let s=0;s<Gi-1;s++)for(const a of[3*s,3*s+1])i.push(a,a+1,a+3,a+3,a+1,a+4);n.setIndex(i);const r=new lt(n,new zt({transparent:!0,vertexColors:!0,blending:ei,depthWrite:!1,side:Wt}));return r.frustumCulled=!1,r}function xx(n){const e=new Dt,t=Array.from({length:6},_x);e.add(...t),n.add(e);const i=new Ke;let r,s,a,o,c,h,u;function l(){e.visible=!1}l();function d(g){s=g.slot==="special"?g.s.index:g.move.id,s==="feint"&&(s="rush"),i.set({combo:16762934,dodge:5242862,breaker:16725576}[s]??vd[s]??(s==="rush"?16746041:16765558)),a=s===4||s===9?6:s===5||s===0?4:s==="shove"||s===6||s===3?3:2,o=g.angle,c=g.x,h=g.z,r=0,u=g.slot==="special"?.68:.45,e.visible=!0,t.forEach((M,m)=>{if(M.visible=m<a,!M.visible)return;const{color:f}=M.geometry.attributes;for(let y=0;y<Gi;y++){const b=Math.sin(y/(Gi-1)*Math.PI)**.5;f.setXYZ(y*3,0,0,0),f.setXYZ(y*3+1,b*i.r*1.7,b*i.g*1.7,b*i.b*1.7),f.setXYZ(y*3+2,b*(i.r+.64),b*(i.g+.64),b*(i.b+.64))}f.needsUpdate=!0})}function p(g,M){if(!e.visible)return;if(r>=u)return l();const m=r/u;r+=M,(g.chasing||s===2||s==="breaker"||s==="dodge"||s==="combo")&&(c=g.x,h=g.z,g.chasing&&(o=Math.atan2(g.vz,g.vx))),e.position.set(c,0,h),e.rotation.y=-o;for(let f=0;f<a;f++){const y=t[f],b=y.geometry.attributes.position,x=f%2?1:-1,T=Ho*f/a;y.material.opacity=Math.min(1,(1-m)*2.1);for(let w=0;w<Gi;w++){const A=w/(Gi-1),L=1-A;let v=T+m*6-A*2,_=1+m*.75,S=.6,P=.26;switch(s){case"combo":_=.87+m*1.6,v=T+A*3.1+7*m,S=.18+A*1.22;break;case"breaker":_=.88+m*.56,v=x*(A*3.14+m*4),S=.35+.96*L;break;case"dodge":_=1+A*2,v=Math.PI+x*(.2+.65*A),S=.18+.45*A;break;case"rush":v=x*(.19+A*2.7+m*.68),_=1.08+A*A*1.64+m*.38,S=.32+.59*A;break;case"shove":{const F=Math.max(0,m-f*.14);v=(A-.5)*2.83,_=.9+F*2,S=.16+f*.18,P=.25;break}case 0:v=Math.PI+x*(.95-A*.78),S=.42+Math.floor(f/2)*.31+.22*Math.sin(9*m+A*4),_=1+A*(3-f*.42)+m*.35;break;case 1:v=x*((A-.46)*2.56+.67-2*m),S=.4+(x*(A-.5)+.5)*.46,_=1.15+m*.75,P=.42;break;case 2:v=T+A*2.7+m*8,S=.76+.5*Math.sin(v),_=1.24;break;case 3:v=x*(.14+f*.27+A*2.5)+Math.sin(Math.round(A*8)*16+f+m*22)*.17,_=1+A*1.54,P=.16;break;case 4:v=T+.24*L+m*1.6,_=.87+A*(.64+1.25*m),S=.32+.6*A,P=.34;break;case 5:v=T-A*3.9+m*10,S=.13+A*1.42,_=.9+A*.72+m*.48;break;case 6:v=T+m*6+A*3.6,_=.65+L*1.7*(1-m),S=.22+A*.78;break;case 8:v=T+A*Ho+m*4,_=.68+A*1.2,S=.78+x*.62*Math.sin(A*Ho*2);break;case 9:v=T+A*.92+m*5,_=.75+Math.sin(A*Math.PI)*1.56,S=.39+A*.56;break;case 7:v=x*(.05+1.98*A),_=(1.01+m*.43)/Math.max(.62,Math.cos(v)),S=.33+.56*A,P=.45;break}const k=Math.cos(v),H=Math.sin(v),I=P*Math.sin(Math.PI*A)**.6;b.setXYZ(w*3,(_-I)*k,S-.1,(_-I)*H),b.setXYZ(w*3+1,(_-I*.21)*k,S,(_-I*.21)*H),b.setXYZ(w*3+2,_*k,S+.03,_*H)}b.needsUpdate=!0}}return{cast:d,update:p,reset:l}}const yx=new N(0,1,0),ss=new N,Mx=new N(0,0,1),Jn={blending:ei,transparent:!0,depthWrite:!1},bx=[{hot:16760424,chip:13271889,drag:3.4,rebound:.14,aspect:.76},{hot:11599862,chip:13172727,drag:1.9,rebound:.41,aspect:.33},{hot:11855871,chip:13761279,drag:1.1,rebound:.25,aspect:.57}];function Sx(){const e=new Uint8Array(16384).fill(255);for(let i=0;i<4096;i++){const r=(i%64+.5)/64-.5,s=(Math.floor(i/64)+.5)/64-.5,a=(r*r+s*s)*4;e[i*4+3]=Math.round(255*(.77*Math.exp(-15*a)+.23*Math.exp(-4*a)))}const t=new xc(e,64,64);return t.magFilter=t.minFilter=En,t.needsUpdate=!0,t}function Ex(n,e){const t=new Dt;n.add(t);function i(){const I=new d0(new Hh({...Jn,map:e,depthTest:!1}));return I.renderOrder=4,t.add(I),I}const r=i(),s=i(),a=new sn(.963,1,80),o=new sn(.938,1,36,1,-1.12,2.24),c=new lt(a,new zt(Jn)),h=new lt(a,new zt(Jn));for(const I of[c,h])I.rotation.x=-Math.PI/2,I.position.y=.051,t.add(I);const u=new ms(new nn(.021,.021,1),new zt({...Jn}),64),l=new ms(new Rs(.065),new zt({transparent:!0,depthWrite:!1}),20),d=new Mt,p=Array.from({length:u.count},()=>({color:new Ke})),g=Array.from({length:l.count},()=>({color:new Ke}));for(const I of[u,l])I.frustumCulled=!1,I.instanceMatrix.setUsage(ds),I.setColorAt(0,p[0].color),I.instanceColor.setUsage(ds),t.add(I);let M;function m(){return M=Math.imul(M,1664525)+1013904223>>>0,M/4294967296}const f=new Pt(new Float32Array(324),3),y=new $a(new pt().setAttribute("position",f),new As({...Jn,color:12446463}));y.frustumCulled=!1,t.add(y);function b(I,F){let X=0;for(let z=0;z<6;z++){const ee=I+z*Math.PI/3,le=(1+m()*.9)*F;let ue=0,ne=.7,pe=0;for(let Pe=1;Pe<=9;Pe++){f.setXYZ(X++,ue,ne,pe);const fe=Pe/9,K=.48*(m()-.5);ue=le*fe*Math.cos(ee)+K*Math.sin(ee),pe=le*fe*Math.sin(ee)-K*Math.cos(ee),ne=.75+Math.sin(fe*Math.PI)*.5+m()*.21,f.setXYZ(X++,ue,ne,pe)}}f.needsUpdate=!0}let x=0,T=0,w=1,A=0,L=0,v,_=!1,S=!1;t.visible=!1;function P(I){const{x:F,z:X,nx:z,nz:ee,intensity:le,special:ue,ground:ne}=I;M=Math.round(42991*F+72383*X+le*1e3),_=I.kind==="wall",v=bx[ne];const pe=!!I.parried;S=pe||I.critical,x=0,T=(.32+.68*le)*(_?.56:ue?1.3:I.boosted?1.12:1),w=.44+T*.94+(S?.13:0),t.position.set(F,0,X),t.visible=!0;const Pe=I.shield&&pe?16764760:I.blocked?5630719:I.boosted&&!ue?16733985:vd[I.ability]??[16742937,6225907,9166847][ne],fe=Math.atan2(ee,z)+(I.parried?.sign===1||I.shield?.sign===-1?Math.PI:0),K=_||pe||!!I.shield;c.geometry=h.geometry=K?o:a,c.rotation.z=h.rotation.z=-fe,c.material.color.set(I.sling&&!I.shield?16766549:Pe),h.material.color.set(pe?16772529:16757841),h.visible=!1,r.material.color.set(I.blocked||ue?Pe:v.hot),s.material.color.set(I.blocked?15072511:16774877),s.material.rotation=Math.PI/2-fe,y.visible=I.ability===3,y.visible&&b(fe,T),A=Math.min(p.length,Math.round(8+34*T+(S?9:0)));for(let q=0;q<A;q++){const de=p[q],Me=(m()+m()-1)*(K?1.36:1.84),ye=fe+(K?0:q%2?Math.PI/2:-Math.PI/2)+Me,Re=(2+m()*7.5)*(.64+T*.62);de.vx=Math.cos(ye)*Re,de.vz=Math.sin(ye)*Re,de.vy=m()*5.5+.3,de.life=.16+m()*.36,de.thickness=.65+m()*.92,de.length=(.19+Re*.027)*(S?1.22:1),de.color.set(q%3?I.blocked?Pe:v.hot:q%2?16777215:Pe).multiplyScalar(1.7)}L=Math.min(g.length,Math.ceil((I.blocked?5:13)*T));for(let q=0;q<L;q++){const de=g[q],Me=fe+(m()-.5)*(K?2.6:Math.PI*2),ye=m()*5+1;de.vx=Math.cos(Me)*ye,de.vz=Math.sin(Me)*ye,de.vy=m()*3.85+1,de.r=.5+m(),de.color.set(v.chip).multiplyScalar(.5+.65*m()),de.land=(de.vy+Math.sqrt(de.vy*de.vy+4))/20,de.rebound=(20*de.land-de.vy)*v.rebound}}function k(I,F,X,z){const ee=I===u,le=ee?2.4:v.drag,ue=Math.exp(-le*z),ne=(1-ue)/le;let pe=0;for(let Pe=0;Pe<X;Pe++){const fe=F[Pe];if(ee){const K=.64+fe.vy*z-10*z*z;if(z>=fe.life||K<.03)continue;d.position.set(fe.vx*ne,K,fe.vz*ne),ss.set(fe.vx*ue,fe.vy-20*z,fe.vz*ue).normalize(),d.quaternion.setFromUnitVectors(Mx,ss);const q=1-z/fe.life,de=fe.thickness*q;d.scale.set(de,de,fe.length*q)}else{const K=z-fe.land;if(K>fe.rebound/10)continue;const q=K<0?.13+fe.vy*z-10*z*z:.03+fe.rebound*K-10*K*K;d.position.set(fe.vx*ne,q,fe.vz*ne),d.rotation.set(fe.vx*z*3,fe.vz*z*2,z*8),d.scale.set(fe.r,fe.r*v.aspect,fe.r*.72)}d.updateMatrix(),I.setColorAt(pe,fe.color),I.setMatrixAt(pe++,d.matrix)}I.count=pe,I.visible=pe>0,pe&&(I.instanceMatrix.needsUpdate=I.instanceColor.needsUpdate=!0)}function H(I){if(!t.visible)return;const F=x;if(x+=I,F>.67){t.visible=!1;return}y.visible&&(y.material.opacity=Math.max(0,1-F/.255)*(.85+.15*Math.cos(F*100)),y.visible=F<.255),r.position.y=s.position.y=.64,r.visible=F<.22,s.visible=F<.14;const X=Math.min(T,1);r.material.opacity=Math.max(0,1-F/.22)**2*X,s.material.opacity=Math.max(0,1-F/.14)*X;const z=(1.92+2*F)*w;r.scale.set(z,z,1),s.scale.set((3.5+7*F)*w,.24*w,1),c.visible=F<.34,c.scale.setScalar((.29+2.15*(1-Math.exp(-F*7)))*w),c.material.opacity=Math.max(0,1-F/.34)**1.5*(_?.44:.73),h.visible=S&&F>.05&&F<.42,h.visible&&(h.scale.setScalar((.23+1.86*(1-Math.exp(-7*(F-.05))))*w),h.material.opacity=.4*(1-(F-.05)/.37)**2),k(u,p,A,F),k(l,g,L,F),l.material.opacity=Math.max(0,1-F/.63)}return{start:P,tick:H,reset(){t.visible=!1}}}function Tx(n){const e=Sx(),t=Array.from({length:4},()=>Ex(n,e));let i=0;return{emit(r){t[i++%t.length].start(r)},tick(r){t.forEach(s=>s.tick(r))},reset(){t.forEach(r=>r.reset())}}}function wx(n){const e=new Dt;n.add(e);const t=new $a(new _0(new Tc(1.13,1)),new As({...Jn,color:3591935})),i=new lt(new Ya(1.126,32,18),new zn({...Jn,uniforms:{tint:{value:t.material.color}},vertexShader:`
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
        }`}));e.add(t,i);const r=Array.from({length:3},(x,T)=>{const w=new sn(.94+T*.053,.955+T*.053,46,1,T*2.094,1.46),A=new lt(w,new zt({...Jn,side:Wt}));return A.rotation.x=-Math.PI/2,e.add(A),A}),s=new pt,a=30,o=.285,c=[0,.37,.87,.37,0],h=c.length,u=new Pt(new Float32Array(a*h*3),3).setUsage(ds),l=new Pt(new Float32Array(a*h*4),4).setUsage(ds),d=[];for(let x=0;x<a-1;x++)for(let T=0;T<h-1;T++){const w=x*h+T;d.push(w,w+1,w+h,w+h,w+1,w+h+1)}s.setIndex(d),s.setAttribute("position",u),s.setAttribute("color",l);const p=new lt(s,new zt({...Jn,vertexColors:!0,side:Wt,forceSinglePass:!0}));p.frustumCulled=!1,n.add(p);const g=Array.from({length:a},()=>({})),M=new Ke;let m=0,f=0;function y(x){M.set(x),m=f=0,p.visible=!1,e.visible=!1,r.forEach(T=>T.material.color.copy(M))}function b(x,T,w){const A=x.buff>0||x.sling>0?1.5:1,L=gd(x);e.position.set(x.x,.71+L,x.z),e.rotation.y=x.spin*.34,e.visible=w&&!x.out&&x.energy>0,e.scale.setScalar(x.buff?1.12:1),t.visible=i.visible=x.active==="shield"||x.active==="anchor"||x.active==="ring"&&x.index===2;const v=tc(x);t.material.color.set(v?16763456:x.active==="anchor"?3997646:4509183),t.material.opacity=v?.54:.23+.06*Math.sin(15*x.buff),r.forEach((_,S)=>{_.material.opacity=Math.min(1,(1-S*.22)*Math.min(1,x.rpm/490)*A),_.material.color.set(v?16768883:t.visible?6683391:x.sling>0?16765522:x.stationed?5242816:x.chasing?16747061:x.slow>0?10139631:M)});for(let _=0;_<m;_++)g[_].age+=T;for(;m&&g[m-1].age>o;)m--;if(e.visible){f+=T,(!m||f>=1/90)&&(g.unshift(g.pop()),m=Math.min(a,m+1),f=0);const _=g[0];_.x=x.x,_.z=x.z,_.y=.048+L,_.age=0,_.power=A*Math.min(1,Math.hypot(x.vx,x.vz)/6)}if(p.visible=m>1,!!p.visible){for(let _=0;_<m;_++){const S=g[_],P=g[Math.min(_+1,m-1)],k=g[Math.max(0,_-1)],H=1-S.age/o;ss.set(P.x-k.x,0,P.z-k.z).cross(yx).normalize().multiplyScalar(.52*H*S.power);for(let I=0;I<h;I++){const F=2*I/(h-1)-1,X=h*_+I;u.setXYZ(X,S.x+ss.x*F,S.y,S.z+ss.z*F);const z=F===0?.08:0;l.setXYZW(X,M.r+z,M.g+z,M.b+z,Math.min(1,c[I]*H*H*S.power))}}u.needsUpdate=!0,l.needsUpdate=!0,s.setDrawRange(0,(m-1)*(h-1)*6)}}return{reset:y,update:b}}const rh=2*Math.PI,pa=160,Ni=4389820,vr=16762696,Vo=16742489;function Ax(n){function e(f,y,b,x,T=!1){const w=new lt(f,new zt({color:y,opacity:x,transparent:!0,side:Wt,depthWrite:!1,blending:T?ei:_i}));return w.position.y=b,n.add(w),w}function t(f,y,b,x,T,w=!1){const A=new sn(f-y,f,pa).rotateX(-Math.PI/2);return e(A,x,b,T,w)}const i=t(dn.radius,dn.radius-.001,.007,Ni,.12),r=t(dn.radius,.045,.018,Ni,.86),s=t(dn.radius+.105,.085,.02,Ni,1,!0),a=t(dn.radius,.04,.026,Ni,.8,!0),o=new ms(new nn(.026,.024,.105),new zt({color:Ni,transparent:!0,opacity:.84}),40),c=new Mt;for(let f=0;f<40;f++){const y=f*rh/40;c.position.set(Math.sin(y)*1.66,.022,Math.cos(y)*1.66),c.rotation.y=y,c.updateMatrix(),o.setMatrixAt(f,c.matrix)}n.add(o);const h=[dn.inner,dn.outer].map(f=>t(f,.025,.013,vr,.4)),u=t(rs+.72,rs+.72-Kl,.011,16720954,.17),l=t(Kl,.055,.029,16728918,.8),d=t(1.2,.105,.11,vr,1),p=[t(5.55,.071,.022,vr,.97),t(5.44,.052,.025,Vo,.93)],g=[0,1].map(()=>t(1.1,.07,.08,vr,.94,!0)),M=new ms(new Rs(.037),new zt({color:Ni,transparent:!0,opacity:.92,blending:ei,depthWrite:!1}),26);M.frustumCulled=!1,n.add(M);function m(f,y){const{a:b,b:x}=f,T=b.capture>0?b:x.capture>0?x:null,A=Un(b)&&Un(x)?16753206:T===x?Vo:Ni,L=T?.stationed,v=y*1.2%1;for(const S of[i,r,s,a,o,M])S.material.color.set(A);if(s.geometry.setDrawRange(0,Math.floor((T?.capture||0)*pa)*6),i.material.opacity=(L?.32:T?.17:.075)+Math.sin(y*4)*.034,a.visible=!!L,a.scale.setScalar(1+.46*v),a.material.opacity=1-v,o.rotation.y=y*(L?.65:.09),M.visible=!!L,L){for(let S=0;S<26;S++){const P=(y*1.35+S*.619)%1,k=y*.81+S*2.39;c.position.set(Math.cos(k)*1.23,.1+P*1.48,Math.sin(k)*1.23),c.scale.set(1-P,2.6*(1-P),1-P),c.updateMatrix(),M.setMatrixAt(S,c.matrix)}M.instanceMatrix.needsUpdate=!0}for(const S of h)S.visible=!b.stun&&!x.stun&&(an(b.route)||b.lap>.22);const _=b.stun>0?b:x.stun>0?x:null;if(u.visible=l.visible=d.visible=!!_&&!f.result,u.visible){const S=Ur(_),P=Math.sin(y*19);u.material.opacity=(S?.32:.15)+.055*P,l.material.opacity=.85+P*.15,d.position.set(_.x,.11,_.z),d.material.color.set(S?16724804:vr),d.geometry.setDrawRange(0,Math.ceil(_.stun/pd*pa)*6)}[b,x].forEach((S,P)=>{const k=p[P],H=g[P];k.visible=!_&&S.lap>.025&&(an(S.route)||S.lap>.22),k.geometry.setDrawRange(0,Math.floor(S.lap*pa)*6),k.rotation.y=-Math.atan2(S.z,S.x)-(S.winding<0?S.lap*rh:0),H.visible=!S.stun&&!S.out&&(S.sling>0||S.braking>0||!!S.intent),H.position.set(S.x,.08,S.z),H.scale.setScalar(1.08+Math.sin(y*17)*.1),H.material.color.set(S.intent?16722968:S.braking>0?Vo:vr)})}return m}const ma=Math.PI*2;function Rx(n){const e=on.map(()=>new Dt),[,t,i,r,s,a,o]=e;n.add(...e);function c(m,f,y,b=1,x=.019){const T=new lt(f,new zt({color:y,transparent:!0,opacity:b,depthWrite:!1,side:Wt}));return T.position.y=x,m.add(T),T}function h(m,f,y,b,x,T,w=80){const A=c(m,new sn(f,y,w),b,x,T);return A.rotation.x=-Math.PI/2,A}e.slice(1).forEach((m,f)=>h(m,6.37,6.45,on[f+1].tint,.92,.012));const u=Array.from({length:3},()=>{const m=new Dt;t.add(m);const f=h(m,0,1,16726032,.2,.011),y=h(m,.95,1,16755554,.9,.016);for(let x=0;x<16;x++){const T=c(m,new sn(.9,.94,9,1,x*ma/16,.24),16769448,.92);T.rotation.x=-Math.PI/2}const b=Array.from({length:9},()=>c(m,new Rs(.045),16758341,.98));return{pool:m,fill:f,rim:y,embers:b}}),l=[];for(let m=0;m<8;m++){const f=new Dt;i.add(f);const y=6.1-m*.43;h(f,y-.43,y,1141668,.28,.011);const b=[];for(let x=0;x<36;x++){const T=ma*(x+m*.45)/36,w=(L,v)=>new N(Math.sin(T+L)*v,.017,Math.cos(T+L)*v),A=w(.025*Math.cos(x*4),y-.2);b.push(w(0,y),A,A,w(-.018,y-.43),A,w(.082,y-.29))}f.add(new $a(new pt().setFromPoints(b),new As({color:12645887,transparent:!0,opacity:.82}))),l.push(f)}const d=[-1,1].map(m=>{const f=new Dt;f.position.x=m*5.78,r.add(f);for(let y=0;y<4;y++){const b=c(f,new sn(.48+y*.43,.53+y*.43,56,1,m>0?1.95:-1.2,2.4),16777215,.89);b.rotation.x=-Math.PI/2}return f}),p=Array.from({length:15},(m,f)=>{const y=new Dt;s.add(y);for(const x of[-1,1]){const T=c(y,new nn(.45,.025,.069),10223597,.63);T.rotation.y=x*.74,T.position.z=.15*x}const b=c(y,new nn(.66,.022,.048),10551294,.4);return b.position.x=-.44,y}),g=[-1,1].map(m=>{const f=c(a,new nn(2.7,.01,.84),448681,.59);f.position.z=m*4.35;for(let x=-3;x<=3;x++){const T=c(a,new nn(.09,.01,.76),12058607,.92,.029);T.rotation.y=.37,T.position.z=f.position.z,T.position.x=x*.36}const y=new Dt;a.add(y);const b=new lt(new zr(.47,.57,.47,12),new xs({color:3423311,metalness:.72,roughness:.35}));b.position.y=.25,y.add(b),h(y,.26,.47,16757042,1,.5,12),h(y,.13,.19,16736536,1,.51,12);for(let x=0;x<8;x++){const T=c(y,new nn(.13,.26,.13),16755746,1,.23);T.position.x=.52*Math.cos(x*ma/8),T.position.z=.52*Math.sin(x*ma/8)}return y});h(o,0,6.32,1317448,.5,.009);for(let m=0;m<36;m++){const f=h(o,.17,.23,12832255,.28,.014,16),y=2.1+m%8*.47;f.position.x=y*Math.cos(m*2.4),f.position.z=y*Math.sin(m*2.4),f.scale.setScalar(.4+m%7*.27)}const M=h(o,4.95,4.99,11118591,.7,.014);return M.scale.y=.52,(m,f)=>{e.forEach((y,b)=>y.visible=b===m?.id),m&&(m.lava&&u.forEach(({pool:y,fill:b,rim:x,embers:T},w)=>{y.position.set(m.lava[w].x,0,m.lava[w].z),y.scale.setScalar(m.radius),y.rotation.y=f*.5,b.material.opacity=m.hot?.64+.13*Math.sin(f*9):.18,x.visible=m.hot,T.forEach((A,L)=>{A.visible=m.hot;const v=(f*1.52+L*.33)%1;A.position.set(Math.cos(L*4)*.68,v*.48,Math.sin(L*4)*.68),A.scale.setScalar(1-v)})}),m.id===2&&l.forEach((y,b)=>y.visible=b<m.cracks),m.pole&&d.forEach((y,b)=>y.children.forEach((x,T)=>{x.material.color.set(b===+(m.pole>0)?16742367:7332351),x.material.opacity=.53+.45*Math.cos(f*4+T*1.5)})),m.wind&&p.forEach((y,b)=>{const x=Math.atan2(m.wind.z,m.wind.x),T=(f*2.7+b*3.71)%12-6,w=(b%5-2)*1.77;y.visible=Math.hypot(T,w)<5.55,y.rotation.y=-x,y.position.set(T*Math.cos(x)-w*Math.sin(x),0,T*Math.sin(x)+w*Math.cos(x))}),m.bumpers&&g.forEach((y,b)=>{y.position.set(m.bumpers[b].x,0,m.bumpers[b].z),y.rotation.y=f*3}),m.id===6&&(M.rotation.z=f*.21))}}const ci=2*Math.PI;function Cx(n,e){const t=document.createElement("canvas");t.width=t.height=e;const i=t.getContext("2d");i.scale(e/1536,e/1536),i.translate(768,768);let r=1123;function s(){return r=r*16807%2147483647,r/2147483647}const a=i.createRadialGradient(-120,-190,0,0,0,687),[o,c,h,u]=[["#ab7650","#684432","#342522","#ff6927"],["#418f98","#245667","#092831","#1cfad6"],["#8eb5cd","#507795","#1a3252","#5bd2ff"]][n];a.addColorStop(0,o),a.addColorStop(.71,c),a.addColorStop(1,h),i.fillStyle=a,i.fillRect(-768,-768,1536,1536);const l=(f,y,b,x=0,T=ci)=>{i.strokeStyle=b,i.lineWidth=y,i.beginPath(),i.arc(0,0,f,x,T),i.stroke()},d=i.getImageData(0,0,e,e),p=d.data,g=[.41,.038,.15][n];for(let f=0;f<p.length;f+=4){const y=1+(s()-.5)*g;for(let b=0;b<3;b++)p[f+b]*=y}if(i.putImageData(d,0,0),n===0)for(let f=0;f<12500*(e/1536);f++)i.fillStyle=s()<.5?"#25131646":"#ffdda831",i.beginPath(),i.ellipse(s()*1332-666,s()*1332-666,s()**4*6+.6,s()*2+.7,s()*ci,0,ci),i.fill();else if(n===1){i.save(),i.rotate(.56);for(let f=0;f<27;f++)i.fillStyle="#78f4ff0c",i.fillRect(s()*1440-720,-720,s()*120,1440);i.strokeStyle="#a4ffff37",i.lineWidth=2;for(let f=-8;f<9;f++)i.beginPath(),i.moveTo(-720,f*100),i.lineTo(720,f*100),i.stroke(),i.rotate(Math.PI/2);i.restore()}else{let f=function(y,b,x,T,w){i.strokeStyle="#d0f5ff71",i.lineWidth=w;for(let A=0;A<T;A++){const L=x+s()-.5,v=s()*29+5;i.beginPath(),i.moveTo(y,b),y+=Math.cos(L)*v,b+=Math.sin(L)*v,i.lineTo(y,b),i.stroke(),w>1&&s()>.68&&f(y,b,x+s()*2.8-1.4,5,w*.44)}};var m=f;for(let y=0;y<40;y++){let b=s()*ci;f(Math.cos(b)*660,Math.sin(b)*660,b+Math.PI,s()*24,s()*2.6+1)}}for(let f=0;f<490;f++){let y=s()*ci;l(s()*620,s()*2,"#ffffff0c",y,y+s()*1.2)}for(const f of[151,166,437,600,606])l(f,3,"#f2efdd54");for(let f=0;f<8;f++){let y=f*ci/8;l(536,4,"#fffeec96",y+.033,y+.751),l(534,14,"#ecfdff68",y+.12,y+.16),l(534,14,"#ecfdff68",y+.18,y+.22),l(598,20,"#fff8dce0",y-.007,y+.007),l(171,9,"#ffffff88",y+.07,y+.65)}i.fillStyle="#ffffff42",i.fill(new Path2D("M-108 -78H-57L-1 17 57 -78H108L2 88ZM-33 -78H33L0 -26Z")),l(745,208,"#0a0d14"),l(661,14,"#636c7a"),l(666,3,"#c0c6d2"),l(690,37,"#252a33"),l(733,9,"#353e51"),i.shadowColor=u,i.shadowBlur=18*(e/1536),l(640,6,u);for(let f=0;f<12;f++){let y=ci*f/12;l(692,11,u,y+.05,y+.48)}i.shadowBlur=0;for(let f=0;f<180;f++){let y=ci*f/180;l(715,8,"#9da7b179",y,y+.009),f%15===0&&(l(683,70,"#38404c",y-.023,y+.023),l(681,68,"#121721",y-.017,y+.017),l(684,13,"#747f8e",y-.01,y+.01))}const M=new Gh(t);return M.colorSpace=en,M.anisotropy=4,M}const Go=(n,e={})=>new zt({color:n,...e});function Px(){const n=[1.5,1.2,1];let e=0,t=0,i=0,r=0;return(s,a,o)=>{if(o>0&&(t+=Math.min(o,.1),i++,t>=.9)){const c=i/t;c<29&&(e=Math.min(e+1,n.length-1)),r=c>50?r+1:0,r>=3&&(e=Math.max(0,e-1),r=0),i=t=0}return Math.min(devicePixelRatio,n[e],Math.sqrt(1e6/(s*a)),1500/Math.max(s,a))}}let ga;function Lx(){if(ga)return ga;const n=new od({alpha:!0,antialias:!0}),e=new zl,t=tx();ld(e,n);const i=matchMedia("(prefers-reduced-motion: reduce)"),r=matchMedia("(pointer: coarse)").matches?Px():null,s=fx(e),a=px(e);let o=0;const c=[],h=[],u=[],l=Tx(e),d=new N,p=new lt(new zr(7.05,6.94,.4,128),new xs({color:3423558,metalness:.78,roughness:.37}));p.position.y=-.22,e.add(p);const g=Go(16777215,{toneMapped:!1}),M=new lt(new Mc(7.05,128),g);M.rotation.x=-Math.PI*.5,e.add(M);const m=Ax(e),f=Rx(e),y=new Dt;e.add(y);const b=(ne,pe,Pe,fe,K)=>{const q=new lt(ne,pe);return e.add(q),q.position.set(Pe,fe,K),q},x=new sn(.965,1,64),T=b(x,Go(16777215,{transparent:!0,opacity:.48}),0,.035,0);T.rotation.x=-Math.PI/2,T.scale.setScalar(.41),T.visible=!1;for(let ne=0;ne<2;ne++){const pe=b(new sn(.91,.96,64),Go(16777215),0,.055,0);pe.rotation.x=-Math.PI/2,h.push({halo:pe,contact:a(),wake:wx(e),attack:xx(e)})}const w=new ve;let A=0,L=0,v=0,_=0,S=0,P=0;const k=new Kt(44,1,.1,100),H=[];for(let ne=0;ne<7;ne++){const pe=(fe,K)=>new N(fe*Math.cos(K+ne*1.77),.754,fe*Math.sin(K+ne*1.77)),Pe=pe(1.48,.085);H.push(pe(1.16,0),Pe,Pe,pe(1.94,.044))}const I=new pt().setFromPoints(H),F=new As({color:1905685}),X=[];function z(ne,pe,Pe){ne.replaceChildren(n.domElement),o=pe,s.reset(pe),S=0,y.clear(),u.length=0,X.length=0,Pe.forEach((fe,K)=>{const q=$l(fe.ids,ln(fe)),de=new $a(I,F);q.children[0].add(de),h[K].cracks=de,q.scale.setScalar(.35),y.add(q),u.push(q);const Me=Dn[ln(fe)[0]];h[K].hue=Me,h[K].halo.material.color.set(Me),h[K].wake.reset(Me),h[K].attack.reset();let ye=document.createElement("span");ye.className="marker",ye.innerText=K?"CPU":"SEN",ye.style.setProperty("--hue",Me),X.push(ye),ne.appendChild(ye)}),g.map=c[pe]??=Cx(pe,r?1024:1536),g.needsUpdate=!0,l.reset(),T.visible=!1,L=0,_=0}function ee(ne){ne.slot==="special"&&!t.enabled&&!i.matches&&(_=.065),ne.slot!=="defense"&&h[ne.s.sign===1?0:1].attack.cast(ne)}function le(ne){const pe=(ne.sling?1.4:1)*ne.intensity*(ne.kind==="wall"?.035:ne.special?.245:.124);ne.kind==="wall"&&s.contact(ne),!t.enabled&&!i.matches&&(pe>=L&&(w.set(ne.nx,ne.nz),A=0,L=pe),_=Math.min(.07,Math.max(_,pe*.29))),l.emit(ne)}function ue(ne,pe,Pe,fe=!1){const{clientWidth:K,clientHeight:q}=n.domElement;if(!q||!K)return;v+=pe;let de;if(r)de=r(K,q,ne.launched&&!fe&&!ne.result?pe:0);else{ne.launched&&pe>0&&(P=Math.max(0,Math.min(25,P+(pe>.042?1:-.05))));const De=P>15?740:P>8?980:1500;de=Math.min(devicePixelRatio,1.5,De/Math.max(K,q))}(n.domElement.width!==Math.floor(K*de)||n.domElement.height!==Math.floor(q*de))&&n.setSize(Math.floor(K*de),Math.floor(q*de),!1),S=ne.result?S+pe:0;const Me=L*Math.cos(A*39),ye=i.matches;let Re=t.draw(K,q,ye?0:Me*w.x,ye?0:_,ye?0:Me*w.y);if(A+=pe,s.update(pe),fe){Re=k;const De=(ne.a.x+ne.b.x)/2,D=(ne.a.z+ne.b.z)/2,ie=Math.max(6,Math.hypot(ne.a.x-ne.b.x,ne.a.z-ne.b.z)*1.42)/Math.min(1,K/q),re=1.15+(ye?0:ne.time*.48);Re.aspect=K/q,Re.position.set(De+Math.cos(re)*ie,ie*.68,D+Math.sin(re)*ie),Re.lookAt(De,.55,D),Re.updateProjectionMatrix(),Re.updateMatrixWorld()}_*=Math.exp(-pe*8),L*=Math.exp(-pe*11),T.visible=!!Pe,Pe&&T.position.set(Pe.x,.032,Pe.z),[ne.a,ne.b].forEach((De,D)=>{const ie=u[D],re=h[D],Z=gx(De,ne.launched?ne.time:ye?0:v,S,ne.launched,ye);ie.position.set(Z.x,Z.y,Z.z),ie.rotation.set(Z.pitch,Z.yaw,Z.roll,"ZXY"),re.cracks.visible=De.hp[0]<=50,De.shattered&&(ie.position.set(De.x,.565,De.z),ie.rotation.set(0,De.spin,0),ie.children.forEach((Y,oe)=>{const{x:Ne,y:Fe,z:C,tilt:E,yaw:W}=vx(oe,S);Y.position.set(Ne,Fe,C),Y.rotation.set(E,W,E*.43)})),De.out&&(ie.position.x+=De.vx*S*.73,ie.position.z+=De.vz*S*.73,ie.position.y+=5*S-10*S**2,ie.rotation.z+=S*8),re.halo.visible=!De.out&&!De.shattered,re.contact(De,Z,o,re.hue,ne.launched&&!ye&&!fe?ne.time:-1),re.halo.position.set(De.x,.052,De.z),re.halo.scale.setScalar(De.buff>0?1.16+(ye?0:Math.sin(ne.time*14)*.072):1),re.attack.update(De,pe),re.wake.update(De,pe,ne.launched&&!ne.result),re.halo.material.color.set(De.wind?16727618:De.haste?7143391:De.fury?16756003:De.slow>0?10991871:re.hue);const se=d.set(Z.x,1.76+Z.height,Z.z).project(Re),ce=De.stun>0?Ur(De)?"edge":"stun":void 0;X[D].dataset.stun!==ce&&(ce?X[D].dataset.stun=ce:delete X[D].dataset.stun,X[D].textContent=ce==="edge"?D?"VUR!":"TEHLİKE":ce?"SERSEM":D?"CPU":"SEN"),X[D].style.left=(se.x+1)*50+"%",X[D].style.top=(1-se.y)*50+"%",X[D].style.opacity=ne.result||Math.abs(se.x)>1||Math.abs(se.y)>1||Math.abs(se.z)>1?0:1}),f(ne.field,ne.time),m(ne,v),l.tick(pe),n.render(e,Re)}return ga={draw:ue,setup:z,burst:le,cast:ee,view:t,canvas:n.domElement},ga}const sh={KeyF:"center",KeyZ:"left",KeyX:"right"};function ah(n){const e=(t,i,r,s,a)=>`<button data-do="route" data-route="${t}" title="${a}" aria-pressed="false">${n(s)}<span>${r}</span><kbd>${i}</kbd></button>`;return`<div class="routes"><div class="route-heading">Rota <button class="route-help" aria-label="Hareket taktikleri" data-do="guide">${n("CircleHelp")}</button></div>
 ${e("center","F","Merkezi tut","Crosshair","Ortayı 0,85 sn tut. Devir ve enerji kazan.")}
 ${e("left","Z","Sol tur","RotateCcw","Saat yönünün tersine tur at. Tam turdan sonra 4 sn içinde vur.")}
 ${e("right","X","Sağ tur","RotateCw","Saat yönünde tur at. Tam turdan sonra 4 sn içinde vur.")}
 <span id="route-hint">Bir rota seç veya kendin yönlendir</span></div>`}function Wo(n){for(const t of document.querySelectorAll("[data-route]"))t.setAttribute("aria-pressed",String(t.dataset.route===n));const e=document.querySelector("#route-hint");e&&(e.textContent=n==="center"?"Tek başına kal, hız ve enerji kazan":n?"Tam turdan sonra saldır":"Bir rota seç veya kendin yönlendir")}function Dx(n,e){return n.stun>0?"Sersem · "+(Math.ceil(n.stun*10)/10).toFixed(1).replace(".",",")+" sn":n.wind?"Kırıcı · "+n.wind.toFixed(1).replace(".",",")+" sn":n.evasion?"Kaçış":n.feint>0?"Hücum":n.fury?"Üçlü seri · +%20":n.boost?"Hız şeridi":n.haste?n.index===9?"Devir artışı":"Kusursuz kaçış":n.riposte?"İntikam hazır":n.dwell>=5?"Yıldız hazır":n.intent?n.set[n.intent.slot==="feint"?"attack":n.intent.slot].name+" geliyor!":n.disrupted?"Kasırga · "+n.disrupted.toFixed(1).replace(".",",")+" sn":n.slow?"Kilitlendi":n.wallDrag>.1?"Duvardan sekti":n.braking>0?"Sert dönüş":n.sling>0?"Sapan · "+n.sling.toFixed(1).replace(".",",")+" sn":Un(n)&&Un(e)?"Merkez çekişmeli":n.stationed?n.charge<100?"Merkez +5/sn":"Merkez · Tam şarj":n.capture>0?"Merkez %"+Math.floor(100*n.capture):n.chasing?"Hücum":an(n.route)||n.lap>.18?(n.winding<0?"↺":"↻")+" Tur %"+Math.floor(n.lap*100):ix[n.route]??"Elle kontrol"}function Ix(n,e,t){const i=document.getElementById("move"+t);if(n.active==="shield"){const c=tc(n),h=c?"perfect":"shield",u=c?"Kalkan · Sersemletir":"Kalkan · "+(Math.ceil(n.buff*10)/10).toFixed(1).replace(".",",")+" sn";i.dataset.tone!==h&&(i.dataset.tone=h),i.textContent!==u&&(i.textContent=u);return}const r=Dx(n,e),s=Math.round((Ms(n)-1)*100),a=Ur(n)?"exposed":n.stun>0||n.wallDrag>.1||n.braking>0||n.intent?"warning":n.sling>0?"sling":n.capture>0?"claim":"";i.dataset.tone!==a&&(i.dataset.tone=a);const o=r+(!n.stun&&!n.intent&&s?"  ·  "+(s>0?"+":"−")+"%"+Math.abs(s):"");i.textContent!==o&&(i.textContent=o)}const Ux=`<h2>Hareket taktikleri</h2>
 <h3><span class="key-hint">E · </span>Kalkanla karşıla</h3><p>Kalkan 2 saniye içinde gelen ilk saldırının %65’ini geri yansıtır. Tüm bekleme sürelerin sıfırlanır. Kalkan ilk 0,3 saniye altın rengindedir. Bu anda isabet eden rakip 1,5 saniye sersemler. Maviye dönünce yalnızca hasarı yansıtır ve süreleri sıfırlar.</p>
 <h3>Kenarda bitir</h3><p>Sersemleyen rakip kırmızı şeride girince “Vur!” işareti çıkar. Saldırı tuşuna basarak ya da kendin yönlendirerek tekrar vur. Çapa da ilk saldıranı sersemletir. Normal vuruşta duvara çarpan topaç yavaşlayarak seker.</p>
 <h3><span class="key-hint">F · </span>Merkezi tut</h3><p>Yeşil halkada 0,85 saniye tek başına ve yavaş kal. Devrin önce %15, sonra %30’a kadar artar. Merkezi tutarken her saniye 1,5 dönüş enerjisi ve 5 yetenek enerjisi kazanır, %20 daha az savrulursun. Rakip de girerse üstünlük kesilir.</p>
 <h3><span class="key-hint">Z / X · </span>Sol veya sağ tur</h3><p>Kesintisiz dönerken zemin enerjini tüketmez. Her tam tur +%20 devir kazandırır. İki turda +%40’a ulaşırsın. Rakibin yolunu kesip vurursan tur ilerlemesi ve tur bonusu sıfırlanır. Tam turdan sonra 4 saniye içinde çarp. Sapan vuruşu %25 daha fazla hasar ve %50 daha güçlü itiş sağlar.</p>
 <h3>Ani yön değişimi</h3><p>Hızla ters yöne çekersen biriken tur avantajını kaybedersin. Devrin %25 düşer ve 1,2 saniyede toparlanır. Geniş dönerek hızını koru.</p>
 <p>Aynı rotaya yeniden basarak takibe dön. Serbest kamerada da rota seçebilirsin. Altın kalkan için darbeden hemen önce savunma tuşuna bas.</p>`,oh={attack:"Q",defense:"E",special:"Boşluk",feint:"B",breaker:"V",dodge:"Shift"},lh={KeyB:"feint",KeyV:"breaker",ShiftLeft:"dodge",ShiftRight:"dodge",KeyQ:"attack",KeyE:"defense",Space:"special",Digit1:"attack",Digit2:"defense",Digit3:"special"},dt=n=>document.querySelector(n);function ki(n,e){const t=String(e);n.textContent!==t&&(n.textContent=t)}function Nx({player:n,id:e,series:t,icon:i,goHome:r,esc:s,world:a=0,match:o,openCareer:c,locked:h,botId:u=0,difficulty:l=0,profile:d,reward:p,memory:g,modify:M,stickRight:m,rememberSide:f}){const y=matchMedia("(prefers-reduced-motion: reduce)"),b=Lx(),x=b.view,T=dt("#battle"),w=dt("#battle-info"),A=dt("#match");let L,v,_,S,P,k,H,I=!1,F=null,X=null,z=null,ee=0,le=0,ue=0,ne=0,pe,Pe=0,fe=0;const K=new AbortController,q=(U,B,V)=>U.addEventListener(B,V,{signal:K.signal}),de=nx(x,b.canvas,q,()=>x.enabled&&["run","ready"].includes(P)),Me=new Set,ye=s(n.name),Re=matchMedia(dd),De=Z_(T,q,()=>P!=="run"?!1:(Ne(null),D(),!0));function D(){F=X=null}function ie(){Me.clear(),D(),de(),De.cancel()}function re(){T.classList.toggle("touch",Re.matches),T.classList.toggle("stick-right",m),ie()}re(),q(Re,"change",re),q(window,"resize",ie);const Z=(U,B,V="thin")=>`<button class="${V}" data-do="${U}">${B}</button>`,se=()=>o?.label??(t?`Tur ${e+1}/3 &nbsp; · &nbsp; ${k[0]} – ${k[1]}`:"Hızlı maç"),ce=(U,B=1.35)=>{w.textContent=U,ne=B,w.classList.toggle("visible",!!U)};function Y(){const U=dt("#camera-bar");T.classList.toggle("free",x.enabled);const B=(ae,Se,Ve,Xe="")=>`<button data-do="${ae}" title="${Se}" aria-label="${Se}">${i(Ve)}${Xe}</button>`,V=x.enabled?"Sabit kamera":"Serbest kamera";U.innerHTML=B("camera",V+" (C)","Camera",`<span>${V}</span><kbd>C</kbd>`)+(x.enabled?B("center","Ortala (R)","RotateCcw")+B("zoom-in","Yakınlaş","ZoomIn")+B("zoom-out","Uzaklaş","ZoomOut"):"")}function oe(U){["run","ready"].includes(P)&&(U==="camera"?(x.toggle(!x.enabled),ie(),Y(),ce(x.enabled?"Serbest kamera":"Sabit kamera")):U==="center"?x.reset():x.dolly(U==="zoom-in"?-.22:.22))}function Ne(U){P!=="run"&&P!=="ready"||(z=z===U?null:U,z&&(D(),De.cancel(),x.enabled||Me.clear()),Wo(z))}function Fe(){k=[0,0],H=!1,I=!1,t&&(e=0),C()}function C(){L=j_(),S=o?.bot??Va(Ha(u,e,ln(n)[0]),g,os(d.wins,l)),fe=0,Pe=0,_=hx(n.ids,S.ids,e,1+Math.floor(Math.random()*101),d.levels,[n.loadout,S.loadout],os(d.wins,l),{world:a,read:S.style,personality:o?.personality??rc[u]}),b.setup(dt("#field"),e,[n,S]);const U=(B,V,ae)=>`<div class="fighter" style="--fighter:${Dn[ln(B)[0]]}"><div><b>${s(B.name)}</b><strong id="e${ae}">100</strong></div><div class="power"><div class="loss" id="loss${ae}"></div><div id="p${ae}"></div></div><div class="readout">
      <span class="tach"><span id="rpm${ae}">${V.rpm}</span> dev/dk</span>
      <small title="${V.fit.toLocaleString("tr-TR")} uyum">${ae?"Sv. "+V.level:"Sen"} · ${V.skill.name}</small>
      <em class="mini-charge">${i("Zap")}<span id="charge${ae}">0</span></em>
      </div><div class="integrity" id="parts${ae}">${Sn.map(Se=>`<i title="${Se}"></i>`).join("")}</div><span class="motion-state" id="move${ae}"></span></div>`;dt("#hud").innerHTML=`${Z("exit",i("ArrowLeft"),"icon")}${U(n,_.a,0)}<div class="clock"><b id="seconds">1:30</b><small>${yr(a,Ft[e].name)}</small>${a?'<span id="weather"></span>':""}</div>${U(S,_.b,1)}${Z("pause",i("Pause"),"icon")}`,dt("#hud [data-do=exit]").ariaLabel="Atölyeye dön",dt("#hud [data-do=pause]").ariaLabel="Duraklat",P="ready",z=null,ie(),Y(),ue=0,le=0,ce(S.note?S.name+" · "+S.note:"",2.6),pe=`${ah(i)}<div class="foot playpanel"><div><small>${se()}</small><strong><span class="fixed-text">Yön seçmek için arenaya dokun</span><span class="free-text">Kamerayı sürükle, sonra fırlat</span></strong></div>${Z("launch",`Fırlat ${i("ChevronsRight")}`,"primary")}</div>`,A.innerHTML=pe,a&&ki(dt("#weather"),_.field.text),b.draw(_,0)}function E(U){P==="ready"&&(_.launch(U?.x,U?.z),Lt("start"),P="run",W())}function W(){const U=_.a,B=Object.entries(U.set).map(([V,ae])=>`<button data-do="${V}" class="action ${V}" title="${ae.desc}" aria-label="${ae.name} · ${ae.cost} enerji">
      ${i(ae.icon)}<span><b class="${ae.name.length>8?"long":""}">${ae.name}</b><small>${i("Zap")} ${ae.cost} <i></i></small></span><kbd>${oh[V]}</kbd>
    </button>`).join("");A.innerHTML=`${ah(i)}<div class="deck">${K_}
      <div class="meter"><b>${i("Zap")}Yetenek enerjisi</b><div role="meter" aria-label="Yetenek enerjisi" aria-valuemin="0" aria-valuemax="${Cn.max}" class="segments"><div></div></div><strong><span id="charge-val"></span> / ${Cn.max}</strong><em id="charge-gain"></em></div>
      <div class="actions">${B}</div>
      </div>
      <div class="piloting"><small>${se()}</small><span class="fixed-text">Sürükle veya WASD ile yönlendir</span><span class="free-text">Rota kontrolü</span></div>
      <div class="camera-guide free-text">Sürükle · Döndür<br>WASD · Kaydır<br>Tekerlek · Yakınlaş</div>`,Wo(z),he()}function J(U){if(P==="run"){if(!_.use(U)){const B=_.a;B.stun>0?ce("Sersemledin",.45):ql(B,U)<=0&&B.charge<B.set[U].cost&&ce(`${B.set[U].cost-B.charge} enerji gerekiyor`,.72);return}L.capture(_.events.at(-1)),he()}}function he(){const U=_.a,B=dt(".segments");if(B){B.getAttribute("aria-valuenow")!==String(U.charge)&&(B.setAttribute("aria-valuenow",U.charge),B.firstElementChild.style.width=U.charge+"%",dt("#charge-val").textContent=U.charge);for(const[ae,Se]of Object.entries(U.set)){const Ve=dt(`[data-do="${ae}"]`),Xe=U.active===Se.id,Et=ql(U,ae),Ut=Ve.disabled;Ve.disabled=!Vt(U,ae)||!!_.result,Ut&&!Ve.disabled&&ae==="special"&&!y.matches&&Ve.animate([{filter:"brightness(1)"},{filter:"brightness(1.68)",offset:.31},{filter:"brightness(1)"}],{duration:475}),Ve.classList.toggle("active",Xe),Ve.classList.toggle("finish",ae==="attack"&&!Ve.disabled&&Ur(_.b)),Ve.style.setProperty("--wait",(Et&&U.recovery?Math.min(100,100*Et/U.recovery):0)+"%"),ki(Ve.querySelector("i"),Xe?"Aktif":Et?(Math.ceil(Et*10)/10).toFixed(1).replace(".",",")+" sn":"")}}a&&ki(dt("#weather"),_.field.text);const V=Math.max(0,90-Math.floor(_.time));ki(dt("#seconds"),Math.floor(V/60)+":"+String(V%60).padStart(2,"0")),[_.a,_.b].forEach((ae,Se)=>{const Ve=dt("#parts"+Se).children;ae.hp.forEach(($t,wi)=>{const Ai=Math.ceil($t),ni=Ve[wi];ni.dataset.value!==String(Ai)&&(ni.dataset.value=Ai,ni.style.setProperty("--health",Ai+"%"),ni.title=Sn[wi]+" · %"+Ai+($t<=50?" · "+Ju[wi]:""),ni.style.color=$t<=50?"#ff6553":$t<75?"#ffc949":"#93dece")}),Ix(ae,Se===0?_.b:_.a,Se),ki(dt("#charge"+Se),ae.charge),ki(dt("#e"+Se),Math.ceil(ae.energy));const Xe=dt("#rpm"+Se);ki(Xe,ae.rpm),Xe.parentNode.dataset.flow!==(ae.flow??"")&&(Xe.parentNode.dataset.flow=ae.flow??"");const Et=dt("#p"+Se),Ut=dt("#loss"+Se),Ti=parseFloat(Et.style.width)||100;ae.energy<Ti-.6&&(Ut.style.width=Ti+"%",Ut.getAnimations().forEach($t=>$t.cancel()),y.matches||Ut.animate([{width:Ti+"%",opacity:.85},{width:Ti+"%",opacity:.62,offset:.18},{width:ae.energy+"%",opacity:0}],{duration:410,easing:"ease-out"})),Et.style.width=ae.energy+"%"})}function te(){const U=(B,V)=>`<b class="${B.hp[V]<=50?"worn":""}">%${Math.ceil(B.hp[V])}</b>`;return`<details class="condition"><summary>Parça durumu · ${_.a.combos} kombo · ${_.a.evades} kaçış</summary>
    <div><b>Sen</b><span>Katman · Hasar etkisi</span><b>Rakip</b></div>
    ${Sn.map((B,V)=>`<div>${U(_.a,V)}<span>${B}<small>${Ju[V]}</small></span>${U(_.b,V)}</div>`).join("")}
    <p>Yarı sağlamlıkta zayıflarsın. İki parçan kırıldıktan sonra kritik darbe alırsan parçalanırsın.</p></details>`}const Ue=()=>"Joystick "+(m?"sağda":"solda")+" · Yer değiştir";function ge(U=!1){if(!(P!=="run"&&P!=="ready"&&!(P==="pause"&&U))){if(P="pause",ie(),ce(""),Ta(),U){A.innerHTML=`<div class="veil"><div class="result guide">${Ql}${Ux}${Z("resume","Devam et "+i("Play"),"primary")}</div></div>`;return}A.innerHTML=`<div class="veil"><div class="result"><h2>Maç duraklatıldı</h2>${Re.matches?`<p>Joystick ile yön ver, diğer elinle hamle yap. Çubuğu bırakınca otomatik takip başlar.</p>${Z("side",i("Move")+Ue())}${Z("guide","Hareket ve kombo rehberi")}`:""}${te()}${a?`<p>${on[a].name} · ${on[a].info}</p>`:""}<p>Temel enerji kazancı çarpışmada 20, duvardan sekmede 5 puandır.</p><div class="pause-skills">${Object.entries(_.a.set).map(([B,V])=>`<div class="${B}"><b>${Re.matches?"":oh[B]+" · "}${V.name} · ${V.cost}</b>${V.desc}</div>`).join("")}</div><p>${Re.matches?"Kamera simgesine dokun. Tek parmakla döndür, iki parmakla yakınlaş veya kaydır.":"C ile kamerayı değiştir. Serbest kamerada sürükleyerek dön, iki parmakla veya tekerlekle yakınlaş, R ile ortala."}</p>${Z("resume","Devam et "+i("Play"),"primary")}${Z("sound",ka()?"Sesi aç":"Sesi kapat")}${Z("home","Atölyeye dön")}</div></div>`}}function Ce(){if(P==="pause"){if(!_.launched){P="ready",A.innerHTML=pe,Wo(z);return}P="run",le=0,W()}}function Le(){P="review",T.classList.add("review"),v=-1,ee=L.frames[0].time,b.setup(dt("#field"),e,[n,S]),A.innerHTML=`<div class="review-controls"><small>SON DARBE · ½×</small>${Z("skip","Sonuca dön")}</div>`}function me(U){const B=L.frames;for(ee+=U*.5;v+1<B.length&&B[v+1].time<=ee;){const ae=B[++v];(ae.a.shattered||ae.b.shattered)&&Lt("shatter",1,.5);for(const Se of ae.events){if(Se.kind==="ability"||Se.kind==="release"){b.cast(Se),Lt(Se.kind==="release"?"release":Se.slot,.78);continue}b.burst(Se),Zu({...Se,x:0})}}b.draw(Q_(B,v,ee),U*.5,null,!0);const V=B.at(-1);ee>=V.time+(V.a.shattered||V.b.shattered?1.28:.82)&&Ee(!1)}function Ee(U=!0){T.classList.remove("review");const{winner:B,reason:V}=_.result;B&&U&&k[B===1?0:1]++,ie(),P="end",ce("");const ae=!t||e===2,Se=t&&ae?Math.sign(k[0]-k[1]):B,Ve=t&&ae?Se>0?"Seriyi kazandın":Se<0?"Seriyi kaybettin":"Seri berabere":Se>0?"Kazandın":Se<0?"Kaybettin":"Berabere",Xe=V==="Arena dışı"?B===1?"Kenarda sersemleyen "+S.name+" dışarı savruldu.":"Rakip, sersemlediğin sırada seni kenarda yakaladı.":V==="Dönüş durdu"?B===1?S.name+" durdu.":"Dönüş enerjin tükendi.":V+".";A.innerHTML=`<div class="veil"><div class="result"><small>${t?`Seri &nbsp; ${k[0]} – ${k[1]}`:yr(a,Ft[e].name)}</small>
  <h1>${Ve}</h1><p>${Xe} ${_.time.toFixed(1).replace(".",",")} sn &nbsp; · &nbsp; ${_.hits} çarpışma</p>
  <div class="scorecard"><span>${ye}<b>${Math.ceil(_.a.energy)}</b></span><small>Dönüş</small><span>${S.name}<b>${Math.ceil(_.b.energy)}</b></span></div>
  <div class="motion-summary"><span>Merkez<b>${_.a.centerTime.toFixed(1).replace(".",",")} sn</b></span><span>Tam tur<b>${_.a.laps}</b></span><span>Sapan vuruşu<b>${_.a.launches}</b></span></div>
  ${te()}<div class="earned">${i("Hexagon")} <strong>+${Pe} GP</strong><span>Toplam ${d.points} GP</span></div>
  ${o?`<p class="prize-msg">${_.prize}</p>${Z("career","Turnuvaya dön "+i("Trophy"),"primary")}`:ae?Z("replay","Tekrar oyna "+i("RotateCw"),"primary"):Z("next",Ft[e+1].name+" turuna geç "+i("ChevronRight"),"primary")}
  ${Z("highlight","Son darbeyi izle "+i("Play"))}
  ${ae?Z("upgrade","Parçaları geliştir "+i("ChevronsUp")):""}${!ae&&!H?Z("swap","Parça değiştir · 1 hak"):""}${Z("home","Atölyeye dön")}</div></div>`}function He(){if(H||e>=2)return;I=!0;const U=Ar(n.ids,d.levels).fits[e+1],B=(V,ae)=>`<div class="swap-row"><small>${V}</small>${Nn[ae].map(([Se],Ve)=>{if(h(ae,Ve))return"";let Xe=n.ids.slice();Xe[ae]=Ve;const Et=Ar(Xe,d.levels).fits[e+1];return`<button data-do="choose" data-val="${ae}${Ve}" ${Ve===n.ids[ae]?"disabled":""}>${Se} <b>${Et.toLocaleString("tr-TR")}</b></button>`}).join("")}</div>`;A.innerHTML=`<div class="veil"><div class="result change"><h2>Tek parça değiştir</h2><p>${Ft[e+1].name} uyumun ${U.toLocaleString("tr-TR")}. Seçimin kalan turlarda geçerli.</p>${Sn.map(B).join("")}${Z("cancel","Geri dön")}</div></div>`}function ze(){!t||e===2||(I=!1,e++,C())}function Te(U){const B=U.s===_.a;if(U.kind==="retreat"){ce((B?n.name:S.name)+" · Aldatma",.74);return}if(U.kind==="release"){b.cast(U),Lt("release");return}if(U.kind==="combo"||U.kind==="breakGuard"||U.kind==="avoid"){const V=U.label??(U.kind==="breakGuard"?"Kalkan kırıldı":U.perfect?"Kusursuz kaçış":"Kaçış");ce((B?"Sen":S.name)+" · "+V,1),b.cast({...U,move:{id:"combo"},slot:"combo",x:U.s.x,z:U.s.z,angle:0}),Lt(U.kind);return}if(U.kind==="interrupt")U.cyclone?ce("Kasırga · 1,8 sn hız bonusu yok",.86):U.s===_.a?ce("Turun bozuldu",.86):U.s===_.b&&!_.b.intent&&ce("Rakibin turunu kestin",.86);else if(U.kind==="heal")U.healed>0&&ce((U.s===_.a?n.name:S.name)+" · +"+U.healed.toFixed(1).replace(".",",")+" dönüş enerjisi",1);else if(U.kind==="warning")ce(S.name+" · "+U.move.name+" geliyor!",.72),Lt("warning");else if(["brake","lap","claim"].includes(U.kind))U.s===_.a&&(ce({claim:"Merkez sende · Enerji doluyor",lap:"Sapan hazır · 4 sn içinde vur",brake:"Sert dönüş · −%25 devir"}[U.kind],1.1),Lt(U.kind));else if(U.kind==="ability"){const V=!B&&U.slot==="feint"?U.s.set.attack.name:U.move.name;ce((B?n.name:S.name)+"  ·  "+V,1),b.cast(U),Lt(U.slot)}else{if(U.added&&(U.kind==="hit"||U.s===_.a)){const V=dt("#charge-gain");V.textContent="+"+U.added,V.getAnimations().forEach(ae=>ae.cancel()),V.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(-18px)"}],{duration:640,easing:"ease-out"})}if(U.kind==="recharge")return;if(Zu({...U,x:x.stereo(U)}),U.shield){const V=U.reflected.toFixed(1).replace(".",","),ae=U.shield===_.a,Se=ae?V+" hasar yansıttın":V+" hasar geri döndü",Ve=U.parried?ae?"Rakip sersemledi":"Sersemledin":ae?"Bekleme bitti":"Rakip hazır";ce(Se+" · "+Ve,1.2)}else U.parried?ce(U.parried===_.b?"Savunma başarılı · Rakip sersemledi":"Savunmaya çarptın · Sersemledin",.95):U.sling&&!_.events.some(V=>V.kind==="combo")&&ce("Sapan vuruşu",.75);U.critical&&!U.blocked&&!U.sling&&ce("Kritik vuruş",.68),U.critical&&(fe=.25),U.parried?fe=.28:(U.special||U.sling)&&(fe=Math.max(fe,.17)),b.burst(U)}}function $e(){let U=Number(Me.has("KeyD")||Me.has("ArrowRight"))-Number(Me.has("KeyA")||Me.has("ArrowLeft")),B=Number(Me.has("KeyS")||Me.has("ArrowDown"))-Number(Me.has("KeyW")||Me.has("ArrowUp"));if(F){if(Math.hypot(F.x,F.z)<1.05)return{mode:"center"};U=F.x-_.a.x,B=F.z-_.a.z}const V=Math.hypot(U,B);return F&&V<.28?{x:0,z:0}:V>.12?{x:U/V,z:B/V}:null}function O(U){const B=le?Math.max(0,Math.min(.22,(U-le)/1e3)):0;if(le=U,P==="review"){me(B);return}if(["ready","run"].includes(P)&&(ne>0&&(ne-=B)<=0&&ce(""),x.enabled)){const V=$e();V&&x.pan(V.x*B*5.4,V.z*B*5.4)}if(P==="run"){ue+=B*(fe>0?.37:1),fe=Math.max(0,fe-B);const V=De.read(),ae=V&&x.direction(V.x,V.z);for(;ue>=1/120&&!_.result;){const Se=_.events.length;_.step(1/120,ae??(z?{mode:z}:x.enabled?null:$e())),L.record(_,Se),ue-=1/120}for(const Se of _.events)Te(Se);_.events.length=0,he(),_.result||Y_([_.a,_.b],e,x.stereo),_.result&&(Ta(),(_.a.shattered||_.b.shattered)&&Lt("shatter"),Pe=p(_,{match:o,name:S.name,arena:yr(a,Ft[e].name),mode:t?"Üçlü seri":"Hızlı maç"}),ie(),P="slow",ee=_.a.shattered||_.b.shattered?1.28:.82,ce(_.result.reason==="Arena dışı"?"Bitirici vuruş · Arena dışı":_.result.reason))}else P==="slow"&&(ee-=B)<=0&&Ee();P!=="pause"&&P!=="end"&&b.draw(_,B,F)}const _e=new WeakSet;q(T,"pointerdown",U=>{if(U.pointerType==="mouse"||U.button!==0)return;const B=U.target.closest(".action, [data-route]");B&&(_e.add(B),U.preventDefault(),B.dataset.route?(Lt(),Ne(B.dataset.route)):J(B.dataset.do))}),q(T,"contextmenu",U=>{U.target.closest("#field, .deck, .routes")&&U.preventDefault()}),q(T,"click",U=>{const B=U.target.closest("[data-do]");if(B&&!(_e.delete(B)&&U.detail&&U.pointerType!=="mouse"))switch(B.dataset.do!=="launch"&&!B.classList.contains("action")&&Lt(),B.dataset.do){case"career":r(),c();break;case"highlight":Le();break;case"skip":Ee(!1);break;case"home":r();break;case"exit":P==="run"?ge():r();break;case"guide":ge(!0);break;case"route":Ne(B.dataset.route);break;case"launch":E();break;case"camera":case"center":case"zoom-in":case"zoom-out":oe(B.dataset.do);break;case"attack":case"defense":case"feint":case"dodge":case"breaker":case"special":J(B.dataset.do);break;case"pause":P==="pause"?Ce():ge();break;case"side":m=!m,f(m),re(),B.innerHTML=i("Move")+Ue();break;case"sound":cd(),B.textContent=ka()?"Sesi aç":"Sesi kapat";break;case"upgrade":r(),M();break;case"resume":Ce();break;case"next":ze();break;case"swap":He();break;case"cancel":I=!1,Ee(!1);break;case"replay":Fe();break;case"choose":{if(!I||H)return;const[V,ae]=B.dataset.val.split("").map(Number);if(h(V,ae))return;n.ids[V]=ae,H=!0,ze();break}}}),q(b.canvas,"pointerdown",U=>{x.enabled||X!==null||De.read()||!["run","ready"].includes(P)||(X=U.pointerId,U.preventDefault(),b.canvas.setPointerCapture(U.pointerId),Ne(null),F=x.target(U),P==="ready"&&E(F))}),q(b.canvas,"pointermove",U=>{U.pointerId===X&&F&&!x.enabled&&(F=x.target(U))});for(const U of["pointerup","pointercancel","lostpointercapture"])q(b.canvas,U,B=>{B.pointerId===X&&D()});function be(){ie(),P==="run"&&ge(),le=0}return q(window,"blur",be),q(window,"pagehide",be),q(document,"visibilitychange",()=>{document.hidden&&be()}),q(window,"keydown",U=>{if(P==="review"){U.code==="Escape"&&Ee(!1);return}if(!(U.ctrlKey||U.altKey||U.metaKey)){if(sh[U.code]){U.repeat||Ne(sh[U.code]);return}if(!x.enabled&&(U.code.startsWith("Arrow")||["KeyW","KeyA","KeyS","KeyD"].includes(U.code))&&z&&Ne(null),["run","ready"].includes(P)&&(lh[U.code]||U.code==="KeyC"||U.code==="KeyR")){if(U.preventDefault(),U.repeat)return;U.code==="KeyC"?oe("camera"):U.code==="KeyR"?x.enabled&&oe("center"):P==="ready"?U.code==="Space"&&E():J(lh[U.code]);return}(U.code==="Escape"||U.code==="KeyP")&&(P==="pause"?Ce():ge()),U.code.startsWith("Arrow")&&U.preventDefault(),Me.add(U.code)}}),q(window,"keyup",U=>Me.delete(U.code)),Fe(),{frame:O,stop(){Ta(),ie(),K.abort(),x.toggle(!1),T.classList.remove("free","review","stick-right","touch"),dt("#camera-bar").replaceChildren(),T.querySelector("#field").replaceChildren(),A.replaceChildren(),dt("#hud").replaceChildren(),ce("")},unpause:Ce}}const $o=matchMedia(dd);document.addEventListener("pointerup",Za,{capture:!0,passive:!0});document.addEventListener("keydown",Za,{capture:!0});const kx={Wrench:Df,Boxes:Zd,Swords:wf,Volume2:Pf,VolumeX:Lf,CircleHelp:rf,Maximize:ff,Minimize:pf,Pencil:xf,Layers:hf,RotateCcw:Mf,Info:uf,BookmarkPlus:qd,ChevronsRight:tf,ChevronRight:ef,Shield:Ef,Gauge:of,Zap:Uf,Scale:Sf,X:If,Check:Jd,Trash2:Rf,ArrowLeft:Kd,Pause:_f,Play:yf,RotateCw:bf,Palette:vf,ChevronsUp:nf,Hexagon:cf,ChevronLeft:Qd,Snowflake:Tf,Anchor:Yd,Flame:af,Camera:jd,ZoomIn:Nf,ZoomOut:kf,Crosshair:sf,Move:mf,Tornado:Af,Orbit:gf,Hammer:lf,Trophy:Cf,Lock:df},et=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${kx[n].map(([e,t])=>`<${e} ${Object.entries(t).map(([i,r])=>`${i}="${r}"`).join(" ")}/>`).join("")}</svg>`,ht=n=>document.querySelector(n),Ja=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Nr=n=>n.toLocaleString("tr-TR",{maximumFractionDigits:1});document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=et(n.dataset.icon));function Bn(n,e){try{return JSON.parse(localStorage.getItem("vx."+n))??e}catch{return e}}function gn(n,e){try{return localStorage.setItem("vx."+n,JSON.stringify(e)),!0}catch{return!1}}let je=Bn("project",structuredClone(gi[0])),bt=Bn("ground",0),wn=Bn("world",0),Wi=Bn("saved",[]);on[wn]||(wn=0);bt=on[wn].ground??(Ft[bt]?bt:0);let _d=!1,Mn=-1,yi=null,ch;const Tt=ht("#dialog"),It=Wd(Bn("progress",{})),fn=Od(Bn("career",{}));function jl(n=0){ti("Kariyer",Gd(fn,je,Mi,n,{icon:et,preview:Ct,esc:Ja}),"career"),Tt.scrollTop=0}const Mi=Bn("memory",{});let Ln=Bn("difficulty",0);(!Number.isInteger(Ln)||Ln<0||Ln>as.length)&&(Ln=0);let bi=Bn("bot",0);pi[bi]||(bi=0);function Jl(){gn("progress",It)||za("İlerleme yalnızca bu oturumda geçerli")}function Fx(n,e){const t=$d(It,n);return t&&(Object.assign(Mi,Fd(Mi,n)),gn("memory",Mi),n.prize=Vd(fn,n,e),gn("career",fn),Jl()),t}const bs=n=>Ar(n,It.levels);function Ss(n,e=je.ids[n]){return Ba(It.levels,n,e)}function zx(){const n=ht("#preview");if(!n.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"}))throw Tt.textContent="VORTEX için WebGL 2 gerekiyor. Tarayıcında donanım hızlandırmayı açıp sayfayı yenile.",Tt.showModal(),Error("WebGL2 unavailable");return $_(n)}const Ct=zx();function za(n){ht("#toast").textContent=n,ht("#toast").className="up",clearTimeout(ch),ch=setTimeout(()=>ht("#toast").className="",2300)}function Ox(n){return n!==0?`<span class="skillfx">${et(ph[n])}</span>`:`<svg class="meteor" viewBox="0 0 140 110" fill="none" aria-hidden="true">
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
 <path d="M13 88l7-5-3 6ZM20 95l15-7-7 6ZM52 57l15-13-10 13Z" fill="#fff3b1"/></svg>`}function Es(n=je){const e=bs(n.ids),t=nc(e.index,n.loadout);Ct.update(n),ht("#name").textContent=n.name;const i=Va(Ha(bi,bt,ln(n)[0]),Mi,os(It.wins,Ln));ht("#matchup").innerHTML=`${et("Gauge")} <span>Sen <b>${Zl(e.speed)}</b></span><i>VS</i><span>${i.name} <b>${Zl(Ar(i.ids).speed)}</b></span> dev/dk ${et("ChevronRight")}`,ht("#funds").textContent=Nr(It.points)+" GP",ht("[data-act=career]").classList.toggle("payable",Ga(fn).some(s=>s.progress===s.goal&&!s.taken));const r=ln(n);ht(".partlist").innerHTML=Sn.map((s,a)=>`<button data-act="part" data-id="${a}" class="part"><img src="${Ct.photo(n,a)}" alt=""><span><small>${s}<em class="rank ${Ss(a,n.ids[a])>1?"up":""}">Sv. ${Ss(a,n.ids[a])}</em></small><b>${Nn[a][n.ids[a]][0]}</b></span>${et("ChevronRight")}</button>`).join(""),ht("#stats").innerHTML=Mr.map((s,a)=>`<div class="stat"><div>${et(["Swords","Gauge","Shield","Zap","Scale"][a])}${s}<strong>${e.scores[a]}</strong></div><div class="track"><div style="width:${e.scores[a]}%"></div></div></div>`).join(""),ht("#skill").innerHTML=`${Ox(e.index)}<small>${ic(n.ids)?.name??"Yetenek seti"} ${et("ChevronRight")}</small><b>${e.skill.name}</b><span>${t.attack.name} · ${t.defense.name}</span>`,ht("#paints").innerHTML=Dn.slice(0,6).map((s,a)=>`<button data-act="paint" data-id="${a}" title="Tümünü boya · ${es[a]}" style="--sw:${s}" aria-pressed="${r.every(o=>o===a)}"></button>`).join(""),ht("#grounds").innerHTML=Ft.map((s,a)=>`<button class="terrain land${a}" data-act="terrain" data-id="${a}" aria-pressed="${a===bt}" title="${s.info}"><b>${bt===a?yr(wn,s.name):s.name}</b><span>${Nr(e.fits[a])} <em>uyum</em></span>${a===bt?et("Check"):""}</button>`).join("")}function yn(){Es(),gn("project",je),gn("ground",bt),gn("world",wn)}function ti(n,e,t=""){Tt.className=t,Tt.innerHTML=`<div class="topline"><h2>${n}</h2><button class="icon" data-act="close" aria-label="Kapat">${et("X")}</button></div>${e}`,Tt.open||Tt.showModal()}function wr(){Tt.close()}Tt.addEventListener("close",()=>{Mn!==-1&&(Mn=-1,Ct.select(-1),Es()),yi&&yi.unpause()});Tt.addEventListener("click",n=>{if(n.target===Tt){const e=Tt.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&wr()}});function Fi(n,e="parts",t=!1){Mn=n,Ct.select(n);const i=je.ids[n],r=Ss(n),s=ln(je)[n],a=`<div class="tabs">${[["parts","Parça seç","Layers"],["color","Boya","Palette"],["upgrade","Geliştir","ChevronsUp"]].map(([u,l,d])=>`<button data-act="layer-tab" data-tab="${u}" aria-pressed="${u===e}">${et(d)} ${l}</button>`).join("")}</div>`,o=u=>`<button class="icon" data-tab="${e}" data-act="step-layer" data-id="${u}" aria-label="${u>0?"Sonraki":"Önceki"} katman">${et(u>0?"ChevronRight":"ChevronLeft")}</button>`,c=`<div class="display-part ${t?"raised":""}">${o(-1)}<img alt="" src="${Ct.photo(je,n)}">${o(1)}</div>
  <div class="part-label"><h3>${Nn[n][i][0]}</h3><b>Sv. ${r}</b></div>`;let h;if(e==="color")h=`${c}<p>${Sn[n]} rengi &nbsp; · &nbsp; <b>${es[s]}</b></p>
    <div class="paint-grid">${Dn.map((u,l)=>`<button ${l>=12+fn.cups?"disabled":""} style="--sw:${u}" title="${es[l]}" aria-label="${es[l]}" data-act="dye" data-id="${l}" aria-pressed="${l===s}">${l===s?et("Check"):""}</button>`).join("")}</div>
    <p class="panel-note">Son beş rengi lig kupalarıyla açabilirsin.</p>
    <button class="primary" data-act="close">Tamam ${et("Check")}</button>`;else if(e==="upgrade"){const u=Oa[r-1],l=r>=Aa,d=It.points>=u,p=bs(je.ids).scores[n],g=Math.min(100-p,2);h=`${c}
     <div class="steps">${Array.from({length:Aa},(M,m)=>`<span class="${m<r?"on":""}"></span>`).join("")}</div>
     <div class="level-data"><span>${Mr[n]} <strong>${p}${l?"":` → ${p+g}`}</strong></span>
     <span>Bakiye <strong>${Nr(It.points)} GP</strong></span></div>
     <p class="panel-note">${t?"Seviye yükseldi! ":""}${l?"Bu parçayı en yüksek seviyeye çıkardın.":g===0?"Bu tasarımda 100 puana ulaştın. Diğer tasarımların gelişmeden yararlanır.":`Her seviye bu parçayı kullanan tüm tasarımlarına +2 ${Mr[n].toLocaleLowerCase("tr-TR")} kazandırır.`}</p>
     <button class="primary" data-act="level" ${d&&!l?"":"disabled"}>${et("ChevronsUp")}${l?"En yüksek seviye":`Geliştir · ${u} GP`}</button>
     ${!l&&!d?`<p class="panel-note">${u-It.points} GP daha gerekiyor. Botlarla düello yaparak puan kazan.</p>`:""}
     <button class="thin all-levels" data-act="wallet">Tüm parçaları gör</button>`}else h=`<div class="choices">${Nn[n].map(([l,...d],p)=>{const g=structuredClone(je);g.ids[n]=p;const M=bs(g.ids).fits[bt],m=Ss(n,p);d[n]+=gh(m);const f=sc(fn,n,p);return`<button class="choice" ${f>=0?"disabled":""} data-act="equip" data-id="${p}" aria-pressed="${je.ids[n]===p}">
      <img alt="" src="${Ct.photo(g,n)}"><span><b>${l}<em>Sv. ${m}</em></b>
      <span class="mods">${d.map((y,b)=>y?`<i class="${y<0?"minus":""}">${y>0?"+":""}${y} ${Mr[b]}</i>`:"").join("")}</span>
      <span class="muted">${f>=0?br[f]+" kupası · ":""}${n===0?`${ec[p].name} · `:""}${Ft[bt].name} uyumu ${Nr(M)}</span></span>${et(p===i?"Check":"ChevronRight")}</button>`}).join("")}</div>${ac(je.ids)}`;ti(Sn[n],a+h,"drawer workshop"),Tt.scrollTop=0,Tt.querySelectorAll(".choice").forEach((u,l)=>{u.onmouseenter=()=>{const d=structuredClone(je);d.ids[n]=l,Ct.update(d)},u.onmouseleave=()=>Ct.update(je)})}function xd(){Mn=-1,Ct.select(-1),Ct.update(je),ti("Parçaları geliştir",`<div class="balance"><span>${et("Hexagon")} ${Nr(It.points)} GP</span><small>${It.rounds} maç &nbsp; · &nbsp; ${It.wins} zafer</small></div>
  <p>Geliştirme puanı her biten turda verilir. Galibiyet 100, beraberlik 70, mağlubiyet 50 GP kazandırır.</p>
  ${Sn.map((n,e)=>{const t=Ss(e),i=Oa[t-1];return`<button class="choice summary-row" data-act="select-level" data-id="${e}"><img src="${Ct.photo(je,e)}" alt=""><span><small>${n} · Sv. ${t}</small><b>${Nn[e][je.ids[e]][0]}</b></span><strong class="${i<=It.points?"can":""}">${i?i+" GP":"Maks."}</strong>${et("ChevronRight")}</button>`}).join("")}`,"wallet-modal")}function uh(){const n=nc(je.ids[0],je.loadout),e=(r,s,a)=>`<button class="ability-card ${r}" data-act="kit" data-slot="${r}" data-id="${a}" aria-pressed="${s===n[r]}">
   <div>${et(s.icon)}<b>${s.name}</b><em>${et("Zap")}${s.cost}</em></div><span>${s.desc}</span>
 </button>`,t=(r,s,a)=>`<h3>${s}<kbd>${a}</kbd></h3><div class="ability-options">${jr[r].map((o,c)=>e(r,o,c)).join("")}</div>`,i=Tt.open?Tt.scrollTop:0;ti("Yetenek seti",`<p>Her çarpışma +${Cn.hit}, duvardan sekme +${Cn.wall} yetenek enerjisi verir. Merkezde saniyede +5 kazanırsın. Bir saldırı ve bir savunma seç.</p>
 ${t("attack","Saldırı","Q")}${t("defense","Savunma","E")}
 <h3>Özel · ${Nn[0][je.ids[0]][0]}<kbd>Boşluk</kbd></h3>
 <div class="ability-card special"><div>${et(n.special.icon)}<b>${n.special.name}</b><em>${et("Zap")}${n.special.cost}</em></div><span>${n.special.desc} ${n.special.hint}</span></div>
 ${ac(je.ids)}<details><summary>Kaçınma, aldatma ve kombolar</summary>${Ql}</details>
 <p class="tip">Özel yetenek saldırı halkasına bağlıdır. Normal bekleme süresi 2 sn, özel yetenekte 3 sn. Kalkan gelen saldırıyı yansıtırsa bekleme biter.</p>
 <button class="primary" data-act="close">Tamam ${et("Check")}</button>`,"skills-modal"),Tt.scrollTop=i}function va(){const n=os(It.wins,Ln),e=pi.map((i,r)=>Va(Ha(r,bt,ln(je)[0]),Mi,n)),t=["Oto",...as.map((i,r)=>r+1)];ti("Arena",`<p>Rakibini seç</p><div class="bots">${e.map((i,r)=>`<button data-act="bot" data-id="${r}" aria-pressed="${r===bi}"><img alt="" src="${Ct.photo(i)}"><b>${i.name}</b><small>${Ar(i.ids).skill.name}</small></button>`).join("")}</div>
  <div class="difficulty-heading">Bot seviyesi <span>${Ln?"Sabit":"Her 3 galibiyette bir seviye"} · Sv. ${n}</span></div>
  <div class="difficulty">${t.map((i,r)=>`<button data-act="difficulty" data-id="${r}" aria-pressed="${Ln===r}">${i}</button>`).join("")}</div>
  <p class="strategy">${rc[bi]} · ${as[n-1]} ${e[bi].note}</p>
  <div class="world-select">${on.map((i,r)=>`<button data-act="world" data-id="${r}" aria-pressed="${r===wn}" style="--tint:${i.tint}">${et(i.icon)}${i.name}</button>`).join("")}</div>
  <p class="field-guide">${on[wn].info} <b>${Ft[bt].name} · ${Nr(bs(je.ids).fits[bt])} uyum</b></p>
  <button class="mode" data-act="play">${et("Swords")}<span><b>Hızlı maç</b>${yr(wn,Ft[bt].name)} arenasında tek düello.</span>${et("ChevronRight")}</button>
  <button class="mode" data-act="series">${et("Layers")}<span><b>Üçlü seri</b>Toprak, cam ve buzda üç tur. Bir parça değiştirebilirsin.</span>${et("ChevronRight")}</button>`,"arena-menu")}function hh(){const n=([e,t])=>`<div class="saved"><button data-act="load" data-id="${t}"><img src="${Ct.photo(e)}" alt=""><b>${Ja(e.name)}</b><small>${bs(e.ids).skill.name}</small></button>${t>=gi.length?`<button data-act="delete" data-id="${t}" title="Sil" class="icon">${et("Trash2")}</button>`:""}</div>`;ti("Koleksiyon",`<p>Bir tasarımı seçerek atölyede düzenle.</p><div class="shelf">${gi.map((e,t)=>n([e,t])).join("")}</div>
 <div class="topline"><h3>Kayıtlı tasarımlar</h3><button class="thin" data-act="save">${et("BookmarkPlus")}Kaydet</button></div>
 ${Wi.length?`<div class="shelf">${Wi.map((e,t)=>n([e,t+gi.length])).join("")}</div>`:"<p>Topaçların bu cihazdaki tarayıcıya kaydedilir.</p>"}`,"wide")}function Xo(n){_d=n,Ct.explode(n),ht('[data-act="explode"] span').textContent=n?"Birleştir":"Katmanları ayır",ht('[data-act="explode"]').setAttribute("aria-pressed",n)}function dh(n){ti(n?"Koleksiyona kaydet":"Topacın adı",`<form><input aria-label="Topacın adı" required maxlength="14" value="${Ja(je.name)}" autocomplete="off"><button type="submit" class="primary">${n?"Kaydet":"Uygula"} ${et("Check")}</button></form>`);const e=ht("dialog input");e.select(),ht("dialog form").onsubmit=t=>{t.preventDefault();const i=e.value.trim();if(!i){e.focus();return}je.name=i,n&&(Wi.unshift(structuredClone(je)),za(gn("saved",Wi)?"Koleksiyona kaydedildi":"Kayıt yalnızca bu oturumda geçerli")),wr(),yn()}}function Lc(){const n=ht('[data-act="audio"]');n.innerHTML=et(ka()?"VolumeX":"Volume2"),n.title=ka()?"Sesi aç":"Sesi kapat"}let yd=0;function Bx(){yi&&yi.stop(),yi=null,ht("#home").hidden=!1,ht("#battle").hidden=!0,Ct.visible(!0),yn(),document.body.classList.remove("playing"),window.scrollTo(0,yd),Lc()}function Yo(n=!1,e=null){Tt.open&&wr(),yd=window.scrollY,window.scrollTo(0,0),ht("#home").hidden=!0,ht("#battle").hidden=!1,Ct.visible(!1),document.body.classList.add("playing"),yi=Nx({stickRight:Bn("stickRight",!1)===!0,rememberSide:t=>gn("stickRight",t),player:structuredClone(je),botId:bi,match:e,openCareer:jl,locked:(t,i)=>sc(fn,t,i)>=0,difficulty:e?.level??Ln,memory:Mi,profile:It,reward:Fx,modify:xd,world:e?.world??(n?0:wn),id:e?.ground??(n?0:bt),series:n,icon:et,goHome:Bx,esc:Ja})}document.addEventListener("click",async n=>{let e=n.target.closest("button[data-act]");if(!e)return;const t=e.dataset.act,i=Number(e.dataset.id);switch(t!=="audio"&&Lt(),t){case"career":jl(i);break;case"claim":Hd(fn,It,i)&&(Jl(),gn("career",fn),Lt("upgrade"),Es()),jl(1);break;case"tournament":Yo(!1,xh(fn,je,Mi));break;case"audio":cd(),Lc(),Lt();break;case"fullscreen":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{za("Tam ekran bu tarayıcıda desteklenmiyor.")}break;case"garage":window.scrollTo(0,0),Xo(!1);break;case"explode":Xo(!_d);break;case"paint":je.color=i,delete je.colors,yn();break;case"difficulty":Ln=i,gn("difficulty",i),va();break;case"bot":bi=i,gn("bot",i),Es(),va();break;case"wallet":xd();break;case"select-level":Fi(i,"upgrade");break;case"palette":Fi(0,"color");break;case"layer-tab":Fi(Mn,e.dataset.tab);break;case"step-layer":Fi((Mn+i+Sn.length)%Sn.length,e.dataset.tab);break;case"dye":{if(i>=12+fn.cups)break;const r=ln(je);r[Mn]=i,je.colors=r,je.color=r[0],Lt("equip"),yn(),Fi(Mn,"color");break}case"level":{const r=Mn;if(!Xd(It,r,je.ids[r]))break;Jl(),Lt("upgrade"),yn(),Fi(r,"upgrade",!0);break}case"part":Fi(i);break;case"world":wn=i,bt=on[i].ground??bt,yn(),va();break;case"terrain":wn=0,bt=i,yn();break;case"equip":if(sc(fn,Mn,i)>=0)break;je.ids[Mn]=i,wr(),Lt("equip"),yn();break;case"reset":je=structuredClone(gi[0]),Xo(!1),yn(),za("Kuzgun parçaları geri yüklendi");break;case"close":wr();break;case"skill":uh();break;case"kit":{const r=e.dataset.slot;je.loadout={...je.loadout,[r]:i},yn(),uh(),Tt.querySelector(`[data-slot="${r}"][data-id="${i}"]`).focus({preventScroll:!0});break}case"performance":ti("Performans",`<p>Her özellik 50 puandan başlar. Seçtiğin parçalar 250 temel puanı beş özelliğe dağıtır. Her ek seviye o katmanın özelliğini 2 puan artırır. Bir özelliğin üst sınırı 100 puandır.</p>${Mr.map((r,s)=>`<p><b>${r}</b> &nbsp;${["Çarpışmanın gücünü artırır.","Hareketini ve saldırı gücünü artırır.","Darbelerden daha az enerji kaybedersin.","Dönerken daha az enerji harcarsın.","Daha az savrulur, merkeze daha kolay dönersin."][s]}</p>`).join("")}<h3>${Ft[bt].name} uyumu</h3><p>${Ft[bt].info} Uyum puanının yarısı uçtan, kalanı ${["verim ve dengeden","hız ve verimden","denge ve savunmadan"][bt]} gelir.</p>`);break;case"help":ti("Nasıl oynanır?",`<h3>01 &nbsp; Topacını kur</h3><p>Beş parçadan birini seç ve materyalini değiştir. Boya sekmesinde her katmana ayrı renk ver. Modeli sürükleyerek döndür. Uç ile zemin uyumu, gücü ve enerji kaybını etkiler.</p>
 <h3>02 &nbsp; Fırlat ve yönlendir</h3><p>Arenada hedefe dokunarak fırlat. ${$o.matches?"Yön çubuğunu sürükle. Ne kadar uzağa çekersen o kadar kuvvetli yön verirsin. Bıraktığında rakibi otomatik takip edersin. Duraklatma menüsünden çubuğun tarafını değiştirebilirsin.":"Basılı tutup sürükle veya WASD ve ok tuşlarıyla yön ver. Topaç kendi ivmesini korur."}</p>
 <h3>03 &nbsp; Yeteneklerini kullan</h3><p>Atölyedeki Yetenek seti kartından saldırı ve savunmanı seç. Çarpışmalar 20, duvardan sekmeler 5 enerji verir. ${$o.matches?"Bir parmağınla yön verirken diğer parmağınla hücum, savunma veya özel yeteneğine dokun. Şimşek işaretinin yanındaki sayı enerji bedelidir.":"Q ile saldır, E ile savun veya Boşluk ile halkanın özel yeteneğini kullan."}</p>
 <h3>04 &nbsp; Merkez veya tur</h3><p>Merkezi tut düğmesiyle yeşil halkaya yerleş. 0,85 saniye tek başına kalırsan devrin %30’a kadar artar. Saniyede 1,5 dönüş enerjisi ve 5 yetenek enerjisi toplar, %20 daha az savrulursun. Sol tur veya Sağ tur düğmesiyle dönebilirsin. Kesintisiz turda zemin enerji tüketmez. Her tur %20 devir kazandırır, sınır %40. Darbe alan rakibin turu bozulur. Dört saniye içinde çarparsan Sapan vuruşu yaparsın. Ani ters dönüş hızını düşürür. Aynı düğmeye tekrar dokunmak otomatik takibe döndürür.</p>
 <h3>05 &nbsp; Kamerayı yönet</h3><p>${$o.matches?"Kamera simgesine dokun. Tek parmakla döndür, iki parmağınla kaydır veya yakınlaş. Joystick her zaman ekrandaki yöne göre çalışır.":"C veya kamera düğmesiyle serbest kameraya geç. Sürükleyerek döndür, tekerlekle yakınlaş. WASD veya sağ tuşla sürükleyerek kaydır. R ile ortala."}</p>
 <h3>06 &nbsp; Düelloyu kazan</h3><p>Duvara çarpan topaç yavaşlar. Kalkan açarsan gelen saldırının %65’i rakibe döner ve bekleme sürelerin sıfırlanır. Darbe ilk 0,3 saniyede gelirse rakip 1,5 saniye sersemler. Çapa da ilk saldıranı sersemletir. Kırmızı şeritte “Vur!” işaretini görünce tekrar vurup onu dışarı atabilirsin. Rakibin dönüşü biterse de kazanırsın. 90 saniye sonunda dönüş enerjisi yüksek olan kazanır.</p>
 ${Ql}
 <h3>Parça hasarı</h3><p>İsmin altındaki beş çizgi sırasıyla halka, disk, zırh, çekirdek ve ucu gösterir. Yarı cana inince vuruş, devir, savunma, enerji kazanımı veya yön tutuşu zayıflar. İki parça tamamen kırılmışsa kritik darbe topacı parçalar. Her maç yeni parçalarla başlar.</p>
 <h3>07 &nbsp; Geliştir</h3><p>Her biten turda galibiyet için 100, beraberlik için 70, mağlubiyet için 50 geliştirme puanı (GP) kazanırsın. Sağ üstteki GP düğmesinden bir parça seç. Bir parçanın seviyesi onu kullanan tüm topaçlarına yansır. Arena’da bot seviyesi otomatikse her 3 galibiyette bir artar. İstersen 1 ile 5 arasında sabitleyebilirsin.</p>`);break;case"save":dh(!0);break;case"rename":dh(!1);break;case"library":hh();break;case"load":je=structuredClone([...gi,...Wi][i]),yn(),wr();break;case"delete":{if(!e.dataset.confirm){e.dataset.confirm="1",e.innerHTML=et("Check"),e.title="Silmeyi onayla",e.style.color="var(--orange)";return}Wi.splice(i-gi.length,1),gn("saved",Wi),hh();break}case"play":Yo();break;case"series":Yo(!0);break;case"matchup":case"arena":va();break}});document.fullscreenEnabled||(ht('[data-act="fullscreen"]').hidden=!0);document.addEventListener("fullscreenchange",()=>{ht('[data-act="fullscreen"]').innerHTML=et(document.fullscreenElement?"Minimize":"Maximize")});Es();Lc();function Md(n){yi?yi.frame(n):Ct.render(n),requestAnimationFrame(Md)}requestAnimationFrame(Md);
