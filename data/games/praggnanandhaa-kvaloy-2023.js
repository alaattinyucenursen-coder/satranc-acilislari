// Praggnanandhaa – Kvaløy, Titled Tuesday (chess.com, çevrim içi yıldırım), 31 Ocak 2023. Kaynak: The Week in Chess (TWIC 1474).
import { staffordAcilis } from './stafford-ortak.js';

export default {
  id: 'praggnanandhaa-kvaloy-2023',
  theme: 'At g4’te dururken d4: fili kovmak ve merkezi kurmak',
  white: 'Rameshbabu Praggnanandhaa', black: 'Aksel Bu Kvaløy',
  whiteShort: 'Praggnanandhaa', blackShort: 'Kvaløy',
  event: 'Titled Tuesday (çevrim içi yıldırım, 4. tur)', site: 'chess.com', year: 2023, eco: 'C42',
  variation: 'Stafford Gambiti, 5.d3 Bc5 6.Be2 h5 7.c3 Ng4 8.d4',
  result: '1-0',
  pgn: `1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. d3 Bc5 6. Be2 h5 7. c3 Ng4 8. d4 Qh4 9. g3 Qf6 10. f3 h4 11. fxg4 hxg3 12. Be3 Rxh2 13. Rg1 Qh4 14. dxc5 Be6 15. Qd3 Rd8 16. Bd4 Rh1 17. Qe3 Rxd4 18. cxd4 Qh2 19. Rxh1 Qxh1+ 20. Kd2 g2 21. Bf3 g1=Q 22. Bxh1 Qxh1 23. b3 Bxg4 24. Kc3 b5 25. Kb2 b4 26. Nd2 Qh2 27. Rg1 Be6 28. Rxg7 a5 29. a3 Qh1 30. axb4 axb4 31. Qg5 f6 32. Qxf6 1-0`,

  summary: 'GM Rameshbabu Praggnanandhaa (2684), 31 Ocak 2023’teki Titled Tuesday’de FM Aksel Bu Kvaløy’un (2233) Stafford Gambiti’ni **merkez hamleleriyle** çürüttü. 5.d3 ve 6.Be2 sonrası Pragg, Siyahın beklediği 7.h3 ya da rok yerine **7.c3!** oynadı: amaç d4 ile c5’teki fili kovmaktı. 7...Ng4 gelince atı almadı, **8.d4!** ile file saldırdı (Motor: 8.d4 +2.6, 8.Bxg4 yalnızca +0.3). Siyah 8...Qh4 9.g3 Qf6 ile f2’ye baskı kurmaya çalıştı, ama 10.f3 ve 11.fxg4 ile Beyaz atı aldı. Siyah bir taş geride kalınca h-hattında her şeyi denedi: 11...hxg3 12.Be3 Rxh2 13.Rg1 Qh4. Beyaz 14.dxc5 ile ikinci taşı da aldı. 15.Qd3?! küçük bir hataydı (15...Rh1! ile Siyah oyuna dönebilirdi), ama Siyah 15...Rd8? oynadı ve **16.Bd4! Rh1 17.Qe3!** ile Beyaz şahını merkezde tuttu. Siyah 17...Rxd4 ile kalite verdi, g-piyonunu vezire çıkardı ve sonunda materyal dengesi Beyazın kesin lehine döndü: bir kale ve bir at fazlası. Oyunun sonu tek yönlüydü: 28.Rxg7 ve 31.Qg5 ile Beyaz veziri ve kalesi f7 ile g8 karelerine yöneldi; 32.Qxf6 sonrası Siyah teslim oldu (mat dört hamle uzakta). Maçın asıl dersi açılıştadır: Stafford’da **...Ng4’ü almak zorunda değilsiniz**; at f2’ye ulaşmadan önce merkezi d4 ile açarsanız Siyahın taşları dağılır.',
  intro: 'Bu modül, Stafford Gambiti’ni **Beyazın tarafından** çalışmak içindir. Siyahın kazandığı maçlarda Beyazın sık yaptığı hataları gördünüz (5.Bc4?, Be3?, 7.h3?). Burada ise doğru savunmayla gambitin nasıl cezalandırıldığını göreceksiniz. Praggnanandhaa’nın seçtiği düzen çok basittir: **5.d3** ile e4’ü korumak, **6.Be2** ile g4 karesini kontrol etmek ve **7.c3** ile d4’ü hazırlamak. Siyahın fili c5’te f2’ye bakıyor; d4 piyonu bu fili kovar ve merkezi kapatır. Siyah atını g4’e getirse bile Beyaz onu almak için acele etmez: önce **8.d4!**, sonra gerekirse f3 ile at kovulur ya da alınır. Siyahın h-hattı saldırısı ise ancak h-piyonları değiştiğinde tehlikeli olur; Beyaz g3 ve Rg1 ile hattı tutar. Tahta Beyazın tarafından gösterilir; alıştırmalarda Beyazın hamlelerini bulursunuz.',
  plans: {
    white: { title: 'Beyazın planı', points: [
      '5.d3 ve 6.Be2 ile e4’ü ve g4 karesini korumak; **h3 oynamadan** gelişmek, böylece Siyahın h5 piyonuna kaldıraç vermemek.',
      '**7.c3 ve 8.d4** ile c5’teki fili kovmak: fil f2’den uzaklaşınca Siyahın saldırısının ana parçası gider.',
      '...Ng4’e karşı acele etmemek: at f2’ye ulaşamıyorsa önce merkez hamlesi, sonra f3 ile at kovulur ya da fxg4 ile alınır.',
      'h-hattı açılınca kaleyi g1’e getirmek, fili e3 ve d4’e koyarak g1-h2 hattını ve d-hattını kapatmak.',
      'Siyah materyal verip saldırdığında şahı merkezde (d2, c3, b2) tutmak ve vezir kanadına götürmek.',
      'Materyal fazlası netleşince **ikinci cepheyi açmak**: Rxg7, Qg5 ve Qxf6 ile Siyah şahına doğrudan saldırı.',
    ] },
    black: { title: 'Siyahın planı', points: [
      'Piyon karşılığında hızlı gelişim: fil c5’te, at g4’te, vezir h4 ya da f6’da f2’ye baskı.',
      '...h5-h4 ile h-hattını açmak ve kaleyi oyuna katmak (…hxg3, …Rxh2).',
      'Beyaz d4 oynadığında fili korumak yerine saldırıyı sürdürmek; ama bu, iki taş kaybı anlamına geldi.',
      'Kaleyi h1’e getirip Beyaz şahını merkezde tutmak (15...Rh1! ile Siyahın şansı vardı).',
      'Kalite verip g-piyonunu vezire çıkarmak; ama sonunda Beyazın fazla kale ve atı belirleyici oldu.',
    ] },
  },
  critical: [
    { move: '7w', title: '7.c3! d4 hazırlığı', text: 'Beyaz 7.h3 ya da 7.O-O yerine vezir kanadında bir piyon hamlesi oynar. Amaç 8.d4 ile c5’teki fili kovmaktır. Motor: 7.c3 +2.38 (en iyisi), 7.h3 +1.87. h3 oynamamanın faydası da büyük: Siyahın h5 piyonu bir hedef bulamaz.' },
    { move: '8w', title: '8.d4! atı değil fili hedef almak', text: 'At g4’te, f2’ye bakıyor. Pragg atı almaz (8.Bxg4 hxg4 ile h-hattı yarı açılır, Motor: +0.25) ve 8.d4 ile file saldırır (+2.63). Fil geri çekilirse Beyaz merkezi tutar; 8...Qh4 9.g3 sonrası at g4’te havada kalır ve f3 ile alınır.' },
    { move: '10w', title: '10.f3 atı yakalamak', text: 'Vezir f6’da f2’ye bakıyor, at g4’te. Beyaz 10.f3 ile atı kovar. Sorun şu: c5’teki fil de d4 piyonunun saldırısı altında. Siyah iki taşı birden kurtaramaz; at geri çekilirse (örneğin 10...Nh6) 11.dxc5 ile fil gider. Motor 10.Bf3’ü biraz daha iyi görse de (+2.84) 10.f3 (+2.66) aynı fikirdir.' },
    { move: '15b', title: '15...Rd8? Siyahın son şansı', text: 'Beyaz 15.Qd3?! ile hata yaptı (Motor: 15.Bd4! +4.20, 15.Qd3 +1.52). Siyah 15...Rh1! ile kaleyi g1’e karşı koyup 16.Na3 g2+ 17.Kd2 ile karışık bir oyun alabilirdi (+1.59). 15...Rd8? ise vezire saldırır ama Beyaza 16.Bd4! fırsatını verir (+4.17).' },
    { move: '16w', title: '16.Bd4! d-hattını kapatmak', text: 'Fil d4’e gelerek hem d-hattını (Rd8’in d3’teki vezire baskısını) kapatır hem de g1 kalesini korur. Motor: 16.Bd4 +4.43; 16.Qxd8+? Kxd8 ise −0.82. 16...Rh1 17.Qe3! ile vezir g1’i ve g3 piyonunu kontrol eder.' },
    { move: '28w', title: '28.Rxg7: ikinci cephe', text: 'Materyal hesabı bitti: Beyazın bir kalesi ve bir atı fazla. Şimdi kale g7’ye girer ve f7 piyonuna saldırır. Sonraki hamlelerde Rg8+ ve Qg5 ile Siyah şahı mat ağına girer. Motor 29.Rg8+! ile 12 hamlede mat görüyordu; Pragg daha yavaş ama güvenli bir yol seçti.' },
  ],
  lessons: [
    'Stafford’da **h3 oynamadan** gelişmek, Siyahın h5 piyonunu bir hedeften yoksun bırakır.',
    '**c3 ve d4** ile c5’teki fili kovmak, Siyahın f2 baskısını kökünden keser.',
    '...Ng4’e karşı atı hemen almak zorunda değilsiniz: önce merkez, sonra f3 ile at kovulur ya da alınır.',
    'h-hattı açılınca kale g1’e, fil e3 ve d4’e gelir; Beyaz şahı merkezde güvende kalabilir.',
    'Saldırı altında iken her taş değişimini kontrol edin: 16.Qxd8+? gibi “zorunlu görünen” bir hamle bütün üstünlüğü verirdi.',
    'Materyal fazlasıyla kazanmanın yolu, rakibin şahına ikinci cepheden (burada g-hattı) saldırmaktır.',
  ],
  qa: [
    { q: '8.Bxg4 neden kötü? Atı almak doğal değil mi?', a: '8.Bxg4 hxg4 sonrası Siyahın h-hattı yarı açılır ve g4 piyonu Beyazın şah kanadını sıkıştırır. Motor: +0.25, yani Beyaz bütün üstünlüğünü verir. 8.d4 ise c5’teki file saldırır; Siyah filini kaçırmak için bir tempo harcar ya da filini kaybeder (+2.63).' },
    { q: '8...Qh4 sonrası neden 9.g3?', a: 'Vezir h4’te hem f2’ye hem h2’ye bakar; at g4 ile birlikte ...Qxf2+ ve ...Qxh2 tehditleri var. 9.g3 vezire saldırır ve f2’yi korur. Motor: 9.g3 +2.80, 9.Bxg4 +1.43.' },
    { q: 'Beyaz 15.Qd3 yerine ne oynamalıydı?', a: 'Motorun önerisi 15.Bd4! (+4.20): fil d4’te d-hattını ve g1 kalesini korur. 15.Qd3?! Siyaha 15...Rh1! fırsatı verdi (16.Na3 g2+ 17.Kd2 Rd8 18.Bd4, Motor: +1.59). Siyah bunu görmedi.' },
    { q: '17...Rxd4 kalite fedası neden?', a: 'Siyah materyalce çok gerideydi ve g3 piyonunu ilerletmek istiyordu. Kale d4’teki fili alınca g1’i koruyan taşlardan biri gider; ama 18.cxd4 Qh2 19.Rxh1 Qxh1+ 20.Kd2 sonrası Beyaz şahı kaçar. Motor 17...Bxg4 ile Siyahın daha uzun dayanabileceğini gösterir (+4.08), ama sonuç değişmez.' },
    { q: 'Siyah g-piyonunu vezire çıkardı. Bu neden yetmedi?', a: '21...g1=Q 22.Bxh1 Qxh1 sonrası Siyah veziri geri aldı ama Beyazın bir kalesi ve bir atı fazla kaldı. Beyaz şahı c3 ve b2’ye gidince Siyahın vezir şahları yoktu.' },
    { q: 'Siyah neden 32.Qxf6 sonrası teslim oldu?', a: 'Vezir f6’da hem e6 filine hem de g7 kalesiyle birlikte Siyah şahına bakar. Motor: Qxf6 sonrası dört hamlede mat. Siyahın tek şahı 32...Qb1+ 33.Nxb1 gibi taş vermek olurdu.' },
  ],
  notes: {
    ...staffordAcilis,
    '5w': {
      text: '5.d3: Beyaz e4 piyonunu korur ve c1 filine yol açar.',
      amac: 'Merkezi sağlamlaştırmak; Siyahın ...Nxe4 ile piyonu geri almasını önlemek.',
      neden: 'Motorun en iyi bulduğu hamle (+1.66). 5.Nc3 de iyidir (+1.42), ama d4 karesini Siyah vezire açık bırakır.',
      diger: [
        { move: '5.Nc3', text: 'e4’ü atla korumak (+1.42).' },
        { move: '5.Bc4?', text: '5...Ng4 ile f2’ye saldırı; Demin – Rosen maçının teması.' },
      ],
    },
    '5b': {
      text: '5...Bc5: fil f2’ye bakan çapraza gelir.',
      amac: 'f2’ye baskı kurmak ve ...Ng4 ile birleştirmek.',
      neden: 'Stafford’un ana hamlesi (+1.78). Motor 5...Be6’yı (+1.54) ve 5...Qe7’yi (+1.61) biraz daha iyi görür.',
      diger: [
        { move: '5...Be6', text: 'Sakin gelişim; uzun roka hazırlık (+1.54).' },
        { move: '5...Qe7', text: 'Vezri e-hattına koymak (+1.61).' },
      ],
    },
    '6w': {
      text: '6.Be2: fil gelişir ve g4 karesini kontrol eder.',
      amac: '...Ng4 sıçramasını engellemek ve kısa roka hazırlanmak.',
      neden: 'Motorun en iyisi (+1.75). 6.h3 (+1.40) burada da oynanabilir, çünkü Siyah henüz ...h5 oynamadı; ama 6...Nxe4 7.dxe4 Bxf2+ gibi fedalar oyunu karıştırır.',
      diger: [
        { move: '6.h3', text: '6...Nxe4 7.dxe4 Bxf2+ 8.Ke2 Qh4 ile Siyahın saldırısı başlar (+1.40).' },
      ],
    },
    '6b': {
      text: '6...h5: h-piyonu ilerleyerek g4 karesini destekler.',
      amac: '...Ng4 oynamak ve at alınırsa ...hxg4 ile h-hattını açmak.',
      neden: 'Stafford’un tipik hamlesi ama motor sevmez (+2.25). 6...Ng4 7.Bxg4 Qh4 8.Qf3 Qxg4 9.Qxg4 Bxg4 ile Siyah taşlarını değiştirip piyon eksiği bir oyunda kalır (+1.68).',
      diger: [
        { move: '6...Ng4', text: 'Hemen at sıçraması; vezirler değişir (+1.68).' },
        { move: '6...a5', text: 'Vezir kanadında alan kazanmak (+1.90).' },
      ],
    },
    '7w': {
      text: '7.c3!: Beyaz d4’ü hazırlar.',
      amac: '8.d4 ile c5’teki fili kovmak; aynı zamanda Siyah vezirin d4’e gelmesini önlemek.',
      neden: 'Motorun en iyisi (+2.38). 7.h3 (+1.87) Siyahın h5 piyonuna kaldıraç verir; Demchenko – Rosen ve Erenburg – Rosen maçlarında bu yapının iki farklı sonucunu göreceksiniz.',
      diger: [
        { move: '7.h3', text: '7...Qd4 8.Rf1 ile oynanabilir (+1.87), ama h-hattı tehlikesi artar.' },
        { move: '7.O-O', text: 'Şahı h-hattına yakın bir yere götürmek; ...Ng4 ve ...Qh4 ile Siyahın saldırısı başlar.' },
      ],
    },
    '7b': {
      text: '7...Ng4: at f2’ye bakan kareye sıçrar.',
      amac: 'Fil ile birlikte f2’ye baskı kurmak; ...Qh4 ile tehdidi artırmak.',
      neden: 'Stafford’un ruhuna uygun, ama 8.d4 karşısında at havada kalır (+2.54). Motor 7...Be6 ve 7...Qe7’yi biraz daha iyi bulur (+2.29).',
      diger: [
        { move: '7...Be6', text: '8.Nd2 Bb6 9.Nf3 ile Beyaz rahat gelişir (+2.29).' },
        { move: '7...Qe7', text: 'Vezir e-hattında; uzun roka hazırlık (+2.29).' },
      ],
    },
    '8w': {
      text: '8.d4!: Beyaz atı almaz, c5’teki file saldırır.',
      amac: 'Fili f2’den uzaklaştırmak ve merkezi kapatmak. At tek başına f2’ye bir şey yapamaz.',
      neden: 'Motor: 8.d4 +2.63; 8.Bxg4 +0.25 (8...hxg4 9.Qe2 Be6 ile Siyahın h-hattı açılır). Maçın en önemli kararı.',
      diger: [
        { move: '8.Bxg4', text: '8...hxg4 9.Qe2 Be6 10.d4 Bd6 ile Siyah h-hattını alır (+0.25).' },
        { move: '8.Rf1', text: 'f2’yi korur ama 8...Nxh2 ile Siyah piyonu geri alır (0.00).' },
      ],
    },
    '8b': {
      text: '8...Qh4: vezir f2 ve h2’ye bakar.',
      amac: '...Qxf2+ ya da ...Qxh2 tehdidi; fili kurtarmak yerine saldırmak.',
      neden: 'Motor 8...Bd6’yı biraz daha iyi bulur (+2.61), ama fark küçük (8...Qh4 +2.68). Siyah her durumda geride.',
      diger: [
        { move: '8...Bd6', text: 'Fili geri çekmek; 9.Nd2 Be6 10.Nf3 ile Beyaz rahat (+2.61).' },
        { move: '8...Bb6', text: 'Fil f2 çaprazında kalır ama d4 piyonu çaprazı kapatır.' },
      ],
    },
    '9w': {
      text: '9.g3: piyon vezire saldırır ve f2’yi korur.',
      amac: '...Qxf2+ ve ...Qxh2 tehditlerini kaldırmak; vezri geri çekilmeye zorlamak.',
      neden: 'Motor: 9.g3 +2.80; 9.Bxg4 +1.43 (9...Bxg4 10.Qc2 Be7 ile Siyah fil çiftini korur).',
      diger: [
        { move: '9.Bxg4', text: '9...Bxg4 10.Qc2 Be7 11.O-O Be6 (+1.43).' },
      ],
    },
    '9b': {
      text: '9...Qf6: vezir f-hattına geçer ve f2’ye bakmaya devam eder.',
      amac: 'At ve vezir birlikte f2’ye; ...Qxf2+ tehdidi.',
      neden: 'Tek makul hamle (+2.78). 9...Qe7? 10.dxc5 sonrası Siyah bir taş geride kalır (+4.00).',
      diger: [
        { move: '9...Qe7?', text: '10.dxc5 Bd7 11.Qa4 ile Beyaz taş fazlası (+4.00).' },
      ],
    },
    '10w': {
      text: '10.f3: at kovulur.',
      amac: 'g4’teki atı kovmak; c5 fili de d4 piyonunun saldırısı altında olduğundan Siyah bir taş kaybeder.',
      neden: 'Motor 10.Bf3’ü biraz daha iyi bulur (+2.84), 10.f3 de güçlüdür (+2.66). Siyahın g4 atı ve c5 fili aynı anda saldırı altında; ikisi birden kurtarılamaz.',
      diger: [
        { move: '10.Bf3', text: '10...Be7 11.h3 Nh6 12.Bf4 ile at kenara gider (+2.84).' },
      ],
    },
    '10b': {
      text: '10...h4: Siyah atı kurtarmaz, h-hattını açar.',
      amac: '...hxg3 ile h-hattını açmak ve at kaybının karşılığında saldırı almak.',
      neden: 'Motorun en iyisi (+2.50). 10...Bf5? 11.dxc5 h4 12.fxg4 ile Beyaz iki taş alır (+4.27).',
      diger: [
        { move: '10...Bf5?', text: '11.dxc5 h4 12.fxg4 Bxe4 13.Rf1 (+4.27).' },
      ],
    },
    '11w': {
      text: '11.fxg4: Beyaz atı alır.',
      amac: 'Bir taş kazanmak.',
      neden: 'Motor: 11.fxg4 +2.66; 11.Bf4 +2.56. Taş alınır; Siyahın h-hattı saldırısı karşılığında Beyaz materyalce çok önde.',
      diger: [
        { move: '11.Bf4', text: '11...hxg3 12.Bxg3 Bd6 13.e5 ile at hâlâ tuzakta (+2.56).' },
      ],
    },
    '11b': {
      text: '11...hxg3: h-hattı açılır.',
      amac: '...Rxh2 ile kaleyi oyuna katmak; g3 piyonu Beyaz şahını sıkıştırır.',
      neden: 'En iyisi (+2.81). 11...Bb6? h-hattını açmaz (+4.31).',
      diger: [
        { move: '11...Bb6?', text: '12.Qd3 c5 13.Rf1 ile Beyaz taş fazlası ve sağlam (+4.31).' },
      ],
    },
    '12w': {
      text: '12.Be3: fil gelişir, c5 filini ve g1-h2 hattını kontrol eder.',
      amac: 'Gelişimi tamamlamak ve dxc5 tehdidini korumak.',
      neden: 'Motorun en iyisi (+2.73). 12.Bf3 (+1.76) Siyaha 12...Bxg4 fırsatı verir.',
      diger: [
        { move: '12.Bf3', text: '12...Bxg4 13.O-O Qh4 ile Siyah saldırır (+1.76).' },
        { move: '12.dxc5?', text: '12...gxh2 ile Siyahın h-piyonu vezire koşar.' },
      ],
    },
    '12b': {
      text: '12...Rxh2: kale h2’deki piyonu alır ve ikinci yatayına girer.',
      amac: 'Kaleyi saldırıya katmak; g2 ve e2 karelerine baskı.',
      neden: 'Motor 12...Be7’yi biraz daha iyi bulur (+2.93), ama fark küçük (12...Rxh2 +3.00).',
      diger: [
        { move: '12...Be7', text: 'Fili kurtarmak; 13.Kd2 gxh2 14.Kc2 (+2.93).' },
        { move: '12...Rh3', text: '13.Kd2 g2 14.Rg1 (+2.96).' },
      ],
    },
    '13w': {
      text: '13.Rg1: kale g-hattına gelir ve g3 piyonunu durdurur.',
      amac: '...g2 ilerlemesini engellemek; h1 köşesini tutmak.',
      neden: 'Motorun en iyisi (+3.03). 13.Kd2 (+2.34) şahı yürütür ama h1 köşesini bırakır.',
      diger: [
        { move: '13.Kd2', text: '13...Qh4 14.Rxh2 gxh2 ile Siyahın piyonu h2’de (+2.34).' },
      ],
    },
    '13b': {
      text: '13...Qh4: vezir h-hattına girer.',
      amac: '...g2 ve ...Qh1 ile g1 kalesine baskı; ...Rh1 için zemin.',
      neden: 'Motor 13...Be7’yi önerir (+3.17). 13...Qh4 sonrası Beyaz 14.dxc5 ile fili alır (+3.55).',
      diger: [
        { move: '13...Be7', text: '14.Nd2 Be6 15.Nf3 ile Beyaz toparlanır (+3.17).' },
      ],
    },
    '14w': {
      text: '14.dxc5: Beyaz ikinci taşı alır.',
      amac: 'Materyal kazancını büyütmek.',
      neden: 'Motorun en iyisi (+4.05). Siyahın tehditleri (…g2, …Rh1) henüz doğrudan değil.',
      diger: [
        { move: '14.Nd2', text: '14...Bd6 15.Nf3 Qh3 ile Siyah aktif (+3.82).' },
      ],
    },
    '14b': {
      text: '14...Be6: fil gelişir, uzun roka ya da ...Rd8’e hazırlık.',
      amac: 'd-hattını açmak ve g4 piyonuna baskı.',
      neden: 'Motorun en iyisi (+4.05). 14...Rh1? 15.Kd2 ile şah kaçar (+4.63).',
      diger: [
        { move: '14...Rh1', text: '15.Kd2 Rh2 16.Kc1 (+4.63).' },
      ],
    },
    '15w': {
      text: '15.Qd3?!: vezir d-hattına gelir ve uzun roka hazırlanır.',
      amac: 'Uzun rok ve d-hattını tutmak.',
      neden: 'Küçük bir hata: 15...Rh1! ile Siyah oyuna döner (+1.59). Motorun önerisi 15.Bd4! (+4.20): fil hem d-hattını hem g1’i tutar.',
      diger: [
        { move: '15.Bd4', text: '15...O-O-O 16.Qd3 Rh1 17.Qe3 ile Beyaz kesin üstün (+4.20).' },
        { move: '15.Na3', text: '15...Rd8 16.Bd4 (+2.59).' },
      ],
    },
    '15b': {
      text: '15...Rd8?: kale d-hattına gelir ve vezire saldırır.',
      amac: 'Beyaz vezri d-hattından kovmak.',
      neden: 'Fırsat kaçtı: 15...Rh1! 16.Na3 g2+ 17.Kd2 ile Siyah oyunda kalırdı (+1.59). 15...Rd8 sonrası 16.Bd4! gelir (+4.17).',
      diger: [
        { move: '15...Rh1!', text: '16.Na3 g2+ 17.Kd2 Rd8 18.Bd4 (+1.59).' },
      ],
    },
    '16w': {
      text: '16.Bd4!: fil d-hattını kapatır ve g1’i korur.',
      amac: 'Vezir d3’te kalır; Rd8’in baskısı biter. Fil ayrıca g1 kalesini savunur.',
      neden: 'Motor: 16.Bd4 +4.43; 16.Qxd8+? Kxd8 ise −0.82, çünkü Siyahın kalesi ve vezir saldırısı kalır.',
      diger: [
        { move: '16.Qxd8+?', text: '16...Kxd8 17.Nd2 Bxg4 18.O-O-O Kc8 ile Siyah üstün (−0.82).' },
      ],
    },
    '16b': {
      text: '16...Rh1: kale g1 kalesine karşı çıkar.',
      amac: '...Rxg1+ ile savunucuyu değiştirmek ve ...g2 ile piyonu ilerletmek.',
      neden: 'Motorun en iyisi (+4.13). 16...g2+ 17.Bf2 sonrası da Beyaz üstün (+4.63).',
      diger: [
        { move: '16...g2+', text: '17.Bf2 Rh1 18.Bxh4 Rxg1+ 19.Kf2 (+4.63).' },
      ],
    },
    '17w': {
      text: '17.Qe3!: vezir g1 ve g3’ü kontrol eder.',
      amac: '...Rxg1+ sonrası Qxg1 ile almak; g3 piyonunu durdurmak.',
      neden: 'Tek iyi hamle: 17.Qe3 +4.09; 17.Kd2? Rxg1 18.Bxg1 Qh6+ ile Siyah kazanır (−0.89).',
      diger: [
        { move: '17.Kd2?', text: '17...Rxg1 18.Bxg1 Qh6+ 19.Kc2 Rxd3 (−0.89).' },
      ],
    },
    '17b': {
      text: '17...Rxd4: kale fili alır ve kaliteyi verir.',
      amac: 'g1’i koruyan fili kaldırmak; ...Qh2 ile g1’e yeni baskı.',
      neden: 'Motor 17...Bxg4’ü önerir (+4.08). 17...Rxd4 sonrası Beyaz kaliteyle birlikte merkezi alır (+5.28).',
      diger: [
        { move: '17...Bxg4', text: '18.Nd2 g2+ 19.Kd1 Rxd4 20.cxd4 (+4.08).' },
      ],
    },
    '18w': {
      text: '18.cxd4: piyonla geri alır.',
      amac: 'Materyali geri almak ve merkezi güçlendirmek.',
      neden: 'Motorun en iyisi (+5.10). 18.Qxd4 (+4.19) vezri g1’den uzaklaştırır.',
      diger: [
        { move: '18.Qxd4', text: '18...Qh2 19.Rxh1 Qxh1+ 20.Kd2 f6 (+4.19).' },
      ],
    },
    '18b': {
      text: '18...Qh2: vezir g1’e baskıyı artırır.',
      amac: '...Rxg1+ ve ...g2 tehdidi.',
      neden: 'Motorun en iyisi (+5.33). Siyahın başka bir saldırı yolu yok.',
      diger: [
        { move: '18...Qh6', text: '19.g5 Qh2 20.Rxh1 Qxh1+ (+5.37).' },
      ],
    },
    '19w': {
      text: '19.Rxh1: Beyaz kaleyi alır.',
      amac: 'h-hattındaki kaleyi kaldırmak.',
      neden: 'Tek hamle: 19.Rxh1 +5.30; 19.Nd2? Rxg1+ 20.Nf1 g2 ile Siyah kazanır (−3.75).',
      diger: [
        { move: '19.Nd2?', text: '19...Rxg1+ 20.Nf1 g2 ile piyon vezire çıkar (−3.75).' },
      ],
    },
    '19b': {
      text: '19...Qxh1+: vezir geri alır ve şah çeker.',
      amac: 'Beyaz şahını yürütmek; ...g2 ile piyonu ilerletmek.',
      neden: 'Tek hamle (+5.27). 19...Bxg4? 20.Rxh2 ile Siyah vezir kaybeder (+8.88).',
      diger: [
        { move: '19...Bxg4?', text: '20.Rxh2 gxh2 21.Bxg4 h1=Q+ (+8.88).' },
      ],
    },
    '20w': {
      text: '20.Kd2: şah vezir kanadına kaçar.',
      amac: 'Şahı h1 vezirinin şahlarından uzaklaştırmak.',
      neden: 'Tek hamle: 20.Kd2 +5.10; 20.Bf1? g2 21.Qf3 g1=Q ile Siyah kazanır (−5.35).',
      diger: [
        { move: '20.Bf1?', text: '20...g2 21.Qf3 g1=Q 22.Qxh1 Qxh1 (−5.35).' },
      ],
    },
    '20b': {
      text: '20...g2: piyon vezire bir kare uzakta.',
      amac: '...g1=Q tehdidi.',
      neden: 'Motorun en iyisi (+5.27). 20...Bxg4 21.Bxg4 g2 22.Bf3 (+6.42).',
      diger: [
        { move: '20...Bxg4', text: '21.Bxg4 g2 22.Bf3 g1=Q 23.Bxh1 (+6.42).' },
      ],
    },
    '21w': {
      text: '21.Bf3: fil h1 vezirine saldırır ve g2’yi kontrol eder.',
      amac: 'Vezir ve piyonu birlikte durdurmak.',
      neden: 'Tek hamle: 21.Bf3 +5.08; 21.Nc3? Qxa1 ile oyun berabere (0.00).',
      diger: [
        { move: '21.Nc3?', text: '21...Qxa1 22.Nd1 Bxa2 (0.00).' },
      ],
    },
    '21b': {
      text: '21...g1=Q: piyon vezire çıkar.',
      amac: 'İki vezirle karşı şans aramak.',
      neden: 'Motor eşdeğer bulur (+5.30). Ama 22.Bxh1 ile bir vezir hemen gider.',
      diger: [
        { move: '21...Bxg4', text: '22.Bxg2 Qxg2+ 23.Kc3 (+5.25).' },
      ],
    },
    '22w': {
      text: '22.Bxh1: fil veziri alır.',
      amac: 'Materyali sadeleştirmek.',
      neden: 'Tek hamle: 22.Bxh1 +5.34; 22.Qxg1? Qxg1 ile Siyah kazanır (−5.53).',
      diger: [
        { move: '22.Qxg1?', text: '22...Qxg1 23.d5 Qf2+ (−5.53).' },
      ],
    },
    '22b': {
      text: '22...Qxh1: Siyah fili geri alır.',
      amac: 'Materyali kurtarmak.',
      neden: 'Motorun en iyisi (+5.27). Materyal: Beyazın vezir, kale, at; Siyahın vezir, fil. Beyaz bir kale ve bir at önde.',
      diger: [
        { move: '22...Qh2+', text: '23.Kc3 Qxh1 24.g5 (+5.44).' },
      ],
    },
    '23w': {
      text: '23.b3: Beyaz şaha b2 karesini hazırlar ve c1 filinin yokluğunda b1 atını serbest bırakır.',
      amac: 'Şahı c3-b2’ye götürmek; at d2’ye, kale g1’e gelecek.',
      neden: 'Motorun en iyisi (+5.35). Beyaz önce şahı güvenliğe alır, sonra taşlarını geliştirir.',
      diger: [
        { move: '23.Kc3', text: '23...Bxg4 24.b3 Kd7 (+5.29).' },
      ],
    },
    '23b': {
      text: '23...Bxg4: fil bir piyon alır.',
      amac: 'Materyal açığını azaltmak.',
      neden: 'Motor eşdeğer bulur (+5.35). 23...a5 de aynı değerdedir (+5.33).',
      diger: [
        { move: '23...a5', text: '24.g5 Kd7 25.Kc3 (+5.33).' },
      ],
    },
    '24w': {
      text: '24.Kc3: şah b2’ye yönelir.',
      amac: 'Şahı güvenli köşeye taşımak.',
      neden: 'Motor 24.Kc2 ve 24.Kc3’ü eşdeğer görür (+5.39 ve +5.35).',
      diger: [
        { move: '24.Kc2', text: '24...Kd7 25.Kb2 Kc8 (+5.39).' },
      ],
    },
    '24b': {
      text: '24...b5: Siyah vezir kanadında piyonlarını ilerletir.',
      amac: '...b4 ile Beyaz şahına karşı hat açmak.',
      neden: 'Motor 24...Kd7’yi önerir (+5.37); 24...b5 Siyahın kendi şahını da açar (+5.55).',
      diger: [
        { move: '24...Kd7', text: '25.Kb2 Kc8 26.Na3 (+5.37).' },
      ],
    },
    '25w': {
      text: '25.Kb2: şah b2’ye ulaşır.',
      amac: 'Şahı güvenliğe almak.',
      neden: 'Motor 25.cxb6 ile c-piyonunu değiştirmeyi önerir (+5.45); 25.Kb2 de güvenlidir (+5.15).',
      diger: [
        { move: '25.cxb6', text: '25...cxb6 26.Kb2 Qh6 (+5.45).' },
        { move: '25.a4', text: '25...a5 26.axb5 cxb5 (+5.26).' },
      ],
    },
    '25b': {
      text: '25...b4: piyon c3 karesini kontrol eder.',
      amac: 'Beyaz şahının etrafında hat açmak.',
      neden: 'Motor 25...Qh5’i önerir (+5.33). 25...b4 sonrası Beyaz a3 ile hattı kendi lehine açabilir (+5.57).',
      diger: [
        { move: '25...Qh5', text: '26.Na3 a5 27.Nc2 (+5.33).' },
      ],
    },
    '26w': {
      text: '26.Nd2: at gelişir ve kaleye g1 yolunu açar.',
      amac: 'Son taşı oyuna katmak; Rg1 ile g-hattını almak.',
      neden: 'Motorun en iyisi (+5.50).',
      diger: [
        { move: '26.a3', text: '26...Qh2+ 27.Nd2 bxa3+ 28.Kxa3 (+5.43).' },
      ],
    },
    '26b': {
      text: '26...Qh2: vezir d2 atına ve g1’e bakar.',
      amac: 'Beyaz kalenin g1’e gelmesini zorlaştırmak.',
      neden: 'Motor 26...Qh8’i önerir (+5.35); 26...Qh2 sonrası Rg1 yine gelir (+5.69).',
      diger: [
        { move: '26...Qh6', text: 'Vezir değişimi teklifi: 27.Qxh6 gxh6 28.Re1 (+5.48).' },
      ],
    },
    '27w': {
      text: '27.Rg1: kale g-hattına gelir ve g7’ye saldırır.',
      amac: 'İkinci cepheyi açmak: Rxg7 ve f7’ye baskı.',
      neden: 'Motorun en iyisi (+5.66).',
      diger: [
        { move: '27.a3', text: '27...bxa3+ 28.Ka2 g5 (+5.50).' },
      ],
    },
    '27b': {
      text: '27...Be6: fil g8 ve f7’yi korur.',
      amac: 'Şah kanadını savunmak.',
      neden: 'Motorun en iyisi (+5.75). 27...Bd7 de benzer (+5.89).',
      diger: [
        { move: '27...Bd7', text: '28.Rxg7 f6 29.Kc2 (+5.89).' },
      ],
    },
    '28w': {
      text: '28.Rxg7: kale g7’ye girer.',
      amac: 'f7 piyonuna saldırmak ve Rg8+ ile şahı merkeze hapsetmek.',
      neden: 'Motorun en iyisi (+5.80).',
      diger: [
        { move: '28.Kc2', text: '28...g6 29.d5 Bd7 (+5.52).' },
      ],
    },
    '28b': {
      text: '28...a5?: Siyah a-piyonunu ilerletir.',
      amac: '...a4 ile Beyaz şahına karşı hat açmak.',
      neden: 'Mat ağına izin verir: motor bu hamleden sonra 16 hamlede mat görür. 28...Kd7 ile şah kaçmalıydı (+5.84).',
      diger: [
        { move: '28...Kd7', text: '29.Kc2 Qh4 30.Qg5 (+5.84).' },
        { move: '28...Qh8', text: 'g-hattına karşı koymak: 29.Rg2 Ke7 (+5.88).' },
      ],
    },
    '29w': {
      text: '29.a3: Beyaz b4 piyonunu değiştirmeye zorlar.',
      amac: 'a-hattını açmak ve şahı güvenliğe almak.',
      neden: 'Güvenli ama kesin değil: motor 29.Rg8+! Kd7 30.Qg5 ile 12 hamlede mat görür. 29.a3 sonrası +5.63.',
      diger: [
        { move: '29.Rg8+!', text: '29...Kd7 30.Qg5 Qxd2+ 31.Qxd2 ile mat ağı (12 hamlede mat).' },
        { move: '29.Qg5', text: '29...Qh8 30.Rg8+ Qxg8 31.Qxg8+ (+8.34).' },
      ],
    },
    '29b': {
      text: '29...Qh1: vezir b1’e ve uzun çapraza bakar.',
      amac: '...Qb1+ ile Beyaz şahına karşı şah tehdidi.',
      neden: 'Bu hamleden sonra motor dokuz hamlede mat görür. 29...Kd7 daha dayanıklıydı (+5.75).',
      diger: [
        { move: '29...Kd7', text: '30.axb4 axb4 31.Rg8 f6 (+5.75).' },
      ],
    },
    '30w': {
      text: '30.axb4: Beyaz piyonu alır.',
      amac: 'a-hattını açmak ve vezir kanadını sadeleştirmek.',
      neden: 'Motor 30.Rg8+! ile dokuz hamlede mat görür; 30.axb4 de kazanır (+7.73).',
      diger: [
        { move: '30.Rg8+!', text: '30...Kd7 31.Qg5 ile mat ağı (9 hamlede mat).' },
      ],
    },
    '30b': {
      text: '30...axb4: Siyah geri alır.',
      amac: 'a-hattını Siyahın kalesi olmadan açmak (Siyahın kalesi kalmadı).',
      neden: 'Bu hamleden sonra motor yedi hamlede mat görür. 30...Qh5 daha uzun dayanırdı (+10.80).',
      diger: [
        { move: '30...Qh5', text: '31.Rg8+ Ke7 32.bxa5 (+10.80).' },
      ],
    },
    '31w': {
      text: '31.Qg5: vezir g-hattına gelir.',
      amac: 'Qg8+ ve Rg8+ ile mat tehdidi; f6 ve d8 kareleri hedefte.',
      neden: 'Kazanır (+39.08), ama motor 31.Rg8+! Ke7 32.Qg5+ ile yedi hamlede mat görür.',
      diger: [
        { move: '31.Rg8+!', text: '31...Ke7 32.Qg5+ f6 33.Qg7+ (7 hamlede mat).' },
      ],
    },
    '31b': {
      text: '31...f6: piyon vezire saldırır.',
      amac: 'Vezri g-hattından kovmak.',
      neden: 'Sonucu hızlandırır: 32.Qxf6 sonrası dört hamlede mat. 31...Qh8 daha uzun dayanırdı (+39.79).',
      diger: [
        { move: '31...Qh8', text: '32.Rg8+ Qxg8 33.Qxg8+ Ke7 (+39.79).' },
      ],
    },
    '32w': {
      text: '32.Qxf6: vezir f6 piyonunu alır; e6 fili ve Siyah şahı hedefte. **Siyah teslim oldu.**',
      amac: 'Qxe6+ ve Rg8# gibi matları tehdit etmek.',
      neden: 'Motor: dört hamlede mat. Siyahın tek şahı 32...Qb1+ 33.Nxb1 ile vezir vermektir.',
      diger: [
        { move: '32.Qg6+', text: '32...Kd8 33.Qxf6+ Kc8 ile mat yine gelir (7 hamlede mat).' },
      ],
    },
  },
  sources: [
    { title: 'The Week in Chess 1474 (Titled Tuesday maçları, PGN)', url: 'https://theweekinchess.com/html/twic1474.html' },
    { title: 'TWIC 1474 PGN kopyası (ChessData arşivi, GitHub)', url: 'https://github.com/rozim/ChessData/blob/master/Twic/twic1474.pgn' },
    { title: 'FIDE profili: Rameshbabu Praggnanandhaa (FIDE no. 25059530)', url: 'https://ratings.fide.com/profile/25059530' },
    { title: 'FIDE profili: Aksel Bu Kvaløy (FIDE no. 1528815)', url: 'https://ratings.fide.com/profile/1528815' },
  ],
  exercises: [
    { id: 'pkv-1', kind: 'tekrar', plan: false, title: 'Atı değil fili hedef alın',
      source: 'Praggnanandhaa – Kvaløy, Titled Tuesday (çevrim içi yıldırım), 2023 (8. hamle)',
      fen: 'r1bqk2r/ppp2pp1/2p5/2b4p/4P1n1/2PP4/PP2BPPP/RNBQK2R w KQkq - 1 8',
      prompt: 'Siyahın atı g4’te, fili c5’te; ikisi de f2’ye bakıyor. 8.Bxg4 doğal görünüyor. Beyaz için en güçlü hamle hangisi?',
      hint: '7.c3 boşuna oynanmadı. Hangi piyon hamlesi c5’teki file saldırır?',
      line: ['d4'],
      explanation: '**8.d4!** file saldırır ve merkezi kapatır; at tek başına f2’ye bir şey yapamaz. Oyunda 8...Qh4 9.g3 Qf6 10.f3 ile at kaybedildi. Motor: 8.d4 +2.6; 8.Bxg4 hxg4 ise yalnızca +0.3, çünkü h-hattı Siyaha açılır. Aynı konum TWIC arşivinde en az dört maçta daha çıktı (Vivas Zamora – Avila Pavas 2021, Samunenkov – Bettalli 2022, Samunenkov – Weishaeutel 2022, Bettalli – Rosen 2024); dördünde de Beyaz 8.d4 oynadı ve kazandı.',
      link: 'Stafford’da Beyazın en sağlam cevabı merkezdir: c3 ve d4 ile c5 fili kovulunca Siyahın f2 baskısı çöker.' },
    { id: 'pkv-2', kind: 'tekrar', plan: false, title: 'd-hattını kapatmak',
      source: 'Praggnanandhaa – Kvaløy, Titled Tuesday (çevrim içi yıldırım), 2023 (16. hamle)',
      fen: '3rk3/ppp2pp1/2p1b3/2P5/4P1Pq/2PQB1p1/PP2B2r/RN2K1R1 w Q - 3 16',
      prompt: 'Beyaz iki taş önde ama Siyahın kalesi d3’teki vezire saldırıyor, h2’deki kale ve g3 piyonu da tehlikeli. 16.Qxd8+ olmaz mı? Beyaz ne oynamalı?',
      hint: 'Bir taş hem d-hattını kapatabilir hem de g1 kalesini koruyabilir. Ardından vezir g1’e bakan bir kareye gider.',
      line: ['Bd4', 'Rh1', 'Qe3'],
      explanation: '**16.Bd4!** Rh1 **17.Qe3!**: fil d-hattını kapatır, vezir g1’i ve g3’ü tutar. Motor: 16.Bd4 +4.4; 16.Qxd8+? Kxd8 −0.8. 16...Rh1 sonrası 17.Kd2? Rxg1 18.Bxg1 Qh6+ ile Siyah kazanırdı (−0.9).',
      link: 'Taş fazlasıyla savunurken “değişim” her zaman iyi değildir: önce rakibin tehditlerini kapatan bir taş bulun.' },
    { id: 'pkv-3', kind: 'transfer', plan: false, title: 'Aynı açılış, iki piyon vezire koşuyor',
      source: 'Bettalli – Rosen, Titled Tuesday (çevrim içi yıldırım), 2024 (24. hamle)',
      fen: '2kr4/ppp1b1p1/2p5/5b2/3Pq3/2PBB3/PP1K2p1/R4Q1R w - - 0 24',
      prompt: 'Bu maç, Praggnanandhaa – Kvaløy ile 13...Qh4’e kadar aynı gitti. Şimdi Siyahın g2 piyonu hem f1 vezirini hem h1 kalesini almakla tehdit ediyor; f5 fili de d3 filine bağlı. Beyaz ne oynamalı?',
      hint: 'Şah çekerek vezir değişirseniz Siyahın piyonu yalnız kalır.',
      line: ['Qxf5+', 'Qxf5', 'Bxf5+'],
      explanation: '**24.Qxf5+! Qxf5 25.Bxf5+** ile vezirler şahla değişir; Siyah g2 piyonunu destekleyecek taş bulamaz ve piyon Rhg1 ile düşer. Oyunda 25...Kb8 26.Rhg1 sonrası Beyaz bir taş fazlasıyla kazandı. Motor: 24.Qxf5+ +6.0; 24.Bxe4 gxf1=Q +1.4; 24.Qe2? gxh1=Q −4.9.',
      link: 'Praggnanandhaa’nın maçındaki gibi: Siyahın g-piyonu vezire koşarken Beyaz, piyonu durduran taşları şahla ve değişimle kazanır.' },
    { id: 'pkv-4', kind: 'transfer', plan: false, title: 'd4 ile çatal',
      source: 'Nagare – Kvaløy, Titled Tuesday (çevrim içi yıldırım), 2025 (11. hamle)',
      fen: 'r1b1k2r/ppp2pp1/2p5/2b1q3/4P1np/5BP1/PPPPNP1P/R1BQ1RK1 w kq - 0 11',
      prompt: 'Yine Kvaløy, yine Stafford: Siyahın atı g4’te, fili c5’te, veziri e5’te; h-piyonu g3’e saldırıyor. 11.Bxg4 doğal görünüyor. Beyaz için en güçlü hamle hangisi?',
      hint: 'Praggnanandhaa’nın 8. hamlesini hatırlayın: bu kez aynı piyon iki taşa birden saldırabilir.',
      line: ['d4'],
      explanation: '**11.d4!** hem e5’teki vezire hem c5’teki file saldırır. Vezir kaçınca fil c5’te korumasız kalır ya da merkezden çekilir; g4’teki at ise sonra fil ile alınır. Motor: 11.d4 +2.4; 11.Bxg4 Bxg4 12.d4 Qxe4 ise +0.1; 11.Bg2? hxg3 −3.2.',
      link: 'Stafford’da Siyahın taşları c5, e5 ve g4’te toplanır; d4 piyonu bu taşların çoğuna aynı anda saldırır. Önce merkez, sonra g4’teki at.' },
  ],
};
