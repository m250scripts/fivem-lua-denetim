-- Ornek: bilerek hatali dosya (sozdizimi denetimi bunu yakalamali).
RegisterNetEvent('ornek:hatali', function(adet)
  if adet > 5 then
    print('cok')
  -- 'end' eksik
