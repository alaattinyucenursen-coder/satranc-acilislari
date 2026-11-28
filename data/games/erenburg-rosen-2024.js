// Erenburg – Rosen, Dünya Yıldırım Şampiyonası, New York 2024. Kaynak: The Week in Chess (TWIC 1574).
import { staffordAcilis } from './stafford-ortak.js';

export default {
  id: 'erenburg-rosen-2024',
  theme: 'h-hattı tuzağı: ...Ng4 fedası ve h1’de mat',
  white: 'Sergey Erenburg', black: 'Eric Rosen',
  whiteShort: 'Erenburg', blackShort: 'Rosen',
  event: 'Dünya Yıldırım Şampiyonası (12. tur)', site: 'New York', year: 2024, eco: 'C42',
  variation: 'Stafford Gambiti, 5.Nc3 Bc5 6.Be2 h5 7.h3? Qd4',
  result: '0-1',
  pgn: `1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Nc3 Bc5 6. Be2 h5 7. h3 Qd4 8. O-O Ng4 9. hxg4 hxg4 10. g3 Qe5 11. Kg2 Bxf2 12. Rxf2 Qh5 13. Bf3 gxf3+ 14. Qxf3 Qh1# 0-1`,

  summary: 'Stafford Gambiti’ni internette tanıtan IM Eric Rosen, 30 Aralık 2024’te New York’taki Dünya Yıldırım Şampiyonası’nda GM Sergey Erenburg’u (2510) bu gambitin en ünlü tuzağıyla yalnızca **14 hamlede** mat etti. Beyaz açılışta doğru başladı (4.Nxc6, 5.Nc3), ama 6.Be2 ve özellikle **7.h3?** ile Siyahın en çok beklediği yapıya girdi: h3 piyonu, Siyahın h5 piyonu için bir **kaldıraç** oldu. 7...Qd4 ile f2’ye baskı kuran Rosen, Beyaz kısa rok yapınca **8...Ng4!** ile atını h3 piyonunun önüne bıraktı. **9.hxg4?** hxg4 sonrası h-hattı açıldı ve h8’deki kale doğrudan Beyaz şahına bakmaya başladı. 10.g3 (tek savunma) 10...Qe5 11.Kg2 sonrası Rosen **11...Bxf2!** ile bir fil daha verdi; 12.Rxf2 Qh5 ile vezir h-hattına geldi ve ...Qh2+ / ...Qh1+ tehditleri karşılanamaz hale geldi. 13.Bf3 gxf3+ sonrası **14.Qxf3??** h1 karesini savunmasız bıraktı ve **14...Qh1#** ile oyun bitti. Motora göre Beyaz açılıştan sonra +1.5 üstündü; 7.h3 ve 9.hxg4 kararları bu üstünlüğü önce dengeye, sonra kayba çevirdi. Maç, Stafford’un hem gücünü (hazırlıksız rakibe karşı hızlı saldırı) hem de zayıflığını (doğru savunmayla Siyah bir piyon geride kalır) gösteren en saf örnektir.',
  intro: '**Stafford Gambiti** (1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6), Petrov Savunması’nın içinden çıkan riskli bir yan yoldur. Siyah e5 piyonunu geri almak yerine bir piyon feda eder; 4.Nxc6 dxc6 sonrası c8 fili ve d8 veziri açılır, fil c5’e ve at g4’e gelerek **f2 karesine** baskı kurar. Bir başka tipik fikir **...h5**’tir: Beyaz ...Ng4’ü engellemek için h3 oynarsa, Siyah atını yine g4’e koyar ve hxg4 hxg4 ile **h-hattını** açar. Motor gambiti doğru bulmaz (+1.6), ama yanlış bir hamle oyunu birden Siyahın lehine çevirebilir. Bu maç, 5.Nc3 Bc5 6.Be2 h5 sonrası Beyazın sık yaptığı **7.h3?** hatasını ve bunun nasıl cezalandırıldığını gösteriyor. Doğrusu 7.d3 (Motor: +0.9) ve ...Ng4 gelirse Bxg4 hxg4 ile atı fil ile almaktır. Tahta Siyahın tarafından gösterilir; alıştırmalarda Siyahın hamlelerini bulursunuz.',
  plans: {
    white: { title: 'Beyazın planı', points: [
      '4.Nxc6 ile bir piyon fazlasını korumak ve Siyahın piyon yapısını bozmak; sonra sakin gelişim (d3, Be2, O-O) ile Siyahın saldırısını boşa çıkarmak.',
      'f2 karesini korumak: Siyahın c5 fili ve d4’e gelebilecek veziri f2’ye bakar. Doğru düzen d3, Be3 ya da Qe2’dir.',
      '**...Ng4 sıçramasına karşı h3 oynamamak** ya da en azından atı piyonla değil fil ile almak (Bxg4 hxg4). h3 piyonu, Siyahın h5 piyonu için hazır bir hedeftir.',
      'Şahı kısa roka götürmeden önce h-hattının açılıp açılmayacağına bakmak: 8.O-O yerine 8.Rf1 (Motor: −0.6) daha dayanıklıydı.',
      'Saldırı altında taşları geri vermek: 12.Kxf2 (−3.3) ve 13.Rf5 (−4.4) ile oyun sürebilirdi.',
    ] },
    black: { title: 'Siyahın planı', points: [
      'Piyon karşılığında **hızlı gelişim**: ...dxc6 ile açılan hatlarla fil c5’e, vezir d4’e gelir ve f2’ye birleşik baskı kurar.',
      '...h5 ile **h-piyonunu kaldıraç** olarak hazırlamak: Beyaz h3 oynarsa ...Ng4 artık “bedava” bir at değil, h-hattını açan bir fedadır.',
      'Beyaz kısa rok yaptıktan sonra 8...Ng4! ile h3’e meydan okumak; hxg4 hxg4 sonrası h8 kalesi oynamadan saldırıya katılır.',
      'Vezri e5 ve h5 üzerinden **h-hattına** getirmek; ...Qh2# ve ...Qh1# tehditleri ana amaçtır.',
      '11...Bxf2! ile şahın yanındaki son savunucuyu (f2 piyonu) kaldırmak ve g3 piyonunu zayıf bırakmak.',
      'Mat ağı kurulurken materyal saymamak: Siyah oyun boyunca bir at, bir fil ve bir piyon feda etti; karşılığında Beyaz şahı h1 karesini koruyamadı.',
    ] },
  },
  critical: [
    { move: '6w', title: '6.Be2?! f2’ye yeni bir baskı daveti', text: 'Doğal görünen bu gelişim hamlesi motorun gözünde Beyazın üstünlüğünü +1.6’dan +0.3’e düşürür. Sebep 6...Qd4!’tür: vezir f2’ye bakar ve 7.O-O Nxe4 ile piyonu geri alır. Motorun önerisi **6.h3** (+1.55): bu sırada h3, Siyahın ...Ng4 ve ...Qd4 fikirlerini önceden keser, çünkü Siyah henüz ...h5 oynamadı. Rosen ise 6...h5 ile kendi bildiği tuzağa yöneldi (+0.9).' },
    { move: '7w', title: '7.h3? kaldıraç hazır', text: 'Stafford’da en sık görülen hata. h3, ...Ng4’ü engellemez; tersine, Siyahın h5 piyonuna bir hedef verir. Motor: 7.d3 +0.86 (7...Ng4 8.Bxg4 hxg4 9.Qe2 ile Beyaz üstün), 7.h3 −0.56. 7...Qd4 sonrası hem f2 hem e4 saldırı altında; 8.d3?? Qxf2+ 9.Kd2 Be3# hemen mat olur.' },
    { move: '8b', title: '8...Ng4! at h3 piyonuna bırakılıyor', text: 'Beyaz kısa rok yaptı ve h3 piyonu şahın önünde. Rosen atını g4’e koyar: 9.hxg4 hxg4 sonrası h-hattı açılır ve ...Qe5-h5 ile vezir h-hattına gelir. Motor: ...Ng4 −1.39; sonraki en iyi ...Nxe4 +0.32. Beyazın en iyi savunması 9.Bxg4 hxg4 10.d3 (−1.6) idi; ama bu yapıda bile Siyahın saldırısı sürüyor.' },
    { move: '9w', title: '9.hxg4? h-hattını açmak', text: 'Atı piyonla almak h-hattını Siyahın h8 kalesine açar. 9...hxg4 sonrası tehdit ...Qe5 ve ...Qh2#’dir. Motor: 9.Bxg4 −1.60, 9.hxg4 −2.39. Fark küçük görünür ama hızlı oyunda h-hattına karşı savunmak çok daha zordur.' },
    { move: '11b', title: '11...Bxf2! son savunucuyu kaldırmak', text: 'Fil f2 piyonunu alır: 12.Kxf2 Rh2+ 13.Ke3 Qxg3+ ya da 12.Rxf2 Qh5 ile vezir h-hattına girer. Motor: ...Bxf2 −3.11; sonraki en iyi ...Rh3 +3.54. Yani tek kazandıran hamle budur; başka bir hamle Beyaza savunmayı tamamlama zamanı verirdi.' },
    { move: '14w', title: '14.Qxf3?? h1 karesini bırakmak', text: 'Vezir d1’den ayrılınca h1 karesini koruyan son taş da gider: **14...Qh1#**. Motor: 14.Rxf3 −4.95 ile Beyaz hâlâ oynayabilirdi (14...Qh2+ 15.Kf1 Bg4). Yıldırım oyununda bu tür “savunan taşı yerinden oynatma” hataları sık görülür.' },
  ],
  lessons: [
    'Stafford’da **...Ng4’e karşı h3** oynamak genellikle hatadır: Siyahın h5 piyonu h3’ü kaldıraç olarak kullanır ve at alınırsa h-hattı açılır.',
    'At g4’e gelirse onu **fil ile** almak (Bxg4 hxg4) h-hattını kapalı tutar; piyonla almak (hxg4 hxg4) h8 kalesine yol açar.',
    'f2 karesi Stafford’da Beyazın en zayıf noktasıdır: c5 fili, d4 veziri ve g4 atı aynı kareye bakar. d3 oynamadan önce ...Qxf2+ ve ...Be3# gibi matları kontrol etmek gerekir.',
    'Saldırıda h-hattı açıldığında vezir h-hattına (h5, h2, h1) gelir; şahın kaçış kareleri (f1, f2, g2) piyon ve taşlarla tutulursa mat çabuk gelir.',
    'Savunmada taşları geri vermek çoğu zaman tek çaredir: 12.Kxf2 ya da 13.Rf5 ile materyal iade edilseydi Beyaz oyunda kalırdı.',
    'Gambiti oynayan için ders: bu tuzaklar ancak rakip hata yaparsa işler; 7.d3 gibi sakin bir hamleye karşı Siyah bir piyon geride, objektif olarak daha kötü bir oyunda kalır.',
  ],
  qa: [
    { q: 'Stafford Gambiti’nde Siyah neden bir piyon veriyor?', a: '3...Nc6 4.Nxc6 dxc6 sonrası Siyahın c8 fili ve d8 veziri bir anda açılır; fil c5’e, vezir d4’e, at g4’e gelerek f2 karesine birleşik baskı kurar. Karşılığı tempo ve tuzaklardır. Motor ise bu karşılığı yetersiz bulur: 3...d6 sonrası +0.4 olan değerlendirme 3...Nc6 sonrası +1.6’ya çıkar.' },
    { q: '7.h3 neden hata? ...Ng4’ü engellemek için oynanmadı mı?', a: 'h3, ...Ng4’ü engellemez: Siyah atını yine de g4’e koyar ve hxg4 hxg4 ile h-hattını açar. Siyah ...h5 oynamadan önce h3 makul bir önleyici hamledir (6.h3 Motor: +1.55), ama ...h5 oynandıktan sonra h3 piyonu bir kaldıraç hedefine dönüşür (7.h3 Motor: −0.56).' },
    { q: '8...Ng4 sonrası Beyaz nasıl savunmalıydı?', a: 'En iyisi 9.Bxg4 hxg4 10.d3 (Motor: −1.6): fil atı alır ve h-hattı kapalı kalır. Beyaz yine kötü durumdadır, çünkü g4 piyonu h3’ü sıkıştırır ve vezir e5’ten h-hattına gelebilir, ama oyun devam eder. 9.hxg4 hxg4 sonrası h-hattı açılır (−2.4).' },
    { q: '11...Bxf2 olmadan Siyah kazanabilir miydi?', a: 'Motora göre hayır: 11...Rh3? 12.d4 Qh5 13.Rh1 sonrası Beyaz savunmayı tamamlar ve üstün olur (+3.5). Saldırıyı sürdürmenin tek yolu f2 piyonunu almak ve Beyaz şahını g3 piyonuyla yalnız bırakmaktı.' },
    { q: '14.Rxf3 oynansaydı ne olurdu?', a: '14.Rxf3 Qh2+ 15.Kf1 Bg4 sonrası Siyahın saldırısı sürer ve Siyah açık üstündür (Motor: −4.9), ama mat yoktur. 14.Qxf3?? ise h1 karesini koruyan veziri yerinden aldı ve tek hamlede mat oldu.' },
    { q: 'Bu maç bir yıldırım maçı; ders olarak ne kadar ciddiye alınmalı?', a: 'Dünya Yıldırım Şampiyonası’nda her oyuncuya hamle başına çok az zaman düşer. Bu yüzden maçtaki hatalar klasik oyunda daha az görülür. Ama Stafford tam da bu tür hızlı oyunlarda etkilidir: pozisyonu bilmeyen bir rakip 7.h3 ve 9.hxg4 gibi “doğal” hamleleri kolayca yapar. Asıl ders, hangi doğal hamlelerin tuzak olduğunu bilmektir.' },
  ],
  notes: {
    ...staffordAcilis,
    '5w': {
      text: '5.Nc3: Beyaz atını geliştirir ve e4 piyonunu korur.',
      amac: 'e4’ü ikinci kez korumak (…Nxe4 artık piyon kazanmaz) ve kısa roka hazırlanmak.',
      neden: 'Motorun en iyi hamleleri arasında (+1.4). 5.d3 (+1.7) daha sağlamdır, çünkü c1 filine yol açar ve e4’ü kalıcı olarak korur; 5.Nc3 sonrası d4 karesi Siyah vezire açık kalır.',
      diger: [
        { move: '5.d3', text: 'En sağlam yol: e4 korunur, c1 fili açılır (Motor: +1.7).' },
        { move: '5.e5', text: 'Atı kovmak: 5...Ne4 6.d3 Bc5! 7.dxe4?? Bxf2+ 8.Ke2 Bg4+ ile vezir gider (−4.6). Doğrusu 6.d4 (+1.9).' },
      ],
    },
    '5b': {
      text: '5...Bc5: fil f2 karesine bakan çapraza gelir.',
      amac: 'f2’ye baskı kurmak ve ...Ng4 ile birleştirmek. Fil ayrıca d4 karesini de kontrol eder.',
      neden: 'Stafford’un ana hamlesi. Motor 5...Be6 ve 5...Qe7’yi de eşdeğer görür (+1.6), ama 5...Bc5 en çok tuzak içeren düzendir.',
      diger: [
        { move: '5...Be6', text: 'Daha sakin bir gelişim (+1.6).' },
        { move: '5...Qe7', text: 'Vezri e-hattına koymak (+1.6).' },
      ],
    },
    '6w': {
      text: '6.Be2?!: fil gelişir ve kısa roka hazırlanır, ama f2’ye baskıya karşı bir şey yapmaz.',
      amac: 'g4 karesini kontrol etmek (…Ng4’e karşı) ve hızla rok yapmak.',
      neden: 'Doğal ama kesin değil: 6...Qd4! ile Siyah f2’ye ve e4’e aynı anda saldırır (Motor: +0.3). Motorun önerisi 6.h3 (+1.55): Siyah henüz ...h5 oynamadığı için bu h3 bir kaldıraç değil, iyi bir önleyici hamledir.',
      diger: [
        { move: '6.h3', text: '…Ng4 ve …Qd4 fikirlerini önceden keser (Motor: +1.55).' },
        { move: '6.Qe2', text: 'e4’ü korur ve f2’yi destekler (+1.1).' },
        { move: '6.Bc4?', text: '6...Ng4! ile f2’ye saldırı; Beyaz zor durumda (−1.1). Demin – Rosen maçındaki tema.' },
      ],
    },
    '6b': {
      text: '6...h5: Stafford’un tipik hamlesi. h-piyonu ilerleyerek g4 karesini destekler ve h-hattını hazırlar.',
      amac: '...Ng4 sonrası Bxg4 hxg4 ile h-hattını açabilmek; Beyaz h3 oynarsa h5 piyonu kaldıraç olur.',
      neden: 'Rosen’in bilinen düzeni. Motor 6...Qd4!’ü daha iyi bulur (7.O-O Nxe4 8.Bf3 Ng5, Motor: +0.28), ama 6...h5 de makul (+0.9) ve Beyaza 7.h3 gibi hata yapma fırsatı verir.',
      diger: [
        { move: '6...Qd4!', text: 'f2 ve e4’e çift saldırı; piyon geri alınır (Motor: +0.28).' },
        { move: '6...Be6', text: 'Daha yavaş (+1.5).' },
      ],
    },
    '7w': {
      text: '7.h3?: Beyaz ...Ng4’ü engellemek ister, ama h5 piyonuna bir hedef verir.',
      amac: 'g4 karesini kontrol etmek ve Siyah atını kenarda tutmak.',
      neden: 'Stafford’da en sık yapılan hata. Siyah atı yine g4’e koyar; h3xg4 h5xg4 sonrası h-hattı açılır. Motor: 7.h3 −0.56; 7.d3 +0.86. Ayrıca h3 sonrası Siyahın ...Qd4 hamlesi çok daha güçlüdür.',
      diger: [
        { move: '7.d3', text: 'e4’ü korur ve c1 filine yol açar; 7...Ng4 8.Bxg4 hxg4 9.Qe2 ile Beyaz üstün (Motor: +0.86).' },
        { move: '7.Rf1', text: 'f2’yi önceden korur (+0.73).' },
      ],
    },
    '7b': {
      text: '7...Qd4!: vezir merkeze gelir, f2’ye (fil ile birlikte) ve e4’e saldırır.',
      amac: '...Qxf2# tehdidi yaratmak ve Beyazı savunma hamleleri yapmaya zorlamak.',
      neden: 'Tek iyi hamle: 7...Qd4 −0.57; 7...Qd6 ya da 7...Be6 ise +1.6 civarı. Vezir d4’te hem f2 hem e4 hem de b2’ye bakar. Beyaz 8.d3?? oynarsa 8...Qxf2+ 9.Kd2 Be3# matı gelir.',
      diger: [
        { move: '7...Qd6', text: 'Daha yavaş; Beyaz d3 ve Be3 ile toparlanır (+1.6).' },
      ],
    },
    '8w': {
      text: '8.O-O: Beyaz şahını kısa roka götürür ve f2’yi kale ile korur.',
      amac: '...Qxf2+ tehdidini kaldırmak ve şahı güvenliğe almak.',
      neden: 'Doğal ama tehlikeli: şah, h3 piyonunun arkasına gider ve h-hattı açılırsa doğrudan hedef olur. Motor 8.Rf1’i biraz daha iyi bulur (−0.64; 8...Nxe4 9.Bf3 Nxc3 10.dxc3). 8.d3?? ise 8...Qxf2+ 9.Kd2 Be3# ile mat olur.',
      diger: [
        { move: '8.Rf1', text: 'f2’yi korur ama şah merkezde kalır; h-hattı açılsa bile şah g1’de değildir (−0.64).' },
        { move: '8.d3??', text: '8...Qxf2+ 9.Kd2 Be3# (mat).' },
      ],
    },
    '8b': {
      text: '8...Ng4!: at h3 piyonunun önüne bırakılır. Bu, Stafford’un en ünlü tuzaklarından biridir.',
      amac: 'Beyaz hxg4 oynarsa h5xg4 ile h-hattını açmak; ...Qe5 ve ...Qh2# tehditlerini hazırlamak. At alınmazsa ...Qxf2+ gelir.',
      neden: 'Motor: ...Ng4 −1.39; ...Nxe4 +0.32. At “bedava” görünür ama alındığında h8 kalesi oyuna girer. Beyazın en iyi savunması 9.Bxg4 hxg4 10.d3’tür.',
      diger: [
        { move: '8...Nxe4', text: 'Piyonu geri almak ama saldırıyı bırakmak: 9.Bf3 Ng3 10.Ne2 sonrası Beyaz biraz üstün (+0.3).' },
        { move: '8...Qe5', text: 'Daha yavaş; 9.d4 ile Beyaz merkezde toparlanır (+0.8).' },
      ],
    },
    '9w': {
      text: '9.hxg4?: Beyaz atı piyonla alır ve h-hattını açar.',
      amac: 'Bir taş kazanmak.',
      neden: 'Materyal kazanılır ama h-hattı açılır. Motor: 9.Bxg4 −1.60 (fil alır, h-hattı kapalı kalır), 9.hxg4 −2.39. Bu fark hızlı oyunda daha da büyür, çünkü h-hattına karşı savunma çok sayıda kesin hamle ister.',
      diger: [
        { move: '9.Bxg4', text: '9...hxg4 10.d3 Qd6 11.d4 ile Beyaz savunur (−1.6).' },
        { move: '9.Nb5', text: 'Vezri kovup savunma zamanı kazanmak (−1.65).' },
      ],
    },
    '9b': {
      text: '9...hxg4: h-hattı açılır; h8 kalesi artık h1’e kadar bakıyor.',
      amac: '...Qe5-h5 ile vezri h-hattına getirmek; g4 piyonu da f3 ve h3 karelerini kontrol eder.',
      neden: 'Tek doğru alış: 9...hxg4 −2.55; 9...Bxg4? ise h-hattını açmaz ve Beyaz bir taş fazla kalır (+4.1).',
      diger: [
        { move: '9...Bxg4?', text: 'h-hattı açılmaz; Beyaz 10.d3 ile taş fazlasıyla kalır (+4.1).' },
      ],
    },
    '10w': {
      text: '10.g3: Beyaz h2 karesini korumak için g-piyonunu ilerletir.',
      amac: '...Qh4 ve ...Qh2# tehditlerini önlemek; şaha g2 karesini açmak.',
      neden: 'Tek savunma: 10.g3 −2.60; 10.Bxg4? Qe5 −5.5; 10.Bf3? Qd6 −6.7. Ama g3 de f3 ve h3 karelerini zayıflatır.',
      diger: [
        { move: '10.Bxg4?', text: '10...Qe5 11.Bh5 Rxh5 12.Qxh5 Qxh5 ile Siyah vezir kazanır (−5.5).' },
        { move: '10.Bf3?', text: '10...Qd6 11.Re1 Qh2+ 12.Kf1 Rh3 ile saldırı belirleyici (−6.7).' },
      ],
    },
    '10b': {
      text: '10...Qe5: vezir h-hattına (h5) geçmeye hazırlanır.',
      amac: '...Qh5 ve ...Qh1# ya da ...Qh2#; ayrıca e4 ve g3 piyonlarına baskı.',
      neden: 'Tek doğru hamle: 10...Qe5 −3.14; 10...Rh3? +2.6. Tehdit 11.d4? Qh5 12.Bh6 Rxh6 13.dxc5 Qh2# ve 11.Bf3? Qxg3+ 12.Bg2 Qh2# gibi matlardır.',
      diger: [
        { move: '10...Rh3?', text: 'Kale tek başına; 11.Kg2 ile Beyaz savunur (+2.6).' },
      ],
    },
    '11w': {
      text: '11.Kg2: şah h-hattından uzaklaşmaz ama h1 karesini ve g3’ü korur.',
      amac: 'h1’i Rh1 için boşaltmak ve g3 piyonunu desteklemek.',
      neden: 'Tek savunma (−3.15): 11.d4? Qh5 −mat; 11.Bf3? Qxg3+ 12.Bg2 Qh2# hemen mat olur.',
      diger: [
        { move: '11.d4?', text: '11...Qh5 12.Bh6 Rxh6 13.dxc5 Qh2# (mat).' },
        { move: '11.Bf3?', text: '11...Qxg3+ 12.Bg2 Qh2# (mat).' },
      ],
    },
    '11b': {
      text: '11...Bxf2!: fil, şahın yanındaki son piyonu alır.',
      amac: 'g3 piyonunun desteğini kaldırmak ve ...Rh2+ ya da ...Qh5 ile şaha yeni hatlar açmak.',
      neden: 'Tek kazandıran hamle: ...Bxf2 −3.11; ...Rh3 +3.54; ...Rh2+? +3.84. Beyaz 12.Kxf2 oynarsa 12...Rh2+ 13.Ke3 Qxg3+ ile şah merkeze sürülür.',
      diger: [
        { move: '11...Rh3?', text: '12.d4 Qh5 13.Rh1 ile Beyaz savunur (+3.5).' },
        { move: '11...Rh2+?', text: '12.Kxh2 Qh5+ 13.Kg1 ile Beyaz kale fazlasıyla kurtulur (+3.8).' },
      ],
    },
    '12w': {
      text: '12.Rxf2: kale fili alır; ama artık f1 ve h1 kareleri korumasız.',
      amac: 'Taşı geri almak ve f2’yi kale ile tutmak.',
      neden: 'Motor 12.Kxf2’yi biraz daha iyi bulur (−3.34; 12...Rh2+ 13.Ke3 Qxg3+ 14.Bf3). 12.Re1?? ise 12...Qxg3+ 13.Kf1 Rh1# ile mat olur.',
      diger: [
        { move: '12.Kxf2', text: '12...Rh2+ 13.Ke3 Qxg3+ 14.Bf3 sonrası şah merkezde ama oyun sürer (−3.3).' },
        { move: '12.Re1??', text: '12...Qxg3+ 13.Kf1 Rh1# (mat).' },
      ],
    },
    '12b': {
      text: '12...Qh5!: vezir h-hattına girer; ...Qh2+ ve ...Qh1+ tehdit ediliyor.',
      amac: 'Vezir ve kaleyi h-hattında birleştirmek; Beyaz şahını h1 ve h2 karelerinden mat etmek.',
      neden: 'Tek kazandıran hamle: ...Qh5 −4.39; ...Rh3 +3.3; ...Qe6 +5.7. Beyazın en iyi cevabı 13.Rf5’tir (kaleyi geri verip vezri saptırmak).',
      diger: [
        { move: '12...Rh3?', text: '13.Rf4 g5 14.d3 ile Beyaz savunur (+3.3).' },
      ],
    },
    '13w': {
      text: '13.Bf3?: fil g4 piyonunu almak için kendini feda eder.',
      amac: 'g4 piyonunu kaldırıp şaha nefes açmak.',
      neden: 'Motor 13.Rf5’i önerir (−4.41; 13...Qh2+ 14.Kf1 Bxf5 15.exf5 Qxg3): kale vezri saptırır ve Beyaz bir süre daha dayanır. 13.Bf3 (−5.09) sonrası gxf3+ ile Beyaz yeni bir taş kaybeder.',
      diger: [
        { move: '13.Rf5', text: 'Kaleyi geri vermek; mat tehlikesi azalır (−4.4).' },
        { move: '13.Bxg4?', text: '13...Bxg4 14.Rf3 Qh2+ 15.Kf1 f5 ile saldırı sürer (−6.9).' },
      ],
    },
    '13b': {
      text: '13...gxf3+: piyon fili alır ve şah çeker.',
      amac: 'Beyazı yeniden almaya zorlamak; h1 karesini koruyan taşları saptırmak.',
      neden: 'En iyi hamle (−4.89). Başka hamleler (13...Rh6) Beyazın Kg1 ile kaçmasına izin verir ve değerlendirme sıfıra iner.',
      diger: [
        { move: '13...Rh6?', text: '14.Kg1 gxf3 15.Qxf3 ile Beyaz kurtulur (0.00).' },
      ],
    },
    '14w': {
      text: '14.Qxf3??: vezir d1’den ayrılır ve h1 karesi korumasız kalır.',
      amac: 'Piyonu vezirle almak ve f-hattını tutmak.',
      neden: 'Mat ile sonuçlanan hata. 14.Rxf3 (−4.95) zorunluydu: 14...Qh2+ 15.Kf1 Bg4 ile Siyah üstün ama mat yok. 14.Kf1 de 14...Qh1# ile mat olur.',
      diger: [
        { move: '14.Rxf3', text: '14...Qh2+ 15.Kf1 Bg4 16.d3 O-O-O sonrası Siyah açık üstün (−4.9) ama oyun sürer.' },
        { move: '14.Kf1??', text: '14...Qh1# (mat).' },
      ],
    },
    '14b': {
      text: '14...Qh1#: vezir h1’e girer; şahın kaçacağı kare yok. **Mat.**',
      amac: 'h-hattı açıldığından beri hedeflenen kare h1 idi.',
      neden: 'Vezir h1’de h8 kalesiyle korunur; şahın f1 karesi h1 veziri tarafından, g1 ve h2 kareleri de vezir ile kontrol edilir; f2 kendi kalesiyle dolu.',
      diger: [],
    },
  },
  sources: [
    { title: 'The Week in Chess 1574 (Dünya Hızlı ve Yıldırım Şampiyonası 2024 maçları, PGN)', url: 'https://theweekinchess.com/html/twic1574.html' },
    { title: 'FIDE profili: Eric Rosen (FIDE no. 2032562)', url: 'https://ratings.fide.com/profile/2032562' },
    { title: 'FIDE profili: Sergey Erenburg (FIDE no. 2805642)', url: 'https://ratings.fide.com/profile/2805642' },
    { title: 'Wikipedia: Petrov’s Defence', url: 'https://en.wikipedia.org/wiki/Petrov%27s_Defence' },
  ],
  exercises: [
    { id: 'ero-1', kind: 'tekrar', plan: false, title: 'h3 piyonuna at bırakmak',
      source: 'Erenburg – Rosen, Dünya Yıldırım Şampiyonası, New York 2024 (8. hamle)',
      fen: 'r1b1k2r/ppp2pp1/2p2n2/2b4p/3qP3/2N4P/PPPPBPP1/R1BQ1RK1 b kq - 2 8',
      prompt: 'Beyaz 7.h3 ve 8.O-O oynadı. Siyahın veziri d4’te f2’ye bakıyor, h5 piyonu hazır. Siyah saldırıyı nasıl sürdürür?',
      hint: 'Bir at, h3 piyonunun alabileceği bir kareye gidebilir. Alınırsa hangi hat açılır?',
      line: ['Ng4'],
      explanation: '**8...Ng4!** 9.hxg4 hxg4 ile h-hattı açılır; at alınmazsa ...Qxf2+ gelir. Oyunda 9.hxg4? hxg4 10.g3 Qe5 ile saldırı belirleyici oldu. Motor: ...Ng4 −1.4; sonraki en iyi ...Nxe4 +0.3.',
      link: 'Stafford’un ...h5 hamlesi, Beyaz h3 oynadığında bir kaldıraca dönüşür: at g4’e feda edilir ve h-hattı açılır.' },
    { id: 'ero-2', kind: 'tekrar', plan: false, title: 'Vezir h-hattına',
      source: 'Erenburg – Rosen, Dünya Yıldırım Şampiyonası, New York 2024 (12. hamle)',
      fen: 'r1b1k2r/ppp2pp1/2p5/4q3/4P1p1/2N3P1/PPPPBRK1/R1BQ4 b kq - 0 12',
      prompt: 'Siyah iki taş verdi; Beyaz şahı g2’de. h-hattı açık ve h8 kalesi şaha bakıyor. Mat ağını kuran hamle hangisi?',
      hint: 'Vezir h-hattındaki kaleye katılırsa h2 ve h1 kareleri hedef olur.',
      line: ['Qh5'],
      explanation: '**12...Qh5!** ...Qh2+ ve ...Qh1+ tehditleri. 13.Rf5 (en iyisi) Qh2+ 14.Kf1 Bxf5 15.exf5 Qxg3 ile Siyah kazanır; oyunda 13.Bf3 gxf3+ 14.Qxf3?? Qh1# oldu. Motor: ...Qh5 −4.4; ...Rh3 +3.3.',
      link: 'h-hattı açıldıktan sonra vezir ve kale aynı hatta birleşir; tek bir hamle bile gecikirse Beyaz savunmayı kurar.' },
    { id: 'ero-3', kind: 'transfer', plan: false, title: 'Aynı fedanın başka bir sırası',
      source: 'Manukian – Weishaeutel, Titled Tuesday (çevrim içi yıldırım), 2022 (10. hamle)',
      fen: 'r1b1k2r/ppp2pp1/2p2n2/2b4p/4P3/3P1BqP/PPPN1PP1/R1BQ1RK1 b kq - 6 10',
      prompt: 'Bu kez Beyaz 5.d3 oynadı ve filini f3’e getirdi; Siyahın veziri g3’te. Beyaz kısa rok yaptı ve h3 piyonu yerinde. Siyah için kazandıran hamle nedir?',
      hint: 'Rosen’in maçındaki gibi at, h3 piyonunun ve f3 filinin alabileceği bir kareye gider. Bu sefer h-hattı açıldığında kale h3’ü alabilir.',
      line: ['Ng4', 'Bxg4', 'hxg4'],
      explanation: '**10...Ng4!** 11.Bxg4 hxg4 sonrası h3 piyonu düşer: 12.Nb3 Rxh3! 13.Bf4 Qxf4 ve Siyah mat ağı kurar. Motor: ...Ng4 −11; sonraki en iyi ...Bxh3 −0.5. 11.Bxg4 sonrası ...hxg4 −13; ...Bxg4 yalnızca −1.0.',
      link: 'Erenburg – Rosen’deki gibi fil ile ya da piyonla alınsa da sonuç aynı: h5 piyonu g4’e gelir ve h-hattı açılır, h3 piyonu da kalenin hedefi olur.' },
    { id: 'ero-4', kind: 'transfer', plan: false, title: 'h-hattında son vuruş',
      source: 'Micic – Kochiev, Titled Tuesday (çevrim içi yıldırım), 2023 (15. hamle)',
      fen: 'r3k3/ppp2pp1/2p4r/7p/4P1B1/3PP2q/PPP5/RN1Q1RK1 b q - 0 15',
      prompt: 'Yine 5.d3 Bc5 6.Be2 h5 7.h3 hattı: Siyah h3’te fil feda etti ve vezir h3’e girdi. Beyazın fili g4’te h-hattını kapatıyor. Siyah iki hamlede nasıl mat eder?',
      hint: 'Önce şah çekerek şahı h1’e itin; sonra h-piyonu g4’ü alarak hattı açar.',
      line: ['Qg3+', 'Kh1', 'hxg4#'],
      explanation: '**15...Qg3+ 16.Kh1 hxg4#** — piyon g4’teki fili alırken h6 kalesinin h-hattını açar; vezir g1 ve g2’yi tutar. Motor: ...Qg3+ mat buluyor; ...hxg4 yalnızca −5.4.',
      link: 'Rosen’in maçında da mat h-hattından geldi: h-piyonu bir taşı alarak hattı açtı, vezir ve kale şahın kaçış karelerini kapattı.' },
  ],
};
