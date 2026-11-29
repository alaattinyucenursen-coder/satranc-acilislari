// Stafford Gambiti modülü: Beyazın kazandığı üç maç (kronolojik sırayla) ve alıştırmaları.
// Maçlar The Week in Chess (TWIC) arşivinden alındı; üçü de çevrim içi yıldırım (Titled Tuesday) maçıdır.
import praggnanandhaaKvaloy from './games/praggnanandhaa-kvaloy-2023.js';
import demchenkoRosen from './games/demchenko-rosen-2024.js';
import kamskyRosen from './games/kamsky-rosen-2024.js';

export default {
  id: 'stafford-beyaz',
  name: 'Stafford Gambiti: Beyazın kazandığı maçlar',
  side: 'w',
  intro: '1.e4 e5 2.Nf3 Nf6 3.Nxe5 **Nc6** ile başlayan Stafford Gambiti’ni bu kez **Beyazın tarafından** çalışın: gambitin üç farklı yolla nasıl cezalandırıldığını gösteren üç maç. Siyahın kazandığı maçları gösteren modülün tamamlayıcısıdır. Beyazın fikirleri: **h3 oynamadan** 5.d3 ve 6.Be2 ile gelişmek, **c3 ve d4** ile c5’teki fili kovmak ve ...Ng4’ü hemen almamak (Praggnanandhaa – Kvaløy); 7.h3 Qd4 yapısında kısa rok yerine **8.Rf1** ile f2’yi korumak ve h2’ye giren veziri kafeste bırakmak (Demchenko – Rosen); ya da **4.Nf3** ile gambiti hiç kabul etmeyip sakin bir oyunsonu mücadelesine geçmek (Kamsky – Rosen). Maçların üçü de hızlı oyundur; notlarda motorun gösterdiği daha güçlü hamleler de yer alıyor. Tahta Beyazın tarafından gösterilir; alıştırmalarda Beyazın hamlelerini bulursunuz.',
  games: [praggnanandhaaKvaloy, demchenkoRosen, kamskyRosen],
};
