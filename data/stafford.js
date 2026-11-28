// Stafford Gambiti modülü: Siyahın kazandığı beş maç (kronolojik sırayla) ve alıştırmaları.
// Maçlar The Week in Chess (TWIC) arşivinden alındı; dördü hızlı/yıldırım, biri tahta başında oynanan hızlı eşitlik bozma maçı.
import deminRosen from './games/demin-rosen-2021.js';
import sethuramanVanForeest from './games/sethuraman-vanforeest-2021.js';
import kamskyPranav from './games/kamsky-pranav-2022.js';
import gabrielianCaruana from './games/gabrielian-caruana-2022.js';
import erenburgRosen from './games/erenburg-rosen-2024.js';

export default {
  id: 'stafford',
  name: 'Stafford Gambiti',
  side: 'b',
  intro: '1.e4 e5 2.Nf3 Nf6 3.Nxe5 **Nc6** ile başlayan Stafford Gambiti’ni, Siyahın kazandığı beş maçla çalışın. Siyah Petrov Savunması’nın içinde bir piyon feda eder; 4.Nxc6 dxc6 sonrası fil c5’e, vezir d4’e, at g4’e gelerek **f2 karesine** baskı kurar ve ...h5 ile h-hattını hazırlar. Motor gambiti doğru bulmaz (yaklaşık +1.6), bu yüzden maçlar Siyahın tuzaklarını olduğu kadar Beyazın doğru savunmasını da gösteriyor: **5.Bc4?** sonrası ...Ng4-e5 (Demin – Rosen), **Be3? Bxe3 fxe3** ve ...Qg3+ (Sethuraman – Van Foreest), **h3 piyonuna fil fedası** (Kamsky – Pranav), **Bxg4 hxg4 yapısında karşılıklı rok** (Gabrielian – Caruana) ve **7.h3? sonrası h-hattı tuzağı** (Erenburg – Rosen). Maçların çoğu hızlı oyundur; notlarda motorun gösterdiği doğru savunmalar da yer alıyor. Tahta Siyahın tarafından gösterilir; alıştırmalarda Siyahın hamlelerini bulursunuz.',
  games: [deminRosen, sethuramanVanForeest, kamskyPranav, gabrielianCaruana, erenburgRosen],
};
