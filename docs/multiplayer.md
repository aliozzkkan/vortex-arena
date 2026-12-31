# İki oyunculu maç altyapısı

Bu sürümde çalışan parçalar oda sunucusu, ortak fizik ve WebSocket istemcisidir. Oyun arayüzünden çevrimiçi rakip seçimi henüz yoktur. GitHub Pages statik dosyaları sunar. Sayfa kendi kendine bir sunucuya bağlanmaz.

## Yerelde deneme

Node.js 22.12 veya üzeriyle proje kökünde `npm ci` ve `npm run server` çalıştır. Sunucu yalnızca `ws://127.0.0.1:8787` üzerinde dinler. Gerekirse `PORT` ortam değişkenini ayarla. Otomatik uçtan uca kontrol için `node --test tests/network.test.js` çalıştır. Testler geçici portlarda iki ayrı oyuncu bağlar ve sonuçları karşılaştırır.

Aşağıdaki örnek sunucu çalışırken proje kökünden `node --input-type=module` ile veya Vite geliştirme sayfasında JavaScript modülü olarak kullanılabilir.

```js
import { connectArena } from './src/net.js'
import { presets } from './src/rules.js'

const url = 'ws://127.0.0.1:8787'
const host = connectArena(url, (p) => {
  if (p.type === 'room' && p.count === 1) guest.join(p.code)
  if (p.type === 'room' && p.count === 2) host.ready(presets[0])
  if (p.type === 'start') host.input({ mode: 'center' })
  if (p.type === 'finish') {
    console.log(p.result)
    host.close()
    guest.close()
  }
})
const guest = connectArena(url, (p) => {
  if (p.type === 'room') guest.ready(presets[1])
  if (p.type === 'start') guest.input({ mode: 'right' })
})
await Promise.all([host.connected, guest.connected])
host.create(1, 5)
```

## Protokol v1

Her ileti JSON olarak `v` ve `type` taşır. `src/net.js` sıra numaralarını bağlantı boyunca artırır.

| İstemci işlemi | Sunucu yanıtı |
| --- | --- |
| `create(ground, world)` | `room` ile altı haneli kod, oyuncu sırası, doluluk ve zemin gelir. Özel alan temel zemini belirler. |
| `join(code)` | İki kişiye güncel `room` iletilir. Dolu veya bilinmeyen oda için `error` döner. |
| `ready(design, target)` | İki oyuncu da hazır olunca `start` gelir. Tasarım beş geçerli parça, isteğe bağlı boya ve hamle seçimlerini içerir. Her iki taraf seviye 1 parçalarla başlar. |
| `input(direction, slot)` | Yön `null`, birim daire içinde `{x,z}` veya `{mode}` olabilir. Rotalar `center`, `left` ve `right`. Hamleler `attack`, `defense`, `special`, `feint`, `dodge` ve `breaker`. |
| `leave()` | Oda kapanır. Diğer oyuncu `closed` bildirimi alır. |

Fizik sunucuda saniyede 120 adım çalışır. Her altı adımda bir `snapshot` yayınlanır. `tick` zaman adımını, `ack` işlenen son girdi numaralarını, `players` iki topacın durumunu, `field` arena durumunu ve `events` o aralığın etkilerini içerir. Bir adımda oyuncu başına son yön ve tek hamle işlenir. Enerji, bekleme, darbe ve galip sunucuda hesaplanır. `finish` son durumu ve sonucu iletir. Rövanş için aynı odada iki oyuncu yeniden `ready` gönderir.

## Çevrimiçi sürüm için kalan işler

- Oda oluşturma, katılım ve hazır ekranlarını oyun arayüzüne bağla. Görüntüleri son iki sunucu durumu arasında yumuşat.
- Sunucuyu ayrı bir hizmette TLS ile dağıt. İzinli istemci adreslerini, kullanıcı doğrulamayı, kesintiden sonra yeniden bağlanmayı ve gecikme yönetimini ekle.
- Yerel GP, kupa ve parça kilitlerini ağ maçlarına taşımadan önce sunucuda doğrulanabilir hesap kayıtları kur. Bu deneme sunucusu uygun parça kimliklerini kabul eder ve kariyer ödülü vermez.
