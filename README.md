# VORTEX · Topaç Arenası

**[Tarayıcıda oyna](https://aliozzkkan.github.io/vortex-arena/)** · WebGL 2 destekli bir tarayıcıda aç, **Savaşa Başla** ve ardından **Fırlat** düğmesine bas.

**v1.2.0** · Türkçe bir WebGL 2 topaç oyunu. On halka ve diğer dört katmanda yedişer parçayla 24.010 farklı kombinasyon kurabilirsin. Başlangıçta 12 tasarım, 12 boya ve 33 parça kullanılabilir. Kariyerdeki beş kupayla beş nadir parçayı ve beş özel boyayı aç.

GitHub Pages sürümü tek oyunculudur. İki kişilik oyun için [yerel WebSocket sunucusu ve istemci modülü](docs/multiplayer.md) geliştirme aşamasındadır.

![Kuzgun topacının beş katmanı, özellikleri ve zemin uyumu](docs/atolye.jpg)

## Telefonda ve tablette oynama · v1.2.0

Dikey ya da yatay oyna. Atölyede topacı yatay sürükleyerek döndür. Kısa ekranlarda parçaları görmek için kaydır. Zemin seçimi ve **Savaşa Başla** altta kalır.

| Hareket | Dokunmatik kontrol |
| --- | --- |
| Fırlatma | Hedefe dokun veya **Fırlat** ile merkeze yönel. |
| Yönlendirme | Joystick’i çek. Merkezinden uzaklaştıkça itiş artar. Bırakınca otomatik takip başlar. |
| Saldırı ve savunma | Diğer başparmağınla hamleye dokun. Hamle dokunduğun anda başlar. Şimşek simgesinin yanındaki sayı enerji bedelidir. |
| Rota | **Sol tur**, **Merkezi tut** veya **Sağ tur** seç. Aynı düğmeye tekrar basarak takibe geç veya joystick ile kontrolü al. |
| Serbest kamera | Kamera simgesine dokun. Tek parmakla döndür, iki parmakla kaydır veya yakınlaş. Joystick kameraya göre yön verir. |
| Solak düzeni | **Duraklat → Joystick solda · Yer değiştir** ile joystick’i sağa taşı. Tercihin bu tarayıcıda saklanır. |

Uygulamadan ayrılırsan devam eden maç duraklar. Ana ekrana eklemeyi destekleyen tarayıcılarda oyun simgesini telefonuna ekleyebilirsin. Sayfayı açmak için internet gerekir.

## v1.1.1 güncellemesi

Atölyede katmanlar sırayla açılır ve seçtiğin parça hafifçe dönerek yerine oturur. Maçta topaçlar virajlara yatar, darbelerden sonra yalpalar. Kalkanla karşıladığın vuruşların kıvılcımları rakibe doğru döner. Sesler zemine, darbeye ve özel hamleye göre değişir. Yarı hızlı tekrarda parçaların yere değdiği anları da duyabilirsin.

Sisteminin azaltılmış hareket ayarı atölye geçişlerini, kamera sarsıntısını ve bazı arayüz animasyonlarını kapatır. Serbest kamerada bakış açısını ve yakınlığı kendin yönetirsin.

## Hızlı başlangıç

Node.js 22.12 veya daha yeni bir sürüm ve WebGL 2 destekli bir tarayıcı kullan. Proje klasöründe şu komutları çalıştır.

```sh
npm ci
npm run dev
```

Terminalde gösterilen yerel adresi aç. **Arena** menüsünden rakibini seç, ardından **Hızlı maç** ve **Fırlat** düğmelerine bas.

| Komut | İşlev |
| --- | --- |
| `npm run server` | Yerel eşleşme sunucusunu 127.0.0.1 üzerinde başlatır. |
| `npm test` | Oyun fiziği, botlar, yetenekler, parça kombinasyonları, kamera ve ilerleme testlerini çalıştırır. |
| `npm run browser` | Geliştirme sunucusu açıkken Chromium ile atölye ve üç turluk seri akışını sınar. Tarayıcı yolunu `BROWSER`, sunucu adresini `TEST_SERVER` ile ayarlayabilirsin. |
| `npm run browser:mobile` | Geliştirme sunucusunda Chromium ile eşzamanlı dokunuşları, ekran yönünü, çentik boşluklarını ve solak düzenini sınar. |
| `npm run build` | Site dosyalarını ve lisans bildirimlerini `dist/` dizinine yazar. |
| `npm run build:pages` | GitHub Pages için göreli dosya yollarıyla derler. Site, `gh-pages` dalının kök dizinindeki dosyalardan yayımlanır. |
| `npm run portable` | Siteyi derler ve çevrimdışı açılabilen tek dosyalık `dist/Vortex.html` sürümünü oluşturur. |

## Oynanış

1. Bir parçayı seç. Kartlar o parçanın kazançlarını, kayıplarını ve takıldığında oluşacak zemin uyumunu gösterir.
2. Modeli sürükle, çift tıklayarak ilk bakış açısına dön. Alttaki renk noktaları tüm topacı boyar. Palet simgesinden veya bir parçanın **Boya** sekmesinden yalnızca seçili katmanın rengini değiştir. Yer imi düğmesi tasarımı renkleriyle birlikte koleksiyona kaydeder.
3. Zemini seçip **Savaşa Başla** düğmesine bas. **Arena** menüsü üç turluk seriyi de sunar. Seri boyunca tek bir katmanı değiştirebilirsin. Serideki değişiklik kayıtlı tasarımını etkilemez.
4. Arenaya dokunarak hedef seç veya **Fırlat** ile merkeze yönel. Hareketi sürükleyerek, yön tuşlarıyla ya da WASD ile etkile. Bırakınca otomatik hareket devam eder.
5. Maç sırasında **Q**, **E**, **Boşluk**, **B**, **Shift**, **V** veya ekrandaki altı düğmeyle yetenekleri kullan. **Esc** veya **P** ile duraklat.
6. Sersemleyen rakibi kenarda tekrar vurup dışarı at veya ondan uzun süre dön. 90 saniye dolunca kalan dönüş enerjisi belirleyicidir.

![Mekanik arenada tamponlar, hız şeritleri ve altı hamle](docs/arena.jpg)

## Kariyer ve garaj

**Kariyer → Turnuva** üzerinden sekiz kişilik elemeye gir. Çeyrek final, yarı final ve finali kazandığında kupayı alırsın. Her turdan önce atölyeye dönebilirsin. Beraberlikte aynı turu oynarsın. Yenilince yeni bir çeyrek final başlar. Usta ligini tekrar oynayabilirsin.

| Lig | Son rakip | Parça | Boya |
| --- | --- | --- | --- |
| Bronz | Kıvılcım | Elmas Uç | Kutup |
| Gümüş | Bazalt | Osmiyum | Amber |
| Altın | Siper | Pulsar | Fosfor |
| Elmas | Vega | Plazma | Orkide |
| Usta | Helios | Güneş Tacı | Şampanya |

**Görevler** sekmesinden günlük üç hedefi ve ödüllerini takip et. Kazandığın GP’yi gece yarısından önce al. **Garaj** kupalarını, **Geçmiş** son 20 maçını ve kariyer istatistiklerini gösterir. İlerleme, bot gözlemleri ve tasarımlar tarayıcının yerel deposunda tutulur. Gizli pencere, farklı cihaz veya bağımsız HTML kaydı ayrı olabilir.

## Özel arenalar

**Arena** menüsünde bir alan seçip **Hızlı maç** ile başla. Atölyede temel zeminlerden birine basarsan klasik koşullara dönersin. Üçlü seri her zaman klasik zeminleri kullanır.

| Arena | Zemin | Taktik |
| --- | --- | --- |
| Volkan | Toprak | Kesik halkalar 2,5 sn sonra yanar. Lavda saniyede 5 dönüş enerjisi kaybedersin. |
| Buzul | Buz | Her üç çarpışmada bir çatlak şerit genişler. Dış bölgede tutuş %45 azalır. |
| Manyetik | Cam | Dört saniyede bir yön değiştiren kutuplar metal ağırlıklı tasarımları daha güçlü çeker. |
| Fırtına | Toprak | Okları takip et. Beş saniyede bir rüzgâr yön değiştirir. Çapa ile diren. |
| Mekanik | Cam | Hareketli tamponları geçip turkuaz şeritlerle 1,3 sn boyunca %23 devir kazan. |
| Ay | Buz | Darbelerde daha uzağa savrulur, sert temaslarda zıplarsın. |

## Bot seviyesi

Botların atak, sabırlı, savunmacı veya fırsatçı kişilikleri vardır. İkinci seviyeden itibaren önceki maçlarındaki merkez, tur yönü, kalkan ve hücum tercihlerini okuyabilir, parça veya karşı hamle değiştirebilirler. **Arena** ekranı rakibinin hazırlığını gösterir.


**Arena** menüsünde **Oto** seçiliyse her üç düello galibiyetinde bot bir seviye yükselir. 12 galibiyetle en yüksek seviyeye ulaşır. 1–5 arasından sabit seviye de seçebilirsin. Zorluk, botun kararlarını ve tepki süresini değiştirir. Botun parça puanları, fizik kuralları ve yetenek maliyetleri tüm seviyelerde aynıdır.

| Seviye | Taktik |
| --- | --- |
| 1 | Takip, merkez ve tur arasında geçiş yapar. Saldırıları daha seyrektir. |
| 2 | Boş merkezde enerji toplar ve sen merkezi alınca üstüne gelir. |
| 3 | Yörüngeni ve açısal hızını kullanarak önünü keser. Sapan hazırken üzerine hızla gidersen savunmayı tercih eder. Enerjisi düştüğünde önce merkezi korur. |
| 4 | Kalkanı erken açarsan saldırısını iptal edebilir. Hücumunu görürse 0,26 saniye sonra savunmaya geçebilir. |
| 5 | Savunma için enerji ayırır, 0,16 saniyede tepki verebilir. Bekleme sürelerini ve kenardaki sersemlemeleri değerlendirir. |

## Hareket ve alan kontrolü

Atölyede topacının adının altında iki tarafın fırlatma devirleri görünür. Bu satıra basarak rakibini değiştirebilirsin. Maçta her iki oyuncunun anlık devri dev/dk cinsinden gösterilir. Yeşil değer merkez kazancını, altın renk tur kazancını belirtir.

Fırlatmadan önce veya maç sırasında **Rota** bölümünde bir komut seç. Topaç bu rotayı izlerken yetenekleri kendin kullanırsın. Rota düğmesine tekrar basarak otomatik takibe dönebilirsin. Sabit kamerada sürüklemek veya yön tuşlarına basmak doğrudan kontrolü sana verir. **?** düğmesi düelloyu duraklatıp taktikleri gösterir.

| Tuş | Hareket | Sonuç |
| --- | --- | --- |
| F | Merkezi tut | Topacın yeşil alana gider, merkeze yaklaşınca yavaşlar. Buraya basılı tutarak da yerleşebilirsin. |
| Z | Sol tur | Arena merkezi etrafında saat yönünün tersine ilerler. |
| X | Sağ tur | Arena merkezi etrafında saat yönünde ilerler. |

- **Merkez.** Yeşil alanı düşük hareket hızıyla 0,85 saniye tek başına tutarsan devir bonusu %15’ten başlar ve bir saniye içinde %30’a ulaşır. Zemin aşınması durur, saniyede 1,5 dönüş enerjisi yenilenir. Merkezi aldığında ve tuttuğun her saniye 5 yetenek enerjisi kazanırsın. İkisi de 100’de durur. Bu sırada %20 daha az savrulursun. Rakip içeri girer veya sen dışarı çıkarsan koruma biter, biriken devir yavaşça azalır. Sadece alanın içinden geçmek bonus vermez.
- **Tur.** Dış şeritte aynı yönde aldığın açı ölçülür. İster rota düğmesiyle ister elle yönlendir, tam tur başına %20, toplamda en fazla %40 devir bonusu kazanabilirsin. Kesintisiz turda zemin aşınması durur. Devir en yüksek bonusta sabit kalır. Rakibin rotasına girip vurursan savunmasız rakibin tur ilerlemesi ve tur bonusu sıfırlanır. Merkeze girersen yarım kalan tur sıfırlanır. İki devir bonusundan büyük olanı geçerlidir. Devir avantajı hem hareket hızını hem darbe gücünü etkiler.
- **Sapan vuruşu.** Tam turu bitirdiğinde altın halka yanar. Dört saniye içindeki ilk topaç çarpışması %25 ek hasar ve %50 ek itiş kazanır. Sapan, Hücum veya özel yetenekle birlikte kullanılabilir. Art arda turlar süreyi yeniler.
- **Sert dönüş.** Hızlı giderken aniden ters yöne çekmek hareketi frenler, tur ilerlemesini ve Sapan’ı siler. Devir %25 düşüp 1,2 saniyede normale döner. Çarpışma ve duvardan sekme nedeniyle oluşan savrulma bu cezayı tetiklemez.
- **Rakibin niyeti.** Pars ve Mercan merkeze, Şafak ve Bora turlara, Ayaz ve Atlas takibe ve ön kesmeye öncelik verir. Bot saldırı yeteneğiyle atılmadan 0,72 saniye önce uyarı verir. Kalkanı darbeden hemen önce açmak için rakibin yaklaşmasını izle. Maç özeti merkezde üstün kaldığın süreyi, tamamladığın turları ve Sapan vuruşlarını gösterir.

Örneğin F ile merkezi alıp rakibin yaklaşmasını bekle. Savunmadan hemen sonra X ile dışa çık. Tur bitince Q ile içeri dal. Rakip merkezi tutuyorsa Sapan’ın güçlü itişi onu alandan çıkarabilir.

## Duvar, savunma ve bitirici vuruş

Duvara çarpan topaç hız kaybederek seker. Darbenin şiddetine göre devri kısa süreliğine %20’ye kadar düşer. Sert vuruşlar ve düşük dönüş enerjisi tek başına topacı dışarı atmaz.

1. **E** ile Kalkan aç. İki saniye içinde gelen ilk saldırının %65’i saldırana geri döner. Savunanın tüm yeteneklerinin bekleme süreleri anında sıfırlanır. Yeteneklerin enerji maliyeti değişmez. Saldırı ilk **0,3 saniyede**, Kalkan altın rengindeyken isabet ederse saldıran ayrıca **1,5 saniye** sersemler. Mavi Kalkan da hasar yansıtır. Sabit duran veya uzaklaşan topaca Kalkan ile çarpmak yansıtma ya da sersemleme sağlamaz.
2. Sersemleyen topaç yön değiştiremez ve yetenek kullanamaz. Altındaki halka kalan süreyi gösterir. Kırmızı şerit arena yarıçapının en dıştaki %12,5’ini işaretler. Darbeyi karşılamak veya rakibin bu alana sürüklenmesi tek başına eleme sağlamaz.
3. **VUR!** işareti çıktığında tekrar saldır. Sersemleme bitmeden rakibi bu şeritte yakalarsan dışarı savrulur. Elle yönlendirebilir veya enerjin yeterliyse **Q** ile üzerine atılabilirsin. Çapa seçtiysen gelen ilk saldırıyı karşıladığında rakip 1,5 saniye sersemler ve saldırının kalan bekleme süresi en fazla 0,36 saniyeye iner. Aynı kurallar iki taraf için de geçerli.

## Yetenek seti

Atölyedeki **Yetenek seti** kartından bir saldırı ve bir savunma seç. Saldırı halkası üçüncü hamleyi belirler. Koleksiyona kaydettiğin tasarım, seçilen yetenekleri de saklar. Önceki sürümde kaydedilmiş tasarımlar Hücum ve Kalkan ile açılır.

Mavi çubuk her turda sıfırdan başlar ve en fazla 100 enerji biriktirir. Topaçlar çarpışınca ikisi de 20 enerji alır. Duvardan seken topaç 5 enerji alır. Merkezin tek hâkimi saniyede 5 enerji alır. Tek vuruşun art arda sayılmaması için topaç temaslarında 0,36 saniye, duvarda 0,45 saniye beklenir. Topaçlar ayrıldıktan sonra yeni bir Kalkan veya yansıtma sonrası ani karşı saldırı bu süre içinde de çalışır. Yetenekler dönüş enerjisinden harcamaz. Yeterli enerji topladığında ve bekleme süresi bittiğinde aynı hamleyi yeniden kullanabilirsin. Botların da kendi çubuğu ve aynı kullanım kuralları vardır.

| Tuş | Hamle | Bedel | Etki |
| --- | --- | ---: | --- |
| Q veya 1 | Hücum | 20 | Rakibe atılır ve ilk darbede %65 ek hasar verir. |
| Q veya 1 | Savur | 40 | İlk vuruşun itişini 2,1 katına çıkarır. |
| E veya 2 | Kalkan | 20 | İlk saldırının %65’ini yansıtır, itişi %30 azaltır ve beklemeyi sıfırlar. İlk 0,3 saniyedeki isabet saldıranı sersemletir. |
| E veya 2 | Çapa | 40 | Merkeze yönelir ve Kilit’i kaldırır. 2 saniye boyunca Kilit’i önler ve savrulmayı %70 azaltır. |
| Boşluk veya 3 | Halkanın yeteneği | 60 | Meteor iter, Makas hasarı artırır, Kontra savunma ve karşı saldırı sağlar, Yıldırım hasar ve itişi güçlendirir, Kilit rakibi 2,5 saniye yavaşlatır. |
| B | Aldat | 10 | Kısa süre ileri atılıp geri çekilir. Bekleme süresi 0,82 sn. |
| Shift | Kaçın | 15 | 0,32 sn yana sıçrar. İlk 0,2 sn içinde darbeyi atlatırsan 2,5 sn boyunca +%20 devir kazanırsın. Bekleme süresi 0,68 sn. |
| V | Kırıcı | 35 | Bir saniye sonra Kalkan veya Çapa’yı deler. Hazırlanırken darbe alırsa iptal olur. Bekleme süresi 3 sn. |

Q ve E hamlelerinde bekleme süresi 2 saniye, özel hamlede 3 saniyedir. Saldırı hamleleri ilk isabete kadar en fazla 1,45 saniye sürer. Kontra için isabet penceresi 3 saniyedir.

### Yeni halkalar

| Tasarım | Halka | Özel hamle |
| --- | --- | --- |
| Bora | Spiral Karbon | **Kasırga** rakibin devir bonuslarını ve tur ilerlemesini siler. 1,8 saniye boyunca yeniden merkez ve tur bonusu almasını engeller. |
| Mercan | Çift Hilal | **Sifon** verdiğin darbe hasarının iki katı kadar dönüş enerjisi yeniler. Tek vuruşta en çok 6 puan kazanırsın. |
| Atlas | Kobalt Pençe | **Koçbaşı** hasarı ve itişi 1,5 katına çıkarır. Rakip merkezdeyse çarpan 2,4 olur. |
| Tayf | Prizma | **Kırınım** rakibin 18 yetenek enerjisini dağıtır. |
| Helios | Güneş Tacı | **Gün Doğumu** 1,7 kat hasar verir. İsabette 3 saniye +%20 devir sağlar. |

Kalkan, Çapa veya Kontra ile Kasırga ve Sifon’un özel etkilerini durdurabilirsin. Her saldırının ve halka yeteneğinin kendine özgü bir hareket izi var.

### Kombolar

- **Girdap** için tam turdan sonra Sapan hazırken Q kullan. Hasar %30 artar.
- **İntikam** için altın kalkandan sonraki 1,5 saniye içinde Q kullan. Hasar %45 artar.
- **Yan darbe** için Kaçın’dan sonraki 1,6 saniye içinde Savur kullan. Hasar %20, itiş %50 artar.
- **Yıldız patlaması** için merkezi beş saniye tutup özel hamleyi kullan. Hasar %60 artar.
- **Üçlü seri** için en fazla dörder saniye arayla üç temiz vuruş yap. Üç saniye boyunca vuruş gücün %20 artar.

### Parça hasarı ve tekrar

İsimlerin altındaki beş çizgi sırasıyla halka, disk, zırh, çekirdek ve ucu gösterir. Sağlık yarıya indiğinde halka vuruşu, disk devri, zırh savunmayı, çekirdek enerji kazanımını düşürür. Hasarlı uçta yön tutmak zorlaşır. İki parça tamamen kırıldığında korunmasız kritik vuruş topacı parçalar. Her tur tam sağlamlıkla başlar. Maç sonundaki **Son darbeyi izle** düğmesi son çarpışmayı farklı kameradan yarı hızda oynatır.

### Set bonusları

**Yetenek seti** veya parça seçim ekranında set gereksinimlerine bak. Titan savrulmayı %18 azaltır. Hayalet daha uzun bir kaçış sağlar. Reaktör 5 savunma puanı karşılığında yetenek enerjisi kazanımını %20 artırır. Buz avcısı buzda %20 daha fazla tutuş sağlar.

## Serbest kamera

Fırlatmadan önce veya düello sırasında **C** ya da kamera düğmesiyle görünümü değiştir. Fırlatma için Boşluk veya **Fırlat** kullanabilirsin. Serbest kamerada da rota düğmelerini ve yetenekleri kullanabilirsin. Bu görünümde WASD kamerayı hareket ettirir. Sabit kameraya döndüğünde tekrar topacı yönlendirebilirsin.

| Hareket | Kontrol |
| --- | --- |
| Arenanın etrafında dön ve açıyı değiştir | Sürükle |
| Yakınlaş veya uzaklaş | Tekerlek, iki parmakla açıp kapatma veya büyüteç düğmeleri |
| Bakış noktasını kaydır | WASD, oklar, sağ tuşla ya da iki parmakla sürükleme |
| Kamerayı ortala | R ya da dairesel ok |

## Geliştirme puanları

Tamamladığın her tur için galibiyette 100, beraberlikte 70, yenilgide 50 GP alırsın. Erken çıkılan maçlar puan vermez. Sağ üstteki **GP** düğmesine ya da parçanın **Geliştir** sekmesine bas. Parçalar 1. seviyede başlar. Sonraki dört seviye sırasıyla 50, 90, 150 ve 240 GP tutar. Her seviye, parçaya bağlı özelliği 2 puan yükseltir. Üst sınır 100’dür.

| Katman | Artan özellik | Etki |
| --- | --- | --- |
| Saldırı halkası | Vuruş | Daha güçlü darbe |
| Ağırlık diski | Hız | Daha hızlı hareket ve dönüş |
| Zırh | Savunma | Darbe anında daha az enerji kaybı |
| Çekirdek | Verim | Dönerken daha az enerji kaybı |
| Uç | Denge | Daha az savrulma |

Aynı parçayı kullanan tüm tasarımların bu geliştirmeden yararlanır. Örneğin Dişli Çelik’i yükselttiğinde Üçlü Krom kendi seviyesinde kalır. Tasarımlar, puanlar ve seviyeler tarayıcının yerel depolamasında tutulur. Site ve indirilen HTML ayrı kayıtlar kullanabilir. Site verilerini silersen bu ilerleme de silinir.

## Tasarım

- `src/rules.js` parça katkılarını, zemini ve yetenekleri tanımlar. Her tasarımın temel özellik puanlarının toplamı 250’dir. Seviye bonusları buna eklenir. `src/progress.js` puan ve seviyeleri yönetir.
- `src/motion.js` yörünge hesabı, alan kontrolü, yön değişimi ve temel rotaları yönetir. `src/strategy.js` bot seviyelerini ve taktiklerini belirler. `src/zone.js` arena çizgilerini ve görsel etkileri, `src/routes.js` rota düğmelerini ve hareket geri bildirimini oluşturur.
- `src/duel.js` 120 Hz zaman adımında hareket, sürtünme, geri tepme, savunma, enerji kaybı ve zafer kurallarını hesaplar. Temaslar düzlemde dairesel çarpışma sınırlarıyla modellenir. Bu bir arcade prototipidir.
- `src/top.js` ve `src/preview.js` parçaları ve atölye önizlemesini Three.js ile üretir. `src/arena.js` maçları çizer. `src/attackFx.js` saldırıların hareket izlerini üretir. `src/camera.js` sabit ve serbest kamera ile dokunmatik hareketleri yönetir. `src/effects.js` temas yönü ve şiddetini kullanarak kıvılcımları, parlamaları, şok dalgalarını ve dönüş izlerini oluşturur.
- Blender 4.3 için `blender -b -P art/studio.py` atölye arka planını, `blender -b -P art/lands.py` zemin kartlarını oluşturur. Hazır görseller public klasöründe yer alır.
- Web Audio darbeleri şiddete, zemine ve konuma göre üretir. Her topacın sesi kendi hızını, konumunu ve devrini izler. Yazı tipleri Barlow, Barlow Condensed ve Orbitron, simgeler Lucide paketlerinden gelir.

## Katkı

Bir hata bildirirken tarayıcını, zemin seçimini, topaç modelini ve sorunu tekrarlamak için izlediğin adımları yaz. Oyun kurallarını değiştiriyorsan davranışı gösteren bir test ekleyip `npm test` çalıştır.

## Lisans

VORTEX’in kaynak kodu ve özgün görselleri [MIT lisansı](LICENSE) ile yayımlanır. Three.js, Lucide ve Fontsource üzerinden sağlanan yazı tipleri kendi lisanslarına tabidir. Derleme bu lisansları `dist/NOTICES.txt` dosyasına ve çevrimdışı HTML sürümüne ekler.
