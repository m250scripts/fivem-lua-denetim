#!/usr/bin/env node
// Guvenlik ADAY tarayicisi. Kesin hukum vermez: "buraya bak" listesi uretir.
// Her bulguyu kodu okuyarak dogrulayin (yanlis pozitif normaldir).
//
// Kullanim: node src/tara.js <dosya.lua | klasor> [...]
// Cikis kodu: 0 = aday yok, 1 = aday var, 2 = kullanim hatasi.
const fs = require('fs');
const { luaDosyalari } = require('./ck');

// Her kural: ad, satir deseni, aciklama. Satir yorumu olan satirlar atlanir.
const KURALLAR = [
  { ad: 'select-yildiz', re: /select\s+\*/i, not: 'SELECT * kullanma; yalnizca gereken sutunlari sec.' },
  { ad: 'sql-birlestirme', re: /(query|execute|scalar|single|insert|update)\w*[.:(]\s*\(?\s*["'][^"']*["']\s*\.\./i, not: 'SQL metni .. ile birlestiriliyor; parametreli sorgu (? / @ad) kullan.' },
  { ad: 'bekleme-0', re: /\bWait\s*\(\s*0\s*\)/, not: 'Wait(0) dongusu her karede calisir; olay tabanli tasarimi ya da daha uzun bekleme dene.' },
  { ad: 'client-fiyat', re: /TriggerServerEvent\s*\([^)]*\b(price|fiyat|amount|miktar|money|reward|odul)\b/i, not: 'Istemci fiyat/miktar/odul gonderiyor gibi; sunucuda yeniden hesaplanmali.' },
  { ad: 'ag-olayi', re: /RegisterNetEvent\s*\(/, not: 'Agdan erisilebilir olay: tip, mesafe, yetki, miktar, bekleme suresi denetimi var mi?' },
  { ad: 'yetki-istemciden', re: /(isAdmin|is_admin|yetki|permission)\w*\s*=\s*(data|args|payload)\./i, not: 'Yetki istemciden gelen veriden okunuyor gibi.' },
];

function tara(kaynak) {
  const bulgular = [];
  const satirlar = kaynak.split(/\r?\n/);
  satirlar.forEach((s, i) => {
    const t = s.trim();
    if (!t || t.startsWith('--')) return;
    for (const k of KURALLAR) {
      if (k.re.test(s)) bulgular.push({ satir: i + 1, kural: k.ad, not: k.not, kod: t.slice(0, 120) });
    }
  });
  return bulgular;
}

function main(argv) {
  const yollar = argv.filter((a) => !a.startsWith('--'));
  if (!yollar.length) { console.error('kullanim: node src/tara.js <dosya.lua | klasor> [...]'); return 2; }
  const dosyalar = [];
  for (const y of yollar) {
    if (!fs.existsSync(y)) { console.error('bulunamadi: ' + y); return 2; }
    luaDosyalari(y, dosyalar);
  }
  let toplam = 0;
  for (const d of dosyalar) {
    const b = tara(fs.readFileSync(d, 'utf8'));
    for (const x of b) { toplam++; console.log(`${d}:${x.satir} [${x.kural}] ${x.not}\n    ${x.kod}`); }
  }
  console.log(`${dosyalar.length} dosya, ${toplam} aday`);
  return toplam ? 1 : 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { tara, KURALLAR };
