#!/usr/bin/env node
// Lua sozdizimi denetimi (CfxLua uyumlu).
//
// Kullanim:
//   node src/ck.js <dosya.lua | klasor> [...]     birden cok yol verilebilir; klasorler ozyinelemeli taranir
//   node src/ck.js resources/ --sessiz             yalnizca hatalari yazar
//
// Cikis kodu: 0 = hepsi temiz, 1 = en az bir hata, 2 = kullanim hatasi.
// Not: bu bir SOZDIZIMI denetimidir. Tanimsiz degisken gibi calisma ani hatalarini yakalamaz;
// degisen her yolu en az bir kez gercekten calistirin.
const fs = require('fs');
const path = require('path');
const luaparse = require('luaparse');
const { backtickDonustur } = require('./lua-backtick');

const ATLA = new Set(['node_modules', '.git']);

function luaDosyalari(yol, cikti) {
  const st = fs.statSync(yol);
  if (st.isDirectory()) {
    for (const ad of fs.readdirSync(yol)) {
      if (!ATLA.has(ad)) luaDosyalari(path.join(yol, ad), cikti);
    }
  } else if (yol.toLowerCase().endsWith('.lua')) {
    cikti.push(yol);
  }
  return cikti;
}

function denetle(kaynak) {
  try {
    luaparse.parse(backtickDonustur(kaynak), { luaVersion: '5.3' });
    return null;
  } catch (e) {
    return e.message;
  }
}

function main(argv) {
  const sessiz = argv.includes('--sessiz');
  const yollar = argv.filter((a) => !a.startsWith('--'));
  if (!yollar.length) {
    console.error('kullanim: node src/ck.js <dosya.lua | klasor> [...] [--sessiz]');
    return 2;
  }
  const dosyalar = [];
  for (const y of yollar) {
    if (!fs.existsSync(y)) { console.error('bulunamadi: ' + y); return 2; }
    luaDosyalari(y, dosyalar);
  }
  let hata = 0;
  for (const d of dosyalar) {
    const m = denetle(fs.readFileSync(d, 'utf8'));
    if (m) { hata++; console.error('HATA ' + d + '\n   ' + m); }
    else if (!sessiz) console.log('ok   ' + d);
  }
  console.log(`${dosyalar.length} dosya, ${hata} hata`);
  return hata ? 1 : 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { denetle, luaDosyalari };
