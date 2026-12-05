const assert = require('assert');
const path = require('path');
const fs = require('fs');
const { denetle } = require('../src/ck');
const { tara } = require('../src/tara');
const { backtickDonustur } = require('../src/lua-backtick');
const O = path.join(__dirname, '..', 'ornek');
const oku = (a) => fs.readFileSync(path.join(O, a), 'utf8');

assert.strictEqual(denetle(oku('temiz.lua')), null, 'temiz.lua gecmeli');
assert.ok(denetle(oku('hatali.lua')), 'hatali.lua hata vermeli');
assert.strictEqual(denetle('local x = `adder`'), null, 'backtick hash gecmeli');
assert.strictEqual(denetle('local q = "ALTER TABLE `t` ADD `c` INT"'), null, 'string icindeki backtick bozulmamali');
assert.strictEqual(backtickDonustur('local a = `abc`'), 'local a = "abc"');

const r = tara(oku('riskli.lua')).map((x) => x.kural);
['select-yildiz', 'sql-birlestirme', 'bekleme-0', 'ag-olayi'].forEach((k) => assert.ok(r.includes(k), 'beklenen aday: ' + k));
assert.ok(!tara(oku('temiz.lua')).some((x) => x.kural === 'select-yildiz' || x.kural === 'sql-birlestirme' || x.kural === 'bekleme-0'));
console.log('testler gecti');
