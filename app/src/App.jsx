import { useState, useEffect } from 'react';
import ContactForm from './ContactForm.jsx';

// SVGs for clean, zero-external-image illustration
function LogoEmblem({ className = 'w-7 h-7 text-amber-700' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14.5" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
      <path
        d="M16 6L18.5 13.5L26 16L18.5 18.5L16 26L13.5 18.5L6 16L13.5 13.5L16 6Z"
        fill="currentColor"
        className="opacity-20"
      />
      {/* North Compass Arrow & Coffee Bean Fusion */}
      <path
        d="M16 7L19 14.5L16 13L13 14.5L16 7Z"
        fill="currentColor"
      />
      <path
        d="M16 25L13 17.5L16 19L19 17.5L16 25Z"
        fill="currentColor"
        className="opacity-60"
      />
      <circle cx="16" cy="16" r="2.5" fill="currentColor" />
    </svg>
  );
}

function HeroCoffeeGraphic() {
  return (
    <div className="relative mx-auto flex items-center justify-center w-full max-w-md aspect-square select-none">
      {/* Background warm glowing circles */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-200/40 via-stone-200/50 to-orange-100/60 blur-2xl" />
      <div className="absolute w-72 h-72 rounded-full border border-amber-800/15 animate-pulse" />
      <div className="absolute w-84 h-84 rounded-full border border-dashed border-stone-300/80" />

      {/* Main SVG Coffee Scene */}
      <svg
        className="relative z-10 w-full max-w-[340px] drop-shadow-xl"
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle Saucer Shadow */}
        <ellipse cx="160" cy="256" rx="96" ry="14" fill="#291811" fillOpacity="0.12" />

        {/* Saucer / Plate */}
        <ellipse cx="160" cy="246" rx="104" ry="16" fill="#EDE4D8" stroke="#D3C3B1" strokeWidth="3" />
        <ellipse cx="160" cy="244" rx="88" ry="11" fill="#DFD2C2" />

        {/* Ceramic Mug Body */}
        <path
          d="M102 140H218C218 140 214 228 196 238C182 245 138 245 124 238C106 228 102 140 102 140Z"
          fill="#FBF8F3"
          stroke="#5C3826"
          strokeWidth="3.5"
        />

        {/* Cup Inner Rim & Liquid */}
        <ellipse cx="160" cy="140" rx="58" ry="16" fill="#422517" stroke="#5C3826" strokeWidth="3.5" />
        <ellipse cx="160" cy="142" rx="50" ry="12" fill="#2E180E" />

        {/* Coffee Crema Swirl */}
        <path
          d="M142 141C152 138 168 144 176 142"
          stroke="#C88E57"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <circle cx="165" cy="143" r="2.5" fill="#E8B47E" fillOpacity="0.8" />
        <circle cx="148" cy="144" r="1.5" fill="#E8B47E" fillOpacity="0.7" />

        {/* Cup Handle */}
        <path
          d="M214 154C236 156 244 172 243 192C241 210 226 218 206 218"
          stroke="#5C3826"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M214 162C228 164 234 174 233 190C232 202 222 208 208 210"
          stroke="#FBF8F3"
          strokeWidth="2.5"
        />

        {/* Cup Decorative Emblem */}
        <circle cx="160" cy="190" r="14" fill="#F4EEE5" stroke="#7A4B32" strokeWidth="1.5" />
        <path
          d="M160 181L162 186.5L168 189L162 191.5L160 197L158 191.5L152 189L158 186.5L160 181Z"
          fill="#7A4B32"
        />

        {/* Steam Waves with CSS Keyframe Animation */}
        <g className="animate-steam-1">
          <path
            d="M142 120C140 105 146 95 141 80C138 70 144 60 140 48"
            stroke="#9E7358"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 4"
          />
        </g>
        <g className="animate-steam-2">
          <path
            d="M160 115C163 100 156 88 161 74C165 62 158 50 162 36"
            stroke="#9E7358"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
        <g className="animate-steam-3">
          <path
            d="M178 120C180 108 174 98 180 84C184 72 178 62 182 48"
            stroke="#9E7358"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 4"
          />
        </g>

        {/* Scattered Coffee Beans on Saucer and Table */}
        {/* Bean 1 (Left Table) */}
        <g transform="translate(68, 244) rotate(-22)">
          <ellipse cx="10" cy="6" rx="9" ry="6" fill="#3B2215" />
          <path d="M4 6C8 4 12 8 16 6" stroke="#221109" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        {/* Bean 2 (Left Saucer) */}
        <g transform="translate(86, 234) rotate(35)">
          <ellipse cx="8" cy="5" rx="7.5" ry="5" fill="#4E2E1E" />
          <path d="M3 5C6 4 10 7 13 5" stroke="#2B160C" strokeWidth="1.2" strokeLinecap="round" />
        </g>
        {/* Bean 3 (Right Saucer) */}
        <g transform="translate(224, 238) rotate(48)">
          <ellipse cx="9" cy="6" rx="8" ry="5.5" fill="#3B2215" />
          <path d="M4 6C7 4 11 8 14 6" stroke="#221109" strokeWidth="1.4" strokeLinecap="round" />
        </g>
        {/* Bean 4 (Right Table) */}
        <g transform="translate(244, 248) rotate(-15)">
          <ellipse cx="8" cy="5" rx="7" ry="5" fill="#5A3522" />
          <path d="M3 5C6 3 10 6 13 5" stroke="#31190E" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

function V60Illustration() {
  return (
    <svg className="w-10 h-10 text-amber-800 shrink-0" viewBox="0 0 48 48" fill="none">
      <path d="M12 10H36L30 26C29 28.5 27 30 24 30C21 30 19 28.5 18 26L12 10Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M8 10H40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 32H32L36 42H12L16 32Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="currentColor" fillOpacity="0.08" />
      <path d="M24 30V32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="37" r="1.5" fill="currentColor" />
    </svg>
  );
}

function EspressoIllustration() {
  return (
    <svg className="w-10 h-10 text-amber-800 shrink-0" viewBox="0 0 48 48" fill="none">
      <path d="M10 18H34C34 18 33 32 29 36C26 39 18 39 15 36C11 32 10 18 10 18Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="currentColor" fillOpacity="0.08" />
      <ellipse cx="22" cy="18" rx="12" ry="3.5" stroke="currentColor" strokeWidth="2.5" />
      <path d="M34 22C38 23 40 26 39 29C38 32 35 33 32 33" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M7 39H37" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function BakeryIllustration() {
  return (
    <svg className="w-10 h-10 text-amber-800 shrink-0" viewBox="0 0 48 48" fill="none">
      <path d="M11 26C10 20 16 14 24 14C32 14 38 20 37 26C35 30 30 34 24 34C18 34 13 30 11 26Z" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.08" />
      <path d="M17 17C19 22 20 28 20 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 14V34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M31 17C29 22 28 28 28 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 27C10 33 16 38 24 38C32 38 38 33 41 27" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

// Menu Items with Explicit Sample Price Tags and Rich Context
const MENU_DATA = [
  // Kahveler & Klasikler
  {
    id: 1,
    category: 'espresso',
    name: 'Espresso (Tek / Çift)',
    desc: 'Tek kökenli taze çekirdekler, yoğun fındık ve bitter çikolata notaları, zengin altın krema.',
    price: '65 / 80 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Klasik',
  },
  {
    id: 2,
    category: 'espresso',
    name: 'Kuzey Americano',
    desc: 'Sıcak su ile uzatılmış dengeli çift shot espresso. Arzuya göre buzlu ve ferah sunulur.',
    price: '85 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Sıcak / Buzlu',
  },
  {
    id: 3,
    category: 'espresso',
    name: 'Flat White',
    desc: 'Çift shot ristretto üzerine ince ipeksi mikro süt köpüğü. Güçlü kahve ve dengeli tat.',
    price: '105 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Barista Seçimi',
  },
  {
    id: 4,
    category: 'espresso',
    name: 'Cortado',
    desc: 'Eşit oranda espresso ve kadifemsi ısıtılmış süt. Düşük asidite ve pürüzsüz içim.',
    price: '95 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Dengeli',
  },
  {
    id: 5,
    category: 'espresso',
    name: 'Caffè Latte',
    desc: 'Taze çekilmiş espresso, bol buharda işlenmiş süt ve hafif süt köpüğü tacı.',
    price: '100 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Yumuşak İçim',
  },
  {
    id: 6,
    category: 'espresso',
    name: 'Geleneksel Cappuccino',
    desc: 'Birebir oranlı espresso, süt ve kalın dokulu süt köpüğü; hafif kakao dokunuşuyla.',
    price: '100 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Klasik',
  },
  {
    id: 7,
    category: 'espresso',
    name: 'Kuzey Baharatlı Mocha',
    desc: '%70 eritilmiş Belçika bitter çikolatası, portakal kabuğu rendesi ve çift shot espresso.',
    price: '125 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'İmza Lezzet',
  },

  // Manuel Demlemeler
  {
    id: 8,
    category: 'brew',
    name: 'V60 Pour Over • Etiyopya Yirgacheffe',
    desc: 'Yıkanmış işlem. Yasemin, bergamot ve canlı narenciye notaları. Berrak, çiçeksi fincan.',
    price: '130 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Nitelikli Filtre',
  },
  {
    id: 9,
    category: 'brew',
    name: 'Aeropress • Kolombiya Huila',
    desc: 'Özel kağıt filtreli basınçlı demleme. Sütlü çikolata, karamel ve tatlı kırmızı elma notaları.',
    price: '125 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Dolgun Gövde',
  },
  {
    id: 10,
    category: 'brew',
    name: 'Chemex İki Kişilik Paylaşımlı',
    desc: 'Özel kalın filtre ile demlenen, berrak ve uzun sohbetlere eşlik eden iki kişilik sunum.',
    price: '220 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: '2 Kişilik',
  },
  {
    id: 11,
    category: 'brew',
    name: 'Kuzey Cold Brew (18 Saat)',
    desc: 'Özel harmanın 18 saat boyunca damla damla soğuk demlenmesi; düşük asidite, kadife gövde.',
    price: '115 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Soğuk Demleme',
  },
  {
    id: 12,
    category: 'brew',
    name: 'Japon Usulü Buzlu Demleme',
    desc: 'Sıcak V60 damlamalarının doğrudan buz küplerine temas ederek canlı aromaları kilitlediği demleme.',
    price: '125 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Ferahlatıcı',
  },

  // Fırından Tatlılar & Eşlikçiler
  {
    id: 13,
    category: 'bakery',
    name: 'Tereyağlı Ekşi Mayalı Kruvasan',
    desc: 'Üç günlük soğuk fermantasyon, gerçek tereyağı ile 27 kat katlanmış altın rengi gevreklik.',
    price: '95 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Her Sabah Taze',
  },
  {
    id: 14,
    category: 'bakery',
    name: 'Karamelize San Sebastián Cheesecake',
    desc: 'Dışı yüksek ateşte karamelize edilmiş, içi kremsi akışkan kıvamda geleneksel Bask keki.',
    price: '145 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Günün Favorisi',
  },
  {
    id: 15,
    category: 'bakery',
    name: 'Tarçınlı Havuçlu & Cevizli Kek',
    desc: 'Taze rendelenmiş havuç, kavrulmuş yerli ceviz ve vanilyalı hafif labne kreması.',
    price: '90 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Hafif & Baharatlı',
  },
  {
    id: 16,
    category: 'bakery',
    name: 'Vişneli Islak Çikolatalı Brownie',
    desc: 'Yoğun Belçika bitter çikolatası ve hafif mayhoş vişne taneleriyle fırınlanmış lezzet.',
    price: '115 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Glutensiz Reçete',
  },
  {
    id: 17,
    category: 'bakery',
    name: 'İtalyan Usulü Bademli Biscotti Çifti',
    desc: 'Espresso veya filtre kahveye batırarak yemek için iki kez fırınlanmış çıtır kurabiye ikilisi.',
    price: '65 ₺',
    sampleNote: 'Örnek Fiyat',
    badge: 'Kahve Eşlikçisi',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openStatus, setOpenStatus] = useState({
    isOpen: true,
    todayHours: '07:30 – 20:00',
    badgeText: 'Şu an Açık',
  });

  // Calculate live shop status according to current local time
  useEffect(() => {
    try {
      const now = new Date();
      const day = now.getDay(); // 0: Sun, 1: Mon, ..., 6: Sat
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      let openMin = 7 * 60 + 30; // 07:30
      let closeMin = 20 * 60; // 20:00
      let hoursString = '07:30 – 20:00';
      let nextOpen = '07:30';

      if (day === 6) {
        // Saturday
        openMin = 8 * 60 + 30;
        closeMin = 21 * 60;
        hoursString = '08:30 – 21:00';
        nextOpen = '08:30';
      } else if (day === 0) {
        // Sunday
        openMin = 9 * 60;
        closeMin = 20 * 60;
        hoursString = '09:00 – 20:00';
        nextOpen = '09:00';
      }

      const isOpen = currentMinutes >= openMin && currentMinutes < closeMin;
      setOpenStatus({
        isOpen,
        todayHours: hoursString,
        badgeText: isOpen ? `Şu an Açık (Kapanış: ${Math.floor(closeMin / 60)}:00)` : `Şu an Kapalı (Açılış: ${nextOpen})`,
      });
    } catch {
      // In-memory fallback if Date parsing is restricted
    }
  }, []);

  const filteredMenu =
    activeTab === 'all'
      ? MENU_DATA
      : MENU_DATA.filter((item) => item.category === activeTab);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B211B] flex flex-col selection:bg-amber-200">
      {/* 1. TOP CONCEPT / DEMO BANNER */}
      <div className="bg-amber-950 text-amber-100 text-xs sm:text-sm font-medium px-4 py-2 text-center border-b border-amber-900/60 flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        <span>
          <strong>Deneme Sitesi Bilgilendirmesi:</strong> Bu sayfa kurgusal bir mahalle kahvecisi konsepti için hazırlanmıştır. Menüdeki fiyatlar ve bilgiler örnektir.
        </span>
      </div>

      {/* 2. STICKY HEADER */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-stone-200/80 transition-shadow">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4">
          {/* Logo & Brand */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="p-1.5 rounded-xl bg-amber-100/80 text-amber-900 group-hover:bg-amber-200/80 transition">
              <LogoEmblem className="w-6 h-6 text-amber-900" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 block leading-none">
                Kuzey Kahve
              </span>
              <span className="text-[11px] font-medium tracking-wider uppercase text-amber-800">
                Mahalle Kahvecisi
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-700">
            <a href="#karsilama" className="hover:text-amber-800 transition">Karşılama</a>
            <a href="#menu" className="hover:text-amber-800 transition">Örnek Menü</a>
            <a href="#hikayemiz" className="hover:text-amber-800 transition">Mekân Hakkında</a>
            <a href="#saatler" className="hover:text-amber-800 transition">Çalışma Saatleri</a>
            <a href="#iletisim" className="hover:text-amber-800 transition">İletişim</a>
          </nav>

          {/* Status Badge + CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-stone-100 border border-stone-300/80 text-stone-800">
              <span className={`w-2 h-2 rounded-full ${openStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span>{openStatus.isOpen ? 'Bugün Açık' : 'Kapalı'}</span>
            </div>
            <a
              href="#menu"
              className="rounded-xl bg-stone-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-amber-900 transition shadow-xs"
            >
              Menüyü Gör
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-stone-700 hover:bg-stone-200/70 focus:outline-none focus:ring-2 focus:ring-amber-700"
            aria-label="Menüyü aç/kapat"
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-stone-200 bg-[#FAF7F2] px-6 py-4 shadow-lg animate-fadeIn">
            <nav className="flex flex-col gap-3.5 text-base font-medium text-stone-800">
              <a
                href="#karsilama"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 border-b border-stone-100 hover:text-amber-800"
              >
                Karşılama
              </a>
              <a
                href="#menu"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 border-b border-stone-100 hover:text-amber-800"
              >
                Örnek Menü & Fiyatlar
              </a>
              <a
                href="#hikayemiz"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 border-b border-stone-100 hover:text-amber-800"
              >
                Mekân Hakkında
              </a>
              <a
                href="#saatler"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 border-b border-stone-100 hover:text-amber-800"
              >
                Çalışma Saatleri
              </a>
              <a
                href="#iletisim"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-amber-800"
              >
                İletişim & Konum
              </a>

              <div className="pt-2 flex items-center justify-between border-t border-stone-200">
                <span className="text-xs text-stone-600">
                  {openStatus.badgeText}
                </span>
                <a
                  href="#menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Örnek Menü
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 3. HERO (KARŞILAMA) SECTION */}
        <section id="karsilama" className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-stone-200/70">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Text Content */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                {/* Micro Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1.5 text-xs font-medium text-amber-900 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-amber-600" />
                  <span>Mahallemizin Sakin ve Sıcak Kahve Durağı</span>
                </div>

                {/* Main Heading */}
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 leading-[1.15] text-balance">
                  Taze demlenen kahve kokusu, mahallenin samimi durağı.
                </h1>

                {/* Lead Description */}
                <p className="text-base sm:text-lg text-stone-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Kuzey Kahve; güne dingin bir başlangıç yapmak, kitap okurken taze çekilmiş filtre kahvenizi yudumlamak ve dostça bir selamla karşılanmak için kuruldu. Şehrin gürültüsünden uzak, sıcak bir sığınak.
                </p>

                {/* Badges / Values */}
                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 text-xs sm:text-sm font-medium text-stone-700">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100/90 border border-stone-200 px-3 py-1.5">
                    <svg className="w-4 h-4 text-amber-800" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
                    </svg>
                    Nitelikli Çekirdekler
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100/90 border border-stone-200 px-3 py-1.5">
                    <svg className="w-4 h-4 text-amber-800" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 01-4.4 2.26 5.403 5.403 0 01-3.14-9.8A9.006 9.006 0 0012 3z" />
                    </svg>
                    Manuel Demleme
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100/90 border border-stone-200 px-3 py-1.5">
                    <svg className="w-4 h-4 text-amber-800" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    Taze Fırın Lezzetleri
                  </span>
                </div>

                {/* CTAs */}
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                  <a
                    href="#menu"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-amber-900 px-6 py-3.5 font-semibold text-white transition hover:bg-amber-950 focus:outline-none focus:ring-3 focus:ring-amber-700/30 shadow-sm"
                  >
                    <span>Örnek Menüyü İncele</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </a>

                  <a
                    href="#saatler"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white/80 px-6 py-3.5 font-semibold text-stone-800 transition hover:bg-stone-100 hover:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400"
                  >
                    <svg className="w-4 h-4 text-amber-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>Çalışma Saatleri</span>
                  </a>
                </div>

                {/* Honest Concept Reminder */}
                <p className="text-xs text-stone-500 pt-1">
                  * Bu bir konsept deneme sitesidir. Gerçek şube veya sipariş hattı bulunmamaktadır.
                </p>
              </div>

              {/* Pure SVG Hero Illustration */}
              <div className="lg:col-span-5 flex justify-center">
                <HeroCoffeeGraphic />
              </div>
            </div>
          </div>
        </section>

        {/* 4. MENÜ (MENU) SECTION */}
        <section id="menu" className="py-16 md:py-24 bg-[#F5EFE6]/60 border-b border-stone-200/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.5 3H6c-1.1 0-2 .9-2 2v5.71c0 3.83 2.95 7.18 6.78 7.29 3.96.12 7.22-3.06 7.22-7v-1h.5c1.93 0 3.5-1.57 3.5-3.5S20.43 3 18.5 3zM16 5v3H6V5h10zm2.5 3H18V5h.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5zM4 19h16v2H4v-2z" />
                </svg>
                Temsili Menü & Fiyat Listesi
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
                Mahallenin Kahveleri & Eşlikçileri
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Haftalık taze kavrulan tek köken çekirdekler, geleneksel manuel demlemeler ve taş fırından yeni çıkmış lezzetler.
              </p>
            </div>

            {/* Disclaimer Callout Box */}
            <div className="mt-6 mb-8 mx-auto max-w-2xl rounded-2xl border border-amber-300/80 bg-amber-50/90 px-4 py-3 text-center text-xs sm:text-sm text-amber-950 shadow-2xs">
              <span className="font-semibold">⚠️ Temsili Fiyat Uyarısı:</span> Bu bir deneme sitesidir; menüde listelenen tüm ürünler ve fiyatlar konsept sunum amaçlı örnek olarak düzenlenmiştir.
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'all'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white/80 text-stone-700 border border-stone-200/80 hover:bg-stone-100'
                }`}
              >
                Tüm Menü ({MENU_DATA.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('espresso')}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'espresso'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white/80 text-stone-700 border border-stone-200/80 hover:bg-stone-100'
                }`}
              >
                Kahveler & Klasikler
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('brew')}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'brew'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white/80 text-stone-700 border border-stone-200/80 hover:bg-stone-100'
                }`}
              >
                Manuel Demlemeler
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('bakery')}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'bakery'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white/80 text-stone-700 border border-stone-200/80 hover:bg-stone-100'
                }`}
              >
                Tatlılar & Fırın
              </button>
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white/85 p-5 shadow-2xs hover:shadow-md hover:border-amber-300 transition duration-200 backdrop-blur-2xs"
                >
                  <div>
                    {/* Top row: badge & icon */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-block rounded-md bg-stone-100 px-2.5 py-1 text-[11px] font-semibold text-stone-700 border border-stone-200/60">
                        {item.badge}
                      </span>
                      <span className="text-[11px] font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded-sm">
                        {item.sampleNote}
                      </span>
                    </div>

                    {/* Item Name */}
                    <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-amber-900 transition">
                      {item.name}
                    </h3>

                    {/* Description */}
                    <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Price Row */}
                  <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-baseline justify-between">
                    <span className="text-xs text-stone-500 font-medium">Örnek Fiyat:</span>
                    <span className="font-serif text-lg font-bold text-stone-900 tracking-tight">
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Barista Notes Box */}
            <div className="mt-12 rounded-2xl border border-stone-200/90 bg-stone-100/70 p-6 sm:p-7">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex gap-3.5 items-start">
                  <EspressoIllustration />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">Süt Alternatifleri</h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Tüm sütlü kahvelerimizde laktozsuz, yulaf (+15 ₺ Örnek) veya badem sütü tercihi yapılabilir.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <V60Illustration />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">Çekirdek Seçkisi</h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Haftalık kavrulan tek köken (single-origin) çekirdeklerimizi paket olarak da temin edebilirsiniz.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <BakeryIllustration />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">Taze & Katkısız</h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Kruvasan ve keklerimiz günlük taze fırınlanır; endüstriyel katkı maddesi kullanılmaz.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. MEKÂN HAKKINDA (ABOUT / STORY) SECTION */}
        <section id="hikayemiz" className="py-16 md:py-24 bg-[#FAF7F2] border-b border-stone-200/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Graphic / Philosophy Card */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="rounded-3xl border border-amber-900/10 bg-[#F4EEE5] p-7 sm:p-8 space-y-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-amber-900 text-amber-50">
                      <LogoEmblem className="w-6 h-6 text-amber-100" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-stone-900 text-lg">Kuzey Kahve Manifestosu</h4>
                      <p className="text-xs text-amber-800">Yavaş, Özenli ve İçten</p>
                    </div>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed border-y border-stone-300/60 py-5">
                    <p>
                      ☕ <strong>Teknik & Samimiyet:</strong> Doğru su sıcaklığı, hassas tartı ve taze öğütüm... Ama en az bunlar kadar önemli olan, sıcacık bir fincanın getirdiği huzur.
                    </p>
                    <p>
                      🌿 <strong>Doğaya Saygı:</strong> Kendi termosunuzla geldiğinizde hem çevreye katkı sağlıyor hem de sürdürülebilir mahalle kültürünü büyütüyoruz.
                    </p>
                    <p>
                      📖 <strong>Ortak Yaşam Alanı:</strong> Sessiz çalışma köşemiz, kitaplığımız ve hafif müziklerimizle herkes için sakin bir nefes alanı.
                    </p>
                  </div>

                  <div className="rounded-xl bg-amber-100/70 p-3.5 text-xs text-amber-950 border border-amber-200">
                    <strong>📌 Deneme Hatırlatması:</strong> Bu site kurgusal bir projedir; gerçek adres, telefon veya müşteri yorumu içermez.
                  </div>
                </div>
              </div>

              {/* Right Column: The Story */}
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-200/70 px-3 py-1 text-xs font-semibold text-stone-800">
                  <svg className="w-3.5 h-3.5 text-amber-800" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                  </svg>
                  Hikâyemiz & Felsefemiz
                </span>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
                  Mahallenin kalbinde, telaştan uzak sıcak bir köşe.
                </h2>

                <div className="space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
                  <p>
                    Kuzey Kahve, modern şehrin gürültülü caddelerinden kaçıp sakinleşmek isteyenlere ahşap masalar, taze kavrum kahve kokusu ve dinlendirici melodiler sunmak fikriyle doğdu.
                  </p>
                  <p>
                    Bizim için kahve; alelacele içilip geçilen bir uyarıcı değil; derin bir nefes almak, sevilen bir kitabın sayfalarını çevirmek veya mahalledeki bir dostla karşılaşmak için en güzel vesiledir.
                  </p>
                  <p>
                    Çekirdeklerimizi doğrudan adil ticaret ilkelerine uyan nitelikli üreticilerden temin ediyor; her demlemeyi gramajından saniyesine kadar özenle hazırlıyoruz. İster sabah koşusu sonrası hızlı bir espresso, ister yağmurlu bir günde uzun bir V60... Kuzey Kahve'de size her zaman yer var.
                  </p>
                </div>

                {/* Values row */}
                <div className="pt-2 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-stone-200 bg-white/70 p-4">
                    <span className="block font-serif text-xl font-bold text-amber-900">Taze Kavrum</span>
                    <span className="text-xs text-stone-600 mt-1 block">Haftalık butik parti kavurma</span>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white/70 p-4">
                    <span className="block font-serif text-xl font-bold text-amber-900">Mahalle Ruhu</span>
                    <span className="text-xs text-stone-600 mt-1 block">Samimi, içten ve dostça durak</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. ÇALIŞMA SAATLERİ (HOURS & AMENITIES) SECTION */}
        <section id="saatler" className="py-16 md:py-24 bg-[#F5EFE6]/70 border-b border-stone-200/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                </svg>
                Haftalık Program
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
                Kapılarımız Ne Zaman Açık?
              </h2>
              <p className="text-stone-600 text-sm sm:text-base">
                Erken sabah enerjisi veya akşamüstü sakinliği... Haftanın her günü sizinleyiz.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Hours Schedule Card */}
              <div className="lg:col-span-7 rounded-3xl border border-stone-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
                {/* Dynamic Status Box */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 border border-stone-200">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${openStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                      <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${openStatus.isOpen ? 'bg-emerald-600' : 'bg-amber-600'}`} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">Mekân Durumu</p>
                      <p className="text-sm font-bold text-stone-900">{openStatus.badgeText}</p>
                    </div>
                  </div>
                  <span className="text-xs text-stone-500 font-medium hidden sm:inline-block">
                    Bugün: {openStatus.todayHours}
                  </span>
                </div>

                {/* Days Table */}
                <div className="divide-y divide-stone-100 text-sm">
                  <div className="py-4 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-stone-900 block">Pazartesi – Cuma</span>
                      <span className="text-xs text-stone-500">Hafta içi erken kahve & çalışma saatleri</span>
                    </div>
                    <span className="font-mono font-bold text-amber-950 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200/60">
                      07:30 – 20:00
                    </span>
                  </div>

                  <div className="py-4 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-stone-900 block">Cumartesi</span>
                      <span className="text-xs text-stone-500">Hafta sonu kahvaltı eşlikçileri & uzun sohbetler</span>
                    </div>
                    <span className="font-mono font-bold text-amber-950 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200/60">
                      08:30 – 21:00
                    </span>
                  </div>

                  <div className="py-4 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-stone-900 block">Pazar</span>
                      <span className="text-xs text-stone-500">Dingin Pazar demlemeleri & kitap vakti</span>
                    </div>
                    <span className="font-mono font-bold text-amber-950 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200/60">
                      09:00 – 20:00
                    </span>
                  </div>
                </div>

                <div className="text-xs text-stone-500 bg-stone-50 p-3.5 rounded-xl border border-stone-200/70">
                  💡 <strong>Not:</strong> Çalışma saatleri örnek olarak belirtilmiştir. Resmi tatillerdeki durum için dijital iletişim formundan bilgi alabilirsiniz.
                </div>
              </div>

              {/* Amenities / Features Card */}
              <div className="lg:col-span-5 rounded-3xl border border-stone-200/90 bg-[#FAF7F2] p-6 sm:p-8 space-y-5">
                <h3 className="font-serif text-xl font-bold text-stone-900">Mekân Olanakları</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Misafirlerimizin konforu için düşündüğümüz küçük ayrıntılar:
                </p>

                <ul className="space-y-3.5 text-xs sm:text-sm text-stone-700">
                  <li className="flex items-start gap-3">
                    <span className="p-1.5 rounded-lg bg-amber-100 text-amber-900 shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21 24 8.98C20.93 5.9 16.69 4 12 4zm0 3.5c3.55 0 6.78 1.44 9.12 3.77L12 19.34 2.88 11.27C5.22 8.94 8.45 7.5 12 7.5z" />
                      </svg>
                    </span>
                    <div>
                      <strong>Yüksek Hızlı Wi-Fi:</strong> Dizüstü bilgisayarınızla rahatça çalışabileceğiniz kesintisiz bağlantı.
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="p-1.5 rounded-lg bg-amber-100 text-amber-900 shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 7V3h-2v4h-4V3H8v4H6v6c0 3.31 2.69 6 6 6s6-2.69 6-6V7h-2zm-2 10.9V21h-4v-3.1C7.8 17.4 6 15.4 6 13h12c0 2.4-1.8 4.4-4 4.9z" />
                      </svg>
                    </span>
                    <div>
                      <strong>Prizli Çalışma Masaları:</strong> Uzun oturumlar için ergonomik ahşap masalar ve kolay erişilebilir prizler.
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="p-1.5 rounded-lg bg-amber-100 text-amber-900 shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4.5 10.5C3.67 10.5 3 11.17 3 12s.67 1.5 1.5 1.5S6 12.83 6 12s-.67-1.5-1.5-1.5zm15 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM8.5 7.5C7.67 7.5 7 8.17 7 9s.67 1.5 1.5 1.5S10 9.83 10 9s-.67-1.5-1.5-1.5zm7 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM12 11c-2.33 0-4.32 1.45-5.12 3.5h10.24c-.8-2.05-2.79-3.5-5.12-3.5zm0 8.5c-2.48 0-4.5-1.57-4.5-3.5h9c0 1.93-2.02 3.5-4.5 3.5z" />
                      </svg>
                    </span>
                    <div>
                      <strong>Patili Dostlar Hoş Geldi:</strong> Evcil hayvanlarınızla rahatça oturabileceğiniz dost canlısı bir ortam.
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="p-1.5 rounded-lg bg-amber-100 text-amber-900 shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z" />
                      </svg>
                    </span>
                    <div>
                      <strong>Al-Oku-Bırak Kitaplığı:</strong> Mahalle sakinlerinin paylaştığı seçkin edebiyat ve sanat kitapları.
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7. İLETİŞİM & LOKASYON (CONTACT) SECTION */}
        <section id="iletisim" className="py-16 md:py-24 bg-[#FAF7F2]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Location Info & Disclaimer */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    Ulaşım & Adres
                  </span>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
                    Neredeyiz?
                  </h2>
                  <p className="mt-2 text-stone-600 text-sm sm:text-base leading-relaxed">
                    Kuzey Kahve konsepti, mahallenin sakin ve yeşil bir sokağında hayal edildi.
                  </p>
                </div>

                {/* Conceptual Location Card */}
                <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4 shadow-2xs">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-xl bg-stone-100 text-amber-800 shrink-0">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-stone-900">Temsili Adres:</h4>
                      <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                        Çınaraltı Sokak, No: 14/A (Örnek Mahalle Konsepti)
                      </p>
                      <span className="inline-block mt-2 rounded bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-900 border border-amber-200/60">
                        * Fiziki mağaza bulunmamaktadır
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-3 border-t border-stone-100">
                    <div className="p-2 rounded-xl bg-stone-100 text-amber-800 shrink-0">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-stone-900">Dijital İletişim:</h4>
                      <p className="text-xs text-stone-600 mt-0.5">
                        Tüm mesaj ve taleplerinizi yandaki iletişim formuyla iletebilirsiniz.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Safety & Authenticity Notice */}
                <div className="rounded-2xl border border-stone-300/80 bg-stone-100/70 p-4 text-xs text-stone-600 leading-relaxed">
                  <p className="font-semibold text-stone-800 mb-1">Şeffaflık & Güven İlkesi:</p>
                  Bu web sitesi bir deneme çalışmasıdır. Gerçek adres, sahte telefon numarası veya yapay müşteri yorumu barındırmaz. Form üzerinden girilen veriler test sisteminde değerlendirilir.
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="border-t border-stone-300/80 bg-[#F4EEE5] px-4 sm:px-6 py-12 text-stone-700">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-stone-300/60">
            {/* Brand in Footer */}
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-xl bg-stone-200/80 text-amber-900">
                <LogoEmblem className="w-6 h-6 text-amber-900" />
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight text-stone-900 block leading-none">
                  Kuzey Kahve
                </span>
                <span className="text-xs text-stone-500">Mahallenin Sıcak Kahve Durağı</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-medium text-stone-600">
              <a href="#karsilama" className="hover:text-amber-900 transition">Karşılama</a>
              <a href="#menu" className="hover:text-amber-900 transition">Örnek Menü</a>
              <a href="#hikayemiz" className="hover:text-amber-900 transition">Hakkımızda</a>
              <a href="#saatler" className="hover:text-amber-900 transition">Saatler</a>
              <a href="#iletisim" className="hover:text-amber-900 transition">İletişim</a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} Kuzey Kahve. Tanıtım ve konsept deneme sitesidir.
            </p>
            <p className="max-w-md text-stone-500">
              Gerçek müşteri yorumu, sahte istatistik veya uydurma adres içermez. Fiyatlar ve menü temsilidir.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
