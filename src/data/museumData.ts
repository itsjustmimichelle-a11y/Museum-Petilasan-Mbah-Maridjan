import {
  ChibiCharacter,
  GalleryItem,
  GuideTopic,
  MapLocationPin,
  QuizQuestion,
  TimelineEvent,
  TourStop,
  VolcanoAlertLevel,
} from '../types/museum';

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_merapi_petilasan_1795416180125.jpg',
  jogloRelics: '/src/assets/images/gallery_joglo_relics_1795416180225.jpg',
  volcanoSunrise: '/src/assets/images/gallery_volcano_sunrise_1795416179636.jpg',
  labuhan: '/src/assets/images/gallery_labuhan_tradition_1795416180332.jpg',
  chibiLineup: '/src/assets/images/chibi_figures_lineup_1795416179732.jpg',
};

export const UI_COPY = {
  brandTitle: {
    id: 'Petilasan Mbah Maridjan',
    en: 'Mbah Maridjan Memorial',
  },
  nav: {
    history: { id: 'Sejarah', en: 'History' },
    figures: { id: 'Tokoh', en: 'Figures' },
    gallery: { id: 'Galeri', en: 'Gallery' },
    map: { id: 'Peta Lokasi', en: 'Site Map' },
    guide: { id: 'Pemandu', en: 'Virtual Guide' },
    settings: { id: 'Pengaturan', en: 'Settings' },
  },
  hero: {
    kicker: {
      id: 'Kinahrejo, Cangkringan · 1.240 mdpl · Lereng Gunung Merapi',
      en: 'Kinahrejo, Cangkringan · 1,240 masl · Mount Merapi Slope',
    },
    title: {
      id: 'Menjaga Memori, Kearifan Jawa & Nafas Gunung Merapi',
      en: 'Preserving Memory, Javanese Wisdom & the Spirit of Merapi',
    },
    subtitle: {
      id: 'Sebuah ruang pengingat yang hangat dan edukatif di bekas kediaman Raden Ngabehi Surakso Hargo (Mbah Maridjan). Telusuri sejarah pengabdian Juru Kunci, galeri artefak erupsi 2010, dan peta interaktif Kinahrejo bersama pemandu wisata virtual.',
      en: 'A warm, educational memorial space at the former homestead of Raden Ngabehi Surakso Hargo (Mbah Maridjan). Explore the history of the Merapi Caretaker, 2010 eruption relics gallery, and an interactive Kinahrejo map with our virtual tour guide.',
    },
    primaryCta: {
      id: 'Mulai Tur Virtual',
      en: 'Start Virtual Tour',
    },
    secondaryCta: {
      id: 'Buka Peta Lokasi',
      en: 'Explore Site Map',
    },
    figureCaption: {
      id: 'Ilustrasi 1 — Pendopo Museum Petilasan Mbah Maridjan di Dusun Kinahrejo dengan latar Gunung Merapi.',
      en: 'Fig. 1 — Pendopo pavilion of the Mbah Maridjan Memorial Museum in Kinahrejo overlooking Mount Merapi.',
    },
    utility: {
      hoursLabel: { id: 'Jam Kunjungan', en: 'Visiting Hours' },
      hoursValue: { id: '07:00 – 17:00 WIB · Setiap Hari', en: '07:00 – 17:00 WIB · Daily' },
      ticketLabel: { id: 'Tiket Masuk', en: 'Admission' },
      ticketValue: { id: 'Rp 5.000 · Pelestarian Situs', en: 'IDR 5,000 · Heritage Upkeep' },
      coordsLabel: { id: 'Koordinat Situs', en: 'Site Coordinates' },
      coordsValue: { id: '7°35\'00"S 110°26\'51"E · 1.240 m', en: '7°35\'00"S 110°26\'51"E · 1,240 m' },
      langLabel: { id: 'Bahasa & Panduan', en: 'Language & Guide' },
      langValue: { id: 'Indonesia / English · Tur Virtual', en: 'Indonesian / English · Virtual Tour' },
    },
  },
  history: {
    kicker: { id: '01. Sejarah & Kronologi', en: '01. History & Chronology' },
    title: {
      id: 'Jejak Pengabdian Sang Juru Kunci di Lereng Merapi',
      en: 'Footsteps of Devotion on the Slopes of Mount Merapi',
    },
    leadParagraph: {
      id: 'Di Dusun Kinahrejo, sekitar empat kilometer di selatan puncak Gunung Merapi, berdiri Museum Petilasan Mbah Maridjan. Tempat ini bukan sekadar monumen bekas bencana, melainkan saksi hidup harmoni antara masyarakat Jawa, Keraton Yogyakarta, dan gunung api paling aktif di Indonesia.',
      en: 'In Kinahrejo hamlet, roughly four kilometers south of Mount Merapi’s summit, stands the Mbah Maridjan Memorial Museum. More than a disaster monument, it is a living witness to the harmony between Javanese society, the Yogyakarta Sultanate, and Indonesia’s most active volcano.',
    },
    secondParagraph: {
      id: 'Lahir dengan nama Mas Penewu Surakso Hargo pada tahun 1927, Mbah Maridjan mewarisi tugas mulia dari ayahandanya, Ki Hargo, untuk merawat tradisi Labuhan Merapi. Ketika erupsi besar 26 Oktober 2010 melanda melalui awan panas (wedhus gembel), rumah dan barang-barang beliau yang tersisa dirawat warga sebagai museum terbuka agar generasi muda belajar tentang keteguhan budaya sekaligus pentingnya mitigasi bencana.',
      en: 'Born in 1927 and bestowed the court title Mas Penewu Surakso Hargo, Mbah Maridjan inherited the sacred duty of leading the annual Labuhan Merapi offering from his father, Ki Hargo. Following the major pyroclastic eruption on October 26, 2010, his preserved homestead and relics were curated by the local community into an open-air museum teaching both cultural devotion and volcanic disaster preparedness.',
    },
    pullQuote: {
      id: '“Gunung Merapi bukan untuk ditakuti, melainkan dihormati gerak alamnya serta dijaga keselarasan hidup bersama warganya.”',
      en: '“Mount Merapi is not merely to be feared, but respected in its natural rhythms while nurturing harmony among its people.”',
    },
    pullQuoteCite: {
      id: 'Saripati Kearifan Lokal Lereng Merapi, Kinahrejo',
      en: 'Essence of Merapi Slope Local Wisdom, Kinahrejo',
    },
    askAboutEra: {
      id: 'Tanya Mbah Maridjan tentang masa ini',
      en: 'Ask Mbah Maridjan about this era',
    },
  },
  figures: {
    kicker: { id: '02. Tokoh Terlibat & Budaya Merapi', en: '02. Key Figures & Merapi Heritage' },
    title: {
      id: 'Wajah-Wajah Penjaga Tradisi & Keselamatan Merapi',
      en: 'Guardians of Javanese Tradition & Volcanic Safety',
    },
    subtitle: {
      id: 'Kisah Petilasan Mbah Maridjan melibatkan empat kelompok tokoh penting dalam ilustrasi yang hangat: sang Juru Kunci, Keraton Yogyakarta, tim relawan & vulkanologi, serta warga Kinahrejo.',
      en: 'The story of Kinahrejo brings together four key figures in warm storybook illustration: the Merapi Caretaker, the Yogyakarta Royal Court, SAR & volcanology teams, and the local Kinahrejo community.',
    },
    lineupCaption: {
      id: 'Ilustrasi 2 — Empat tokoh penting dalam sejarah dan pelestarian Museum Petilasan Mbah Maridjan.',
      en: 'Fig. 2 — Four key figures behind the history and preservation of the Mbah Maridjan Memorial Museum.',
    },
    volcanoTitle: {
      id: 'Kenali Status Gunung Merapi (Edukasi Vulkanologi)',
      en: 'Mount Merapi Alert Levels (Volcanology Guide)',
    },
    volcanoSubtitle: {
      id: 'Pilih tingkat aktivitas vulkanik untuk melihat bagaimana Gunung Merapi bereaksi dan langkah keselamatan warga.',
      en: 'Select a volcanic activity level to see how Mount Merapi responds and what safety steps residents take.',
    },
    cultureTitle: {
      id: 'Unsur Budaya Jawa di Lereng Merapi',
      en: 'Javanese Cultural Elements on Merapi',
    },
  },
  gallery: {
    kicker: { id: '03. Galeri Foto & Arsip Situs', en: '03. Photo & Archival Gallery' },
    title: {
      id: 'Rekaman Visual Petilasan, Artefak & Tradisi',
      en: 'Visual Archive of the Homestead, Relics & Traditions',
    },
    subtitle: {
      id: 'Klik setiap kartu pameran untuk membuka catatan kuratorial lengkap, nomor arsip, dan kisah di balik peninggalan Kinahrejo.',
      en: 'Select any exhibition plate to open full curatorial notes, accession numbers, and the story behind Kinahrejo’s preserved artifacts.',
    },
    filters: {
      all: { id: 'Semua Koleksi', en: 'All Exhibits' },
      relics: { id: 'Petilasan & Artefak', en: 'Relics & Site' },
      volcano: { id: 'Gunung Merapi', en: 'Mount Merapi' },
      culture: { id: 'Budaya Jawa', en: 'Javanese Culture' },
      figures: { id: 'Tokoh & Relawan', en: 'Figures & Community' },
    },
    accessionLabel: { id: 'Nomor Arsip', en: 'Accession No.' },
    yearLabel: { id: 'Tahun', en: 'Year' },
    locationLabel: { id: 'Lokasi', en: 'Location' },
    closeModal: { id: 'Tutup Detail', en: 'Close Detail' },
  },
  map: {
    kicker: { id: '04. Peta Lokasi Interaktif', en: '04. Interactive Location Map' },
    title: {
      id: 'Jelajahi Denah Kinahrejo & Zona Lereng Merapi',
      en: 'Explore Kinahrejo Grounds & Merapi Slope Zones',
    },
    subtitle: {
      id: 'Klik pin lokasi pada peta untuk melihat detail titik bersejarah, ketinggian wilayah, rute wisata jeep, serta akses dari pusat Kota Yogyakarta.',
      en: 'Click any landmark pin on the map to inspect historical sites, elevation data, jeep lava tour routes, and access directions from Yogyakarta.',
    },
    layers: {
      all: { id: 'Semua Zona', en: 'All Layers' },
      museum: { id: 'Area Museum', en: 'Museum Zone' },
      lavatour: { id: 'Jalur Lava Tour', en: 'Lava Tour Trail' },
      mitigation: { id: 'Mitigasi Bencana', en: 'Hazard Mitigation' },
    },
    guideHereBtn: {
      id: 'Masuk Tur 360° Lokasi Ini',
      en: 'Enter 360° Tour Here',
    },
    openGoogleMaps: {
      id: 'Buka Koordinat di Google Maps',
      en: 'Open Coordinates in Google Maps',
    },
    routesTitle: {
      id: 'Panduan Rute Akses Menuju Kinahrejo',
      en: 'Access Routes to Kinahrejo Museum',
    },
  },
  guide: {
    kicker: { id: '05. Pemandu Wisata Virtual', en: '05. Virtual Tour Guide' },
    title: {
      id: 'Belajar Bersama Maskot Mbah Maridjan',
      en: 'Learn with Mbah Maridjan Guide Mascot',
    },
    subtitle: {
      id: 'Ikuti tur terpandu interaktif, ajukan pertanyaan seputar sejarah dan vulkanologi Merapi, atau uji pengetahuanmu lewat kuis edukatif.',
      en: 'Follow a step-by-step guided tour, explore curated educational Q&A topics on Merapi volcanology and heritage, or test your knowledge with a fun quiz.',
    },
    tabs: {
      panorama: { id: 'Tur Lokasi 360°', en: '360° Location Tour' },
      tour: { id: 'Tur Terpandu', en: 'Guided Tour' },
      qa: { id: 'Tanya Topik', en: 'Educational Q&A' },
      quiz: { id: 'Kuis Merapi', en: 'Merapi Quiz' },
    },
    listenBtn: { id: 'Dengarkan Suara', en: 'Listen to Voice' },
    stopVoiceBtn: { id: 'Hentikan Suara', en: 'Stop Voice' },
    prevStop: { id: 'Titik Sebelumnya', en: 'Previous Stop' },
    nextStop: { id: 'Titik Berikutnya', en: 'Next Stop' },
    floatingLabel: { id: 'Pemandu Virtual', en: 'Virtual Guide' },
  },
  settings: {
    title: { id: 'Pengaturan Tampilan & Bahasa', en: 'Display & Language Settings' },
    subtitle: {
      id: 'Sesuaikan bahasa antarmuka, narasi suara pemandu virtual, dan kenyamanan baca.',
      en: 'Customize interface language, virtual guide voice narration, and reading comfort.',
    },
    languageLabel: { id: 'Bahasa Situs / Language', en: 'Site Language / Bahasa' },
    voiceLabel: { id: 'Narasi Suara Pemandu Virtual', en: 'Virtual Guide Voice Narration' },
    voiceHint: {
      id: 'Mengaktifkan pembacaan suara otomatis saat berpindah titik tur.',
      en: 'Automatically reads tour narration aloud when switching stops.',
    },
    textSizeLabel: { id: 'Ukuran Teks Bacaan', en: 'Reading Text Size' },
    motionLabel: { id: 'Animasi Minimal', en: 'Reduced Motion' },
    motionHint: {
      id: 'Mengurangi animasi mengambang pada ilustrasi karakter.',
      en: 'Reduces gentle floating animations on character illustrations.',
    },
    closeBtn: { id: 'Simpan & Tutup', en: 'Save & Close' },
  },
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-1927',
    year: '1927',
    eraLabel: { id: 'Awal Kehidupan', en: 'Early Life' },
    title: {
      id: 'Kelahiran di Dusun Kinahrejo',
      en: 'Born in Kinahrejo Hamlet',
    },
    summary: {
      id: 'Mbah Maridjan lahir di lereng selatan Merapi dan tumbuh dekat dengan alam pegunungan serta tradisi Keraton.',
      en: 'Born on Merapi’s southern slope, growing up close to mountain nature and Yogyakarta palace traditions.',
    },
    detail: {
      id: 'Dikenal bersahaja, sejak muda beliau belajar keselarasan hidup masyarakat lereng Merapi dari ayahnya, Ki Hargo, yang menjabat sebagai Juru Kunci sebelumnya.',
      en: 'Known for humility from a young age, he learned the rhythms of mountain stewardship from his father, Ki Hargo, the previous Caretaker.',
    },
    location: { id: 'Dusun Kinahrejo, Sleman', en: 'Kinahrejo Hamlet, Sleman' },
    tourTopicId: 'topic-juru-kunci',
  },
  {
    id: 'tl-1970',
    year: '1970',
    eraLabel: { id: 'Abdi Dalem', en: 'Royal Servant' },
    title: {
      id: 'Mengabdi sebagai Wakil Juru Kunci',
      en: 'Serving as Deputy Caretaker',
    },
    summary: {
      id: 'Diangkat sebagai wakil juru kunci dengan pangkat Mantri Juru Kunci oleh Keraton Ngayogyakarta Hadiningrat.',
      en: 'Appointed deputy caretaker by the Yogyakarta Palace, assisting with annual mountain ceremonies.',
    },
    detail: {
      id: 'Beliau mendampingi pelaksanaan upacara adat tahunan Labuhan Merapi, memimpin doa keselamatan, serta menjadi penghubung antara warga desa dan Keraton.',
      en: 'He supported the annual Labuhan Merapi ceremony, leading prayers for safety and bridging village communities with the Sultanate.',
    },
    location: { id: 'Keraton Yogyakarta & Kinahrejo', en: 'Yogyakarta Palace & Kinahrejo' },
    tourTopicId: 'topic-labuhan',
  },
  {
    id: 'tl-1982',
    year: '1982',
    eraLabel: { id: 'Amanah Utama', en: 'Main Mandate' },
    title: {
      id: 'Diangkat menjadi Juru Kunci Merapi',
      en: 'Appointed Merapi Caretaker',
    },
    summary: {
      id: 'Sri Sultan Hamengkubuwono IX menganugerahkan gelar Mas Penewu Surakso Hargo sebagai Juru Kunci Gunung Merapi.',
      en: 'Sultan Hamengkubuwono IX granted him the title Mas Penewu Surakso Hargo as official Caretaker of Mount Merapi.',
    },
    detail: {
      id: 'Bagi masyarakat Jawa, amanah ini bukan jabatan administratif biasa, melainkan tanggung jawab moral menjaga ketenangan batin warga serta merawat kelestarian lereng Merapi.',
      en: 'In Javanese tradition, this mandate was not a mere title, but a moral stewardship to nurture calm, humility, and ecological respect on Merapi.',
    },
    location: { id: 'Pendopo Kinahrejo', en: 'Kinahrejo Pendopo' },
    tourTopicId: 'topic-juru-kunci',
  },
  {
    id: 'tl-2006',
    year: '2006',
    eraLabel: { id: 'Ujian Erupsi', en: 'Eruption Test' },
    title: {
      id: 'Erupsi 2006 & Tragedi Bunker Kaliadem',
      en: '2006 Eruption & Kaliadem Bunker',
    },
    summary: {
      id: 'Aktivitas Merapi meningkat tajam dan aliran awan panas mengarah ke Kaliadem di sebelah timur Kinahrejo.',
      en: 'Volcanic activity surged sharply, sending pyroclastic flows toward Kaliadem east of Kinahrejo.',
    },
    detail: {
      id: 'Peristiwa ini menjadi pelajaran berharga bagi sistem mitigasi modern BPPTKG dan relawan tentang betapa dahsyatnya awan panas Merapi dan pentingnya jalur evakuasi terbuka.',
      en: 'This event became a vital lesson for modern volcanological mitigation by BPPTKG and rescue teams on pyroclastic hazards and safe evacuation routes.',
    },
    location: { id: 'Kaliadem & Kinahrejo', en: 'Kaliadem & Kinahrejo' },
    tourTopicId: 'topic-mitigasi',
  },
  {
    id: 'tl-2010',
    year: '2010',
    eraLabel: { id: 'Pengabdian Akhir', en: 'Final Devotion' },
    title: {
      id: 'Erupsi Besar 26 Oktober 2010',
      en: 'Major Eruption of October 26, 2010',
    },
    summary: {
      id: 'Awan panas bersuhu ratusan derajat menerjang Dusun Kinahrejo; Mbah Maridjan gugur dalam posisi bersujud di rumahnya.',
      en: 'Extreme pyroclastic surges swept Kinahrejo; Mbah Maridjan passed away in prayer inside his homestead.',
    },
    detail: {
      id: 'Sebagian besar rumah di Kinahrejo luluh lantak, menyisakan kerangka kendaraan, peralatan dapur, dan dinding masjid. Putra beliau, Asihono, kemudian meneruskan tugas Juru Kunci.',
      en: 'Most homes in Kinahrejo were engulfed by volcanic ash, leaving melted vehicles, household utensils, and mosque walls. His son, Asihono, later succeeded him as Caretaker.',
    },
    location: { id: 'Petilasan Kinahrejo', en: 'Kinahrejo Homestead' },
    tourTopicId: 'topic-artefak',
  },
  {
    id: 'tl-now',
    year: '2011–Kini',
    eraLabel: { id: 'Museum Hidup', en: 'Living Museum' },
    title: {
      id: 'Museum Petilasan & Edukasi Wisata',
      en: 'Memorial Museum & Educational Tourism',
    },
    summary: {
      id: 'Warga menyintas menata kembali bekas rumah Mbah Maridjan menjadi museum terbuka yang dikunjungi pelajar dan wisatawan.',
      en: 'Surviving villagers preserved Mbah Maridjan’s homestead as an open-air museum visited by students and travelers.',
    },
    detail: {
      id: 'Kini Kinahrejo berkembang menjadi kawasan wisata edukasi geologi dan budaya Jawa, lengkap dengan jalur Jeep Lava Tour dan pos informasi kebencanaan Merapi.',
      en: 'Today Kinahrejo thrives as a geological and cultural education site, featuring Jeep Lava Tours and volcanic hazard awareness programs.',
    },
    location: { id: 'Museum Petilasan Mbah Maridjan', en: 'Mbah Maridjan Memorial Museum' },
    tourTopicId: 'topic-museum',
  },
];

