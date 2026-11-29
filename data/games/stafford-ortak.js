// Stafford Gambiti modülündeki beş maçın ortak ilk sekiz yarım hamlesi (1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6).
// Motor değerleri: Stockfish 16, derinlik 20; artı değer Beyazın, eksi değer Siyahın üstünlüğü.
export const staffordAcilis = {
  '1w': {
    text: '1.e4: şah piyonu iki kare ilerler, merkezde d5 ve f5 karelerini kontrol eder, f1 filine ve vezire yol açar.',
    amac: 'Merkezi tutmak ve hızlı gelişim. Bu maçlarda Beyazın açılış seçimi değil, Siyahın 2...Nf6 ve 3...Nc6 kararları belirleyici olacak.',
    neden: 'En popüler ilk hamle; açık oyunlara ve doğrudan taş oyununa götürür. Motor ilk hamleler arasında neredeyse fark görmez (Motor: +0.3).',
    diger: [
      { move: '1.d4', text: 'Kapalı oyunlara yönelir; motor eşdeğer görür (+0.3).' },
      { move: '1.Nf3', text: 'Esnek bir başlangıç (+0.3).' },
    ],
  },
  '1b': {
    text: '1...e5: Siyah simetrik cevap verir ve merkezde d4 ve f4 karelerini kontrol eder.',
    amac: 'Merkezde eşit pay almak ve açık oyuna girmek. Stafford Gambiti ancak 1...e5 ve 2...Nf6 (Petrov Savunması) sonrası mümkündür.',
    neden: '1...e5 en klasik cevaptır; Siyahın taşları için çaprazları açar.',
    diger: [
      { move: '1...c5', text: 'Sicilya Savunması; dengesiz ve keskin oyun (+0.4).' },
      { move: '1...e6', text: 'Fransız Savunması; daha kapalı yapılar (+0.4).' },
    ],
  },
  '2w': {
    text: '2.Nf3: at gelişir ve doğrudan e5 piyonuna saldırır.',
    amac: 'Gelişirken tempo kazanmak; Siyahı e5 piyonunu korumaya zorlamak.',
    neden: 'Açık oyunların ana hamlesi. Siyah genellikle 2...Nc6 ile korur; bu maçlarda ise karşı saldırıyla (2...Nf6) cevap verir.',
    diger: [
      { move: '2.Nc3', text: 'Viyana Oyunu; daha az doğrudan (+0.1).' },
      { move: '2.Bc4', text: 'Fil Açılışı (+0.0).' },
    ],
  },
  '2b': {
    text: '2...Nf6: Petrov (Rus) Savunması. Siyah e5’i korumaz, onun yerine e4 piyonuna karşı saldırır.',
    amac: 'Simetrik karşı saldırı: Beyaz e5’i alırsa Siyah da e4’ü almaya hazırlanır. Stafford oyuncusu ise bu konumu bir tuzak sahnesine çevirmeyi planlar.',
    neden: 'Petrov, en üst düzeyde son derece sağlam kabul edilen bir savunmadır; ama sağlam olan devam 3.Nxe5 sonrası 3...d6’dır. Stafford Gambiti, Petrov’un içinden çıkan riskli bir yan yoldur.',
    diger: [
      { move: '2...Nc6', text: 'e5’i korur; İspanyol, İtalyan ve İskoç oyunlarına gider (Motor: +0.2).' },
      { move: '2...d6', text: 'Philidor Savunması; pasif ama sağlam (+0.6).' },
    ],
  },
  '3w': {
    text: '3.Nxe5: Beyaz merkezdeki piyonu alır.',
    amac: 'Bir piyonu kazanmak ve Siyahı e4’ü geri almaya zorlamak (Petrov’un ana yolu).',
    neden: 'En doğal ve en iyi hamle (Motor: +0.4). Petrov’da Siyah piyonu genellikle 3...d6 4.Nf3 Nxe4 ile geri alır.',
    diger: [
      { move: '3.d4', text: 'Steinitz hattı; merkezi hemen açar (+0.3).' },
      { move: '3.Nc3', text: 'Dört At oyununa geçiş (+0.1).' },
    ],
  },
  '3b': {
    text: '3...Nc6: **Stafford Gambiti.** Siyah piyonu geri almak yerine atını e5’teki ata karşı geliştirir ve bir piyonu feda eder.',
    amac: 'Hızlı gelişim, açık d-hattı ve tuzaklar. 4.Nxc6 dxc6 sonrası Siyahın c8 fili ve veziri hemen açılır; c5’e gelecek fil f2’ye, at da g4’e bakarak Beyaz şahına karşı baskı kurar.',
    neden: 'Gambit, objektif olarak doğru değildir: motor 3...d6 sonrası +0.4 gösterirken 3...Nc6 sonrası +1.6 gösterir, yani Siyah hiçbir karşılık almadan bir piyon geride kalır. Ama hazırlıksız rakipler için tehlikelidir; IM Eric Rosen’ın video ve yayınlarıyla 2020’lerin başında internette çok yayıldı. Bu modüldeki maçların ikisini Rosen kendisi kazanıyor; diğer üçünde Caruana, Van Foreest ve Pranav gibi güçlü oyuncular gambiti hızlı oyunlarda deniyor.',
    diger: [
      { move: '3...d6', text: 'Petrov’un ana yolu: 4.Nf3 Nxe4 5.d4 d5 ile Siyah piyonu geri alır (Motor: +0.4).' },
      { move: '3...Nxe4', text: 'Simetriyi hemen sürdürmek riskli: 4.Qe2 Qe7 5.Qxe4 d6 6.d4 sonrası Beyaz piyonu korur (+0.6).' },
    ],
  },
  '4w': {
    text: '4.Nxc6: Beyaz atları değişir ve Siyahın piyon yapısını bozar.',
    amac: 'Bir piyon fazlasını korumak; Siyahın c6’ya almak zorunda kaldığı piyonla piyon yapısını zayıflatmak.',
    neden: 'Motorun en iyi bulduğu hamle (Motor: +1.6). 4.Nf3 Nxe4 piyonu geri verir ve eşitliğe yakındır (+0.1); 4.d4 ise 4...Qe7 ile Siyaha piyonu geri alma şansı verir (+0.8).',
    diger: [
      { move: '4.Nf3', text: 'Gambiti reddetmek: 4...Nxe4 sonrası denge (+0.1). Sağlam ama Beyazın tüm üstünlüğünü bırakır.' },
      { move: '4.d4', text: '4...Qe7 5.Nc3 Nxe5 6.dxe5 Qxe5 ile Siyah piyonu geri alır (+0.8).' },
    ],
  },
  '4b': {
    text: '4...dxc6: Siyah merkeze doğru değil kenara doğru alır ve d-hattını açar.',
    amac: 'c8 filine ve d8 vezirine çapraz ve hat açmak. Vezir d4’e, fil c5’e gelerek f2’ye karşı birleşik baskı kurabilir.',
    neden: 'Stafford’un fikri budur: Siyah piyon yapısını bozdurur ama gelişimde tempo kazanır. Motor 4...bxc6’yı da eşdeğer görür (+1.6), fakat bu hamle saldırı şansı vermez. 4...Nxe4?? ise 5.Nxd8 ile vezir kaybettirir (+7.1).',
    diger: [
      { move: '4...bxc6', text: 'Merkeze doğru alış; daha sağlam ama pasif (+1.6).' },
      { move: '4...Nxe4??', text: '5.Nxd8 ile vezir gider (+7.1).' },
    ],
  },
};
