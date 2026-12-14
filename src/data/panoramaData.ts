import { PanoramaLocation } from '../types/museum';

export const PANORAMA_LOCATIONS: PanoramaLocation[] = [
  {
    id: 'pano-pendopo',
    code: '01',
    sceneKey: 'pendopo',
    name: {
      id: 'Pelataran & Pendopo Petilasan Mbah Maridjan',
      en: 'Mbah Maridjan Memorial Pendopo & Courtyard',
    },
    shortName: { id: 'Pendopo Utama', en: 'Main Pendopo' },
    elevation: '1.240 mdpl',
    coordinates: '7°35\'00"S 110°26\'51"E',
    defaultYaw: 35,
    mascotGreeting: {
      id: 'Sugeng rawuh di Pendopo Utama Kinahrejo! Geser layar ke kiri atau kanan untuk melihat 360° sekeliling halaman rumah Mbah, mulai dari puncak Merapi di utara hingga prasasti sejarah.',
      en: 'Sugeng rawuh to the Main Pendopo of Kinahrejo! Drag left or right to look 360° around the homestead—from Mount Merapi in the north to the memorial courtyard.',
    },
    relatedMapPinId: 'pin-pendopo',
    hotspots: [
      {
        id: 'hs-pendopo-merapi',
        yaw: 15,
        yPercent: 34,
        title: { id: 'Puncak Gunung Merapi (Utara)', en: 'Mount Merapi Summit (North)' },
        category: { id: 'Bentang Alam', en: 'Landscape' },
        description: {
          id: 'Menghadap tepat ke arah utara, kerucut Gunung Merapi berdiri hanya sekitar 4,5 km dari halaman Pendopo.',
          en: 'Facing directly north, Mount Merapi’s volcanic cone rises just 4.5 km from the Pendopo courtyard.',
        },
        fact: {
          id: 'Pagi hari sebelum pukul 09:00 WIB adalah waktu terbaik melihat kawah Merapi tanpa tertutup kabut.',
          en: 'Early morning before 09:00 WIB offers the clearest views of Merapi’s crater before mountain mist gathers.',
        },
      },
      {
        id: 'hs-pendopo-joglo',
        yaw: 115,
        yPercent: 54,
        title: { id: 'Bangunan Joglo & Tiang Jati', en: 'Joglo Pavilion & Teak Pillars' },
        category: { id: 'Arsitektur Jawa', en: 'Javanese Architecture' },
        description: {
          id: 'Pendopo kayu bergaya Yogyakarta ini berdiri di tapak asli kediaman Mbah Maridjan sebagai ruang doa dan informasi.',
          en: 'This Yogyakarta-style wooden pavilion stands on Mbah Maridjan’s original home footprint as a quiet memorial hall.',
        },
        fact: {
          id: 'Empat tiang utama (soko guru) melambangkan keseimbangan hubungan manusia dengan Tuhan, sesama, dan alam.',
          en: 'Its four central pillars (soko guru) symbolize harmony with God, community, and the natural environment.',
        },
      },
      {
        id: 'hs-pendopo-prasasti',
        yaw: 215,
        yPercent: 60,
        title: { id: 'Prasasti Pengabdian Juru Kunci', en: 'Caretaker Dedication Plaque' },
        category: { id: 'Sejarah Situs', en: 'Site History' },
        description: {
          id: 'Penanda titik sejarah ditemukannya Mbah Maridjan dalam posisi bersujud pada erupsi Oktober 2010.',
          en: 'Memorial marker commemorating where Mbah Maridjan remained in prayer during the October 2010 eruption.',
        },
        fact: {
          id: 'Diabadikan oleh warga Kinahrejo agar pengunjung memahami makna ketulusan tugas dan sejarah dusun.',
          en: 'Preserved by Kinahrejo residents so visitors understand his devotion and the hamlet’s history.',
        },
      },
      {
        id: 'hs-pendopo-edelweiss',
        yaw: 305,
        yPercent: 66,
        title: { id: 'Taman Edelweiss & Pinus Kinahrejo', en: 'Edelweiss & Pine Garden' },
        category: { id: 'Ekologi Merapi', en: 'Merapi Ecology' },
        description: {
          id: 'Bunga Anaphalis javanica (Edelweiss Jawa) dibudidayakan warga di pelataran agar flora lereng gunung tetap lestari.',
          en: 'Cultivated Javanese Edelweiss (Anaphalis javanica) flourishes along the courtyard, aiding mountain conservation.',
        },
        fact: {
          id: 'Edelweiss di sini berasal dari budidaya resmi kelompok tani lereng Merapi, bukan dipetik liar.',
          en: 'These edelweiss plants are sustainably cultivated by local Merapi farmers rather than wild-harvested.',
        },
      },
    ],
    portals: [
      {
        targetLocationId: 'pano-artefak',
        yaw: 255,
        yPercent: 56,
        label: { id: 'Ke Halaman Artefak 2010', en: 'Go to 2010 Relics Yard' },
      },
      {
        targetLocationId: 'pano-masjid',
        yaw: 65,
        yPercent: 58,
        label: { id: 'Ke Masjid Al-Amin', en: 'Go to Al-Amin Mosque' },
      },
    ],
  },
  {
    id: 'pano-artefak',
    code: '02',
    sceneKey: 'artefak',
    name: {
      id: 'Halaman Artefak Erupsi 2010',
      en: '2010 Eruption Relics Courtyard',
    },
    shortName: { id: 'Artefak 2010', en: '2010 Relics' },
    elevation: '1.235 mdpl',
    coordinates: '7°35\'02"S 110°26\'50"E',
    defaultYaw: 95,
    mascotGreeting: {
      id: 'Di halaman ini tersimpan saksi bisu erupsi 26 Oktober 2010. Putar pandangan 360° untuk mengamati rangka sepeda motor, gamelan, dan mobil relawan yang terdampak awan panas.',
      en: 'This courtyard preserves silent witnesses of the October 26, 2010 eruption. Pan 360° to inspect warped motorbikes, gamelan instruments, and the volunteer vehicle.',
    },
    relatedMapPinId: 'pin-relics',
    hotspots: [
      {
        id: 'hs-art-motor',
        yaw: 90,
        yPercent: 62,
        title: { id: 'Rangka Sepeda Motor & Onthel', en: 'Melted Motorbike & Vintage Bicycle' },
        category: { id: 'Artefak 2010', en: '2010 Relic' },
        description: {
          id: 'Kerangka logam kendaraan warga yang terbungkus abu panas lebih dari 600°C hingga ban dan joknya meleleh.',
          en: 'Metal frames of local bikes caught in pyroclastic heat over 600°C, leaving only welded steel skeletons.',
        },
        fact: {
          id: 'Dijaga di atas alas batu agar pengunjung dapat melihat langsung dampak nyata energi termal vulkanik.',
          en: 'Displayed on stone plinths so visitors can observe the real thermal impact of volcanic surges.',
        },
      },
      {
        id: 'hs-art-gamelan',
        yaw: 175,
        yPercent: 60,
        title: { id: 'Perangkat Gamelan Kenong & Dapur', en: 'Gamelan Kenong & Household Relics' },
        category: { id: 'Koleksi Budaya', en: 'Cultural Relic' },
        description: {
          id: 'Alat musik tradisional perunggu serta teko dan piring dapur yang ditemukan kembali dari timbunan pasir vulkanik.',
          en: 'Traditional bronze gamelan pieces alongside kettles and plates recovered from beneath volcanic ash deposits.',
        },
        fact: {
          id: 'Sebagian perunggu gamelan masih memperlihatkan bekas perubahan warna akibat oksidasi panas tinggi.',
          en: 'Several bronze chimes still bear heat-oxidation patina from the 2010 ash cloud.',
        },
      },
      {
        id: 'hs-art-mobil',
        yaw: 270,
        yPercent: 57,
        title: { id: 'Rangka Mobil Relawan', en: 'Volunteer Vehicle Frame' },
        category: { id: 'Saksi Sejarah', en: 'Historical Witness' },
        description: {
          id: 'Kendaraan tim relawan yang turut terdampak saat berupaya mengevakuasi warga Kinahrejo pada malam erupsi.',
          en: 'A volunteer rescue vehicle caught by the sudden surge during evacuation efforts on eruption night.',
        },
        fact: {
          id: 'Menjadi pengingat pentingnya mendengarkan sirine peringatan dini dan batas waktu evakuasi.',
          en: 'Serves as a solemn reminder of why early evacuation before peak surges saves lives.',
        },
      },
    ],
    portals: [
      {
        targetLocationId: 'pano-pendopo',
        yaw: 25,
        yPercent: 56,
        label: { id: 'Kembali ke Pendopo Utama', en: 'Back to Main Pendopo' },
      },
      {
        targetLocationId: 'pano-kaliadem',
        yaw: 325,
        yPercent: 55,
        label: { id: 'Menuju Bunker Kaliadem', en: 'Go to Kaliadem Bunker' },
      },
    ],
  },
  {
    id: 'pano-masjid',
    code: '03',
    sceneKey: 'masjid',
    name: {
      id: 'Masjid Al-Amin Kinahrejo',
      en: 'Al-Amin Mosque of Kinahrejo',
    },
    shortName: { id: 'Masjid Al-Amin', en: 'Al-Amin Mosque' },
    elevation: '1.255 mdpl',
    coordinates: '7°34\'56"S 110°26\'52"E',
    defaultYaw: 140,
    mascotGreeting: {
      id: 'Selamat datang di kawasan Masjid Al-Amin, sekitar 150 meter di sebelah utara Pendopo. Lihatlah lengkungan serambi dan bedug bersejarah yang tetap dirawat warga.',
      en: 'Welcome to Al-Amin Mosque, 150 meters north of the Pendopo. Pan around to see the preserved prayer arches and historic mosque drum.',
    },
    relatedMapPinId: 'pin-mosque',
    hotspots: [
      {
        id: 'hs-masjid-arch',
        yaw: 135,
        yPercent: 52,
        title: { id: 'Serambi & Lengkungan Masjid', en: 'Preserved Mosque Arches' },
        category: { id: 'Situs Ibadah', en: 'Prayer Sanctuary' },
        description: {
          id: 'Bangunan tempat warga Kinahrejo dan Mbah Maridjan rutin beribadah serta bermusyawarah sebelum tahun 2010.',
          en: 'The community sanctuary where Kinahrejo villagers and Mbah Maridjan gathered for daily prayer prior to 2010.',
        },
        fact: {
          id: 'Struktur atap limasan khas Jawa berpadu dengan kubah kecil di bagian puncak masjid.',
          en: 'Combines traditional Javanese limasan roof geometry with a modest summit dome.',
        },
      },
      {
        id: 'hs-masjid-bedug',
        yaw: 225,
        yPercent: 64,
        title: { id: 'Bedug & Kentongan Kayu', en: 'Historic Bedug Drum & Kentongan' },
        category: { id: 'Tradisi Komunitas', en: 'Community Heritage' },
        description: {
          id: 'Alat tabuh tradisional penanda waktu salat sekaligus sarana komunikasi kentongan desa pada masa lalu.',
          en: 'Traditional wooden drum used for prayer calls and community alert signals across the hamlet.',
        },
        fact: {
          id: 'Bunyi kentongan dengan irama khusus dahulu menjadi sistem peringatan dini tradisional warga lereng gunung.',
          en: 'Specific kentongan drum rhythms historically served as an early village alert system.',
        },
      },
      {
        id: 'hs-masjid-pinus',
        yaw: 330,
        yPercent: 45,
        title: { id: 'Hutan Pinus Lereng Utara', en: 'Northern Slope Pine Grove' },
        category: { id: 'Konservasi', en: 'Conservation' },
        description: {
          id: 'Deretan cemara gunung dan pinus yang tumbuh kembali subur di perbatasan Taman Nasional Gunung Merapi.',
          en: 'Mountain casuarina and pine groves thriving once again along the edge of Mount Merapi National Park.',
        },
        fact: {
          id: 'Akar pepohonan di lereng atas berperan penting menahan erosi lahar hujan.',
          en: 'Tree roots on upper slopes play a vital role in stabilizing soil against seasonal rain-lahar erosion.',
        },
      },
    ],
    portals: [
      {
        targetLocationId: 'pano-pendopo',
        yaw: 40,
        yPercent: 58,
        label: { id: 'Kembali ke Pendopo Utama', en: 'Back to Main Pendopo' },
      },
      {
        targetLocationId: 'pano-srimanganti',
        yaw: 300,
        yPercent: 50,
        label: { id: 'Naik ke Jalur Labuhan', en: 'Ascend to Labuhan Trail' },
      },
    ],
  },
  {
    id: 'pano-kaliadem',
    code: '04',
    sceneKey: 'kaliadem',
    name: {
      id: 'Bunker Kaliadem & Gardu Pandang Merapi',
      en: 'Kaliadem Bunker & Merapi Viewpoint',
    },
    shortName: { id: 'Bunker Kaliadem', en: 'Kaliadem Bunker' },
    elevation: '1.100 mdpl',
    coordinates: '7°34\'58"S 110°27\'18"E',
    defaultYaw: 180,
    mascotGreeting: {
      id: 'Kini kita berada di kawasan Bunker Kaliadem, di sisi tenggara Merapi. Di sini pengunjung belajar mengapa mitigasi dan evakuasi dini jauh lebih penting daripada bertahan di zona bahaya.',
      en: 'We are now at Kaliadem Bunker on Merapi’s southeastern slope. Here visitors learn why early evacuation is far safer than sheltering inside hazard zones.',
    },
    relatedMapPinId: 'pin-bunker',
    hotspots: [
      {
        id: 'hs-kal-bunker',
        yaw: 180,
        yPercent: 58,
        title: { id: 'Struktur Bunker Beton 2006', en: '2006 Concrete Bunker Structure' },
        category: { id: 'Mitigasi Bencana', en: 'Disaster Mitigation' },
        description: {
          id: 'Dibangun sebagai ruang berlindung darurat, namun terbukti tidak mampu menahan panas awan piroklastik tahun 2006.',
          en: 'Built as an emergency shelter, it proved unable to withstand extreme pyroclastic heat during the 2006 eruption.',
        },
        fact: {
          id: 'Pelajaran dari Kaliadem mengubah standar kesiapsiagaan: zona merah wajib dikosongkan sebelum erupsi puncak.',
          en: 'Lessons from Kaliadem reshaped safety protocol: red zones must be cleared well ahead of peak eruptions.',
        },
      },
      {
        id: 'hs-kal-gendol',
        yaw: 80,
        yPercent: 54,
        title: { id: 'Alur Sungai Kaligendol & Batu Alien', en: 'Kaligendol Valley & Alien Rock' },
        category: { id: 'Geologi Merapi', en: 'Merapi Geology' },
        description: {
          id: 'Lembah berbatu tempat luncuran material erupsi membentuk lanskap pasir abu-abu dan bongkahan andesit raksasa.',
          en: 'Rocky volcanic valley where eruption deposits carved gray sandbanks and carried giant andesite boulders.',
        },
        fact: {
          id: 'Pasir vulkanik Merapi merupakan bahan bangunan berkualitas tinggi yang turut membantu pembangunan kembali desa.',
          en: 'Volcanic sand from Merapi is mineral-rich and helped support local village reconstruction.',
        },
      },
      {
        id: 'hs-kal-pos',
        yaw: 275,
        yPercent: 46,
        title: { id: 'Papan Radius Aman BPPTKG', en: 'BPPTKG Hazard Radius Signpost' },
        category: { id: 'Edukasi Keselamatan', en: 'Safety Education' },
        description: {
          id: 'Penunjuk jalur evakuasi dan radius jarak aman dari kubah lava Gunung Merapi.',
          en: 'Directional evacuation marker indicating safe perimeter distances from Merapi’s active lava dome.',
        },
        fact: {
          id: 'BPPTKG memantau Merapi 24 jam menggunakan jaringan seismograf, kamera termal, dan GPS deformasi.',
          en: 'BPPTKG monitors Merapi 24/7 via seismographs, thermal cameras, and deformation GPS.',
        },
      },
    ],
    portals: [
      {
        targetLocationId: 'pano-artefak',
        yaw: 25,
        yPercent: 58,
        label: { id: 'Ke Halaman Artefak 2010', en: 'Go to 2010 Relics Yard' },
      },
      {
        targetLocationId: 'pano-srimanganti',
        yaw: 320,
        yPercent: 52,
        label: { id: 'Ke Jalur Labuhan Sri Manganti', en: 'Go to Sri Manganti Trail' },
      },
    ],
  },
  {
    id: 'pano-srimanganti',
    code: '05',
    sceneKey: 'srimanganti',
    name: {
      id: 'Jalur Labuhan Sri Manganti & Panorama Puncak',
      en: 'Sri Manganti Labuhan Trail & Summit View',
    },
    shortName: { id: 'Jalur Labuhan', en: 'Labuhan Trail' },
    elevation: '1.620 mdpl',
    coordinates: '7°34\'12"S 110°26\'48"E',
    defaultYaw: 20,
    mascotGreeting: {
      id: 'Inilah jalur batu bersejarah menuju Pos Sri Manganti, tempat prosesi adat Labuhan Merapi diselenggarakan setiap bulan Rajab dengan penuh syukur dan ketenangan.',
      en: 'This is the historic stone trail toward Sri Manganti Post, where the annual Labuhan Merapi gratitude procession ascends in peaceful reverence.',
    },
    relatedMapPinId: 'pin-volcano',
    hotspots: [
      {
        id: 'hs-sri-lampion',
        yaw: 35,
        yPercent: 52,
        title: { id: 'Jalur Prosesi & Lentera Adat', en: 'Ceremonial Path & Lanterns' },
        category: { id: 'Budaya Jawa', en: 'Javanese Culture' },
        description: {
          id: 'Jalan setapak berbatu yang dilalui abdi dalem Keraton dan warga sambil membawa ubo rampe sesaji syukur.',
          en: 'Stone forest trail walked by royal court elders and villagers carrying ceremonial floral offerings.',
        },
        fact: {
          id: 'Upacara diawali doa bersama di Petilasan Kinahrejo pada pagi hari sebelum rombongan mendaki pelan-pelan.',
          en: 'The procession begins with morning community prayers at Kinahrejo before ascending slowly.',
        },
      },
      {
        id: 'hs-sri-kawah',
        yaw: 195,
        yPercent: 34,
        title: { id: 'Kubah Lava & Kepulan Solfatara', en: 'Lava Dome & Solfatara Plume' },
        category: { id: 'Vulkanologi', en: 'Volcanology' },
        description: {
          id: 'Dari ketinggian ini tampak jelas kepulan uap air dan gas belerang lembut dari kawah puncak Merapi.',
          en: 'From this elevation, gentle white steam and volcanic gas plumes from Merapi’s summit crater are clearly visible.',
        },
        fact: {
          id: 'Merapi termasuk gunung api strato tipe andesitik-basaltik yang selalu membentuk kubah lava baru di puncaknya.',
          en: 'Merapi is an active andesitic stratovolcano famous for continuously building summit lava domes.',
        },
      },
      {
        id: 'hs-sri-sesaji',
        yaw: 290,
        yPercent: 64,
        title: { id: 'Ubo Rampe & Tumpeng Syukur', en: 'Ubo Rampe Offerings & Tumpeng' },
        category: { id: 'Makna Filosofis', en: 'Philosophical Meaning' },
        description: {
          id: 'Kain batik, wewangian bunga, dan tumpeng menjadi ungkapan rasa syukur atas kesuburan tanah Yogyakarta.',
          en: 'Batik cloth, fragrant blossoms, and cone-shaped tumpeng rice express gratitude for fertile highland soil.',
        },
        fact: {
          id: 'Bentuk kerucut tumpeng melambangkan doa yang menjulang tulus ke hadirat Tuhan Yang Maha Esa.',
          en: 'The conical tumpeng shape symbolizes sincere prayers rising heavenward.',
        },
      },
    ],
    portals: [
      {
        targetLocationId: 'pano-masjid',
        yaw: 110,
        yPercent: 58,
        label: { id: 'Turun ke Masjid Al-Amin', en: 'Descend to Al-Amin Mosque' },
      },
      {
        targetLocationId: 'pano-pendopo',
        yaw: 245,
        yPercent: 58,
        label: { id: 'Kembali ke Pendopo Utama', en: 'Return to Main Pendopo' },
      },
    ],
  },
];
