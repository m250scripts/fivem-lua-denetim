# FiveM Güvenlik ve Kalite Kontrol Listesi

Satılacak ya da yayınlanacak her script için. Aracın taraması "aday" gösterir; her maddeyi kodu okuyarak doğrula.

## 1. Sunucu karar verir (server-authoritative)

- [ ] Para, item, araç, kapı, loot, hasar, yetki ve craft kararı **sunucuda** verilir.
- [ ] İstemciden gelen fiyat, miktar, koordinat, model, içerik **kabul edilmez**; sunucuda yeniden hesaplanır.
- [ ] Fiyat, ödül, şans, yetki ve bekleme süresi yalnız sunucu config'indedir. Paylaşılan (shared) config oyuncuya açıktır.
- [ ] İstemcide yalnız çizim, animasyon, NUI ve girdi kalır.

## 2. Ağ olayları ve callback'ler

Her `RegisterNetEvent` ve her callback ağa açıktır; dışarıdan herkes çağırabilir.

- [ ] **Tip**: parametre beklenen türde mi (`type()`, `math.type()` ile tamsayı)?
- [ ] **Aralık**: miktar alt/üst sınırlı mı (negatif, sıfır, çok büyük)?
- [ ] **Mesafe**: oyuncu gerçekten o noktaya yakın mı (sunucuda `GetEntityCoords(GetPlayerPed(source))`)?
- [ ] **Yetki**: bu oyuncu bu işi yapabilir mi (meslek, ace izni, sahiplik)?
- [ ] **Bekleme (cooldown)**: kısa sürede tekrar çağrı engelleniyor mu?
- [ ] **Durum**: işlem bu anda geçerli mi (zaten başlamış mı, nesne hâlâ var mı)?
- [ ] Sunucu-içi olaya `RegisterNetEvent` **eklenmez** (ağa açılır); `AddEventHandler` yeterli.
- [ ] `source` değeri olayın başında bir kez yerel değişkene alınır (bekleyen çağrılarda değişmesin).

## 3. Önce al, sonra ver

- [ ] Para/item önce alınır, sonra ürün verilir; her adımın dönüşü kontrol edilir.
- [ ] Verme başarısızsa alınan şey **iade** edilir.
- [ ] Aynı işlem iki kez tetiklenirse kaynak iki kez harcanmaz (kilit ya da tekil kayıt).
- [ ] Oyuncu çıkınca (`playerDropped`) bekleme tabloları, kilitler ve yarım kalan işlemler temizlenir.

## 4. Veritabanı

- [ ] Sorgular **parametreli** (`?` ya da `@ad`); metin birleştirme (`..`) yok.
- [ ] `SELECT *` yok; yalnız gereken sütunlar.
- [ ] Tablolar migration/kurulum dosyasıyla oluşur (`install.sql` gibi), elle komut istemez.
- [ ] Sık sorgulanan sütunlarda index var; döngü içinde sorgu yok (toplu sorgu).
- [ ] `await` varyantı kullanılan yerde hata dönüşü kontrol ediliyor.

## 5. Performans

- [ ] Boşta kaynak neredeyse hiç işlemci harcamaz; ölçülen `resmon` değeri düşük.
- [ ] Gereksiz `Wait(0)` döngüsü ve gereksiz thread yok; olay tabanlı çalış.
- [ ] Mesafeye göre dinamik bekleme: oyuncu uzaktayken döngü seyrek, yakınken sık.
- [ ] Entity, blip, NUI ve olay dinleyicileri kaynak durunca (`onResourceStop`) temizlenir.
- [ ] Sunucu tarafı toplu işler (tüm oyunculara döngü) sınırlı sıklıkta.

## 6. Kod düzeni

- [ ] Framework farkı (ESX, QBCore, Qbox, bağımsız) tek bir köprü (`bridge/`) katmanında; gövde framework bilmez.
- [ ] Config ikiye ayrılır: istemci (görsel) ve sunucu (fiyat, yetki). Oyuncunun göremeyeceği değer istemci config'inde değil.
- [ ] Metinler dil dosyasında (`locales/`), kodda sabit metin yok.
- [ ] `local` tanımı ilk kullanımdan önce (sözdizimi geçerli kalır ama çalışma anında `nil` olur).
- [ ] Global değişken sızıntısı yok (`local` unutulmamış); kod tek bir temiz Lua yapısında.
- [ ] Bir mekaniğin tek sahibi var; aynı mantık iki scriptte yazılmamış.
- [ ] `exports.kaynak:Fonksiyon()` biçiminde ya da `exports.kaynak.Fonksiyon(...)` ile çağrının doğru yazılışı denendi.

## 7. Sürüm öncesi

- [ ] `node src/ck.js <klasör>` temiz.
- [ ] `node src/tara.js <klasör>` adaylarının hepsi okundu; gerekçeli olanlar not edildi.
- [ ] Her yeni yol sahte veriyle en az bir kez gerçekten çalıştırıldı (sözdizimi denetimi tanımsız değişkeni yakalamaz).
- [ ] Test sunucusunda kaynak restart edilip F8 ve sunucu konsolunda hata yok.
- [ ] README: kurulum, bağımlılıklar, komutlar ve config açıklaması.
- [ ] Dışa açık metinde ölçü rakamı (ms vb.) vaadi yok.
