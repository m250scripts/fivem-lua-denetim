-- Ornek: sozdizimi dogru ama guvenlik acisindan riskli (tara.js adaylari gosterir).
RegisterNetEvent('ornek:riskli', function(fiyat, miktar)
  local src = source
  MySQL.query('SELECT * FROM oyuncular WHERE id = ' .. src)
  ParaVer(src, fiyat * miktar)
end)

CreateThread(function()
  while true do
    Wait(0)
  end
end)
