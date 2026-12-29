(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const ni=["Saldırı Halkası","Ağırlık Diski","Zırh","Çekirdek","Uç"],rr=["Vuruş","Hız","Savunma","Verim","Denge"],Fn=[[["Dişli Çelik",16,-10,-6,0,0],["Çift Kanatlı Karbon",-12,16,-4,0,0],["Hilal Titanyum",-10,-4,14,0,0],["Üçlü Krom",12,8,-8,-8,-4],["Sekizgen Nikel",-4,-8,8,-4,8],["Spiral Karbon",-6,14,-6,-6,4],["Çift Hilal",-6,-4,8,8,-6],["Kobalt Pençe",14,-12,-8,-4,10]],[["Tungsten",6,-14,0,0,8],["Alüminyum",0,14,0,0,-14],["Paslanmaz Çelik",0,-10,0,14,-4],["Bakır Volan",6,-12,-6,6,6],["Magnezyum",-6,10,-6,6,-4]],[["Silikon",-6,0,16,-6,-4],["Sert Seramik",10,0,-10,0,0],["Karbon Fiber",0,10,-14,4,0],["Kevlar",-4,-4,10,4,-6],["Kobalt",8,-6,6,-4,-4]],[["Pirinç",0,-8,0,-8,16],["Seramik Rulman",0,0,0,14,-14],["Çelik Yay",8,0,4,-12,0],["Manyetik Mil",-4,0,-6,6,4],["Bronz Rotor",6,-6,-4,-4,8]],[["Geniş Polimer",0,-10,0,0,10],["Sivri Seramik",0,0,0,10,-10],["Yivli Kauçuk",0,10,0,-10,0],["Safir Küre",-4,4,-4,8,-4],["Tırtıklı Çelik",6,-6,0,-6,6]]],ln=[{name:"Toprak",fit:[95,26,60,49,84],wear:4.8,slide:.93,tone:16742958,info:"Yüksek sürtünme. Geniş polimer uç ve verimli bir çekirdek seç."},{name:"Cam",fit:[55,96,38,81,39],wear:3.4,slide:1,tone:5367241,info:"Hızlı, düzgün zemin. Sivri seramik uç ve yüksek hız avantaj sağlar."},{name:"Buz",fit:[32,50,95,73,70],wear:2.8,slide:1.12,tone:6473471,info:"Sert darbeler daha uzağa savurur. Yivli kauçuk ve denge öne çıkar."}],pl=[{name:"Meteor",cost:60,desc:"Rakibi 2,6 kat daha güçlü iter.",hint:"Rakibi duvara iterek hızını düşür."},{name:"Makas",cost:60,desc:"Darbe hasarını 3,1 katına çıkarır.",hint:"Rakibin enerjisini son darbeyle tüket."},{name:"Kontra",cost:60,desc:"Darbeyi emer ve 1,55 kat hasar verir.",hint:"Gelen gücü %30 azaltır. Rakip yetenek kullanırsa %58 azaltır."},{name:"Yıldırım",cost:60,desc:"2 kat hasar ve 1,6 kat itiş sağlar.",hint:"Yakın mesafede hızla hücum et."},{name:"Kilit",cost:60,desc:"Rakibi 2,5 saniye yavaşlatır.",hint:"İsabet edince rakibin itiş motoru zayıflar ve dönüşü yavaşlar."},{name:"Kasırga",cost:60,desc:"Rakibin turunu ve devir bonuslarını siler.",hint:"1,8 saniye boyunca merkez ve tur kazanımlarını durdurur."},{name:"Sifon",cost:60,desc:"Verdiğin darbe hasarının iki katı kadar dönüş enerjisi kazanırsın.",hint:"En fazla 6 puan yeniler. Kalkanla durdurulabilir."},{name:"Koçbaşı",cost:60,desc:"Darbe gücünü ve itişi 1,5 katına çıkarır.",hint:"Merkezdeki rakibe karşı ikisi de 2,4 katına çıkar."}],gn={max:100,hit:20,wall:5,center:5},Dh=1.5,vu=["Flame","Swords","Shield","Zap","Snowflake","Tornado","Orbit","Hammer"],Ks={duration:2,perfect:.3,reflect:.65},ml=n=>n.active==="shield"&&n.buff>=Ks.duration-Ks.perfect-1e-9,Ir={attack:[{id:"rush",name:"Hücum",icon:"Swords",cost:20,desc:"Rakibe atılır. İlk vuruş %65 daha fazla hasar verir."},{id:"shove",name:"Savur",icon:"ChevronsRight",cost:40,desc:"Rakibe atılır. İlk vuruşun itişini 2,1 katına çıkarır."}],defense:[{id:"shield",name:"Kalkan",icon:"Shield",cost:20,desc:"2 sn içinde gelen ilk darbenin %65’ini yansıtır, itişi %30 azaltır ve bekleme sürelerini sıfırlar. İlk 0,3 sn içinde saldıranı 1,5 sn sersemletir."},{id:"anchor",name:"Çapa",icon:"Anchor",cost:40,desc:"Merkeze çeker. 2 saniye Kilit’i önler, savrulmayı %70 azaltır. İlk saldıranı 1,5 saniye sersemletir."}]};function gl(n,e={}){const t=pl[n];return{attack:Ir.attack[e.attack]??Ir.attack[0],defense:Ir.defense[e.defense]??Ir.defense[0],special:{...t,id:"ring",icon:vu[n]}}}const Ei=["#ff5a0a","#00beff","#a778ff","#ed2458","#89de1d","#e7ebf5","#ffd028","#0ad8ad","#4365ff","#ff86d5","#b47649","#42465a"],Bs=["Turuncu","Mavi","Mor","Kırmızı","Yeşil","Gümüş","Altın","Turkuaz","Lacivert","Pembe","Bakır","Grafit"];function hn(n){return ni.map((e,t)=>n.colors?.[t]??n.color??0)}const jn=[{name:"Kuzgun",ids:[0,0,2,2,0],color:0},{name:"Pars",ids:[2,2,2,0,1],color:1},{name:"Şimşek",ids:[1,1,0,0,2],color:4},{name:"Gölge",ids:[2,0,1,1,2],color:2},{name:"Şafak",ids:[3,4,3,3,3],color:6,colors:[6,5,3,6,11]},{name:"Ayaz",ids:[4,3,4,4,4],color:7,colors:[7,10,8,5,7]},{name:"Bora",ids:[5,1,0,3,2],color:9,colors:[9,5,8,9,1],loadout:{attack:0,defense:0}},{name:"Mercan",ids:[6,2,3,4,3],color:4,colors:[4,11,7,5,4],loadout:{attack:0,defense:1}},{name:"Atlas",ids:[7,0,4,2,4],color:3,colors:[3,10,11,6,3],loadout:{attack:1,defense:0}}],_l=[{name:"Pars",ids:[2,2,2,0,1],color:1,tip:2},{name:"Şafak",ids:[3,3,3,4,4],color:6,tip:3,loadout:{attack:1,defense:0}},{name:"Ayaz",ids:[4,1,4,3,3],color:7,tip:2,loadout:{attack:0,defense:1}},...jn.slice(6).map((n,e)=>({...n,tip:[2,3,2][e]}))],ua=[50,90,150,240],Zs=ua.length+1,ha=(n,e,t)=>n?.[e+"-"+t]??1,xu=n=>(n-1)*2;function lr(n,e={}){const t=rr.map((l,h)=>n.reduce((f,m,_)=>f+Fn[_][m][h+1],50)),i=t.slice();n.forEach((l,h)=>{t[h]=Math.min(100,t[h]+xu(ha(e,h,l)))});const[r,s,a,o,u]=t,c=ln.map((l,h)=>Math.round(10*(l.fit[n[4]]*.5+[o,s,u][h]*.3+[u,o,a][h]*.2))/10);return{base:i,scores:t,hit:r,speed:s,guard:a,eff:o,bal:u,fits:c,skill:pl[n[0]],index:n[0]}}function Mu(n,e,t){const i=_l[n],r=hn(i);r[0]===t&&(r[0]=t===3?1:3);const s=i.ids.slice();return e===2&&(s[4]=i.tip),{...i,ids:s,colors:r}}function Ih(n={}){const e={};for(const[i,r]of Fn.entries())for(const s of r.keys()){const a=ha(n?.levels,i,s);Number.isInteger(a)&&a>1&&a<=Zs&&(e[i+"-"+s]=a)}const t=i=>Number.isSafeInteger(i)&&i>0?i:0;return{points:t(n?.points),rounds:t(n?.rounds),wins:t(n?.wins),levels:e}}function Uh(n,e){if(!e.result||e.paid)return 0;const t=e.result.winner,i=t===1?100:t===0?70:50;return n.points+=i,n.rounds++,t===1&&n.wins++,e.paid=!0,i}function Nh(n,e,t){if(!Fn[e]?.[t])return!1;const i=ha(n.levels,e,t),r=ua[i-1];return i>=Zs||n.points<r?!1:(n.points-=r,n.levels[e+"-"+t]=i+1,!0)}const Fh=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];const Oh=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const zh=[["path",{d:"M12 7v6"}],["path",{d:"M15 10H9"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];const kh=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];const Bh=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Hh=[["path",{d:"M20 6 9 17l-5-5"}]];const Vh=[["path",{d:"m15 18-6-6 6-6"}]];const Gh=[["path",{d:"m9 18 6-6-6-6"}]];const Wh=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];const Xh=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];const $h=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const Yh=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]];const qh=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const Kh=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];const Zh=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];const Jh=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16"}]];const jh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const Qh=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const ef=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const tf=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const nf=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];const rf=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const sf=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];const af=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const of=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const lf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const cf=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const uf=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const hf=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];const ff=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const df=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const pf=[["path",{d:"m13 19 6-6"}],["path",{d:"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5"}],["path",{d:"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586"}],["path",{d:"m16 16 4 4"}],["path",{d:"m19 21 2-2"}],["path",{d:"m5 14 4 4"}],["path",{d:"m5 21-2-2"}],["path",{d:"M7.5 16.5 4 20"}]];const mf=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];const gf=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const _f=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const vf=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const xf=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const Mf=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const yf=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];const Sf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const bf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const vl="180",Ef=0,Yl=1,Tf=2,yu=1,Af=2,Dn=3,ii=0,Bt=1,zt=2,Qn=0,Ti=1,cr=2,ql=3,Kl=4,wf=5,xi=100,Rf=101,Cf=102,Pf=103,Lf=104,Df=200,If=201,Uf=202,Nf=203,fo=204,po=205,Ff=206,Of=207,zf=208,kf=209,Bf=210,Hf=211,Vf=212,Gf=213,Wf=214,mo=0,go=1,_o=2,ur=3,vo=4,xo=5,Mo=6,yo=7,Su=0,Xf=1,$f=2,ei=0,Yf=1,qf=2,Kf=3,Zf=4,Jf=5,jf=6,Qf=7,bu=300,hr=301,fr=302,Js=303,So=304,fa=306,bo=1e3,yi=1001,Eo=1002,Yt=1003,ed=1004,ss=1005,vn=1006,ba=1007,Si=1008,Sn=1009,Eu=1010,Tu=1011,Vr=1012,xl=1013,Ri=1014,cn=1015,ts=1016,Ml=1017,yl=1018,Gr=1020,Au=35902,wu=35899,Ru=1021,Cu=1022,en=1023,Wr=1026,Xr=1027,Sl=1028,bl=1029,Pu=1030,El=1031,Tl=1033,Hs=33776,Vs=33777,Gs=33778,Ws=33779,To=35840,Ao=35841,wo=35842,Ro=35843,Co=36196,Po=37492,Lo=37496,Do=37808,Io=37809,Uo=37810,No=37811,Fo=37812,Oo=37813,zo=37814,ko=37815,Bo=37816,Ho=37817,Vo=37818,Go=37819,Wo=37820,Xo=37821,$o=36492,Yo=36494,qo=36495,Ko=36283,Zo=36284,Jo=36285,jo=36286,td=3200,nd=3201,Lu=0,id=1,Kn="",Xt="srgb",dr="srgb-linear",js="linear",st="srgb",Ni=7680,Zl=519,rd=512,sd=513,ad=514,Du=515,od=516,ld=517,cd=518,ud=519,Qo=35044,hd=35048,Jl="300 es",xn=2e3,Qs=2001;class vr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jl=1234567;const Fr=Math.PI/180,$r=180/Math.PI;function Mn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function Al(n,e){return(n%e+e)%e}function fd(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function dd(n,e,t){return n!==e?(t-n)/(e-n):0}function Or(n,e,t){return(1-t)*n+t*e}function pd(n,e,t,i){return Or(n,e,1-Math.exp(-t*i))}function md(n,e=1){return e-Math.abs(Al(n,e*2)-e)}function gd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _d(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xd(n,e){return n+Math.random()*(e-n)}function Md(n){return n*(.5-Math.random())}function yd(n){n!==void 0&&(jl=n);let e=jl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(n){return n*Fr}function bd(n){return n*$r}function Ed(n){return(n&n-1)===0&&n!==0}function Td(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ad(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wd(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),u=a(t/2),c=s((e+i)/2),l=a((e+i)/2),h=s((e-i)/2),f=a((e-i)/2),m=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*l,u*h,u*f,o*c);break;case"YZY":n.set(u*f,o*l,u*h,o*c);break;case"ZXZ":n.set(u*h,u*f,o*l,o*c);break;case"XZX":n.set(o*l,u*_,u*m,o*c);break;case"YXY":n.set(u*m,o*l,u*_,o*c);break;case"ZYZ":n.set(u*_,u*m,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function on(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xs={DEG2RAD:Fr,RAD2DEG:$r,generateUUID:Mn,clamp:Ye,euclideanModulo:Al,mapLinear:fd,inverseLerp:dd,lerp:Or,damp:pd,pingpong:md,smoothstep:gd,smootherstep:_d,randInt:vd,randFloat:xd,randFloatSpread:Md,seededRandom:yd,degToRad:Sd,radToDeg:bd,isPowerOfTwo:Ed,ceilPowerOfTwo:Td,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:wd,normalize:tt,denormalize:on};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ns{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let u=i[r+0],c=i[r+1],l=i[r+2],h=i[r+3];const f=s[a+0],m=s[a+1],_=s[a+2],g=s[a+3];if(o===0){e[t+0]=u,e[t+1]=c,e[t+2]=l,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(h!==g||u!==f||c!==m||l!==_){let d=1-o;const p=u*f+c*m+l*_+h*g,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),C=Math.atan2(P,p*S);d=Math.sin(d*C)/P,o=Math.sin(o*C)/P}const M=o*S;if(u=u*d+f*M,c=c*d+m*M,l=l*d+_*M,h=h*d+g*M,d===1-o){const P=1/Math.sqrt(u*u+c*c+l*l+h*h);u*=P,c*=P,l*=P,h*=P}}e[t]=u,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],u=i[r+1],c=i[r+2],l=i[r+3],h=s[a],f=s[a+1],m=s[a+2],_=s[a+3];return e[t]=o*_+l*h+u*m-c*f,e[t+1]=u*_+l*f+c*h-o*m,e[t+2]=c*_+l*m+o*f-u*h,e[t+3]=l*_-o*h-u*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,c=o(i/2),l=o(r/2),h=o(s/2),f=u(i/2),m=u(r/2),_=u(s/2);switch(a){case"XYZ":this._x=f*l*h+c*m*_,this._y=c*m*h-f*l*_,this._z=c*l*_+f*m*h,this._w=c*l*h-f*m*_;break;case"YXZ":this._x=f*l*h+c*m*_,this._y=c*m*h-f*l*_,this._z=c*l*_-f*m*h,this._w=c*l*h+f*m*_;break;case"ZXY":this._x=f*l*h-c*m*_,this._y=c*m*h+f*l*_,this._z=c*l*_+f*m*h,this._w=c*l*h-f*m*_;break;case"ZYX":this._x=f*l*h-c*m*_,this._y=c*m*h+f*l*_,this._z=c*l*_-f*m*h,this._w=c*l*h+f*m*_;break;case"YZX":this._x=f*l*h+c*m*_,this._y=c*m*h+f*l*_,this._z=c*l*_-f*m*h,this._w=c*l*h-f*m*_;break;case"XZY":this._x=f*l*h-c*m*_,this._y=c*m*h-f*l*_,this._z=c*l*_+f*m*h,this._w=c*l*h+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],c=t[2],l=t[6],h=t[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(l-u)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(l-u)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(u+l)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(u+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,c=t._z,l=t._w;return this._x=i*l+a*o+r*c-s*u,this._y=r*l+a*u+s*o-i*c,this._z=s*l+a*c+i*u-r*o,this._w=a*l-i*o-r*u-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const u=1-o*o;if(u<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(u),l=Math.atan2(c,o),h=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,c=2*(a*r-o*i),l=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+u*c+a*h-o*l,this.y=i+u*l+o*c-s*h,this.z=r+u*h+s*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-i*u,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ea=new U,Ql=new ns;class We{constructor(e,t,i,r,s,a,o,u,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,u,c)}set(e,t,i,r,s,a,o,u,c){const l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=s,l[5]=u,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],u=i[6],c=i[1],l=i[4],h=i[7],f=i[2],m=i[5],_=i[8],g=r[0],d=r[3],p=r[6],S=r[1],b=r[4],M=r[7],P=r[2],C=r[5],A=r[8];return s[0]=a*g+o*S+u*P,s[3]=a*d+o*b+u*C,s[6]=a*p+o*M+u*A,s[1]=c*g+l*S+h*P,s[4]=c*d+l*b+h*C,s[7]=c*p+l*M+h*A,s[2]=f*g+m*S+_*P,s[5]=f*d+m*b+_*C,s[8]=f*p+m*M+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-i*s*l+i*o*u+r*s*c-r*a*u}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],l=e[8],h=l*a-o*c,f=o*u-l*s,m=c*s-a*u,_=t*h+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(r*c-l*i)*g,e[2]=(o*i-r*a)*g,e[3]=f*g,e[4]=(l*t-r*u)*g,e[5]=(r*s-o*t)*g,e[6]=m*g,e[7]=(i*u-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const u=Math.cos(s),c=Math.sin(s);return this.set(i*u,i*c,-i*(u*a+c*o)+a+e,-r*c,r*u,-r*(-c*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ta.makeScale(e,t)),this}rotate(e){return this.premultiply(Ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ta=new We;function Iu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rd(){const n=ea("canvas");return n.style.display="block",n}const ec={};function Yr(n){n in ec||(ec[n]=!0,console.warn(n))}function Cd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const tc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){const n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===st&&(r.r=Nn(r.r),r.g=Nn(r.g),r.b=Nn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kn?js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:e,whitePoint:i,transfer:js,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:st,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}const je=Pd();function Nn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fi;class Ld{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fi===void 0&&(Fi=ea("canvas")),Fi.width=e.width,Fi.height=e.height;const r=Fi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Nn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nn(t[i]/255)*255):t[i]=Nn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dd=0;class wl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Aa(r[a].image)):s.push(Aa(r[a]))}else s=Aa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Aa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ld.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Id=0;const wa=new U;class Lt extends vr{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=yi,r=yi,s=vn,a=Si,o=en,u=Sn,c=Lt.DEFAULT_ANISOTROPY,l=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Mn(),this.name="",this.source=new wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bo:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bo:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=bu;Lt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,i=0,r=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const u=e.elements,c=u[0],l=u[4],h=u[8],f=u[1],m=u[5],_=u[9],g=u[2],d=u[6],p=u[10];if(Math.abs(l-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-d)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,M=(m+1)/2,P=(p+1)/2,C=(l+f)/4,A=(h+g)/4,x=(_+d)/4;return b>M&&b>P?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=C/i,s=A/i):M>P?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=C/r,s=x/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=A/s,r=x/s),this.set(i,r,s,t),this}let S=Math.sqrt((d-_)*(d-_)+(h-g)*(h-g)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(d-_)/S,this.y=(h-g)/S,this.z=(f-l)/S,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ud extends vr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Lt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new wl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Ud{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Uu extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nd extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(s,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),as.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),as.copy(i.boundingBox)),as.applyMatrix4(e.matrixWorld),this.union(as)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),os.subVectors(this.max,br),Oi.subVectors(e.a,br),zi.subVectors(e.b,br),ki.subVectors(e.c,br),On.subVectors(zi,Oi),zn.subVectors(ki,zi),ci.subVectors(Oi,ki);let t=[0,-On.z,On.y,0,-zn.z,zn.y,0,-ci.z,ci.y,On.z,0,-On.x,zn.z,0,-zn.x,ci.z,0,-ci.x,-On.y,On.x,0,-zn.y,zn.x,0,-ci.y,ci.x,0];return!Ra(t,Oi,zi,ki,os)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,Oi,zi,ki,os))?!1:(ls.crossVectors(On,zn),t=[ls.x,ls.y,ls.z],Ra(t,Oi,zi,ki,os))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const An=[new U,new U,new U,new U,new U,new U,new U,new U],rn=new U,as=new ai,Oi=new U,zi=new U,ki=new U,On=new U,zn=new U,ci=new U,br=new U,os=new U,ls=new U,ui=new U;function Ra(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ui.fromArray(n,s);const o=r.x*Math.abs(ui.x)+r.y*Math.abs(ui.y)+r.z*Math.abs(ui.z),u=e.dot(ui),c=t.dot(ui),l=i.dot(ui);if(Math.max(-Math.max(u,c,l),Math.min(u,c,l))>o)return!1}return!0}const Fd=new ai,Er=new U,Ca=new U;class xr{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Fd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);const t=Er.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Er,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(Ca)),this.expandByPoint(Er.copy(e.center).sub(Ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const wn=new U,Pa=new U,cs=new U,kn=new U,La=new U,us=new U,Da=new U;class Rl{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pa.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(Pa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=kn.dot(this.direction),u=-kn.dot(cs),c=kn.lengthSq(),l=Math.abs(1-a*a);let h,f,m,_;if(l>0)if(h=a*u-o,f=a*o-u,_=s*l,h>=0)if(f>=-_)if(f<=_){const g=1/l;h*=g,f*=g,m=h*(h+a*f+2*o)+f*(a*h+f+2*u)+c}else f=s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*u)+c;else f=-s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*u)+c;else f<=-_?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-u),s),m=-h*h+f*(f+2*u)+c):f<=_?(h=0,f=Math.min(Math.max(-s,-u),s),m=f*(f+2*u)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-u),s),m=-h*h+f*(f+2*u)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*u)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Pa).addScaledVector(cs,f),m}intersectSphere(e,t){wn.subVectors(e.center,this.origin);const i=wn.dot(this.direction),r=wn.dot(wn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,u=i+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,u;const c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),l>=0?(s=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,u=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,u=(e.min.z-f.z)*h),i>u||o>r)||((o>i||i!==i)&&(i=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,i,r,s){La.subVectors(t,e),us.subVectors(i,e),Da.crossVectors(La,us);let a=this.direction.dot(Da),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,e);const u=o*this.direction.dot(us.crossVectors(kn,us));if(u<0)return null;const c=o*this.direction.dot(La.cross(kn));if(c<0||u+c>a)return null;const l=-o*kn.dot(Da);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,i,r,s,a,o,u,c,l,h,f,m,_,g,d){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,u,c,l,h,f,m,_,g,d)}set(e,t,i,r,s,a,o,u,c,l,h,f,m,_,g,d){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=u,p[2]=c,p[6]=l,p[10]=h,p[14]=f,p[3]=m,p[7]=_,p[11]=g,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),u=Math.cos(r),c=Math.sin(r),l=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*l,m=a*h,_=o*l,g=o*h;t[0]=u*l,t[4]=-u*h,t[8]=c,t[1]=m+_*c,t[5]=f-g*c,t[9]=-o*u,t[2]=g-f*c,t[6]=_+m*c,t[10]=a*u}else if(e.order==="YXZ"){const f=u*l,m=u*h,_=c*l,g=c*h;t[0]=f+g*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*l,t[9]=-o,t[2]=m*o-_,t[6]=g+f*o,t[10]=a*u}else if(e.order==="ZXY"){const f=u*l,m=u*h,_=c*l,g=c*h;t[0]=f-g*o,t[4]=-a*h,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*l,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){const f=a*l,m=a*h,_=o*l,g=o*h;t[0]=u*l,t[4]=_*c-m,t[8]=f*c+g,t[1]=u*h,t[5]=g*c+f,t[9]=m*c-_,t[2]=-c,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){const f=a*u,m=a*c,_=o*u,g=o*c;t[0]=u*l,t[4]=g-f*h,t[8]=_*h+m,t[1]=h,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=m*h+_,t[10]=f-g*h}else if(e.order==="XZY"){const f=a*u,m=a*c,_=o*u,g=o*c;t[0]=u*l,t[4]=-h,t[8]=c*l,t[1]=f*h+g,t[5]=a*l,t[9]=m*h-_,t[2]=_*h-m,t[6]=o*l,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,zd)}lookAt(e,t,i){const r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Bn.crossVectors(i,Gt),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Bn.crossVectors(i,Gt)),Bn.normalize(),hs.crossVectors(Gt,Bn),r[0]=Bn.x,r[4]=hs.x,r[8]=Gt.x,r[1]=Bn.y,r[5]=hs.y,r[9]=Gt.y,r[2]=Bn.z,r[6]=hs.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],u=i[8],c=i[12],l=i[1],h=i[5],f=i[9],m=i[13],_=i[2],g=i[6],d=i[10],p=i[14],S=i[3],b=i[7],M=i[11],P=i[15],C=r[0],A=r[4],x=r[8],y=r[12],v=r[1],T=r[5],L=r[9],N=r[13],k=r[2],B=r[6],V=r[10],X=r[14],F=r[3],ne=r[7],oe=r[11],pe=r[15];return s[0]=a*C+o*v+u*k+c*F,s[4]=a*A+o*T+u*B+c*ne,s[8]=a*x+o*L+u*V+c*oe,s[12]=a*y+o*N+u*X+c*pe,s[1]=l*C+h*v+f*k+m*F,s[5]=l*A+h*T+f*B+m*ne,s[9]=l*x+h*L+f*V+m*oe,s[13]=l*y+h*N+f*X+m*pe,s[2]=_*C+g*v+d*k+p*F,s[6]=_*A+g*T+d*B+p*ne,s[10]=_*x+g*L+d*V+p*oe,s[14]=_*y+g*N+d*X+p*pe,s[3]=S*C+b*v+M*k+P*F,s[7]=S*A+b*T+M*B+P*ne,s[11]=S*x+b*L+M*V+P*oe,s[15]=S*y+b*N+M*X+P*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],c=e[13],l=e[2],h=e[6],f=e[10],m=e[14],_=e[3],g=e[7],d=e[11],p=e[15];return _*(+s*u*h-r*c*h-s*o*f+i*c*f+r*o*m-i*u*m)+g*(+t*u*m-t*c*f+s*a*f-r*a*m+r*c*l-s*u*l)+d*(+t*c*h-t*o*m-s*a*h+i*a*m+s*o*l-i*c*l)+p*(-r*o*l-t*u*h+t*o*f+r*a*h-i*a*f+i*u*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],l=e[8],h=e[9],f=e[10],m=e[11],_=e[12],g=e[13],d=e[14],p=e[15],S=h*d*c-g*f*c+g*u*m-o*d*m-h*u*p+o*f*p,b=_*f*c-l*d*c-_*u*m+a*d*m+l*u*p-a*f*p,M=l*g*c-_*h*c+_*o*m-a*g*m-l*o*p+a*h*p,P=_*h*u-l*g*u-_*o*f+a*g*f+l*o*d-a*h*d,C=t*S+i*b+r*M+s*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=S*A,e[1]=(g*f*s-h*d*s-g*r*m+i*d*m+h*r*p-i*f*p)*A,e[2]=(o*d*s-g*u*s+g*r*c-i*d*c-o*r*p+i*u*p)*A,e[3]=(h*u*s-o*f*s-h*r*c+i*f*c+o*r*m-i*u*m)*A,e[4]=b*A,e[5]=(l*d*s-_*f*s+_*r*m-t*d*m-l*r*p+t*f*p)*A,e[6]=(_*u*s-a*d*s-_*r*c+t*d*c+a*r*p-t*u*p)*A,e[7]=(a*f*s-l*u*s+l*r*c-t*f*c-a*r*m+t*u*m)*A,e[8]=M*A,e[9]=(_*h*s-l*g*s-_*i*m+t*g*m+l*i*p-t*h*p)*A,e[10]=(a*g*s-_*o*s+_*i*c-t*g*c-a*i*p+t*o*p)*A,e[11]=(l*o*s-a*h*s-l*i*c+t*h*c+a*i*m-t*o*m)*A,e[12]=P*A,e[13]=(l*g*r-_*h*r+_*i*f-t*g*f-l*i*d+t*h*d)*A,e[14]=(_*o*r-a*g*r-_*i*u+t*g*u+a*i*d-t*o*d)*A,e[15]=(a*h*r-l*o*r+l*i*u-t*h*u-a*i*f+t*o*f)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,u=e.z,c=s*a,l=s*o;return this.set(c*a+i,c*o-r*u,c*u+r*o,0,c*o+r*u,l*o+i,l*u-r*a,0,c*u-r*o,l*u+r*a,s*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,c=s+s,l=a+a,h=o+o,f=s*c,m=s*l,_=s*h,g=a*l,d=a*h,p=o*h,S=u*c,b=u*l,M=u*h,P=i.x,C=i.y,A=i.z;return r[0]=(1-(g+p))*P,r[1]=(m+M)*P,r[2]=(_-b)*P,r[3]=0,r[4]=(m-M)*C,r[5]=(1-(f+p))*C,r[6]=(d+S)*C,r[7]=0,r[8]=(_+b)*A,r[9]=(d-S)*A,r[10]=(1-(f+g))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Bi.set(r[0],r[1],r[2]).length();const a=Bi.set(r[4],r[5],r[6]).length(),o=Bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],sn.copy(this);const c=1/s,l=1/a,h=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=l,sn.elements[5]*=l,sn.elements[6]*=l,sn.elements[8]*=h,sn.elements[9]*=h,sn.elements[10]*=h,t.setFromRotationMatrix(sn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=xn,u=!1){const c=this.elements,l=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r);let _,g;if(u)_=s/(a-s),g=a*s/(a-s);else if(o===xn)_=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Qs)_=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=xn,u=!1){const c=this.elements,l=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r);let _,g;if(u)_=1/(a-s),g=a/(a-s);else if(o===xn)_=-2/(a-s),g=-(a+s)/(a-s);else if(o===Qs)_=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bi=new U,sn=new nt,Od=new U(0,0,0),zd=new U(1,1,1),Bn=new U,hs=new U,Gt=new U,ic=new nt,rc=new ns;class bn{constructor(e=0,t=0,i=0,r=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],c=r[5],l=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ic,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rc.setFromEuler(this),this.setFromQuaternion(rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kd=0;const sc=new U,Hi=new ns,Rn=new nt,fs=new U,Tr=new U,Bd=new U,Hd=new ns,ac=new U(1,0,0),oc=new U(0,1,0),lc=new U(0,0,1),cc={type:"added"},Vd={type:"removed"},Vi={type:"childadded",child:null},Ia={type:"childremoved",child:null};class xt extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new U,t=new bn,i=new ns,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new We}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(ac,e)}rotateY(e){return this.rotateOnAxis(oc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return sc.copy(e).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ac,e)}translateY(e){return this.translateOnAxis(oc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fs.copy(e):fs.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Tr,fs,this.up):Rn.lookAt(fs,Tr,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),Hi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vd),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Hd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let c=0,l=u.length;c<l;c++){const h=u[c];s(e.shapes,h)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){const o=a(e.geometries),u=a(e.materials),c=a(e.textures),l=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),u.length>0&&(i.materials=u),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const u=[];for(const c in o){const l=o[c];delete l.metadata,u.push(l)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}xt.DEFAULT_UP=new U(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new U,Cn=new U,Ua=new U,Pn=new U,Gi=new U,Wi=new U,uc=new U,Na=new U,Fa=new U,Oa=new U,za=new gt,ka=new gt,Ba=new gt;class Qt{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),an.subVectors(e,t),r.cross(an);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){an.subVectors(r,t),Cn.subVectors(i,t),Ua.subVectors(e,t);const a=an.dot(an),o=an.dot(Cn),u=an.dot(Ua),c=Cn.dot(Cn),l=Cn.dot(Ua),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(c*u-o*l)*f,_=(a*l-o*u)*f;return s.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,i,r,s,a,o,u){return this.getBarycoord(e,t,i,r,Pn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Pn.x),u.addScaledVector(a,Pn.y),u.addScaledVector(o,Pn.z),u)}static getInterpolatedAttribute(e,t,i,r,s,a){return za.setScalar(0),ka.setScalar(0),Ba.setScalar(0),za.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,i),Ba.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(za,s.x),a.addScaledVector(ka,s.y),a.addScaledVector(Ba,s.z),a}static isFrontFacing(e,t,i,r){return an.subVectors(i,t),Cn.subVectors(e,t),an.cross(Cn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),an.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Qt.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Gi.subVectors(r,i),Wi.subVectors(s,i),Na.subVectors(e,i);const u=Gi.dot(Na),c=Wi.dot(Na);if(u<=0&&c<=0)return t.copy(i);Fa.subVectors(e,r);const l=Gi.dot(Fa),h=Wi.dot(Fa);if(l>=0&&h<=l)return t.copy(r);const f=u*h-l*c;if(f<=0&&u>=0&&l<=0)return a=u/(u-l),t.copy(i).addScaledVector(Gi,a);Oa.subVectors(e,s);const m=Gi.dot(Oa),_=Wi.dot(Oa);if(_>=0&&m<=_)return t.copy(s);const g=m*c-u*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Wi,o);const d=l*_-m*h;if(d<=0&&h-l>=0&&m-_>=0)return uc.subVectors(s,r),o=(h-l)/(h-l+(m-_)),t.copy(r).addScaledVector(uc,o);const p=1/(d+g+f);return a=g*p,o=f*p,t.copy(i).addScaledVector(Gi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=je.workingColorSpace){if(e=Al(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ha(a,s,e+1/3),this.g=Ha(a,s,e),this.b=Ha(a,s,e-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(e,t=Xt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=Nu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return je.workingToColorSpace(Pt.copy(this),e),Math.round(Ye(Pt.r*255,0,255))*65536+Math.round(Ye(Pt.g*255,0,255))*256+Math.round(Ye(Pt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Pt.copy(this),t);const i=Pt.r,r=Pt.g,s=Pt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let u,c;const l=(o+a)/2;if(o===a)u=0,c=0;else{const h=a-o;switch(c=l<=.5?h/(a+o):h/(2-a-o),a){case i:u=(r-s)/h+(r<s?6:0);break;case r:u=(s-i)/h+2;break;case s:u=(i-r)/h+4;break}u/=6}return e.h=u,e.s=c,e.l=l,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Xt){je.workingToColorSpace(Pt.copy(this),e);const t=Pt.r,i=Pt.g,r=Pt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(ds);const i=Or(Hn.h,ds.h,t),r=Or(Hn.s,ds.s,t),s=Or(Hn.l,ds.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pt=new $e;$e.NAMES=Nu;let Gd=0;class Di extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Ti,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(i.blending=this.blending),this.side!==ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fo&&(i.blendSrc=this.blendSrc),this.blendDst!==po&&(i.blendDst=this.blendDst),this.blendEquation!==xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const u=s[o];delete u.metadata,a.push(u)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kt extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new U,ps=new me;let Wd=0;class wt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qo,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(e),this.setXY(t,ps.x,ps.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=on(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array),s=tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qo&&(e.usage=this.usage),e}}class Fu extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ou extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class it extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Xd=0;const Jt=new nt,Va=new xt,Xi=new U,Wt=new ai,Ar=new ai,Tt=new U;class yt extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Iu(e)?Ou:Fu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,i){return Jt.makeTranslation(e,t,i),this.applyMatrix4(Jt),this}scale(e,t,i){return Jt.makeScale(e,t,i),this.applyMatrix4(Jt),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Wt.min,Ar.min),Wt.expandByPoint(Tt),Tt.addVectors(Wt.max,Ar.max),Wt.expandByPoint(Tt)):(Wt.expandByPoint(Ar.min),Wt.expandByPoint(Ar.max))}Wt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],u=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Tt.fromBufferAttribute(o,c),u&&(Xi.fromBufferAttribute(e,c),Tt.add(Xi)),r=Math.max(r,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],u=[];for(let x=0;x<i.count;x++)o[x]=new U,u[x]=new U;const c=new U,l=new U,h=new U,f=new me,m=new me,_=new me,g=new U,d=new U;function p(x,y,v){c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,v),f.fromBufferAttribute(s,x),m.fromBufferAttribute(s,y),_.fromBufferAttribute(s,v),l.sub(c),h.sub(c),m.sub(f),_.sub(f);const T=1/(m.x*_.y-_.x*m.y);isFinite(T)&&(g.copy(l).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(T),d.copy(h).multiplyScalar(m.x).addScaledVector(l,-_.x).multiplyScalar(T),o[x].add(g),o[y].add(g),o[v].add(g),u[x].add(d),u[y].add(d),u[v].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let x=0,y=S.length;x<y;++x){const v=S[x],T=v.start,L=v.count;for(let N=T,k=T+L;N<k;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const b=new U,M=new U,P=new U,C=new U;function A(x){P.fromBufferAttribute(r,x),C.copy(P);const y=o[x];b.copy(y),b.sub(P.multiplyScalar(P.dot(y))).normalize(),M.crossVectors(C,y);const T=M.dot(u[x])<0?-1:1;a.setXYZW(x,b.x,b.y,b.z,T)}for(let x=0,y=S.length;x<y;++x){const v=S[x],T=v.start,L=v.count;for(let N=T,k=T+L;N<k;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new U,s=new U,a=new U,o=new U,u=new U,c=new U,l=new U,h=new U;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),g=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,d),l.subVectors(a,s),h.subVectors(r,s),l.cross(h),o.fromBufferAttribute(i,_),u.fromBufferAttribute(i,g),c.fromBufferAttribute(i,d),o.add(l),u.add(l),c.add(l),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,u.x,u.y,u.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,s),h.subVectors(r,s),l.cross(h),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,u){const c=o.array,l=o.itemSize,h=o.normalized,f=new c.constructor(u.length*l);let m=0,_=0;for(let g=0,d=u.length;g<d;g++){o.isInterleavedBufferAttribute?m=u[g]*o.data.stride+o.offset:m=u[g]*l;for(let p=0;p<l;p++)f[_++]=c[m++]}return new wt(f,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,i=this.index.array,r=this.attributes;for(const o in r){const u=r[o],c=e(u,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const u=[],c=s[o];for(let l=0,h=c.length;l<h;l++){const f=c[l],m=e(f,i);u.push(m)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,u=a.length;o<u;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const u in i){const c=i[u];e.data.attributes[u]=c.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],l=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];l.push(m.toJSON(e.data))}l.length>0&&(r[u]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const l=r[c];this.setAttribute(c,l.clone(t))}const s=e.morphAttributes;for(const c in s){const l=[],h=s[c];for(let f=0,m=h.length;f<m;f++)l.push(h[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,l=a.length;c<l;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hc=new nt,hi=new Rl,ms=new xr,fc=new U,gs=new U,_s=new U,vs=new U,Ga=new U,xs=new U,dc=new U,Ms=new U;class _t extends xt{constructor(e=new yt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){xs.set(0,0,0);for(let u=0,c=s.length;u<c;u++){const l=o[u],h=s[u];l!==0&&(Ga.fromBufferAttribute(h,e),a?xs.addScaledVector(Ga,l):xs.addScaledVector(Ga.sub(t),l))}t.add(xs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ms.copy(i.boundingSphere),ms.applyMatrix4(s),hi.copy(e.ray).recast(e.near),!(ms.containsPoint(hi.origin)===!1&&(hi.intersectSphere(ms,fc)===null||hi.origin.distanceToSquared(fc)>(e.far-e.near)**2))&&(hc.copy(s).invert(),hi.copy(e.ray).applyMatrix4(hc),!(i.boundingBox!==null&&hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const d=f[_],p=a[d.materialIndex],S=Math.max(d.start,m.start),b=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=S,P=b;M<P;M+=3){const C=o.getX(M),A=o.getX(M+1),x=o.getX(M+2);r=ys(this,p,e,i,c,l,h,C,A,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let d=_,p=g;d<p;d+=3){const S=o.getX(d),b=o.getX(d+1),M=o.getX(d+2);r=ys(this,a,e,i,c,l,h,S,b,M),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const d=f[_],p=a[d.materialIndex],S=Math.max(d.start,m.start),b=Math.min(u.count,Math.min(d.start+d.count,m.start+m.count));for(let M=S,P=b;M<P;M+=3){const C=M,A=M+1,x=M+2;r=ys(this,p,e,i,c,l,h,C,A,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(u.count,m.start+m.count);for(let d=_,p=g;d<p;d+=3){const S=d,b=d+1,M=d+2;r=ys(this,a,e,i,c,l,h,S,b,M),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function $d(n,e,t,i,r,s,a,o){let u;if(e.side===Bt?u=i.intersectTriangle(a,s,r,!0,o):u=i.intersectTriangle(r,s,a,e.side===ii,o),u===null)return null;Ms.copy(o),Ms.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ms);return c<t.near||c>t.far?null:{distance:c,point:Ms.clone(),object:n}}function ys(n,e,t,i,r,s,a,o,u,c){n.getVertexPosition(o,gs),n.getVertexPosition(u,_s),n.getVertexPosition(c,vs);const l=$d(n,e,t,i,gs,_s,vs,dc);if(l){const h=new U;Qt.getBarycoord(dc,gs,_s,vs,h),r&&(l.uv=Qt.getInterpolatedAttribute(r,o,u,c,h,new me)),s&&(l.uv1=Qt.getInterpolatedAttribute(s,o,u,c,h,new me)),a&&(l.normal=Qt.getInterpolatedAttribute(a,o,u,c,h,new U),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:u,c,normal:new U,materialIndex:0};Qt.getNormal(gs,_s,vs,f.normal),l.face=f,l.barycoord=h}return l}class Ii extends yt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const u=[],c=[],l=[],h=[];let f=0,m=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(u),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2));function _(g,d,p,S,b,M,P,C,A,x,y){const v=M/A,T=P/x,L=M/2,N=P/2,k=C/2,B=A+1,V=x+1;let X=0,F=0;const ne=new U;for(let oe=0;oe<V;oe++){const pe=oe*T-N;for(let xe=0;xe<B;xe++){const Ne=xe*v-L;ne[g]=Ne*S,ne[d]=pe*b,ne[p]=k,c.push(ne.x,ne.y,ne.z),ne[g]=0,ne[d]=0,ne[p]=C>0?1:-1,l.push(ne.x,ne.y,ne.z),h.push(xe/A),h.push(1-oe/x),X+=1}}for(let oe=0;oe<x;oe++)for(let pe=0;pe<A;pe++){const xe=f+pe+B*oe,Ne=f+pe+B*(oe+1),ke=f+(pe+1)+B*(oe+1),Ve=f+(pe+1)+B*oe;u.push(xe,Ne,Ve),u.push(Ne,ke,Ve),F+=6}o.addGroup(m,F,y),m+=F,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ut(n){const e={};for(let t=0;t<n.length;t++){const i=pr(n[t]);for(const r in i)e[r]=i[r]}return e}function Yd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const qd={clone:pr,merge:Ut};var Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ku extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new U,pc=new me,mc=new me;class $t extends ku{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,pc,mc),t.subVectors(mc,pc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*i/c,r*=a.width/u,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $i=-90,Yi=1;class Jd extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $t($i,Yi,e,t);r.layers=this.layers,this.add(r);const s=new $t($i,Yi,e,t);s.layers=this.layers,this.add(s);const a=new $t($i,Yi,e,t);a.layers=this.layers,this.add(a);const o=new $t($i,Yi,e,t);o.layers=this.layers,this.add(o);const u=new $t($i,Yi,e,t);u.layers=this.layers,this.add(u);const c=new $t($i,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,u]=t;for(const c of t)this.remove(c);if(e===xn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,u,c,l]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,u),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,l),e.setRenderTarget(h,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Bu extends Lt{constructor(e=[],t=hr,i,r,s,a,o,u,c,l){super(e,t,i,r,s,a,o,u,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jd extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Bu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:Qn});s.uniforms.tEquirect.value=t;const a=new _t(r,s),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=vn),new Jd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class un extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qd={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const d=t.getJointPose(g,i),p=this._getHandJoint(c,g);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=l.position.distanceTo(h.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class el extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ep{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qo,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const It=new U;class ta{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=on(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=on(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=on(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=on(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=on(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array),s=tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ta(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hu extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qi;const wr=new U,Ki=new U,Zi=new U,Ji=new me,Rr=new me,Vu=new nt,Ss=new U,Cr=new U,bs=new U,gc=new me,Xa=new me,_c=new me;class tp extends xt{constructor(e=new Hu){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ep(t,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new ta(i,3,0,!1)),qi.setAttribute("uv",new ta(i,2,3,!1))}this.geometry=qi,this.material=e,this.center=new me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),Vu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Zi.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Es(Ss.set(-.5,-.5,0),Zi,a,Ki,r,s),Es(Cr.set(.5,-.5,0),Zi,a,Ki,r,s),Es(bs.set(.5,.5,0),Zi,a,Ki,r,s),gc.set(0,0),Xa.set(1,0),_c.set(1,1);let o=e.ray.intersectTriangle(Ss,Cr,bs,!1,wr);if(o===null&&(Es(Cr.set(-.5,.5,0),Zi,a,Ki,r,s),Xa.set(0,1),o=e.ray.intersectTriangle(Ss,bs,Cr,!1,wr),o===null))return;const u=e.ray.origin.distanceTo(wr);u<e.near||u>e.far||t.push({distance:u,point:wr.clone(),uv:Qt.getInterpolation(wr,Ss,Cr,bs,gc,Xa,_c,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Es(n,e,t,i,r,s){Ji.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Rr.x=s*Ji.x-r*Ji.y,Rr.y=r*Ji.x+s*Ji.y):Rr.copy(Ji),n.copy(e),n.x+=Rr.x,n.y+=Rr.y,n.applyMatrix4(Vu)}class Gu extends Lt{constructor(e=null,t=1,i=1,r,s,a,o,u,c=Yt,l=Yt,h,f){super(null,a,o,u,c,l,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc extends wt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ji=new nt,xc=new nt,Ts=[],Mc=new ai,np=new nt,Pr=new _t,Lr=new xr;class na extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,np)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ji),Mc.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(Mc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ji),Lr.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),e.ray.intersectsSphere(Lr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ji),xc.multiplyMatrices(i,ji),Pr.matrixWorld=xc,Pr.raycast(e,Ts);for(let a=0,o=Ts.length;a<o;a++){const u=Ts[a];u.instanceId=s,u.object=this,t.push(u)}Ts.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gu(new Float32Array(r*this.count),r,this.count,Sl,cn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,u=r*e;s[u]=o,s.set(i,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $a=new U,ip=new U,rp=new We;class qn{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=$a.subVectors(i,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta($a),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||rp.getNormalMatrix(e),r=this.coplanarPoint($a).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new xr,sp=new me(.5,.5),As=new U;class Pl{constructor(e=new qn,t=new qn,i=new qn,r=new qn,s=new qn,a=new qn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],u=s[2],c=s[3],l=s[4],h=s[5],f=s[6],m=s[7],_=s[8],g=s[9],d=s[10],p=s[11],S=s[12],b=s[13],M=s[14],P=s[15];if(r[0].setComponents(c-a,m-l,p-_,P-S).normalize(),r[1].setComponents(c+a,m+l,p+_,P+S).normalize(),r[2].setComponents(c+o,m+h,p+g,P+b).normalize(),r[3].setComponents(c-o,m-h,p-g,P-b).normalize(),i)r[4].setComponents(u,f,d,M).normalize(),r[5].setComponents(c-u,m-f,p-d,P-M).normalize();else if(r[4].setComponents(c-u,m-f,p-d,P-M).normalize(),t===xn)r[5].setComponents(c+u,m+f,p+d,P+M).normalize();else if(t===Qs)r[5].setComponents(u,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=sp.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(As.x=r.normal.x>0?e.max.x:e.min.x,As.y=r.normal.y>0?e.max.y:e.min.y,As.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(As)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wu extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ia=new U,ra=new U,yc=new nt,Dr=new Rl,ws=new xr,Ya=new U,Sc=new U;class ap extends xt{constructor(e=new yt,t=new Wu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ia.fromBufferAttribute(t,r-1),ra.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ia.distanceTo(ra);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ws.copy(i.boundingSphere),ws.applyMatrix4(r),ws.radius+=s,e.ray.intersectsSphere(ws)===!1)return;yc.copy(r).invert(),Dr.copy(e.ray).applyMatrix4(yc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,l=i.index,f=i.attributes.position;if(l!==null){const m=Math.max(0,a.start),_=Math.min(l.count,a.start+a.count);for(let g=m,d=_-1;g<d;g+=c){const p=l.getX(g),S=l.getX(g+1),b=Rs(this,e,Dr,u,p,S,g);b&&t.push(b)}if(this.isLineLoop){const g=l.getX(_-1),d=l.getX(m),p=Rs(this,e,Dr,u,g,d,_-1);p&&t.push(p)}}else{const m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let g=m,d=_-1;g<d;g+=c){const p=Rs(this,e,Dr,u,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Rs(this,e,Dr,u,_-1,m,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rs(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(ia.fromBufferAttribute(o,r),ra.fromBufferAttribute(o,s),t.distanceSqToSegment(ia,ra,Ya,Sc)>i)return;Ya.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ya);if(!(c<e.near||c>e.far))return{distance:c,point:Sc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const bc=new U,Ec=new U;class op extends ap{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)bc.fromBufferAttribute(t,r),Ec.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+bc.distanceTo(Ec);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xu extends Lt{constructor(e,t,i,r,s,a,o,u,c){super(e,t,i,r,s,a,o,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $u extends Lt{constructor(e,t,i=Ri,r,s,a,o=Yt,u=Yt,c,l=Wr,h=1){if(l!==Wr&&l!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,a,o,u,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yu extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sa extends yt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],u=[],c=new U,l=new me;a.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const m=i+h/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[f]/e+1)/2,l.y=(a[f+1]/e+1)/2,u.push(l.x,l.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class da extends yt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};const c=this;r=Math.floor(r),s=Math.floor(s);const l=[],h=[],f=[],m=[];let _=0;const g=[],d=i/2;let p=0;S(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(m,2));function S(){const M=new U,P=new U;let C=0;const A=(t-e)/i;for(let x=0;x<=s;x++){const y=[],v=x/s,T=v*(t-e)+e;for(let L=0;L<=r;L++){const N=L/r,k=N*u+o,B=Math.sin(k),V=Math.cos(k);P.x=T*B,P.y=-v*i+d,P.z=T*V,h.push(P.x,P.y,P.z),M.set(B,A,V).normalize(),f.push(M.x,M.y,M.z),m.push(N,1-v),y.push(_++)}g.push(y)}for(let x=0;x<r;x++)for(let y=0;y<s;y++){const v=g[y][x],T=g[y+1][x],L=g[y+1][x+1],N=g[y][x+1];(e>0||y!==0)&&(l.push(v,T,N),C+=3),(t>0||y!==s-1)&&(l.push(T,L,N),C+=3)}c.addGroup(p,C,0),p+=C}function b(M){const P=_,C=new me,A=new U;let x=0;const y=M===!0?e:t,v=M===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,d*v,0),f.push(0,v,0),m.push(.5,.5),_++;const T=_;for(let L=0;L<=r;L++){const k=L/r*u+o,B=Math.cos(k),V=Math.sin(k);A.x=y*V,A.y=d*v,A.z=y*B,h.push(A.x,A.y,A.z),f.push(0,v,0),C.x=B*.5+.5,C.y=V*.5*v+.5,m.push(C.x,C.y),_++}for(let L=0;L<r;L++){const N=P+L,k=T+L;M===!0?l.push(k,k+1,N):l.push(k+1,k,N),x+=3}c.addGroup(p,x,M===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pa extends yt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),l(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const b=new U,M=new U,P=new U;for(let C=0;C<t.length;C+=3)m(t[C+0],b),m(t[C+1],M),m(t[C+2],P),u(b,M,P,S)}function u(S,b,M,P){const C=P+1,A=[];for(let x=0;x<=C;x++){A[x]=[];const y=S.clone().lerp(M,x/C),v=b.clone().lerp(M,x/C),T=C-x;for(let L=0;L<=T;L++)L===0&&x===C?A[x][L]=y:A[x][L]=y.clone().lerp(v,L/T)}for(let x=0;x<C;x++)for(let y=0;y<2*(C-x)-1;y++){const v=Math.floor(y/2);y%2===0?(f(A[x][v+1]),f(A[x+1][v]),f(A[x][v])):(f(A[x][v+1]),f(A[x+1][v+1]),f(A[x+1][v]))}}function c(S){const b=new U;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(S),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function l(){const S=new U;for(let b=0;b<s.length;b+=3){S.x=s[b+0],S.y=s[b+1],S.z=s[b+2];const M=d(S)/2/Math.PI+.5,P=p(S)/Math.PI+.5;a.push(M,1-P)}_(),h()}function h(){for(let S=0;S<a.length;S+=6){const b=a[S+0],M=a[S+2],P=a[S+4],C=Math.max(b,M,P),A=Math.min(b,M,P);C>.9&&A<.1&&(b<.2&&(a[S+0]+=1),M<.2&&(a[S+2]+=1),P<.2&&(a[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function m(S,b){const M=S*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function _(){const S=new U,b=new U,M=new U,P=new U,C=new me,A=new me,x=new me;for(let y=0,v=0;y<s.length;y+=9,v+=6){S.set(s[y+0],s[y+1],s[y+2]),b.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),C.set(a[v+0],a[v+1]),A.set(a[v+2],a[v+3]),x.set(a[v+4],a[v+5]),P.copy(S).add(b).add(M).divideScalar(3);const T=d(P);g(C,v+0,S,T),g(A,v+2,b,T),g(x,v+4,M,T)}}function g(S,b,M,P){P<0&&S.x===1&&(a[b]=S.x-1),M.x===0&&M.z===0&&(a[b]=P/2/Math.PI+.5)}function d(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.vertices,e.indices,e.radius,e.details)}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,u=s-1,c;for(;o<=u;)if(r=Math.floor(o+(u-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)u=r-1;else{u=r;break}if(r=u,i[r]===a)return r/(s-1);const l=i[r],f=i[r+1]-l,m=(a-l)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),u=t||(a.isVector2?new me:new U);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],a=[],o=new U,u=new nt;for(let m=0;m<=e;m++){const _=m/e;r[m]=this.getTangentAt(_,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const l=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);l<=c&&(c=l,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Ye(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(u.makeRotationAxis(o,_))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Ye(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let _=1;_<=e;_++)s[_].applyMatrix4(u.makeRotationAxis(r[_],m*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ll extends En{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let u=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=u-this.aX,m=c-this.aY;u=f*l-m*h+this.aX,c=f*h+m*l+this.aY}return i.set(u,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lp extends Ll{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dl(){let n=0,e=0,t=0,i=0;function r(s,a,o,u){n=s,e=o,t=-3*s+3*a-2*o-u,i=2*s-2*a+o+u}return{initCatmullRom:function(s,a,o,u,c){r(a,o,c*(o-s),c*(u-a))},initNonuniformCatmullRom:function(s,a,o,u,c,l,h){let f=(a-s)/c-(o-s)/(c+l)+(o-a)/l,m=(o-a)/l-(u-a)/(l+h)+(u-o)/h;f*=l,m*=l,r(a,o,f,m)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const Cs=new U,qa=new Dl,Ka=new Dl,Za=new Dl;class cp extends En{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:u===0&&o===s-1&&(o=s-2,u=1);let c,l;this.closed||o>0?c=r[(o-1)%s]:(Cs.subVectors(r[0],r[1]).add(r[0]),c=Cs);const h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?l=r[(o+2)%s]:(Cs.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Cs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(l),m);g<1e-4&&(g=1),_<1e-4&&(_=g),d<1e-4&&(d=g),qa.initNonuniformCatmullRom(c.x,h.x,f.x,l.x,_,g,d),Ka.initNonuniformCatmullRom(c.y,h.y,f.y,l.y,_,g,d),Za.initNonuniformCatmullRom(c.z,h.z,f.z,l.z,_,g,d)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(c.x,h.x,f.x,l.x,this.tension),Ka.initCatmullRom(c.y,h.y,f.y,l.y,this.tension),Za.initCatmullRom(c.z,h.z,f.z,l.z,this.tension));return i.set(qa.calc(u),Ka.calc(u),Za.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tc(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,u=n*o;return(2*t-2*i+s+a)*u+(-3*t+3*i-2*s-a)*o+s*n+t}function up(n,e){const t=1-n;return t*t*e}function hp(n,e){return 2*(1-n)*n*e}function fp(n,e){return n*n*e}function zr(n,e,t,i){return up(n,e)+hp(n,t)+fp(n,i)}function dp(n,e){const t=1-n;return t*t*t*e}function pp(n,e){const t=1-n;return 3*t*t*n*e}function mp(n,e){return 3*(1-n)*n*n*e}function gp(n,e){return n*n*n*e}function kr(n,e,t,i,r){return dp(n,e)+pp(n,t)+mp(n,i)+gp(n,r)}class qu extends En{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(kr(e,r.x,s.x,a.x,o.x),kr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _p extends En{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(kr(e,r.x,s.x,a.x,o.x),kr(e,r.y,s.y,a.y,o.y),kr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ku extends En{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vp extends En{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zu extends En{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(zr(e,r.x,s.x,a.x),zr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xp extends En{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(zr(e,r.x,s.x,a.x),zr(e,r.y,s.y,a.y),zr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ju extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,u=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(Tc(o,u.x,c.x,l.x,h.x),Tc(o,u.y,c.y,l.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new me().fromArray(r))}return this}}var tl=Object.freeze({__proto__:null,ArcCurve:lp,CatmullRomCurve3:cp,CubicBezierCurve:qu,CubicBezierCurve3:_p,EllipseCurve:Ll,LineCurve:Ku,LineCurve3:vp,QuadraticBezierCurve:Zu,QuadraticBezierCurve3:xp,SplineCurve:Ju});class Mp extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],u=o.getLength(),c=u===0?0:1-a/u;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let c=0;c<u.length;c++){const l=u[c];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new tl[r.type]().fromJSON(r))}return this}}class Ac extends Mp{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Ku(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Zu(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new qu(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Ju(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,u){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,i,r,s,a,o,u),this}absellipse(e,t,i,r,s,a,o,u){const c=new Ll(e,t,i,r,s,a,o,u);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ju extends Ac{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ac().fromJSON(r))}return this}}function yp(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Qu(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,u,c;if(i&&(s=Ap(n,e,s,t)),n.length>80*t){o=1/0,u=1/0;let l=-1/0,h=-1/0;for(let f=t;f<r;f+=t){const m=n[f],_=n[f+1];m<o&&(o=m),_<u&&(u=_),m>l&&(l=m),_>h&&(h=_)}c=Math.max(l-o,h-u),c=c!==0?32767/c:0}return qr(s,a,t,o,u,c,0),a}function Qu(n,e,t,i,r){let s;if(r===Op(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=wc(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=wc(a/i|0,n[a],n[a+1],s);return s&&mr(s,s.next)&&(Zr(s),s=s.next),s}function Pi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(mr(t,t.next)||dt(t.prev,t,t.next)===0)){if(Zr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qr(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Lp(n,i,r,s);let o=n;for(;n.prev!==n.next;){const u=n.prev,c=n.next;if(s?bp(n,i,r,s):Sp(n)){e.push(u.i,n.i,c.i),Zr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ep(Pi(n),e),qr(n,e,t,i,r,s,2)):a===2&&Tp(n,e,t,i,r,s):qr(Pi(n),e,t,i,r,s,1);break}}}function Sp(n){const e=n.prev,t=n,i=n.next;if(dt(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,u=t.y,c=i.y,l=Math.min(r,s,a),h=Math.min(o,u,c),f=Math.max(r,s,a),m=Math.max(o,u,c);let _=i.next;for(;_!==e;){if(_.x>=l&&_.x<=f&&_.y>=h&&_.y<=m&&Ur(r,o,s,u,a,c,_.x,_.y)&&dt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function bp(n,e,t,i){const r=n.prev,s=n,a=n.next;if(dt(r,s,a)>=0)return!1;const o=r.x,u=s.x,c=a.x,l=r.y,h=s.y,f=a.y,m=Math.min(o,u,c),_=Math.min(l,h,f),g=Math.max(o,u,c),d=Math.max(l,h,f),p=nl(m,_,e,t,i),S=nl(g,d,e,t,i);let b=n.prevZ,M=n.nextZ;for(;b&&b.z>=p&&M&&M.z<=S;){if(b.x>=m&&b.x<=g&&b.y>=_&&b.y<=d&&b!==r&&b!==a&&Ur(o,l,u,h,c,f,b.x,b.y)&&dt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=m&&M.x<=g&&M.y>=_&&M.y<=d&&M!==r&&M!==a&&Ur(o,l,u,h,c,f,M.x,M.y)&&dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=m&&b.x<=g&&b.y>=_&&b.y<=d&&b!==r&&b!==a&&Ur(o,l,u,h,c,f,b.x,b.y)&&dt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=S;){if(M.x>=m&&M.x<=g&&M.y>=_&&M.y<=d&&M!==r&&M!==a&&Ur(o,l,u,h,c,f,M.x,M.y)&&dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ep(n,e){let t=n;do{const i=t.prev,r=t.next.next;!mr(i,r)&&th(i,t,t.next,r)&&Kr(i,r)&&Kr(r,i)&&(e.push(i.i,t.i,r.i),Zr(t),Zr(t.next),t=n=r),t=t.next}while(t!==n);return Pi(t)}function Tp(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Up(a,o)){let u=nh(a,o);a=Pi(a,a.next),u=Pi(u,u.next),qr(a,e,t,i,r,s,0),qr(u,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Ap(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,u=s<a-1?e[s+1]*i:n.length,c=Qu(n,o,u,i,!1);c===c.next&&(c.steiner=!0),r.push(Ip(c))}r.sort(wp);for(let s=0;s<r.length;s++)t=Rp(r[s],t);return t}function wp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Rp(n,e){const t=Cp(n,e);if(!t)return e;const i=nh(t,n);return Pi(i,i.next),Pi(t,t.next)}function Cp(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(mr(n,t))return t;do{if(mr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,u=a.x,c=a.y;let l=1/0;t=a;do{if(i>=t.x&&t.x>=u&&i!==t.x&&eh(r<c?i:s,r,u,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Kr(t,n)&&(h<l||h===l&&(t.x>a.x||t.x===a.x&&Pp(a,t)))&&(a=t,l=h)}t=t.next}while(t!==o);return a}function Pp(n,e){return dt(n.prev,n,e.prev)<0&&dt(e.next,n,n.next)<0}function Lp(n,e,t,i){let r=n;do r.z===0&&(r.z=nl(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Dp(r)}function Dp(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let u=t;for(;o>0||u>0&&a;)o!==0&&(u===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,u--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function nl(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ip(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function eh(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Ur(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&eh(n,e,t,i,r,s,a,o)}function Up(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Np(n,e)&&(Kr(n,e)&&Kr(e,n)&&Fp(n,e)&&(dt(n.prev,n,e.prev)||dt(n,e.prev,e))||mr(n,e)&&dt(n.prev,n,n.next)>0&&dt(e.prev,e,e.next)>0)}function dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function mr(n,e){return n.x===e.x&&n.y===e.y}function th(n,e,t,i){const r=Ls(dt(n,e,t)),s=Ls(dt(n,e,i)),a=Ls(dt(t,i,n)),o=Ls(dt(t,i,e));return!!(r!==s&&a!==o||r===0&&Ps(n,t,e)||s===0&&Ps(n,i,e)||a===0&&Ps(t,n,i)||o===0&&Ps(t,e,i))}function Ps(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ls(n){return n>0?1:n<0?-1:0}function Np(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&th(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Kr(n,e){return dt(n.prev,n,n.next)<0?dt(n,e,n.next)>=0&&dt(n,n.prev,e)>=0:dt(n,e,n.prev)<0||dt(n,n.next,e)<0}function Fp(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function nh(n,e){const t=il(n.i,n.x,n.y),i=il(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function wc(n,e,t,i){const r=il(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function il(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Op(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class zp{static triangulate(e,t,i=2){return yp(e,t,i)}}class nr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return nr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Rc(e),Cc(i,e);let a=e.length;t.forEach(Rc);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,Cc(i,t[u]);const o=zp.triangulate(i,r);for(let u=0;u<o.length;u+=3)s.push(o.slice(u,u+3));return s}}function Rc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Il extends yt{constructor(e=new ju([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,u=e.length;o<u;o++){const c=e[o];a(c)}this.setAttribute("position",new it(r,3)),this.setAttribute("uv",new it(s,2)),this.computeVertexNormals();function a(o){const u=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:kp;let b,M=!1,P,C,A,x;p&&(b=p.getSpacedPoints(l),M=!0,f=!1,P=p.computeFrenetFrames(l,!1),C=new U,A=new U,x=new U),f||(d=0,m=0,_=0,g=0);const y=o.extractPoints(c);let v=y.shape;const T=y.holes;if(!nr.isClockWise(v)){v=v.reverse();for(let ie=0,Q=T.length;ie<Q;ie++){const J=T[ie];nr.isClockWise(J)&&(T[ie]=J.reverse())}}function N(ie){const J=10000000000000001e-36;let W=ie[0];for(let re=1;re<=ie.length;re++){const ae=re%ie.length,I=ie[ae],j=I.x-W.x,le=I.y-W.y,R=j*j+le*le,E=Math.max(Math.abs(I.x),Math.abs(I.y),Math.abs(W.x),Math.abs(W.y)),z=J*E*E;if(R<=z){ie.splice(ae,1),re--;continue}W=I}}N(v),T.forEach(N);const k=T.length,B=v;for(let ie=0;ie<k;ie++){const Q=T[ie];v=v.concat(Q)}function V(ie,Q,J){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Q,J)}const X=v.length;function F(ie,Q,J){let W,re,ae;const I=ie.x-Q.x,j=ie.y-Q.y,le=J.x-ie.x,R=J.y-ie.y,E=I*I+j*j,z=I*R-j*le;if(Math.abs(z)>Number.EPSILON){const $=Math.sqrt(E),ee=Math.sqrt(le*le+R*R),K=Q.x-j/$,Ae=Q.y+I/$,fe=J.x-R/ee,Re=J.y+le/ee,Pe=((fe-K)*R-(Re-Ae)*le)/(I*R-j*le);W=K+I*Pe-ie.x,re=Ae+j*Pe-ie.y;const ce=W*W+re*re;if(ce<=2)return new me(W,re);ae=Math.sqrt(ce/2)}else{let $=!1;I>Number.EPSILON?le>Number.EPSILON&&($=!0):I<-Number.EPSILON?le<-Number.EPSILON&&($=!0):Math.sign(j)===Math.sign(R)&&($=!0),$?(W=-j,re=I,ae=Math.sqrt(E)):(W=I,re=j,ae=Math.sqrt(E/2))}return new me(W/ae,re/ae)}const ne=[];for(let ie=0,Q=B.length,J=Q-1,W=ie+1;ie<Q;ie++,J++,W++)J===Q&&(J=0),W===Q&&(W=0),ne[ie]=F(B[ie],B[J],B[W]);const oe=[];let pe,xe=ne.concat();for(let ie=0,Q=k;ie<Q;ie++){const J=T[ie];pe=[];for(let W=0,re=J.length,ae=re-1,I=W+1;W<re;W++,ae++,I++)ae===re&&(ae=0),I===re&&(I=0),pe[W]=F(J[W],J[ae],J[I]);oe.push(pe),xe=xe.concat(pe)}let Ne;if(d===0)Ne=nr.triangulateShape(B,T);else{const ie=[],Q=[];for(let J=0;J<d;J++){const W=J/d,re=m*Math.cos(W*Math.PI/2),ae=_*Math.sin(W*Math.PI/2)+g;for(let I=0,j=B.length;I<j;I++){const le=V(B[I],ne[I],ae);Te(le.x,le.y,-re),W===0&&ie.push(le)}for(let I=0,j=k;I<j;I++){const le=T[I];pe=oe[I];const R=[];for(let E=0,z=le.length;E<z;E++){const $=V(le[E],pe[E],ae);Te($.x,$.y,-re),W===0&&R.push($)}W===0&&Q.push(R)}}Ne=nr.triangulateShape(ie,Q)}const ke=Ne.length,Ve=_+g;for(let ie=0;ie<X;ie++){const Q=f?V(v[ie],xe[ie],Ve):v[ie];M?(A.copy(P.normals[0]).multiplyScalar(Q.x),C.copy(P.binormals[0]).multiplyScalar(Q.y),x.copy(b[0]).add(A).add(C),Te(x.x,x.y,x.z)):Te(Q.x,Q.y,0)}for(let ie=1;ie<=l;ie++)for(let Q=0;Q<X;Q++){const J=f?V(v[Q],xe[Q],Ve):v[Q];M?(A.copy(P.normals[ie]).multiplyScalar(J.x),C.copy(P.binormals[ie]).multiplyScalar(J.y),x.copy(b[ie]).add(A).add(C),Te(x.x,x.y,x.z)):Te(J.x,J.y,h/l*ie)}for(let ie=d-1;ie>=0;ie--){const Q=ie/d,J=m*Math.cos(Q*Math.PI/2),W=_*Math.sin(Q*Math.PI/2)+g;for(let re=0,ae=B.length;re<ae;re++){const I=V(B[re],ne[re],W);Te(I.x,I.y,h+J)}for(let re=0,ae=T.length;re<ae;re++){const I=T[re];pe=oe[re];for(let j=0,le=I.length;j<le;j++){const R=V(I[j],pe[j],W);M?Te(R.x,R.y+b[l-1].y,b[l-1].x+J):Te(R.x,R.y,h+J)}}}Z(),se();function Z(){const ie=r.length/3;if(f){let Q=0,J=X*Q;for(let W=0;W<ke;W++){const re=Ne[W];_e(re[2]+J,re[1]+J,re[0]+J)}Q=l+d*2,J=X*Q;for(let W=0;W<ke;W++){const re=Ne[W];_e(re[0]+J,re[1]+J,re[2]+J)}}else{for(let Q=0;Q<ke;Q++){const J=Ne[Q];_e(J[2],J[1],J[0])}for(let Q=0;Q<ke;Q++){const J=Ne[Q];_e(J[0]+X*l,J[1]+X*l,J[2]+X*l)}}i.addGroup(ie,r.length/3-ie,0)}function se(){const ie=r.length/3;let Q=0;Se(B,Q),Q+=B.length;for(let J=0,W=T.length;J<W;J++){const re=T[J];Se(re,Q),Q+=re.length}i.addGroup(ie,r.length/3-ie,1)}function Se(ie,Q){let J=ie.length;for(;--J>=0;){const W=J;let re=J-1;re<0&&(re=ie.length-1);for(let ae=0,I=l+d*2;ae<I;ae++){const j=X*ae,le=X*(ae+1),R=Q+W+j,E=Q+re+j,z=Q+re+le,$=Q+W+le;Be(R,E,z,$)}}}function Te(ie,Q,J){u.push(ie),u.push(Q),u.push(J)}function _e(ie,Q,J){Ke(ie),Ke(Q),Ke(J);const W=r.length/3,re=S.generateTopUV(i,r,W-3,W-2,W-1);D(re[0]),D(re[1]),D(re[2])}function Be(ie,Q,J,W){Ke(ie),Ke(Q),Ke(W),Ke(Q),Ke(J),Ke(W);const re=r.length/3,ae=S.generateSideWallUV(i,r,re-6,re-3,re-2,re-1);D(ae[0]),D(ae[1]),D(ae[3]),D(ae[1]),D(ae[2]),D(ae[3])}function Ke(ie){r.push(u[ie*3+0]),r.push(u[ie*3+1]),r.push(u[ie*3+2])}function D(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Bp(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new tl[r.type]().fromJSON(r)),new Il(i,e.options)}}const kp={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],u=e[i*3+1],c=e[r*3],l=e[r*3+1];return[new me(s,a),new me(o,u),new me(c,l)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],u=e[t*3+2],c=e[i*3],l=e[i*3+1],h=e[i*3+2],f=e[r*3],m=e[r*3+1],_=e[r*3+2],g=e[s*3],d=e[s*3+1],p=e[s*3+2];return Math.abs(o-l)<Math.abs(a-c)?[new me(a,1-u),new me(c,1-h),new me(f,1-_),new me(g,1-p)]:[new me(o,1-u),new me(l,1-h),new me(m,1-_),new me(d,1-p)]}};function Bp(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ul extends pa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ul(e.radius,e.detail)}}class ma extends pa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ma(e.radius,e.detail)}}class ga extends yt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),u=Math.floor(r),c=o+1,l=u+1,h=e/o,f=t/u,m=[],_=[],g=[],d=[];for(let p=0;p<l;p++){const S=p*f-a;for(let b=0;b<c;b++){const M=b*h-s;_.push(M,-S,0),g.push(0,0,1),d.push(b/o),d.push(1-p/u)}}for(let p=0;p<u;p++)for(let S=0;S<o;S++){const b=S+c*p,M=S+c*(p+1),P=S+1+c*(p+1),C=S+1+c*p;m.push(b,M,C),m.push(M,P,C)}this.setIndex(m),this.setAttribute("position",new it(_,3)),this.setAttribute("normal",new it(g,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.width,e.height,e.widthSegments,e.heightSegments)}}class Li extends yt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],u=[],c=[],l=[];let h=e;const f=(t-e)/r,m=new U,_=new me;for(let g=0;g<=r;g++){for(let d=0;d<=i;d++){const p=s+d/i*a;m.x=h*Math.cos(p),m.y=h*Math.sin(p),u.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,l.push(_.x,_.y)}h+=f}for(let g=0;g<r;g++){const d=g*(i+1);for(let p=0;p<i;p++){const S=p+d,b=S,M=S+i+1,P=S+i+2,C=S+1;o.push(b,M,C),o.push(M,P,C)}}this.setIndex(o),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _a extends yt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const u=Math.min(a+o,Math.PI);let c=0;const l=[],h=new U,f=new U,m=[],_=[],g=[],d=[];for(let p=0;p<=i;p++){const S=[],b=p/i;let M=0;p===0&&a===0?M=.5/t:p===i&&u===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){const C=P/t;h.x=-e*Math.cos(r+C*s)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(r+C*s)*Math.sin(a+b*o),_.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),d.push(C+M,1-b),S.push(c++)}l.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const b=l[p][S+1],M=l[p][S],P=l[p+1][S],C=l[p+1][S+1];(p!==0||a>0)&&m.push(b,M,C),(p!==i-1||u<Math.PI)&&m.push(M,P,C)}this.setIndex(m),this.setAttribute("position",new it(_,3)),this.setAttribute("normal",new it(g,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nl extends yt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],u=[],c=[],l=new U,h=new U,f=new U;for(let m=0;m<=i;m++)for(let _=0;_<=r;_++){const g=_/r*s,d=m/i*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(g),h.y=(e+t*Math.cos(d))*Math.sin(g),h.z=t*Math.sin(d),o.push(h.x,h.y,h.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),f.subVectors(h,l).normalize(),u.push(f.x,f.y,f.z),c.push(_/r),c.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=r;_++){const g=(r+1)*m+_-1,d=(r+1)*(m-1)+_-1,p=(r+1)*(m-1)+_,S=(r+1)*m+_;a.push(g,d,S),a.push(d,p,S)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ih extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hp extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vp extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rh extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Gp extends rh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ja=new nt,Pc=new U,Lc=new U;class Wp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Pc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class va extends ku{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=l*this.view.offsetY,u=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xp extends Wp{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $p extends rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Xp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yp extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Dc=new nt;class qp{constructor(e,t,i=0,r=1/0){this.ray=new Rl(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dc),this}intersectObject(e,t=!0,i=[]){return rl(e,this,i,t),i.sort(Ic),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)rl(e[r],this,i,t);return i.sort(Ic),i}}function Ic(n,e){return n.distance-e.distance}function rl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)rl(s[a],e,t,!0)}}function Uc(n,e,t,i){const r=Kp(i);switch(t){case Ru:return n*e;case Sl:return n*e/r.components*r.byteLength;case bl:return n*e/r.components*r.byteLength;case Pu:return n*e*2/r.components*r.byteLength;case El:return n*e*2/r.components*r.byteLength;case Cu:return n*e*3/r.components*r.byteLength;case en:return n*e*4/r.components*r.byteLength;case Tl:return n*e*4/r.components*r.byteLength;case Hs:case Vs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Ws:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Ro:return Math.max(n,16)*Math.max(e,8)/4;case To:case wo:return Math.max(n,8)*Math.max(e,8)/2;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $o:case Yo:case qo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ko:case Zo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jo:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kp(n){switch(n){case Sn:case Eu:return{byteLength:1,components:1};case Vr:case Tu:case ts:return{byteLength:2,components:1};case Ml:case yl:return{byteLength:2,components:4};case Ri:case xl:case cn:return{byteLength:4,components:1};case Au:case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);function sh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Zp(n){const e=new WeakMap;function t(o,u){const c=o.array,l=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(u,f),n.bufferData(u,c,l),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,u,c){const l=u.array,h=u.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,l);else{h.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<h.length;m++){const _=h[f],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){const g=h[m];n.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=e.get(o);u&&(n.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,u),c.version=o.version}}return{get:r,remove:s,update:a}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Jp,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:em,alphatest_fragment:tm,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:rm,batching_pars_vertex:sm,batching_vertex:am,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:um,bumpmap_pars_fragment:hm,clipping_planes_fragment:fm,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:_m,color_pars_vertex:vm,color_vertex:xm,common:Mm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:Sm,displacementmap_pars_vertex:bm,displacementmap_vertex:Em,emissivemap_fragment:Tm,emissivemap_pars_fragment:Am,colorspace_fragment:wm,colorspace_pars_fragment:Rm,envmap_fragment:Cm,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Gm,envmap_vertex:Im,fog_vertex:Um,fog_pars_vertex:Nm,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:zm,lightmap_pars_fragment:km,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Vm,lights_toon_fragment:Wm,lights_toon_pars_fragment:Xm,lights_phong_fragment:$m,lights_phong_pars_fragment:Ym,lights_physical_fragment:qm,lights_physical_pars_fragment:Km,lights_fragment_begin:Zm,lights_fragment_maps:Jm,lights_fragment_end:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:r0,map_particle_fragment:s0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:u0,morphnormal_vertex:h0,morphtarget_pars_vertex:f0,morphtarget_vertex:d0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:_0,normal_vertex:v0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:b0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:w0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:I0,shadowmap_vertex:U0,shadowmask_pars_fragment:N0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:z0,skinnormal_vertex:k0,specularmap_fragment:B0,specularmap_pars_fragment:H0,tonemapping_fragment:V0,tonemapping_pars_fragment:G0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:$0,uv_pars_vertex:Y0,uv_vertex:q0,worldpos_vertex:K0,background_vert:Z0,background_frag:J0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:eg,cube_frag:tg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:rg,distanceRGBA_frag:sg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:ug,meshbasic_frag:hg,meshlambert_vert:fg,meshlambert_frag:dg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:_g,meshphong_vert:vg,meshphong_frag:xg,meshphysical_vert:Mg,meshphysical_frag:yg,meshtoon_vert:Sg,meshtoon_frag:bg,points_vert:Eg,points_frag:Tg,shadow_vert:Ag,shadow_frag:wg,sprite_vert:Rg,sprite_frag:Cg},ve={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},pn={basic:{uniforms:Ut([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Ut([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new $e(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Ut([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Ut([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Ut([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new $e(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Ut([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Ut([ve.points,ve.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Ut([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Ut([ve.common,ve.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Ut([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Ut([ve.sprite,ve.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Ut([ve.common,ve.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Ut([ve.lights,ve.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};pn.physical={uniforms:Ut([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Ds={r:0,b:0,g:0},di=new bn,Pg=new nt;function Lg(n,e,t,i,r,s,a){const o=new $e(0);let u=s===!0?0:1,c,l,h=null,f=0,m=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function g(b){let M=!1;const P=_(b);P===null?p(o,u):P&&P.isColor&&(p(P,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(b,M){const P=_(M);P&&(P.isCubeTexture||P.mapping===fa)?(l===void 0&&(l=new _t(new Ii(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:pr(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),di.copy(M.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),l.material.uniforms.envMap.value=P,l.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(di)),l.material.toneMapped=je.getTransfer(P.colorSpace)!==st,(h!==P||f!==P.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=P,f=P.version,m=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new _t(new ga(2,2),new ri({name:"BackgroundMaterial",uniforms:pr(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=je.getTransfer(P.colorSpace)!==st,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||f!==P.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=P,f=P.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Ds,zu(n)),i.buffers.color.setClear(Ds.r,Ds.g,Ds.b,M,a)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),u=M,p(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(b){u=b,p(o,u)},render:g,addToRenderList:d,dispose:S}}function Dg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(v,T,L,N,k){let B=!1;const V=h(N,L,T);s!==V&&(s=V,c(s.object)),B=m(v,N,L,k),B&&_(v,N,L,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(v,T,L,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function u(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function h(v,T,L){const N=L.wireframe===!0;let k=i[v.id];k===void 0&&(k={},i[v.id]=k);let B=k[T.id];B===void 0&&(B={},k[T.id]=B);let V=B[N];return V===void 0&&(V=f(u()),B[N]=V),V}function f(v){const T=[],L=[],N=[];for(let k=0;k<t;k++)T[k]=0,L[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:N,object:v,attributes:{},index:null}}function m(v,T,L,N){const k=s.attributes,B=T.attributes;let V=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){const oe=k[F];let pe=B[F];if(pe===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),oe===void 0||oe.attribute!==pe||pe&&oe.data!==pe.data)return!0;V++}return s.attributesNum!==V||s.index!==N}function _(v,T,L,N){const k={},B=T.attributes;let V=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){let oe=B[F];oe===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor));const pe={};pe.attribute=oe,oe&&oe.data&&(pe.data=oe.data),k[F]=pe,V++}s.attributes=k,s.attributesNum=V,s.index=N}function g(){const v=s.newAttributes;for(let T=0,L=v.length;T<L;T++)v[T]=0}function d(v){p(v,0)}function p(v,T){const L=s.newAttributes,N=s.enabledAttributes,k=s.attributeDivisors;L[v]=1,N[v]===0&&(n.enableVertexAttribArray(v),N[v]=1),k[v]!==T&&(n.vertexAttribDivisor(v,T),k[v]=T)}function S(){const v=s.newAttributes,T=s.enabledAttributes;for(let L=0,N=T.length;L<N;L++)T[L]!==v[L]&&(n.disableVertexAttribArray(L),T[L]=0)}function b(v,T,L,N,k,B,V){V===!0?n.vertexAttribIPointer(v,T,L,k,B):n.vertexAttribPointer(v,T,L,N,k,B)}function M(v,T,L,N){g();const k=N.attributes,B=L.getAttributes(),V=T.defaultAttributeValues;for(const X in B){const F=B[X];if(F.location>=0){let ne=k[X];if(ne===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),ne!==void 0){const oe=ne.normalized,pe=ne.itemSize,xe=e.get(ne);if(xe===void 0)continue;const Ne=xe.buffer,ke=xe.type,Ve=xe.bytesPerElement,Z=ke===n.INT||ke===n.UNSIGNED_INT||ne.gpuType===xl;if(ne.isInterleavedBufferAttribute){const se=ne.data,Se=se.stride,Te=ne.offset;if(se.isInstancedInterleavedBuffer){for(let _e=0;_e<F.locationSize;_e++)p(F.location+_e,se.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let _e=0;_e<F.locationSize;_e++)d(F.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Ne);for(let _e=0;_e<F.locationSize;_e++)b(F.location+_e,pe/F.locationSize,ke,oe,Se*Ve,(Te+pe/F.locationSize*_e)*Ve,Z)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<F.locationSize;se++)p(F.location+se,ne.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<F.locationSize;se++)d(F.location+se);n.bindBuffer(n.ARRAY_BUFFER,Ne);for(let se=0;se<F.locationSize;se++)b(F.location+se,pe/F.locationSize,ke,oe,pe*Ve,pe/F.locationSize*se*Ve,Z)}}else if(V!==void 0){const oe=V[X];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(F.location,oe);break;case 3:n.vertexAttrib3fv(F.location,oe);break;case 4:n.vertexAttrib4fv(F.location,oe);break;default:n.vertexAttrib1fv(F.location,oe)}}}}S()}function P(){x();for(const v in i){const T=i[v];for(const L in T){const N=T[L];for(const k in N)l(N[k].object),delete N[k];delete T[L]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;const T=i[v.id];for(const L in T){const N=T[L];for(const k in N)l(N[k].object),delete N[k];delete T[L]}delete i[v.id]}function A(v){for(const T in i){const L=i[T];if(L[v.id]===void 0)continue;const N=L[v.id];for(const k in N)l(N[k].object),delete N[k];delete L[v.id]}}function x(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:x,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:d,disableUnusedAttributes:S}}function Ig(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let m=0;for(let _=0;_<h;_++)m+=l[_];t.update(m,i,1)}function u(c,l,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],l[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,l,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=l[g]*f[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function Ug(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==en&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const x=A===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Sn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==cn&&!x)}function u(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const l=u(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:P,maxSamples:C}}function Ng(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new qn,o=new We,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=l(h,f,0)},this.setState=function(h,f,m){const _=h.clippingPlanes,g=h.clipIntersection,d=h.clipShadows,p=n.get(h);if(!r||_===null||_.length===0||s&&!d)s?l(null):c();else{const S=s?0:i,b=S*4;let M=p.clippingState||null;u.value=M,M=l(_,f,b,m);for(let P=0;P!==b;++P)M[P]=t[P];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(h,f,m,_){const g=h!==null?h.length:0;let d=null;if(g!==0){if(d=u.value,_!==!0||d===null){const p=m+g*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(d===null||d.length<p)&&(d=new Float32Array(p));for(let b=0,M=m;b!==g;++b,M+=4)a.copy(h[b]).applyMatrix4(S,o),a.normal.toArray(d,M),d[M+3]=a.constant}u.value=d,u.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,d}}function Fg(n){let e=new WeakMap;function t(a,o){return o===Js?a.mapping=hr:o===So&&(a.mapping=fr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Js||o===So)if(e.has(a)){const u=e.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const c=new jd(u.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const ir=4,Nc=[.125,.215,.35,.446,.526,.582],Mi=20,ja=new va,Fc=new $e;let Qa=null,eo=0,to=0,no=!1;const _i=(1+Math.sqrt(5))/2,Qi=1/_i,Oc=[new U(-_i,Qi,0),new U(_i,Qi,0),new U(-Qi,0,_i),new U(Qi,0,_i),new U(0,_i,-Qi),new U(0,_i,Qi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Og=new U;class sl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Og}=s;Qa=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,i,r,u,o),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qa,eo,to),this._renderer.xr.enabled=no,e.scissorTest=!1,Is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qa=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:ts,format:en,colorSpace:dr,depthBuffer:!1},r=zc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(s)),this._blurMaterial=kg(s,e,t)}return r}_compileMaterial(e){const t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,ja)}_sceneToCubeUV(e,t,i,r,s){const u=new $t(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(Fc),h.toneMapping=ei,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const g=new kt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),d=new _t(new Ii,g);let p=!1;const S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(Fc),p=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(u.up.set(0,c[b],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+l[b],s.y,s.z)):M===1?(u.up.set(0,0,c[b]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+l[b],s.z)):(u.up.set(0,c[b],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+l[b]));const P=this._cubeSize;Is(r,M*P,b>2?P:0,P,P),h.setRenderTarget(r),p&&h.render(d,u),h.render(e,u)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=m,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===hr||e.mapping===fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new _t(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const u=this._cubeSize;Is(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(a,ja)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Oc[(r-s-1)%Oc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const u=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,h=new _t(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Mi-1),g=s/_,d=isFinite(s)?1+Math.floor(l*g):Mi;d>Mi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Mi}`);const p=[];let S=0;for(let A=0;A<Mi;++A){const x=A/g,y=Math.exp(-x*x/2);p.push(y),A===0?S+=y:A<d&&(S+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-i;const M=this._sizeLods[r],P=3*M*(r>b-ir?r-b+ir:0),C=4*(this._cubeSize-M);Is(t,P,C,3*M,2*M),u.setRenderTarget(t),u.render(h,ja)}}function zg(n){const e=[],t=[],i=[];let r=n;const s=n-ir+1+Nc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let u=1/o;a>n-ir?u=Nc[a-n+ir-1]:a===0&&(u=0),i.push(u);const c=1/(o-2),l=-c,h=1+c,f=[l,l,h,l,h,h,l,l,h,h,l,h],m=6,_=6,g=3,d=2,p=1,S=new Float32Array(g*_*m),b=new Float32Array(d*_*m),M=new Float32Array(p*_*m);for(let C=0;C<m;C++){const A=C%3*2/3-1,x=C>2?0:-1,y=[A,x,0,A+2/3,x,0,A+2/3,x+1,0,A,x,0,A+2/3,x+1,0,A,x+1,0];S.set(y,g*_*C),b.set(f,d*_*C);const v=[C,C,C,C,C,C];M.set(v,p*_*C)}const P=new yt;P.setAttribute("position",new wt(S,g)),P.setAttribute("uv",new wt(b,d)),P.setAttribute("faceIndex",new wt(M,p)),e.push(P),r>ir&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function zc(n,e,t){const i=new Ci(n,e,t);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Is(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function kg(n,e,t){const i=new Float32Array(Mi),r=new U(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function kc(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Bc(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function Bg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const u=o.mapping,c=u===Js||u===So,l=u===hr||u===fr;if(c||l){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new sl(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||l&&m&&r(m)?(t===null&&(t=new sl(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let u=0;const c=6;for(let l=0;l<c;l++)o[l]!==void 0&&u++;return u===c}function s(o){const u=o.target;u.removeEventListener("dispose",s);const c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Hg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Vg(n,e,t,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function u(h){const f=h.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(h){const f=[],m=h.index,_=h.attributes.position;let g=0;if(m!==null){const S=m.array;g=m.version;for(let b=0,M=S.length;b<M;b+=3){const P=S[b+0],C=S[b+1],A=S[b+2];f.push(P,C,C,A,A,P)}}else if(_!==void 0){const S=_.array;g=_.version;for(let b=0,M=S.length/3-1;b<M;b+=3){const P=b+0,C=b+1,A=b+2;f.push(P,C,C,A,A,P)}}else return;const d=new(Iu(f)?Ou:Fu)(f,1);d.version=g;const p=s.get(h);p&&e.remove(p),s.set(h,d)}function l(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:u,getWireframeAttribute:l}}function Gg(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function u(f,m){n.drawElements(i,m,s,f*a),t.update(m,i,1)}function c(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,f*a,_),t.update(m,i,_))}function l(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,_);let d=0;for(let p=0;p<_;p++)d+=m[p];t.update(d,i,1)}function h(f,m,_,g){if(_===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)c(f[p]/a,m[p],g[p]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,g,0,_);let p=0;for(let S=0;S<_;S++)p+=m[S]*g[S];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function Wg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Xg(n,e,t){const i=new WeakMap,r=new gt;function s(a,o,u){const c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let v=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var m=v;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),g===!0&&(M=2),d===!0&&(M=3);let P=o.attributes.position.count*M,C=1;P>e.maxTextureSize&&(C=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const A=new Float32Array(P*C*4*h),x=new Uu(A,P,C,h);x.type=cn,x.needsUpdate=!0;const y=M*4;for(let T=0;T<h;T++){const L=p[T],N=S[T],k=b[T],B=P*C*4*T;for(let V=0;V<L.count;V++){const X=V*y;_===!0&&(r.fromBufferAttribute(L,V),A[B+X+0]=r.x,A[B+X+1]=r.y,A[B+X+2]=r.z,A[B+X+3]=0),g===!0&&(r.fromBufferAttribute(N,V),A[B+X+4]=r.x,A[B+X+5]=r.y,A[B+X+6]=r.z,A[B+X+7]=0),d===!0&&(r.fromBufferAttribute(k,V),A[B+X+8]=r.x,A[B+X+9]=r.y,A[B+X+10]=r.z,A[B+X+11]=k.itemSize===4?r.w:1)}}f={count:h,texture:x,size:new me(P,C)},i.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let d=0;d<c.length;d++)_+=c[d];const g=o.morphTargetsRelative?1:1-_;u.getUniforms().setValue(n,"morphTargetBaseInfluence",g),u.getUniforms().setValue(n,"morphTargetInfluences",c)}u.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function $g(n,e,t,i){let r=new WeakMap;function s(u){const c=i.render.frame,l=u.geometry,h=e.get(u,l);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(u){const c=u.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const ah=new Lt,Hc=new $u(1,1),oh=new Uu,lh=new Nd,ch=new Bu,Vc=[],Gc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),$c=new Float32Array(4);function Mr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Vc[r];if(s===void 0&&(s=new Float32Array(r),Vc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xa(n,e){let t=Gc[e];t===void 0&&(t=new Int32Array(e),Gc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function Zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function Jg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;$c.set(i),n.uniformMatrix2fv(this.addr,!1,$c),Et(t,i)}}function jg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;Xc.set(i),n.uniformMatrix3fv(this.addr,!1,Xc),Et(t,i)}}function Qg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;Wc.set(i),n.uniformMatrix4fv(this.addr,!1,Wc),Et(t,i)}}function e_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function i_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function r_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function a_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function o_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function l_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Hc.compareFunction=Du,s=Hc):s=ah,t.setTexture2D(e||s,r)}function c_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||lh,r)}function u_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ch,r)}function h_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||oh,r)}function f_(n){switch(n){case 5126:return Yg;case 35664:return qg;case 35665:return Kg;case 35666:return Zg;case 35674:return Jg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return r_;case 36294:return s_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return h_}}function d_(n,e){n.uniform1fv(this.addr,e)}function p_(n,e){const t=Mr(e,this.size,2);n.uniform2fv(this.addr,t)}function m_(n,e){const t=Mr(e,this.size,3);n.uniform3fv(this.addr,t)}function g_(n,e){const t=Mr(e,this.size,4);n.uniform4fv(this.addr,t)}function __(n,e){const t=Mr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v_(n,e){const t=Mr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function x_(n,e){const t=Mr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M_(n,e){n.uniform1iv(this.addr,e)}function y_(n,e){n.uniform2iv(this.addr,e)}function S_(n,e){n.uniform3iv(this.addr,e)}function b_(n,e){n.uniform4iv(this.addr,e)}function E_(n,e){n.uniform1uiv(this.addr,e)}function T_(n,e){n.uniform2uiv(this.addr,e)}function A_(n,e){n.uniform3uiv(this.addr,e)}function w_(n,e){n.uniform4uiv(this.addr,e)}function R_(n,e,t){const i=this.cache,r=e.length,s=xa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),Et(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ah,s[a])}function C_(n,e,t){const i=this.cache,r=e.length,s=xa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),Et(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||lh,s[a])}function P_(n,e,t){const i=this.cache,r=e.length,s=xa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),Et(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ch,s[a])}function L_(n,e,t){const i=this.cache,r=e.length,s=xa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),Et(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||oh,s[a])}function D_(n){switch(n){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return v_;case 35676:return x_;case 5124:case 35670:return M_;case 35667:case 35671:return y_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return E_;case 36294:return T_;case 36295:return A_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}class I_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=f_(t.type)}}class U_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D_(t.type)}}class N_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const io=/(\w+)(\])?(\[|\.)?/g;function Yc(n,e){n.seq.push(e),n.map[e.id]=e}function F_(n,e,t){const i=n.name,r=i.length;for(io.lastIndex=0;;){const s=io.exec(i),a=io.lastIndex;let o=s[1];const u=s[2]==="]",c=s[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===r){Yc(t,c===void 0?new I_(o,n,e):new U_(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new N_(o),Yc(t,h)),t=h}}}class $s{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);F_(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],u=i[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function qc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const O_=37297;let z_=0;function k_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Kc=new We;function B_(n){je._getMatrix(Kc,je.workingColorSpace,n);const e=`mat3( ${Kc.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case js:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+k_(n.getShaderSource(e),o)}else return s}function H_(n,e){const t=B_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V_(n,e){let t;switch(e){case Yf:t="Linear";break;case qf:t="Reinhard";break;case Kf:t="Cineon";break;case Zf:t="ACESFilmic";break;case jf:t="AgX";break;case Qf:t="Neutral";break;case Jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Us=new U;function G_(){je.getLuminanceCoefficients(Us);const n=Us.x.toFixed(4),e=Us.y.toFixed(4),t=Us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function X_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Nr(n){return n!==""}function Jc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(n){return n.replace(Y_,K_)}const q_=new Map;function K_(n,e){let t=Xe[e];if(t===void 0){const i=q_.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}const Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(n){return n.replace(Z_,J_)}function J_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function eu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function j_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Af?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function Q_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hr:case fr:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ev(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(e="ENVMAP_MODE_REFRACTION"),e}function tv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Su:e="ENVMAP_BLENDING_MULTIPLY";break;case Xf:e="ENVMAP_BLENDING_MIX";break;case $f:e="ENVMAP_BLENDING_ADD";break}return e}function nv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function iv(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const u=j_(t),c=Q_(t),l=ev(t),h=tv(t),f=nv(t),m=W_(t),_=X_(s),g=r.createProgram();let d,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Nr).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(d=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ei?V_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,H_("linearToOutputTexel",t.outputColorSpace),G_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),a=al(a),a=Jc(a,t),a=jc(a,t),o=al(o),o=Jc(o,t),o=jc(o,t),a=Qc(a),o=Qc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=S+d+a,M=S+p+o,P=qc(r,r.VERTEX_SHADER,b),C=qc(r,r.FRAGMENT_SHADER,M);r.attachShader(g,P),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(T){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(P)||"",k=r.getShaderInfoLog(C)||"",B=L.trim(),V=N.trim(),X=k.trim();let F=!0,ne=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,P,C);else{const oe=Zc(r,P,"vertex"),pe=Zc(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+oe+`
`+pe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||X==="")&&(ne=!1);ne&&(T.diagnostics={runnable:F,programLog:B,vertexShader:{log:V,prefix:d},fragmentShader:{log:X,prefix:p}})}r.deleteShader(P),r.deleteShader(C),x=new $s(r,g),y=$_(r,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,O_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=C,this}let rv=0;class sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new av(e),t.set(e,i)),i}}class av{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}}function ov(n,e,t,i,r,s,a){const o=new Cl,u=new sv,c=new Set,l=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,v,T,L,N){const k=L.fog,B=N.geometry,V=y.isMeshStandardMaterial?L.environment:null,X=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),F=X&&X.mapping===fa?X.image.height:null,ne=_[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const oe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=oe!==void 0?oe.length:0;let xe=0;B.morphAttributes.position!==void 0&&(xe=1),B.morphAttributes.normal!==void 0&&(xe=2),B.morphAttributes.color!==void 0&&(xe=3);let Ne,ke,Ve,Z;if(ne){const et=pn[ne];Ne=et.vertexShader,ke=et.fragmentShader}else Ne=y.vertexShader,ke=y.fragmentShader,u.update(y),Ve=u.getVertexShaderID(y),Z=u.getFragmentShaderID(y);const se=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Te=N.isInstancedMesh===!0,_e=N.isBatchedMesh===!0,Be=!!y.map,Ke=!!y.matcap,D=!!X,ie=!!y.aoMap,Q=!!y.lightMap,J=!!y.bumpMap,W=!!y.normalMap,re=!!y.displacementMap,ae=!!y.emissiveMap,I=!!y.metalnessMap,j=!!y.roughnessMap,le=y.anisotropy>0,R=y.clearcoat>0,E=y.dispersion>0,z=y.iridescence>0,$=y.sheen>0,ee=y.transmission>0,K=le&&!!y.anisotropyMap,Ae=R&&!!y.clearcoatMap,fe=R&&!!y.clearcoatNormalMap,Re=R&&!!y.clearcoatRoughnessMap,Pe=z&&!!y.iridescenceMap,ce=z&&!!y.iridescenceThicknessMap,be=$&&!!y.sheenColorMap,Oe=$&&!!y.sheenRoughnessMap,De=!!y.specularMap,Me=!!y.specularColorMap,Ge=!!y.specularIntensityMap,O=ee&&!!y.transmissionMap,de=ee&&!!y.thicknessMap,ge=!!y.gradientMap,we=!!y.alphaMap,ue=y.alphaTest>0,te=!!y.alphaHash,Le=!!y.extensions;let He=ei;y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(He=n.toneMapping);const ot={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:ke,defines:y.defines,customVertexShaderID:Ve,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:_e,batchingColor:_e&&N._colorsTexture!==null,instancing:Te,instancingColor:Te&&N.instanceColor!==null,instancingMorph:Te&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:dr,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:Ke,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:F,aoMap:ie,lightMap:Q,bumpMap:J,normalMap:W,displacementMap:f&&re,emissiveMap:ae,normalMapObjectSpace:W&&y.normalMapType===id,normalMapTangentSpace:W&&y.normalMapType===Lu,metalnessMap:I,roughnessMap:j,anisotropy:le,anisotropyMap:K,clearcoat:R,clearcoatMap:Ae,clearcoatNormalMap:fe,clearcoatRoughnessMap:Re,dispersion:E,iridescence:z,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:$,sheenColorMap:be,sheenRoughnessMap:Oe,specularMap:De,specularColorMap:Me,specularIntensityMap:Ge,transmission:ee,transmissionMap:O,thicknessMap:de,gradientMap:ge,opaque:y.transparent===!1&&y.blending===Ti&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:ue,alphaHash:te,combine:y.combine,mapUv:Be&&g(y.map.channel),aoMapUv:ie&&g(y.aoMap.channel),lightMapUv:Q&&g(y.lightMap.channel),bumpMapUv:J&&g(y.bumpMap.channel),normalMapUv:W&&g(y.normalMap.channel),displacementMapUv:re&&g(y.displacementMap.channel),emissiveMapUv:ae&&g(y.emissiveMap.channel),metalnessMapUv:I&&g(y.metalnessMap.channel),roughnessMapUv:j&&g(y.roughnessMap.channel),anisotropyMapUv:K&&g(y.anisotropyMap.channel),clearcoatMapUv:Ae&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(y.sheenRoughnessMap.channel),specularMapUv:De&&g(y.specularMap.channel),specularColorMapUv:Me&&g(y.specularColorMap.channel),specularIntensityMapUv:Ge&&g(y.specularIntensityMap.channel),transmissionMapUv:O&&g(y.transmissionMap.channel),thicknessMapUv:de&&g(y.thicknessMap.channel),alphaMapUv:we&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(W||le),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Be||we),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:xe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&je.getTransfer(y.map.colorSpace)===st,decodeVideoTextureEmissive:ae&&y.emissiveMap.isVideoTexture===!0&&je.getTransfer(y.emissiveMap.colorSpace)===st,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zt,flipSided:y.side===Bt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Le&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&y.extensions.multiDraw===!0||_e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function p(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)v.push(T),v.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(S(v,y),b(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function S(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const v=_[y.type];let T;if(v){const L=pn[v];T=qd.clone(L.uniforms)}else T=y.uniforms;return T}function P(y,v){let T;for(let L=0,N=l.length;L<N;L++){const k=l[L];if(k.cacheKey===v){T=k,++T.usedTimes;break}}return T===void 0&&(T=new iv(n,v,y,s),l.push(T)),T}function C(y){if(--y.usedTimes===0){const v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),y.destroy()}}function A(y){u.remove(y)}function x(){u.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:C,releaseShaderCache:A,programs:l,dispose:x}}function lv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,u){n.get(a)[o]=u}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function cv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,m,_,g,d){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:_,renderOrder:h.renderOrder,z:g,group:d},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=d),e++,p}function o(h,f,m,_,g,d){const p=a(h,f,m,_,g,d);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):t.push(p)}function u(h,f,m,_,g,d){const p=a(h,f,m,_,g,d);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||cv),i.length>1&&i.sort(f||tu),r.length>1&&r.sort(f||tu)}function l(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:u,finish:l,sort:c}}function uv(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new nu,n.set(i,[a])):r>=s.length?(a=new nu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function hv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new $e};break;case"SpotLight":t={position:new U,direction:new U,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function fv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let dv=0;function pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mv(n){const e=new hv,t=fv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,s=new nt,a=new nt;function o(c){let l=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,_=0,g=0,d=0,p=0,S=0,b=0,M=0,P=0,C=0,A=0;c.sort(pv);for(let y=0,v=c.length;y<v;y++){const T=c[y],L=T.color,N=T.intensity,k=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)l+=L.r*N,h+=L.g*N,f+=L.b*N;else if(T.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(T.sh.coefficients[V],N);A++}else if(T.isDirectionalLight){const V=e.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const X=T.shadow,F=t.get(T);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=T.shadow.matrix,S++}i.directional[m]=V,m++}else if(T.isSpotLight){const V=e.get(T);V.position.setFromMatrixPosition(T.matrixWorld),V.color.copy(L).multiplyScalar(N),V.distance=k,V.coneCos=Math.cos(T.angle),V.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),V.decay=T.decay,i.spot[g]=V;const X=T.shadow;if(T.map&&(i.spotLightMap[P]=T.map,P++,X.updateMatrices(T),T.castShadow&&C++),i.spotLightMatrix[g]=X.matrix,T.castShadow){const F=t.get(T);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=B,M++}g++}else if(T.isRectAreaLight){const V=e.get(T);V.color.copy(L).multiplyScalar(N),V.halfWidth.set(T.width*.5,0,0),V.halfHeight.set(0,T.height*.5,0),i.rectArea[d]=V,d++}else if(T.isPointLight){const V=e.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),V.distance=T.distance,V.decay=T.decay,T.castShadow){const X=T.shadow,F=t.get(T);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,F.shadowCameraNear=X.camera.near,F.shadowCameraFar=X.camera.far,i.pointShadow[_]=F,i.pointShadowMap[_]=B,i.pointShadowMatrix[_]=T.shadow.matrix,b++}i.point[_]=V,_++}else if(T.isHemisphereLight){const V=e.get(T);V.skyColor.copy(T.color).multiplyScalar(N),V.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[p]=V,p++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=f;const x=i.hash;(x.directionalLength!==m||x.pointLength!==_||x.spotLength!==g||x.rectAreaLength!==d||x.hemiLength!==p||x.numDirectionalShadows!==S||x.numPointShadows!==b||x.numSpotShadows!==M||x.numSpotMaps!==P||x.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=d,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+P-C,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,x.directionalLength=m,x.pointLength=_,x.spotLength=g,x.rectAreaLength=d,x.hemiLength=p,x.numDirectionalShadows=S,x.numPointShadows=b,x.numSpotShadows=M,x.numSpotMaps=P,x.numLightProbes=A,i.version=dv++)}function u(c,l){let h=0,f=0,m=0,_=0,g=0;const d=l.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const b=c[p];if(b.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),h++}else if(b.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),m++}else if(b.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),a.identity(),s.copy(b.matrixWorld),s.premultiply(d),a.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),f++}else if(b.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:o,setupView:u,state:i}}function iu(n){const e=new mv(n),t=[],i=[];function r(l){c.camera=l,t.length=0,i.length=0}function s(l){t.push(l)}function a(l){i.push(l)}function o(){e.setup(t)}function u(l){e.setupView(t,l)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function gv(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new iu(n),e.set(r,[o])):s>=a.length?(o=new iu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function xv(n,e,t){let i=new Pl;const r=new me,s=new me,a=new gt,o=new Hp({depthPacking:nd}),u=new Vp,c={},l=t.maxTextureSize,h={[ii]:Bt,[Bt]:ii,[zt]:zt},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new yt;_.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new _t(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yu;let p=this.type;this.render=function(C,A,x){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||C.length===0)return;const y=n.getRenderTarget(),v=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Qn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=p!==Dn&&this.type===Dn,k=p===Dn&&this.type!==Dn;for(let B=0,V=C.length;B<V;B++){const X=C[B],F=X.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const ne=F.getFrameExtents();if(r.multiply(ne),s.copy(F.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/ne.x),r.x=s.x*ne.x,F.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/ne.y),r.y=s.y*ne.y,F.mapSize.y=s.y)),F.map===null||N===!0||k===!0){const pe=this.type!==Dn?{minFilter:Yt,magFilter:Yt}:{};F.map!==null&&F.map.dispose(),F.map=new Ci(r.x,r.y,pe),F.map.texture.name=X.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const oe=F.getViewportCount();for(let pe=0;pe<oe;pe++){const xe=F.getViewport(pe);a.set(s.x*xe.x,s.y*xe.y,s.x*xe.z,s.y*xe.w),L.viewport(a),F.updateMatrices(X,pe),i=F.getFrustum(),M(A,x,F.camera,X,this.type)}F.isPointLightShadow!==!0&&this.type===Dn&&S(F,x),F.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(y,v,T)};function S(C,A){const x=e.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ci(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,x,f,g,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,x,m,g,null)}function b(C,A,x,y){let v=null;const T=x.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)v=T;else if(v=x.isPointLight===!0?u:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=v.uuid,N=A.uuid;let k=c[L];k===void 0&&(k={},c[L]=k);let B=k[N];B===void 0&&(B=v.clone(),k[N]=B,A.addEventListener("dispose",P)),v=B}if(v.visible=A.visible,v.wireframe=A.wireframe,y===Dn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:h[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,x.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const L=n.properties.get(v);L.light=x}return v}function M(C,A,x,y,v){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Dn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,C.matrixWorld);const N=e.update(C),k=C.material;if(Array.isArray(k)){const B=N.groups;for(let V=0,X=B.length;V<X;V++){const F=B[V],ne=k[F.materialIndex];if(ne&&ne.visible){const oe=b(C,ne,y,v);C.onBeforeShadow(n,C,A,x,N,oe,F),n.renderBufferDirect(x,null,N,oe,C,F),C.onAfterShadow(n,C,A,x,N,oe,F)}}}else if(k.visible){const B=b(C,k,y,v);C.onBeforeShadow(n,C,A,x,N,B,null),n.renderBufferDirect(x,null,N,B,C,null),C.onAfterShadow(n,C,A,x,N,B,null)}}const L=C.children;for(let N=0,k=L.length;N<k;N++)M(L[N],A,x,y,v)}function P(C){C.target.removeEventListener("dispose",P);for(const x in c){const y=c[x],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const Mv={[mo]:go,[_o]:Mo,[vo]:yo,[ur]:xo,[go]:mo,[Mo]:_o,[yo]:vo,[xo]:ur};function yv(n,e){function t(){let O=!1;const de=new gt;let ge=null;const we=new gt(0,0,0,0);return{setMask:function(ue){ge!==ue&&!O&&(n.colorMask(ue,ue,ue,ue),ge=ue)},setLocked:function(ue){O=ue},setClear:function(ue,te,Le,He,ot){ot===!0&&(ue*=He,te*=He,Le*=He),de.set(ue,te,Le,He),we.equals(de)===!1&&(n.clearColor(ue,te,Le,He),we.copy(de))},reset:function(){O=!1,ge=null,we.set(-1,0,0,0)}}}function i(){let O=!1,de=!1,ge=null,we=null,ue=null;return{setReversed:function(te){if(de!==te){const Le=e.get("EXT_clip_control");te?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),de=te;const He=ue;ue=null,this.setClear(He)}},getReversed:function(){return de},setTest:function(te){te?se(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(te){ge!==te&&!O&&(n.depthMask(te),ge=te)},setFunc:function(te){if(de&&(te=Mv[te]),we!==te){switch(te){case mo:n.depthFunc(n.NEVER);break;case go:n.depthFunc(n.ALWAYS);break;case _o:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case vo:n.depthFunc(n.EQUAL);break;case xo:n.depthFunc(n.GEQUAL);break;case Mo:n.depthFunc(n.GREATER);break;case yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=te}},setLocked:function(te){O=te},setClear:function(te){ue!==te&&(de&&(te=1-te),n.clearDepth(te),ue=te)},reset:function(){O=!1,ge=null,we=null,ue=null,de=!1}}}function r(){let O=!1,de=null,ge=null,we=null,ue=null,te=null,Le=null,He=null,ot=null;return{setTest:function(et){O||(et?se(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(et){de!==et&&!O&&(n.stencilMask(et),de=et)},setFunc:function(et,Tn,fn){(ge!==et||we!==Tn||ue!==fn)&&(n.stencilFunc(et,Tn,fn),ge=et,we=Tn,ue=fn)},setOp:function(et,Tn,fn){(te!==et||Le!==Tn||He!==fn)&&(n.stencilOp(et,Tn,fn),te=et,Le=Tn,He=fn)},setLocked:function(et){O=et},setClear:function(et){ot!==et&&(n.clearStencil(et),ot=et)},reset:function(){O=!1,de=null,ge=null,we=null,ue=null,te=null,Le=null,He=null,ot=null}}}const s=new t,a=new i,o=new r,u=new WeakMap,c=new WeakMap;let l={},h={},f=new WeakMap,m=[],_=null,g=!1,d=null,p=null,S=null,b=null,M=null,P=null,C=null,A=new $e(0,0,0),x=0,y=!1,v=null,T=null,L=null,N=null,k=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,X=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=X>=2);let ne=null,oe={};const pe=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),Ne=new gt().fromArray(pe),ke=new gt().fromArray(xe);function Ve(O,de,ge,we){const ue=new Uint8Array(4),te=n.createTexture();n.bindTexture(O,te),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<ge;Le++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(de+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return te}const Z={};Z[n.TEXTURE_2D]=Ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(ur),J(!1),W(Yl),se(n.CULL_FACE),ie(Qn);function se(O){l[O]!==!0&&(n.enable(O),l[O]=!0)}function Se(O){l[O]!==!1&&(n.disable(O),l[O]=!1)}function Te(O,de){return h[O]!==de?(n.bindFramebuffer(O,de),h[O]=de,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=de),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=de),!0):!1}function _e(O,de){let ge=m,we=!1;if(O){ge=f.get(de),ge===void 0&&(ge=[],f.set(de,ge));const ue=O.textures;if(ge.length!==ue.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Le=ue.length;te<Le;te++)ge[te]=n.COLOR_ATTACHMENT0+te;ge.length=ue.length,we=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,we=!0);we&&n.drawBuffers(ge)}function Be(O){return _!==O?(n.useProgram(O),_=O,!0):!1}const Ke={[xi]:n.FUNC_ADD,[Rf]:n.FUNC_SUBTRACT,[Cf]:n.FUNC_REVERSE_SUBTRACT};Ke[Pf]=n.MIN,Ke[Lf]=n.MAX;const D={[Df]:n.ZERO,[If]:n.ONE,[Uf]:n.SRC_COLOR,[fo]:n.SRC_ALPHA,[Bf]:n.SRC_ALPHA_SATURATE,[zf]:n.DST_COLOR,[Ff]:n.DST_ALPHA,[Nf]:n.ONE_MINUS_SRC_COLOR,[po]:n.ONE_MINUS_SRC_ALPHA,[kf]:n.ONE_MINUS_DST_COLOR,[Of]:n.ONE_MINUS_DST_ALPHA,[Hf]:n.CONSTANT_COLOR,[Vf]:n.ONE_MINUS_CONSTANT_COLOR,[Gf]:n.CONSTANT_ALPHA,[Wf]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(O,de,ge,we,ue,te,Le,He,ot,et){if(O===Qn){g===!0&&(Se(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),O!==wf){if(O!==d||et!==y){if((p!==xi||M!==xi)&&(n.blendEquation(n.FUNC_ADD),p=xi,M=xi),et)switch(O){case Ti:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cr:n.blendFunc(n.ONE,n.ONE);break;case ql:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,b=null,P=null,C=null,A.set(0,0,0),x=0,d=O,y=et}return}ue=ue||de,te=te||ge,Le=Le||we,(de!==p||ue!==M)&&(n.blendEquationSeparate(Ke[de],Ke[ue]),p=de,M=ue),(ge!==S||we!==b||te!==P||Le!==C)&&(n.blendFuncSeparate(D[ge],D[we],D[te],D[Le]),S=ge,b=we,P=te,C=Le),(He.equals(A)===!1||ot!==x)&&(n.blendColor(He.r,He.g,He.b,ot),A.copy(He),x=ot),d=O,y=!1}function Q(O,de){O.side===zt?Se(n.CULL_FACE):se(n.CULL_FACE);let ge=O.side===Bt;de&&(ge=!ge),J(ge),O.blending===Ti&&O.transparent===!1?ie(Qn):ie(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const we=O.stencilWrite;o.setTest(we),we&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(O){v!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),v=O)}function W(O){O!==Ef?(se(n.CULL_FACE),O!==T&&(O===Yl?n.cullFace(n.BACK):O===Tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),T=O}function re(O){O!==L&&(V&&n.lineWidth(O),L=O)}function ae(O,de,ge){O?(se(n.POLYGON_OFFSET_FILL),(N!==de||k!==ge)&&(n.polygonOffset(de,ge),N=de,k=ge)):Se(n.POLYGON_OFFSET_FILL)}function I(O){O?se(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function j(O){O===void 0&&(O=n.TEXTURE0+B-1),ne!==O&&(n.activeTexture(O),ne=O)}function le(O,de,ge){ge===void 0&&(ne===null?ge=n.TEXTURE0+B-1:ge=ne);let we=oe[ge];we===void 0&&(we={type:void 0,texture:void 0},oe[ge]=we),(we.type!==O||we.texture!==de)&&(ne!==ge&&(n.activeTexture(ge),ne=ge),n.bindTexture(O,de||Z[O]),we.type=O,we.texture=de)}function R(){const O=oe[ne];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(O){Ne.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ne.copy(O))}function Oe(O){ke.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ke.copy(O))}function De(O,de){let ge=c.get(de);ge===void 0&&(ge=new WeakMap,c.set(de,ge));let we=ge.get(O);we===void 0&&(we=n.getUniformBlockIndex(de,O.name),ge.set(O,we))}function Me(O,de){const we=c.get(de).get(O);u.get(de)!==we&&(n.uniformBlockBinding(de,we,O.__bindingPointIndex),u.set(de,we))}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},ne=null,oe={},h={},f=new WeakMap,m=[],_=null,g=!1,d=null,p=null,S=null,b=null,M=null,P=null,C=null,A=new $e(0,0,0),x=0,y=!1,v=null,T=null,L=null,N=null,k=null,Ne.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:Se,bindFramebuffer:Te,drawBuffers:_e,useProgram:Be,setBlending:ie,setMaterial:Q,setFlipSided:J,setCullFace:W,setLineWidth:re,setPolygonOffset:ae,setScissorTest:I,activeTexture:j,bindTexture:le,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:z,texImage2D:Pe,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:Me,texStorage2D:fe,texStorage3D:Re,texSubImage2D:$,texSubImage3D:ee,compressedTexSubImage2D:K,compressedTexSubImage3D:Ae,scissor:be,viewport:Oe,reset:Ge}}function Sv(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,l=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,E){return m?new OffscreenCanvas(R,E):ea("canvas")}function g(R,E,z){let $=1;const ee=le(R);if((ee.width>z||ee.height>z)&&($=z/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor($*ee.width),Ae=Math.floor($*ee.height);h===void 0&&(h=_(K,Ae));const fe=E?_(K,Ae):h;return fe.width=K,fe.height=Ae,fe.getContext("2d").drawImage(R,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+Ae+")."),fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function d(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,E,z,$,ee=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=E;if(E===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),E===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),E===n.RGBA){const Ae=ee?js:je.getTransfer($);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=Ae===st?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(R,E){let z;return R?E===null||E===Ri||E===Gr?z=n.DEPTH24_STENCIL8:E===cn?z=n.DEPTH32F_STENCIL8:E===Vr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===Gr?z=n.DEPTH_COMPONENT24:E===cn?z=n.DEPTH_COMPONENT32F:E===Vr&&(z=n.DEPTH_COMPONENT16),z}function P(R,E){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){const E=R.target;E.removeEventListener("dispose",C),x(E),E.isVideoTexture&&l.delete(E)}function A(R){const E=R.target;E.removeEventListener("dispose",A),v(E)}function x(R){const E=i.get(R);if(E.__webglInit===void 0)return;const z=R.source,$=f.get(z);if($){const ee=$[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(R),Object.keys($).length===0&&f.delete(z)}i.remove(R)}function y(R){const E=i.get(R);n.deleteTexture(E.__webglTexture);const z=R.source,$=f.get(z);delete $[E.__cacheKey],a.memory.textures--}function v(R){const E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let ee=0;ee<E.__webglFramebuffer[$].length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[$][ee]);else n.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)n.deleteFramebuffer(E.__webglFramebuffer[$]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const z=R.textures;for(let $=0,ee=z.length;$<ee;$++){const K=i.get(z[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(z[$])}i.remove(R)}let T=0;function L(){T=0}function N(){const R=T;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),T+=1,R}function k(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function B(R,E){const z=i.get(R);if(R.isVideoTexture&&I(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,R,E);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function V(R,E){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Z(z,R,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function X(R,E){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Z(z,R,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function F(R,E){const z=i.get(R);if(R.version>0&&z.__version!==R.version){se(z,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}const ne={[bo]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[Eo]:n.MIRRORED_REPEAT},oe={[Yt]:n.NEAREST,[ed]:n.NEAREST_MIPMAP_NEAREST,[ss]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[ba]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},pe={[rd]:n.NEVER,[ud]:n.ALWAYS,[sd]:n.LESS,[Du]:n.LEQUAL,[ad]:n.EQUAL,[cd]:n.GEQUAL,[od]:n.GREATER,[ld]:n.NOTEQUAL};function xe(R,E){if(E.type===cn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===vn||E.magFilter===ba||E.magFilter===ss||E.magFilter===Si||E.minFilter===vn||E.minFilter===ba||E.minFilter===ss||E.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ne[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ne[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ne[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,oe[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,oe[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yt||E.minFilter!==ss&&E.minFilter!==Si||E.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ne(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",C));const $=E.source;let ee=f.get($);ee===void 0&&(ee={},f.set($,ee));const K=k(E);if(K!==R.__cacheKey){ee[K]===void 0&&(ee[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[K].usedTimes++;const Ae=ee[R.__cacheKey];Ae!==void 0&&(ee[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&y(E)),R.__cacheKey=K,R.__webglTexture=ee[K].texture}return z}function ke(R,E,z){return Math.floor(Math.floor(R/z)/E)}function Ve(R,E,z,$){const K=R.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,$,E.data);else{K.sort((ce,be)=>ce.start-be.start);let Ae=0;for(let ce=1;ce<K.length;ce++){const be=K[Ae],Oe=K[ce],De=be.start+be.count,Me=ke(Oe.start,E.width,4),Ge=ke(be.start,E.width,4);Oe.start<=De+1&&Me===Ge&&ke(Oe.start+Oe.count-1,E.width,4)===Me?be.count=Math.max(be.count,Oe.start+Oe.count-be.start):(++Ae,K[Ae]=Oe)}K.length=Ae+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ce=0,be=K.length;ce<be;ce++){const Oe=K[ce],De=Math.floor(Oe.start/4),Me=Math.ceil(Oe.count/4),Ge=De%E.width,O=Math.floor(De/E.width),de=Me,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Ge,O,de,ge,z,$,E.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Z(R,E,z){let $=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=n.TEXTURE_3D);const ee=Ne(R,E),K=E.source;t.bindTexture($,R.__webglTexture,n.TEXTURE0+z);const Ae=i.get(K);if(K.version!==Ae.__version||ee===!0){t.activeTexture(n.TEXTURE0+z);const fe=je.getPrimaries(je.workingColorSpace),Re=E.colorSpace===Kn?null:je.getPrimaries(E.colorSpace),Pe=E.colorSpace===Kn||fe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=g(E.image,!1,r.maxTextureSize);ce=j(E,ce);const be=s.convert(E.format,E.colorSpace),Oe=s.convert(E.type);let De=b(E.internalFormat,be,Oe,E.colorSpace,E.isVideoTexture);xe($,E);let Me;const Ge=E.mipmaps,O=E.isVideoTexture!==!0,de=Ae.__version===void 0||ee===!0,ge=K.dataReady,we=P(E,ce);if(E.isDepthTexture)De=M(E.format===Xr,E.type),de&&(O?t.texStorage2D(n.TEXTURE_2D,1,De,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,be,Oe,null));else if(E.isDataTexture)if(Ge.length>0){O&&de&&t.texStorage2D(n.TEXTURE_2D,we,De,Ge[0].width,Ge[0].height);for(let ue=0,te=Ge.length;ue<te;ue++)Me=Ge[ue],O?ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,be,Oe,Me.data):t.texImage2D(n.TEXTURE_2D,ue,De,Me.width,Me.height,0,be,Oe,Me.data);E.generateMipmaps=!1}else O?(de&&t.texStorage2D(n.TEXTURE_2D,we,De,ce.width,ce.height),ge&&Ve(E,ce,be,Oe)):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,be,Oe,ce.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,De,Ge[0].width,Ge[0].height,ce.depth);for(let ue=0,te=Ge.length;ue<te;ue++)if(Me=Ge[ue],E.format!==en)if(be!==null)if(O){if(ge)if(E.layerUpdates.size>0){const Le=Uc(Me.width,Me.height,E.format,E.type);for(const He of E.layerUpdates){const ot=Me.data.subarray(He*Le/Me.data.BYTES_PER_ELEMENT,(He+1)*Le/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,He,Me.width,Me.height,1,be,ot)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,ce.depth,be,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,De,Me.width,Me.height,ce.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,ce.depth,be,Oe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,De,Me.width,Me.height,ce.depth,0,be,Oe,Me.data)}else{O&&de&&t.texStorage2D(n.TEXTURE_2D,we,De,Ge[0].width,Ge[0].height);for(let ue=0,te=Ge.length;ue<te;ue++)Me=Ge[ue],E.format!==en?be!==null?O?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,be,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,De,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,be,Oe,Me.data):t.texImage2D(n.TEXTURE_2D,ue,De,Me.width,Me.height,0,be,Oe,Me.data)}else if(E.isDataArrayTexture)if(O){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,De,ce.width,ce.height,ce.depth),ge)if(E.layerUpdates.size>0){const ue=Uc(ce.width,ce.height,E.format,E.type);for(const te of E.layerUpdates){const Le=ce.data.subarray(te*ue/ce.data.BYTES_PER_ELEMENT,(te+1)*ue/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,be,Oe,Le)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,Oe,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,be,Oe,ce.data);else if(E.isData3DTexture)O?(de&&t.texStorage3D(n.TEXTURE_3D,we,De,ce.width,ce.height,ce.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,Oe,ce.data)):t.texImage3D(n.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,be,Oe,ce.data);else if(E.isFramebufferTexture){if(de)if(O)t.texStorage2D(n.TEXTURE_2D,we,De,ce.width,ce.height);else{let ue=ce.width,te=ce.height;for(let Le=0;Le<we;Le++)t.texImage2D(n.TEXTURE_2D,Le,De,ue,te,0,be,Oe,null),ue>>=1,te>>=1}}else if(Ge.length>0){if(O&&de){const ue=le(Ge[0]);t.texStorage2D(n.TEXTURE_2D,we,De,ue.width,ue.height)}for(let ue=0,te=Ge.length;ue<te;ue++)Me=Ge[ue],O?ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,be,Oe,Me):t.texImage2D(n.TEXTURE_2D,ue,De,be,Oe,Me);E.generateMipmaps=!1}else if(O){if(de){const ue=le(ce);t.texStorage2D(n.TEXTURE_2D,we,De,ue.width,ue.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Oe,ce)}else t.texImage2D(n.TEXTURE_2D,0,De,be,Oe,ce);d(E)&&p($),Ae.__version=K.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function se(R,E,z){if(E.image.length!==6)return;const $=Ne(R,E),ee=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const K=i.get(ee);if(ee.version!==K.__version||$===!0){t.activeTexture(n.TEXTURE0+z);const Ae=je.getPrimaries(je.workingColorSpace),fe=E.colorSpace===Kn?null:je.getPrimaries(E.colorSpace),Re=E.colorSpace===Kn||Ae===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Pe=E.isCompressedTexture||E.image[0].isCompressedTexture,ce=E.image[0]&&E.image[0].isDataTexture,be=[];for(let te=0;te<6;te++)!Pe&&!ce?be[te]=g(E.image[te],!0,r.maxCubemapSize):be[te]=ce?E.image[te].image:E.image[te],be[te]=j(E,be[te]);const Oe=be[0],De=s.convert(E.format,E.colorSpace),Me=s.convert(E.type),Ge=b(E.internalFormat,De,Me,E.colorSpace),O=E.isVideoTexture!==!0,de=K.__version===void 0||$===!0,ge=ee.dataReady;let we=P(E,Oe);xe(n.TEXTURE_CUBE_MAP,E);let ue;if(Pe){O&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ge,Oe.width,Oe.height);for(let te=0;te<6;te++){ue=be[te].mipmaps;for(let Le=0;Le<ue.length;Le++){const He=ue[Le];E.format!==en?De!==null?O?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,He.width,He.height,De,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,Ge,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,He.width,He.height,De,Me,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,Ge,He.width,He.height,0,De,Me,He.data)}}}else{if(ue=E.mipmaps,O&&de){ue.length>0&&we++;const te=le(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ge,te.width,te.height)}for(let te=0;te<6;te++)if(ce){O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,be[te].width,be[te].height,De,Me,be[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,be[te].width,be[te].height,0,De,Me,be[te].data);for(let Le=0;Le<ue.length;Le++){const ot=ue[Le].image[te].image;O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,ot.width,ot.height,De,Me,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,Ge,ot.width,ot.height,0,De,Me,ot.data)}}else{O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,De,Me,be[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,De,Me,be[te]);for(let Le=0;Le<ue.length;Le++){const He=ue[Le];O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,De,Me,He.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,Ge,De,Me,He.image[te])}}}d(E)&&p(n.TEXTURE_CUBE_MAP),K.__version=ee.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Se(R,E,z,$,ee,K){const Ae=s.convert(z.format,z.colorSpace),fe=s.convert(z.type),Re=b(z.internalFormat,Ae,fe,z.colorSpace),Pe=i.get(E),ce=i.get(z);if(ce.__renderTarget=E,!Pe.__hasExternalTextures){const be=Math.max(1,E.width>>K),Oe=Math.max(1,E.height>>K);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,Re,be,Oe,E.depth,0,Ae,fe,null):t.texImage2D(ee,K,Re,be,Oe,0,Ae,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ae(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,ee,ce.__webglTexture,0,re(E)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,ee,ce.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(R,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){const $=E.depthTexture,ee=$&&$.isDepthTexture?$.type:null,K=M(E.stencilBuffer,ee),Ae=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=re(E);ae(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,R)}else{const $=E.textures;for(let ee=0;ee<$.length;ee++){const K=$[ee],Ae=s.convert(K.format,K.colorSpace),fe=s.convert(K.type),Re=b(K.internalFormat,Ae,fe,K.colorSpace),Pe=re(E);z&&ae(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Re,E.width,E.height):ae(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Re,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Re,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(E.depthTexture);$.__renderTarget=E,(!$.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);const ee=$.__webglTexture,K=re(E);if(E.depthTexture.format===Wr)ae(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(E.depthTexture.format===Xr)ae(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Be(R){const E=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){const ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=$}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const $=R.texture.mipmaps;$&&$.length>0?_e(E.__webglFramebuffer[0],R):_e(E.__webglFramebuffer,R)}else if(z){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=n.createRenderbuffer(),Te(E.__webglDepthbuffer[$],R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,K)}}else{const $=R.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Te(E.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(R,E,z){const $=i.get(R);E!==void 0&&Se($.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Be(R)}function D(R){const E=R.texture,z=i.get(R),$=i.get(E);R.addEventListener("dispose",A);const ee=R.textures,K=R.isWebGLCubeRenderTarget===!0,Ae=ee.length>1;if(Ae||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=E.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[fe]=[];for(let Re=0;Re<E.mipmaps.length;Re++)z.__webglFramebuffer[fe][Re]=n.createFramebuffer()}else z.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let fe=0;fe<E.mipmaps.length;fe++)z.__webglFramebuffer[fe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let fe=0,Re=ee.length;fe<Re;fe++){const Pe=i.get(ee[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ae(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){const Re=ee[fe];z.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[fe]);const Pe=s.convert(Re.format,Re.colorSpace),ce=s.convert(Re.type),be=b(Re.internalFormat,Pe,ce,Re.colorSpace,R.isXRRenderTarget===!0),Oe=re(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,be,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,z.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Te(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),xe(n.TEXTURE_CUBE_MAP,E);for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)Se(z.__webglFramebuffer[fe][Re],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re);else Se(z.__webglFramebuffer[fe],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);d(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,Re=ee.length;fe<Re;fe++){const Pe=ee[fe],ce=i.get(Pe);let be=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ce.__webglTexture),xe(be,Pe),Se(z.__webglFramebuffer,R,Pe,n.COLOR_ATTACHMENT0+fe,be,0),d(Pe)&&p(be)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,$.__webglTexture),xe(fe,E),E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)Se(z.__webglFramebuffer[Re],R,E,n.COLOR_ATTACHMENT0,fe,Re);else Se(z.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,fe,0);d(E)&&p(fe),t.unbindTexture()}R.depthBuffer&&Be(R)}function ie(R){const E=R.textures;for(let z=0,$=E.length;z<$;z++){const ee=E[z];if(d(ee)){const K=S(R),Ae=i.get(ee).__webglTexture;t.bindTexture(K,Ae),p(K),t.unbindTexture()}}}const Q=[],J=[];function W(R){if(R.samples>0){if(ae(R)===!1){const E=R.textures,z=R.width,$=R.height;let ee=n.COLOR_BUFFER_BIT;const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(R),fe=E.length>1;if(fe)for(let Pe=0;Pe<E.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const Re=R.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Pe=0;Pe<E.length;Pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);const ce=i.get(E[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,ee,n.NEAREST),u===!0&&(Q.length=0,J.length=0,Q.push(n.COLOR_ATTACHMENT0+Pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Q.push(K),J.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<E.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);const ce=i.get(E[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&u){const E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function re(R){return Math.min(r.maxSamples,R.samples)}function ae(R){const E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function I(R){const E=a.render.frame;l.get(R)!==E&&(l.set(R,E),R.update())}function j(R,E){const z=R.colorSpace,$=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==dr&&z!==Kn&&(je.getTransfer(z)===st?($!==en||ee!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=F,this.rebindTextures=Ke,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ae}function bv(n,e){function t(i,r=Kn){let s;const a=je.getTransfer(r);if(i===Sn)return n.UNSIGNED_BYTE;if(i===Ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Au)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eu)return n.BYTE;if(i===Tu)return n.SHORT;if(i===Vr)return n.UNSIGNED_SHORT;if(i===xl)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===cn)return n.FLOAT;if(i===ts)return n.HALF_FLOAT;if(i===Ru)return n.ALPHA;if(i===Cu)return n.RGB;if(i===en)return n.RGBA;if(i===Wr)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===Sl)return n.RED;if(i===bl)return n.RED_INTEGER;if(i===Pu)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Tl)return n.RGBA_INTEGER;if(i===Hs||i===Vs||i===Gs||i===Ws)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Hs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Hs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ws)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===To||i===Ao||i===wo||i===Ro)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===To)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ro)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Co||i===Po||i===Lo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Co||i===Po)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Do||i===Io||i===Uo||i===No||i===Fo||i===Oo||i===zo||i===ko||i===Bo||i===Ho||i===Vo||i===Go||i===Wo||i===Xo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Do)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Io)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===No)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ko)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ho)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Go)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Yo||i===qo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$o)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ko||i===Zo||i===Jo||i===jo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ko)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Av{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Yu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ri({vertexShader:Ev,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ga(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends vr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",u=1,c=null,l=null,h=null,f=null,m=null,_=null;const g=typeof XRWebGLBinding<"u",d=new Av,p={},S=t.getContextAttributes();let b=null,M=null;const P=[],C=[],A=new me;let x=null;const y=new $t;y.viewport=new gt;const v=new $t;v.viewport=new gt;const T=[y,v],L=new Yp;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=P[Z];return se===void 0&&(se=new Wa,P[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=P[Z];return se===void 0&&(se=new Wa,P[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=P[Z];return se===void 0&&(se=new Wa,P[Z]=se),se.getHandSpace()};function B(Z){const se=C.indexOf(Z.inputSource);if(se===-1)return;const Se=P[se];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,c||a),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",X);for(let Z=0;Z<P.length;Z++){const se=C[Z];se!==null&&(C[Z]=null,P[Z].disconnect(se))}N=null,k=null,d.reset();for(const Z in p)delete p[Z];e.setRenderTarget(b),m=null,f=null,h=null,r=null,M=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",V),r.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Te=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=S.stencil?Xr:Wr,Te=S.stencil?Gr:Ri);const Be={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Be),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ci(f.textureWidth,f.textureHeight,{format:en,type:Sn,depthTexture:new $u(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ci(m.framebufferWidth,m.framebufferHeight,{format:en,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function X(Z){for(let se=0;se<Z.removed.length;se++){const Se=Z.removed[se],Te=C.indexOf(Se);Te>=0&&(C[Te]=null,P[Te].disconnect(Se))}for(let se=0;se<Z.added.length;se++){const Se=Z.added[se];let Te=C.indexOf(Se);if(Te===-1){for(let Be=0;Be<P.length;Be++)if(Be>=C.length){C.push(Se),Te=Be;break}else if(C[Be]===null){C[Be]=Se,Te=Be;break}if(Te===-1)break}const _e=P[Te];_e&&_e.connect(Se)}}const F=new U,ne=new U;function oe(Z,se,Se){F.setFromMatrixPosition(se.matrixWorld),ne.setFromMatrixPosition(Se.matrixWorld);const Te=F.distanceTo(ne),_e=se.projectionMatrix.elements,Be=Se.projectionMatrix.elements,Ke=_e[14]/(_e[10]-1),D=_e[14]/(_e[10]+1),ie=(_e[9]+1)/_e[5],Q=(_e[9]-1)/_e[5],J=(_e[8]-1)/_e[0],W=(Be[8]+1)/Be[0],re=Ke*J,ae=Ke*W,I=Te/(-J+W),j=I*-J;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(j),Z.translateZ(I),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_e[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const le=Ke+I,R=D+I,E=re-j,z=ae+(Te-j),$=ie*D/R*le,ee=Q*D/R*le;Z.projectionMatrix.makePerspective(E,z,$,ee,le,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function pe(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let se=Z.near,Se=Z.far;d.texture!==null&&(d.depthNear>0&&(se=d.depthNear),d.depthFar>0&&(Se=d.depthFar)),L.near=v.near=y.near=se,L.far=v.far=y.far=Se,(N!==L.near||k!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,k=L.far),L.layers.mask=Z.layers.mask|6,y.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;const Te=Z.parent,_e=L.cameras;pe(L,Te);for(let Be=0;Be<_e.length;Be++)pe(_e[Be],Te);_e.length===2?oe(L,y,v):L.projectionMatrix.copy(y.projectionMatrix),xe(Z,L,Te)};function xe(Z,se,Se){Se===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=$r*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&m===null))return u},this.setFoveation=function(Z){u=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let Ne=null;function ke(Z,se){if(l=se.getViewerPose(c||a),_=se,l!==null){const Se=l.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let Te=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,Te=!0);for(let D=0;D<Se.length;D++){const ie=Se[D];let Q=null;if(m!==null)Q=m.getViewport(ie);else{const W=h.getViewSubImage(f,ie);Q=W.viewport,D===0&&(e.setRenderTargetTextures(M,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(M))}let J=T[D];J===void 0&&(J=new $t,J.layers.enable(D),J.viewport=new gt,T[D]=J),J.matrix.fromArray(ie.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ie.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Te===!0&&L.cameras.push(J)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();const D=h.getDepthInformation(Se[0]);D&&D.isValid&&D.texture&&d.init(D,r.renderState)}if(_e&&_e.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<Se.length;D++){const ie=Se[D].camera;if(ie){let Q=p[ie];Q||(Q=new Yu,p[ie]=Q);const J=h.getCameraImage(ie);Q.sourceTexture=J}}}}for(let Se=0;Se<P.length;Se++){const Te=C[Se],_e=P[Se];Te!==null&&_e!==void 0&&_e.update(Te,se,c||a)}Ne&&Ne(Z,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),_=null}const Ve=new sh;Ve.setAnimationLoop(ke),this.setAnimationLoop=function(Z){Ne=Z},this.dispose=function(){}}}const pi=new bn,Rv=new nt;function Cv(n,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,zu(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,S,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),h(d,p)):p.isMeshPhongMaterial?(s(d,p),l(d,p)):p.isMeshStandardMaterial?(s(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,M)):p.isMeshMatcapMaterial?(s(d,p),_(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),g(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?u(d,p,S,b):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Bt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Bt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const S=e.get(p),b=S.envMap,M=S.envMapRotation;b&&(d.envMap.value=b,pi.copy(M),pi.x*=-1,pi.y*=-1,pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),d.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(pi)),d.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function u(d,p,S,b){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*S,d.scale.value=b*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,S){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function g(d,p){const S=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Pv(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(S,b){const M=b.program;i.uniformBlockBinding(S,M)}function c(S,b){let M=r[S.id];M===void 0&&(_(S),M=l(S),r[S.id]=M,S.addEventListener("dispose",d));const P=b.program;i.updateUBOMapping(S,P);const C=e.render.frame;s[S.id]!==C&&(f(S),s[S.id]=C)}function l(S){const b=h();S.__bindingPointIndex=b;const M=n.createBuffer(),P=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=r[S.id],M=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,A=M.length;C<A;C++){const x=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,v=x.length;y<v;y++){const T=x[y];if(m(T,C,y,P)===!0){const L=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let k=0;for(let B=0;B<N.length;B++){const V=N[B],X=g(V);typeof V=="number"||typeof V=="boolean"?(T.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,L+k,T.__data)):V.isMatrix3?(T.__data[0]=V.elements[0],T.__data[1]=V.elements[1],T.__data[2]=V.elements[2],T.__data[3]=0,T.__data[4]=V.elements[3],T.__data[5]=V.elements[4],T.__data[6]=V.elements[5],T.__data[7]=0,T.__data[8]=V.elements[6],T.__data[9]=V.elements[7],T.__data[10]=V.elements[8],T.__data[11]=0):(V.toArray(T.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,b,M,P){const C=S.value,A=b+"_"+M;if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:P[A]=C.clone(),!0;{const x=P[A];if(typeof C=="number"||typeof C=="boolean"){if(x!==C)return P[A]=C,!0}else if(x.equals(C)===!1)return x.copy(C),!0}return!1}function _(S){const b=S.uniforms;let M=0;const P=16;for(let A=0,x=b.length;A<x;A++){const y=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,T=y.length;v<T;v++){const L=y[v],N=Array.isArray(L.value)?L.value:[L.value];for(let k=0,B=N.length;k<B;k++){const V=N[k],X=g(V),F=M%P,ne=F%X.boundary,oe=F+ne;M+=ne,oe!==0&&P-oe<X.storage&&(M+=P-oe),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=X.storage}}}const C=M%P;return C>0&&(M+=P-C),S.__size=M,S.__cache={},this}function g(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function d(S){const b=S.target;b.removeEventListener("dispose",d);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(const S in r)n.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:u,update:c,dispose:p}}class uh{constructor(e={}){const{canvas:t=Rd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),g=new Int32Array(4);let d=null,p=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let P=!1;this._outputColorSpace=Xt;let C=0,A=0,x=null,y=-1,v=null;const T=new gt,L=new gt;let N=null;const k=new $e(0);let B=0,V=t.width,X=t.height,F=1,ne=null,oe=null;const pe=new gt(0,0,V,X),xe=new gt(0,0,V,X);let Ne=!1;const ke=new Pl;let Ve=!1,Z=!1;const se=new nt,Se=new U,Te=new gt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Ke(){return x===null?F:1}let D=i;function ie(w,H){return t.getContext(w,H)}try{const w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vl}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){const H="webgl2";if(D=ie(H,w),D===null)throw ie(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,J,W,re,ae,I,j,le,R,E,z,$,ee,K,Ae,fe,Re,Pe,ce,be,Oe,De,Me,Ge;function O(){Q=new Hg(D),Q.init(),De=new bv(D,Q),J=new Ug(D,Q,e,De),W=new yv(D,Q),J.reversedDepthBuffer&&f&&W.buffers.depth.setReversed(!0),re=new Wg(D),ae=new lv,I=new Sv(D,Q,W,ae,J,De,re),j=new Fg(M),le=new Bg(M),R=new Zp(D),Me=new Dg(D,R),E=new Vg(D,R,re,Me),z=new $g(D,E,R,re),ce=new Xg(D,J,I),fe=new Ng(ae),$=new ov(M,j,le,Q,J,Me,fe),ee=new Cv(M,ae),K=new uv,Ae=new gv(Q),Pe=new Lg(M,j,le,W,z,m,u),Re=new xv(M,z,J),Ge=new Pv(D,re,J,W),be=new Ig(D,Q,re),Oe=new Gg(D,Q,re),re.programs=$.programs,M.capabilities=J,M.extensions=Q,M.properties=ae,M.renderLists=K,M.shadowMap=Re,M.state=W,M.info=re}O();const de=new wv(M,D);this.xr=de,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(w){w!==void 0&&(F=w,this.setSize(V,X,!1))},this.getSize=function(w){return w.set(V,X)},this.setSize=function(w,H,Y=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,X=H,t.width=Math.floor(w*F),t.height=Math.floor(H*F),Y===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(V*F,X*F).floor()},this.setDrawingBufferSize=function(w,H,Y){V=w,X=H,F=Y,t.width=Math.floor(w*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(pe)},this.setViewport=function(w,H,Y,q){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,H,Y,q),W.viewport(T.copy(pe).multiplyScalar(F).round())},this.getScissor=function(w){return w.copy(xe)},this.setScissor=function(w,H,Y,q){w.isVector4?xe.set(w.x,w.y,w.z,w.w):xe.set(w,H,Y,q),W.scissor(L.copy(xe).multiplyScalar(F).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(w){W.setScissorTest(Ne=w)},this.setOpaqueSort=function(w){ne=w},this.setTransparentSort=function(w){oe=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,Y=!0){let q=0;if(w){let G=!1;if(x!==null){const he=x.texture.format;G=he===Tl||he===El||he===bl}if(G){const he=x.texture.type,ye=he===Sn||he===Ri||he===Vr||he===Gr||he===Ml||he===yl,Ce=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Fe=Ce.r,ze=Ce.g,Ie=Ce.b;ye?(_[0]=Fe,_[1]=ze,_[2]=Ie,_[3]=Ee,D.clearBufferuiv(D.COLOR,0,_)):(g[0]=Fe,g[1]=ze,g[2]=Ie,g[3]=Ee,D.clearBufferiv(D.COLOR,0,g))}else q|=D.COLOR_BUFFER_BIT}H&&(q|=D.DEPTH_BUFFER_BIT),Y&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Pe.dispose(),K.dispose(),Ae.dispose(),ae.dispose(),j.dispose(),le.dispose(),z.dispose(),Me.dispose(),Ge.dispose(),$.dispose(),de.dispose(),de.removeEventListener("sessionstart",fn),de.removeEventListener("sessionend",Hl),oi.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=re.autoReset,H=Re.enabled,Y=Re.autoUpdate,q=Re.needsUpdate,G=Re.type;O(),re.autoReset=w,Re.enabled=H,Re.autoUpdate=Y,Re.needsUpdate=q,Re.type=G}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function te(w){const H=w.target;H.removeEventListener("dispose",te),Le(H)}function Le(w){He(w),ae.remove(w)}function He(w){const H=ae.get(w).programs;H!==void 0&&(H.forEach(function(Y){$.releaseProgram(Y)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Y,q,G,he){H===null&&(H=_e);const ye=G.isMesh&&G.matrixWorld.determinant()<0,Ce=Ah(w,H,Y,q,G);W.setMaterial(q,ye);let Ee=Y.index,Fe=1;if(q.wireframe===!0){if(Ee=E.getWireframeAttribute(Y),Ee===void 0)return;Fe=2}const ze=Y.drawRange,Ie=Y.attributes.position;let qe=ze.start*Fe,rt=(ze.start+ze.count)*Fe;he!==null&&(qe=Math.max(qe,he.start*Fe),rt=Math.min(rt,(he.start+he.count)*Fe)),Ee!==null?(qe=Math.max(qe,0),rt=Math.min(rt,Ee.count)):Ie!=null&&(qe=Math.max(qe,0),rt=Math.min(rt,Ie.count));const pt=rt-qe;if(pt<0||pt===1/0)return;Me.setup(G,q,Ce,Y,Ee);let lt,at=be;if(Ee!==null&&(lt=R.get(Ee),at=Oe,at.setIndex(lt)),G.isMesh)q.wireframe===!0?(W.setLineWidth(q.wireframeLinewidth*Ke()),at.setMode(D.LINES)):at.setMode(D.TRIANGLES);else if(G.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),W.setLineWidth(Ue*Ke()),G.isLineSegments?at.setMode(D.LINES):G.isLineLoop?at.setMode(D.LINE_LOOP):at.setMode(D.LINE_STRIP)}else G.isPoints?at.setMode(D.POINTS):G.isSprite&&at.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))at.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ue=G._multiDrawStarts,ut=G._multiDrawCounts,Je=G._multiDrawCount,Ht=Ee?R.get(Ee).bytesPerElement:1,Ui=ae.get(q).currentProgram.getUniforms();for(let Vt=0;Vt<Je;Vt++)Ui.setValue(D,"_gl_DrawID",Vt),at.render(Ue[Vt]/Ht,ut[Vt])}else if(G.isInstancedMesh)at.renderInstances(qe,pt,G.count);else if(Y.isInstancedBufferGeometry){const Ue=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ut=Math.min(Y.instanceCount,Ue);at.renderInstances(qe,pt,ut)}else at.render(qe,pt)};function ot(w,H,Y){w.transparent===!0&&w.side===zt&&w.forceSinglePass===!1?(w.side=Bt,w.needsUpdate=!0,rs(w,H,Y),w.side=ii,w.needsUpdate=!0,rs(w,H,Y),w.side=zt):rs(w,H,Y)}this.compile=function(w,H,Y=null){Y===null&&(Y=w),p=Ae.get(Y),p.init(H),b.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),w!==Y&&w.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const q=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const he=G.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){const Ce=he[ye];ot(Ce,Y,G),q.add(Ce)}else ot(he,Y,G),q.add(he)}),p=b.pop(),q},this.compileAsync=function(w,H,Y=null){const q=this.compile(w,H,Y);return new Promise(G=>{function he(){if(q.forEach(function(ye){ae.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){G(w);return}setTimeout(he,10)}Q.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let et=null;function Tn(w){et&&et(w)}function fn(){oi.stop()}function Hl(){oi.start()}const oi=new sh;oi.setAnimationLoop(Tn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(w){et=w,de.setAnimationLoop(w),w===null?oi.stop():oi.start()},de.addEventListener("sessionstart",fn),de.addEventListener("sessionend",Hl),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(H),H=de.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,H,x),p=Ae.get(w,b.length),p.init(H),b.push(p),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ke.setFromProjectionMatrix(se,xn,H.reversedDepth),Z=this.localClippingEnabled,Ve=fe.init(this.clippingPlanes,Z),d=K.get(w,S.length),d.init(),S.push(d),de.enabled===!0&&de.isPresenting===!0){const he=M.xr.getDepthSensingMesh();he!==null&&ya(he,H,-1/0,M.sortObjects)}ya(w,H,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(ne,oe),Be=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Be&&Pe.addToRenderList(d,w),this.info.render.frame++,Ve===!0&&fe.beginShadows();const Y=p.state.shadowsArray;Re.render(Y,w,H),Ve===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=d.opaque,G=d.transmissive;if(p.setupLights(),H.isArrayCamera){const he=H.cameras;if(G.length>0)for(let ye=0,Ce=he.length;ye<Ce;ye++){const Ee=he[ye];Gl(q,G,w,Ee)}Be&&Pe.render(w);for(let ye=0,Ce=he.length;ye<Ce;ye++){const Ee=he[ye];Vl(d,w,Ee,Ee.viewport)}}else G.length>0&&Gl(q,G,w,H),Be&&Pe.render(w),Vl(d,w,H);x!==null&&A===0&&(I.updateMultisampleRenderTarget(x),I.updateRenderTargetMipmap(x)),w.isScene===!0&&w.onAfterRender(M,w,H),Me.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],Ve===!0&&fe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function ya(w,H,Y,q){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ke.intersectsSprite(w)){q&&Te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(se);const ye=z.update(w),Ce=w.material;Ce.visible&&d.push(w,ye,Ce,Y,Te.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ke.intersectsObject(w))){const ye=z.update(w),Ce=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Te.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Te.copy(ye.boundingSphere.center)),Te.applyMatrix4(w.matrixWorld).applyMatrix4(se)),Array.isArray(Ce)){const Ee=ye.groups;for(let Fe=0,ze=Ee.length;Fe<ze;Fe++){const Ie=Ee[Fe],qe=Ce[Ie.materialIndex];qe&&qe.visible&&d.push(w,ye,qe,Y,Te.z,Ie)}}else Ce.visible&&d.push(w,ye,Ce,Y,Te.z,null)}}const he=w.children;for(let ye=0,Ce=he.length;ye<Ce;ye++)ya(he[ye],H,Y,q)}function Vl(w,H,Y,q){const G=w.opaque,he=w.transmissive,ye=w.transparent;p.setupLightsView(Y),Ve===!0&&fe.setGlobalState(M.clippingPlanes,Y),q&&W.viewport(T.copy(q)),G.length>0&&is(G,H,Y),he.length>0&&is(he,H,Y),ye.length>0&&is(ye,H,Y),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Gl(w,H,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Ci(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ts:Sn,minFilter:Si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const he=p.state.transmissionRenderTarget[q.id],ye=q.viewport||T;he.setSize(ye.z*M.transmissionResolutionScale,ye.w*M.transmissionResolutionScale);const Ce=M.getRenderTarget(),Ee=M.getActiveCubeFace(),Fe=M.getActiveMipmapLevel();M.setRenderTarget(he),M.getClearColor(k),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear(),Be&&Pe.render(Y);const ze=M.toneMapping;M.toneMapping=ei;const Ie=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Ve===!0&&fe.setGlobalState(M.clippingPlanes,q),is(w,Y,q),I.updateMultisampleRenderTarget(he),I.updateRenderTargetMipmap(he),Q.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let rt=0,pt=H.length;rt<pt;rt++){const lt=H[rt],at=lt.object,Ue=lt.geometry,ut=lt.material,Je=lt.group;if(ut.side===zt&&at.layers.test(q.layers)){const Ht=ut.side;ut.side=Bt,ut.needsUpdate=!0,Wl(at,Y,q,Ue,ut,Je),ut.side=Ht,ut.needsUpdate=!0,qe=!0}}qe===!0&&(I.updateMultisampleRenderTarget(he),I.updateRenderTargetMipmap(he))}M.setRenderTarget(Ce,Ee,Fe),M.setClearColor(k,B),Ie!==void 0&&(q.viewport=Ie),M.toneMapping=ze}function is(w,H,Y){const q=H.isScene===!0?H.overrideMaterial:null;for(let G=0,he=w.length;G<he;G++){const ye=w[G],Ce=ye.object,Ee=ye.geometry,Fe=ye.group;let ze=ye.material;ze.allowOverride===!0&&q!==null&&(ze=q),Ce.layers.test(Y.layers)&&Wl(Ce,H,Y,Ee,ze,Fe)}}function Wl(w,H,Y,q,G,he){w.onBeforeRender(M,H,Y,q,G,he),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(M,H,Y,q,w,he),G.transparent===!0&&G.side===zt&&G.forceSinglePass===!1?(G.side=Bt,G.needsUpdate=!0,M.renderBufferDirect(Y,H,q,G,w,he),G.side=ii,G.needsUpdate=!0,M.renderBufferDirect(Y,H,q,G,w,he),G.side=zt):M.renderBufferDirect(Y,H,q,G,w,he),w.onAfterRender(M,H,Y,q,G,he)}function rs(w,H,Y){H.isScene!==!0&&(H=_e);const q=ae.get(w),G=p.state.lights,he=p.state.shadowsArray,ye=G.state.version,Ce=$.getParameters(w,G.state,he,H,Y),Ee=$.getProgramCacheKey(Ce);let Fe=q.programs;q.environment=w.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(w.isMeshStandardMaterial?le:j).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Fe===void 0&&(w.addEventListener("dispose",te),Fe=new Map,q.programs=Fe);let ze=Fe.get(Ee);if(ze!==void 0){if(q.currentProgram===ze&&q.lightsStateVersion===ye)return $l(w,Ce),ze}else Ce.uniforms=$.getUniforms(w),w.onBeforeCompile(Ce,M),ze=$.acquireProgram(Ce,Ee),Fe.set(Ee,ze),q.uniforms=Ce.uniforms;const Ie=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=fe.uniform),$l(w,Ce),q.needsLights=Rh(w),q.lightsStateVersion=ye,q.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.lightProbe.value=G.state.probe,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.directionalShadowMap.value=G.state.directionalShadowMap,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotShadowMap.value=G.state.spotShadowMap,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMap.value=G.state.pointShadowMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=ze,q.uniformsList=null,ze}function Xl(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=$s.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function $l(w,H){const Y=ae.get(w);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Ah(w,H,Y,q,G){H.isScene!==!0&&(H=_e),I.resetTextureUnits();const he=H.fog,ye=q.isMeshStandardMaterial?H.environment:null,Ce=x===null?M.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:dr,Ee=(q.isMeshStandardMaterial?le:j).get(q.envMap||ye),Fe=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ze=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!Y.morphAttributes.position,qe=!!Y.morphAttributes.normal,rt=!!Y.morphAttributes.color;let pt=ei;q.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(pt=M.toneMapping);const lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,at=lt!==void 0?lt.length:0,Ue=ae.get(q),ut=p.state.lights;if(Ve===!0&&(Z===!0||w!==v)){const Dt=w===v&&q.id===y;fe.setState(q,w,Dt)}let Je=!1;q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ut.state.version||Ue.outputColorSpace!==Ce||G.isBatchedMesh&&Ue.batching===!1||!G.isBatchedMesh&&Ue.batching===!0||G.isBatchedMesh&&Ue.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ue.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ue.instancing===!1||!G.isInstancedMesh&&Ue.instancing===!0||G.isSkinnedMesh&&Ue.skinning===!1||!G.isSkinnedMesh&&Ue.skinning===!0||G.isInstancedMesh&&Ue.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ue.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ue.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ue.instancingMorph===!1&&G.morphTexture!==null||Ue.envMap!==Ee||q.fog===!0&&Ue.fog!==he||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==fe.numPlanes||Ue.numIntersection!==fe.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==ze||Ue.morphTargets!==Ie||Ue.morphNormals!==qe||Ue.morphColors!==rt||Ue.toneMapping!==pt||Ue.morphTargetsCount!==at)&&(Je=!0):(Je=!0,Ue.__version=q.version);let Ht=Ue.currentProgram;Je===!0&&(Ht=rs(q,H,G));let Ui=!1,Vt=!1,Sr=!1;const ht=Ht.getUniforms(),Kt=Ue.uniforms;if(W.useProgram(Ht.program)&&(Ui=!0,Vt=!0,Sr=!0),q.id!==y&&(y=q.id,Vt=!0),Ui||v!==w){W.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ht.setValue(D,"projectionMatrix",w.projectionMatrix),ht.setValue(D,"viewMatrix",w.matrixWorldInverse);const Ft=ht.map.cameraPosition;Ft!==void 0&&Ft.setValue(D,Se.setFromMatrixPosition(w.matrixWorld)),J.logarithmicDepthBuffer&&ht.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ht.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Vt=!0,Sr=!0)}if(G.isSkinnedMesh){ht.setOptional(D,G,"bindMatrix"),ht.setOptional(D,G,"bindMatrixInverse");const Dt=G.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ht.setValue(D,"boneTexture",Dt.boneTexture,I))}G.isBatchedMesh&&(ht.setOptional(D,G,"batchingTexture"),ht.setValue(D,"batchingTexture",G._matricesTexture,I),ht.setOptional(D,G,"batchingIdTexture"),ht.setValue(D,"batchingIdTexture",G._indirectTexture,I),ht.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&ht.setValue(D,"batchingColorTexture",G._colorsTexture,I));const Zt=Y.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ce.update(G,Y,Ht),(Vt||Ue.receiveShadow!==G.receiveShadow)&&(Ue.receiveShadow=G.receiveShadow,ht.setValue(D,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Kt.envMap.value=Ee,Kt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(Kt.envMapIntensity.value=H.environmentIntensity),Vt&&(ht.setValue(D,"toneMappingExposure",M.toneMappingExposure),Ue.needsLights&&wh(Kt,Sr),he&&q.fog===!0&&ee.refreshFogUniforms(Kt,he),ee.refreshMaterialUniforms(Kt,q,F,X,p.state.transmissionRenderTarget[w.id]),$s.upload(D,Xl(Ue),Kt,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($s.upload(D,Xl(Ue),Kt,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ht.setValue(D,"center",G.center),ht.setValue(D,"modelViewMatrix",G.modelViewMatrix),ht.setValue(D,"normalMatrix",G.normalMatrix),ht.setValue(D,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Dt=q.uniformsGroups;for(let Ft=0,Sa=Dt.length;Ft<Sa;Ft++){const li=Dt[Ft];Ge.update(li,Ht),Ge.bind(li,Ht)}}return Ht}function wh(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Rh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(w,H,Y){const q=ae.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ae.get(w.texture).__webglTexture=H,ae.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){const Y=ae.get(w);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const Ch=D.createFramebuffer();this.setRenderTarget=function(w,H=0,Y=0){x=w,C=H,A=Y;let q=!0,G=null,he=!1,ye=!1;if(w){const Ee=ae.get(w);if(Ee.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Ee.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Ee.__hasExternalTextures)I.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(Ee.__boundDepthTexture!==Ie){if(Ie!==null&&ae.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}const Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ye=!0);const ze=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[H])?G=ze[H][Y]:G=ze[H],he=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?G=ae.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?G=ze[Y]:G=ze,T.copy(w.viewport),L.copy(w.scissor),N=w.scissorTest}else T.copy(pe).multiplyScalar(F).floor(),L.copy(xe).multiplyScalar(F).floor(),N=Ne;if(Y!==0&&(G=Ch),W.bindFramebuffer(D.FRAMEBUFFER,G)&&q&&W.drawBuffers(w,G),W.viewport(T),W.scissor(L),W.setScissorTest(N),he){const Ee=ae.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,Y)}else if(ye){const Ee=H;for(let Fe=0;Fe<w.textures.length;Fe++){const ze=ae.get(w.textures[Fe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Fe,ze.__webglTexture,Y,Ee)}}else if(w!==null&&Y!==0){const Ee=ae.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,Y)}y=-1},this.readRenderTargetPixels=function(w,H,Y,q,G,he,ye,Ce=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){W.bindFramebuffer(D.FRAMEBUFFER,Ee);try{const Fe=w.textures[Ce],ze=Fe.format,Ie=Fe.type;if(!J.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-q&&Y>=0&&Y<=w.height-G&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(H,Y,q,G,De.convert(ze),De.convert(Ie),he))}finally{const Fe=x!==null?ae.get(x).__webglFramebuffer:null;W.bindFramebuffer(D.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(w,H,Y,q,G,he,ye,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee)if(H>=0&&H<=w.width-q&&Y>=0&&Y<=w.height-G){W.bindFramebuffer(D.FRAMEBUFFER,Ee);const Fe=w.textures[Ce],ze=Fe.format,Ie=Fe.type;if(!J.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(H,Y,q,G,De.convert(ze),De.convert(Ie),0);const rt=x!==null?ae.get(x).__webglFramebuffer:null;W.bindFramebuffer(D.FRAMEBUFFER,rt);const pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Cd(D,pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.deleteBuffer(qe),D.deleteSync(pt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,Y=0){const q=Math.pow(2,-Y),G=Math.floor(w.image.width*q),he=Math.floor(w.image.height*q),ye=H!==null?H.x:0,Ce=H!==null?H.y:0;I.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,ye,Ce,G,he),W.unbindTexture()};const Ph=D.createFramebuffer(),Lh=D.createFramebuffer();this.copyTextureToTexture=function(w,H,Y=null,q=null,G=0,he=null){he===null&&(G!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=G,G=0):he=0);let ye,Ce,Ee,Fe,ze,Ie,qe,rt,pt;const lt=w.isCompressedTexture?w.mipmaps[he]:w.image;if(Y!==null)ye=Y.max.x-Y.min.x,Ce=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Fe=Y.min.x,ze=Y.min.y,Ie=Y.isBox3?Y.min.z:0;else{const Zt=Math.pow(2,-G);ye=Math.floor(lt.width*Zt),Ce=Math.floor(lt.height*Zt),w.isDataArrayTexture?Ee=lt.depth:w.isData3DTexture?Ee=Math.floor(lt.depth*Zt):Ee=1,Fe=0,ze=0,Ie=0}q!==null?(qe=q.x,rt=q.y,pt=q.z):(qe=0,rt=0,pt=0);const at=De.convert(H.format),Ue=De.convert(H.type);let ut;H.isData3DTexture?(I.setTexture3D(H,0),ut=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),ut=D.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),ut=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const Je=D.getParameter(D.UNPACK_ROW_LENGTH),Ht=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ui=D.getParameter(D.UNPACK_SKIP_PIXELS),Vt=D.getParameter(D.UNPACK_SKIP_ROWS),Sr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fe),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ie);const ht=w.isDataArrayTexture||w.isData3DTexture,Kt=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){const Zt=ae.get(w),Dt=ae.get(H),Ft=ae.get(Zt.__renderTarget),Sa=ae.get(Dt.__renderTarget);W.bindFramebuffer(D.READ_FRAMEBUFFER,Ft.__webglFramebuffer),W.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sa.__webglFramebuffer);for(let li=0;li<Ee;li++)ht&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.get(w).__webglTexture,G,Ie+li),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.get(H).__webglTexture,he,pt+li)),D.blitFramebuffer(Fe,ze,ye,Ce,qe,rt,ye,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);W.bindFramebuffer(D.READ_FRAMEBUFFER,null),W.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||ae.has(w)){const Zt=ae.get(w),Dt=ae.get(H);W.bindFramebuffer(D.READ_FRAMEBUFFER,Ph),W.bindFramebuffer(D.DRAW_FRAMEBUFFER,Lh);for(let Ft=0;Ft<Ee;Ft++)ht?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zt.__webglTexture,G,Ie+Ft):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zt.__webglTexture,G),Kt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,he,pt+Ft):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,he),G!==0?D.blitFramebuffer(Fe,ze,ye,Ce,qe,rt,ye,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):Kt?D.copyTexSubImage3D(ut,he,qe,rt,pt+Ft,Fe,ze,ye,Ce):D.copyTexSubImage2D(ut,he,qe,rt,Fe,ze,ye,Ce);W.bindFramebuffer(D.READ_FRAMEBUFFER,null),W.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Kt?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(ut,he,qe,rt,pt,ye,Ce,Ee,at,Ue,lt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(ut,he,qe,rt,pt,ye,Ce,Ee,at,lt.data):D.texSubImage3D(ut,he,qe,rt,pt,ye,Ce,Ee,at,Ue,lt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,qe,rt,ye,Ce,at,Ue,lt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,qe,rt,lt.width,lt.height,at,lt.data):D.texSubImage2D(D.TEXTURE_2D,he,qe,rt,ye,Ce,at,Ue,lt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Je),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ht),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Sr),he===0&&H.generateMipmaps&&D.generateMipmap(ut),W.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),W.unbindTexture()},this.resetState=function(){C=0,A=0,x=null,W.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}function Lv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,u=new yt;let c=0;for(let l=0;l<n.length;++l){const h=n[l];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m])}if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,m,l),c+=m}}if(t){let l=0;const h=[];for(let f=0;f<n.length;++f){const m=n[f].index;for(let _=0;_<m.count;++_)h.push(m.getX(_)+l);l+=n[f].attributes.position.count}u.setIndex(h)}for(const l in s){const h=ru(s[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;u.setAttribute(l,h)}for(const l in a){const h=a[l][0].length;if(h===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[l]=[];for(let f=0;f<h;++f){const m=[];for(let g=0;g<a[l].length;++g)m.push(a[l][g][f]);const _=ru(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;u.morphAttributes[l].push(_)}}return u}function ru(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const l=n[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=l.gpuType),r!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}const a=new e(s),o=new wt(a,t,i);let u=0;for(let c=0;c<n.length;++c){const l=n[c];if(l.isInterleavedBufferAttribute){const h=u/t;for(let f=0,m=l.count;f<m;f++)for(let _=0;_<t;_++){const g=l.getComponent(f,_);o.setComponent(f+h,_,g)}}else a.set(l.array,u);u+=l.count*t}return r!==void 0&&(o.gpuType=r),o}const Ys=Math.PI,Ln=2*Ys,ro=new Map,so=new Map;function tn(n,e=.72,t=.27,i=0){const r=[n,e,t,i].join();return ro.has(r)||ro.set(r,new ih({color:n,metalness:e,roughness:t,emissive:n,emissiveIntensity:i})),ro.get(r)}const In=tn(11845582,.91,.24),Xn=tn(15199730,.95,.18),Ot=tn(6910592,.92,.31),vt=tn(2699065,.78,.265),Gn=tn(1448227,.48,.32),mt=tn(329227,.38,.43),$n=tn(14979125,.78,.26),vi=tn(14869478,.36,.23);function hh(n,e){const r=new Float32Array(524288);for(let u=0;u<256;u++)for(let c=0;c<512;c++){const l=c/512,h=u/256,f=(c+u*512)*4;let m=.035+.18*h+.37*Math.pow(h,6);h>.53&&h<.89&&(l>.045&&l<.11||l>.47&&l<.61||l>.765&&l<.81)&&(m=3.5),h>.73&&h<.82&&l>.15&&l<.38&&(m=5),h>.3&&h<.47&&(l>.8||l<.21)&&(m=1.7),h>.44&&h<.5&&l>.28&&l<.74&&(m=1.8),h>.89&&(m=1.12),h<.15&&(m=.07),r.set([m*.92,m*.98,m*1.12,1],f)}const s=new Gu(r,512,256,en,cn);s.mapping=Js,s.needsUpdate=!0;const a=new sl(e);n.environment=a.fromEquirectangular(s).texture,s.dispose(),a.dispose(),n.environmentIntensity=.72;const o=(u,c,l)=>{let h=new $p(c,l);h.position.set(...u),n.add(h)};o([-3,6,4],16774629,1.76),o([2,2,-3],11194367,2.62),o([-4,-2,-2],16738844,1.18),n.add(new Gp(15265023,9987139,.43))}function Dv(n,e){const t=n+"-"+e;if(so.has(t))return so.get(t);const i=new Map;function r(l,h,f=0,m=0,_=0,g=0){const d=l.index?l.toNonIndexed():l;d.translate(f,m,_).rotateY(g),i.has(h)||i.set(h,[]),i.get(h).push(d)}function s(l,h,f,m,_=l,g=80,d=0,p=0,S=0){r(new da(_,l,f-h,g),m,d,(h+f)*.5,p,S)}function a(l,h,f,m,_=80){r(new Nl(l,h,6,_).rotateX(Ys/2),m,0,f)}function o(l,h,f,m,_,g=0,d=0){let p=new ju(l.map(([b,M])=>new me(b,-M))),S=new Il(p,{depth:f,bevelThickness:m,bevelSize:m,bevelSegments:1,curveSegments:4});S.rotateX(-Ys/2),d&&S.applyMatrix4(new nt().makeShear(d,0,0,0,0,0)).computeVertexNormals(),r(S,_,0,h,0,g)}function u(l,h,f,m,_=.084){s(_*1.2,f-.02,f+.008,mt,_*1.2,12,l,h,m),s(_,f+.009,f+.042,In,_*.94,8,l,h,m),s(_*.58,f+.042,f+.044,mt,_*.58,6,l,h,m)}if(n===0){const l=[6,4,5,3,8,6,2,4][e],h=[In,vt,Xn,Xn,Ot,Xn,In,Ot][e];s(1.65,.14,.295,mt,1.69,36),s(1.69,.295,.36,"glow",1.68),s(1.67,.36,.43,vt,1.57,36),s(1.27,.425,.545,mt,1.12,24);for(let f=0;f<l;f++){let m=f*Ln/l;const _=[1,1.18,1.1,1.32,.74,1,1,1][e],g=(p,S,b,M,P,C=0)=>o(p.map(([A,x])=>[A,x*_]),S,b,M,P,m,C);if(e>=5){const p=e===5?[[1,-.46],[1.45,-.98],[2,-1.19],[2.27,-1.13],[1.96,-.64],[2.08,.23],[1.75,.94],[1.2,.71],[1.55,.17],[1.48,-.19]]:e===6?[[.24,-1.26],[.57,-2.13],[1.38,-2.08],[2.1,-1.37],[2.51,-.48],[2.42,.57],[1.92,1.52],[1.14,2.05],[.25,2.27],[.99,1.58],[1.28,.61],[1.07,-.26],[.49,-.79]]:[[.8,-.7],[1.69,-1.18],[2.15,-1.05],[2.4,-.8],[2.4,-.27],[2.14,-.18],[2.14,.18],[2.4,.27],[2.4,.8],[2.15,1.05],[1.69,1.18],[.8,.7]],S=b=>p.map(([M,P])=>[1.52+(M-1.52)*b,P*b]);if(g(S(.96),.035,.14,.035,Gn),g(p,.235,.126,.051,h),g(S(.9),.402,.038,.019,"shade"),e===5)g([[.82,-.34],[1.45,-.83],[2.05,-1.04],[1.73,-.51],[1.86,.24],[1.53,.65],[1.33,.47],[1.43,.06],[.85,.13]],.46,.14,.033,"paint"),g([[1.1,-.32],[1.82,-.88],[1.58,-.4],[1.65,.18],[1.42,-.17]],.613,.04,.015,"glow"),g([[1.74,.51],[1.96,.19],[1.83,-.4],[2.03,.2]],.46,.078,.009,vt),u(1.12,-.12,.648,m);else if(e===6)g([[.61,-1.46],[.86,-1.93],[1.55,-1.66],[2.14,-.84],[2.27,.16],[1.92,1.19],[.96,1.88],[1.5,.95],[1.45,.28],[.84,-.02],[.65,-.64]],.46,.145,.035,"paint"),g([[1.37,-1.67],[2.01,-.79],[2.13,.09],[1.86,1.03],[1.44,1.41],[1.84,.33],[1.79,-.54]],.608,.042,.017,vt),g([[1.91,-.66],[2.07,.06],[1.86,.91],[1.95,.055]],.65,.014,.012,"glow"),s(.33,.6,.67,$n,.295,12,1.26,-.96,m),u(1.26,-.96,.67,m,.165),u(1.71,.66,.627,m);else{g([[.83,-.6],[1.65,-1],[1.98,-.84],[1.96,.84],[1.65,1],[.83,.6]],.455,.145,.04,"paint");for(const b of[-1,1])g([[1.88,.34],[2.35,.34],[2.35,.73],[2.1,.97],[1.84,.85]].map(([M,P])=>[M,P*b]),.468,.17,.032,Xn),u(1.61,.694*b,.633,m,.11);g([[1,-.28],[1.32,-.52],[1.88,-.44],[1.88,.44],[1.32,.52],[1,.28]],.59,.05,.024,vt);for(let b=0;b<3;b++){const M=1.16+b*.22;g([[M,-.31],[M+.105,-.31],[M+.25,0],[M+.105,.31],[M,.31],[M+.13,0]],.652,.015,.01,b===2?"glow":$n)}}continue}const d=e===3?[[.88,-.44],[1.61,-1.19],[2.35,-.71],[2.56,-.37],[2.18,-.44],[2.04,.1],[1.32,1.38],[.99,1.15],[1.13,.64]]:e===4?[[1,-.4],[1.94,-1.25],[2.4,-.98],[2.41,.4],[2.06,1.28],[1.4,1.29],[.89,.67]]:e===2?[[1,-.3],[1.4,-.9],[2.26,-.91],[2.1,-.46],[2.13,.06],[2.5,.54],[1.83,.6],[1.54,1.14],[1.17,.88]]:[[1.13,-.56],[1.84,-.91],[2.36,-.66],[2.47,-.17],[2.16,-.23],[2.02,.53],[1.44,1.23],[1.18,.95]];e===3&&(g([[.63,1.04],[.79,1.14],[1.15,1.2],[1.32,1.52],[.56,1.37],[.33,1.21]],.185,.16,.035,"paint"),g([[.53,1.22],[.87,1.25],[1.06,1.37],[.66,1.32]],.37,.012,.008,"glow"),g([[1.58,-.91],[1.68,-1.085],[2.25,-.737],[1.97,-.776]],.404,.02,.012,"glow")),e===4&&(g([[2.12,.13],[2.32,-.042],[2.29,.35],[2.11,.75]],.4,.06,.022,"paint"),u(2.2,.29,.483,m,.06)),g(d,.045,.225,.053,Gn),g(d,.268,.15,.045,h,-.03),g([[1.06,-.48],[1.56,-.935],[2.01,-.73],[2.225,-.56],[1.99,.09],[1.72,.46],[1.33,.44],[1.12,.24]],.409,.117,.045,mt,-.01),g([[1.05,-.41],[1.5,-.86],[1.94,-.68],[2.12,-.49],[1.87,.058],[1.53,.44],[1.08,.24]],.57,.15,.045,"paint",-.074),g([[1.31,-.46],[1.56,-.732],[1.91,-.57],[1.78,-.493],[1.52,-.495]],.766,.013,.01,"light",-.074),g([[1.63,-.13],[2,-.41],[1.82,.015],[1.53,.28]],.767,.014,.01,"shade",-.074),g([[.8,-.486],[1.21,-.56],[1.53,-.41],[1.17,.12],[.94,.69],[.677,.49]],.586,.16,.04,vt,-.056),g([[.745,.335],[1.12,-.266],[1.434,-.39],[1.14,.04],[.98,.45]],.777,.022,.012,Xn,-.056),g([[1.473,.619],[1.96,.135],[1.936,.385],[1.51,.919]],.38,.097,.02,vt);for(let p=0;p<3;p++){const S=1.57+.104*p,b=.642-.11*p;g([[S-.02,b+.046],[S+.04,b-.02],[S+.061,b+.072],[S,b+.14]],.497,.01,.007,mt)}g([[2.074,-.691],[2.314,-.567],[2.374,-.31],[2.27,-.365]],.418,.05,.012,vt,-.025),u(1.34,.552,.452,m,.076),u(1.399,-.26,.672,m,.06)}s(.99,.43,.63,mt,.959,12),s(.944,.624,.743,Ot,.87,12),s(.88,.742,.789,"paint",.858,12),s(.824,.79,.829,mt,.81,12),s(.747,.83,.891,In,.705,12),s(.659,.89,.917,vt,.636,12),s(.6,.912,.933,mt,.581,12),a(.558,.014,.931,"glow",48);for(let f=0;f<12;f++){let m=f*Ys/6;o([[.746,-.099],[.809,-.074],[.805,.141],[.757,.116]],.83,.016,.006,f%2?"glow":Ot,m)}o([[-.443,-.239],[-.217,-.239],[.011,.111],[.22,-.239],[.435,-.239],[.067,.339],[-.056,.339]],.94,.024,.011,"paint"),o([[-.13,-.237],[.131,-.237],[0,-.028]],.944,.023,.006,"glow")}else if(n===1){const l=[Ot,Xn,In,$n,vi][e];s(1.71,-.28,.09,mt,1.77),s(1.77,-.19,.045,l,1.829,48),a(1.781,.029,-.098,mt);const h=[12,8,16,10,6][e];for(let f=0;f<h;f++){const m=f*Ln/h,_=4.53/h;o([[1.38,-_*.96],[1.95,-_],[2.013,-_*.29],[1.96,_],[1.4,_*.9]],-.162,.215,.039,l,m),o([[1.86,-_*.6],[2.016,-_*.22],[1.995,_*.37],[1.86,_*.06]],-.12,.074,.01,f%2?vt:"paint",m)}if(e===3&&(a(1.55,.082,.08,$n,56),a(1.42,.021,.108,"glow")),e===4)for(let f=0;f<6;f++){const m=f*Ln/6;s(.22,.094,.142,mt,.21,8,1.53,0,m),s(.125,.143,.155,"paint",.09,8,1.53,0,m)}a(1.24,.068,.084,vt),a(.93,.025,.087,"paint"),s(.74,.087,.12,Ot,.7,12),s(.645,.12,.151,vt,.638,12),s(.436,.151,.17,mt,.423,8);for(let f=0;f<8;f++)u(1.095,0,.079,f*Ln/8)}else if(n===2){let l=[Gn,vi,vt,mt,Ot][e];s(1.17,-.645,-.214,mt,1.74,48),s(1.386,-.534,-.33,l,1.695,36),s(1.54,-.334,-.263,"glow",1.7),s(1.45,-.272,-.19,Gn,1.65),s(1.39,-.196,-.166,l,1.34,24),a(1.42,.019,-.172,"paint"),s(.93,-.166,-.132,mt,.912,24),a(.78,.055,-.126,Ot,24),s(.52,-.132,-.084,vt,.48,12),s(.34,-.084,-.078,mt,.33,6);let h=[8,6,12,10,5][e];for(let f=0;f<h;f++){let m=f*Ln/h,_=3.63/h;o([[.93,-.08],[1.255,-.168],[1.32,.014],[1.21,.14],[.94,.144]],-.16,.038,.014,f%3===0?"paint":Gn,m),u(1.53,-.04,-.196,m,.062),o([[1.08,-_*.6],[1.56,-_],[1.785,-_*.73],[1.698,_*.35],[1.325,_]],-.475,.191,.035,f%3===0?"paint":l,m),o([[1.49,-_*.74],[1.799,-_*.65],[1.732,-_*.119],[1.57,_*.14]],-.453,.09,.014,mt,m)}if(s(1.24,-.635,-.546,Ot,1.33,24),e===3)for(let f=0;f<3;f++)a(1.384+.1*f,.043,-.55+f*.085,f===1?"paint":vt,30);if(e===4)for(let f=0;f<5;f++)o([[1.1,-.38],[1.74,-.5],[1.91,0],[1.74,.5],[1.22,.35]],-.51,.149,.052,"paint",Ln*f/5);a(1.21,.036,-.623,"paint")}else if(n===3){let l=[$n,vi,In,vt,$n][e];s(.57,-1.21,-.5,vt,1.15,14),s(1.06,-.51,-.471,l,1.018,14),s(.88,-.471,-.457,Gn,.854,14),a(.75,.03,-.455,"glow"),s(.56,-.459,-.398,"paint",.526,8),s(.43,-.397,-.371,Ot,.42,6),s(.27,-.37,-.356,mt,.26,6),s(.68,-1.071,-.924,"paint",.856,12),s(.868,-.921,-.76,l,1.036,12),s(.993,-.79,-.63,Gn,1.147,12);for(let h=0;h<12;h++){let f=h*Ln/12;o([[.573,-.118],[.8,-.096],[.841,.124],[.632,.105]],-1.024,.26,.028,h%2?"paint":l,f)}if(e===3)for(let h=0;h<3;h++)a(.686+h*.117,.044,-1.04+h*.14,h===1?"glow":"paint",48);if(e===4)for(let h=0;h<8;h++)o([[.51,-.05],[.97,-.22],[.88,.19],[.63,.25]],-1.002,.201,.025,$n,h*Ln/8);a(.616,.048,-1.098,mt),a(.526,.058,-1.135,l)}else{const l=[.202,.041,.255,.14,.211][e];if(s(.32,-1.31,-1.04,Ot,.486,16),s(.417,-1.047,-1.01,vt,.38,12),a(.33,.022,-1.009,"paint",24),s(.23,-1.014,-.95,mt,.208,8),s(.12,-.95,-.922,In,.112,6),s(.33,-1.347,-1.284,"paint",.422,16),e===3?(s(.26,-1.426,-1.34,Xn,.383,24),r(new _a(.195,32,16),"paint",0,-1.419)):s(l,-1.581,-1.346,[Gn,vi,mt,vi,In][e],.392,16),e===4)for(let h=0;h<10;h++)o([[.17,-.055],[.301,-.076],[.264,.02],[.19,.07]],-1.568,.122,.012,Ot,Ln*h/10);a(.342,.027,-1.405,vt,28),s(l*.7,-1.615,-1.575,e===1?vi:vt,l,16),e===2&&a(.291,.034,-1.495,"paint",32)}const c=Array.from(i,([l,h])=>[l,Lv(h)]);return so.set(t,c),c}function ol(n,e=0){const t=new un;return n.forEach((i,r)=>{const s=Array.isArray(e)?e[r]:e,a=new $e(Ei[s]),o={paint:tn(Ei[s],.5,.246,.12),glow:tn(Ei[s],.36,.24,1.25),light:tn("#"+a.clone().lerp(new $e("#fffcde"),.25).getHexString(),.63,.21),shade:tn("#"+a.clone().multiplyScalar(.29).getHexString(),.76,.26)};let u=new un;for(const[c,l]of Dv(r,i)){const h=r===1&&[Ot,Xn,In,$n,vi][i]===c?o.paint:r===2&&c===vt?o.shade:r===4&&c===Ot?o.paint:null;u.add(new _t(l,h||o[c]||c))}t.add(u)}),t}function Iv(n){const e=new uh({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),t=new el,i=new $t(30,1,.1,100);hh(t,e);const r=new un;t.add(r);const s=new Map,a=new el;a.environment=t.environment,a.environmentIntensity=1.1;for(const A of t.children)A.isLight&&a.add(A.clone());const o=new va(-1,1,.8,-.8,.01,100);o.position.set(-2,6,10),o.lookAt(0,0,0);const u=document.createElement("canvas"),c=u.getContext("2d");function l(A,x=-1){const{ids:y}=A,v=hn(A),T=[x<0?v:v[x],x,x<0?y.join(""):y[x]].join();if(s.has(T))return s.get(T);o.position.set(-2,x>=2?-3.75:6,10),o.lookAt(0,0,0);let L=ol(y,v);x>=0&&(L=L.children[x]);const N=new ai().setFromObject(L),k=2/Math.max(N.max.x-N.min.x,N.max.z-N.min.z,(N.max.y-N.min.y)*1.6);L.scale.setScalar(k*.94),L.position.copy(N.getCenter(new U)).multiplyScalar(-k*.94),a.add(L);let B=x<0?312:180,V=B*.8;e.setSize(B,V,!1),e.render(a,o),u.width=B,u.height=V,c.drawImage(n,0,0),a.remove(L);const X=u.toDataURL();return s.size>110&&s.clear(),s.set(T,X),X}let h,f=!1,m=0,_=.12,g=.41,d=0,p=0,S=null,b=-1,M=!0;function P(A){h=ol(A.ids,hn(A)),r.clear(),r.add(h)}function C(A){const x=Math.min(.05,(A-p)*.001);p=A;let y=n.clientWidth,v=n.clientHeight;if(!M||!y||!v||!h)return;const T=Math.min(devicePixelRatio,1.75);(n.width!==Math.floor(y*T)||n.height!==Math.floor(v*T))&&e.setSize(Math.floor(y*T),Math.floor(v*T),!1),i.aspect=y/v;const L=f||b>=0;m+=((L?1:0)-m)*(1-Math.exp(-x*8));const N=Math.max(6.24,i.aspect*6.12)+m*Math.max(.2,i.aspect*3.5);i.position.z=N/(2*Math.tan(Math.PI/12)*i.aspect),i.updateProjectionMatrix(),S||(_+=d*x,d*=Math.exp(-x*4),L||(_+=x*.205)),r.rotation.x=g,r.rotation.z=-.145+m*.145,r.position.y=.2+Math.sin(A*.0019)*.047,h.rotation.y=_,h.children.forEach((k,B)=>{k.position.y=[-0,-.04,-.095,-.18,-.29][B]+[2.07,.61,-.3,-1.12,-1.87][B]*m;const V=B===b?1.13:1;k.scale.setScalar(Xs.lerp(k.scale.x,V,x*9))}),e.render(t,i)}return n.onpointerdown=A=>{A.preventDefault(),n.setPointerCapture(A.pointerId),S={x:A.clientX,y:A.clientY},d=0},n.onpointermove=A=>{if(!S)return;const x=A.clientX-S.x,y=A.clientY-S.y;_+=x*.012,g=Xs.clamp(g+y*.008,-.81,1.46),d=Xs.clamp(x*.29,-5,5),S={x:A.clientX,y:A.clientY}},n.onlostpointercapture=()=>S=null,n.ondblclick=()=>{g=.41,_=0,d=0},{photo:l,update:P,render:C,explode(A){f=A,g=A?.31:.41},select(A){b=A,g=A>=0||f?.32:.41},visible(A){M=A}}}let ct,ar,ll,Zn=!1,cl=[];try{Zn=localStorage.getItem("vortex.sound")==="off"}catch{}const fh=(n,e,t)=>Math.min(t,Math.max(e,n));function Ol(){if(Zn||!window.AudioContext)return!1;if(!ct){ct=new AudioContext;const n=ct.createDynamicsCompressor();n.threshold.value=-13,n.ratio.value=6,n.attack.value=.003,n.release.value=.14,ar=ct.createGain(),ar.gain.value=.44,ar.connect(n).connect(ct.destination),ll=ct.createBuffer(1,ct.sampleRate*2,ct.sampleRate);const e=ll.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}return ct.state==="suspended"&&ct.resume(),!0}function dh(){Zn=!Zn;try{localStorage.setItem("vortex.sound",Zn?"off":"on")}catch{}ar&&ar.gain.setTargetAtTime(Zn?0:.44,ct.currentTime,.012),Zn&&qs()}function aa(){return Zn}function ph(n){const e=ct.createStereoPanner();return e.pan.value=fh(n/7,-.85,.85),e.connect(ar),e}function mh(n,e,t="bandpass"){const i=ct.createBufferSource(),r=ct.createBiquadFilter();return i.buffer=ll,i.loop=!0,r.type=t,r.frequency.value=n,r.Q.value=e,i.connect(r),{source:i,filter:r}}function gh(n,e){const t=ph(n),i=ct.currentTime;function r(o,u,c,l){const h=ct.createGain();return h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(c*e,o+l),h.gain.exponentialRampToValueAtTime(1e-5,o+u),h.connect(t),h}function s(o,u,c,l,h=0,f="sine"){const m=ct.createOscillator(),_=i+h;m.type=f,m.frequency.setValueAtTime(o,_),m.frequency.exponentialRampToValueAtTime(u,_+c*.84),m.connect(r(_,c,l,.0015)),m.start(_),m.stop(_+c)}function a(o,u,c,l,h,f=0,m=.001){const{source:_,filter:g}=mh(o,c),d=i+f;g.frequency.setValueAtTime(o,d),g.frequency.exponentialRampToValueAtTime(u,d+l),g.connect(r(d,l,h,m)),_.start(d,Math.random()),_.stop(d+l)}return{tone:s,spray:a}}function Uv({x:n,intensity:e,kind:t,special:i,ground:r,ability:s,blocked:a,boosted:o}){if(!Ol())return;const u=t==="wall",c=e,{tone:l,spray:h}=gh(n,(u?.46:i?1.12:.94)*(.34+.66*c)),f=(u?.66:1)*(.91+Math.random()*.18)*(1.1-c*.17);h(6750,1550,.67,.056,1.23),h(1340,280,1,.13,.86,.003),l((u?113:167)+c*54,39,.19+.11*c,.82);const m=f*[725,922,818][r];[1,1.743,2.31,3.76,5.12].forEach((g,d)=>{const p=m*g;l(p,p*.994,(.26+c*.12)*[.9,1.35,1.16][r]/(1+.22*d),.23/(1+d*.56),.002+d*9e-4)});const _=[3,5,4][r];for(let g=0;g<_;g++){const d=.019+g*.026+Math.random()*.022;h([1180,7580,4950][r]*(.75+Math.random()*.55),[380,4620,1800][r],1.8,.047,.47/(1+g*.34),d)}if(a?(l(770,430,.28,.37),h(5600,250,.81,.32,.59,.006)):o&&l(179,34,.26,.98),i)if(l(106,24,.66,1.21,.022),h(4650,108,.75,.56,1.05,.009,.022),l(326,320,.51,.27,.038),s===3)for(const g of[.018,.056,.079,.153,.208])h(8800,740,1,.076,.64,g);else s===4&&(h(2200,7600,2,.49,.67,.074,.078),l(2582,2334,.62,.11,.079))}function _n(n="click",e=1){if(!Ol())return;const{tone:t,spray:i}=gh(0,e);n==="warning"?(i(550,3650,3,.32,.7),t(215,550,.28,.25,0,"triangle")):n==="brake"?(i(3200,280,1.23,.45,1.1),t(243,65,.37,.28,0,"triangle")):n==="claim"||n==="lap"?(i(380,2900,1.6,.47,.65,0,.1),t(180,n==="claim"?555:908,.38,.23,0,"triangle")):n==="start"?(i(380,5400,1.15,.65,1.55,0,.066),t(54,344,.56,.38,0,"triangle"),t(224,53,.33,.72,.025)):n==="attack"?(i(310,4120,1.7,.32,1.46,.002,.052),t(150,52,.24,.65)):n==="defense"?(i(5200,720,1.3,.46,.88),t(260,645,.33,.26),t(911,1660,.21,.093)):n==="special"?(i(270,5100,.82,.51,1.42,0,.13),t(76,622,.46,.24,0,"triangle"),t(128,38,.32,.63,.09)):n==="equip"||n==="upgrade"?(i(4100,540,1.3,.096,.43),t(187,66,.19,.46),t(1717,1480,.085,.096,.026),n==="upgrade"&&(i(320,3800,.73,.46,.57,.02,.084),t(286,917,.35,.18,.07),t(795,750,.44,.134,.15))):t(743,403,.075,.12,0,"triangle")}function Nv(){const n=ct.createOscillator(),e=ct.createOscillator(),t=ct.createGain(),i=ct.createGain(),r=ph(0),{source:s,filter:a}=mh(520,1.23),o=ct.createGain();return i.gain.value=0,o.gain.value=.48,t.gain.value=.26,n.type="triangle",n.connect(i),e.connect(t).connect(i),a.connect(o).connect(i),i.connect(r),n.start(),e.start(),s.start(0,Math.random()),{o:n,h:e,amp:i,filter:a,drag:o,balance:r,source:s}}function Fv(n,e,t){if(!Ol())return;const i=ct.currentTime;n.forEach((r,s)=>{const a=cl[s]??=Nv(),o=Math.min(1,Math.hypot(r.vx,r.vz)/11),u=r.rpm/600,c=36+u*103+o*18+s*8,l=(h,f)=>h.setTargetAtTime(f,i,.055);l(a.o.frequency,c),l(a.h.frequency,c*2.87),l(a.filter.frequency,[512,1140,2100][e]+o*710+u*420),l(a.drag.gain,[.99,.45,.72][e]*(1+o)),l(a.amp.gain,.022+u*.054+o*.026+(r.buff>0?.03:0)),l(a.balance.pan,fh(t(r)/7,-.82,.82))})}function qs(){for(const{o:n,h:e,amp:t,source:i}of cl){t.gain.setTargetAtTime(0,ct.currentTime,.016);for(const r of[n,e,i])r.stop(ct.currentTime+.11)}cl=[]}const Jr=["Temel rotalarla yaklaşır, aralıklı saldırır.","Boş merkezi tutar ve enerji toplamaya çalışır.","Tur yönünü okuyup bir sonraki virajda önünü keser.","Kalkanından sakınır, hücumlarına savunmayla karşılık verir.","Savunma açıklarını kollar ve kenardaki sersemlemeleri değerlendirir."];function zl(n,e=0){return Number.isInteger(e)&&e>=1&&e<=Jr.length?e:Math.min(Jr.length,1+Math.floor(n/3))}const ul=n=>n.active==="shield"||n.active==="anchor"||n.active==="ring"&&n.index===2;function Ov(n,e,t){if(e.level<2)return null;if(t<e.thinkAt)return e.tactic;e.thinkAt=t+[0,0,.55,.36,.24,.16][e.level];const i=Math.hypot(n.x-e.x,n.z-e.z),r=n.flow==="orbit"&&(n.lap>.18||n.orbitBoost>.065),s=e.energy<n.energy-3||e.charge<40,a=e.capture>0&&(s||e.dwell<3.8)&&n.lap<.84;let o=null;return e.level>=4&&ul(n)?o=i<3.9?"evade":"center":e.level===5&&(n.stun>0||n.cooldown>.7&&!n.chasing&&i<4.5)?o="cut":e.level>=3&&r&&!a&&(!s||n.lap>.68&&i<4)?o="intercept":n.capture>(e.level===2?.72:.15)||n.stationed||e.sling>0?o="cut":(e.capture>0||s)&&i>2.1&&n.capture===0&&(e.level>2||e.dwell<3)&&(o="center"),e.tactic=o,o}function _h(n,e,t,i){const r=e.x*e.x+e.z*e.z,s=(e.x*e.vz-e.z*e.vx)/Math.max(1,r),a=i??Math.min(.68,Math.max(.08,(t-1)/10+.13)),o=Math.cos(s*a),u=Math.sin(s*a);return Math.atan2(e.z*o+e.x*u-n.z,e.x*o-e.z*u-n.x)}const ao=Xs.clamp,zv=Math.tan(Math.PI/9);function kv(){const n=new va(-9,9,7,-7,.1,100),e=new $t(40,1,.09,180),t=new U,i=new qp,r=new qn(new U(0,1,0),0);let s,a,o,u=!1,c=20;function l(){s=.48,a=.7,o=1,t.set(0,.48,0)}function h(S){u=S,l()}function f(S,b){t.x+=Math.cos(s)*S+Math.sin(s)*b,t.z+=Math.cos(s)*b-Math.sin(s)*S;const M=Math.hypot(t.x,t.z);M>6.6&&(t.x*=6.6/M,t.z*=6.6/M)}function m(S,b){s-=S*.008,a=ao(a+b*.006,.09,1.54)}function _(S){o=ao(o*Math.exp(ao(S,-.65,.65)),3.8/c,1.65)}function g(S,b,M,P){const C=u?e:n;if(u){e.aspect=S/b,c=7.65/(zv*Math.min(1,e.aspect));const A=Math.max(3.8,c*o),x=A*Math.cos(a);e.position.set(x*Math.sin(s),A*Math.sin(a),x*Math.cos(s)).add(t),e.lookAt(t)}else{const A=Math.max(14.95,S/b*13.2),x=A*b/S;n.left=-A*.5,n.right=A*.5,n.top=x*.5,n.bottom=-x*.5,n.position.set((Math.random()-.5)*M,17,11.3),n.lookAt(0,0,.04)}return C.zoom=1+P*(u?.28:1),C.updateProjectionMatrix(),C.updateMatrixWorld(),C}function d(S){const b=S.currentTarget.getBoundingClientRect();return i.setFromCamera(new me((S.clientX-b.left)/b.width*2-1,1-(S.clientY-b.top)/b.height*2),n),i.ray.intersectPlane(r,new U)}function p(S){return u?(S.x-t.x)*Math.cos(s)-(S.z-t.z)*Math.sin(s):S.x}return h(!1),{draw:g,target:d,toggle:h,reset:l,pan:f,orbit:m,dolly:_,stereo:p,get enabled(){return u}}}function Bv(n,e,t,i){const r=new Map;function s(u){r.delete(u.pointerId)}function a(){r.clear()}function o(u,c){const l=15/Math.min(e.clientWidth,e.clientHeight);n.pan(-u*l,-c*l)}t(e,"pointerdown",u=>{i()&&(u.preventDefault(),e.setPointerCapture(u.pointerId),r.set(u.pointerId,u))}),t(e,"pointermove",u=>{const c=r.get(u.pointerId);if(!c||!i())return;const l=u.clientX-c.clientX,h=u.clientY-c.clientY;if(r.set(u.pointerId,u),r.size===2){const f=[...r.values()].find(_=>_.pointerId!==u.pointerId),m=_=>Math.max(10,Math.hypot(_.clientX-f.clientX,_.clientY-f.clientY));n.dolly(Math.log(m(c)/m(u))),o(l*.5,h*.5)}else r.size===1&&(u.buttons&6||u.shiftKey?o(l,h):n.orbit(l,h))});for(const u of["pointerup","pointercancel","lostpointercapture"])t(e,u,s);return t(e,"contextmenu",u=>{i()&&u.preventDefault()}),t(e,"wheel",u=>{i()&&(u.preventDefault(),n.dolly(u.deltaY*(u.deltaMode===0?.0014:.045)))}),a}const oo=2*Math.PI,vh=(n,e,t)=>Math.max(e,Math.min(t,n)),jt={radius:1.48,hold:.85,inner:2.22,outer:5.65,lapWindow:4},Hv={center:"Merkez",left:"Sol tur",right:"Sağ tur",pursue:"Takip",cut:"Ön kesme",evade:"Kaçınma",intercept:"Tur kesme"};function Vv(){return{route:"pursue",flow:null,disrupted:0,centerClock:0,intent:null,capture:0,centerTime:0,centerBoost:0,lap:0,winding:0,orbitBoost:0,sling:0,laps:0,launches:0,braking:0,wallDrag:0,recoil:0,stun:0,brakes:0,grace:0,lastInput:null,lastBearing:null,idle:0,planUntil:0,plan:"pursue",dwell:0,stationed:!1}}function jr(n){return(1+Math.max(n.centerBoost,n.orbitBoost))*(1-.25*n.braking/1.2)*(1-.2*n.wallDrag)}function yn(n){return!n.out&&Math.hypot(n.x,n.z)<=jt.radius}function qt(n){return n==="left"||n==="right"}function oa(n){n.lap=0,n.winding=0,n.lastBearing=null,n.idle=0}function Gv(n,e,t=!1){if(t||n.lap>0||n.orbitBoost>0){const i=n.lap>.23||n.orbitBoost>=.06;oa(n),n.flow=null,n.orbitBoost=0,t&&(n.centerBoost=0,n.disrupted=1.8),(t||i)&&e.push({kind:"interrupt",s:n,cyclone:t})}}function Wv(n,e,t,i,r){const s=n.lastInput;if(n.grace=Math.max(0,n.grace-e),!t||n.chasing){s&&(s.age+=e)>.18&&(n.lastInput=null);return}const a=Math.hypot(n.vx,n.vz),o=i,u=(n.vx*o.x+n.vz*o.z)/Math.max(.001,a),c=s&&(s.x*o.x+s.z*o.z<-.45||qt(o.mode)&&qt(s.mode)&&o.mode!==s.mode);a>3.2&&n.recoil<=0&&n.grace<=0&&n.braking<=0&&(c&&u<-.32||o.mode==="manual"&&u<-.84)&&(n.braking=1.2,n.brakes++,n.vx*=.55,n.vz*=.55,n.sling=0,n.orbitBoost=n.centerBoost=0,oa(n),r.push({kind:"brake",s:n})),n.lastInput={...o,age:0}}function Xv(n,e){const{a:t,b:i,time:r}=n;if(r<.65||i.stun>0)return;const s=Ov(t,i,r);if(s){i.plan=s,i.planUntil=r;return}const a=[2,6].includes(i.index)?"guard":[3,5].includes(i.index)?"racer":"hunter";if(r<i.planUntil)return;const o=Math.floor(r/5.8)+e,u=o%2?"left":"right";let c="pursue",l=.65;i.level===1&&a==="guard"&&o%3!==1?l=1.2:i.sling>0||t.sling>0?(c="cut",l=.85):qt(t.route)&&t.lap>.38?(c="cut",l=1.35):t.stationed&&i.plan!=="pursue"?(c="pursue",l=1.65):i.plan==="center"&&!i.stationed&&yn(t)?(c=u,l=3.95):i.capture>=1&&i.dwell<2.8?(c="center",l=.5):a==="guard"&&i.dwell<2.8&&(o%3!==0||r<4)?(c="center",l=2.8):a==="racer"&&!qt(i.plan)&&i.sling<=0&&o%3!==2?(c=u,l=4.4):a==="hunter"&&o%3===1&&!yn(t)?(c="center",l=2.35):r>4&&o%4===0&&!qt(i.plan)&&!yn(t)?(c=u,l=3.95):l=1.25,i.plan=c,i.planUntil=r+l}function $v(n,e,t,i,r,s,a){const o=!!t||qt(n.plan),u=n.chasing?"cut":t?.mode??(t?"manual":n.plan),c=Math.hypot(n.x,n.z),l=c>1e-5?n.x/c:n.sign,h=c>1e-5?n.z/c:0,f=u==="right"?1:-1,m=Math.hypot(e.x-n.x,e.z-n.z)||1;let _=0,g=0;if(n.chasing)_=(e.x-n.x)/m,g=(e.z-n.z)/m;else if(u==="center")_=-l,g=-h;else if(qt(u))_=-f*h,g=f*l;else if(u==="manual")_=t.x,g=t.z;else if(u==="evade"){const d=Math.atan2(n.z-e.z,n.x-e.x),p=(n.z*e.x-n.x*e.z>0?1:-1)*.85;_=Math.cos(d+p)-.22*n.x,g=Math.sin(d+p)-.22*n.z;const S=Math.max(1,Math.hypot(_,g));_/=S,g/=S}else if(u==="intercept"){const d=_h(n,e,m);_=Math.cos(d),g=Math.sin(d)}else if(u==="cut"){const d=vh(m/12,.06,.38),p=Math.atan2(e.z-n.z+e.vz*d,e.x-n.x+e.vx*d);_=Math.cos(p),g=Math.sin(p)}else{const d=Math.sin(i*(n.sign===1?1.24:1.42)+n.sign*1.8+r*.7),p=Math.atan2(e.z-n.z+e.vz*.15,e.x-n.x+e.vx*.15)+n.sign*(.96-1.04*d);_=Math.cos(p),g=Math.sin(p)}return Wv(n,s,o&&u!=="center",{x:_,z:g,mode:u},a),n.route=u,{tx:_,tz:g,nx:l,nz:h,side:f,mode:u}}function Yv(n,e,t,i,r,s,a,o){const{tx:u,tz:c,nx:l,nz:h,side:f,mode:m}=e,_=Math.hypot(n.x,n.z),g=jr(n);let d=u*s*a*g-n.vx*o-n.x*r,p=c*s*a*g-n.vz*o-n.z*r;if(!n.recoil&&(m==="center"||qt(m))){const S=(5.9+n.speed*.031)*g*(n.slow>0?.55:1)*(.82+.18*n.energy/100);if(m==="center"){const P=Math.min(S*1.12,_*4.2);d=(-l*P-n.vx)*6.2*i,p=(-h*P-n.vz)*6.2*i}else{const P=n.vx*l+n.vz*h,C=-n.vx*h+n.vz*l,A=vh((3.85-_)*14-5.7*P,-32,28)*i-C*C/Math.max(_,1.8),x=(f*S-C)*4.4*i;d=l*A-h*x,p=h*A+l*x}const b=(m==="center"?32:35)*i*(n.slow>0?.62:1),M=Math.max(1,Math.hypot(d,p)/b);d/=M,p/=M}n.vx+=t*d,n.vz+=t*p}function su(n,e,t,i){n.braking=Math.max(0,n.braking-t),n.sling=Math.max(0,n.sling-t);const r=Math.hypot(n.x,n.z);n.flow=null,n.disrupted=Math.max(0,n.disrupted-t);const s=!n.disrupted&&yn(n)&&!yn(e)&&Math.hypot(n.vx,n.vz)<3.6&&!n.recoil&&!n.stun,a=n.capture;n.capture=s?Math.min(1,n.capture+t/jt.hold):0,n.capture>1-1e-8&&(n.capture=1),n.stationed=n.capture===1,n.stationed?(n.flow="center",n.dwell+=t,n.centerTime+=t,n.centerBoost=Math.min(.3,n.centerBoost+t*.15),a<1&&(n.centerBoost=Math.max(.15,n.centerBoost),i.push({kind:"claim",s:n}))):(n.dwell=0,n.centerClock=0);const o=Math.atan2(n.z,n.x);let u=!1;if(r<jt.inner||r>jt.outer||n.out||n.disrupted||n.stun>0||n.braking>0)oa(n);else{if(n.lastBearing!==null){const c=Math.atan2(Math.sin(o-n.lastBearing),Math.cos(o-n.lastBearing));Math.abs(c)>1e-4&&(n.winding||(n.winding=Math.sign(c)),n.lap+=c*n.winding/oo,n.lap<0&&(n.winding*=-1,n.lap*=-1),n.lap>=1-1e-8&&(n.lap=Math.max(0,n.lap-1),n.laps++,n.sling=jt.lapWindow,i.push({kind:"lap",s:n})),u=c*n.winding>0&&Math.abs(c)/t>.5,u?n.orbitBoost=Math.min(.4,n.orbitBoost+.2*Math.abs(c)/oo):n.orbitBoost=Math.max(0,n.orbitBoost-.25*Math.abs(c)/oo))}n.lastBearing=o,n.idle=u?0:n.idle+t,n.idle>.48&&oa(n)}!u&&(n.lastBearing===null||n.idle>.15)&&(n.orbitBoost=Math.max(0,n.orbitBoost-t*.115)),u&&!n.recoil&&!n.chasing&&(qt(n.route)||n.route==="manual"||n.lap>.12)&&(n.flow="orbit",n.orbitBoost=Math.max(n.orbitBoost,n.centerBoost)),n.stationed||(n.centerBoost=Math.max(0,n.centerBoost-t*.115))}const Br=6,au=.83,hl=5.25,xh=1.5,ou=.36,Ns=n=>n*.65,gr=n=>!n.out&&n.stun>0&&Math.hypot(n.x,n.z)>=hl,fl=(n,e)=>Math.max(n.stun,e==="attack"?n.attackWait:n.cooldown),er=(n,e,t)=>Math.min(t,Math.max(e,n)),Yn=(n,e)=>Object.hasOwn(n.set,e)&&n.charge>=n.set[e].cost&&fl(n,e)<=0&&n.energy>0&&!n.out;function Fs(n,e){const t=n.charge;return n.charge=Math.min(gn.max,t+e),n.charge-t}const Mh=(n,e)=>1.85*(6+e*.01*(13+n*.13)),dl=n=>Math.round(Mh(n,100)*30/Math.PI),qv=n=>jr(n)*Mh(n.speed,n.energy)*(n.active==="ring"?1.27:n.chasing?1.12:1)*(n.slow>0?.57:1);function Kv(n,e,t,i=1,r={},s=[],a=1){const o=ln[t];function u(x,y){const v=lr(x,y===1?r:{}),T=v.fits[t];return{...v,...Vv(),fit:T,x:-3.15*y,z:1.9*y,vx:0,vz:0,energy:100,mass:1+(v.bal+v.hit-100)/290,loss:0,set:gl(v.index,s[y===1?0:1]),charge:0,cooldown:0,attackWait:0,parryReady:!1,recovery:0,active:null,chasing:!1,casts:0,wallTimer:0,buff:0,spin:0,rpm:dl(v.speed),slow:0,stagger:0,out:!1,sign:y}}const c=u(n,1),l=u(e,-1);l.level=zl(0,a),l.thinkAt=0,l.threatAt=null,l.guardedAt=null;const h={a:c,b:l,time:0,hits:0,events:[],result:null,launched:!1};let f=2.7+i%7*.43,m=0,_=!1,g=null;function d(x,y,v){const T=Math.hypot(y.x-x.x,y.z-x.z)||1;if(x.level>=3&&x.chasing&&y.flow==="orbit"){const L=Math.min(.46,T/v)*(.57+.08*x.level),N=_h(x,y,T,L);x.vx=Math.cos(N)*v,x.vz=Math.sin(N)*v;return}x.vx=(y.x-x.x)/T*v,x.vz=(y.z-x.z)/T*v}h.launch=(x=0,y=0)=>{h.launched||(h.launched=!0,c.grace=l.grace=.32,d(c,{x,z:y},8+c.speed*.042),d(l,{x:-.7,z:-1.2},7.6+l.speed*.034))};function p(x,y,v){if(!h.launched||h.result||!Yn(x,v))return!1;const T=x.set[v],L=v==="special",N=L&&x.index===2;return x.charge-=T.cost,x.casts++,x.active=T.id,x.chasing=v==="attack"||L&&!N,x.cooldown=x.attackWait=x.recovery=L?3:2,x.parryReady=v==="defense",x.buff=x.active==="shield"?Ks.duration:N?3:x.chasing?1.45:2,x.recoil=0,x.lastInput=null,x.grace=.45,x.chasing&&d(x,y,(L?13.5:11.5)+x.speed*.022),x.active==="anchor"&&(x.slow=0,d(x,{x:0,z:0},Math.min(7,2*Math.hypot(x.x,x.z)))),h.events.push({kind:"ability",s:x,move:T,slot:v,x:x.x,z:x.z,angle:Math.atan2(y.z-x.z,y.x-x.x)}),!0}h.use=(x="special")=>p(c,l,x);function S(){if(l.stun>0)return;const x=Math.hypot(l.x-c.x,l.z-c.z),y=l.level>=4,v=l.level===5,T=v&&c.stun>0;if(y){l.threatAt=c.chasing?l.threatAt??h.time:null;const F=v?.16:.26;if(l.threatAt!==null&&h.time-l.threatAt>=F&&x<(v?4.7:5.6)&&Yn(l,"defense")){l.intent=null,p(l,c,"defense"),f=h.time+2;return}if(l.guardedAt=ul(c)?l.guardedAt??h.time:null,l.guardedAt!==null&&h.time-l.guardedAt>=F){l.intent=null;return}}if(l.intent){h.time>=l.intent.at&&(p(l,c,l.intent.slot),l.intent=null,f=h.time+[0,5,3.5,3,2.65,2][l.level]+(i+l.casts)%5*(v?.08:.45));return}if(!T&&h.time<f||(T?l.attackWait:l.cooldown)>0||l.charge<gn.hit||qt(l.plan)&&l.sling===0&&!c.chasing&&!T||l.level>=3&&l.stationed&&x>3&&!c.chasing&&!T&&(l.energy<c.energy-3||c.flow==="orbit"&&l.dwell<2.6))return;const L=Math.hypot(l.x,l.z)>4.4||l.slow>0,N=(l.casts+i)%4;if(y&&c.chasing)return;const k=((c.x-l.x)*(l.vx-c.vx)+(c.z-l.z)*(l.vz-c.vz))/Math.max(.001,x),B=l.level>=3&&c.sling>0&&k>2&&x<(c.flow==="orbit"?2.12:4.3)&&!T&&Yn(l,"defense"),V=B||(y?L&&!T:L||c.chasing&&(l.stationed||c.sling>0||N===1)||l.stationed&&l.dwell<1.4);let X=V||N===3?"defense":"attack";if(!V&&Yn(l,"special")&&N!==2&&(X="special"),!B&&l.sling>0&&Yn(l,"attack")&&(X="attack"),!(l.level===1&&l.charge<40&&!L&&!l.sling)){if(l.level>=3&&!V){const F=l.index===2?c.sling>0:l.index===6?l.energy<95:!0;if(X=Yn(l,"special")&&F&&!T?"special":"attack",v&&!T&&c.cooldown===0&&c.charge>=c.set.defense.cost&&l.charge<l.set[X].cost+l.set.defense.cost&&l.energy>=c.energy&&!c.flow)return}(x<4.8||L||l.sling>0||T||l.level>=3&&(c.flow||l.plan==="intercept"))&&Yn(l,X)?X==="defense"||X==="special"&&l.index===2?(p(l,c,X),f=h.time+3.8):(l.intent={slot:X,at:h.time+.72},h.events.push({kind:"warning",s:l,move:l.set[X]})):f=h.time+.24}}function b(x,y,v,T){const L=Math.hypot(x.x,x.z)||1e-4,N=x.energy*.01;x.cooldown=x.cooldown>v+1e-9?x.cooldown-v:0,x.attackWait=x.attackWait>v+1e-9?x.attackWait-v:0,x.wallTimer=Math.max(0,x.wallTimer-v),x.wallDrag=Math.max(0,x.wallDrag-v),x.buff=x.buff>v+1e-9?x.buff-v:0,x.buff===0&&(x.parryReady=!1,x.active=null,x.chasing=!1),x.stun=x.stun>v+1e-9?x.stun-v:0,x.recoil=Math.max(0,x.recoil-v),x.stagger=Math.max(0,x.stagger-v*2),x.slow=Math.max(0,x.slow-v);const k=(.77+x.fit*.0046)/o.slide;if(x.stun>0){const V=Math.exp(-1.9*k*v);x.vx*=V,x.vz*=V}else{const V=$v(x,y,T,h.time,i,v,h.events),X=x.chasing,F=Math.max(0,L-4.52),ne=(1.18+x.bal*.011+F*F*4.6)*k,oe=X?42:(12.9+x.speed*.081)*k*(.74+.26*N),pe=x.recoil>0?.11:x.slow>0?.45:1,xe=(x.recoil>0?.31:X?1.67:1.08)*k*(x.slow>0?1.45:1);Yv(x,V,v,k,ne,oe,pe,xe);const Ne=Math.hypot(x.vx,x.vz),ke=X?16:x.recoil>0?21:(9.8+x.speed*.043)*jr(x);Ne>ke&&(x.vx*=ke/Ne,x.vz*=ke/Ne)}x.x+=x.vx*v,x.z+=x.vz*v;const B=Math.hypot(x.x,x.z);if(B>=Br){const V=x.x/B,X=x.z/B,F=x.vx*V+x.vz*X;if(x.x=V*(Br-.02),x.z=X*(Br-.02),F<=0)return;const ne=x.stun>0?.22:.4,oe=x.stun>0?.4:.72;x.vx=(x.vx-V*F)*oe-V*F*ne,x.vz=(x.vz-X*F)*oe-X*F*ne,x.grace=.35;const pe=er(F/10,.12,1);if(x.wallDrag=Math.max(x.wallDrag,pe),x.wallTimer>0)return;x.energy=Math.max(0,x.energy-Ns(1.1)),x.wallTimer=.45,h.events.push({kind:"wall",s:x,added:Fs(x,gn.wall),x:x.x,z:x.z,nx:-V,nz:-X,intensity:pe,ground:t})}}function M(x,y){if(x.energy>0&&!x.out){if(x.flow==="center"){if(x.energy=Math.min(100,x.energy+y*Dh),x.centerClock-=y,x.centerClock<-1e-9){x.centerClock+=1;const T=Fs(x,gn.center);T&&h.events.push({kind:"recharge",s:x,added:T})}}else if(!x.flow){const T=y*o.wear*(1.5-x.eff/100)*(1.3-x.fit/200)/4;x.energy=Math.max(0,x.energy-Ns(T))}}const v=x.energy>0?qv(x):0;x.spin+=y*x.sign*v,x.rpm=Math.round(v*30/Math.PI)}function P(x,y,v,T,L){y.stun=xh,y.intent=null,y.lastInput=null,y.planUntil=0,y.grace=.2;const N=er(L*.5,3,9),k=Math.max(0,N-(y.vx*v+y.vz*T));y.vx+=k*v,y.vz+=k*T,x.attackWait=Math.min(x.attackWait,ou)}function C(x){const y=13/Math.hypot(x.x,x.z);x.vx=x.x*y,x.vz=x.z*y,x.out=!0}function A(){const x=l.x-c.x,y=l.z-c.z,v=Math.hypot(x,y)||1e-5;if(v>=2*au){_=!0;return}const T=m<=0||_&&(c.active==="shield"||l.active==="shield"||g?.chasing);_=!1;const L=x/v,N=y/v,k=(2*au-v)/2,B=gr(l)?l:gr(c)?c:null;c.x-=L*k,c.z-=N*k,l.x+=L*k,l.z+=N*k;const V=c.vx*L+c.vz*N,X=-l.vx*L-l.vz*N,F=X+V;if(F<=0)return;const ne=F*1.69/(1/c.mass+1/l.mass),oe=(W,re)=>{const ae=re.active==="ring"&&re.index===2,I=re.active==="shield",j=re.active==="anchor",le=W.active==="ring",E=(.6*W.hit+.4*W.speed)*(.7+W.fit*.005)*(.6+W.energy*.004)*(1+(jr(W)-1)*.68)*(ae?W.buff>0?.42:.7:1)*er(.48+F*.055,.55,1.42),z=yn(re)?2.4:1.5,$=le?[1,3.1,1.55,2,1.28,1.35,1.4,z][W.index]:W.active==="rush"?1.65:1,ee=le?[2.6,1,1,1.6,1,1.3,1,z][W.index]:W.active==="shove"?2.1:1,K=(I?.7:j?.3:1)*(re.stationed?.8:1),Ae=E*.034*(1.5-re.guard/100)*$*(W.sling>0?1.25:1),fe=I?Ae*Ks.reflect:0,Re=E*.064*(1.5-re.bal/100)*o.slide*ee*(W.sling>0?1.5:1)*K;return{damage:Ns(Ae-fe),absorbed:Ns(fe),stagger:er((Ae-fe)*.076,.16,.9),push:Re,recoil:ae?.63:K,slow:le&&W.index===4&&!j}},pe=oe(c,l),xe=oe(l,c);function Ne(W,re,ae){const I=(ne*re.recoil+(T?re.push:0))/W.mass;W.vx+=ae*L*I,W.vz+=ae*N*I,T&&(W.grace=.45,W.sling>0&&(W.launches++,W.sling=0),W.parryReady=!1,W.recoil=er(re.push*.035,.03,.32),W.stagger=re.stagger,W.energy=Math.max(0,W.energy-re.damage),re.slow&&(W.slow=2.5),W.loss+=re.damage,W.active!=="anchor"&&(W.buff=0,W.active=null,W.chasing=!1))}const ke=c.active==="ring"?c.index:l.active==="ring"?l.index:-1,Ve=ke>=0,Z=ul,se=Z(c)||Z(l),Se=(W,re,ae)=>T&&W.parryReady&&!Z(re)&&!re.stun&&ae>F*.25,Te=Se(c,l,X)?c:Se(l,c,V)?l:null,_e=Te?.active==="shield"?Te:null,Be=Te&&(!_e||ml(_e))?Te===c?l:c:null,Ke=_e===c?xe.absorbed:_e===l?pe.absorbed:0;if(_e){const W=_e===c?pe:xe;W.damage+=Ke,_e.cooldown=_e.attackWait=_e.recovery=0,_e===l&&(f=h.time+.45)}const D=B&&(B===l?V:X)>0?B:null,ie=c.sling>0||l.sling>0,Q=c.chasing||l.chasing||ie;function J(W,re,ae,I){if(!T||Z(re)||W.stun)return;const j=W.active==="ring";if((I>F*.25||W.chasing)&&Gv(re,h.events,j&&W.index===5),j&&W.index===6){const le=Math.min(100-W.energy,6,ae.damage*2);W.energy+=le,h.events.push({kind:"heal",s:W,healed:le})}}J(c,l,pe,V),J(l,c,xe,X),Ne(c,xe,-1),Ne(l,pe,1),T&&(h.hits++,m=ou,g=_e,Be===l&&P(c,l,L,N,F),Be===c&&P(l,c,-L,-N,F),D&&C(D),h.events.push({kind:"hit",shield:_e,reflected:Ke,parried:Be,ejected:D,sling:ie,blocked:se,boosted:Q,added:Fs(c,gn.hit),rivalAdded:Fs(l,gn.hit),nx:L,nz:N,ground:t,intensity:er(.12+F/20+(Ve?.21:0),.16,1),x:(c.x+l.x)*.5,z:(c.z+l.z)*.5,special:Ve,ability:ke,ab:pe.damage,ba:xe.damage}))}return h.step=(x,y)=>{if(!h.launched||h.result)return;h.time+=x,m-=x,Xv(h,i),S(),b(c,l,x,y),b(l,c,x,null),A(),su(c,l,x,h.events),su(l,c,x,h.events),M(c,x),M(l,x);const v=c.out||c.energy<=0,T=l.out||l.energy<=0;if(T||v||h.time>=90){const L=T||v?Number(T)-Number(v):Math.sign(c.energy-l.energy),N=T&&v?"Çift eleme":c.out||l.out?"Arena dışı":T||v?"Dönüş durdu":"Süre doldu";h.result={winner:L,reason:N}}},h}const yh=[16756265,16726380,6815694,9547007,7925759,15891455,10419777,16730160],Zv=2*Math.PI,bi=36;function Jv(){const n=new yt,e=new wt(new Float32Array(bi*9),3),t=new wt(new Float32Array(bi*9),3);e.setUsage(hd),n.setAttribute("position",e),n.setAttribute("color",t);const i=[];for(let s=0;s<bi-1;s++)for(const a of[3*s,3*s+1])i.push(a,a+1,a+3,a+3,a+1,a+4);n.setIndex(i);const r=new _t(n,new kt({transparent:!0,vertexColors:!0,blending:cr,depthWrite:!1,side:zt}));return r.frustumCulled=!1,r}function jv(n){const e=new un,t=Array.from({length:6},Jv);e.add(...t),n.add(e);const i=new $e;let r,s,a,o,u,c,l;function h(){e.visible=!1}h();function f(_){s=_.slot==="special"?_.s.index:_.move.id,i.set(yh[s]??(s==="rush"?16746041:16765558)),a=s===4?6:s===5||s===0?4:s==="shove"||s===6||s===3?3:2,o=_.angle,u=_.x,c=_.z,r=0,l=_.slot==="special"?.68:.45,e.visible=!0,t.forEach((g,d)=>{if(g.visible=d<a,!g.visible)return;const{color:p}=g.geometry.attributes;for(let S=0;S<bi;S++){const b=Math.sin(S/(bi-1)*Math.PI)**.5;p.setXYZ(S*3,0,0,0),p.setXYZ(S*3+1,b*i.r*1.7,b*i.g*1.7,b*i.b*1.7),p.setXYZ(S*3+2,b*(i.r+.64),b*(i.g+.64),b*(i.b+.64))}p.needsUpdate=!0})}function m(_,g){if(!e.visible)return;if(r>=l)return h();const d=r/l;r+=g,(_.chasing||s===2)&&(u=_.x,c=_.z,_.chasing&&(o=Math.atan2(_.vz,_.vx))),e.position.set(u,0,c),e.rotation.y=-o;for(let p=0;p<a;p++){const S=t[p],b=S.geometry.attributes.position,M=p%2?1:-1,P=Zv*p/a;S.material.opacity=Math.min(1,(1-d)*2.1);for(let C=0;C<bi;C++){const A=C/(bi-1),x=1-A;let y=P+d*6-A*2,v=1+d*.75,T=.6,L=.26;switch(s){case"rush":y=M*(.19+A*2.7+d*.68),v=1.08+A*A*1.64+d*.38,T=.32+.59*A;break;case"shove":{const V=Math.max(0,d-p*.14);y=(A-.5)*2.83,v=.9+V*2,T=.16+p*.18,L=.25;break}case 0:y=Math.PI+M*(.95-A*.78),T=.42+Math.floor(p/2)*.31+.22*Math.sin(9*d+A*4),v=1+A*(3-p*.42)+d*.35;break;case 1:y=M*((A-.46)*2.56+.67-2*d),T=.4+(M*(A-.5)+.5)*.46,v=1.15+d*.75,L=.42;break;case 2:y=P+A*2.7+d*8,T=.76+.5*Math.sin(y),v=1.24;break;case 3:y=M*(.14+p*.27+A*2.5)+Math.sin(Math.round(A*8)*16+p+d*22)*.17,v=1+A*1.54,L=.16;break;case 4:y=P+.24*x+d*1.6,v=.87+A*(.64+1.25*d),T=.32+.6*A,L=.34;break;case 5:y=P-A*3.9+d*10,T=.13+A*1.42,v=.9+A*.72+d*.48;break;case 6:y=P+d*6+A*3.6,v=.65+x*1.7*(1-d),T=.22+A*.78;break;case 7:y=M*(.05+1.98*A),v=(1.01+d*.43)/Math.max(.62,Math.cos(y)),T=.33+.56*A,L=.45;break}const N=Math.cos(y),k=Math.sin(y),B=L*Math.sin(Math.PI*A)**.6;b.setXYZ(C*3,(v-B)*N,T-.1,(v-B)*k),b.setXYZ(C*3+1,(v-B*.21)*N,T,(v-B*.21)*k),b.setXYZ(C*3+2,v*N,T+.03,v*k)}b.needsUpdate=!0}}return{cast:f,update:m,reset:h}}const Qv=new U(0,1,0),Hr=new U,ex=new U(0,0,1),Jn={blending:cr,transparent:!0,depthWrite:!1};function tx(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(const[i,r]of[[0,1],[.13,.97],[.26,.55],[.48,.17],[.8,.05],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+r+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Xu(n)}function nx(n,e){const t=new un;n.add(t);function i(){const P=new tp(new Hu({...Jn,map:e,depthTest:!1}));return P.renderOrder=4,t.add(P),P}const r=i(),s=i(),a=new _t(new Li(.95,1,80),new kt({...Jn,side:zt}));a.rotation.x=-Math.PI/2,a.position.y=.051,t.add(a);const o=new na(new Ii(.021,.021,1),new kt({...Jn}),64),u=new na(new ma(.065),new kt({transparent:!0,depthWrite:!1}),20),c=new xt,l=[],h=[];for(const P of[o,u])P.frustumCulled=!1,t.add(P);const f=new wt(new Float32Array(324),3),m=new op(new yt().setAttribute("position",f),new Wu({...Jn,color:12446463}));m.frustumCulled=!1,t.add(m);function _(P,C){let A=0;for(let x=0;x<6;x++){const y=P+x*Math.PI/3,v=(1+Math.random()*.9)*C;let T=0,L=.7,N=0;for(let k=1;k<=9;k++){f.setXYZ(A++,T,L,N);const B=k/9,V=.48*(Math.random()-.5);T=v*B*Math.cos(y)+V*Math.sin(y),N=v*B*Math.sin(y)-V*Math.cos(y),L=.75+Math.sin(B*Math.PI)*.5+Math.random()*.21,f.setXYZ(A++,T,L,N)}}f.needsUpdate=!0}let g=0,d=0,p=1,S=!1;t.visible=!1;function b(P){const{x:C,z:A,nx:x,nz:y,intensity:v,special:T,ground:L}=P;S=P.kind==="wall",g=0,d=(.32+.68*v)*(S?.56:T?1.36:P.boosted?1.16:1),t.position.set(C,0,A),t.visible=!0;const N=P.shield&&P.parried?16764760:P.blocked?5630719:P.boosted&&!T?16733985:yh[P.ability]??[16742937,6225907,9166847][L];a.material.color.set(P.sling&&!P.shield?16766549:N),r.material.color.set(T?N:L===0?16756289:12843775),s.material.color.set(16774877),s.material.rotation=Math.atan2(-y,x)*.14,l.length=0,h.length=0;const k=Math.atan2(y,x);m.visible=P.ability===3,m.visible&&_(k,d);const B=Math.min(64,Math.round(12+38*d));for(let X=0;X<B;X++){const F=k+(S?0:X%2?Math.PI/2:-Math.PI/2)+(Math.random()-.5)*2.91,ne=(2+Math.random()*7.5)*(.64+d*.62);l.push({vx:Math.cos(F)*ne,vz:Math.sin(F)*ne,vy:Math.random()*5.5+.3,life:.16+Math.random()*.4,thickness:.58+Math.random()*.87}),o.setColorAt(X,new $e(X%3?16764798:X%2?16777215:N).multiplyScalar(1.9))}o.instanceColor.needsUpdate=!0,p=.55+d;const V=Math.min(20,Math.ceil(15*d));for(let X=0;X<V;X++){const F=Math.random()*Math.PI*2,ne=Math.random()*5+1;h.push({vx:Math.cos(F)*ne,vz:Math.sin(F)*ne,vy:Math.random()*3.85+1,r:.5+Math.random()}),u.setColorAt(X,new $e([13271889,13172727,13761279][L]).multiplyScalar(.45+.65*Math.random()))}u.instanceColor.needsUpdate=!0}function M(P){if(!t.visible)return;const C=g;if(g+=P,C>.63){t.visible=!1;return}m.visible&&(m.material.opacity=Math.max(0,1-C/.255)*(.85+.15*Math.cos(C*100)),m.visible=C<.255);for(const A of[r,s])A.position.y=.64,A.material.opacity=Math.max(0,1-C/(A===r?.24:.145))*Math.min(d,1),A.scale.set(A===s?5*p:2.14*p,A===s?.29*p:2.14*p,1);a.scale.setScalar((.29+2.15*(1-Math.exp(-C*7)))*p),a.material.opacity=Math.max(0,1-C/.36)*.76;for(const[A,x]of[[o,l],[u,h]]){const y=A===o;let v=0;for(const T of x){const L=(y?.64:.13)+T.vy*C-10*C*C;if(L<.03||y&&C>=T.life)continue;const N=(1-Math.exp(-C*2.4))*.417;if(c.position.set(T.vx*N,L,T.vz*N),y){Hr.set(T.vx,T.vy-20*C,T.vz).normalize(),c.quaternion.setFromUnitVectors(ex,Hr);const k=1-C/T.life,B=T.thickness*k;c.scale.set(B,B,(.16+.32*d)*k)}else c.rotation.set(T.vx*C*3,T.vz*C*2,C*8),c.scale.set(T.r,T.r*.51,T.r*.76);c.updateMatrix(),A.setMatrixAt(v++,c.matrix)}A.count=v,A.instanceMatrix.needsUpdate=!0}u.material.opacity=Math.max(0,1-C/.57)}return{start:b,tick:M,reset(){t.visible=!1}}}function ix(n){const e=tx(),t=Array.from({length:4},()=>nx(n,e));let i=0;return{emit(r){t[i++%t.length].start(r)},tick(r){t.forEach(s=>s.tick(r))},reset(){t.forEach(r=>r.reset())}}}function rx(n){const e=new un;n.add(e);const t=new _t(new Ul(1.13,1),new kt({...Jn,wireframe:!0,color:3591935})),i=new _t(new _a(1.126,24,12),new kt({...Jn,color:3329791,opacity:.17}));e.add(t,i);const r=Array.from({length:3},(g,d)=>{const p=new Li(.94+d*.053,.955+d*.053,46,1,d*2.094,1.46),S=new _t(p,new kt({...Jn,side:zt}));return S.rotation.x=-Math.PI/2,e.add(S),S}),s=new yt,a=24,o=new wt(new Float32Array(a*6),3),u=new wt(new Float32Array(a*6),3),c=[];for(let g=0;g<a-1;g++){const d=g*2;c.push(d,d+1,d+2,d+2,d+1,d+3)}s.setIndex(c),s.setAttribute("position",o),s.setAttribute("color",u);const l=new _t(s,new kt({...Jn,vertexColors:!0,side:zt}));l.frustumCulled=!1,n.add(l);const h=[],f=new $e;function m(g){f.set(g),h.length=0,l.visible=!1,e.visible=!1,r.forEach(d=>d.material.color.copy(f))}function _(g,d,p){const S=g.buff>0||g.sling>0?1.5:1;e.position.set(g.x,.71,g.z),e.rotation.y=g.spin*.34,e.visible=p&&!g.out&&g.energy>0,e.scale.setScalar(g.buff?1.12:1),t.visible=i.visible=g.active==="shield"||g.active==="anchor"||g.active==="ring"&&g.index===2;const b=ml(g);t.material.color.set(b?16763456:g.active==="anchor"?3997646:4509183),t.material.opacity=b?.86:.4+.17*Math.sin(15*g.buff),i.material.color.set(b?16757017:3329791),r.forEach((M,P)=>{M.material.opacity=(1-P*.22)*Math.min(1,g.rpm/490)*S,M.material.color.set(b?16768883:t.visible?6683391:g.sling>0?16765522:g.stationed?5242816:g.chasing?16747061:g.slow>0?10139631:f)});for(const M of h)M.age+=d;for(e.visible&&h.unshift({x:g.x,z:g.z,age:0});h.length>a||h.at(-1)?.age>.285;)h.pop();if(l.visible=h.length>1,!!l.visible){for(let M=0;M<h.length;M++){const P=h[M],C=h[Math.min(M+1,h.length-1)],A=h[Math.max(0,M-1)],x=(1-P.age/.285)*(1-M/a);Hr.set(C.x-A.x,0,C.z-A.z).cross(Qv).normalize().multiplyScalar(.5*x*S);for(let y=0;y<2;y++){const v=y?1:-1,T=2*M+y;o.setXYZ(T,P.x+Hr.x*v,.048,P.z+Hr.z*v);const L=.89*S*x;u.setXYZ(T,f.r*L,f.g*L,f.b*L)}}o.needsUpdate=!0,u.needsUpdate=!0,s.setDrawRange(0,(h.length-1)*6)}}return{reset:m,update:_}}const lu=2*Math.PI,Os=160,mi=4389820,tr=16762696,lo=16742489;function sx(n){function e(p,S,b,M,P=!1){const C=new _t(p,new kt({color:S,opacity:M,transparent:!0,side:zt,depthWrite:!1,blending:P?cr:Ti}));return C.position.y=b,n.add(C),C}function t(p,S,b,M,P,C=!1){const A=new Li(p-S,p,Os).rotateX(-Math.PI/2);return e(A,M,b,P,C)}const i=t(jt.radius,jt.radius-.001,.007,mi,.12),r=t(jt.radius,.045,.018,mi,.86),s=t(jt.radius+.105,.085,.02,mi,1,!0),a=t(jt.radius,.04,.026,mi,.8,!0),o=new na(new Ii(.026,.024,.105),new kt({color:mi,transparent:!0,opacity:.84}),40),u=new xt;for(let p=0;p<40;p++){const S=p*lu/40;u.position.set(Math.sin(S)*1.66,.022,Math.cos(S)*1.66),u.rotation.y=S,u.updateMatrix(),o.setMatrixAt(p,u.matrix)}n.add(o);const c=[jt.inner,jt.outer].map(p=>t(p,.025,.013,tr,.4)),l=t(Br+.72,Br+.72-hl,.011,16720954,.17),h=t(hl,.055,.029,16728918,.8),f=t(1.2,.105,.11,tr,1),m=[t(5.55,.071,.022,tr,.97),t(5.44,.052,.025,lo,.93)],_=[0,1].map(()=>t(1.1,.07,.08,tr,.94,!0)),g=new na(new ma(.037),new kt({color:mi,transparent:!0,opacity:.92,blending:cr,depthWrite:!1}),26);g.frustumCulled=!1,n.add(g);function d(p,S){const{a:b,b:M}=p,P=b.capture>0?b:M.capture>0?M:null,A=yn(b)&&yn(M)?16753206:P===M?lo:mi,x=P?.stationed,y=S*1.2%1;for(const T of[i,r,s,a,o,g])T.material.color.set(A);if(s.geometry.setDrawRange(0,Math.floor((P?.capture||0)*Os)*6),i.material.opacity=(x?.32:P?.17:.075)+Math.sin(S*4)*.034,a.visible=!!x,a.scale.setScalar(1+.46*y),a.material.opacity=1-y,o.rotation.y=S*(x?.65:.09),g.visible=!!x,x){for(let T=0;T<26;T++){const L=(S*1.35+T*.619)%1,N=S*.81+T*2.39;u.position.set(Math.cos(N)*1.23,.1+L*1.48,Math.sin(N)*1.23),u.scale.set(1-L,2.6*(1-L),1-L),u.updateMatrix(),g.setMatrixAt(T,u.matrix)}g.instanceMatrix.needsUpdate=!0}for(const T of c)T.visible=!b.stun&&!M.stun&&(qt(b.route)||b.lap>.22);const v=b.stun>0?b:M.stun>0?M:null;if(l.visible=h.visible=f.visible=!!v&&!p.result,l.visible){const T=gr(v),L=Math.sin(S*19);l.material.opacity=(T?.32:.15)+.055*L,h.material.opacity=.85+L*.15,f.position.set(v.x,.11,v.z),f.material.color.set(T?16724804:tr),f.geometry.setDrawRange(0,Math.ceil(v.stun/xh*Os)*6)}[b,M].forEach((T,L)=>{const N=m[L],k=_[L];N.visible=!v&&T.lap>.025&&(qt(T.route)||T.lap>.22),N.geometry.setDrawRange(0,Math.floor(T.lap*Os)*6),N.rotation.y=-Math.atan2(T.z,T.x)-(T.winding<0?T.lap*lu:0),k.visible=!T.stun&&!T.out&&(T.sling>0||T.braking>0||!!T.intent),k.position.set(T.x,.08,T.z),k.scale.setScalar(1.08+Math.sin(S*17)*.1),k.material.color.set(T.intent?16722968:T.braking>0?lo:tr)})}return d}const Wn=2*Math.PI;function ax(n){const e=document.createElement("canvas");e.width=e.height=1536;const t=e.getContext("2d");t.translate(768,768);let i=1123;function r(){return i=i*16807%2147483647,i/2147483647}const s=t.createRadialGradient(-120,-190,0,0,0,687),[a,o,u,c]=[["#ab7650","#684432","#342522","#ff6927"],["#418f98","#245667","#092831","#1cfad6"],["#8eb5cd","#507795","#1a3252","#5bd2ff"]][n];s.addColorStop(0,a),s.addColorStop(.71,o),s.addColorStop(1,u),t.fillStyle=s,t.fillRect(-768,-768,1536,1536);const l=(g,d,p,S=0,b=Wn)=>{t.strokeStyle=p,t.lineWidth=d,t.beginPath(),t.arc(0,0,g,S,b),t.stroke()},h=t.getImageData(0,0,1536,1536),f=h.data;for(let g=0;g<f.length;g+=4){let d=1+(r()-.5)*[.41,.038,.15][n];for(let p=0;p<3;p++)f[g+p]*=d}if(t.putImageData(h,0,0),n===0)for(let g=0;g<12500;g++)t.fillStyle=r()<.5?"#25131646":"#ffdda831",t.beginPath(),t.ellipse(r()*1332-666,r()*1332-666,r()**4*6+.6,r()*2+.7,r()*Wn,0,Wn),t.fill();else if(n===1){t.save(),t.rotate(.56);for(let g=0;g<27;g++)t.fillStyle="#78f4ff0c",t.fillRect(r()*1440-720,-720,r()*120,1440);t.strokeStyle="#a4ffff37",t.lineWidth=2;for(let g=-8;g<9;g++)t.beginPath(),t.moveTo(-720,g*100),t.lineTo(720,g*100),t.stroke(),t.rotate(Math.PI/2);t.restore()}else{let g=function(d,p,S,b,M){t.strokeStyle="#d0f5ff71",t.lineWidth=M;for(let P=0;P<b;P++){const C=S+r()-.5,A=r()*29+5;t.beginPath(),t.moveTo(d,p),d+=Math.cos(C)*A,p+=Math.sin(C)*A,t.lineTo(d,p),t.stroke(),M>1&&r()>.68&&g(d,p,S+r()*2.8-1.4,5,M*.44)}};var _=g;for(let d=0;d<40;d++){let p=r()*Wn;g(Math.cos(p)*660,Math.sin(p)*660,p+Math.PI,r()*24,r()*2.6+1)}}for(let g=0;g<490;g++){let d=r()*Wn;l(r()*620,r()*2,"#ffffff0c",d,d+r()*1.2)}for(const g of[151,166,437,600,606])l(g,3,"#f2efdd54");for(let g=0;g<8;g++){let d=g*Wn/8;l(536,4,"#fffeec96",d+.033,d+.751),l(534,14,"#ecfdff68",d+.12,d+.16),l(534,14,"#ecfdff68",d+.18,d+.22),l(598,20,"#fff8dce0",d-.007,d+.007),l(171,9,"#ffffff88",d+.07,d+.65)}t.fillStyle="#ffffff42",t.fill(new Path2D("M-108 -78H-57L-1 17 57 -78H108L2 88ZM-33 -78H33L0 -26Z")),l(745,208,"#0a0d14"),l(661,14,"#636c7a"),l(666,3,"#c0c6d2"),l(690,37,"#252a33"),l(733,9,"#353e51"),t.shadowColor=c,t.shadowBlur=18,l(640,6,c);for(let g=0;g<12;g++){let d=Wn*g/12;l(692,11,c,d+.05,d+.48)}t.shadowBlur=0;for(let g=0;g<180;g++){let d=Wn*g/180;l(715,8,"#9da7b179",d,d+.009),g%15===0&&(l(683,70,"#38404c",d-.023,d+.023),l(681,68,"#121721",d-.017,d+.017),l(684,13,"#747f8e",d-.01,d+.01))}const m=new Xu(e);return m.colorSpace=Xt,m.anisotropy=4,m}const zs=(n,e={})=>new kt({color:n,...e});let ks;function ox(){if(ks)return ks;const n=new uh({alpha:!0,antialias:!0}),e=new el,t=kv();hh(e,n);const i=[],r=[],s=[],a=ix(e),o=new U,u=new _t(new da(7.05,6.94,.4,128),new ih({color:3423558,metalness:.78,roughness:.37}));u.position.y=-.22,e.add(u);const c=zs(16777215),l=new _t(new sa(7.05,128),c);l.rotation.x=-Math.PI*.5,e.add(l);const h=sx(e),f=new un;e.add(f);const m=(v,T,L,N,k)=>{const B=new _t(v,T);return e.add(B),B.position.set(L,N,k),B},_=new Li(.965,1,64),g=m(_,zs(16777215,{transparent:!0,opacity:.48}),0,.035,0);g.rotation.x=-Math.PI/2,g.scale.setScalar(.41),g.visible=!1;for(let v=0;v<2;v++){const T=m(new sa(.84,36),zs(197637,{transparent:!0,opacity:.66}),0,.026,0);T.rotation.x=-Math.PI/2;const L=m(new Li(.91,.96,64),zs(16777215),0,.055,0);L.rotation.x=-Math.PI/2,r.push({halo:L,shade:T,wake:rx(e),attack:jv(e)})}let d=0,p=0,S=0,b=0,M=0;const P=[];function C(v,T,L){v.replaceChildren(n.domElement),f.clear(),s.length=0,P.length=0,L.forEach((N,k)=>{const B=ol(N.ids,hn(N));B.scale.setScalar(.35),f.add(B),s.push(B);const V=Ei[hn(N)[0]];r[k].hue=V,r[k].halo.material.color.set(V),r[k].wake.reset(V),r[k].attack.reset();let X=document.createElement("span");X.className="marker",X.innerText=k?"CPU":"SEN",X.style.setProperty("--hue",V),P.push(X),v.appendChild(X)}),c.map=i[T]??=ax(T),c.needsUpdate=!0,a.reset(),g.visible=!1,d=0,S=0}function A(v){v.slot!=="defense"&&r[v.s.sign===1?0:1].attack.cast(v)}function x(v){const T=(v.sling?1.4:1)*v.intensity*(v.kind==="wall"?.035:v.special?.245:.124);d=Math.max(T,d),S=Math.max(S,T*.34),a.emit(v)}function y(v,T,L){const{clientWidth:N,clientHeight:k}=n.domElement;if(!k||!N)return;p+=T,v.launched&&T>0&&(M=Math.max(0,Math.min(25,M+(T>.042?1:-.05))));const B=M>15?740:M>8?980:1500,V=Math.min(devicePixelRatio,1.5,B/Math.max(N,k));(n.domElement.width!==Math.floor(N*V)||n.domElement.height!==Math.floor(k*V))&&n.setSize(Math.floor(N*V),Math.floor(k*V),!1),b=v.result?b+T:0;const X=t.draw(N,k,d,S);S*=Math.exp(-T*8),d*=Math.exp(-T*11),g.visible=!!L,L&&g.position.set(L.x,.032,L.z),[v.a,v.b].forEach((F,ne)=>{const oe=s[ne],pe=r[ne],xe=.057+(F.stun>0?.23:0)+F.stagger*.33+Math.pow(1-F.energy*.01,4)*.37;oe.position.set(F.x,.564,F.z),oe.rotation.set(Math.cos(p*7)*xe,F.spin,Math.sin(p*7)*xe,"ZXY"),v.launched||(oe.rotation.y=p*.39*F.sign),F.energy===0&&(oe.rotation.z=1.1*Math.min(1,b*4)),F.out&&(oe.position.x+=F.vx*b*.73,oe.position.z+=F.vz*b*.73,oe.position.y+=5*b-10*b**2,oe.rotation.z+=b*8),pe.shade.visible=pe.halo.visible=!F.out,pe.shade.position.set(F.x,.028,F.z),pe.halo.position.set(F.x,.052,F.z),pe.halo.scale.setScalar(F.buff>0?1.21+Math.sin(p*20)*.12:1),pe.attack.update(F,T),pe.wake.update(F,T,v.launched&&!v.result),pe.halo.material.color.set(F.slow>0?10991871:pe.hue);const Ne=o.set(F.x,1.76,F.z).project(X),ke=F.stun>0?gr(F)?"edge":"stun":void 0;P[ne].dataset.stun!==ke&&(ke?P[ne].dataset.stun=ke:delete P[ne].dataset.stun,P[ne].textContent=ke==="edge"?ne?"VUR!":"TEHLİKE":ke?"SERSEM":ne?"CPU":"SEN"),P[ne].style.left=(Ne.x+1)*50+"%",P[ne].style.top=(1-Ne.y)*50+"%",P[ne].style.opacity=v.result||Math.abs(Ne.x)>1||Math.abs(Ne.y)>1||Math.abs(Ne.z)>1?0:1}),h(v,p),a.tick(T),n.render(e,X)}return ks={draw:y,setup:C,burst:x,cast:A,view:t,canvas:n.domElement},ks}const cu={KeyF:"center",KeyZ:"left",KeyX:"right"};function uu(n){const e=(t,i,r,s,a)=>`<button data-do="route" data-route="${t}" title="${a}" aria-pressed="false">${n(s)}<span>${r}</span><kbd>${i}</kbd></button>`;return`<div class="routes"><div class="route-heading">Rota <button class="route-help" aria-label="Hareket taktikleri" data-do="guide">${n("CircleHelp")}</button></div>
 ${e("center","F","Merkezi tut","Crosshair","Ortayı 0,85 sn tut. Devir ve enerji kazan.")}
 ${e("left","Z","Sol tur","RotateCcw","Saat yönünün tersine tur at. Tam turdan sonra 4 sn içinde vur.")}
 ${e("right","X","Sağ tur","RotateCw","Saat yönünde tur at. Tam turdan sonra 4 sn içinde vur.")}
 <span id="route-hint">Bir rota seç veya kendin yönlendir</span></div>`}function co(n){for(const t of document.querySelectorAll("[data-route]"))t.setAttribute("aria-pressed",String(t.dataset.route===n));const e=document.querySelector("#route-hint");e&&(e.textContent=n==="center"?"Tek başına kal, hız ve enerji kazan":n?"Tam turdan sonra saldır":"Bir rota seç veya kendin yönlendir")}function lx(n,e){return n.stun>0?"Sersem · "+(Math.ceil(n.stun*10)/10).toFixed(1).replace(".",",")+" sn":n.intent?n.set[n.intent.slot].name+" geliyor!":n.disrupted?"Kasırga · "+n.disrupted.toFixed(1).replace(".",",")+" sn":n.slow?"Kilitlendi":n.wallDrag>.1?"Duvardan sekti":n.braking>0?"Sert dönüş":n.sling>0?"Sapan · "+n.sling.toFixed(1).replace(".",",")+" sn":yn(n)&&yn(e)?"Merkez çekişmeli":n.stationed?n.charge<100?"Merkez +5/sn":"Merkez · Tam şarj":n.capture>0?"Merkez %"+Math.floor(100*n.capture):n.chasing?"Hücum":qt(n.route)||n.lap>.18?(n.winding<0?"↺":"↻")+" Tur %"+Math.floor(n.lap*100):Hv[n.route]??"Elle kontrol"}function cx(n,e,t){const i=document.getElementById("move"+t);if(n.active==="shield"){const o=ml(n);i.dataset.tone=o?"perfect":"shield",i.textContent=o?"Kalkan · Sersemletir":"Kalkan · "+(Math.ceil(n.buff*10)/10).toFixed(1).replace(".",",")+" sn";return}const r=lx(n,e),s=Math.round((jr(n)-1)*100),a=gr(n)?"exposed":n.stun>0||n.wallDrag>.1||n.braking>0||n.intent?"warning":n.sling>0?"sling":n.capture>0?"claim":"";i.dataset.tone=a,i.textContent=r+(!n.stun&&!n.intent&&s?"  ·  "+(s>0?"+":"−")+"%"+Math.abs(s):"")}const ux=`<h2>Hareket taktikleri</h2>
 <h3>E · Kalkanla karşıla</h3><p>Kalkan 2 saniye içinde gelen ilk saldırının %65’ini geri yansıtır. Tüm bekleme sürelerin sıfırlanır. Kalkan ilk 0,3 saniye altın rengindedir. Bu anda isabet eden rakip 1,5 saniye sersemler. Maviye dönünce yalnızca hasarı yansıtır ve süreleri sıfırlar.</p>
 <h3>Kenarda bitir</h3><p>Sersemleyen rakip kırmızı şeride girince “Vur!” işareti çıkar. Q ile ya da kendin yönlendirerek tekrar vur. Çapa da ilk saldıranı sersemletir. Normal vuruşta duvara çarpan topaç yavaşlayarak seker.</p>
 <h3>F · Merkezi tut</h3><p>Yeşil halkada 0,85 saniye tek başına ve yavaş kal. Devrin önce %15, sonra %30’a kadar artar. Merkezi tutarken her saniye 1,5 dönüş enerjisi ve 5 yetenek enerjisi kazanır, %20 daha az savrulursun. Rakip de girerse üstünlük kesilir.</p>
 <h3>Z / X · Sol veya sağ tur</h3><p>Kesintisiz dönerken zemin enerjini tüketmez. Her tam tur +%20 devir kazandırır. İki turda +%40’a ulaşırsın. Rakibin yolunu kesip vurursan tur ilerlemesi ve tur bonusu sıfırlanır. Tam turdan sonra 4 saniye içinde çarp. Sapan vuruşu %25 daha fazla hasar ve %50 daha güçlü itiş sağlar.</p>
 <h3>Ani yön değişimi</h3><p>Hızla ters yöne çekersen biriken tur avantajını kaybedersin. Devrin %25 düşer ve 1,2 saniyede toparlanır. Geniş dönerek hızını koru.</p>
 <p>Aynı rotaya yeniden basarak takibe dön. Serbest kamerada da rota seçebilirsin. Altın kalkan için E’ye darbeden hemen önce bas.</p>`,hu={attack:"Q",defense:"E",special:"Boşluk"},fu={KeyQ:"attack",KeyE:"defense",Space:"special",Digit1:"attack",Digit2:"defense",Digit3:"special"},St=n=>document.querySelector(n);function hx({player:n,id:e,series:t,icon:i,goHome:r,esc:s,botId:a=0,difficulty:o=0,profile:u,reward:c,modify:l}){const h=ox(),f=h.view,m=St("#battle"),_=St("#battle-info"),g=St("#match");let d,p,S,b,M,P=!1,C=null,A=null,x=0,y=0,v=0,T=0,L,N=0,k=0;const B=new AbortController,V=(I,j,le)=>I.addEventListener(j,le,{signal:B.signal}),X=Bv(f,h.canvas,V,()=>f.enabled&&["run","ready"].includes(S)),F=new Set,ne=s(n.name),oe=(I,j,le="thin")=>`<button class="${le}" data-do="${I}">${j}</button>`,pe=()=>t?`Tur ${e+1}/3 &nbsp; · &nbsp; ${b[0]} – ${b[1]}`:"Hızlı maç",xe=(I,j=1.35)=>{_.textContent=I,T=j,_.classList.toggle("visible",!!I)};function Ne(){const I=St("#camera-bar");m.classList.toggle("free",f.enabled);const j=(R,E,z,$="")=>`<button data-do="${R}" title="${E}" aria-label="${E}">${i(z)}${$}</button>`,le=f.enabled?"Sabit kamera":"Serbest kamera";I.innerHTML=j("camera",le+" (C)","Camera",`<span>${le}</span><kbd>C</kbd>`)+(f.enabled?j("center","Ortala (R)","RotateCcw")+j("zoom-in","Yakınlaş","ZoomIn")+j("zoom-out","Uzaklaş","ZoomOut"):"")}function ke(I){["run","ready"].includes(S)&&(I==="camera"?(f.toggle(!f.enabled),C=null,F.clear(),X(),Ne(),xe(f.enabled?"Serbest kamera":"Sabit kamera")):I==="center"?f.reset():f.dolly(I==="zoom-in"?-.22:.22))}function Ve(I){S!=="run"&&S!=="ready"||(A=A===I?null:I,A&&(C=null,f.enabled||F.clear()),co(A))}function Z(){b=[0,0],M=!1,P=!1,t&&(e=0),se()}function se(){p=Mu(a,e,hn(n)[0]),k=0,N=0,d=Kv(n.ids,p.ids,e,1+Math.floor(Math.random()*101),u.levels,[n.loadout,p.loadout],zl(u.wins,o)),h.setup(St("#field"),e,[n,p]);const I=(j,le,R)=>`<div class="fighter" style="--fighter:${Ei[hn(j)[0]]}"><div><b>${s(j.name)}</b><strong id="e${R}">100</strong></div><div class="power"><div id="p${R}"></div></div><div class="readout">
      <span class="tach"><span id="rpm${R}">${le.rpm}</span> dev/dk</span>
      <small title="${le.fit.toLocaleString("tr-TR")} uyum">${R?"Sv. "+le.level:"Sen"} · ${le.skill.name}</small>
      <em class="mini-charge">${i("Zap")}<span id="charge${R}">0</span></em>
      </div><span class="motion-state" id="move${R}"></span></div>`;St("#hud").innerHTML=`${oe("exit",i("ArrowLeft"),"icon")}${I(n,d.a,0)}<div class="clock"><b id="seconds">1:30</b><small>${ln[e].name}</small></div>${I(p,d.b,1)}${oe("pause",i("Pause"),"icon")}`,St("#hud [data-do=exit]").ariaLabel="Atölyeye dön",St("#hud [data-do=pause]").ariaLabel="Duraklat",S="ready",A=null,X(),Ne(),F.clear(),C=null,v=0,y=0,xe(""),L=`${uu(i)}<div class="foot playpanel"><div><small>${pe()}</small><strong><span class="fixed-text">Yön seçmek için arenaya dokun</span><span class="free-text">Kamerayı sürükle, sonra fırlat</span></strong></div>${oe("launch",`Fırlat ${i("ChevronsRight")}`,"primary")}</div>`,g.innerHTML=L,h.draw(d,0)}function Se(I){S==="ready"&&(d.launch(I?.x,I?.z),_n("start"),S="run",Te())}function Te(){const I=d.a,j=Object.entries(I.set).map(([le,R])=>`<button data-do="${le}" class="action ${le}" title="${R.desc}" aria-label="${R.name} · ${R.cost} enerji">
      ${i(R.icon)}<span><b>${R.name}</b><small>${i("Zap")} ${R.cost} <i></i></small></span><kbd>${hu[le]}</kbd>
    </button>`).join("");g.innerHTML=`${uu(i)}<div class="deck">
      <div class="meter"><b>${i("Zap")}Yetenek enerjisi</b><div role="meter" aria-label="Yetenek enerjisi" aria-valuemin="0" aria-valuemax="${gn.max}" class="segments"><div></div></div><strong><span id="charge-val"></span> / ${gn.max}</strong><em id="charge-gain"></em></div>
      <div class="actions">${j}</div>
      </div>
      <div class="piloting"><small>${pe()}</small><span class="fixed-text">Sürükle veya WASD ile yönlendir</span><span class="free-text">Rota kontrolü</span></div>
      <div class="camera-guide free-text">Sürükle · Döndür<br>WASD · Kaydır<br>Tekerlek · Yakınlaş</div>`,co(A),Be()}function _e(I){if(S==="run"){if(!d.use(I)){const j=d.a;j.stun>0?xe("Sersemledin",.45):fl(j,I)<=0&&j.charge<j.set[I].cost&&xe(`${j.set[I].cost-j.charge} enerji gerekiyor`,.72);return}Be()}}function Be(){const I=d.a,j=St(".segments");if(j){j.getAttribute("aria-valuenow")!==String(I.charge)&&(j.setAttribute("aria-valuenow",I.charge),j.firstElementChild.style.width=I.charge+"%",St("#charge-val").textContent=I.charge);for(const[R,E]of Object.entries(I.set)){const z=St(`[data-do="${R}"]`),$=I.active===E.id,ee=fl(I,R);z.disabled=!Yn(I,R)||!!d.result,z.classList.toggle("active",$),z.classList.toggle("finish",R==="attack"&&!z.disabled&&gr(d.b)),z.style.setProperty("--wait",(ee&&I.recovery?Math.min(100,100*ee/I.recovery):0)+"%"),z.querySelector("i").textContent=$?"Aktif":ee?(Math.ceil(ee*10)/10).toFixed(1).replace(".",",")+" sn":""}}const le=Math.max(0,90-Math.floor(d.time));St("#seconds").textContent=Math.floor(le/60)+":"+String(le%60).padStart(2,"0"),[d.a,d.b].forEach((R,E)=>{cx(R,E===0?d.b:d.a,E),St("#charge"+E).textContent=R.charge,St("#e"+E).textContent=Math.ceil(R.energy);const z=St("#rpm"+E);z.textContent=R.rpm,z.parentNode.dataset.flow=R.flow??"",St("#p"+E).style.width=R.energy+"%"})}function Ke(I=!1){if(!(S!=="run"&&S!=="ready")){if(S="pause",X(),xe(""),qs(),F.clear(),C=null,I){g.innerHTML=`<div class="veil"><div class="result guide">${ux}${oe("resume","Devam et "+i("Play"),"primary")}</div></div>`;return}g.innerHTML=`<div class="veil"><div class="result"><h2>Maç duraklatıldı</h2><p>Çarpışma +20, duvardan sekme +5 enerji verir.</p><div class="pause-skills">${Object.entries(d.a.set).map(([j,le])=>`<div class="${j}"><b>${hu[j]} · ${le.name} · ${le.cost}</b>${le.desc}</div>`).join("")}</div><p>C ile kamerayı değiştir. Serbest kamerada sürükleyerek dön, iki parmakla veya tekerlekle yakınlaş, R ile ortala.</p>${oe("resume","Devam et "+i("Play"),"primary")}${oe("sound",aa()?"Sesi aç":"Sesi kapat")}${oe("home","Atölyeye dön")}</div></div>`}}function D(){if(S==="pause"){if(!d.launched){S="ready",g.innerHTML=L,co(A);return}S="run",y=0,Te()}}function ie(I=!0){const{winner:j,reason:le}=d.result;j&&I&&b[j===1?0:1]++,C=null,F.clear(),S="end",xe("");const R=!t||e===2,E=t&&R?Math.sign(b[0]-b[1]):j,z=t&&R?E>0?"Seriyi kazandın":E<0?"Seriyi kaybettin":"Seri berabere":E>0?"Kazandın":E<0?"Kaybettin":"Berabere",$=le==="Arena dışı"?j===1?"Kenarda sersemleyen "+p.name+" dışarı savruldu.":"Rakip, sersemlediğin sırada seni kenarda yakaladı.":le==="Dönüş durdu"?j===1?p.name+" durdu.":"Dönüş enerjin tükendi.":le+".";g.innerHTML=`<div class="veil"><div class="result"><small>${t?`Seri &nbsp; ${b[0]} – ${b[1]}`:ln[e].name}</small>
  <h1>${z}</h1><p>${$} ${d.time.toFixed(1).replace(".",",")} sn &nbsp; · &nbsp; ${d.hits} çarpışma</p>
  <div class="scorecard"><span>${ne}<b>${Math.ceil(d.a.energy)}</b></span><small>Dönüş</small><span>${p.name}<b>${Math.ceil(d.b.energy)}</b></span></div>
  <div class="motion-summary"><span>Merkez<b>${d.a.centerTime.toFixed(1).replace(".",",")} sn</b></span><span>Tam tur<b>${d.a.laps}</b></span><span>Sapan vuruşu<b>${d.a.launches}</b></span></div>
  <div class="earned">${i("Hexagon")} <strong>+${N} GP</strong><span>Toplam ${u.points} GP</span></div>
  ${R?oe("replay","Tekrar oyna "+i("RotateCw"),"primary"):oe("next",ln[e+1].name+" turuna geç "+i("ChevronRight"),"primary")}
  ${R?oe("upgrade","Parçaları geliştir "+i("ChevronsUp")):""}${!R&&!M?oe("swap","Parça değiştir · 1 hak"):""}${oe("home","Atölyeye dön")}</div></div>`}function Q(){if(M||e>=2)return;P=!0;const I=lr(n.ids,u.levels).fits[e+1],j=(le,R)=>`<div class="swap-row"><small>${le}</small>${Fn[R].map(([E],z)=>{let $=n.ids.slice();$[R]=z;const ee=lr($,u.levels).fits[e+1];return`<button data-do="choose" data-val="${R}${z}" ${z===n.ids[R]?"disabled":""}>${E} <b>${ee.toLocaleString("tr-TR")}</b></button>`}).join("")}</div>`;g.innerHTML=`<div class="veil"><div class="result change"><h2>Tek parça değiştir</h2><p>${ln[e+1].name} uyumun ${I.toLocaleString("tr-TR")}. Seçimin kalan turlarda geçerli.</p>${ni.map(j).join("")}${oe("cancel","Geri dön")}</div></div>`}function J(){!t||e===2||(P=!1,e++,se())}function W(I){if(I.kind==="interrupt")I.cyclone?xe("Kasırga · 1,8 sn hız bonusu yok",.86):I.s===d.a?xe("Turun bozuldu",.86):I.s===d.b&&!d.b.intent&&xe("Rakibin turunu kestin",.86);else if(I.kind==="heal")I.healed>0&&xe((I.s===d.a?n.name:p.name)+" · +"+I.healed.toFixed(1).replace(".",",")+" dönüş enerjisi",1);else if(I.kind==="warning")xe(p.name+" · "+I.move.name+" geliyor!",.72),_n("warning");else if(["brake","lap","claim"].includes(I.kind))I.s===d.a&&(xe({claim:"Merkez sende · +5 enerji/sn",lap:"Sapan hazır · 4 sn içinde vur",brake:"Sert dönüş · −%25 devir"}[I.kind],1.1),_n(I.kind));else if(I.kind==="ability")xe((I.s===d.a?n.name:p.name)+"  ·  "+I.move.name,1),h.cast(I),_n(I.slot);else{if(I.added&&(I.kind==="hit"||I.s===d.a)){const j=St("#charge-gain");j.textContent="+"+I.added,j.getAnimations().forEach(le=>le.cancel()),j.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(-18px)"}],{duration:640,easing:"ease-out"})}if(I.kind==="recharge")return;if(Uv({...I,x:f.stereo(I)}),I.shield){const j=I.reflected.toFixed(1).replace(".",","),le=I.shield===d.a,R=le?j+" hasar yansıttın":j+" hasar geri döndü",E=I.parried?le?"Rakip sersemledi":"Sersemledin":le?"Bekleme bitti":"Rakip hazır";xe(R+" · "+E,1.2)}else I.parried?xe(I.parried===d.b?"Savunma başarılı · Rakip sersemledi":"Savunmaya çarptın · Sersemledin",.95):I.sling&&xe("Sapan vuruşu",.75);I.parried?k=.28:(I.special||I.sling)&&(k=Math.max(k,.17)),h.burst(I)}}function re(){let I=Number(F.has("KeyD")||F.has("ArrowRight"))-Number(F.has("KeyA")||F.has("ArrowLeft")),j=Number(F.has("KeyS")||F.has("ArrowDown"))-Number(F.has("KeyW")||F.has("ArrowUp"));if(C){if(Math.hypot(C.x,C.z)<1.05)return{mode:"center"};I=C.x-d.a.x,j=C.z-d.a.z}const le=Math.hypot(I,j);return C&&le<.28?{x:0,z:0}:le>.12?{x:I/le,z:j/le}:null}function ae(I){const j=y?Math.max(0,Math.min(.22,(I-y)/1e3)):0;if(y=I,["ready","run"].includes(S)&&(T>0&&(T-=j)<=0&&xe(""),f.enabled)){const le=re();le&&f.pan(le.x*j*5.4,le.z*j*5.4)}if(S==="run"){for(v+=j*(k>0?.37:1),k=Math.max(0,k-j);v>=1/120&&!d.result;)d.step(1/120,A?{mode:A}:f.enabled?null:re()),v-=1/120;for(const le of d.events)W(le);d.events.length=0,Be(),d.result||Fv([d.a,d.b],e,f.stereo),d.result&&(qs(),N=c(d),S="slow",x=.62,xe(d.result.reason==="Arena dışı"?"Bitirici vuruş · Arena dışı":d.result.reason))}else S==="slow"&&(x-=j)<=0&&ie();S!=="pause"&&S!=="end"&&h.draw(d,j,C)}return V(m,"click",I=>{const j=I.target.closest("[data-do]");if(j)switch(_n(),j.dataset.do){case"home":r();break;case"exit":S==="run"?Ke():r();break;case"guide":Ke(!0);break;case"route":Ve(j.dataset.route);break;case"launch":Se();break;case"camera":case"center":case"zoom-in":case"zoom-out":ke(j.dataset.do);break;case"attack":case"defense":case"special":_e(j.dataset.do);break;case"pause":S==="pause"?D():Ke();break;case"sound":dh(),j.textContent=aa()?"Sesi aç":"Sesi kapat";break;case"upgrade":r(),l();break;case"resume":D();break;case"next":J();break;case"swap":Q();break;case"cancel":P=!1,ie(!1);break;case"replay":Z();break;case"choose":{if(!P||M)return;const[le,R]=j.dataset.val.split("").map(Number);n.ids[le]=R,M=!0,J();break}}}),V(h.canvas,"pointerdown",I=>{f.enabled||!["run","ready"].includes(S)||(I.preventDefault(),h.canvas.setPointerCapture(I.pointerId),Ve(null),C=f.target(I),S==="ready"&&Se(C))}),V(h.canvas,"pointermove",I=>{C&&!f.enabled&&(C=f.target(I))}),V(h.canvas,"lostpointercapture",()=>C=null),V(window,"blur",()=>{S==="run"&&Ke()}),V(window,"keydown",I=>{if(!(I.ctrlKey||I.altKey||I.metaKey)){if(cu[I.code]){I.repeat||Ve(cu[I.code]);return}if(!f.enabled&&(I.code.startsWith("Arrow")||["KeyW","KeyA","KeyS","KeyD"].includes(I.code))&&A&&Ve(null),["run","ready"].includes(S)&&(fu[I.code]||I.code==="KeyC"||I.code==="KeyR")){if(I.preventDefault(),I.repeat)return;I.code==="KeyC"?ke("camera"):I.code==="KeyR"?f.enabled&&ke("center"):S==="ready"?I.code==="Space"&&Se():_e(fu[I.code]);return}(I.code==="Escape"||I.code==="KeyP")&&(S==="pause"?D():Ke()),I.code.startsWith("Arrow")&&I.preventDefault(),F.add(I.code)}}),V(window,"keyup",I=>F.delete(I.code)),Z(),{frame:ae,stop(){qs(),B.abort(),f.toggle(!1),m.classList.remove("free"),St("#camera-bar").replaceChildren(),m.querySelector("#field").replaceChildren(),g.replaceChildren(),St("#hud").replaceChildren(),xe("")},unpause:D}}const fx={Wrench:xf,Boxes:kh,Swords:pf,Volume2:_f,VolumeX:vf,CircleHelp:$h,Maximize:ef,Minimize:tf,Pencil:of,Layers:Qh,RotateCcw:cf,Info:jh,BookmarkPlus:zh,ChevronsRight:Wh,ChevronRight:Gh,Shield:ff,Gauge:Kh,Zap:yf,Scale:hf,X:Mf,Check:Hh,Trash2:gf,ArrowLeft:Oh,Pause:af,Play:lf,RotateCw:uf,Palette:sf,ChevronsUp:Xh,Hexagon:Jh,ChevronLeft:Vh,Snowflake:df,Anchor:Fh,Flame:qh,Camera:Bh,ZoomIn:Sf,ZoomOut:bf,Crosshair:Yh,Move:nf,Tornado:mf,Orbit:rf,Hammer:Zh},Ze=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${fx[n].map(([e,t])=>`<${e} ${Object.entries(t).map(([i,r])=>`${i}="${r}"`).join(" ")}/>`).join("")}</svg>`,ft=n=>document.querySelector(n),kl=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Qr=n=>n.toLocaleString("tr-TR",{maximumFractionDigits:1});document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=Ze(n.dataset.icon));function yr(n,e){try{return JSON.parse(localStorage.getItem("vx."+n))??e}catch{return e}}function Ai(n,e){try{return localStorage.setItem("vx."+n,JSON.stringify(e)),!0}catch{return!1}}let Qe=yr("project",structuredClone(jn[0])),nn=yr("ground",0),wi=yr("saved",[]),Sh=!1,mn=-1,ti=null,du;const At=ft("#dialog"),Nt=Ih(yr("progress",{}));let Un=yr("difficulty",0);(!Number.isInteger(Un)||Un<0||Un>Jr.length)&&(Un=0);let _r=yr("bot",0);_l[_r]||(_r=0);function bh(){Ai("progress",Nt)||ca("İlerleme yalnızca bu oturumda geçerli")}function dx(n){const e=Uh(Nt,n);return e&&bh(),e}const la=n=>lr(n,Nt.levels);function es(n,e=Qe.ids[n]){return ha(Nt.levels,n,e)}function px(){const n=ft("#preview");if(!n.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"}))throw At.textContent="VORTEX için WebGL 2 gerekiyor. Tarayıcında donanım hızlandırmayı açıp sayfayı yenile.",At.showModal(),Error("WebGL2 unavailable");return Iv(n)}const Rt=px();function ca(n){ft("#toast").textContent=n,ft("#toast").className="up",clearTimeout(du),du=setTimeout(()=>ft("#toast").className="",2300)}function mx(n){return n!==0?`<span class="skillfx">${Ze(vu[n])}</span>`:`<svg class="meteor" viewBox="0 0 140 110" fill="none" aria-hidden="true">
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
 <path d="M13 88l7-5-3 6ZM20 95l15-7-7 6ZM52 57l15-13-10 13Z" fill="#fff3b1"/></svg>`}function Ma(n=Qe){const e=la(n.ids),t=gl(e.index,n.loadout);Rt.update(n),ft("#name").textContent=n.name;const i=Mu(_r,nn,hn(n)[0]);ft("#matchup").innerHTML=`${Ze("Gauge")} <span>Sen <b>${dl(e.speed)}</b></span><i>VS</i><span>${i.name} <b>${dl(lr(i.ids).speed)}</b></span> dev/dk ${Ze("ChevronRight")}`,ft("#funds").textContent=Qr(Nt.points)+" GP";const r=hn(n);ft(".partlist").innerHTML=ni.map((s,a)=>`<button data-act="part" data-id="${a}" class="part"><img src="${Rt.photo(n,a)}" alt=""><span><small>${s}<em class="rank ${es(a,n.ids[a])>1?"up":""}">Sv. ${es(a,n.ids[a])}</em></small><b>${Fn[a][n.ids[a]][0]}</b></span>${Ze("ChevronRight")}</button>`).join(""),ft("#stats").innerHTML=rr.map((s,a)=>`<div class="stat"><div>${Ze(["Swords","Gauge","Shield","Zap","Scale"][a])}${s}<strong>${e.scores[a]}</strong></div><div class="track"><div style="width:${e.scores[a]}%"></div></div></div>`).join(""),ft("#skill").innerHTML=`${mx(e.index)}<small>Yetenek seti ${Ze("ChevronRight")}</small><b>${e.skill.name}</b><span>${t.attack.name} · ${t.defense.name}</span>`,ft("#paints").innerHTML=Ei.slice(0,6).map((s,a)=>`<button data-act="paint" data-id="${a}" title="Tümünü boya · ${Bs[a]}" style="--sw:${s}" aria-pressed="${r.every(o=>o===a)}"></button>`).join(""),ft("#grounds").innerHTML=ln.map((s,a)=>`<button class="terrain land${a}" data-act="terrain" data-id="${a}" aria-pressed="${a===nn}" title="${s.info}"><b>${s.name}</b><span>${Qr(e.fits[a])} <em>uyum</em></span>${a===nn?Ze("Check"):""}</button>`).join("")}function dn(){Ma(),Ai("project",Qe),Ai("ground",nn)}function si(n,e,t=""){At.className=t,At.innerHTML=`<div class="topline"><h2>${n}</h2><button class="icon" data-act="close" aria-label="Kapat">${Ze("X")}</button></div>${e}`,At.open||At.showModal()}function or(){At.close()}At.addEventListener("close",()=>{mn!==-1&&(mn=-1,Rt.select(-1),Ma()),ti&&ti.unpause()});At.addEventListener("click",n=>{if(n.target===At){const e=At.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&or()}});function gi(n,e="parts",t=!1){mn=n,Rt.select(n);const i=Qe.ids[n],r=es(n),s=hn(Qe)[n],a=`<div class="tabs">${[["parts","Parça seç","Layers"],["color","Boya","Palette"],["upgrade","Geliştir","ChevronsUp"]].map(([l,h,f])=>`<button data-act="layer-tab" data-tab="${l}" aria-pressed="${l===e}">${Ze(f)} ${h}</button>`).join("")}</div>`,o=l=>`<button class="icon" data-tab="${e}" data-act="step-layer" data-id="${l}" aria-label="${l>0?"Sonraki":"Önceki"} katman">${Ze(l>0?"ChevronRight":"ChevronLeft")}</button>`,u=`<div class="display-part ${t?"raised":""}">${o(-1)}<img alt="" src="${Rt.photo(Qe,n)}">${o(1)}</div>
  <div class="part-label"><h3>${Fn[n][i][0]}</h3><b>Sv. ${r}</b></div>`;let c;if(e==="color")c=`${u}<p>${ni[n]} rengi &nbsp; · &nbsp; <b>${Bs[s]}</b></p>
    <div class="paint-grid">${Ei.map((l,h)=>`<button style="--sw:${l}" title="${Bs[h]}" aria-label="${Bs[h]}" data-act="dye" data-id="${h}" aria-pressed="${h===s}">${h===s?Ze("Check"):""}</button>`).join("")}</div>
    <p class="panel-note">Oklarla diğer katmanlara geç. Renkler tasarımına anında uygulanır.</p>
    <button class="primary" data-act="close">Tamam ${Ze("Check")}</button>`;else if(e==="upgrade"){const l=ua[r-1],h=r>=Zs,f=Nt.points>=l,m=la(Qe.ids).scores[n],_=Math.min(100-m,2);c=`${u}
     <div class="steps">${Array.from({length:Zs},(g,d)=>`<span class="${d<r?"on":""}"></span>`).join("")}</div>
     <div class="level-data"><span>${rr[n]} <strong>${m}${h?"":` → ${m+_}`}</strong></span>
     <span>Bakiye <strong>${Qr(Nt.points)} GP</strong></span></div>
     <p class="panel-note">${t?"Seviye yükseldi! ":""}${h?"Bu parçayı en yüksek seviyeye çıkardın.":_===0?"Bu tasarımda 100 puana ulaştın. Diğer tasarımların gelişmeden yararlanır.":`Her seviye bu parçayı kullanan tüm tasarımlarına +2 ${rr[n].toLocaleLowerCase("tr-TR")} kazandırır.`}</p>
     <button class="primary" data-act="level" ${f&&!h?"":"disabled"}>${Ze("ChevronsUp")}${h?"En yüksek seviye":`Geliştir · ${l} GP`}</button>
     ${!h&&!f?`<p class="panel-note">${l-Nt.points} GP daha gerekiyor. Botlarla düello yaparak puan kazan.</p>`:""}
     <button class="thin all-levels" data-act="wallet">Tüm parçaları gör</button>`}else c=`<div class="choices">${Fn[n].map(([h,...f],m)=>{const _=structuredClone(Qe);_.ids[n]=m;const g=la(_.ids).fits[nn],d=es(n,m);return f[n]+=xu(d),`<button class="choice" data-act="equip" data-id="${m}" aria-pressed="${Qe.ids[n]===m}">
      <img alt="" src="${Rt.photo(_,n)}"><span><b>${h}<em>Sv. ${d}</em></b>
      <span class="mods">${f.map((p,S)=>p?`<i class="${p<0?"minus":""}">${p>0?"+":""}${p} ${rr[S]}</i>`:"").join("")}</span>
      <span class="muted">${n===0?`${pl[m].name} · `:""}${ln[nn].name} uyumu ${Qr(g)}</span></span>${Ze(m===i?"Check":"ChevronRight")}</button>`}).join("")}</div>`;si(ni[n],a+c,"drawer workshop"),At.scrollTop=0,At.querySelectorAll(".choice").forEach((l,h)=>{l.onmouseenter=()=>{const f=structuredClone(Qe);f.ids[n]=h,Rt.update(f)},l.onmouseleave=()=>Rt.update(Qe)})}function Eh(){mn=-1,Rt.select(-1),Rt.update(Qe),si("Parçaları geliştir",`<div class="balance"><span>${Ze("Hexagon")} ${Qr(Nt.points)} GP</span><small>${Nt.rounds} maç &nbsp; · &nbsp; ${Nt.wins} zafer</small></div>
  <p>Geliştirme puanı her biten turda verilir. Galibiyet 100, beraberlik 70, mağlubiyet 50 GP kazandırır.</p>
  ${ni.map((n,e)=>{const t=es(e),i=ua[t-1];return`<button class="choice summary-row" data-act="select-level" data-id="${e}"><img src="${Rt.photo(Qe,e)}" alt=""><span><small>${n} · Sv. ${t}</small><b>${Fn[e][Qe.ids[e]][0]}</b></span><strong class="${i<=Nt.points?"can":""}">${i?i+" GP":"Maks."}</strong>${Ze("ChevronRight")}</button>`}).join("")}`,"wallet-modal")}function pu(){const n=gl(Qe.ids[0],Qe.loadout),e=(r,s,a)=>`<button class="ability-card ${r}" data-act="kit" data-slot="${r}" data-id="${a}" aria-pressed="${s===n[r]}">
   <div>${Ze(s.icon)}<b>${s.name}</b><em>${Ze("Zap")}${s.cost}</em></div><span>${s.desc}</span>
 </button>`,t=(r,s,a)=>`<h3>${s}<kbd>${a}</kbd></h3><div class="ability-options">${Ir[r].map((o,u)=>e(r,o,u)).join("")}</div>`,i=At.open?At.scrollTop:0;si("Yetenek seti",`<p>Her çarpışma +${gn.hit}, duvardan sekme +${gn.wall} yetenek enerjisi verir. Merkezde saniyede +5 kazanırsın. Bir saldırı ve bir savunma seç.</p>
 ${t("attack","Saldırı","Q")}${t("defense","Savunma","E")}
 <h3>Özel · ${Fn[0][Qe.ids[0]][0]}<kbd>Boşluk</kbd></h3>
 <div class="ability-card special"><div>${Ze(n.special.icon)}<b>${n.special.name}</b><em>${Ze("Zap")}${n.special.cost}</em></div><span>${n.special.desc} ${n.special.hint}</span></div>
 <p class="tip">Özel yetenek saldırı halkasına bağlıdır. Normal bekleme süresi 2 sn, özel yetenekte 3 sn. Kalkan gelen saldırıyı yansıtırsa bekleme biter.</p>
 <button class="primary" data-act="close">Tamam ${Ze("Check")}</button>`,"skills-modal"),At.scrollTop=i}function uo(){const n=zl(Nt.wins,Un),e=["Oto",...Jr.map((t,i)=>i+1)];si("Arena",`<p>Rakibini seç</p><div class="bots">${_l.map((t,i)=>`<button data-act="bot" data-id="${i}" aria-pressed="${i===_r}"><img alt="" src="${Rt.photo(t)}"><b>${t.name}</b><small>${lr(t.ids).skill.name}</small></button>`).join("")}</div>
  <div class="difficulty-heading">Bot seviyesi <span>${Un?"Sabit":"Her 3 galibiyette bir seviye"} · Sv. ${n}</span></div>
  <div class="difficulty">${e.map((t,i)=>`<button data-act="difficulty" data-id="${i}" aria-pressed="${Un===i}">${t}</button>`).join("")}</div>
  <p class="strategy">${Jr[n-1]}</p>
  <button class="mode" data-act="play">${Ze("Swords")}<span><b>Hızlı maç</b>${ln[nn].name} zemininde tek düello.</span>${Ze("ChevronRight")}</button>
  <button class="mode" data-act="series">${Ze("Layers")}<span><b>Üçlü seri</b>Toprak, cam ve buzda üç tur. Bir parça değiştirebilirsin.</span>${Ze("ChevronRight")}</button>`,"arena-menu")}function mu(){const n=([e,t])=>`<div class="saved"><button data-act="load" data-id="${t}"><img src="${Rt.photo(e)}" alt=""><b>${kl(e.name)}</b><small>${la(e.ids).skill.name}</small></button>${t>=jn.length?`<button data-act="delete" data-id="${t}" title="Sil" class="icon">${Ze("Trash2")}</button>`:""}</div>`;si("Koleksiyon",`<p>Bir tasarımı seçerek atölyede düzenle.</p><div class="shelf">${jn.map((e,t)=>n([e,t])).join("")}</div>
 <div class="topline"><h3>Kayıtlı tasarımlar</h3><button class="thin" data-act="save">${Ze("BookmarkPlus")}Kaydet</button></div>
 ${wi.length?`<div class="shelf">${wi.map((e,t)=>n([e,t+jn.length])).join("")}</div>`:"<p>Topaçların bu cihazdaki tarayıcıya kaydedilir.</p>"}`,"wide")}function ho(n){Sh=n,Rt.explode(n),ft('[data-act="explode"] span').textContent=n?"Birleştir":"Katmanları ayır",ft('[data-act="explode"]').setAttribute("aria-pressed",n)}function gu(n){si(n?"Koleksiyona kaydet":"Topacın adı",`<form><input aria-label="Topacın adı" required maxlength="14" value="${kl(Qe.name)}" autocomplete="off"><button type="submit" class="primary">${n?"Kaydet":"Uygula"} ${Ze("Check")}</button></form>`);const e=ft("dialog input");e.select(),ft("dialog form").onsubmit=t=>{t.preventDefault();const i=e.value.trim();if(!i){e.focus();return}Qe.name=i,n&&(wi.unshift(structuredClone(Qe)),ca(Ai("saved",wi)?"Koleksiyona kaydedildi":"Kayıt yalnızca bu oturumda geçerli")),or(),dn()}}function Bl(){const n=ft('[data-act="audio"]');n.innerHTML=Ze(aa()?"VolumeX":"Volume2"),n.title=aa()?"Sesi aç":"Sesi kapat"}function gx(){ti&&ti.stop(),ti=null,ft("#home").hidden=!1,ft("#battle").hidden=!0,Rt.visible(!0),dn(),document.body.classList.remove("playing"),Bl()}function _u(n=!1){At.open&&or(),ft("#home").hidden=!0,ft("#battle").hidden=!1,Rt.visible(!1),document.body.classList.add("playing"),ti=hx({player:structuredClone(Qe),botId:_r,difficulty:Un,profile:Nt,reward:dx,modify:Eh,id:n?0:nn,series:n,icon:Ze,goHome:gx,esc:kl})}document.addEventListener("click",async n=>{let e=n.target.closest("button[data-act]");if(!e)return;const t=e.dataset.act,i=Number(e.dataset.id);switch(t!=="audio"&&_n(),t){case"audio":dh(),Bl(),_n();break;case"fullscreen":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ca("Tam ekran bu tarayıcıda desteklenmiyor.")}break;case"garage":ho(!1);break;case"explode":ho(!Sh);break;case"paint":Qe.color=i,delete Qe.colors,dn();break;case"difficulty":Un=i,Ai("difficulty",i),uo();break;case"bot":_r=i,Ai("bot",i),Ma(),uo();break;case"wallet":Eh();break;case"select-level":gi(i,"upgrade");break;case"palette":gi(0,"color");break;case"layer-tab":gi(mn,e.dataset.tab);break;case"step-layer":gi((mn+i+ni.length)%ni.length,e.dataset.tab);break;case"dye":{const r=hn(Qe);r[mn]=i,Qe.colors=r,Qe.color=r[0],_n("equip"),dn(),gi(mn,"color");break}case"level":{const r=mn;if(!Nh(Nt,r,Qe.ids[r]))break;bh(),_n("upgrade"),dn(),gi(r,"upgrade",!0);break}case"part":gi(i);break;case"terrain":nn=i,dn();break;case"equip":Qe.ids[mn]=i,or(),_n("equip"),dn();break;case"reset":Qe=structuredClone(jn[0]),ho(!1),dn(),ca("Kuzgun parçaları geri yüklendi");break;case"close":or();break;case"skill":pu();break;case"kit":{const r=e.dataset.slot;Qe.loadout={...Qe.loadout,[r]:i},dn(),pu(),At.querySelector(`[data-slot="${r}"][data-id="${i}"]`).focus({preventScroll:!0});break}case"performance":si("Performans",`<p>Her özellik 50 puandan başlar. Seçtiğin parçalar 250 temel puanı beş özelliğe dağıtır. Her ek seviye o katmanın özelliğini 2 puan artırır. Bir özelliğin üst sınırı 100 puandır.</p>${rr.map((r,s)=>`<p><b>${r}</b> &nbsp;${["Çarpışmanın gücünü artırır.","Hareketini ve saldırı gücünü artırır.","Darbelerden daha az enerji kaybedersin.","Dönerken daha az enerji harcarsın.","Daha az savrulur, merkeze daha kolay dönersin."][s]}</p>`).join("")}<h3>${ln[nn].name} uyumu</h3><p>${ln[nn].info} Uyum puanının yarısı uçtan, kalanı ${["verim ve dengeden","hız ve verimden","denge ve savunmadan"][nn]} gelir.</p>`);break;case"help":si("Nasıl oynanır?",`<h3>01 &nbsp; Topacını kur</h3><p>Beş parçadan birini seç ve materyalini değiştir. Boya sekmesinde her katmana ayrı renk ver. Modeli sürükleyerek döndür. Uç ile zemin uyumu, gücü ve enerji kaybını etkiler.</p>
 <h3>02 &nbsp; Fırlat ve yönlendir</h3><p>Arenada hedefe dokunarak fırlat. Basılı tutup sürükle veya WASD ve ok tuşlarıyla yön ver. Topaç kendi ivmesini korur.</p>
 <h3>03 &nbsp; Yeteneklerini kullan</h3><p>Atölyedeki Yetenek seti kartından saldırı ve savunmanı seç. Çarpışmalar 20, duvardan sekmeler 5 enerji verir. Q ile saldır, E ile savun veya Boşluk ile halkanın özel yeteneğini kullan. Aynı düğmelere dokunarak da oynayabilirsin.</p>
 <h3>04 &nbsp; Merkez veya tur</h3><p>F ile yeşil halkaya yerleş. 0,85 saniye tek başına kalırsan devrin %30’a kadar artar. Saniyede 1,5 dönüş enerjisi ve 5 yetenek enerjisi toplar, %20 daha az savrulursun. Z ve X ile sola veya sağa tur at. Kesintisiz turda zemin enerji tüketmez. Her tur %20 devir kazandırır, sınır %40. Darbe alan rakibin turu bozulur. Dört saniye içinde çarparsan Sapan vuruşu yaparsın. Ani ters dönüş hızını düşürür. Aynı düğmeye tekrar dokunmak otomatik takibe döndürür.</p>
 <h3>05 &nbsp; Kamerayı yönet</h3><p>C veya kamera düğmesiyle serbest kameraya geç. Sürükleyerek döndür, tekerlek veya iki parmakla yakınlaş. WASD, sağ tuşla sürükleme veya iki parmakla kaydır. R ile ortala. Bu sırada topacın seçtiğin rotayı izler.</p>
 <h3>06 &nbsp; Düelloyu kazan</h3><p>Duvara çarpan topaç yavaşlar. E ile Kalkan açarsan gelen saldırının %65’i rakibe döner ve bekleme sürelerin sıfırlanır. Darbe ilk 0,3 saniyede gelirse rakip 1,5 saniye sersemler. Çapa da ilk saldıranı sersemletir. Kırmızı şeritte “Vur!” işaretini görünce tekrar vurup onu dışarı atabilirsin. Rakibin dönüşü biterse de kazanırsın. 90 saniye sonunda dönüş enerjisi yüksek olan kazanır.</p>
 <h3>07 &nbsp; Geliştir</h3><p>Her biten turda galibiyet için 100, beraberlik için 70, mağlubiyet için 50 geliştirme puanı (GP) kazanırsın. Sağ üstteki GP düğmesinden bir parça seç. Bir parçanın seviyesi onu kullanan tüm topaçlarına yansır. Arena’da bot seviyesi otomatikse her 3 galibiyette bir artar. İstersen 1 ile 5 arasında sabitleyebilirsin.</p>`);break;case"save":gu(!0);break;case"rename":gu(!1);break;case"library":mu();break;case"load":Qe=structuredClone([...jn,...wi][i]),dn(),or();break;case"delete":{if(!e.dataset.confirm){e.dataset.confirm="1",e.innerHTML=Ze("Check"),e.title="Silmeyi onayla",e.style.color="var(--orange)";return}wi.splice(i-jn.length,1),Ai("saved",wi),mu();break}case"play":_u();break;case"series":_u(!0);break;case"matchup":case"arena":uo();break}});document.addEventListener("fullscreenchange",()=>{ft('[data-act="fullscreen"]').innerHTML=Ze(document.fullscreenElement?"Minimize":"Maximize")});Ma();Bl();function Th(n){ti?ti.frame(n):Rt.render(n),requestAnimationFrame(Th)}requestAnimationFrame(Th);
