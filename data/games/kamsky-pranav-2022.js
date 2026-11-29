// Kamsky – Pranav, Titled Tuesday (chess.com, çevrim içi yıldırım) 2022. Kaynak: The Week in Chess (TWIC 1422).
import { staffordAcilis } from './stafford-ortak.js';

export default {
  id: 'kamsky-pranav-2022',
  theme: '...Bxh3 fedası: kısa roka karşı vezir g3’te',
  white: 'Gata Kamsky', black: 'V. Pranav',
  whiteShort: 'Kamsky', blackShort: 'Pranav',
  event: 'Titled Tuesday (chess.com, çevrim içi yıldırım, 8. tur)', site: 'İnternet', year: 2022, eco: 'C42',
  variation: 'Stafford Gambiti, 5.d3 Bc5 6.Be2 h5 7.h3 Qd4 8.O-O Qe5',
  result: '0-1',
  pgn: `1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. d3 Bc5 6. Be2 h5 7. h3 Qd4 8. O-O Qe5 9. Nd2 Bxh3 10. Nf3 Qg3 11. Ne1 Ng4 12. Bxg4 hxg4 13. d4 Qh4 14. f4 g3 15. Rf3 Bg4 16. Kf1 Qh1+ 17. Ke2 Rh2 0-1`,

  summary: 'Eski dünya şampiyonluğu adayı GM Gata Kamsky, 1 Şubat 2022’deki Titled Tuesday turnuvasında genç Hintli IM V. Pranav’a karşı yalnızca 17 hamlede teslim oldu. Beyaz açılışta Stafford’a karşı en sağlam düzeni seçti (**5.d3**, 6.Be2) ve 8. hamleye kadar motorun gözünde +2 üstündü; bu hatta 7.h3 bile hata değildi. Kırılma noktası **9.Nd2?** oldu: at hem c1 filinin önünü kapattı hem de f3 karesinden uzak kaldı. Pranav hemen **9...Bxh3!** ile h3 piyonunu aldı; 10.gxh3? Qg3+ 11.Kh1 Qxh3+ ile mat ağı kurulacağı için fil alınamıyordu. Kamsky 10.Kh1 (tek savunma, 0.00 civarı) yerine **10.Nf3??** oynadı ve 10...Qg3! sonrası vezir g2’de mat tehdit etti; 11.Ne1 zorunluydu. 11...Ng4 12.Bxg4 hxg4 ile h-hattı açıldı, 13...Qh4 ile vezir h-hattına geçti ve 14.f4? g3 sonrası Beyaz şahının etrafı g3 piyonu, h-hattı ve h3 fili ile kuşatıldı. 16...Qh1+ 17.Ke2 Rh2 sonrası ...Rxg2+ tehdidi karşısında Kamsky terk etti. Bu maç, Stafford’a karşı “doğru açılışı” oynamanın yetmediğini, rok yapılmış şahın önündeki h3 piyonunun bir fil fedası için hedef olduğunu gösteriyor.',
  intro: '**5.d3**, Stafford Gambiti’ne karşı en güvenilir cevaplardan biridir: e4 piyonu kalıcı olarak korunur, c1 fili açılır ve Siyahın ...Nxe4 fikirleri ortadan kalkar. Siyah 5...Bc5 ile f2’ye bakar, ...h5 ile h-piyonunu ilerletir ve ...Qd4-e5 ile vezri şah kanadına yaklaştırır. Bu hatta Beyaz h3 oynayabilir, çünkü d3 sayesinde e4 korunur ve 8.O-O ile f2 savunulur (Motor: +2.1). Ama h3 piyonu artık Siyah filin de hedefidir: **...Bxh3** fedası gxh3 sonrası ...Qg3+ ve ...Qxh3 ile şahı açar. Bu fedanın işe yaraması için Beyazın atı f3’ü koruyamıyor olmalı ve fil c1’de kapalı kalmalıdır; 9.Nd2? tam olarak bunu yaptı. Tahta Siyahın tarafından gösterilir; alıştırmalarda Siyahın hamlelerini bulursunuz.',
  plans: {
    white: { title: 'Beyazın planı', points: [
      '5.d3 ve 6.Be2 ile sağlam gelişim; e4’ü korumak ve Siyahın tuzaklarına (…Nxe4, …Qd4) zemin bırakmamak.',
      'c3 ve d4 ile merkezde alan kazanmak; motor 7.c3’ü en iyi hamle olarak görür (+2.3).',
      '8.O-O sonrası **c3 ve Be3/Bf4** ile vezir kanadını geliştirmek; motor 9.c3’ü (+2.1) önerir. 9.Nd2? c1 filini kapattı ve f3 karesini zamanında korumadı.',
      'h3 piyonu saldırı altına girdiğinde onu almaya kalkmamak: 9...Bxh3 sonrası **10.Kh1** (0.00 civarı) ile şah g-hattından çekilir ve ...Qg3 fikri etkisini yitirir.',
      'Saldırı sırasında f-piyonunu ilerletmemek: 14.f4? g3 piyonunu g3’te sabitledi ve şahın kaçış karelerini kapattı (14.Bg5 −5.9).',
    ] },
    black: { title: 'Siyahın planı', points: [
      'Bir piyon karşılığında hızlı gelişim: fil c5, vezir d4-e5, h-piyonu h5.',
      'Vezri e5’ten g3’e (h2 ve g2’ye baskı) getirmek; Beyazın f2 piyonu fil ile bağlıdır, bu yüzden fxg3 çoğu zaman mümkün değildir.',
      'Rok yapılmış şahın önündeki **h3 piyonuna fil feda etmek**: gxh3 sonrası ...Qg3+ ve ...Qxh3 ile şah açılır.',
      '...Ng4 ve ...hxg4 ile h-hattını açmak; h8 kalesi oynamadan saldırıya katılır.',
      'g-piyonunu g3’e kadar ilerletip şahın kaçış karelerini (g2, f2) kontrol etmek; sonra ...Qh1+ ve ...Rh2 ile son darbeyi vurmak.',
    ] },
  },
  critical: [
    { move: '9w', title: '9.Nd2? f3 karesi ve c1 fili', text: 'Beyaz atını f3’e getirmek ister, ama bu sırada hem c1 filini kapatır hem de Siyaha bir tempo verir. Motor: 9.c3 +2.07, 9.Kh1 +2.02, 9.Nd2 −1.02. Siyah artık 9...Qg3! (−0.9) ya da oyundaki 9...Bxh3 ile şah kanadına saldırabilir. Önemli nokta: at f3’e gelene kadar h3 piyonu yalnızca g2 piyonuyla korunuyor ve g-piyonu alırsa g-hattı Siyah vezire açılıyor.' },
    { move: '9b', title: '9...Bxh3! fil h3 piyonuna', text: 'Fil alınamaz: 10.gxh3? Qg3+ 11.Kh1 Qxh3+ 12.Kg1 Rh6 ile Siyah mat ağı kurar (motor mat buluyor). Motor 9...Qg3’ü biraz daha iyi bulur (−0.9), 9...Bxh3 ise eşitliğe yakın (+0.1): Beyaz 10.Kh1! Bg4 11.c3 ile savunabilir. Ama fedanın asıl gücü, Beyazın tek doğru savunmayı bulmasını gerektirmesidir.' },
    { move: '10w', title: '10.Nf3?? vezire g3 karesini açmak', text: 'At f3’e gelir ve h2’yi korur gibi görünür, ama 10...Qg3! sonrası vezir g2’de mat tehdit eder (f2 piyonu c5 filine bağlı olduğu için fxg3 mümkün değil). Motor: 10.Kh1 +0.35, 10.d4 −1.46, 10.Nf3 −4.57. 11.Ne1 zorunlu oldu ve Beyazın taşları birinci yataya geri itildi.' },
    { move: '14w', title: '14.f4? piyonu g3’e davet etmek', text: 'Beyaz f-piyonunu ilerletip kalesini f3’e getirmek ister, ama 14...g3! piyonu g3’e yerleşir ve Beyaz şahının etrafında h2, f2 ve g2 karelerini kontrol eder. Motor: 14.Bg5 −5.92, 14.f4 −7.47. 15.Rf3 sonrası Siyahın 15...Bxg2! ile 8 hamlede matı vardı; oyundaki 15...Bg4 de kazandırıyor (−6.3).' },
    { move: '17b', title: '17...Rh2: g2’ye son baskı', text: 'Kale h-hattından ikinci yataya girer; ...Rxg2+ ve ...Qxg2 tehdit edilir. Motor 17...O-O-O’yu da eşit derecede güçlü bulur (−6.7). Kamsky burada terk etti: 18.Be3 Rxg2+ 19.Kd3 Rf2 sonrası Siyah bir taş fazla ve saldırı sürüyor (−6.0).' },
  ],
  lessons: [
    '5.d3 Stafford’a karşı sağlam bir yoldur, ama sağlam açılış tek başına yetmez: Beyaz şah kanadındaki zayıf noktaları (h3, g2, f2) her hamlede kontrol etmelidir.',
    'Rok yapılmış şahın önündeki **h3 piyonu** bir fil fedası için hedeftir: gxh3 sonrası g-hattı ve h3 karesi rakip vezire açılır.',
    'Fedayı kabul etmek zorunlu değildir: 10.Kh1! ile şah g-hattından çekilir ve fil h3’te asılı kalır; doğru savunma çoğu zaman materyali almak değil, tehdidi kaldırmaktır.',
    'f2 piyonu c5 filine bağlıyken g3 karesine gelen vezir alınamaz; bu bağlama Stafford’daki pek çok taktiğin temelidir.',
    'Saldırı altındaki şahın önünde piyon ilerletmek (14.f4) yeni kareler zayıflatır; rakip piyonu g3’e yerleşince şahın kaçış kareleri kapanır.',
    'Siyah için: saldırıda en hızlı yol her zaman en güvenli değildir; 15...Bxg2! mat yolunu, 15...Bg4 ise kazanan ama daha yavaş bir yolu seçti. İkisi de kazandırıyorsa güvenli olanı seçmek hızlı oyunda iyi bir alışkanlıktır.',
  ],
  qa: [
    { q: '5.Nc3 hattında 7.h3 hataydı, bu maçta neden değil?', a: '5.d3 hattında e4 piyonu d3 ile korunur ve 7...Qd4 8.O-O sonrası Siyahın ...Qxf2 ya da ...Nxe4 fikirleri yoktur (Motor: +2.1). Erenburg – Rosen maçında ise 5.Nc3 sonrası e4 yalnızca atla korunuyordu ve 7...Qd4 hem f2’ye hem e4’e baskı kurdu. Yani h3’ün iyi ya da kötü olması, Siyahın vezir ve atının ne kadar hızlı saldırabildiğine bağlıdır.' },
    { q: '9...Bxh3 sonrası 10.gxh3 oynansaydı ne olurdu?', a: '10...Qg3+ 11.Kh1 Qxh3+ 12.Kg1 Rh6 ve kale g6’ya geçerek şaha katılır; motor bu konumda mat buluyor. Beyazın f2 piyonu c5 filine bağlı olduğu için g3’teki vezir alınamaz.' },
    { q: '9...Bxh3’e karşı en iyi savunma neydi?', a: '10.Kh1! (Motor: +0.35): şah g-hattından çekilir; 10...Bg4 11.c3 Bxe2 12.Qxe2 sonrası denge. 10.gxh3 kaybeder, 10.Nf3 ise oyundaki gibi 10...Qg3! ile ağır bir saldırıya izin verir.' },
    { q: '10...Qg3 neden bu kadar güçlü?', a: 'Vezir g2’de mat tehdit eder (h3’teki fil g2’yi destekler). Beyaz fxg3 oynayamaz, çünkü f2 piyonu c5 filine bağlıdır ve g1’deki şah çekilmiş olur. Bu yüzden at e1’e çekilip g2’yi korumak zorunda kaldı ve Beyazın taşları birinci yatayda sıkıştı.' },
    { q: 'Kamsky gibi güçlü bir oyuncu neden bu kadar çabuk kaybetti?', a: 'Titled Tuesday çevrim içi bir yıldırım turnuvasıdır; oyuncuların düşünme süresi çok kısadır. Stafford hızlı oyunda tehlikelidir, çünkü doğal görünen hamleler (9.Nd2, 10.Nf3) taktiksel olarak kaybettirir. Motorun gösterdiği tek savunmaları (10.Kh1 gibi) birkaç saniyede bulmak zordur.' },
  ],
  notes: {
    ...staffordAcilis,
    '5w': {
      text: '5.d3: Beyaz e4 piyonunu kalıcı olarak korur ve c1 filine yol açar.',
      amac: 'Siyahın ...Nxe4 ve ...Qd4 fikirlerini ortadan kaldırmak; sakin gelişimle bir piyon fazlasını korumak.',
      neden: 'Motorun en iyi bulduğu hamle (+1.56). 5.Nc3 de iyidir (+1.5), ama e4 yalnızca atla korunur ve d4 karesi Siyah vezire açık kalır.',
      diger: [
        { move: '5.Nc3', text: 'Gelişim; e4’ü atla korur (Motor: +1.5).' },
        { move: '5.f3', text: 'e4’ü piyonla korur, …Ng4’ü engeller (+1.5).' },
      ],
    },
    '5b': {
      text: '5...Bc5: fil f2’ye bakan çapraza gelir.',
      amac: '…Ng4 ile f2’ye birleşik baskı; Beyaz dikkatsiz bir hamle yaparsa (6.Bg5?? gibi) taktik fırsatlar.',
      neden: 'Stafford’un ana düzeni. 6.Bg5?? Nxe4! 7.Bxd8 Bxf2+ 8.Ke2 Bg4# bu hattın en ünlü tuzağıdır. Motor 5...Qe7’yi biraz daha sağlam bulur (+1.6 / +1.7).',
      diger: [
        { move: '5...Qe7', text: 'Vezri e-hattına koymak (+1.6).' },
        { move: '5...Be6', text: 'Sakin gelişim (+1.6).' },
      ],
    },
    '6w': {
      text: '6.Be2: fil g4 karesini kontrol eder ve kısa roka hazırlanır.',
      amac: '…Ng4’e karşı g4’ü kontrol etmek; 6.Bg5?? tuzağından uzak durmak.',
      neden: 'Motorun en iyi hamlesi (+1.78). 6...Ng4 7.Bxg4 Qh4 8.Qf3 Qxg4 9.Qxg4 sonrası Beyaz vezirsiz bir oyunda piyon fazlasıyla kalır.',
      diger: [
        { move: '6.Bg5??', text: '6...Nxe4! 7.Bxd8 Bxf2+ 8.Ke2 Bg4# (mat). 7.dxe4 de 7...Bxf2+ 8.Ke2 Bg4+ ile vezir kaybettirir.' },
        { move: '6.h3', text: '…Ng4’ü önler (+1.5), ama 6...Nxe4!? 7.dxe4 Bxf2+ 8.Ke2 Qh4 ile oyun karışır.' },
      ],
    },
    '6b': {
      text: '6...h5: h-piyonu ilerler; g4 karesini destekler ve h-hattını hazırlar.',
      amac: '…Ng4 sonrası Bxg4 hxg4 ile h-hattını açabilmek.',
      neden: 'Stafford’un tipik hamlesi, ama bu konumda motor bunu küçük bir hata sayar (+2.27). 6...Ng4 7.Bxg4 Qh4 ile vezir değişimine gitmek daha dayanıklıdır (+1.77).',
      diger: [
        { move: '6...Ng4', text: '7.Bxg4 Qh4 8.Qf3 Qxg4 sonrası vezirler değişir (+1.77).' },
        { move: '6...h6', text: 'Daha sakin (+2.0).' },
      ],
    },
    '7w': {
      text: '7.h3: Beyaz …Ng4’ü önler. Bu hatta h3 hata değildir, çünkü e4 d3 ile korunmuştur.',
      amac: 'g4 karesini kontrol etmek ve şah kanadını sabitlemek.',
      neden: 'Motor 7.c3’ü daha iyi bulur (+2.31; merkezi d4 ile genişletmek), ama 7.h3 de iyidir (+1.82). Fark şu: h3 piyonu ileride bir fil fedası için hedef olabilir.',
      diger: [
        { move: '7.c3', text: 'd4’e hazırlık; Siyah vezrinin d4’e gelmesini önler (+2.31).' },
        { move: '7.Rf1', text: 'f2’yi önceden korur (+1.37).' },
      ],
    },
    '7b': {
      text: '7...Qd4: vezir merkeze gelir ve f2’ye (fil ile birlikte) bakar.',
      amac: '…Qxf2# tehdidi ile Beyazı savunmaya zorlamak.',
      neden: 'Motorun en iyi hamlesi (+1.92). Beyaz 8.O-O ya da 8.Rf1 ile kolayca savunur; 8.Be3?? ise 8...Qxb2 ile piyon ve tempo kaybettirir.',
      diger: [
        { move: '7...Qe7', text: 'Daha sakin (+2.06).' },
      ],
    },
    '8w': {
      text: '8.O-O: şah kısa roka gider ve f2 kale ile korunur.',
      amac: 'Tehdidi kaldırmak ve gelişimi tamamlamak.',
      neden: 'Motorun en iyi hamlesi (+2.08). Bu noktada Beyaz açıkça üstün: bir piyon fazla, gelişimi iyi ve şahı güvende.',
      diger: [
        { move: '8.Rf1', text: 'Şahı merkezde bırakır (+1.80).' },
        { move: '8.Be3?', text: '8...Qxb2 9.Nd2 Bxe3 10.fxe3 Qe5 ile piyon geri alınır (0.00).' },
      ],
    },
    '8b': {
      text: '8...Qe5: vezir şah kanadına doğru döner; g3 karesine ve e4’e bakar.',
      amac: '…Qg3 ve …Ng4 ile g2 ve h2’ye baskı kurmak.',
      neden: 'Motorun en iyi hamlesi (+1.91). 9.c3 Ng4 10.Bxg4 Bxg4 11.Qc2 ile Beyaz üstünlüğünü korur.',
      diger: [
        { move: '8...Qd6', text: 'Daha sakin (+2.12).' },
      ],
    },
    '9w': {
      text: '9.Nd2?: at f3’e doğru yola çıkar, ama c1 filinin önünü kapatır.',
      amac: 'Atı f3’e getirip h2 ve e5’i kontrol etmek.',
      neden: 'Oyunun kırılma noktası. Motor: 9.c3 +2.07, 9.Kh1 +2.02, 9.Nd2 −1.02. At f3’e gelene kadar bir tempo geçer ve Siyah …Qg3 ya da …Bxh3 ile saldırır.',
      diger: [
        { move: '9.c3', text: '…Qd4 karesini kapatır ve d4’e hazırlanır; 9...Ng4 10.Bxg4 Bxg4 11.Qc2 (+2.07).' },
        { move: '9.Kh1', text: 'Şahı g-hattından önceden çekmek (+2.02).' },
      ],
    },
    '9b': {
      text: '9...Bxh3!: fil h3 piyonunu alır. Alınırsa 10.gxh3 Qg3+ ile şah açılır.',
      amac: 'Beyaz şahının önündeki piyon örtüsünü kırmak; g-hattını ve h3 karesini vezire açmak.',
      neden: 'Motor 9...Qg3’ü biraz daha iyi bulur (−0.90; 10.Kh1 Bxf2 11.Nf3), 9...Bxh3 ise eşitliğe yakındır (+0.13) çünkü Beyazın 10.Kh1! savunması var. Ama 10.gxh3? Qg3+ 11.Kh1 Qxh3+ 12.Kg1 Rh6 ile Siyah mat ağı kurar.',
      diger: [
        { move: '9...Qg3', text: 'Önce vezir: 10.Kh1 Bxf2 11.Nf3 Bxh3 (−0.90).' },
        { move: '9...Bg4?', text: 'Sakin; 10.c3 Bxe2 11.Qxe2 ile Beyaz yine üstün (+2.66).' },
      ],
    },
    '10w': {
      text: '10.Nf3??: at f3’e gelir, ama vezire g3 karesini açık bırakır.',
      amac: 'Vezri e5’ten kovmak ve h2’yi korumak.',
      neden: 'Ağır hata. Motor: 10.Kh1 +0.35 (şah g-hattından çekilir; 10...Bg4 11.c3), 10.d4 −1.46, 10.Nf3 −4.57. 10...Qg3! sonrası g2 tehdit altında ve f2 piyonu fil ile bağlı olduğu için vezir alınamaz.',
      diger: [
        { move: '10.Kh1!', text: 'Tek iyi savunma: 10...Bg4 11.c3 Bxe2 12.Qxe2 (+0.35).' },
        { move: '10.gxh3?', text: '10...Qg3+ 11.Kh1 Qxh3+ 12.Kg1 Rh6 ile mat ağı.' },
        { move: '10.d4', text: '10...Bxd4 11.Nf3 Qg3 12.Ne1 Bb6 (−1.46).' },
      ],
    },
    '10b': {
      text: '10...Qg3!: vezir g3’e girer ve g2’de mat tehdit eder.',
      amac: '…Qxg2# tehdidi; f2 piyonu c5 filine bağlı olduğu için fxg3 yasal değil.',
      neden: 'Tek kazandıran hamle: 10...Qg3 −5.65; 10...Qd6 ya da 10...Qe7 ise Beyazın 11.gxh3 ile fili almasına izin verir (+3.4).',
      diger: [
        { move: '10...Qd6?', text: '11.d4 O-O-O 12.gxh3 ile Beyaz bir fil fazla (+3.4).' },
      ],
    },
    '11w': {
      text: '11.Ne1: at g2’yi korumak için geri döner. Başka savunma yok.',
      amac: '…Qxg2# tehdidini karşılamak.',
      neden: 'Zorunlu (−5.74). 11.a3?? Qxg2# ile hemen mat olur.',
      diger: [
        { move: '11.Nh4', text: '11...Ng4 12.Bxg4 hxg4 13.Be3 Qxh4 (−6.5).' },
      ],
    },
    '11b': {
      text: '11...Ng4: at saldırıya katılır ve h2’ye bakar.',
      amac: '…Qh2# tehdidi; Beyaz fil ile alırsa ...hxg4 ile h-hattı açılır.',
      neden: 'Motorun en iyi hamlesi (−5.96). Tehdit …Qh2#; Beyazın tek savunması atı almak.',
      diger: [
        { move: '11...Bd4', text: 'f2’ye baskıyı artırır ama Beyaz 12.c3 ile kurtulur (−1.03).' },
      ],
    },
    '12w': {
      text: '12.Bxg4: fil atı alır.',
      amac: '…Qh2# tehdidini kaldırmak.',
      neden: 'Zorunlu (−5.88). 12.a3?? Qh2# ve 12.Bf4? Qxf4 daha kötü.',
      diger: [
        { move: '12.Bf4?', text: '12...Qxf4 13.Bxg4 hxg4 ile Siyah taşı geri alır ve saldırır (motor mat buluyor).' },
      ],
    },
    '12b': {
      text: '12...hxg4: piyon geri alır ve h-hattı açılır.',
      amac: 'h8 kalesini h-hattında oyuna sokmak; g4 piyonu f3 ve h3 karelerini kontrol eder.',
      neden: 'En iyi hamle (−5.78). 12...Bxg4? h-hattını açmaz (−0.74); 12...Qxg4? vezir değişimine izin verir (0.00).',
      diger: [
        { move: '12...Bxg4?', text: '13.Qd2 ile Beyaz toparlanır (−0.74).' },
      ],
    },
    '13w': {
      text: '13.d4: Beyaz c5 filini kovar ve f2’nin bağını çözmek ister.',
      amac: 'Fili d4 ile kovmak; f-piyonunu serbest bırakmak.',
      neden: 'Motorun en iyi hamlesi (−5.85). Beyaz kötü durumda, ama 14.Bg5 gibi kesin hamlelerle direnebilir.',
      diger: [
        { move: '13.Be3', text: '13...Bxe3 14.fxe3 Qxe3+ 15.Rf2 g3 (−6.05).' },
      ],
    },
    '13b': {
      text: '13...Qh4: vezir h-hattına geçer; h-hattında vezir ve kale birleşir.',
      amac: '…Qh1# ya da …Qh2# tehditleri; fil c5’te kalarak f2’yi bağlamaya devam eder.',
      neden: 'Tek iyi hamle: 13...Qh4 −5.90; 13...Bxd4? +4.5 (14.Qxd4).',
      diger: [
        { move: '13...Bxd4?', text: '14.Qxd4 Qh4 15.Qe5+ ile Beyaz savunur (+4.5).' },
      ],
    },
    '14w': {
      text: '14.f4?: f-piyonu ilerler; Beyaz kalesini f3’e getirmek ister.',
      amac: 'Kaleyi f3 üzerinden savunmaya getirmek ve fili e-piyonuyla kovmak.',
      neden: 'Motor: 14.Bg5! −5.92 (14...Qxg5 15.Qd3 ile vezir g-hattına gelir), 14.f4 −7.47. f4 sonrası Siyah 14...g3! ile piyonu şahın önüne yerleştirir.',
      diger: [
        { move: '14.Bg5', text: 'Vezri saptırmak: 14...Qxg5 15.Qd3 O-O-O 16.Qe3 (−5.9).' },
        { move: '14.g3', text: '14...Qh5 15.f3 Bxf1 (−6.4).' },
      ],
    },
    '14b': {
      text: '14...g3!: piyon g3’e yerleşir; Beyaz şahının etrafındaki h2, f2 kareleri kontrol altına girer.',
      amac: '…Qh2# ve …Qh1# tehditleri; Beyaz şahı f2 karesini kullanamaz.',
      neden: 'Motorun en iyi hamlesi (−7.63).',
      diger: [
        { move: '14...O-O-O', text: 'Kaleyi d-hattına getirmek; daha yavaş (−4.69).' },
      ],
    },
    '15w': {
      text: '15.Rf3: kale g3 piyonuna saldırır ve f3’ten savunur.',
      amac: 'g3 piyonunu almak ve şaha yer açmak.',
      neden: 'Bu hamle 15...Bxg2! ile 8 hamlede matlık bir yolu açar. Motor 15.Nf3’ü (−8.40) önerir; durum zaten kayıp.',
      diger: [
        { move: '15.Nf3', text: '15...Qh5 16.Re1 Bg4 17.Kf1 Qh1+ (−8.4).' },
      ],
    },
    '15b': {
      text: '15...Bg4: fil kaleye saldırır ve d1 veziriyle birlikte f3 karesini sıkıştırır.',
      amac: 'Kaleyi f3’ten kovmak ve …Qh1# yolunu açmak.',
      neden: 'Kazandırıyor (−6.34), ama en hızlısı **15...Bxg2!** idi: 16.Rxg3 Bxd4+ 17.Re3 Qh2+ ile 8 hamlede mat (16.Kxg2?? Qh3+ 17.Kg1 Qh1#).',
      diger: [
        { move: '15...Bxg2!', text: 'Fil g2’yi alır; 16.Kxg2 Qh3+ 17.Kg1 Qh1# ya da 16.Rxg3 Bxd4+ ile mat ağı.' },
        { move: '15...Bxd4+', text: '16.Kf1 O-O-O 17.Ke2 (−7.6).' },
      ],
    },
    '16w': {
      text: '16.Kf1: şah e2’ye kaçmaya hazırlanır.',
      amac: '…Qh1# tehdidinden kaçmak.',
      neden: 'Tek hamle (−6.12). 16.Rxg3? Qxg3 ile Beyaz vezir ya da mat kaybeder.',
      diger: [
        { move: '16.Rxg3?', text: '16...Qxg3 17.c3 Bxd1 (motor mat buluyor).' },
      ],
    },
    '16b': {
      text: '16...Qh1+: vezir şah çeker ve şahı merkeze sürer.',
      amac: 'Şahı e2’ye zorlamak; ardından …Rh2 ile g2’ye baskı.',
      neden: 'Motorun en iyi hamlesi (−6.56). 16...O-O-O de eşdeğer.',
      diger: [
        { move: '16...O-O-O', text: 'Kaleyi d-hattına getirmek; aynı derecede güçlü (−6.56).' },
      ],
    },
    '17w': {
      text: '17.Ke2: tek yasal kaçış.',
      amac: 'Şahı h-hattından uzaklaştırmak.',
      neden: 'Zorunlu (−6.62).',
      diger: [],
    },
    '17b': {
      text: '17...Rh2: kale ikinci yataya girer; …Rxg2+ tehdit ediliyor. Beyaz terk etti.',
      amac: 'g2 piyonunu almak ve vezirle birlikte şahı merkezde kovalamak.',
      neden: 'Motor 17...O-O-O’yu biraz daha güçlü bulur (−6.66), 17...Rh2 de kesin kazandırıyor (−5.95): 18.Be3 Rxg2+ 19.Kd3 Rf2 20.Bxf2 gxf2 sonrası Siyah bir taş fazla ve f-piyonu vezir olmaya yakın.',
      diger: [
        { move: '17...O-O-O', text: 'Son taşı oyuna sokmak: 18.Be3 Bxd4 (−6.66).' },
      ],
    },
  },
  sources: [
    { title: 'The Week in Chess 1422 (Titled Tuesday, 1 Şubat 2022 maçları, PGN)', url: 'https://theweekinchess.com/html/twic1422.html' },
    { title: 'FIDE profili: Gata Kamsky (FIDE no. 2000024)', url: 'https://ratings.fide.com/profile/2000024' },
    { title: 'FIDE profili: V. Pranav (FIDE no. 25060783)', url: 'https://ratings.fide.com/profile/25060783' },
    { title: 'Wikipedia: Petrov’s Defence', url: 'https://en.wikipedia.org/wiki/Petrov%27s_Defence' },
  ],
  exercises: [
    { id: 'kpr-1', kind: 'tekrar', plan: false, title: 'Vezir h-hattına',
      source: 'Kamsky – Pranav, Titled Tuesday 2022 (13. hamle)',
      fen: 'r3k2r/ppp2pp1/2p5/2b5/3PP1p1/6qb/PPP2PP1/R1BQNRK1 b kq - 0 13',
      prompt: 'Siyah h3 piyonunu fil ile aldı, ...Ng4 ve ...hxg4 ile h-hattını açtı. Beyaz 13.d4 ile c5 filine saldırdı. Siyah fili mi kurtarmalı, yoksa başka bir şey mi yapmalı?',
      hint: 'Fil c5’te kalırsa f2 piyonu bağlı kalır. Vezir, h8 kalesinin açık hattına katılabilir mi?',
      line: ['Qh4', 'f4', 'g3'],
      explanation: '**13...Qh4!** Vezir h-hattına geçer ve ...Qh1# / ...Qh2# tehdit eder; fil c5’te f2’yi bağlamaya devam eder. Oyunda 14.f4 **14...g3!** ile piyon şahın önüne yerleşti. Motor: ...Qh4 −5.9; ...Qd6 +0.1; ...Bxd4? +4.5. 14.f4 sonrası ...g3 −7.6; ...Rd8 −6.0.',
      link: 'h-hattı açıldıktan sonra vezir ve kale aynı hatta birleşir; fili kurtarmak için harcanacak bir tempo, saldırının bütün hızını kaybettirirdi.' },
    { id: 'kpr-2', kind: 'tekrar', plan: false, title: 'g2’de mat tehdidi',
      source: 'Kamsky – Pranav, Titled Tuesday 2022 (10. hamle)',
      fen: 'r3k2r/ppp2pp1/2p2n2/2b1q2p/4P3/3P1N1b/PPP1BPP1/R1BQ1RK1 b kq - 1 10',
      prompt: 'Beyaz fili almak yerine 10.Nf3 ile veziri kovdu. Vezir nereye gitmeli?',
      hint: 'Vezir, f2 piyonunun alamayacağı bir kareye gidip h3 filiyle birlikte g2’ye bakabilir.',
      line: ['Qg3', 'Ne1', 'Ng4'],
      explanation: '**10...Qg3!** …Qxg2# tehdidi; f2 piyonu c5 filine bağlı olduğu için fxg3 yasal değil. 11.Ne1 (zorunlu) **11...Ng4!** ve …Qh2# tehdidi. Motor: ...Qg3 −5.7; ...Qd6 +3.4.',
      link: 'Bağlı f2 piyonu, g3 karesini Siyah vezire güvenli bir yer yaptı; Stafford’da c5 filinin f2’ye baskısı pek çok taktiğin temelidir.' },
    { id: 'kpr-3', kind: 'transfer', plan: false, title: 'Feda sonrası vezir şahı açıyor',
      source: 'Diaz Garcia – Weishaeutel, Titled Tuesday (çevrim içi yıldırım), 2023 (10. hamle)',
      fen: 'r3k2r/ppp2pp1/2p2n2/2b1q2p/4P3/3P3P/PPPNBP2/R1BQ1RK1 b kq - 0 10',
      prompt: 'Aynı açılış (5.d3 Bc5 6.Be2 h5 7.h3 Qd4 8.O-O Qe5 9.Nd2 Bxh3), ama bu kez Beyaz 10.gxh3 ile fili aldı. Siyah nasıl devam eder?',
      hint: 'f2 piyonu c5 filine bağlı. Vezir şah çekerek h3 piyonuna ulaşabilir.',
      line: ['Qg3+', 'Kh1', 'Qxh3+'],
      explanation: '**10...Qg3+! 11.Kh1 Qxh3+** ve 12.Kg1 sonrası …Rh6-g6 ya da …Ng4 ile saldırı belirleyici. Motor: ...Qg3+ −6.1; ...Qg5+ +0.6. 11.Kh1 sonrası ...Qxh3+ −6.7; ...Qh4 +0.6.',
      link: 'Pranav’ın 9...Bxh3 fedası tam olarak bu yüzden alınamıyordu: gxh3 sonrası vezir g3 ve h3 kareleri üzerinden şaha ulaşır.' },
    { id: 'kpr-4', kind: 'transfer', plan: false, title: 'Kalesiz kalan şaha g-hattı',
      source: 'Lhotsky – Steinbauer, Ceske Budejovice Açık Turnuvası 2021 (12. hamle)',
      fen: 'r3k2r/ppp2p2/2pq1p2/7p/4P3/3PP2P/PPP1B3/RN1Q2K1 b kq - 0 12',
      prompt: 'Tahta başında oynanan bir maç: 5.d3 Bc5 6.Be2 h5 7.h3 Qd4 8.O-O Qd6 9.Be3 Bxe3 10.fxe3 Bxh3 11.Rxf6 gxf6 12.gxh3. Beyaz kalite verdi ve fili aldı; şahının önünde piyon kalmadı. Siyah saldırıya nasıl başlar?',
      hint: 'Önce vezirle şah çekin, sonra açık g-hattını kaleyle kullanın.',
      line: ['Qg3+', 'Kf1', 'Rg8'],
      explanation: '**12...Qg3+ 13.Kf1 Rg8!** ve …Qg1+ / …Qh2 tehditleri; Siyah kesin kazanır. Motor: ...Qg3+ −7.7; ...Rg8+ 0.00. 13.Kf1 sonrası ...Rg8 −8.1; ...O-O-O −5.1.',
      link: 'Kamsky – Pranav’daki gibi h3’teki fil fedası şahın önündeki piyonları dağıttı; vezir g3’e girdi ve kale açılan hatta (burada g-hattı, Pranav’da h-hattı) katıldı.' },
  ],
};