export const CHIBI_CHARACTERS: ChibiCharacter[] = [
  {
    id: 'char-mbah',
    roleId: 'mbah',
    name: 'Mbah Maridjan',
    title: {
      id: 'Juru Kunci Merapi (Mas Penewu Surakso Hargo)',
      en: 'Caretaker of Mount Merapi (Mas Penewu Surakso Hargo)',
    },
    years: '1927 – 2010',
    description: {
      id: 'Sosok bersahaja yang setia menjaga tradisi Labuhan Merapi dan menjadi simbol ketulusan pengabdian di lereng gunung.',
      en: 'A humble elder who faithfully led the Labuhan Merapi tradition and became a lasting symbol of devotion.',
    },
    quote: {
      id: '“Sing penting rukun karo alam lan sesama.” (Yang penting hidup rukun dengan alam dan sesama.)',
      en: '“What matters most is living in harmony with nature and one another.”',
    },
    culturalItem: {
      id: 'Blangkon Yogyakarta, Surjan Lurik, & Jarik Batik',
      en: 'Yogyakarta Blangkon, Lurik Tunic, & Batik Jarik',
    },
  },
  {
    id: 'char-sultan',
    roleId: 'sultan',
    name: 'Sri Sultan Hamengkubuwono IX',
    title: {
      id: 'Raja Keraton Yogyakarta & Pemberi Amanah',
      en: 'Sultan of Yogyakarta & Mandate Giver',
    },
    years: '1912 – 1988',
    description: {
      id: 'Beliau yang secara langsung mengangkat Mbah Maridjan pada tahun 1982 untuk mengemban tugas Juru Kunci Gunung Merapi.',
      en: 'Personally appointed Mbah Maridjan in 1982 to carry out the sacred stewardship of Mount Merapi.',
    },
    quote: {
      id: '“Tahta untuk Rakyat — tradisi dijaga demi ketenteraman bersama.”',
      en: '“The Throne for the People — traditions are preserved for collective peace.”',
    },
    culturalItem: {
      id: 'Kuluk Kanigara & Beskap Keraton',
      en: 'Royal Kuluk Headdress & Embroidered Beskap',
    },
  },
  {
    id: 'char-sar',
    roleId: 'sar',
    name: 'Tim SAR & BPPTKG',
    title: {
      id: 'Relawan Evakuasi & Pengamat Gunung Api',
      en: 'SAR Rescuers & Volcanology Observers',
    },
    years: '2006 – Kini / Present',
    description: {
      id: 'Para pahlawan lapangan dan ilmuwan yang memantau seismograf Merapi 24 jam serta mengevakuasi warga saat erupsi.',
      en: 'Field heroes and volcanologists who monitor Merapi’s seismographs around the clock and guide community evacuations.',
    },
    quote: {
      id: '“Pantau status Merapi, ikuti radius aman, keselamatan warga nomor satu!”',
      en: '“Check Merapi’s alert level, respect safe zones—community safety comes first!”',
    },
    culturalItem: {
      id: 'Helm Keselamatan, HT Komunikasi & Catatan Seismik',
      en: 'Safety Helmet, Radio Transceiver & Seismic Logbook',
    },
  },
  {
    id: 'char-guide',
    roleId: 'guide',
    name: 'Warga & Pemandu Kinahrejo',
    title: {
      id: 'Penjaga Memori & Pemandu Wisata Edukasi',
      en: 'Memory Keepers & Educational Tour Guides',
    },
    years: '2011 – Kini / Present',
    description: {
      id: 'Warga penyintas Kinahrejo yang bangkit merawat museum petilasan dan membagikan kisah sejarah Merapi kepada pengunjung.',
      en: 'Kinahrejo survivors who rebuilt their community by curating the memorial museum and sharing Merapi’s story with visitors.',
    },
    quote: {
      id: '“Mari belajar sejarah Merapi langsung dari tanah Kinahrejo yang hijau kembali.”',
      en: '“Come learn Merapi’s history right here where Kinahrejo has turned lush green again.”',
    },
    culturalItem: {
      id: 'Topi Pemandu, Selendang Batik & Jeep Lava Tour',
      en: 'Guide Hat, Batik Scarf & Heritage Tour Jeep',
    },
  },
];

