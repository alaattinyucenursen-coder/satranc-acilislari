// Demin – Rosen, Titled Tuesday (chess.com, çevrim içi yıldırım) 2021. Kaynak: The Week in Chess (TWIC 1404).
import { staffordAcilis } from './stafford-ortak.js';

export default {
  id: 'demin-rosen-2021',
  theme: '5.Bc4? sonrası ...Ng4-e5: vezir tuzağı ve f3’te at fedası',
  white: 'V. Demin', black: 'Eric Rosen',
  whiteShort: 'Demin', blackShort: 'Rosen',
  event: 'Titled Tuesday (chess.com, çevrim içi yıldırım, 11. tur)', site: 'İnternet', year: 2021, eco: 'C42',
  variation: 'Stafford Gambiti, 5.Bc4 Bc5 6.O-O Ng4',
  result: '0-1',
  pgn: `1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Bc4 Bc5 6. O-O Ng4 7. Qf3 Ne5 8. Qe2 Bg4 9. Bxf7+ Kxf7 10. Qe1 Nf3+ 11. gxf3 Bxf3 12. d4 Qh4 0-1`,

  summary: 'Eric Rosen’ın 28 Eylül 2021 Titled Tuesday turnuvasında IM Demin’e karşı kazandığı bu 12 hamlelik maç, Stafford’da Beyazın en doğal görünen ama en tehlikeli devamlarından birini gösteriyor: **5.Bc4?** Fil f7’ye bakar ama e4 piyonunu korumasız bırakır ve f2’yi savunmaz (Motor: +1.6’dan +0.2’ye). 5...Bc5 6.O-O? sonrası Rosen **6...Ng4!** ile filini ve atını f2’ye yöneltti. 7.Qf3 (en iyi savunma) Ne5 ile at, Beyaz vezrine ve c4 filine saldırdı. Beyaz vezri **8.Qe2??** ile e2’ye çekti; ama 8...Bg4! vezri kovaladı ve vezirin güvenli bir karesi kalmadı (8.Qc3 ya da 8.Qb3 ile denge sürüyordu). Demin vezri kurtarmak için **9.Bxf7+** ile bir fil verdi, ama 10.Qe1? sonrası **10...Nf3+!** atı şaha feda etti: 11.gxf3 Bxf3 ile fil g2’yi kontrol etti ve 12.d4 Qh4 sonrası ...Qg4# ya da ...Qh3 ve ...Qg2# matları karşılanamaz hale geldi; Beyaz terk etti. Ders açık: Stafford’da f2 karesi ve vezrin kaçış kareleri her hamlede kontrol edilmeli; c4 fili saldırı için güzel görünür ama savunmaya katkısı yoktur.',
  intro: 'Stafford Gambiti’nde 4.Nxc6 dxc6 sonrası **5.Bc4**, f7’ye baskı kuran doğal bir gelişim hamlesi gibi görünür; İtalyan Oyunu’nda bu filin yeri c4’tür. Ama burada iki sorun var: e4 piyonu korumasız kalır (5...Nxe4! piyonu geri alır, Motor: +0.2) ve f2 karesi savunmasızdır. 5...Bc5 sonrası 6.O-O? 6...Ng4! ile Siyahın atı, fili ve veziri (…Qh4) f2’ye birlikte saldırır. Beyazın tek iyi savunması 7.Qf3’tür; 7...Ne5 sonrası vezir yine saldırı altındadır ve doğru kareyi (c3 ya da b3) bulmak zorundadır. Tahta Siyahın tarafından gösterilir; alıştırmalarda Siyahın hamlelerini bulursunuz.',
  plans: {
    white: { title: 'Beyazın planı', points: [
      'Piyon fazlasını korumak için e4’ü sağlam tutmak: 5.d3 ya da 5.Nc3 (Motor: +1.6). 5.Bc4 e4’ü korumasız bırakır.',
      'f2 karesini savunmak: rok yapmadan önce f3 (6.f3, +0.9) ya da Qe2/d3 ile …Ng4 fikrini önlemek.',
      '6...Ng4 sonrası 7.Qf3! ile f2 ve f7’ye aynı anda bakmak; 7...Ne5 gelince vezri **c3 ya da b3**’e götürmek (ikisi de yaklaşık eşit).',
      'Vezir saldırı altındayken kaçış karelerini kontrol etmek: e2’deki vezir …Bg4 ile kovalanır ve gidecek yeri kalmaz.',
      'Taş kaybettikten sonra şahın etrafını sağlam tutmak: 10.Nc3 (−6.2) ile oyun sürüyordu; 10.Qe1? f3 karesini kontrol eden son taşı uzaklaştırdı.',
    ] },
    black: { title: 'Siyahın planı', points: [
      '5.Bc4’e karşı en iyisi 5...Nxe4! ile piyonu geri almaktır (Motor: +0.2); Rosen ise 5...Bc5 ile saldırı yolunu seçti.',
      'Beyaz rok yaptıktan sonra **...Ng4** ile f2’ye üçüncü saldırıyı eklemek; …Qh4 de h2 ve f2’ye bakar.',
      'At e5’e dönerek hem c4 filine hem f3 ve d3 karelerine bakar; Beyaz vezri tempo kaybederek yer değiştirmek zorunda kalır.',
      '…Bg4 ile vezri kovalamak: vezir e2’de, Siyah fil g4’te, at e5’te — vezrin gidebileceği her kare kontrol altında.',
      'Şah f7’de açık olsa bile saldırıyı sürdürmek: **…Nf3+!** atı şaha feda eder, g-piyonu alınca fil f3’ten g2’ye bakar ve vezir h4-g4 ya da h3-g2 ile mat eder.',
    ] },
  },
  critical: [
    { move: '5w', title: '5.Bc4? e4 ve f2 korumasız', text: 'Fil f7’ye bakar ama Stafford’da bu çapraz saldırı yaratmaz; Siyahın şahı rok yapmadan da güvendedir. Motor: 5.d3 +1.64, 5.Nc3 +1.60, 5.Bc4 +0.15. En basit cevap 5...Nxe4! (6.O-O Be7 7.d4, eşit). 6.Bxf7+? ise 6...Kxf7 ile Siyaha bir taş kazandırır (−3.4).' },
    { move: '6b', title: '6...Ng4! f2’ye üçlü baskı', text: 'At, c5 fili ve gelecek …Qh4 aynı kareye (f2) bakar. Motor: ...Ng4 −0.49; ...Nxe4 +0.81. Beyazın en iyi savunması 7.Qf3 (Motor: −0.32): vezir f2’yi korur ve f7’ye bakar. 7.h3? Nxf2 ya da 7.d4? Bxd4 Siyaha üstünlük verir.' },
    { move: '8w', title: '8.Qe2?? vezir tuzağa giriyor', text: 'Vezir c4 filini korumak için e2’ye gelir, ama 8...Bg4! ile kovalanır. Vezirin kaçabileceği kareler: e3 (…Bxe3), d1 ve e1 (fil c4 düşer, saldırı sürer), f1 yok (kale var). Motor: 8.Qc3 −0.24, 8.Qb3 −0.37, 8.Qe2 −5.42. Doğru kareler c3 ve b3’tür, çünkü orada vezir hem c4 filini hem de f7’ye baskıyı korur.' },
    { move: '9w', title: '9.Bxf7+ çaresiz bir kurtarma girişimi', text: 'Beyaz fili feda edip vezire zaman kazandırmak ister. Motor 9.Nc3’ü (−5.44, 9...Bxe2 10.Bxe2 sonrası Beyaz vezir için fil ve at alır) biraz daha iyi bulur. 9...Kxf7 sonrası Siyahın şahı açık, ama Beyazın saldırı gücü yok.' },
    { move: '10b', title: '10...Nf3+! at şaha feda ediliyor', text: 'At f3’e sıçrayarak şah çeker ve vezire saldırır. 11.gxf3 Bxf3 sonrası fil g2 ve h1’e bakar, vezir h4’e gelir ve …Qg4# ya da …Qh3-g2# tehdit edilir. 11.Kh1 de 11...Qh4 12.h3 Bxh3 ile mat ağına girer (motor 6 hamlede mat buluyor). Motor: ...Nf3+ mat buluyor; ...Qh4 −10, ...Rf8 −4.2.' },
  ],
  lessons: [
    'Stafford’da c4 fili saldırı için doğal görünür ama e4 ve f2’yi korumaz; 5.d3 ya da 5.Nc3 ile önce e4’ü korumak gerekir.',
    'Kısa rok yapılan şahın f2 karesi, …Bc5, …Ng4 ve …Qh4 üçlüsünün ortak hedefidir; rok yapmadan önce bu saldırıyı hesaplamak gerekir.',
    'Bir vezir saldırı altındayken yalnızca “güvenli” görünen kareye değil, bir sonraki hamlede de güvenli olacak kareye gitmelidir: e2’deki vezir …Bg4 ile tekrar kovalandı.',
    'Şah f7’de açık olsa bile saldırının sürmesi, Beyazın taşlarının savunmaya ne kadar katıldığına bağlıdır; Beyazın vezir kanadı taşları (Nb1, Bc1, Ra1) hiç oynamadı.',
    '…Nf3+ gibi fedalar şahın önündeki g-piyonunu uzaklaştırır; ardından fil ve vezir açılan çaprazda (h1-a8) ve h-hattında mat kurar.',
  ],
  qa: [
    { q: '5.Bc4 neden kötü? İtalyan Oyunu’nda fil c4’e gelmiyor mu?', a: 'İtalyan’da e4 piyonu genellikle d3 ya da Nc3 ile korunur ve fil f7’ye baskı yaparken Siyahın şahı henüz merkezdedir. Stafford’da ise Siyah piyonu feda edip hızla gelişir; 5.Bc4 sonrası 5...Nxe4! piyonu geri alır (Motor: +0.2). Ayrıca c4 fili f2 savunmasına katılmaz, bu yüzden 5...Bc5 ve 6...Ng4 ile Siyahın saldırısı çok hızlı gelir.' },
    { q: '7...Ne5 sonrası vezir nereye gitmeliydi?', a: 'Motora göre 8.Qc3 (−0.24) ya da 8.Qb3 (−0.37). Bu karelerde vezir c4 filini korur, f7’ye baskıyı sürdürür ve Siyahın filiyle kovalanamaz. 8.Qe2?? ise 8...Bg4 ile kovalanır ve vezir ya da fil düşer (−5.4).' },
    { q: '8...Bg4 sonrası Beyazın gerçekten çaresi yok muydu?', a: 'Vezir kaybedilmez ama materyal gider: 9.Nc3 Bxe2 10.Bxe2 sonrası Beyaz vezir için fil alır (−5.4); 9.Qe3 Bxe3 de benzer. Demin’in 9.Bxf7+ hamlesi ise bir fil verip veziri e1’e kurtarmayı denedi; sonuç olarak Beyaz bir taş geride ve şahı saldırı altında kaldı.' },
    { q: '10...Nf3+ sonrası 11.Kh1 oynansaydı?', a: '11...Qh4! 12.h3 Bxh3 13.gxf3 Bg4+ 14.Kg2 Qh3+ ve mat (motor 6 hamlede mat buluyor). Şah h1’de olsa bile f3’teki at ve h-hattındaki vezir şahı sıkıştırır.' },
    { q: '12...Qh4 sonrası tehdit ne?', a: 'Vezir g4’e gelip f3 filiyle birlikte mat eder (…Qg4#) ya da h3’e gelip …Qg2# yapar. Örnek: 13.Bf4 Qh3 14.dxc5 Qg2#. Beyazın f3 filini alacak ya da g2’yi koruyacak bir taşı yok.' },
  ],
  notes: {
    ...staffordAcilis,
    '5w': {
      text: '5.Bc4?: fil f7’ye bakan çapraza gelir, ama e4 piyonunu korumasız bırakır.',
      amac: 'Hızlı gelişim, kısa rok ve f7’ye baskı.',
      neden: 'Doğal görünen ama yanlış bir hamle. Motor: 5.d3 +1.64, 5.Nc3 +1.60, 5.Bc4 +0.15. 5...Nxe4! ile Siyah piyonu geri alır ve oyun dengelenir.',
      diger: [
        { move: '5.d3', text: 'e4’ü korur, c1 filine yol açar (+1.64).' },
        { move: '5.Nc3', text: 'Gelişim ve e4’e koruma (+1.60).' },
        { move: '5.f3', text: 'e4’ü korur, …Ng4’ü önler (+1.57).' },
      ],
    },
    '5b': {
      text: '5...Bc5: fil f2’ye bakan çapraza gelir.',
      amac: 'Beyaz rok yaparsa …Ng4 ile f2’ye baskı kurmak.',
      neden: 'Motor 5...Nxe4!’ü daha iyi bulur (+0.18; piyon geri alınır), 5...Bc5 ise +0.98. Rosen saldırı yolunu seçti: Beyazın doğru savunmayı bulması gerekiyor.',
      diger: [
        { move: '5...Nxe4!', text: 'Piyonu geri almak: 6.O-O Be7 7.Re1 Nd6 8.Bb3 (+0.18).' },
        { move: '5...a5', text: '…a4 ile fili rahatsız etmek (+1.1).' },
      ],
    },
    '6w': {
      text: '6.O-O?: Beyaz rok yapar; ama f2 artık …Ng4 ve …Bc5’in ortak hedefi.',
      amac: 'Şahı güvenliğe almak ve kaleyi f1’e getirmek.',
      neden: 'Motor 6.f3’ü (+0.90) önerir: e4’ü korur ve g4 karesini kapatır. 6.O-O sonrası 6...Ng4! ile Siyah tehlikeli bir saldırı başlatır (−0.05).',
      diger: [
        { move: '6.f3', text: 'e4’ü korur ve …Ng4’ü önler (+0.90).' },
        { move: '6.Qf3', text: 'f2 ve f7’ye bakar (+0.52).' },
        { move: '6.d3', text: '6...Ng4 7.Qf3 Ne5 8.Qg3 Nxc4 (+0.49).' },
      ],
    },
    '6b': {
      text: '6...Ng4!: at f2’ye saldırır; c5 filiyle birlikte iki taş aynı kareye bakar.',
      amac: '…Nxf2 ya da …Qh4 ile f2 ve h2’ye baskı; Beyaz vezrini savunmaya zorlamak.',
      neden: 'Motorun en iyi hamlesi (−0.49). 6...Nxe4 (+0.81) piyonu alır ama saldırıyı bırakır.',
      diger: [
        { move: '6...Nxe4', text: '7.d3 Nd6 8.Re1+ ile Beyaz üstün (+0.81).' },
        { move: '6...Qd4', text: '7.d3 Ng4 8.Qd2 ile Beyaz savunur (+1.05).' },
      ],
    },
    '7w': {
      text: '7.Qf3: vezir f2’yi korur ve f7’ye bakar.',
      amac: '…Nxf2’yi önlemek; Bxf7+ fikriyle karşı baskı kurmak.',
      neden: 'Motorun en iyi savunması (−0.32). 7.h3? Nxf2 (−1.1) ve 7.d4? Bxd4 (−0.9) Siyaha üstünlük verir.',
      diger: [
        { move: '7.Qe2', text: '7...Qh4 8.h3 Ne5 (−0.53).' },
        { move: '7.h3?', text: '7...Nxf2! 8.Qf3 Nxe4+ (−1.07).' },
      ],
    },
    '7b': {
      text: '7...Ne5: at vezire ve c4 filine saldırır.',
      amac: 'Vezri tempo kaybettirerek kovmak; c4 filine ve f3, d3 karelerine baskı.',
      neden: 'Motorun en iyi hamlesi (−0.32). Beyaz şimdi vezri doğru kareye götürmek zorunda: c3 ya da b3.',
      diger: [
        { move: '7...O-O', text: '8.d3 Ne5 9.Qg3 ile Beyaz biraz üstün (+0.56).' },
      ],
    },
    '8w': {
      text: '8.Qe2??: vezir c4 filini korumak için e2’ye gelir, ama …Bg4 ile kovalanacaktır.',
      amac: 'Fili korumak ve e4’ü desteklemek.',
      neden: 'Ağır hata. Motor: 8.Qc3 −0.24, 8.Qb3 −0.37, 8.Qe2 −5.42. 8...Bg4! sonrası vezirin güvenli karesi yok: 9.Qe3 Bxe3, 9.Qxg4 Nxg4, 9.Qe1 ya da 9.Qd1 sonrası …Nxc4.',
      diger: [
        { move: '8.Qc3', text: 'Vezir c4 filini ve g7’ye baskıyı korur: 8...Bd4 9.Qb3 Qh4 (−0.24).' },
        { move: '8.Qb3', text: 'Fil korunur, f7’ye baskı sürer: 8...h5 9.Nc3 (−0.37).' },
      ],
    },
    '8b': {
      text: '8...Bg4!: fil vezre saldırır.',
      amac: 'Vezri tekrar kovmak; vezir kaçarken c4 filini korumasız bırakmak ya da vezri fil karşılığında kazanmak.',
      neden: 'Tek kazandıran hamle: 8...Bg4 −5.44; 8...h5 −1.11; 8...Qh4 −0.92.',
      diger: [
        { move: '8...Qh4', text: '9.d4 Bxd4 10.Qd2 ile Beyaz savunur (−0.92).' },
      ],
    },
    '9w': {
      text: '9.Bxf7+: fil f7’de şah çeker; vezire zaman kazandırmak için feda edilir.',
      amac: 'Vezri kurtarmak için bir tempo kazanmak.',
      neden: 'Çaresizlik hamlesi (−6.15). Motor 9.Nc3’ü (−5.44; 9...Bxe2 10.Bxe2) ya da 9.d4’ü (−5.59) önerir; her durumda Beyaz materyal kaybeder.',
      diger: [
        { move: '9.Nc3', text: '9...Bxe2 10.Bxe2 ile Beyaz vezir için fil ve tempo alır (−5.44).' },
        { move: '9.d4', text: '9...Bxe2 10.Bxe2 Bxd4 (−5.59).' },
      ],
    },
    '9b': {
      text: '9...Kxf7: şah fili alır.',
      amac: 'Bir taş fazlasıyla saldırıyı sürdürmek.',
      neden: 'En iyi hamle (−5.92). Şah f7’de açık görünse de Beyazın saldırıya katılacak taşı yok.',
      diger: [
        { move: '9...Kd7', text: 'Şahı vezir kanadına götürmek (−5.37).' },
      ],
    },
    '10w': {
      text: '10.Qe1?: vezir g4 filinden kaçar, ama f3 karesini korumayı bırakır.',
      amac: 'Vezri kurtarmak ve e-hattında kalmak.',
      neden: 'Mat ile sonuçlanan hata. Motor: 10.Nc3 −6.20 (10...Bxe2 11.Nxe2), 10.Qxg4 −6.8. 10.Qe1 sonrası 10...Nf3+! ile motor 7 hamlede mat buluyor.',
      diger: [
        { move: '10.Nc3', text: '10...Bxe2 11.Nxe2 Ng4 12.d3 Qh4 ile Siyah vezir fazlasıyla üstün (−6.2) ama mat yok.' },
        { move: '10.Qxg4', text: '10...Nxg4 11.d4 Bxd4 ile Siyah bir taş fazla (−6.8).' },
      ],
    },
    '10b': {
      text: '10...Nf3+!: at şah çekerek vezire saldırır.',
      amac: 'g2 piyonunu f3’e çekmek; ardından fil f3’ten g2’ye bakar ve vezir h4’e gelir.',
      neden: 'Motor mat buluyor (7 hamlede). 10...Qh4 de güçlü (−10), ama ...Nf3+ en hızlısı.',
      diger: [
        { move: '10...Qh4', text: '11.Qe3 Bxe3 12.fxe3+ Nf3+ (−10).' },
        { move: '10...Rf8', text: 'Daha yavaş (−4.2).' },
      ],
    },
    '11w': {
      text: '11.gxf3: Beyaz atı alır.',
      amac: 'Vezri e1’den kurtarmak ve atı ortadan kaldırmak.',
      neden: '11.Kh1 de mat ağına girer: 11...Qh4 12.h3 Bxh3 13.gxf3 Bg4+ 14.Kg2 Qh3+ (motor 6 hamlede mat). Durum kayıp.',
      diger: [
        { move: '11.Kh1', text: '11...Qh4 12.h3 Bxh3 13.gxf3 Bg4+ ile mat ağı.' },
      ],
    },
    '11b': {
      text: '11...Bxf3: fil f3’e girer; g2 ve h1 kareleri kontrol altında.',
      amac: '…Qg5+, …Qh4-g4# ya da …Qh3-g2# ile mat.',
      neden: 'Motor 5 hamlede mat buluyor: 12.Qe3 Bxe3 13.fxe3 Qg5+. 11...Bh3? ya da 11...Bh5? ise saldırıyı yavaşlatır.',
      diger: [
        { move: '11...Bh3?', text: '12.d4 Qf6 13.Qe3 ile Beyaz savunur (−3.0).' },
      ],
    },
    '12w': {
      text: '12.d4: Beyaz c5 filine saldırır ve c1 filine yol açar.',
      amac: 'Bf4 ya da Bg5 ile vezri engellemek.',
      neden: 'Durum kayıp (motor 3 hamlede mat buluyor). 12.Qe3 Bxe3 13.fxe3 biraz daha uzun direnir.',
      diger: [
        { move: '12.Qe3', text: '12...Bxe3 13.fxe3 Qg5+ 14.Kf2 Qg2+ (motor 4 hamlede mat buluyor).' },
      ],
    },
    '12b': {
      text: '12...Qh4: vezir h-hattına gelir; …Qg4# ve …Qh3-g2# tehdit ediliyor. Beyaz terk etti.',
      amac: 'f3 fili ile birlikte g2 ve g4 karelerinde mat.',
      neden: 'Motor 3 hamlede mat buluyor: 13.Bf4 Qh3 14.dxc5 Qg2#. 12...Qc8 ve 12...Qd7 de aynı fikirle mat eder.',
      diger: [
        { move: '12...Qd7', text: 'Vezir c8-h3 çaprazından h3’e gelir; aynı mat (3 hamlede).' },
      ],
    },
  },
  sources: [
    { title: 'The Week in Chess 1404 (Titled Tuesday, 28 Eylül 2021 maçları, PGN)', url: 'https://theweekinchess.com/html/twic1404.html' },
    { title: 'FIDE profili: Eric Rosen (FIDE no. 2032562)', url: 'https://ratings.fide.com/profile/2032562' },
    { title: 'FIDE profili: V. Demin (FIDE no. 4167457)', url: 'https://ratings.fide.com/profile/4167457' },
    { title: 'Wikipedia: Petrov’s Defence', url: 'https://en.wikipedia.org/wiki/Petrov%27s_Defence' },
  ],
  exercises: [
    { id: 'dro-1', kind: 'tekrar', plan: false, title: 'Vezri kovalamak',
      source: 'Demin – Rosen, Titled Tuesday 2021 (8. hamle)',
      fen: 'r1bqk2r/ppp2ppp/2p5/2b1n3/2B1P3/8/PPPPQPPP/RNB2RK1 b kq - 7 8',
      prompt: 'Beyaz vezri e2’ye çekip c4 filini korudu. Siyahın atı e5’te c4 ve f3’e bakıyor. Hangi hamle vezri yeniden kovalar ve materyal kazanır?',
      hint: 'Beyaz vezir kaçarken c4 filini korumayı sürdürebilir mi? Vezire tempo ile saldıran bir fil hamlesi arayın.',
      line: ['Bg4'],
      explanation: '**8...Bg4!** Vezir e3’e giderse …Bxe3, d1 ya da e1’e giderse …Nxc4; 9.Nc3 Bxe2 10.Bxe2 sonrası Siyah vezir için fil alır. Motor: ...Bg4 −5.4; ...Qh4 −0.9.',
      link: 'Saldırı altındaki vezir için güvenli kare, bir sonraki hamlede de güvenli olmalıdır; doğru kareler c3 ve b3’tü.' },
    { id: 'dro-2', kind: 'tekrar', plan: false, title: 'f3’te at fedası',
      source: 'Demin – Rosen, Titled Tuesday 2021 (10. hamle)',
      fen: 'r2q3r/ppp2kpp/2p5/2b1n3/4P1b1/8/PPPP1PPP/RNB1QRK1 b - - 1 10',
      prompt: 'Siyah bir taş fazla ama şahı f7’de. Beyaz vezri e1’e çekti. Siyah nasıl mat saldırısına geçer?',
      hint: 'At şah çekerek vezre de saldırabilir. g-piyonu atı alırsa hangi çapraz açılır?',
      line: ['Nf3+', 'gxf3', 'Bxf3'],
      explanation: '**10...Nf3+! 11.gxf3 Bxf3** ve …Qh4-g4# ya da …Qh3-g2# karşılanamaz. 11.Kh1 Qh4 12.h3 Bxh3 de mat ağıdır. Motor: ...Nf3+ mat buluyor; ...Qh4 −10.',
      link: 'Şahın önündeki g-piyonunu bir taş fedasıyla uzaklaştırmak, h1-a8 çaprazını ve g2 karesini fil ve vezire açar.' },
    { id: 'dro-3', kind: 'transfer', plan: false, title: 'f2’de fil, h1’de vezir',
      source: 'Nguyen Hong Nhung – Tay, Titled Tuesday (çevrim içi yıldırım), 2022 (12. hamle)',
      fen: 'r1b1k2r/ppp2ppp/2p5/2b5/4P3/2N3P1/PPPP1PqP/R1B1KQ1R b KQkq - 2 12',
      prompt: 'Bu kez Beyaz 5.Nc3 Bc5 6.Bc4? oynadı ve Siyah yine 6...Ng4 ile f2’ye saldırdı. Siyahın veziri g2’de. Hangi hamle Beyazın savunmasını yıkar?',
      hint: 'f2 piyonu Beyaz vezri f1’e bağlıyor. Fil şah çekerek vezri saptırabilir.',
      line: ['Bxf2+', 'Kd1', 'Qf3+'],
      explanation: '**12...Bxf2+!** 13.Qxf2 Qxh1+ ile kale düşer; oyunda 13.Kd1 Qf3+ 14.Ne2 Bh3 ile Siyah kesin üstün oldu. Motor: ...Bxf2+ −3.3; ...Qf3 0.0. 13.Kd1 sonrası ...Qf3+ −6.6; ...Bg4+ −4.0.',
      link: 'Demin – Rosen’deki gibi c4 fili savunmaya katılmadı; f2 karesi …Bc5 ve …Ng4 ile hedef oldu ve şah merkezde kaldı.' },
    { id: 'dro-4', kind: 'transfer', plan: false, title: 'f3’te çatal',
      source: 'Anupam – Alonso Orta, Titled Tuesday (çevrim içi yıldırım), 2024 (19. hamle)',
      fen: 'r4rk1/ppp4p/2p1b3/4npp1/3Q4/2NP2PP/PPP4K/R6R b - - 0 19',
      prompt: 'Aynı 6.Bc4 Ng4 hattından bir oyun: Beyaz şahı h2’de, vezir d4’te ve e5 atına bakıyor. Siyahın kazandıran hamlesi nedir?',
      hint: 'At, Rosen’in maçındaki gibi f3’e sıçrayabilir: şah çekerken hangi taşa saldırır?',
      line: ['Nf3+', 'Kg2', 'Nxd4'],
      explanation: '**19...Nf3+!** şah ve vezir çatalı: 20.Kg2 Nxd4 ile Siyah vezir kazanır. Motor: ...Nf3+ −5.9; at başka bir kareye giderse Beyaz +5.3 (vezir e5 atını alır).',
      link: 'Rosen’in 10...Nf3+ hamlesi de aynı kareden geldi: f3’teki at şahı ve veziri aynı anda hedef alır; Beyazın g2 piyonu yoksa ya da şah g2’deyse f3 çok güçlü bir karedir.' },
  ],
};
