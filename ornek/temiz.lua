-- Ornek: sunucu tarafinda dogrulayan, parametreli sorgu kullanan temiz bir olay.
local bekleme = {}          -- kaynak -> son kullanim zamani (ms)
local SATIN_AL_BEKLEME = 1500

local FIYATLAR = { ekmek = 10, su = 5 } -- yalnizca sunucuda; istemci fiyat gonderemez

local function satinAl(kaynak, urun, adet)
  if type(urun) ~= 'string' or not FIYATLAR[urun] then return false, 'gecersiz_urun' end
  if math.type(adet) ~= 'integer' or adet < 1 or adet > 10 then return false, 'gecersiz_adet' end
  local simdi = GetGameTimer()
  if bekleme[kaynak] and simdi - bekleme[kaynak] < SATIN_AL_BEKLEME then return false, 'cok_hizli' end
  bekleme[kaynak] = simdi
  local tutar = FIYATLAR[urun] * adet
  -- once AL (para), sonra VER (esya); basarisizsa iade
  if not ParaAl(kaynak, tutar) then return false, 'yetersiz_bakiye' end
  if not EsyaVer(kaynak, urun, adet) then
    ParaVer(kaynak, tutar)
    return false, 'esya_verilemedi'
  end
  return true
end

RegisterNetEvent('ornek:satinal', function(urun, adet)
  local kaynak = source
  local ok, sebep = satinAl(kaynak, urun, adet)
  TriggerClientEvent('ornek:sonuc', kaynak, ok, sebep)
end)

AddEventHandler('playerDropped', function() bekleme[source] = nil end)

MySQL.insert('INSERT INTO satislar (oyuncu, urun, adet) VALUES (?, ?, ?)', { 'x', 'ekmek', 1 })
local hash = `adder`