export const VOLCANO_ALERT_LEVELS: VolcanoAlertLevel[] = [
  {
    level: 1,
    nameId: 'Level I — Normal',
    nameEn: 'Level I — Normal',
    statusCode: 'LVL 01',
    colorClass: 'text-[#2D5A43]',
    badgeBg: 'bg-[#2D5A43]/10 border-[#2D5A43]/30',
    expression: 'calm',
    radiusKm: '0 – 1 km',
    description: {
      id: 'Aktivitas vulkanik berada pada kondisi dasar. Kepulan asap solfatara putih tipis tampak tenang di kawah puncak.',
      en: 'Volcanic activity is at baseline levels. Gentle white steam rises calmly from the summit crater.',
    },
    action: {
      id: 'Kegiatan warga dan wisata edukasi di Petilasan Kinahrejo berjalan normal dengan tetap menjaga kelestarian alam.',
      en: 'Daily village life and educational visits at Kinahrejo Memorial proceed normally while respecting nature.',
    },
  },
  {
    level: 2,
    nameId: 'Level II — Waspada',
    nameEn: 'Level II — Advisory',
    statusCode: 'LVL 02',
    colorClass: 'text-[#9A6B2F]',
    badgeBg: 'bg-[#9A6B2F]/12 border-[#9A6B2F]/35',
    expression: 'curious',
    radiusKm: '3 km',
    description: {
      id: 'Terjadi peningkatan gempa vulkanik dangkal dan penggembungan tubuh kawah. BPPTKG mengimbau pendakian ke puncak ditutup.',
      en: 'Shallow volcanic tremors and dome inflation begin to rise. Summit climbing is closed by authorities.',
    },
    action: {
      id: 'Wisatawan tetap dapat mengunjungi Museum Kinahrejo (4,5 km dari puncak) sambil mengikuti arahan pemandu resmi.',
      en: 'Visitors can still explore Kinahrejo Museum (4.5 km from summit) while following official guide instructions.',
    },
  },
  {
    level: 3,
    nameId: 'Level III — Siaga',
    nameEn: 'Level III — Watch',
    statusCode: 'LVL 03',
    colorClass: 'text-[#B44B24]',
    badgeBg: 'bg-[#B44B24]/12 border-[#B44B24]/35',
    expression: 'alert',
    radiusKm: '5 – 7 km',
    description: {
      id: 'Pertumbuhan kubah lava dan guguran lava pijar semakin intensif; potensi awan panas guguran meningkat di alur sungai berhulu Merapi.',
      en: 'Lava dome growth and incandescent rockfalls intensify; pyroclastic flow risk rises along river valleys.',
    },
    action: {
      id: 'Kawasan radius bahaya dikosongkan. Warga di zona rentan bersiap menuju barak pengungsian bersama Tim SAR.',
      en: 'Hazard radius is cleared. Vulnerable communities prepare to relocate to shelters alongside SAR teams.',
    },
  },
  {
    level: 4,
    nameId: 'Level IV — Awas',
    nameEn: 'Level IV — Warning',
    statusCode: 'LVL 04',
    colorClass: 'text-[#8B1E1E]',
    badgeBg: 'bg-[#8B1E1E]/12 border-[#8B1E1E]/35',
    expression: 'erupting',
    radiusKm: '> 10 km',
    description: {
      id: 'Erupsi eksplosif atau luncuran awan panas (wedhus gembel) sedang atau segera terjadi. Abu vulkanik dapat menyebar luas.',
      en: 'Explosive eruption or pyroclastic surges (wedhus gembel) are imminent or ongoing. Volcanic ash spreads widely.',
    },
    action: {
      id: 'Evakuasi wajib bagi seluruh warga dan pengunjung di luar radius aman sesuai instruksi BNPB dan BPPTKG.',
      en: 'Mandatory evacuation for all residents and visitors outside the hazard zone per disaster agency directives.',
    },
  },
];

