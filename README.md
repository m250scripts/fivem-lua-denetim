# fivem-lua-denetim

FiveM script geliştiricileri için iki küçük araç ve bir kontrol listesi.

- `src/ck.js`: Lua sözdizimi denetimi. **CfxLua** uyumlu: `` `hash` `` literalini tanır, ama SQL metinlerinin içindeki
  backtick'e dokunmaz (yanlış pozitif vermez). Dosya ya da klasör alır, klasörü özyinelemeli tarar.
- `src/tara.js`: güvenlik **aday** tarayıcısı (ağ olayı, `SELECT *`, SQL birleştirme, `Wait(0)`, istemciden gelen fiyat...).
  Karar vermez, "buraya bak" listesi çıkarır.
- [KONTROL-LISTESI.md](KONTROL-LISTESI.md): server-authoritative tasarım, ağ olayı doğrulama, önce al sonra ver,
  parametreli SQL, performans, sürüm öncesi kontrol.

> English: [README.en.md](README.en.md) · checklist: [CHECKLIST.en.md](CHECKLIST.en.md)

## Kurulum

```bash
npm install
```

Gereksinim: Node.js 18+. Tek bağımlılık `luaparse`.

## Kullanım

```bash
node src/ck.js resources/               # klasörü tara
node src/ck.js a.lua b.lua --sessiz     # yalnız hataları yaz
node src/tara.js resources/             # güvenlik adayları
npm test                                # örneklerle kendi testi
```

Çıkış kodu: `0` temiz, `1` hata/aday var, `2` kullanım hatası. CI'da ya da git pre-commit kancasında kullanılabilir.

`ornek/` klasöründe üç dosya var: `temiz.lua` (doğrulayan örnek), `hatali.lua` (bilerek sözdizimi hatalı),
`riskli.lua` (sözdizimi doğru, güvenlik adayları var). Kendi klasörünü taratırken `ornek/` dışında tut.

## Sınırlar

- Sözdizimi denetimi Lua 5.3 dil bilgisine göre yapılır. Tanımsız değişken, yanlış `exports` çağrısı gibi **çalışma anı**
  hatalarını yakalamaz; değiştirdiğin her yolu gerçekten çalıştır.
- Tarayıcı satır başına desen eşleştirir; yanlış pozitif ve kaçırma olur. Kontrol listesinin yerini tutmaz.

## Lisans

MIT, telif M250 Development. Bkz. [LICENSE](LICENSE).
