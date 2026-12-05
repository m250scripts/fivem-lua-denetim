// CfxLua backtick hash literal -> string donusturucu.
//
// CfxLua'da `kelime` ifadesi derleme aninda hash'e donusur. Standart Lua ayrıştırıcıları bunu bilmez.
// Bu modul yalnizca KOD baglamindaki tek satirlik `HASH` ifadelerini "HASH" string'ine cevirir.
// Tirnak ici, uzun string [[ ]] ve yorumlar atlanir (SQL metinlerindeki backtick'ler bozulmaz).
function backtickDonustur(s) {
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];

    // satir yorumu / uzun yorum
    if (c === '-' && s[i + 1] === '-') {
      const uzun = s.slice(i + 2).match(/^\[(=*)\[/);
      if (uzun) {
        const kapak = ']' + uzun[1] + ']';
        const son = s.indexOf(kapak, i);
        const bit = son === -1 ? s.length : son + kapak.length;
        out += s.slice(i, bit); i = bit; continue;
      }
      const nl = s.indexOf('\n', i);
      const bit = nl === -1 ? s.length : nl;
      out += s.slice(i, bit); i = bit; continue;
    }

    // uzun string [[ ]] / [=[ ]=]
    const uzunStr = s.slice(i).match(/^\[(=*)\[/);
    if (uzunStr) {
      const kapak = ']' + uzunStr[1] + ']';
      const son = s.indexOf(kapak, i);
      const bit = son === -1 ? s.length : son + kapak.length;
      out += s.slice(i, bit); i = bit; continue;
    }

    // normal string, kacis karakterlerine saygi duy
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < s.length) {
        if (s[j] === '\\') { j += 2; continue; }
        if (s[j] === c || s[j] === '\n') break;
        j++;
      }
      const bit = Math.min(j + 1, s.length);
      out += s.slice(i, bit); i = bit; continue;
    }

    // KOD baglamindaki backtick = CfxLua hash literal
    if (c === '`') {
      const son = s.indexOf('`', i + 1);
      if (son !== -1 && !s.slice(i + 1, son).includes('\n')) {
        out += '"' + s.slice(i + 1, son) + '"';
        i = son + 1; continue;
      }
    }

    out += c; i++;
  }
  return out;
}

module.exports = { backtickDonustur };