export const CULTURAL_HIGHLIGHTS = [
  {
    id: 'cul-labuhan',
    title: { id: 'Tradisi Labuhan Merapi', en: 'Labuhan Merapi Ceremony' },
    subtitle: { id: 'Ritus Syukur Tahunan · Bulan Rajab', en: 'Annual Gratitude Rite · Rajab Month' },
    description: {
      id: 'Upacara persembahan dari Keraton Yogyakarta berupa ubo rampe (kain sinjang, bunga, dan sesaji) yang diarak menuju Sri Manganti di lereng Merapi sebagai wujud syukur atas keselamatan rakyat.',
      en: 'An annual royal procession from the Yogyakarta Palace carrying ceremonial textiles and flower offerings up to Sri Manganti on Merapi’s slope as a prayer of gratitude and safety.',
    },
  },
  {
    id: 'cul-surjan',
    title: { id: 'Busana Surjan Lurik & Blangkon', en: 'Surjan Lurik & Blangkon Attire' },
    subtitle: { id: 'Filosofi Keteguhan & Kesederhanaan', en: 'Philosophy of Steadfast Humility' },
    description: {
      id: 'Motif garis lurus (lurik) melambangkan keteguhan hati yang lurus dalam pengabdian, sementara blangkon mencerminkan kebijaksanaan mengikat pikiran agar tetap tenang.',
      en: 'The straight woven stripes (lurik) symbolize upright devotion, while the traditional blangkon represents binding one’s thoughts in wisdom and calm.',
    },
  },
  {
    id: 'cul-gunungan',
    title: { id: 'Motif Gunungan & Batik Kawung', en: 'Gunungan & Kawung Batik Motifs' },
    subtitle: { id: 'Simbol Kosmologi Alam Jawa', en: 'Symbols of Javanese Natural Cosmology' },
    description: {
      id: 'Bentuk gunungan wayang melambangkan gunung sebagai poros keseimbangan alam, sedangkan motif batik kawung menggambarkan kemurnian niat dan keharmonisan empat penjuru.',
      en: 'The wayang gunungan silhouette represents the mountain as nature’s axis of balance, while kawung batik embodies pure intention and four-directional harmony.',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    accession: 'ACC. 2011.01',
    category: 'relics',
    title: {
      id: 'Pendopo Petilasan Mbah Maridjan',
      en: 'Pendopo Pavilion of Mbah Maridjan',
    },
    subtitle: {
      id: 'Arsitektur Joglo Kayu · Halaman Utama',
      en: 'Wooden Joglo Architecture · Main Courtyard',
    },
    year: '2011',
    location: { id: 'Dusun Kinahrejo, Cangkringan', en: 'Kinahrejo Hamlet, Cangkringan' },
    caption: {
      id: 'Pendopo utama yang menjadi ruang pamer terbuka koleksi peninggalan erupsi 2010 sekaligus tempat berkumpul pengunjung.',
      en: 'The main wooden pavilion serving as an open-air exhibition hall for 2010 eruption relics and visitor gatherings.',
    },
    curatorialNote: {
      id: 'Dibangun di atas tapak bekas rumah Mbah Maridjan dengan tiang kayu jati bergaya Joglo Yogyakarta. Dari beranda belakang pendopo, puncak Merapi terlihat jelas berdiri gagah pada pagi hari.',
      en: 'Built directly upon the footprint of Mbah Maridjan’s former home using traditional Yogyakarta Joglo teak pillars. From its rear porch, Merapi’s summit rises clearly in the morning light.',
    },
    imageSrc: GENERATED_IMAGES.jogloRelics,
  },
  {
    id: 'gal-2',
    accession: 'ACC. 2010.04',
    category: 'volcano',
    title: {
      id: 'Panorama Fajar Puncak Merapi',
      en: 'Mount Merapi Dawn Panorama',
    },
    subtitle: {
      id: 'Vulkanologi Edukatif · Ketinggian 2.930 mdpl',
      en: 'Educational Volcanology · 2,930 masl',
    },
    year: '2024',
    location: { id: 'Lereng Selatan Merapi', en: 'Southern Slope of Merapi' },
    caption: {
      id: 'Ilustrasi edukatif lereng hijau Merapi yang kini pulih subur setelah tertutup abu vulkanik pada tahun 2010.',
      en: 'Educational view of Merapi’s verdant terraced ridges that recovered vibrantly after the 2010 volcanic ashfall.',
    },
    curatorialNote: {
      id: 'Abu vulkanik Merapi kaya akan mineral silika dan fosfor yang dalam beberapa tahun mengubah lahan gersang menjadi tanah pertanian subur bagi sayur, kopi, dan rumput ternak warga Cangkringan.',
      en: 'Merapi’s volcanic ash is rich in silica and phosphorus, transforming barren slopes within a few years into fertile terraces for local crops and pasture.',
    },
    imageSrc: GENERATED_IMAGES.volcanoSunrise,
  },
  {
    id: 'gal-3',
    accession: 'ACC. 2008.12',
    category: 'culture',
    title: {
      id: 'Prosesi Adat Labuhan Merapi',
      en: 'Labuhan Merapi Cultural Procession',
    },
    subtitle: {
      id: 'Tradisi Keraton · Dusun Kinahrejo',
      en: 'Royal Tradition · Kinahrejo Trail',
    },
    year: '2008',
    location: { id: 'Jalur Sri Manganti, Merapi', en: 'Sri Manganti Trail, Merapi' },
    caption: {
      id: 'Warga dan abdi dalem mengenakan lurik serta blangkon membawa ubo rampe menuju pos Sri Manganti dengan penuh khidmat.',
      en: 'Elders and villagers in traditional lurik and blangkon carrying ceremonial offerings toward Sri Manganti post.',
    },
    curatorialNote: {
      id: 'Setiap tanggal 30 Rajab dalam kalender Jawa, keluarga penerus Juru Kunci bersama warga mengarak sesaji bunga dan tumpeng sebagai simbol permohonan keselamatan dan rasa syukur.',
      en: 'Every 30th of Rajab in the Javanese calendar, the Caretaker’s family and villagers carry floral offerings and tumpeng rice cones in gratitude and prayer for peace.',
    },
    imageSrc: GENERATED_IMAGES.labuhan,
  },
  {
    id: 'gal-4',
    accession: 'ACC. 2010.09',
    category: 'relics',
    title: {
      id: 'Artefak Kendaraan & Peralatan Rumah 2010',
      en: '2010 Melted Vehicles & Household Relics',
    },
    subtitle: {
      id: 'Saksi Suhu Awan Panas (> 600°C)',
      en: 'Witness to Pyroclastic Heat (> 600°C)',
    },
    year: '2010',
    location: { id: 'Halaman Tengah Petilasan', en: 'Central Relics Courtyard' },
    caption: {
      id: 'Rangka sepeda motor, sepeda onthel, dan perangkat gamelan kenong yang meleleh oleh terpaan awan panas 2010.',
      en: 'Frames of motorbikes, vintage bicycles, and bronze gamelan instruments warped by the 2010 pyroclastic surge.',
    },
    curatorialNote: {
      id: 'Artefak ini dibiarkan dalam kondisi aslinya pasca-erupsi sebagai pengingat ilmiah betapa dahsyatnya energi termal awan panas (wedhus gembel) yang melaju hingga 100 km/jam.',
      en: 'Preserved in their post-eruption state as scientific testimony to the extreme thermal force of pyroclastic flows traveling up to 100 km/h.',
    },
    svgPlate: 'artifacts_2010',
  },
  {
    id: 'gal-5',
    accession: 'ACC. 2010.14',
    category: 'relics',
    title: {
      id: 'Masjid Al-Amin Kinahrejo',
      en: 'Al-Amin Mosque of Kinahrejo',
    },
    subtitle: {
      id: 'Situs Ibadah Bersejarah · Zona Dalam',
      en: 'Historic Prayer Sanctuary · Inner Zone',
    },
    year: '2010',
    location: { id: '150 m Utara Pendopo', en: '150 m North of Pendopo' },
    caption: {
      id: 'Sisa bangunan masjid dusun yang berdiri berdampingan dengan rumah Mbah Maridjan, tempat warga dahulu berkumpul.',
      en: 'Preserved remains of the hamlet mosque beside Mbah Maridjan’s house where villagers once gathered.',
    },
    curatorialNote: {
      id: 'Bagian kerangka kubah dan bedug yang tersisa dirawat sebagai titik refleksi spiritual bagi peziarah dan pengunjung wisata sejarah.',
      en: 'Its surviving dome frame and mosque drum are preserved as a quiet point of reflection for pilgrims and heritage visitors.',
    },
    svgPlate: 'masjid_alamin',
  },
  {
    id: 'gal-6',
    accession: 'ACC. 2006.03',
    category: 'volcano',
    title: {
      id: 'Bunker Kaliadem & Jalur Mitigasi',
      en: 'Kaliadem Bunker & Mitigation Trail',
    },
    subtitle: {
      id: 'Situs Edukasi Kebencanaan · 1.100 mdpl',
      en: 'Disaster Education Site · 1,100 masl',
    },
    year: '2006',
    location: { id: 'Kepuharjo, 2,5 km Timur Kinahrejo', en: 'Kepuharjo, 2.5 km East of Kinahrejo' },
    caption: {
      id: 'Bunker pelindung beton di lereng Kaliadem yang menjadi pengingat pentingnya evakuasi dini dibanding bertahan di dekat puncak.',
      en: 'Concrete shelter at Kaliadem standing as a reminder of why early evacuation is safer than sheltering near the summit.',
    },
    curatorialNote: {
      id: 'Setelah erupsi 2006, kawasan Bunker Kaliadem dibuka sebagai gardu pandang Geowisata Merapi yang memamerkan bentang aliran lahar dan kubah lava puncak.',
      en: 'Following the 2006 eruption, Kaliadem Bunker opened as a Merapi Geotourism viewpoint overlooking lava channels and the summit dome.',
    },
    svgPlate: 'bunker_kaliadem',
  },
  {
    id: 'gal-7',
    accession: 'ACC. 2023.02',
    category: 'figures',
    title: {
      id: 'Empat Pilar Komunitas Merapi',
      en: 'Four Pillars of the Merapi Community',
    },
    subtitle: {
      id: 'Ilustrasi Tokoh Sejarah & Relawan',
      en: 'Illustration of Historical Figures & Rescuers',
    },
    year: '2024',
    location: { id: 'Koleksi Edukasi Museum', en: 'Museum Educational Collection' },
    caption: {
      id: 'Ilustrasi ramah keluarga yang memperkenalkan Mbah Maridjan, Sri Sultan HB IX, Tim SAR, dan pemandu warga Kinahrejo.',
      en: 'Family-friendly portraits introducing Mbah Maridjan, Sultan HB IX, SAR teams, and Kinahrejo local guides.',
    },
    curatorialNote: {
      id: 'Dirancang dengan pendekatan visual ilustrasi agar anak-anak, pelajar, dan wisatawan mancanegara mudah mengenal peran masing-masing tokoh dalam menjaga sejarah Merapi.',
      en: 'Crafted in an approachable illustrated style so students, children, and international travelers can easily learn each figure’s role.',
    },
    imageSrc: GENERATED_IMAGES.chibiLineup,
  },
  {
    id: 'gal-8',
    accession: 'ACC. 2024.01',
    category: 'culture',
    title: {
      id: 'Pelataran Pagi Museum Kinahrejo',
      en: 'Morning Courtyard of Kinahrejo Museum',
    },
    subtitle: {
      id: 'Sambutan Hangat Kearifan Lokal',
      en: 'Warm Welcome of Local Wisdom',
    },
    year: '2024',
    location: { id: 'Gerbang Masuk Petilasan', en: 'Memorial Entrance Gate' },
    caption: {
      id: 'Suasana pagi yang sejuk di gerbang masuk museum dengan bunga edelweiss budidaya warga dan gunung Merapi di kejauhan.',
      en: 'Crisp morning atmosphere at the museum entrance surrounded by cultivated edelweiss and Mount Merapi beyond.',
    },
    curatorialNote: {
      id: 'Setiap pagi sebelum pukul 09:00 WIB, langit Kinahrejo biasanya cerah sehingga siluet kerucut Gunung Merapi terlihat sangat jernih dari halaman museum.',
      en: 'Before 09:00 WIB each morning, Kinahrejo skies are typically clear, offering crisp views of Mount Merapi’s volcanic cone.',
    },
    imageSrc: GENERATED_IMAGES.hero,
  },
];

export const MAP_LOCATIONS: MapLocationPin[] = [
  {
    id: 'pin-pendopo',
    code: '01',
    layer: 'museum',
    x: 410,
    y: 415,
    elevation: '1.240 mdpl',
    distanceFromPendopo: '0 m',
    name: {
      id: 'Pendopo Petilasan Mbah Maridjan',
      en: 'Mbah Maridjan Memorial Pendopo',
    },
    shortLabel: { id: 'Pendopo Utama', en: 'Main Pendopo' },
    description: {
      id: 'Titik pusat museum yang berdiri di atas tapak asli rumah Mbah Maridjan. Menyimpan foto dokumenter, prasasti pengabdian, dan pendopo Joglo.',
      en: 'The central museum pavilion built on Mbah Maridjan’s original homestead footprint, housing archival photos and the Joglo hall.',
    },
    educationalTip: {
      id: 'Di sudut barat pendopo terdapat penanda titik ditemukannya Mbah Maridjan dalam posisi bersujud menghadap kiblat pada 26 Oktober 2010.',
      en: 'The western corner marks where Mbah Maridjan was found in prayer on October 26, 2010.',
    },
    iconType: 'pendopo',
    tourStopIndex: 0,
  },
  {
    id: 'pin-relics',
    code: '02',
    layer: 'museum',
    x: 315,
    y: 455,
    elevation: '1.235 mdpl',
    distanceFromPendopo: '45 m',
    name: {
      id: 'Galeri Artefak Erupsi 2010',
      en: '2010 Eruption Relics Courtyard',
    },
    shortLabel: { id: 'Artefak 2010', en: '2010 Relics' },
    description: {
      id: 'Area pamer terbuka yang merawat rangka mobil relawan, sepeda motor, gamelan kenong, serta peralatan dapur yang terdampak awan panas.',
      en: 'Open-air exhibition displaying warped volunteer vehicles, motorbikes, bronze gamelan, and cookware from the 2010 pyroclastic flow.',
    },
    educationalTip: {
      id: 'Perhatikan lelehan kaca dan ban karet yang membuktikan suhu awan panas mencapai 600°C hingga 800°C.',
      en: 'Notice the melted glass and tires demonstrating pyroclastic flow temperatures of 600°C to 800°C.',
    },
    iconType: 'relics',
    tourStopIndex: 2,
  },
  {
    id: 'pin-mosque',
    code: '03',
    layer: 'museum',
    x: 475,
    y: 350,
    elevation: '1.255 mdpl',
    distanceFromPendopo: '150 m',
    name: {
      id: 'Masjid Al-Amin Kinahrejo',
      en: 'Al-Amin Mosque Kinahrejo',
    },
    shortLabel: { id: 'Masjid Al-Amin', en: 'Al-Amin Mosque' },
    description: {
      id: 'Sisa masjid bersejarah dusun yang menjadi bagian tak terpisahkan dari kehidupan religius warga Kinahrejo dan Mbah Maridjan.',
      en: 'Preserved hamlet mosque site central to the spiritual and communal life of Kinahrejo residents.',
    },
    educationalTip: {
      id: 'Bedug dan tiang masjid menjadi simbol ketenangan spiritual warga lereng Merapi.',
      en: 'The preserved drum and pillars reflect the quiet spiritual resilience of mountain villagers.',
    },
    iconType: 'mosque',
    tourStopIndex: 1,
  },
  {
    id: 'pin-jeep',
    code: '04',
    layer: 'lavatour',
    x: 245,
    y: 535,
    elevation: '1.180 mdpl',
    distanceFromPendopo: '350 m',
    name: {
      id: 'Basecamp Parkir & Jeep Lava Tour',
      en: 'Visitor Parking & Jeep Lava Tour Hub',
    },
    shortLabel: { id: 'Area Jeep & Parkir', en: 'Jeep & Parking' },
    description: {
      id: 'Pintu gerbang kunjungan wisata warga Kinahrejo, tempat transit kendaraan pribadi dan titik awal jelajah Jeep Merapi.',
      en: 'Community visitor gateway for vehicle parking and starting point for Merapi Jeep Lava Tour excursions.',
    },
    educationalTip: {
      id: 'Dari titik ini pengunjung berjalan kaki sekitar 5–8 menit menyusuri jalan batu menanjak yang rindang menuju Pendopo.',
      en: 'From here, visitors enjoy a shaded 5–8 minute uphill walk along stone paths to the Pendopo.',
    },
    iconType: 'jeep',
    tourStopIndex: 5,
  },
  {
    id: 'pin-stone',
    code: '05',
    layer: 'lavatour',
    x: 645,
    y: 440,
    elevation: '1.140 mdpl',
    distanceFromPendopo: '1,8 km',
    name: {
      id: 'Alur Kaligendol & Batu Alien',
      en: 'Kaligendol Riverbed & Alien Rock',
    },
    shortLabel: { id: 'Kaligendol', en: 'Kaligendol Trail' },
    description: {
      id: 'Alur sungai utama tempat material vulkanik Merapi mengalir ke tenggara, terkenal dengan batu andesit raksasa bernama Batu Alien.',
      en: 'Major river valley channeling Merapi volcanic deposits southeast, famous for the giant volcanic boulder known as Batu Alien.',
    },
    educationalTip: {
      id: 'Batu raksasa ini terlempar bersama aliran lahar dan awan panas pada tahun 2010 dari area kubah puncak.',
      en: 'This massive boulder was transported downslope by 2010 pyroclastic deposits from the summit dome.',
    },
    iconType: 'stone',
    tourStopIndex: 4,
  },
  {
    id: 'pin-bunker',
    code: '06',
    layer: 'mitigation',
    x: 745,
    y: 285,
    elevation: '1.100 mdpl',
    distanceFromPendopo: '2,5 km',
    name: {
      id: 'Bunker Kaliadem & Gardu Pandang',
      en: 'Kaliadem Bunker & Viewpoint',
    },
    shortLabel: { id: 'Bunker Kaliadem', en: 'Kaliadem Bunker' },
    description: {
      id: 'Struktur bunker beton peninggalan erupsi 2006 yang kini menjadi lokasi edukasi mitigasi bencana dan titik foto puncak Merapi.',
      en: '2006-era concrete emergency bunker now serving as a volcanic hazard education spot and Merapi summit viewpoint.',
    },
    educationalTip: {
      id: 'Pengalaman di Kaliadem mengajarkan bahwa evakuasi menjauh dari zona bahaya selalu lebih aman daripada berlindung di ruang tertutup dekat puncak.',
      en: 'Kaliadem teaches why early evacuation away from hazard zones is always safer than enclosed sheltering near a crater.',
    },
    iconType: 'bunker',
    tourStopIndex: 4,
  },
  {
    id: 'pin-volcano',
    code: '07',
    layer: 'mitigation',
    x: 525,
    y: 115,
    elevation: '2.930 mdpl',
    distanceFromPendopo: '4,5 km',
    name: {
      id: 'Puncak Gunung Merapi (Zona Inti)',
      en: 'Mount Merapi Summit (Core Zone)',
    },
    shortLabel: { id: 'Puncak Merapi', en: 'Merapi Summit' },
    description: {
      id: 'Kawah gunung api strato paling aktif di Jawa Tengah & DIY. Terus dipantau oleh BPPTKG dengan kamera termal, tiltmeter, dan seismograf.',
      en: 'Active stratovolcano crater continuously monitored by BPPTKG using thermal cameras, tiltmeters, and seismographs.',
    },
    educationalTip: {
      id: 'Dalam tradisi Jawa, lereng di atas Sri Manganti dijaga kelestariannya sebagai kawasan sakral sekaligus zona konservasi Taman Nasional Gunung Merapi.',
      en: 'In Javanese tradition and modern conservation, the upper slopes belong to Mount Merapi National Park’s protected zone.',
    },
    iconType: 'volcano',
    tourStopIndex: 3,
  },
];

export const ACCESS_ROUTES = [
  {
    origin: { id: 'Tugu Yogyakarta (Pusat Kota)', en: 'Tugu Yogyakarta (City Center)' },
    distance: '26,4 km',
    duration: '50 – 65 min',
    route: {
      id: 'Jl. Kaliurang KM 22 → Pakem → Umbulharjo → Kinahrejo',
      en: 'Jl. Kaliurang KM 22 → Pakem → Umbulharjo → Kinahrejo',
    },
  },
  {
    origin: { id: 'Kawasan Wisata Kaliurang', en: 'Kaliurang Highland Park' },
    distance: '8,2 km',
    duration: '18 – 25 min',
    route: {
      id: 'Jl. Boyong → Jl. Bebeng → Gerbang Petilasan Kinahrejo',
      en: 'Jl. Boyong → Jl. Bebeng → Kinahrejo Memorial Gate',
    },
  },
  {
    origin: { id: 'Candi Prambanan', en: 'Prambanan Temple' },
    distance: '24,8 km',
    duration: '45 – 55 min',
    route: {
      id: 'Kalasan → Cangkringan → Kepuharjo → Kinahrejo',
      en: 'Kalasan → Cangkringan → Kepuharjo → Kinahrejo',
    },
  },
  {
    origin: { id: 'Bandara Internasional Yogyakarta (YIA)', en: 'Yogyakarta International Airport (YIA)' },
    distance: '62,5 km',
    duration: '95 – 115 min',
    route: {
      id: 'Ringroad Utara → Jl. Palagan / Jl. Kaliurang → Cangkringan',
      en: 'North Ringroad → Jl. Palagan / Jl. Kaliurang → Cangkringan',
    },
  },
];

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'stop-1',
    number: '01',
    title: {
      id: 'Sugeng Rawuh di Pendopo Kinahrejo',
      en: 'Welcome to Kinahrejo Pendopo',
    },
    mood: 'greeting',
    narration: {
      id: 'Sugeng rawuh, Nak! Selamat datang di bekas pekarangan rumah Mbah di Dusun Kinahrejo. Di Pendopo Joglo ini, kita bisa merasakan sejuknya udara lereng Merapi sambil mengenang perjalanan panjang pengabdian menjaga keseimbangan alam dan tradisi Jawa.',
      en: 'Sugeng rawuh, dear friend! Welcome to my homestead grounds in Kinahrejo. Here at the Joglo pavilion, feel the crisp mountain breeze as we remember a lifelong devotion to balancing nature and Javanese heritage.',
    },
    funFact: {
      id: 'Tahukah kamu? Ketinggian halaman museum ini berada di 1.240 meter di atas permukaan laut, hanya sekitar 4,5 km dari kawah puncak Merapi.',
      en: 'Did you know? This museum courtyard sits at 1,240 meters above sea level, roughly 4.5 km south of Merapi’s summit crater.',
    },
    relatedMapPinId: 'pin-pendopo',
  },
  {
    id: 'stop-2',
    number: '02',
    title: {
      id: 'Amanah Juru Kunci dari Keraton',
      en: 'The Royal Mandate of Juru Kunci',
    },
    mood: 'wise',
    narration: {
      id: 'Tahun 1982, Sri Sultan Hamengkubuwono IX memercayakan gelar Mas Penewu Surakso Hargo kepada Mbah. Tugas Juru Kunci adalah merawat batin, memimpin upacara syukur warga, dan mengingatkan sesama agar selalu rendah hati di hadapan alam.',
      en: 'In 1982, Sultan Hamengkubuwono IX entrusted me with the title Mas Penewu Surakso Hargo. A Caretaker’s duty is spiritual stewardship—leading community prayers of gratitude and reminding all to stay humble before nature.',
    },
    funFact: {
      id: 'Busana surjan lurik bergaris lurus menjadi pengingat agar ucapan, niat, dan perbuatan selalu selaras dan lurus.',
      en: 'The straight-striped surjan lurik tunic reminds the wearer to keep words, intentions, and deeds aligned.',
    },
    relatedMapPinId: 'pin-mosque',
  },
  {
    id: 'stop-3',
    number: '03',
    title: {
      id: 'Belajar dari Artefak Erupsi 2010',
      en: 'Lessons from the 2010 Eruption Relics',
    },
    mood: 'volcano',
    narration: {
      id: 'Lihatlah rangka sepeda motor, mobil relawan, dan gamelan di halaman museum ini. Saat awan panas atau wedhus gembel meluncur pada Oktober 2010, suhunya melebihi 600 derajat Celsius. Benda-benda ini dijaga agar kita memahami dahsyatnya energi gunung api.',
      en: 'Look closely at the preserved motorbikes, volunteer car, and gamelan in this courtyard. When pyroclastic surges swept down in October 2010, temperatures exceeded 600°C. These relics help us respect the immense energy of active volcanoes.',
    },
    funFact: {
      id: 'Istilah “Wedhus Gembel” berasal dari bentuk gulungan awan abu panas yang bergulung-gulung putih kelabu menyerupai bulu domba di kejauhan.',
      en: 'The Javanese term “Wedhus Gembel” (woolly sheep) comes from the billowing white-gray appearance of pyroclastic ash clouds from afar.',
    },
    relatedMapPinId: 'pin-relics',
  },
  {
    id: 'stop-4',
    number: '04',
    title: {
      id: 'Tradisi Labuhan & Puncak Merapi',
      en: 'Labuhan Tradition & Merapi’s Peak',
    },
    mood: 'happy',
    narration: {
      id: 'Setiap tahun di bulan Rajab, warga bersama abdi dalem Keraton berjalan menuju Pos Sri Manganti untuk upacara Labuhan Merapi. Ini bukan memuja gunung, melainkan doa bersama memohon keselamatan, kesuburan tanah, dan kerukunan warga.',
      en: 'Every year in the month of Rajab, villagers and palace elders walk up to Sri Manganti post for the Labuhan Merapi ceremony—not worshipping the mountain, but offering collective prayers for safety, fertile soil, and peace.',
    },
    funFact: {
      id: 'Hingga kini, tradisi Labuhan Merapi tetap lestari dan diteruskan oleh putra Mbah Maridjan, Mas Asihono (Mas Wedono Surakso Hargo).',
      en: 'Today, the Labuhan Merapi tradition continues faithfully under Mbah Maridjan’s son, Mas Asihono.',
    },
    relatedMapPinId: 'pin-volcano',
  },
  {
    id: 'stop-5',
    number: '05',
    title: {
      id: 'Mitigasi Bencana & Peran Tim SAR',
      en: 'Volcanic Mitigation & SAR Teams',
    },
    mood: 'volcano',
    narration: {
      id: 'Kearifan budaya harus berjalan beriringan dengan ilmu pengetahuan modern! Para peneliti BPPTKG dan Tim SAR selalu memantau getaran gempa Merapi. Jika sirine peringatan berbunyi dan status menjadi Siaga atau Awas, mari segera evakuasi ke zona aman!',
      en: 'Cultural wisdom must walk hand in hand with modern science! BPPTKG researchers and SAR teams monitor Merapi’s tremors 24/7. Whenever alert sirens sound or status rises to Watch/Warning, always evacuate promptly to safe zones!',
    },
    funFact: {
      id: 'Bunker Kaliadem mengajarkan pelajaran penting: menjauh ke dataran aman selalu lebih baik daripada bertahan di ruang tertutup dekat puncak.',
      en: 'Kaliadem Bunker taught an unforgettable safety lesson: moving early to safe zones is always wiser than sheltering near the crater.',
    },
    relatedMapPinId: 'pin-bunker',
  },
  {
    id: 'stop-6',
    number: '06',
    title: {
      id: 'Kinahrejo Hijau & Pesan Penutup',
      en: 'Green Kinahrejo & Closing Wisdom',
    },
    mood: 'happy',
    narration: {
      id: 'Lihatlah sekelilingmu sekarang—pepohonan pinus, bunga edelweiss, dan warga Kinahrejo telah bangkit kembali! Terima kasih sudah berkunjung ke Museum Petilasan Mbah Maridjan. Bawa pulang semangat cinta alam dan ketulusan mengabdi ya, Nak!',
      en: 'Look around today—pine trees, edelweiss blossoms, and the Kinahrejo community have bloomed back to life! Thank you for visiting the Memorial Museum. Carry home a spirit of ecological care and humble service!',
    },
    funFact: {
      id: 'Wisata Jeep Lava Tour dikelola langsung oleh komunitas warga lokal untuk menggerakkan ekonomi desa sekaligus edukasi geologi.',
      en: 'The Jeep Lava Tour is managed directly by local villagers, supporting community recovery alongside geological education.',
    },
    relatedMapPinId: 'pin-jeep',
  },
];

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: 'topic-juru-kunci',
    question: {
      id: 'Mengapa Mbah Maridjan disebut Juru Kunci Merapi?',
      en: 'Why was Mbah Maridjan called the Caretaker (Juru Kunci) of Merapi?',
    },
    answer: {
      id: 'Juru Kunci adalah abdi dalem Keraton Yogyakarta yang diberi amanah khusus untuk memimpin tradisi adat Labuhan Merapi di lereng gunung dan menjaga keselarasan spiritual antara warga dengan alam. Mbah Maridjan diangkat resmi oleh Sri Sultan HB IX pada tahun 1982 dengan gelar Mas Penewu Surakso Hargo.',
      en: 'A Juru Kunci is a Yogyakarta Palace court official entrusted to lead the annual Labuhan Merapi ceremony and nurture cultural harmony between mountain communities and nature. Mbah Maridjan was officially appointed by Sultan HB IX in 1982 as Mas Penewu Surakso Hargo.',
    },
    mood: 'wise',
    sourceNote: {
      id: 'Arsip Pengabdian Keraton Ngayogyakarta Hadiningrat (1982)',
      en: 'Yogyakarta Sultanate Stewardship Archive (1982)',
    },
  },
  {
    id: 'topic-artefak',
    question: {
      id: 'Apa saja artefak yang disimpan di Museum Petilasan?',
      en: 'What artifacts are preserved inside the Memorial Museum?',
    },
    answer: {
      id: 'Di pelataran terbuka Kinahrejo tersimpan rangka mobil APV relawan, beberapa sepeda motor yang meleleh, sepeda onthel, perangkat gamelan kenong, piring serta teko dapur, hingga sisa kerangka Masjid Al-Amin yang semuanya terdampak awan panas 26 Oktober 2010.',
      en: 'The open-air Kinahrejo site preserves a melted volunteer vehicle frame, warped motorbikes, vintage bicycles, bronze gamelan kenong, kitchenware, and the remains of Al-Amin Mosque—all marked by the October 26, 2010 pyroclastic surge.',
    },
    mood: 'volcano',
    sourceNote: {
      id: 'Katalog Koleksi Petilasan Kinahrejo (ACC. 2010.01–14)',
      en: 'Kinahrejo Memorial Collection Catalog (ACC. 2010.01–14)',
    },
  },
  {
    id: 'topic-wedhus-gembel',
    question: {
      id: 'Apa itu awan panas “Wedhus Gembel” secara ilmiah?',
      en: 'What is “Wedhus Gembel” (pyroclastic flow) scientifically?',
    },
    answer: {
      id: 'Secara vulkanologi, wedhus gembel adalah aliran piroklastik—campuran gas vulkanik sangat panas (600°C–800°C), abu halus, dan bongkahan batu pijar yang meluncur cepat menuruni lereng gunung akibat runtuhnya kubah lava dengan kecepatan bisa melampaui 100 km/jam.',
      en: 'Volcanologically, wedhus gembel refers to a pyroclastic density current—a fast-moving mix of superheated volcanic gas (600°C–800°C), fine ash, and glowing rock fragments collapsing from the lava dome at speeds over 100 km/h.',
    },
    mood: 'volcano',
    sourceNote: {
      id: 'Materi Edukasi Vulkanologi BPPTKG Yogyakarta',
      en: 'BPPTKG Yogyakarta Volcanology Education',
    },
  },
  {
    id: 'topic-labuhan',
    question: {
      id: 'Apa makna tradisi Labuhan Merapi bagi budaya Jawa?',
      en: 'What is the cultural meaning of Labuhan Merapi?',
    },
    answer: {
      id: 'Labuhan berasal dari kata “labuh” yang berarti melarung atau mempersembahkan. Ritual tahunan ini merupakan simbol rasa syukur manusia kepada Tuhan Yang Maha Esa atas kesuburan tanah dan doa agar masyarakat Yogyakarta serta lereng Merapi dijauhkan dari marabahaya.',
      en: 'Labuhan comes from the Javanese root meaning to offer in gratitude. This annual rite expresses thankfulness to God for fertile mountain land and prays for the safety and peace of Yogyakarta and Merapi’s villages.',
    },
    mood: 'happy',
    sourceNote: {
      id: 'Dokumentasi Budaya Jawa Lereng Merapi',
      en: 'Merapi Slope Javanese Cultural Documentation',
    },
  },
  {
    id: 'topic-mitigasi',
    question: {
      id: 'Bagaimana cara aman berwisata di kawasan Merapi saat ini?',
      en: 'How can visitors explore the Merapi area safely today?',
    },
    answer: {
      id: 'Selalu periksa tingkat status Gunung Merapi dari BPPTKG (Level I Normal hingga Level IV Awas), patuhi batas radius aman yang ditentukan, gunakan jasa pemandu resmi atau komunitas Jeep lokal, dan kunjungi Museum Petilasan pada pagi hari saat cuaca cerah.',
      en: 'Always check the official BPPTKG Merapi alert level (Level I Normal to Level IV Warning), respect designated safety zones, travel with certified local guides, and visit the Memorial Museum in the morning for clear summit views.',
    },
    mood: 'greeting',
    sourceNote: {
      id: 'Panduan Wisata Aman Taman Nasional Gunung Merapi',
      en: 'Mount Merapi National Park Safe Visit Guide',
    },
  },
  {
    id: 'topic-museum',
    question: {
      id: 'Siapa yang merawat Museum Petilasan Mbah Maridjan sekarang?',
      en: 'Who cares for the Mbah Maridjan Memorial Museum today?',
    },
    answer: {
      id: 'Museum ini dikelola secara gotong royong oleh keluarga almarhum Mbah Maridjan bersama warga penyintas Dusun Kinahrejo dan Paguyuban Pemandu Wisata setempat, agar sejarah dan pesan keteladanannya tetap hidup.',
      en: 'The museum is maintained collaboratively by Mbah Maridjan’s family together with surviving Kinahrejo villagers and the local community tourism association.',
    },
    mood: 'happy',
    sourceNote: {
      id: 'Komunitas Pengelola Situs Petilasan Kinahrejo',
      en: 'Kinahrejo Memorial Site Community Association',
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: {
      id: 'Di dusun manakah letak Museum Petilasan Mbah Maridjan berada?',
      en: 'In which hamlet is the Mbah Maridjan Memorial Museum located?',
    },
    options: [
      { id: 'Dusun Kinahrejo, Cangkringan', en: 'Kinahrejo Hamlet, Cangkringan' },
      { id: 'Dusun Tlogo Putri, Kaliurang', en: 'Tlogo Putri Hamlet, Kaliurang' },
      { id: 'Dusun Selo, Boyolali', en: 'Selo Hamlet, Boyolali' },
      { id: 'Dusun Imogiri, Bantul', en: 'Imogiri Hamlet, Bantul' },
    ],
    correctIndex: 0,
    explanation: {
      id: 'Tepat! Museum ini berdiri di bekas pekarangan Mbah Maridjan di Dusun Kinahrejo, Desa Umbulharjo, Cangkringan, Sleman.',
      en: 'Correct! The museum stands at Mbah Maridjan’s former homestead in Kinahrejo Hamlet, Umbulharjo, Cangkringan, Sleman.',
    },
  },
  {
    id: 'q2',
    question: {
      id: 'Siapakah Sultan Yogyakarta yang mengangkat Mbah Maridjan menjadi Juru Kunci pada tahun 1982?',
      en: 'Which Sultan of Yogyakarta appointed Mbah Maridjan as Caretaker in 1982?',
    },
    options: [
      { id: 'Sri Sultan Hamengkubuwono VIII', en: 'Sultan Hamengkubuwono VIII' },
      { id: 'Sri Sultan Hamengkubuwono IX', en: 'Sultan Hamengkubuwono IX' },
      { id: 'Sri Sultan Hamengkubuwono X', en: 'Sultan Hamengkubuwono X' },
      { id: 'Pangeran Diponegoro', en: 'Prince Diponegoro' },
    ],
    correctIndex: 1,
    explanation: {
      id: 'Benar! Sri Sultan Hamengkubuwono IX mengangkat beliau pada 1982 dengan gelar Mas Penewu Surakso Hargo.',
      en: 'Right! Sultan Hamengkubuwono IX appointed him in 1982 with the title Mas Penewu Surakso Hargo.',
    },
  },
  {
    id: 'q3',
    question: {
      id: 'Apa sebutan ilmiah untuk fenomena “Wedhus Gembel” saat Gunung Merapi erupsi?',
      en: 'What is the scientific term for Merapi’s “Wedhus Gembel” phenomenon?',
    },
    options: [
      { id: 'Hujan Meteor Vulkanik', en: 'Volcanic Meteor Shower' },
      { id: 'Aliran Piroklastik (Awan Panas)', en: 'Pyroclastic Flow (Density Current)' },
      { id: 'Gempa Tektonik Dalam', en: 'Deep Tectonic Earthquake' },
      { id: 'Gletser Kawah', en: 'Crater Glacier' },
    ],
    correctIndex: 1,
    explanation: {
      id: 'Benar! Wedhus Gembel adalah aliran piroklastik berupa gas panas, abu, dan material vulkanik yang meluncur cepat menuruni lereng.',
      en: 'Correct! Wedhus Gembel is a superheated pyroclastic density current of gas, ash, and rock racing downslope.',
    },
  },
  {
    id: 'q4',
    question: {
      id: 'Apa makna utama dari pakaian tradisional Surjan Lurik yang sering dikenakan Mbah Maridjan?',
      en: 'What is the core symbolism of the striped Surjan Lurik attire worn by Mbah Maridjan?',
    },
    options: [
      { id: 'Keteguhan hati, kesederhanaan, dan niat yang lurus', en: 'Steadfastness, humility, and upright intention' },
      { id: 'Pakaian perang prajurit berkuda', en: 'Cavalry battle armor' },
      { id: 'Seragam penambang pasir', en: 'Sand miner uniform' },
      { id: 'Kostum tari modern', en: 'Modern dance costume' },
    ],
    correctIndex: 0,
    explanation: {
      id: 'Tepat sekali! Garis lurus pada kain lurik melambangkan keteguhan prinsip, kesabaran, dan kesederhanaan hidup.',
      en: 'Spot on! The straight woven stripes of lurik represent steadfast principles, patience, and humble living.',
    },
  },
  {
    id: 'q5',
    question: {
      id: 'Pada level status Merapi manakah warga dan pengunjung di zona bahaya wajib segera mengevakuasi diri?',
      en: 'At which Merapi alert level is mandatory evacuation required for hazard zones?',
    },
    options: [
      { id: 'Level I — Normal', en: 'Level I — Normal' },
      { id: 'Level II — Waspada', en: 'Level II — Advisory' },
      { id: 'Level IV — Awas', en: 'Level IV — Warning' },
      { id: 'Semua level tanpa pengecualian', en: 'All levels without exception' },
    ],
    correctIndex: 2,
    explanation: {
      id: 'Benar! Level IV (Awas) adalah tingkat siaga tertinggi yang menandakan potensi erupsi besar atau awan panas sudah sangat dekat/terjadi.',
      en: 'Correct! Level IV (Warning) is the highest alert tier indicating imminent or ongoing major eruptive activity.',
    },
  },
];
