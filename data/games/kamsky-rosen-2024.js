// Kamsky – Rosen, Titled Tuesday (chess.com, çevrim içi yıldırım), 22 Ekim 2024. Kaynak: The Week in Chess (TWIC 1564).
import { staffordAcilis } from './stafford-ortak.js';

export default {
  id: 'kamsky-rosen-2024',
  theme: 'Gambiti reddetmek: 4.Nf3 ve sabırlı oyunsonu',
  white: 'Gata Kamsky', black: 'Eric Rosen',
  whiteShort: 'Kamsky', blackShort: 'Rosen',
  event: 'Titled Tuesday (çevrim içi yıldırım, 9. tur)', site: 'chess.com', year: 2024, eco: 'C42',
  variation: 'Stafford Gambiti, 4.Nf3 Nxe4 5.Qe2 Qe7',
  result: '1-0',
  pgn: `1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nf3 Nxe4 5. Qe2 Qe7 6. d3 Nf6 7. Nc3 Qxe2+ 8. Bxe2 Bb4 9. Bd2 O-O 10. Nb5 Bxd2+ 11. Kxd2 Ne8 12. d4 a6 13. Nc3 Nf6 14. d5 Ne7 15. d6 cxd6 16. a4 b6 17. Nd4 Bb7 18. f3 g6 19. Rad1 Nc6 20. Kc1 Nb4 21. Bc4 Rac8 22. Bb3 Rc5 23. Nde2 d5 24. Nf4 Rfc8 25. Rhe1 g5 26. Nd3 Nxd3+ 27. Rxd3 Kf8 28. Rd4 h6 29. h4 Re8 30. Rxe8+ Kxe8 31. hxg5 hxg5 32. Rb4 b5 33. axb5 axb5 34. Nxb5 Bc6 35. Nd4 Kd8 36. Rb8+ Kc7 37. Rf8 Ne8 38. Rxe8 Ra5 39. Kb1 Bb7 40. Rf8 1-0`,

  summary: 'Aynı gün (22 Ekim 2024) Rosen, Demchenko’ya karşı kaybettikten birkaç saat sonra ikinci Titled Tuesday turnuvasında GM Gata Kamsky’ye (2609) yine Stafford Gambiti’ni oynadı. Kamsky gambiti hiç kabul etmedi: **4.Nf3!?** ile atı geri çekti ve 4...Nxe4 5.Qe2 Qe7 6.d3 ile Petrov Savunması’na benzeyen sakin bir konuma geçti. Vezirler 7. hamlede değişti; motor oyunu uzun süre dengede (0.00 civarı) gördü. Siyah bir kez bile tuzak kuracak fırsat bulamadı, çünkü Stafford’un bütün tuzakları Beyazın piyon fazlası ve şahının e1-g1’de olmasına dayanır. Kamsky şahını c1’e götürdü, filini b3’e, atlarını d4 ve f4’e yerleştirdi ve bekledi. Siyah 25...g5?! ile şah kanadını zayıflattı, 33...axb5 ile b5 piyonunu verdi ve **35...Kd8?** ile şahını e7’den uzaklaştırınca **36.Rb8+! ve 37.Rf8** ile Beyaz kalesi f7 piyonuna saldırdı. 37...Ne8?? (at e8’de korumasızdı; d7 piyonu c6 filinin çaprazını kapatıyordu) 38.Rxe8 ile bir taş gitti ve Siyah iki hamle sonra teslim oldu. Maç, Stafford’a karşı **pratik bir silah** gösterir: gambiti reddederek rakibinizi hazırlığından çıkarıp sade bir oyunsonu mücadelesine çekmek.',
  intro: 'Stafford’u oynayan biri genellikle 4.Nxc6 dxc6 sonrası tuzaklara hazırlıklıdır. Bu maçta Kamsky **4.Nf3** ile piyonu geri verir: 4...Nxe4 sonrası konum Petrov Savunması’nın sakin bir yan yoluna benzer ve motor oyunu eşit görür. Beyaz objektif üstünlüğünden vazgeçer (4.Nxc6 +1.6, 4.Nf3 +0.1), karşılığında Siyahın bütün hazırlığını boşa çıkarır. Vezirler 7. hamlede değişir; oyun bir oyunsonu sabır yarışına döner. Kamsky’nin planı basittir: şahı c1’e, atları d4 ve f4’e, fili b3’e koymak, Siyahın piyon zayıflıklarını beklemek ve oyunsonunda kaleyi rakip kampına sokmak. Tahta Beyazın tarafından gösterilir; alıştırmalarda Beyazın hamlelerini bulursunuz.',
  plans: {
    white: { title: 'Beyazın planı', points: [
      '**4.Nf3** ile gambiti reddetmek: piyonu geri vermek ama Siyahın tuzak hazırlığını işe yaramaz kılmak.',
      '5.Qe2 ile e-hattında vezir değişimini zorlamak; vezirler gidince Siyahın saldırı şansı kalmaz.',
      'Şahı oyunsonunda merkeze ve vezir kanadına (d2, c1) götürmek; kaleleri d- ve e-hatlarına koymak.',
      'd5-d6 ile Siyahın piyon yapısını bozmak (…cxd6 sonrası d-piyonları geri ve zayıf kalır).',
      'Atları d4 ve f4’e yerleştirmek, fili b3’e koyarak d5 piyonuna baskı kurmak.',
      'Siyah piyon ya da şah hatası yapınca kaleyi 8. yataya sokmak (Rb8+, Rf8) ve zayıf piyonlara saldırmak.',
    ] },
    black: { title: 'Siyahın planı', points: [
      '4...Nxe4 ile piyonu geri alıp eşitliği korumak.',
      'Fil b4 ve rok ile gelişimi tamamlamak; Beyazın fil çiftini kaldırmak (…Bxd2+).',
      'c-hattında kalelerle baskı (…Rc5, …Rfc8) ve at b4 ile c2’ye baskı.',
      'Şahı merkeze getirip piyonlarını sağlam tutmak; ama 25...g5 ve 33...axb5 bu yapıyı bozdu.',
    ] },
  },
  critical: [
    { move: '4w', title: '4.Nf3!? gambiti reddetmek', text: 'Kamsky piyonu tutmaz. Motor: 4.Nxc6 +1.6, 4.Nf3 4...Nxe4 sonrası +0.1. Objektif olarak daha zayıf, ama pratik olarak güçlü bir seçim: Stafford oyuncusunun bütün tuzakları 4.Nxc6 dxc6 sonrası yapılara dayanır.' },
    { move: '15w', title: '15.d6 piyon yapısını bozmak', text: 'd-piyonu d6’ya ilerler ve değişilir: 15...cxd6 sonrası Siyahın d7 ve d6 piyonları ikiye katlanır. Motor: 15.d6 −0.02 (en iyisi), 15.Bc4 −0.44. Oyun dengede kalır ama Siyahın yapısı artık kalıcı olarak zayıftır.' },
    { move: '27w', title: '27.Rxd3! c-hattına dikkat', text: 'At d3’te alındı; Beyaz kaleyle geri alır. 27.cxd3?? d4! sonrası c-hattı açılır ve c3’teki at c5 kalesinin baskısı altında kalır, çünkü şah c1’de: Motor −5.00. 27.Rxd3 +0.17.' },
    { move: '35b', title: '35...Kd8? şah e7’den ayrılıyor', text: 'Şah e7’de iken f7 piyonunu ve 8. yatayı koruyordu. 35...Kd8 sonrası 36.Rb8+ şahla gelir ve kale 37.Rf8 ile f7’ye saldırır. Motor: 35...Kd8 +2.00; 35...Ke7 +0.65.' },
    { move: '37w', title: '37.Rf8 f7 piyonuna saldırı', text: 'Kale 8. yatayda f7 piyonuna saldırır. Motor: 37.Rf8 +2.78; 37.Rh8 +1.35. Siyah 37...Kd6 ile savunabilirdi (+2.72); 37...Ne8?? ise atı korumasız bırakır.' },
    { move: '38w', title: '38.Rxe8 taş kazancı', text: 'e8’deki at korumasız: c6 filinin e8’e giden çaprazı d7 piyonu tarafından kapatılmış. Motor: 38.Rxe8 +5.58. Beyaz bir taş önde ve Siyah iki hamle sonra teslim oldu.' },
  ],
  lessons: [
    'Stafford’a karşı **4.Nf3** objektif olarak en iyi hamle değil, ama rakibin bütün tuzak hazırlığını işe yaramaz kılan pratik bir seçimdir.',
    'Vezirler değişince Stafford’un saldırı fikirleri biter; oyun sabır ve teknik meselesine döner.',
    'Oyunsonunda şah merkeze ve aktif karelere gider; Kamsky şahını d2 ve c1’e getirdi.',
    'Rakip piyon yapısında kalıcı zayıflık yaratmak (15.d6 cxd6) uzun vadede önemli bir avantajdır.',
    'Taş geri alırken hatları kontrol edin: 27.cxd3?? c-hattını açardı ve c3’teki at kaybedilirdi.',
    'Oyunsonunda kale 8. yataya girdiğinde zayıf piyonlar ve korumasız taşlar hedeftir: 36.Rb8+ ve 37.Rf8.',
  ],
  qa: [
    { q: '4.Nf3 piyonu geri veriyor. Neden oynansın?', a: 'Motor 4.Nxc6’yı +1.6, 4.Nf3’ü yaklaşık +0.1 gösterir; yani Beyaz objektif üstünlüğünden vazgeçer. Ama Stafford oyuncusu 4.Nxc6 dxc6 sonrası tuzaklarını çok iyi bilir. 4.Nf3 sonrası konum sakin bir Petrov’a benzer ve hazırlıksız tarafın Siyah olması daha olasıdır.' },
    { q: '5.Qe2 neden?', a: 'Vezir e4’teki ata baskı yapar ve e-hattında vezir değişimini zorlar. 5...Qe7 sonrası vezirler değişir; 5...f5 ya da 5...d5 ise Siyahın merkezini zayıflatır (Motor: 5...f5 +1.98, 5...d5 +1.95). Motorun en iyi bulduğu hamle 5.Nc3’tür (+0.07), ama fark küçük.' },
    { q: 'Oyun 30 hamle boyunca neredeyse eşit kaldı. Beyaz nasıl kazandı?', a: 'Kamsky taşlarını en iyi karelere yerleştirdi ve Siyahın hata yapmasını bekledi. 25...g5?! (+0.41), 33...axb5 (+0.76) ve 35...Kd8? (+2.00) küçük adımlarla değerlendirmeyi Beyazın lehine çevirdi; 37...Ne8?? (+5.53) son hata oldu.' },
    { q: '35...Kd8 neden hata?', a: 'Şah e7’de iken Rb8 şah çekmez ve f7 piyonu şahla korunur. 35...Kd8 sonrası 36.Rb8+ Kc7 37.Rf8 ile kale f7’ye saldırır. Motorun önerisi 35...Ke7 (+0.65).' },
    { q: '37...Ne8 neden taş kaybettirdi? Fil c6’da e8’i korumuyor mu?', a: 'Hayır: c6-d7-e8 çaprazında d7’de Siyahın kendi piyonu duruyor. Bu yüzden e8’deki at hiçbir taş tarafından korunmuyordu ve 38.Rxe8 ile alındı.' },
  ],
  notes: {
    ...staffordAcilis,
    '4w': {
      text: '4.Nf3!?: Beyaz atı geri çeker ve gambiti reddeder.',
      amac: 'Stafford tuzaklarından tamamen kaçınmak; oyunu sakin bir Petrov konumuna götürmek.',
      neden: 'Motor 4.Nxc6’yı daha iyi bulur (+1.6); 4.Nf3 sonrası 4...Nxe4 ile Siyah piyonu geri alır ve oyun eşittir (+0.1). Pratik bir seçim: rakibin hazırlığı boşa gider.',
      diger: [
        { move: '4.Nxc6', text: 'Gambiti kabul etmek: 4...dxc6 sonrası Beyaz bir piyon önde (+1.6). Bu modülün diğer iki maçı bu yoldan gider.' },
        { move: '4.d4', text: '4...Qe7 ile Siyah piyonu geri alabilir (+0.8).' },
      ],
    },
    '4b': {
      text: '4...Nxe4: Siyah piyonu geri alır.',
      amac: 'Materyal dengesini kurmak.',
      neden: 'Motorun en iyisi (0.00). 4...Qe7 (+0.77) ve 4...Be7 (+1.36) daha zayıf.',
      diger: [
        { move: '4...Qe7', text: '5.Be2 Nxe4 6.c4 (+0.77).' },
        { move: '4...Be7', text: '5.e5 Ne4 6.d4 (+1.36).' },
      ],
    },
    '5w': {
      text: '5.Qe2: vezir e4’teki ata saldırır.',
      amac: 'Vezir değişimini zorlamak ya da Siyahı merkezde zayıflatmak.',
      neden: 'Motor 5.Nc3’ü biraz daha iyi bulur (+0.21); 5.Qe2 de sağlamdır (+0.05).',
      diger: [
        { move: '5.Nc3', text: '5...Nxc3 6.dxc3 Bc5 (+0.21).' },
        { move: '5.d3', text: 'Atı kovmak (0.00).' },
      ],
    },
    '5b': {
      text: '5...Qe7: vezir atı korur ve vezire karşı çıkar.',
      amac: 'Eşitliği korumak; vezir değişimini kabul etmek.',
      neden: 'Motorun en iyisi (+0.03). 5...f5? 6.d3 d5 7.c3 ile Siyahın merkezi zayıflar (+1.63).',
      diger: [
        { move: '5...f5?', text: '6.d3 d5 7.c3 Bd6 8.dxe4 (+1.63).' },
      ],
    },
    '6w': {
      text: '6.d3: piyon ata saldırır.',
      amac: 'Atı geri çekilmeye zorlamak.',
      neden: 'İyi bir hamle (+0.04). Motor 6.Nc3’ü eşdeğer bulur (+0.10).',
      diger: [
        { move: '6.Nc3', text: '6...Nxc3 7.dxc3 Qxe2+ 8.Bxe2 (+0.10).' },
      ],
    },
    '6b': {
      text: '6...Nf6: at f6’ya döner.',
      amac: 'Atı güvenli bir kareye çekmek.',
      neden: 'Motorun en iyisi (0.00).',
      diger: [
        { move: '6...Nc5', text: '7.d4 Qxe2+ 8.Bxe2 Ne4 (+0.32).' },
      ],
    },
    '7w': {
      text: '7.Nc3: at gelişir.',
      amac: 'Gelişimi tamamlamak; d5 karesini kontrol etmek.',
      neden: 'Motor eşdeğer bulur (0.00). 7.a3 ve 7.Bf4 de aynı değerde.',
      diger: [
        { move: '7.Bf4', text: '7...Nd5 8.Bd2 d6 (0.00).' },
      ],
    },
    '7b': {
      text: '7...Qxe2+: Siyah vezirleri değişir.',
      amac: 'Oyunu sadeleştirmek.',
      neden: 'Motor 7...d5’i biraz daha iyi bulur (−0.11); 7...Qxe2+ +0.17. Vezirler gidince Stafford’un saldırı fikirleri tamamen biter.',
      diger: [
        { move: '7...d5', text: '8.Qxe7+ Bxe7 9.h3 O-O (−0.11).' },
      ],
    },
    '8w': {
      text: '8.Bxe2: fil geri alır.',
      amac: 'Gelişirken materyali geri almak.',
      neden: 'Motorun en iyisi (+0.11).',
      diger: [
        { move: '8.Nxe2', text: '8...g6 9.g3 Bg7 (−0.02).' },
      ],
    },
    '8b': {
      text: '8...Bb4: fil c3 atını bağlar.',
      amac: 'Atı bağlamak ve gerekirse ...Bxc3 ile Beyazın piyon yapısını bozmak.',
      neden: 'Motor 8...Be7 ve 8...a6’yı biraz daha iyi bulur (+0.14); 8...Bb4 +0.32.',
      diger: [
        { move: '8...Be7', text: '9.Be3 d6 10.h3 (+0.14).' },
      ],
    },
    '9w': {
      text: '9.Bd2: fil bağı kaldırır.',
      amac: 'c3 atını korumak ve uzun roka hazırlık.',
      neden: 'İyi bir hamle (+0.35). Motor 9.a3’ü eşdeğer bulur (+0.39).',
      diger: [
        { move: '9.a3', text: '9...Be7 10.d4 d6 (+0.39).' },
      ],
    },
    '9b': {
      text: '9...O-O: Siyah kısa rok yapar.',
      amac: 'Şahı güvenliğe almak.',
      neden: 'Motorun en iyilerinden (+0.30).',
      diger: [
        { move: '9...Ba5', text: '10.a3 d6 11.b4 (+0.31).' },
      ],
    },
    '10w': {
      text: '10.Nb5: at c7’ye bakar.',
      amac: 'Nxc7 tehdidi ve fil değişimini zorlamak.',
      neden: 'Motorun en iyisi (+0.36).',
      diger: [
        { move: '10.O-O-O', text: '10...Ba5 11.Bg5 Ng4 (+0.23).' },
      ],
    },
    '10b': {
      text: '10...Bxd2+: Siyah fili değişir.',
      amac: 'Beyazın fil çiftini kaldırmak.',
      neden: 'Motorun en iyisi (+0.30).',
      diger: [
        { move: '10...Ne8', text: '11.c4 d5 12.cxd5 (+0.31).' },
      ],
    },
    '11w': {
      text: '11.Kxd2: şah geri alır.',
      amac: 'Oyunsonunda şahı merkeze getirmek.',
      neden: 'Motorun en iyisi (+0.33). Vezirler değiştiği için şah d2’de güvende.',
      diger: [
        { move: '11.Nxd2', text: '11...Ne8 12.Nb3 a5 (+0.27).' },
      ],
    },
    '11b': {
      text: '11...Ne8: at c7’yi korur.',
      amac: 'Nxc7 tehdidini karşılamak.',
      neden: 'Motorun en iyisi (+0.33). 11...a6? 12.Nxc7 ile Beyaz piyon kazanır (+0.63).',
      diger: [
        { move: '11...a6?', text: '12.Nxc7 Ra7 13.c4 (+0.63).' },
      ],
    },
    '12w': {
      text: '12.d4: piyon merkezde alan kazanır.',
      amac: 'd5 ilerlemesini hazırlamak.',
      neden: 'Motor 12.Rhe1’i biraz daha iyi bulur (+0.33); 12.d4 −0.04.',
      diger: [
        { move: '12.Rhe1', text: '12...Nd8 13.g3 Ne6 (+0.33).' },
      ],
    },
    '12b': {
      text: '12...a6: piyon atı kovar.',
      amac: 'b5’teki atı geri çekilmeye zorlamak.',
      neden: 'Motorun en iyisi (0.00).',
      diger: [
        { move: '12...d5', text: '13.Rae1 Nd8 14.Bd3 (0.00).' },
      ],
    },
    '13w': {
      text: '13.Nc3: at c3’e döner.',
      amac: 'd5 karesini kontrol etmek.',
      neden: 'Motorun en iyisi (+0.08).',
      diger: [
        { move: '13.Na3', text: '13...Nf6 14.c3 (+0.03).' },
      ],
    },
    '13b': {
      text: '13...Nf6: at f6’ya geri gelir.',
      amac: 'Merkezi kontrol etmek.',
      neden: 'Motorun en iyisi (+0.02).',
      diger: [
        { move: '13...d6', text: '14.d5 Ne7 15.Rhe1 (+0.07).' },
      ],
    },
    '14w': {
      text: '14.d5: piyon c6 atına saldırır.',
      amac: 'Atı kovmak ve d6 ilerlemesini hazırlamak.',
      neden: 'Motorun en iyisi (+0.07).',
      diger: [
        { move: '14.Rhe1', text: '14...d6 15.a4 (0.00).' },
      ],
    },
    '14b': {
      text: '14...Ne7: at e7’ye çekilir.',
      amac: 'd5 piyonuna baskı.',
      neden: 'Motorun en iyisi (−0.04). 14...Nb4 15.d6 ile Beyaz biraz üstün (+0.21).',
      diger: [
        { move: '14...Nb4', text: '15.d6 cxd6 16.Rad1 (+0.21).' },
      ],
    },
    '15w': {
      text: '15.d6: piyon ilerler ve değişilir.',
      amac: 'Siyahın piyon yapısını bozmak: ...cxd6 sonrası d-piyonları katlanır.',
      neden: 'Motorun en iyisi (−0.02). 15.Bc4 b5 sonrası Siyah daha rahat (−0.44).',
      diger: [
        { move: '15.Bc4', text: '15...b5 16.Rhe1 Ng6 (−0.44).' },
      ],
    },
    '15b': {
      text: '15...cxd6: Siyah piyonu alır.',
      amac: 'Materyali korumak.',
      neden: 'Motorun en iyisi (−0.07). 15...Nc6? 16.Rhd1 ile d6 piyonu güçlü kalır (+0.59).',
      diger: [
        { move: '15...Nc6?', text: '16.Rhd1 b5 17.Ke1 (+0.59).' },
      ],
    },
    '16w': {
      text: '16.a4: piyon ...b5’i engeller.',
      amac: 'Vezir kanadında Siyahın alan kazanmasını önlemek.',
      neden: 'Motor 16.Rhe1’i önerir (−0.07); 16.a4 −0.30.',
      diger: [
        { move: '16.Rhe1', text: '16...Re8 17.Nd4 Rb8 (−0.07).' },
      ],
    },
    '16b': {
      text: '16...b6: piyon c5’i destekler.',
      amac: 'Bb7 için çaprazı açmak.',
      neden: 'Motor 16...d5’i önerir (−0.33); 16...b6 −0.07.',
      diger: [
        { move: '16...d5', text: '17.a5 d6 18.Rhd1 (−0.33).' },
      ],
    },
    '17w': {
      text: '17.Nd4: at merkeze gelir.',
      amac: 'Atı güçlü d4 karesine koymak; f5 ve c6 karelerine bakmak.',
      neden: 'Motor 17.Ra3’ü biraz daha iyi bulur (−0.04); 17.Nd4 −0.17.',
      diger: [
        { move: '17.Ra3', text: '17...Bb7 18.Rb3 Nc8 (−0.04).' },
      ],
    },
    '17b': {
      text: '17...Bb7: fil uzun çapraza gelir.',
      amac: 'g2 ve f3 karelerine baskı.',
      neden: 'Motorun en iyisi (−0.20).',
      diger: [
        { move: '17...d5', text: '18.Kc1 Ne4 19.Re1 (−0.11).' },
      ],
    },
    '18w': {
      text: '18.f3: piyon uzun çaprazı kapatır.',
      amac: 'e4 ve g4 karelerini kontrol etmek; b7 filinin etkisini azaltmak.',
      neden: 'Motorun en iyisi (−0.10).',
      diger: [
        { move: '18.Rhe1', text: '18...Rfe8 19.f3 g6 (−0.21).' },
      ],
    },
    '18b': {
      text: '18...g6: Siyah şaha nefes açar.',
      amac: 'Şahı g7’ye getirmek.',
      neden: 'İyi bir hamle (−0.17). Motor 18...Rfb8’i eşdeğer görür (−0.22).',
      diger: [
        { move: '18...Rfb8', text: '19.Ra3 d5 20.Rd1 (−0.22).' },
      ],
    },
    '19w': {
      text: '19.Rad1: kale d-hattına gelir.',
      amac: 'd-piyonlarına baskı.',
      neden: 'İyi bir hamle (−0.33). Motor 19.Rhd1’i biraz daha iyi bulur (−0.23).',
      diger: [
        { move: '19.Rhd1', text: '19...Ne8 20.Kc1 Nc7 (−0.23).' },
      ],
    },
    '19b': {
      text: '19...Nc6: at d4 atına karşı çıkar.',
      amac: 'At değişimini önermek ya da b4’e gitmek.',
      neden: 'İyi bir hamle (−0.32). Motor 19...Ned5’i biraz daha iyi bulur (−0.40).',
      diger: [
        { move: '19...Ned5', text: '20.Nxd5 Nxd5 21.g3 (−0.40).' },
      ],
    },
    '20w': {
      text: '20.Kc1: şah c1’e gider.',
      amac: 'Şahı c2 ve b2’yi koruyabileceği yere götürmek.',
      neden: 'Motorun en iyisi (−0.33).',
      diger: [
        { move: '20.Ke1', text: '20...d5 21.h4 (−0.36).' },
      ],
    },
    '20b': {
      text: '20...Nb4: at c2’ye bakar.',
      amac: 'c2’ye baskı ve ...Rac8 ile c-hattını almak.',
      neden: 'Motorun en iyisi (−0.32).',
      diger: [
        { move: '20...d5', text: '21.g4 Nd8 22.Rhf1 (−0.31).' },
      ],
    },
    '21w': {
      text: '21.Bc4: fil aktif bir kareye gider.',
      amac: 'a6’ya ve d5 karesine bakmak.',
      neden: 'Motorun en iyisi (−0.35).',
      diger: [
        { move: '21.Nb3', text: '21...Nbd5 22.Nxd5 Bxd5 (−0.36).' },
      ],
    },
    '21b': {
      text: '21...Rac8: kale c-hattına gelir.',
      amac: 'c-hattında baskı.',
      neden: 'Motor 21...Rae8’i biraz daha iyi bulur (−0.30); 21...Rac8 −0.11.',
      diger: [
        { move: '21...Rae8', text: '22.Nde2 d5 23.Bb3 (−0.30).' },
      ],
    },
    '22w': {
      text: '22.Bb3: fil b3’e çekilir.',
      amac: 'c2’yi korumak ve d5 karesine bakmak.',
      neden: 'Motorun en iyisi (−0.15). 22.Bd3? Nxd3+ ile fil değişilir (−0.67).',
      diger: [
        { move: '22.Bd3', text: '22...Rfe8 23.Rd2 (−0.67).' },
      ],
    },
    '22b': {
      text: '22...Rc5: kale c5’e çıkar.',
      amac: 'Kaleyi 5. yatayda aktifleştirmek; ...Rfc8 ile ikiye katlamak.',
      neden: 'İyi bir hamle (−0.01). Motor 22...d5’i biraz daha iyi bulur (−0.12).',
      diger: [
        { move: '22...d5', text: '23.Nde2 Rfe8 24.Nf4 (−0.12).' },
      ],
    },
    '23w': {
      text: '23.Nde2: at f4’e yönelir.',
      amac: 'Nf4 ile d5 karesine baskı.',
      neden: 'Motorun en iyilerinden (0.00).',
      diger: [
        { move: '23.Rd2', text: '23...Re8 24.Nde2 d5 (0.00).' },
      ],
    },
    '23b': {
      text: '23...d5: piyon merkeze gelir.',
      amac: 'Merkezde alan kazanmak; d6 zayıflığını kaldırmak.',
      neden: 'Motorun en iyisi (0.00).',
      diger: [
        { move: '23...Bd5', text: '24.Rd4 a5 25.Nxd5 (+0.16).' },
      ],
    },
    '24w': {
      text: '24.Nf4: at d5’e baskı yapar.',
      amac: 'd5 piyonunu hedef almak.',
      neden: 'Motorun en iyisi (0.00).',
      diger: [
        { move: '24.Kb1', text: '24...Re8 25.Rd2 (0.00).' },
      ],
    },
    '24b': {
      text: '24...Rfc8: kaleler c-hattında birleşir.',
      amac: 'c3 atına ve c2’ye baskı.',
      neden: 'İyi bir hamle (+0.11). Motor 24...Re8’i biraz daha iyi bulur (0.00).',
      diger: [
        { move: '24...Re8', text: '25.Rd2 Kg7 26.Kb1 (0.00).' },
      ],
    },
    '25w': {
      text: '25.Rhe1: kale e-hattına gelir.',
      amac: 'Kaleleri merkeze getirmek; Re7 tehdidi.',
      neden: 'Motorun en iyisi (+0.10).',
      diger: [
        { move: '25.h4', text: '25...h5 26.Kb1 Kf8 (+0.09).' },
      ],
    },
    '25b': {
      text: '25...g5?!: piyon f4 atına saldırır.',
      amac: 'Atı kovmak.',
      neden: 'Şah kanadını zayıflatır (+0.41). Motor 25...h5’i önerir (+0.08).',
      diger: [
        { move: '25...h5', text: '26.h4 Ra5 27.Rd4 (+0.08).' },
        { move: '25...Kf8', text: '26.Kb1 Re8 (+0.10).' },
      ],
    },
    '26w': {
      text: '26.Nd3: at b4 atına ve c5 kalesine saldırır.',
      amac: 'Siyahın aktif taşlarını değiştirmek.',
      neden: 'İyi bir hamle (+0.26). Motor 26.Nfe2’yi biraz daha iyi bulur (+0.39).',
      diger: [
        { move: '26.Nfe2', text: '26...Re8 27.h4 h6 (+0.39).' },
      ],
    },
    '26b': {
      text: '26...Nxd3+: Siyah atları değişir.',
      amac: 'Beyazın aktif atını kaldırmak.',
      neden: 'Motorun en iyisi (+0.24). 26...d4? 27.Nxb4 dxc3 28.Rd6 ile Beyaz üstün (+1.65).',
      diger: [
        { move: '26...d4?', text: '27.Nxb4 dxc3 28.Rd6 (+1.65).' },
      ],
    },
    '27w': {
      text: '27.Rxd3!: kale geri alır.',
      amac: 'c-hattını kapalı tutmak.',
      neden: 'Motorun en iyisi (+0.17). 27.cxd3?? d4! sonrası c-hattı açılır ve c3’teki at c1’deki şaha bağlı kalır (−5.00).',
      diger: [
        { move: '27.cxd3??', text: '27...d4 28.Re2 dxc3 29.bxc3 (−5.00).' },
      ],
    },
    '27b': {
      text: '27...Kf8: şah merkeze yaklaşır.',
      amac: 'Oyunsonunda şahı aktifleştirmek; e7’yi korumak.',
      neden: 'İyi bir hamle (+0.29). Motor 27...Kg7’yi biraz daha iyi bulur (+0.22).',
      diger: [
        { move: '27...Kg7', text: '28.Rd4 Bc6 29.h4 (+0.22).' },
      ],
    },
    '28w': {
      text: '28.Rd4: kale d4’e çıkar.',
      amac: 'Rb4 ya da Rf4 ile Siyahın piyonlarına saldırmak.',
      neden: 'Motorun en iyisi (+0.23).',
      diger: [
        { move: '28.h4', text: '28...gxh4 29.Rd4 h3 (+0.16).' },
      ],
    },
    '28b': {
      text: '28...h6: piyon g5’i destekler.',
      amac: 'Şah kanadını sağlamlaştırmak.',
      neden: 'İyi bir hamle (+0.24).',
      diger: [
        { move: '28...R5c6', text: '29.Re5 h6 30.Nxd5 (+0.21).' },
      ],
    },
    '29w': {
      text: '29.h4: piyon g5’e saldırır.',
      amac: 'h-hattını açmak ve Siyahın şah kanadını zayıflatmak.',
      neden: 'Motorun en iyisi (+0.20).',
      diger: [
        { move: '29.Kd2', text: '29...a5 30.Re5 (+0.14).' },
      ],
    },
    '29b': {
      text: '29...Re8: kale e-hattına karşı çıkar.',
      amac: 'Kaleleri değiştirmek.',
      neden: 'Motorun en iyisi (+0.19).',
      diger: [
        { move: '29...d6', text: '30.hxg5 hxg5 31.Rh1 (+0.29).' },
      ],
    },
    '30w': {
      text: '30.Rxe8+: Beyaz kaleleri değişir.',
      amac: 'Oyunu sadeleştirmek.',
      neden: 'Motorun en iyisi (+0.17).',
      diger: [
        { move: '30.Rh1', text: '30...Re5 31.hxg5 hxg5 (0.00).' },
      ],
    },
    '30b': {
      text: '30...Kxe8: şah geri alır.',
      amac: 'Şahı merkezde tutmak.',
      neden: 'Motorun en iyisi (+0.19). 30...Nxe8? 31.hxg5 hxg5 32.Bxd5 ile piyon gider (+1.05).',
      diger: [
        { move: '30...Nxe8?', text: '31.hxg5 hxg5 32.Bxd5 (+1.05).' },
      ],
    },
    '31w': {
      text: '31.hxg5: Beyaz piyonları değişir.',
      amac: 'h-hattını açmak.',
      neden: 'Motor eşdeğer bulur (+0.17). 31.Rb4 de aynı değerde.',
      diger: [
        { move: '31.Rb4', text: '31...d4 32.Rxd4 Bc6 (+0.18).' },
      ],
    },
    '31b': {
      text: '31...hxg5: Siyah geri alır.',
      amac: 'Materyali dengelemek.',
      neden: 'Motorun en iyisi (+0.15). 31...Rxc3? 32.bxc3 ile kale gider (+3.10).',
      diger: [
        { move: '31...Rxc3?', text: '32.bxc3 hxg5 33.Rb4 (+3.10).' },
      ],
    },
    '32w': {
      text: '32.Rb4: kale b6 piyonuna saldırır.',
      amac: 'Siyahın vezir kanadı piyonlarını hedef almak.',
      neden: 'Motorun en iyisi (+0.17).',
      diger: [
        { move: '32.Ne2', text: '32...Ke7 33.c3 (−0.01).' },
      ],
    },
    '32b': {
      text: '32...b5: piyon ilerler.',
      amac: 'b6’daki saldırıdan kaçmak.',
      neden: 'Motor 32...d4’ü önerir (+0.13); 32...b5 +0.35.',
      diger: [
        { move: '32...d4', text: '33.Ne2 b5 34.axb5 (+0.13).' },
      ],
    },
    '33w': {
      text: '33.axb5: Beyaz piyonu alır.',
      amac: 'a-hattını açmak ve Siyahın piyonlarını azaltmak.',
      neden: 'Motorun en iyisi (+0.35).',
      diger: [
        { move: '33.Kd2', text: '33...Bc6 34.axb5 (0.00).' },
      ],
    },
    '33b': {
      text: '33...axb5: Siyah geri alır.',
      amac: 'Materyali dengelemek.',
      neden: 'Ama b5 piyonu korumasız kalır (+0.76). Motor 33...Ke7’yi önerir (+0.35).',
      diger: [
        { move: '33...Ke7', text: '34.bxa6 Bxa6 35.Kd2 (+0.35).' },
      ],
    },
    '34w': {
      text: '34.Nxb5: at piyonu alır.',
      amac: 'Bir piyon kazanmak.',
      neden: 'Motorun en iyisi (+0.72).',
      diger: [
        { move: '34.Rxb5', text: '34...Rxb5 35.Nxb5 Ke7 (+0.63).' },
      ],
    },
    '34b': {
      text: '34...Bc6: fil b5 atına saldırır.',
      amac: 'Atı geri çekilmeye zorlamak.',
      neden: 'Motorun en iyisi (+0.62).',
      diger: [
        { move: '34...Ke7', text: '35.Nd4 Bc6 36.Rb8 (+0.62).' },
      ],
    },
    '35w': {
      text: '35.Nd4: at merkeze döner.',
      amac: 'c6 filine baskı ve f5 karesine bakmak.',
      neden: 'Motorun en iyisi (+0.57).',
      diger: [
        { move: '35.Nd6+', text: '35...Ke7 36.Nf5+ Ke6 (+0.41).' },
      ],
    },
    '35b': {
      text: '35...Kd8?: şah e7’den ayrılır.',
      amac: 'c7 karesine gidip vezir kanadını korumak.',
      neden: 'Hata: f7 ve 8. yatay korumasız kalır (+2.00). 35...Ke7 ile şah f7’yi korumalıydı (+0.65).',
      diger: [
        { move: '35...Ke7', text: '36.Rb8 Ne8 37.c3 (+0.65).' },
        { move: '35...Ra5', text: '36.Rb8+ Ke7 37.g4 (+0.99).' },
      ],
    },
    '36w': {
      text: '36.Rb8+!: kale 8. yataya şahla girer.',
      amac: 'Şahı c7’ye itmek ve kaleyi f8’e getirmek.',
      neden: 'Motorun en iyisi (+2.21). 36.Rb6 Ne8 sonrası Siyah toparlanır (+0.61).',
      diger: [
        { move: '36.Rb6', text: '36...Ne8 37.Rb8+ Ke7 (+0.61).' },
      ],
    },
    '36b': {
      text: '36...Kc7: şah c7’ye gider.',
      amac: 'Şahı vezir kanadında tutmak.',
      neden: 'Motor 36...Ke7’yi biraz daha iyi bulur (+2.07); 36...Kc7 +2.63.',
      diger: [
        { move: '36...Ke7', text: '37.Ba2 Ra5 38.Kb1 (+2.07).' },
      ],
    },
    '37w': {
      text: '37.Rf8: kale f7 piyonuna saldırır.',
      amac: 'Piyon kazanmak ve Siyahın atını pasifleştirmek.',
      neden: 'Motorun en iyisi (+2.78). 37.Rh8 (+1.35) daha yavaş.',
      diger: [
        { move: '37.Rh8', text: '37...Ra5 38.Rf8 Ra1+ (+1.35).' },
      ],
    },
    '37b': {
      text: '37...Ne8??: at f7’yi korumaya gider ama korumasız kalır.',
      amac: 'f7’yi savunmak ve kalenin önünü kesmek.',
      neden: 'Taş kaybettirir: c6 filinin e8’e giden çaprazı d7 piyonu tarafından kapalı (+5.53). 37...Kd6 ile savunmalıydı (+2.72).',
      diger: [
        { move: '37...Kd6', text: '38.Rxf7 Ne8 39.c3 (+2.72).' },
        { move: '37...Ra5', text: '38.Rxf7 Ne8 39.Kb1 (+2.87).' },
      ],
    },
    '38w': {
      text: '38.Rxe8: kale atı alır.',
      amac: 'Bir taş kazanmak.',
      neden: 'Motorun en iyisi (+5.58).',
      diger: [
        { move: '38.Nxc6', text: '38...dxc6 39.Rxe8 Ra5 (+4.61).' },
      ],
    },
    '38b': {
      text: '38...Ra5: kale a-hattına geçer.',
      amac: 'Ra1+ ile Beyaz şahına karşı oyun aramak.',
      neden: 'Motor eşdeğer bulur (+5.75).',
      diger: [
        { move: '38...Bb5', text: '39.c3 g4 40.fxg4 (+5.64).' },
      ],
    },
    '39w': {
      text: '39.Kb1: şah a1 karesini korur.',
      amac: '...Ra1+ şahını önlemek.',
      neden: 'Motorun en iyisi (+5.77).',
      diger: [
        { move: '39.Kd2', text: '39...Ba4 40.Bxa4 Rxa4 (+5.52).' },
      ],
    },
    '39b': {
      text: '39...Bb7: fil b7’ye çekilir.',
      amac: 'Kaleden kaçmak.',
      neden: 'Motorun en iyisi (+5.65).',
      diger: [
        { move: '39...Ra6', text: '40.c3 Bb7 41.Re1 (+5.70).' },
      ],
    },
    '40w': {
      text: '40.Rf8: kale f7’ye yeniden saldırır. **Siyah teslim oldu.**',
      amac: 'f7 piyonunu almak; Beyaz bir taş önde.',
      neden: 'Beyaz bir taş fazlasıyla kazanıyor (+5.80). Motor 40.Rg8’i biraz daha iyi bulur (+5.89).',
      diger: [
        { move: '40.Rg8', text: '40...g4 41.Rxg4 Ra6 (+5.89).' },
        { move: '40.c3', text: '40...Ra6 41.Re5 (+5.72).' },
      ],
    },
  },
  sources: [
    { title: 'The Week in Chess 1564 (Titled Tuesday maçları, PGN)', url: 'https://theweekinchess.com/html/twic1564.html' },
    { title: 'TWIC 1564 PGN kopyası (ChessData arşivi, GitHub)', url: 'https://github.com/rozim/ChessData/blob/master/Twic/twic1564.pgn' },
    { title: 'FIDE profili: Gata Kamsky (FIDE no. 2000024)', url: 'https://ratings.fide.com/profile/2000024' },
    { title: 'FIDE profili: Eric Rosen (FIDE no. 2032562)', url: 'https://ratings.fide.com/profile/2032562' },
  ],
  exercises: [
    { id: 'kmr-1', kind: 'tekrar', plan: false, title: 'Kale 8. yataya',
      source: 'Kamsky – Rosen, Titled Tuesday (çevrim içi yıldırım), 2024 (36. hamle)',
      fen: '3k4/3p1p2/2b2n2/2rp2p1/1R1N4/1B3P2/1PP3P1/2K5 w - - 3 36',
      prompt: 'Siyah 35...Kd8 ile şahını e7’den çekti. Beyaz bir piyon önde. Kaleyi nasıl aktifleştirir?',
      hint: 'Şah çekerek 8. yataya girin; sonra kale f7’ye bakabilir.',
      line: ['Rb8+'],
      explanation: '**36.Rb8+!** Kc7 37.Rf8 ile kale f7’ye saldırır. Motor: 36.Rb8+ +2.2; 36.Rb6 +0.6. Şah e7’de olsaydı Rb8 şah çekmezdi ve f7 korunurdu.',
      link: 'Oyunsonunda kale rakip kampının arkasına girdiğinde zayıf piyonlar hedef olur; şah çekerek girmek tempo kazandırır.' },
    { id: 'kmr-2', kind: 'tekrar', plan: false, title: 'f7 piyonuna saldırı',
      source: 'Kamsky – Rosen, Titled Tuesday (çevrim içi yıldırım), 2024 (37. hamle)',
      fen: '1R6/2kp1p2/2b2n2/2rp2p1/3N4/1B3P2/1PP3P1/2K5 w - - 5 37',
      prompt: 'Beyaz 36.Rb8+ Kc7 oynattı. Kale 8. yatayda. Şimdi hangi kareye gitmeli?',
      hint: 'Siyahın şah kanadında korumasız bir piyon var.',
      line: ['Rf8'],
      explanation: '**37.Rf8!** f7 piyonuna saldırır. Oyunda 37...Ne8?? 38.Rxe8 ile at gitti, çünkü c6 filinin e8 karesine giden çaprazını d7 piyonu kapatıyordu. Motor: 37.Rf8 +2.8; 37.Rh8 +1.4.',
      link: 'Kale 8. yatayda yatay olarak hareket eder: savunucusu az olan piyonu seçin.' },
    { id: 'kmr-3', kind: 'transfer', plan: false, title: 'Fili kapana sokmak',
      source: 'Goryachkina – Rosen, Titled Tuesday (çevrim içi yıldırım), 2022 (25. hamle)',
      fen: 'r3r1k1/ppp3pp/5p2/3pPP1b/3P4/4R2P/PP1N2P1/5RK1 w - - 0 25',
      prompt: 'Bu maçta da Beyaz 4.Nf3 ile Stafford’u reddetti ve vezirler değişti. Siyahın h5’teki fili hareket alanı dar bir karede duruyor. Beyaz ne oynamalı?',
      hint: 'Fil g6’ya giderse f5 piyonu alır. Bir piyonla file saldırın: fil nereye kaçabilir ve o kareye de bir piyonla saldırabilir misiniz?',
      line: ['g4'],
      explanation: '**25.g4!** fili f7’ye iter; 25...Bf7 26.e6 ile fil bir kez daha saldırı altına girer ve kaçacak kare kalmaz. Oyunda 26...Kf8 27.Rc3 Bxe6 28.fxe6 ile Beyaz taş kazandı. Motor: 25.g4 +4.0; 25.Rc1 +2.0.',
      link: 'Kamsky – Rosen’deki gibi: 4.Nf3 sonrası sakin bir oyunsonunda bile tek bir yanlış konumlanmış taş kaybedilebilir. Beyaz sabırla bekler ve fırsat gelince hesaplar.' },
    { id: 'kmr-4', kind: 'transfer', plan: false, title: 'Şah çekip hattı kapatmak',
      source: 'Deichmann – Rosen, Titled Tuesday (çevrim içi yıldırım), 2026 (21. hamle)',
      fen: 'r5k1/pppq2p1/3b3p/5p2/3n4/P4B1N/1PPQ1PPP/4R1K1 w - - 0 21',
      prompt: 'Yine 4.Nf3 ile reddedilen bir Stafford. Siyahın atı d4’te f3 filine saldırıyor. 21.Qxd4 hemen alınabilir mi? Beyaz ne oynamalı?',
      hint: '21.Qxd4? Bxh2+ ve d-hattı açılır. Önce şah çekerek d-hattını kapatan bir hamle var mı?',
      line: ['Bd5+'],
      explanation: '**21.Bd5+!** şah çeker ve d-hattını kapatır. Hemen 21.Qxd4? ise 21...Bxh2+! 22.Kxh2 Qxd4 ile vezir kaybettirir (Motor: −5.0). Şah kaçınca 22.Qxd4 ile at alınır; d7’deki Siyah vezir artık d4’e ulaşamaz. Oyunda 21...Kh8 22.Qxd4 ile Beyaz bir taş kazandı. Motor: 21.Bd5+ +2.3; 21.Qd3 Nxf3+ −0.2.',
      link: 'Kamsky – Rosen’deki gibi: 4.Nf3 sonrası Siyahın taşları aktif görünse de koordinasyon sorunları çıkar. Bir şah çekişi, rakibin savunma hattını kesebilir.' },
  ],
};
