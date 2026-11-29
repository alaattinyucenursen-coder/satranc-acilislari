// Demchenko – Rosen, Titled Tuesday (chess.com, çevrim içi yıldırım), 22 Ekim 2024. Kaynak: The Week in Chess (TWIC 1564).
import { staffordAcilis } from './stafford-ortak.js';

export default {
  id: 'demchenko-rosen-2024',
  theme: '7.h3 Qd4 sonrası 8.Rf1 ve h2’de kapana kısılan vezir',
  white: 'Anton Demchenko', black: 'Eric Rosen',
  whiteShort: 'Demchenko', blackShort: 'Rosen',
  event: 'Titled Tuesday (çevrim içi yıldırım, 6. tur)', site: 'chess.com', year: 2024, eco: 'C42',
  variation: 'Stafford Gambiti, 5.d3 Bc5 6.Be2 h5 7.h3 Qd4 8.Rf1',
  result: '1-0',
  pgn: `1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. d3 Bc5 6. Be2 h5 7. h3 Qd4 8. Rf1 Qd6 9. Nc3 Qh2 10. Bf3 Nh7 11. Ne2 g5 12. Ng3 h4 13. Nh5 Be6 14. Bd2 O-O-O 15. Qe2 Kb8 16. Bc3 Bd4 17. Bxd4 Rxd4 18. c3 Rd7 19. e5 Bd5 20. d4 g4 21. Bxg4 Re7 22. f3 f6 23. O-O-O fxe5 24. Rh1 exd4 25. Qxe7 Qxg2 26. Nf4 Qf2 27. Rd2 Qg3 28. Nxd5 cxd5 29. cxd4 1-0`,

  summary: 'Stafford Gambiti’nin en bilinen savunucusu IM Eric Rosen (2377), 22 Ekim 2024’teki Titled Tuesday’de GM Anton Demchenko’ya (2602) karşı kendi gambitini oynadı ve kaybetti. Beyaz 5.d3 Bc5 6.Be2 h5 sonrası **7.h3** oynadı; bu, Erenburg – Rosen ve Kamsky – Pranav maçlarında Siyahın saldırısını başlatan yapıdır. Fark 8. hamlede geldi: 7...Qd4 sonrası Demchenko kısa rok yapmadı, **8.Rf1!** ile f2’yi kale ile korudu ve şahını merkezde bıraktı. Böylece ...Ng4 fedası için hedef (g1’deki şah) ortadan kalktı. Rosen veziriyle **9...Qh2** oynayıp h2 piyonunu aldı, ama vezir orada hapsoldu: f1 kalesi g1 ve h1’i, f3 fili g2’yi, g2 piyonu h3’ü tutuyordu. Siyah şah kanadında ...g5-g4 ile vezire yol açmaya çalışırken Beyaz yavaş yavaş merkezde ilerledi (19.e5, 20.d4) ve 23.O-O-O sonrası **24.Rh1!** ile veziri doğrudan hedef aldı. Rosen veziri kurtarmak yerine 24...exd4 oynadı; 25.Qxe7 ile Beyaz bir kale kazandı ve birkaç hamle sonra Siyah teslim oldu. Motor oyun boyunca Beyazı +2 ile +3 arasında üstün gördü; kesin kazanç Siyahın 22...f6? hatasıyla geldi.',
  intro: 'Bu maç, Siyahın kazandığı maçlarda gördüğünüz **7.h3 Qd4** yapısının doğru savunmasını gösterir. Erenburg – Rosen’de Beyaz 8.O-O oynadı ve 8...Ng4! ile h-hattı açıldı. Burada Beyaz **8.Rf1!** ile f2’yi kale ile korur: şah e1’de kalır ve ...Ng4 fedasının hedefi kalmaz. Siyahın veziri h2’ye girer ama orada sıkışır; Beyaz merkezde e5 ve d4 ile alan kazanır, uzun rok yapar ve h-hattını kendi kalesiyle alır. Tahta Beyazın tarafından gösterilir; alıştırmalarda Beyazın hamlelerini bulursunuz.',
  plans: {
    white: { title: 'Beyazın planı', points: [
      '7...Qd4 sonrası **kısa rok yapmamak**: 8.Rf1 ile f2’yi korumak, şahı merkezde bırakmak ve ...Ng4 fedasını anlamsız kılmak.',
      'Vezir h2’ye girerse onun çıkış karelerini kapatmak: f1 kalesi g1 ve h1’i, f3 fili g2’yi tutar.',
      'Merkezde **e5 ve d4** ile alan kazanmak; Siyahın taşlarını (h7 atı, e6 fili) pasif bırakmak.',
      '**Uzun rok** ve ardından Rh1 ile h-hattında vezire saldırmak.',
      'Siyah taş verip kurtulmaya çalışınca materyali sadeleştirmek ve fazla kaleyle kazanmak.',
    ] },
    black: { title: 'Siyahın planı', points: [
      'Fil c5 ve vezir d4 ile f2’ye baskı; ...h5 ile ...Ng4 fedasını hazırlamak.',
      'Beyaz kısa rok yapmayınca vezirle h2’ye girmek ve şah kanadında piyonları ilerletmek (…g5, …h4, …g4).',
      'Uzun rok yapıp d-hattında kaleyle baskı kurmak.',
      '...g4 ile g-hattını açıp vezire yol bulmak; ama Beyazın taşları buna izin vermedi.',
    ] },
  },
  critical: [
    { move: '8w', title: '8.Rf1! kısa rok yerine kale', text: 'Vezir d4’te, fil c5’te f2’ye bakıyor. 8.Rf1 f2’yi korur ve şahı e1’de bırakır. Motor: 8.Rf1 +1.96, 8.O-O +1.85. Bu konumda kısa rok da hemen kaybettirmez, ama Erenburg – Rosen’deki 8...Ng4 9.hxg4 hxg4 yapısına girer; Rf1 ile Beyaz bu riski hiç almaz.' },
    { move: '9b', title: '9...Qh2 vezir içeri giriyor', text: 'Rosen h2 piyonunu alır. Vezir aktif görünür ama kaçış kareleri azdır: g1 ve h1’i f1 kalesi, g3’ü f2 piyonu tutar; 10.Bf3 sonrası g2 de korunur. Motor: 9...Qh2 +2.06; 9...Bd4 +1.72.' },
    { move: '14w', title: '14.Bd2 kaçan fırsat: Ng7+', text: 'h5’teki at 14.Ng7+! ile şah çekip e6 filini alabilirdi (14...Kf8 15.Nxe6+ fxe6): Beyaz fil çiftini alır ve Siyahın piyon yapısı bozulur. Motor: 14.Ng7+ +3.55; 14.Bd2 +2.15.' },
    { move: '20w', title: '20.d4 merkezi kapatmak', text: 'Beyaz e5 ve d4 piyonlarıyla merkezi alır; Siyahın d5 fili ve h7 atı pasif kalır. Motor: 20.d4 +2.96 (en iyisi); 20.Bxd5 +2.09.' },
    { move: '22b', title: '22...f6? merkezi açmak', text: 'Siyah e5 piyonuna saldırır ama e-hattı ve h-hattı birlikte açılır. Motor: 22...f6 +5.39; 22...b5 +3.55. 23.O-O-O sonrası Beyazın kaleleri d1 ve h1’e gelir.' },
    { move: '24w', title: '24.Rh1! vezire saldırı', text: 'Kale f1’den h1’e geçer ve h2’deki vezire saldırır. Vezir g2’yi alarak kaçabilir, ama bu sırada e7’deki kale düşer. Motor: 24.Rh1 +5.61; 24.c4 +5.05.' },
  ],
  lessons: [
    '7.h3 Qd4 yapısında **kısa rok yapmadan** f2’yi korumak (8.Rf1) ...Ng4 fedasının hedefini ortadan kaldırır.',
    'Rakip vezir h2 gibi bir köşeye girdiğinde önce çıkış karelerini sayın: f1 kalesi, f3 fili ve f2 piyonu birlikte bir kafes kurar.',
    'Siyah şah kanadında piyonlarını ilerletirken Beyaz merkezde (e5, d4) alan kazanmalıdır.',
    'Uzun rok, şah kanadında bir saldırıya karşı şahı güvenliğe alır ve kaleleri d- ve h-hatlarına getirir.',
    'Taş fazlası ya da kalite kazancı gelince materyali sadeleştirin: 28.Nxd5 ve 29.cxd4 ile Siyahın son taşları değişti.',
  ],
  qa: [
    { q: '8.Rf1 neden 8.O-O’dan iyi?', a: 'Motor ikisini yakın görür (+1.96 ve +1.85), ama 8.O-O sonrası 8...Ng4 9.hxg4 hxg4 ile h-hattı açılır ve Beyaz 10.g3 Rh3 11.Kg2 gibi kesin hamleler bulmak zorunda kalır. 8.Rf1 sonrası şah g1’de olmadığı için h-hattı fedası bir şey getirmez.' },
    { q: 'Siyahın h2’deki veziri neden tehlikeli değildi?', a: 'Vezirin saldırabileceği bir hedef yoktu: g2 piyonu f3 filiyle korunuyordu, şah e1’de ve sonra c1’deydi. Üstelik vezirin kaçış kareleri (g1, h1, g3) kapalıydı; Beyaz isterse g3 ile kafesi tamamlayabilirdi (motorun 16., 18. ve 19. hamlede önerdiği fikir).' },
    { q: 'Beyaz neden vezri hemen yakalamadı?', a: 'Vezir kaçamıyordu, yani acele gerek yoktu. Beyaz önce gelişimini bitirdi, merkezi aldı ve uzun rok yaptı; sonra 24.Rh1 ile vezire saldırdı.' },
    { q: '24...exd4 yerine Siyah ne yapabilirdi?', a: 'Motor 24...Qxh1 25.Rxh1 ile veziri kale karşılığında vermeyi önerir (+5.63). Siyah her durumda kayıptadır; 24...exd4 25.Qxe7 ise bir kaleyi doğrudan bıraktı.' },
    { q: 'Bu maç Erenburg – Rosen ile nasıl karşılaştırılır?', a: 'İki maçta da Beyaz 7.h3 oynadı ve Siyah 7...Qd4 ile cevap verdi. Erenburg 8.O-O oynadı ve 14 hamlede mat oldu; Demchenko 8.Rf1 oynadı ve kazandı. Tek bir hamle, ...Ng4 fedasının işe yarayıp yaramayacağını belirledi.' },
  ],
  notes: {
    ...staffordAcilis,
    '5w': {
      text: '5.d3: Beyaz e4’ü korur ve c1 filine yol açar.',
      amac: 'Merkezi sağlamlaştırmak; ...Nxe4’ü önlemek.',
      neden: 'Motorun en iyisi (+1.76). 5.Qe2 de oynanabilir (+1.49).',
      diger: [
        { move: '5.Qe2', text: 'e4’ü vezirle korumak (+1.49).' },
        { move: '5.Nc3', text: 'Erenburg – Rosen maçındaki düzen.' },
      ],
    },
    '5b': {
      text: '5...Bc5: fil f2’ye bakan çapraza gelir.',
      amac: 'f2’ye baskı; ...Qd4 ve ...Ng4 ile birleştirmek.',
      neden: 'Stafford’un ana hamlesi (+1.74). Motor 5...Qe7’yi biraz daha iyi görür (+1.63).',
      diger: [
        { move: '5...Qe7', text: '6.Be2 Be6 7.Nc3 O-O-O (+1.63).' },
        { move: '5...Be6', text: 'Sakin gelişim (+1.72).' },
      ],
    },
    '6w': {
      text: '6.Be2: fil gelişir ve g4 karesini kontrol eder.',
      amac: '...Ng4’e karşı hazırlık ve kısa roka zemin.',
      neden: 'Motorun en iyisi (+1.72).',
      diger: [
        { move: '6.Qf3', text: 'f2’yi ve e4’ü vezirle desteklemek (+1.38).' },
      ],
    },
    '6b': {
      text: '6...h5: h-piyonu ilerler.',
      amac: '...Ng4 fedasını hazırlamak; Beyaz h3 oynarsa piyonu kaldıraç olarak kullanmak.',
      neden: 'Rosen’in bilinen düzeni (+2.29). Motor 6...Ng4’ü önerir (7.Bxg4 Qh4 8.Qf3 Qxg4, +1.64).',
      diger: [
        { move: '6...Ng4', text: '7.Bxg4 Qh4 8.Qf3 Qxg4 9.Qxg4 (+1.64).' },
        { move: '6...a5', text: 'Vezir kanadında alan (+1.97).' },
      ],
    },
    '7w': {
      text: '7.h3: Beyaz ...Ng4’ü engellemek ister.',
      amac: 'g4 karesini kontrol etmek.',
      neden: 'Riskli ama burada kaybettirmez (+2.01), çünkü 5.d3 oynandı ve Beyazın merkezi sağlam. Motor 7.c3’ü biraz daha iyi bulur (+2.21; Praggnanandhaa – Kvaløy’daki fikir).',
      diger: [
        { move: '7.c3', text: 'd4’ü hazırlamak (+2.21).' },
      ],
    },
    '7b': {
      text: '7...Qd4: vezir f2’ye (fil ile birlikte) ve e4’e saldırır.',
      amac: '...Qxf2+ tehdidi; Beyazı f2’yi savunmaya zorlamak.',
      neden: 'Motorun en iyisi (+1.85). Erenburg – Rosen’de de aynı hamle oynandı.',
      diger: [
        { move: '7...Bd7', text: 'Yavaş gelişim (+2.03).' },
      ],
    },
    '8w': {
      text: '8.Rf1!: kale f2’yi korur; şah e1’de kalır.',
      amac: '...Qxf2+ tehdidini kaldırmak ve şahı h-hattından uzak tutmak.',
      neden: 'Motorun en iyisi (+1.96). 8.O-O (+1.85) sonrası 8...Ng4 9.hxg4 hxg4 10.g3 Rh3 11.Kg2 ile Beyaz kesin hamleler bulmak zorundadır.',
      diger: [
        { move: '8.O-O', text: '8...Ng4 9.hxg4 hxg4 10.g3 Rh3 11.Kg2 (+2.78, ama keskin).' },
        { move: '8.c3?', text: 'Vezri kovar ama f2’yi unutur: 8...Qxf2+ 9.Kd2 Nxe4+ 10.dxe4 Bg4 ile Siyah kazanır (−4.35).' },
      ],
    },
    '8b': {
      text: '8...Qd6: vezir geri çekilir ve h2’ye bakar.',
      amac: '...Qh2 ile h2 piyonunu almak; ya da ...Be6 ve uzun rok.',
      neden: 'Motorun en iyisi (+1.84).',
      diger: [
        { move: '8...Bb6', text: '9.Nd2 Be6 10.Nf3 (+2.04).' },
      ],
    },
    '9w': {
      text: '9.Nc3: at gelişir.',
      amac: 'Gelişimi sürdürmek; e4’ü korumak.',
      neden: 'Motor 9.Qd2’yi biraz daha iyi bulur (+1.84); 9.Nc3 sonrası Siyah h2’yi alabilir (+1.71).',
      diger: [
        { move: '9.Qd2', text: '9...Be6 10.Qg5 Qf8 (+1.84).' },
        { move: '9.Rh1', text: 'h2’yi korumak için kaleyi geri getirmek (+1.67).' },
      ],
    },
    '9b': {
      text: '9...Qh2: vezir h2 piyonunu alır.',
      amac: 'Piyonu geri almak ve g2’ye saldırmak.',
      neden: 'Aktif görünür ama vezir sıkışır (+2.06). Motor 9...Bd4’ü önerir (+1.72).',
      diger: [
        { move: '9...Bd4', text: '10.Bd2 Qh2 11.Bf3 Qe5 (+1.72).' },
        { move: '9...a6', text: 'Bekleme hamlesi (+1.90).' },
      ],
    },
    '10w': {
      text: '10.Bf3: fil g2’yi korur.',
      amac: '...Qxg2’yi önlemek ve vezri h2’de hapsetmek.',
      neden: 'Motorun en iyisi (+2.25). Artık vezirin g1, h1 (f1 kalesi), g2 (fil) ve g3 (f2 piyonu) kareleri kapalı.',
      diger: [
        { move: '10.d4', text: '10...Bb4 11.Bf3 c5 (+1.96).' },
      ],
    },
    '10b': {
      text: '10...Nh7: at g5’e gitmeye hazırlanır.',
      amac: '...Ng5 ile f3 filine saldırmak ve g2’yi zayıflatmak.',
      neden: 'Motor 10...Qe5 ile vezri geri getirmeyi önerir (+2.15); 10...Nh7 sonrası vezir h2’de kalır (+2.32).',
      diger: [
        { move: '10...Qe5', text: 'Vezir geri döner: 11.Ne2 Be7 (+2.15).' },
        { move: '10...Be6', text: '11.Ne2 Bd6 12.d4 (+2.21).' },
      ],
    },
    '11w': {
      text: '11.Ne2: at g3’e yönelir.',
      amac: 'Ng3 ile vezirin etrafını kapatmak; f5 ve h5 karelerine gitmek.',
      neden: 'İyi bir hamle (+2.39). Motor 11.d4’ü biraz daha iyi bulur (+2.50).',
      diger: [
        { move: '11.d4', text: '11...Be7 12.g3 Qxh3 13.Rh1 (+2.50).' },
      ],
    },
    '11b': {
      text: '11...g5: piyon g4’e hazırlanır.',
      amac: '...g4 ile f3 filini kovmak ve g2’yi zayıflatmak.',
      neden: 'Motor sevmez (+3.00). 11...Qd6 ile vezri geri getirmek daha iyiydi (+2.37).',
      diger: [
        { move: '11...Qd6', text: '12.d4 Bb6 13.Qd3 (+2.37).' },
      ],
    },
    '12w': {
      text: '12.Ng3: at vezirin yanına gelir.',
      amac: 'Nf5 ya da Nh5 ile ilerlemek; g3 karesinden vezire baskı.',
      neden: 'Motor 12.d4’ü önerir (+2.94); 12.Ng3 sonrası 12...h4 ile at yeniden yer değiştirmek zorunda kalır (+2.18).',
      diger: [
        { move: '12.d4', text: '12...Be7 13.Qd3 Qd6 14.Bxh5 (+2.94).' },
        { move: '12.Qd2', text: '12...a5 13.a3 (+2.58).' },
      ],
    },
    '12b': {
      text: '12...h4: piyon ata saldırır.',
      amac: 'Atı g3’ten kovmak ve vezire g3 karesini açmak.',
      neden: 'Motorun en iyisi (+2.13). 12...Bb4+? 13.Bd2 h4 14.Bxb4 ile Beyaz taş kazanır (+4.00).',
      diger: [
        { move: '12...Bb4+?', text: '13.Bd2 h4 14.Bxb4 hxg3 (+4.00).' },
      ],
    },
    '13w': {
      text: '13.Nh5: at h5’e gider.',
      amac: 'Atı aktif tutmak; g7 ve f6 karelerine bakmak.',
      neden: 'Motorun en iyisi (+2.21).',
      diger: [
        { move: '13.Ne2', text: '13...Be6 14.d4 O-O-O (+2.10).' },
      ],
    },
    '13b': {
      text: '13...Be6?: fil gelişir ama g7 karesindeki şahı unutur.',
      amac: 'Uzun roka hazırlık.',
      neden: '14.Ng7+ ile şah çeken at fili alabilir (+3.45). 13...Qe5 daha iyiydi (+2.15).',
      diger: [
        { move: '13...Qe5', text: 'Vezir geri döner: 14.c3 Qe7 (+2.15).' },
        { move: '13...Be7', text: '14.Be3 Qd6 (+2.26).' },
      ],
    },
    '14w': {
      text: '14.Bd2: fil gelişir ve uzun roka hazırlanır.',
      amac: 'Gelişimi tamamlamak.',
      neden: 'Fırsat kaçtı: 14.Ng7+! Kf8 15.Nxe6+ fxe6 ile Beyaz fil çiftini alır (+3.55). 14.Bd2 +2.04.',
      diger: [
        { move: '14.Ng7+!', text: '14...Kf8 15.Nxe6+ fxe6 16.c3 (+3.55).' },
        { move: '14.Be3', text: '14...Bxe3 15.fxe3 O-O-O (+2.24).' },
      ],
    },
    '14b': {
      text: '14...O-O-O: Siyah uzun rok yapar.',
      amac: 'Şahı güvenliğe almak ve d-hattını açmak.',
      neden: 'Motorun en iyisi (+2.05).',
      diger: [
        { move: '14...Rg8', text: '15.Bc3 O-O-O (+2.12).' },
      ],
    },
    '15w': {
      text: '15.Qe2: vezir gelişir ve uzun roka hazırlanır.',
      amac: 'O-O-O için d1’i boşaltmak.',
      neden: 'Motor 15.Bc3’ü önerir (+2.12); 15.Qe2 de iyidir (+1.74).',
      diger: [
        { move: '15.Bc3', text: '15...Rhg8 16.Qe2 Qd6 17.e5 (+2.12).' },
      ],
    },
    '15b': {
      text: '15...Kb8: şah b8’e gider.',
      amac: 'a7’yi korumak ve c7 karesini serbest bırakmak.',
      neden: 'Motor 15...Qd6’yı önerir (+1.80); 15...Kb8 vezri h2’de bırakır (+2.32).',
      diger: [
        { move: '15...Qd6', text: 'Vezir geri döner: 16.Bg4 Kb8 (+1.80).' },
        { move: '15...Qe5', text: '16.c3 Bd6 (+1.91).' },
      ],
    },
    '16w': {
      text: '16.Bc3: fil uzun çapraza gelir.',
      amac: 'e5 ve h8’e bakmak; Siyahın d4 karesini kontrol etmek.',
      neden: 'Motor 16.g3!’ü önerir (+3.24): kafesi kapatır ve h4 piyonunu değiştirmeye zorlar. 16.Bc3 +2.64.',
      diger: [
        { move: '16.g3', text: '16...Nf6 17.Nxf6 hxg3 18.O-O-O (+3.24).' },
      ],
    },
    '16b': {
      text: '16...Bd4: Siyah fil değişimi önerir.',
      amac: 'c3 filini değiştirmek.',
      neden: 'Motor sevmez (+3.78). 16...g4 17.hxg4 Ng5 ile Siyah aktif kalırdı (+2.66).',
      diger: [
        { move: '16...g4', text: '17.hxg4 Ng5 18.Bxh8 Rxh8 (+2.66).' },
        { move: '16...Rhg8', text: '17.g3 hxg3 18.fxg3 (+2.73).' },
      ],
    },
    '17w': {
      text: '17.Bxd4: Beyaz fili değişir.',
      amac: 'Siyahın aktif filini kaldırmak.',
      neden: 'Motorun en iyisi (+3.91). 17.g3 Bxc3+ 18.bxc3 ise Beyazın piyon yapısını bozar (+2.36).',
      diger: [
        { move: '17.g3', text: '17...Bxc3+ 18.bxc3 hxg3 (+2.36).' },
      ],
    },
    '17b': {
      text: '17...Rxd4: kale geri alır ve d4’te durur.',
      amac: 'Kaleyi aktif tutmak; e4’e baskı.',
      neden: 'Motorun en iyisi (+3.87). 17...g4? 18.Bxh8 gxf3 19.Qxf3 ile Beyaz kalite önde (+5.01).',
      diger: [
        { move: '17...g4?', text: '18.Bxh8 gxf3 19.Qxf3 Rxh8 (+5.01).' },
      ],
    },
    '18w': {
      text: '18.c3: piyon kaleyi kovar.',
      amac: 'Kaleyi d4’ten uzaklaştırmak ve d4 ilerlemesini hazırlamak.',
      neden: 'Motor yine 18.g3’ü önerir (+3.87); 18.c3 sonrası Siyahın kalesi geri döner (+2.02).',
      diger: [
        { move: '18.g3', text: '18...g4 19.Bxg4 Bxg4 20.hxg4 (+3.87).' },
      ],
    },
    '18b': {
      text: '18...Rd7: kale d-hattında kalır.',
      amac: 'd-hattını tutmak ve 7. yatayı korumak.',
      neden: 'Motor 18...Rdd8’i önerir (+1.92); 18...Rd7 +2.99.',
      diger: [
        { move: '18...Rdd8', text: '19.g3 hxg3 20.Nxg3 g4 (+1.92).' },
        { move: '18...Ra4', text: '19.g3 Nf6 (+2.91).' },
      ],
    },
    '19w': {
      text: '19.e5: piyon merkezde alan kazanır.',
      amac: 'Siyahın taşlarını (h7 atı, e6 fili) kısıtlamak; d4 ilerlemesini hazırlamak.',
      neden: 'Motor 19.g3’ü önerir (+3.07); 19.e5 +1.79.',
      diger: [
        { move: '19.g3', text: '19...g4 20.Bxg4 Rdd8 21.O-O-O (+3.07).' },
        { move: '19.d4', text: '19...Qd6 20.Ng7 c5 (+1.79).' },
      ],
    },
    '19b': {
      text: '19...Bd5: fil f3 filine karşı çıkar.',
      amac: 'Beyazın filini değiştirmek ve g2’yi zayıflatmak.',
      neden: 'Motor 19...Nf8’i önerir (+1.34); 19...Bd5 sonrası Beyaz 20.d4 ile merkezi kapatır (+2.98).',
      diger: [
        { move: '19...Nf8', text: '20.O-O-O Ng6 21.Nf6 (+1.34).' },
        { move: '19...f6', text: '20.d4 fxe5 21.O-O-O (+1.40).' },
      ],
    },
    '20w': {
      text: '20.d4: piyon merkezi kapatır.',
      amac: 'd5 filini sabitlemek ve e5 piyonunu desteklemek.',
      neden: 'Motorun en iyisi (+2.96). 20.Bxd5 Rxd5 Siyahın kalesini aktif yapar (+2.09).',
      diger: [
        { move: '20.Bxd5', text: '20...Rxd5 21.f4 gxf4 (+2.09).' },
      ],
    },
    '20b': {
      text: '20...g4?: piyon f3 filine saldırır.',
      amac: 'g-hattını açmak ve vezire yol bulmak.',
      neden: 'Motor: +4.27. 20...Nf8 ile atı oyuna getirmek daha iyiydi (+2.97).',
      diger: [
        { move: '20...Nf8', text: '21.O-O-O Rxh5 22.Bxh5 Ne6 (+2.97).' },
        { move: '20...Bxf3', text: '21.Qxf3 Nf8 22.O-O-O (+3.91).' },
      ],
    },
    '21w': {
      text: '21.Bxg4: fil piyonu alır.',
      amac: 'Bir piyon kazanmak ve d7 kalesine bakmak.',
      neden: 'Motor 21.hxg4’ü biraz daha iyi bulur (+4.27); 21.Bxg4 de güçlüdür (+3.30).',
      diger: [
        { move: '21.hxg4', text: '21...Bxf3 22.Qxf3 Rdd8 (+4.27).' },
      ],
    },
    '21b': {
      text: '21...Re7: kale e-hattına geçer.',
      amac: 'e5 piyonuna baskı ve ...f6 hazırlığı.',
      neden: 'Motor 21...Rdd8’i önerir (+3.39); 21...Re7 +4.18.',
      diger: [
        { move: '21...Rdd8', text: '22.O-O-O Qxg2 23.Rg1 (+3.39).' },
        { move: '21...f5', text: '22.Bxf5 Rf7 (+3.65).' },
      ],
    },
    '22w': {
      text: '22.f3: piyon e4 ve g4 karelerini korur.',
      amac: 'Merkezi ve g4 filini desteklemek.',
      neden: 'Motor 22.O-O-O’yu önerir (+3.92); 22.f3 +3.53.',
      diger: [
        { move: '22.O-O-O', text: '22...Nf8 23.f4 Rxh5 (+3.92).' },
      ],
    },
    '22b': {
      text: '22...f6?: piyon e5’e saldırır.',
      amac: 'Merkezi açmak.',
      neden: 'Hata: e-hattı ve h-hattı birlikte açılır (+5.39). 22...b5 ile bekleme daha iyiydi (+3.55).',
      diger: [
        { move: '22...b5', text: '23.Qf2 Bc4 24.O-O-O (+3.55).' },
        { move: '22...f5', text: '23.Bxf5 Bf7 (+3.59).' },
      ],
    },
    '23w': {
      text: '23.O-O-O!: Beyaz uzun rok yapar.',
      amac: 'Şahı güvenliğe almak, d1 kalesini oyuna katmak ve f1 kalesini h1’e serbest bırakmak.',
      neden: 'Motorun en iyisi (+5.32). 23.Kd2 (+3.88) daha yavaş.',
      diger: [
        { move: '23.Kd2', text: '23...Rd8 24.Rh1 Qxe5 (+3.88).' },
        { move: '23.f4', text: '23...Qxg2 24.Qxg2 Bxg2 (+3.28).' },
      ],
    },
    '23b': {
      text: '23...fxe5: Siyah merkez piyonunu alır.',
      amac: 'e-hattını açmak ve d4’e baskı.',
      neden: 'Motor eşdeğer bulur (+5.37). 23...f5 de aynı değerde (+5.34).',
      diger: [
        { move: '23...f5', text: '24.Rh1 Qxh1 25.Rxh1 fxg4 (+5.34).' },
      ],
    },
    '24w': {
      text: '24.Rh1!: kale h-hattında vezire saldırır.',
      amac: 'Vezri yakalamak ya da kaleyle değiştirmeye zorlamak.',
      neden: 'Motorun en iyisi (+5.61). Vezir g2’yi alarak kaçabilir, ama bu sırada e7 kalesi açıkta kalır.',
      diger: [
        { move: '24.c4', text: '24...e4 25.cxd5 cxd5 (+5.05).' },
      ],
    },
    '24b': {
      text: '24...exd4: Siyah veziri kurtarmaz, piyon alır.',
      amac: 'c3 ve d-hattına baskı.',
      neden: 'Motor 24...Qxh1 25.Rxh1 ile veziri kaleye vermeyi önerir (+5.63). 24...exd4 25.Qxe7 ile kale gider (+6.17).',
      diger: [
        { move: '24...Qxh1', text: '25.Rxh1 Bxa2 26.dxe5 (+5.63).' },
        { move: '24...Nf6', text: '25.Rxh2 Nxh5 (+5.63).' },
      ],
    },
    '25w': {
      text: '25.Qxe7: vezir e7 kalesini alır.',
      amac: 'Bir kale kazanmak.',
      neden: 'Motorun en iyisi (+6.00). 25.Qf2? Qd6 ise üstünlüğün çoğunu bırakır (+1.67).',
      diger: [
        { move: '25.Qf2?', text: '25...Qd6 26.Qxd4 (+1.67).' },
      ],
    },
    '25b': {
      text: '25...Qxg2: vezir g2’yi alarak kafesten çıkar.',
      amac: 'Veziri kurtarmak ve f3’e baskı.',
      neden: 'Motor 25...Qd6’yı önerir (+6.10); 25...Qxg2 +7.48.',
      diger: [
        { move: '25...Qd6', text: '26.Qg7 Qf8 27.Qxf8+ (+6.10).' },
      ],
    },
    '26w': {
      text: '26.Nf4: at vezire ve d5 filine saldırır.',
      amac: 'Vezri kovmak ve d5 filini almak.',
      neden: 'İyi bir hamle (+7.01). Motor 26.Rhe1’i biraz daha iyi bulur (+7.88).',
      diger: [
        { move: '26.Rhe1', text: '26...a5 27.Rd2 Qxf3 (+7.88).' },
      ],
    },
    '26b': {
      text: '26...Qf2: vezir e2 ve d2 karelerine bakar.',
      amac: 'Beyazın kalelerine baskı.',
      neden: 'Motorun en iyisi (+6.89).',
      diger: [
        { move: '26...Qg3', text: '27.Rxd4 a6 (+7.08).' },
      ],
    },
    '27w': {
      text: '27.Rd2: kale vezirden kaçar.',
      amac: 'Kaleyi korumak.',
      neden: 'Motor 27.Rxd4’ü önerir (+7.75); 27.Rd2 +5.64.',
      diger: [
        { move: '27.Rxd4', text: '27...a5 28.Nxd5 cxd5 (+7.75).' },
        { move: '27.Nxd5', text: '27...cxd5 28.Rxd4 (+7.61).' },
      ],
    },
    '27b': {
      text: '27...Qg3: vezir g-hattında kalır.',
      amac: 'g4 filine ve f4 atına baskı.',
      neden: 'Motor 27...Qe3’ü önerir (+5.77); 27...Qg3 +7.37.',
      diger: [
        { move: '27...Qe3', text: '28.Qg7 Rg8 29.Qxd4 (+5.77).' },
      ],
    },
    '28w': {
      text: '28.Nxd5: at fili alır.',
      amac: 'Siyahın son aktif taşını değiştirmek.',
      neden: 'İyi bir hamle (+6.47). Motor 28.Rxd4’ü biraz daha iyi bulur (+7.34).',
      diger: [
        { move: '28.Rxd4', text: '28...a6 29.Nxd5 cxd5 (+7.34).' },
      ],
    },
    '28b': {
      text: '28...cxd5: Siyah geri alır.',
      amac: 'Materyali dengelemek.',
      neden: 'Motorun en iyisi (+6.78).',
      diger: [
        { move: '28...a5', text: '29.Qg7 Re8 (+7.39).' },
      ],
    },
    '29w': {
      text: '29.cxd4: Beyaz d4 piyonunu alır. **Siyah teslim oldu.**',
      amac: 'Materyali sadeleştirmek: Beyazın kalesi, fili ve veziri, Siyahın veziri, kalesi ve atına karşı.',
      neden: 'Beyaz bir kale önde (+6.06). Motor 29.Qg7’yi biraz daha iyi bulur (+6.79).',
      diger: [
        { move: '29.Qg7', text: '29...Re8 30.Qxh7 dxc3 (+6.79).' },
        { move: '29.Rxd4', text: '29...Qd6 30.Qxd6 cxd6 (+6.24).' },
      ],
    },
  },
  sources: [
    { title: 'The Week in Chess 1564 (Titled Tuesday maçları, PGN)', url: 'https://theweekinchess.com/html/twic1564.html' },
    { title: 'TWIC 1564 PGN kopyası (ChessData arşivi, GitHub)', url: 'https://github.com/rozim/ChessData/blob/master/Twic/twic1564.pgn' },
    { title: 'FIDE profili: Anton Demchenko (FIDE no. 4160258)', url: 'https://ratings.fide.com/profile/4160258' },
    { title: 'FIDE profili: Eric Rosen (FIDE no. 2032562)', url: 'https://ratings.fide.com/profile/2032562' },
  ],
  exercises: [
    { id: 'dmr-1', kind: 'tekrar', plan: false, title: 'Kaçan şah çekişi',
      source: 'Demchenko – Rosen, Titled Tuesday (çevrim içi yıldırım), 2024 (14. hamle)',
      fen: 'r3k2r/ppp2p1n/2p1b3/2b3pN/4P2p/3P1B1P/PPP2PPq/R1BQKR2 w Qkq - 2 14',
      prompt: 'Siyah 13...Be6 ile uzun roka hazırlanıyor. h5’teki at kenarda duruyor gibi. Oyunda 14.Bd2 oynandı; Beyazın daha güçlü bir hamlesi var mı?',
      hint: 'At şah çekerek e6’daki file ulaşabilir.',
      line: ['Ng7+'],
      explanation: '**14.Ng7+!** Kf8 15.Nxe6+ fxe6: Beyaz fil çiftini alır, Siyahın piyon yapısı bozulur ve e6 piyonu zayıf kalır. Motor: 14.Ng7+ +3.55; oyundaki 14.Bd2 +2.15; 14.Be3 +2.24.',
      link: 'Kenardaki bir at bile şah çekerek bir taşa ulaşabilir; her hamlede rakip şahına yapılabilecek şahları kontrol edin.' },
    { id: 'dmr-2', kind: 'tekrar', plan: false, title: 'Kafesi kapatmak',
      source: 'Demchenko – Rosen, Titled Tuesday (çevrim içi yıldırım), 2024 (18. hamle)',
      fen: '1k5r/ppp2p1n/2p1b3/6pN/3rP2p/3P1B1P/PPP1QPPq/R3KR2 w Q - 0 18',
      prompt: 'Fil değişiminden sonra Siyahın kalesi d4’te, veziri hâlâ h2’de. Oyunda 18.c3 ile kale kovuldu. Motorun bu konumda çok daha güçlü bulduğu hamle hangisi?',
      hint: 'Vezir h2’de; h4 piyonu ve g3 karesi onun için önemli. Bir piyon hamlesi ikisine birden dokunur.',
      line: ['g3'],
      explanation: '**18.g3!** h4 piyonuna saldırır ve h2’deki vezirin etrafını daraltır; sırada uzun rok ve kalelerin h-hattına gelmesi var. Motor çizgisi: 18...g4 19.Bxg4 Bxg4 20.hxg4 c5 21.O-O-O hxg3 22.Nxg3 ve Beyaz bir piyon fazlasıyla rahat üstün. Motor: 18.g3 +4.1; 18.e5 +1.8; oyundaki 18.c3 +1.7. Motor aynı fikri 16. ve 19. hamlelerde de önerdi.',
      link: 'Rakip vezir köşeye girdiğinde onu yakalamak için acele etmeyin, ama kaçış karelerini her fırsatta kapatın.' },
    { id: 'dmr-3', kind: 'transfer', plan: false, title: 'Aynı açılış, son vuruş',
      source: 'Perossa – Rosen, Titled Tuesday (çevrim içi yıldırım), 2026 (28. hamle)',
      fen: 'r4r2/ppp1k1pQ/2p1q3/2P5/6p1/2P1P3/1P6/3RKR2 w - - 3 28',
      prompt: 'Bu maç da 7.h3 Qd4 8.Rf1 Qd6 ile başladı ve Siyahın veziri yine h2’ye girdi. Şimdi Beyaz veziri h7’de, Siyah şahı e7’de. Beyaz nasıl kazanır?',
      hint: 'Şah çeken bir alış, Siyahı kalesiyle kapatmaya zorlar. Sonra d-hattındaki kale de devreye girer.',
      line: ['Qxg7+'],
      explanation: '**28.Qxg7+!** Rf7 29.Rxf7+ Qxf7 30.Rd7+! Kxd7 31.Qxf7+ ile Beyaz vezir kazanır. Oyunda da bu sıra oynandı ve Beyaz vezirle a8 kalesini de aldı. Motor: 28.Qxg7+ +5.4; 28.Qh4+ −0.4.',
      link: 'Demchenko – Rosen’deki gibi: Beyaz 8.Rf1 ile Siyahın erken saldırısını boşa çıkarınca oyunun sonunda kaleler ve vezir birlikte Siyah şahına döndü.' },
    { id: 'dmr-4', kind: 'transfer', plan: false, title: 'Tempo ile geri çekilmek',
      source: 'Mammadzada – Hungaski, Titled Tuesday (çevrim içi yıldırım), 2025 (25. hamle)',
      fen: 'r1b4r/p1p1kBp1/2q5/2p5/3PP1p1/R5P1/1BP3K1/3Q1R2 w - - 1 25',
      prompt: '7.h3 Qd4 sonrası bu kez Beyaz 8.O-O oynadı ve 8...Ng4 fedasıyla h-hattı açıldı. Beyaz yine de taş fazlasıyla savunmayı başardı. f7’deki fil saldırı altında; Beyaz ne oynamalı?',
      hint: 'Fil geri çekilirken c6’daki vezire saldırabilir ve uzun çaprazı kapatabilir.',
      line: ['Bd5'],
      explanation: '**25.Bd5!** fili kurtarır, vezire saldırır ve c6-h1 çaprazını kapatır. Motorun çizgisi: 25...Qh6 26.Rh1! Qxh1+ 27.Qxh1 Rxh1 28.Kxh1 ve Beyaz taş fazlasıyla oyunsonuna girer. Oyunda 25...Qh6 26.Rf7+ oynandı ve Beyaz kazandı. Motor: 25.Bd5 +4.8; 25.d5 +1.0; 25.Qd3 +0.4.',
      link: 'Demchenko – Rosen’de de h-hattını kontrol etmek için kale h1’e geldi. h-hattı açıksa Rh1 ile kendi kalenizi karşı koymak saldırıyı sona erdirir.' },
  ],
};
