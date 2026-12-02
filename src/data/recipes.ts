import type { Recipe } from '../types';

export const RECIPES: Recipe[] = [
  // ================= 10+ LAUK =================
  {
    id: 'ayam-kecap',
    name: 'Ayam Kecap',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/ayam-kecap.jpg?v=2',
    ingredients: [
      { id: 'ayam', name: 'Daging ayam tanpa tulang (paha/dada, potong 2–3 cm)', amount: 100, unit: 'gram', category: 'lauk_protein' },
      { id: 'tahu_putih', name: 'Tahu putih padat (potong dadu 2 cm)', amount: 75, unit: 'gram', category: 'lauk_protein' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'jahe', name: 'Jahe (memarkan)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'kecap_manis', name: 'Kecap manis', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'air', name: 'Air (5 sdm)', amount: 75, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sejumput bila perlu)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Goreng tahu. Tiriskan tahu dan tepuk perlahan dengan tisu dapur hingga permukaannya kering. Panaskan minyak dalam wajan kecil dengan api sedang. Goreng tahu selama 4–5 menit, balik setelah sisi bawahnya keemasan, lalu angkat.',
      'Tumis bumbu. Gunakan sisa minyak di wajan. Tumis bawang merah hingga layu, lalu masukkan bawang putih dan jahe. Aduk sekitar 30 detik hingga harum.',
      'Masak ayam. Masukkan potongan ayam dan aduk selama 2–3 menit hingga permukaannya berubah warna. Tuang air, kecap manis, dan merica. Aduk rata. Saat kuah mulai mendidih, kecilkan api, tutup wajan, lalu masak sekitar 5 menit.',
      'Masukkan tahu dan susutkan kuah. Balik tahu perlahan di dalam kuah. Masak tanpa tutup sekitar 3–5 menit hingga ayam matang seluruhnya dan kuah kecap cukup kental untuk melapisi ayam serta tahu. Jika kuah telanjur menyusut sebelum ayam matang, tambahkan 1–2 sendok makan air dan lanjutkan memasak.',
      'Cicipi dan sajikan. Cicipi setelah kuah mengental karena rasanya akan lebih pekat. Tambahkan garam jika perlu, angkat jahenya, lalu sajikan ayam kecap tahu dengan nasi hangat.'
    ]
  },
  {
    id: 'telur-dadar',
    name: 'Telur Dadar',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/telur-dadar.jpg?v=2',
    ingredients: [
      { id: 'telur', name: 'Telur ayam', amount: 1, unit: 'butir', category: 'lauk_protein' },
      { id: 'bawang_merah', name: 'Bawang merah kecil (iris tipis)', amount: 1, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'daun_bawang', name: 'Daun bawang kecil (iris tipis)', amount: 0.5, unit: 'batang', category: 'sayur_buah' },
      { id: 'cabai_rawit', name: 'Cabai rawit (iris tipis, opsional)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'merica', name: 'Merica bubuk (sejumput, opsional)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdt', category: 'bumbu_dapur' }
    ],
    steps: [
      'Kocok telur. Pecahkan telur ke dalam mangkuk. Tambahkan garam dan merica, lalu kocok dengan garpu hingga putih dan kuningnya menyatu. Masukkan irisan bawang merah, daun bawang, dan cabai jika suka. Aduk rata.',
      'Panaskan minyak. Ratakan minyak di dasar wajan kecil dan panaskan dengan api sedang. Tuang adonan telur. Jika terdengar desis ringan dan tepinya mulai memadat, panasnya sudah pas.',
      'Masak sisi pertama. Ratakan irisan bawang dengan spatula dan biarkan telur matang selama sekitar 1–2 menit. Saat pinggirannya keemasan dan permukaannya hampir padat, selipkan spatula lebar ke bawah dadar lalu balik perlahan.',
      'Matangkan sisi kedua. Masak sekitar 30–60 detik lagi hingga kedua sisi keemasan dan bagian tengahnya matang. Angkat dan sajikan hangat.'
    ]
  },
  {
    id: 'tempe-orek',
    name: 'Tempe Orek',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/tempe-orek.jpg?v=2',
    ingredients: [
      { id: 'tempe', name: 'Tempe', amount: 100, unit: 'gram', category: 'lauk_protein' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (iris tipis)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'cabai_merah', name: 'Cabai merah keriting (iris serong, opsional)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'daun_salam', name: 'Daun salam kecil', amount: 1, unit: 'lembar', category: 'bumbu_dapur' },
      { id: 'lengkuas', name: 'Lengkuas (memarkan)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'kecap_manis', name: 'Kecap manis', amount: 2, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 2, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sejumput, bila perlu)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Potong dan goreng tempe. Potong tempe berbentuk korek api tebal, sekitar ½ × ½ × 3 cm. Panaskan minyak di wajan datar dengan api sedang. Ratakan tempe dalam satu lapisan, lalu goreng selama 5–7 menit sambil sesekali dibalik. Angkat saat permukaannya keemasan dan bagian dalamnya masih empuk.',
      'Tumis bumbu. Sisakan sekitar 1 sendok teh minyak di wajan. Tumis bawang merah hingga layu, lalu masukkan bawang putih, cabai, daun salam, dan lengkuas. Aduk hingga harum.',
      'Masak bumbu kecap. Kecilkan api. Tuang air dan kecap manis, aduk rata, lalu tunggu hingga mulai berbuih. Air membantu kecap melapisi tempe secara merata.',
      'Masukkan tempe. Aduk balik perlahan selama 2–3 menit hingga air menyusut dan kecap melapisi setiap potongan. Cicipi dan tambahkan sedikit garam jika perlu. Begitu tempe tampak mengilap dan bumbunya melekat, matikan api dan sajikan hangat.'
    ]
  },
  {
    id: 'tahu-kecap',
    name: 'Tahu Kecap',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/tahu-kecap.jpg?v=2',
    ingredients: [
      { id: 'tahu_putih', name: 'Tahu putih padat (potong dadu 2 cm)', amount: 125, unit: 'gram', category: 'lauk_protein' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'kecap_manis', name: 'Kecap manis', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air (45 ml)', amount: 3, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'cabai_rawit', name: 'Cabai rawit (iris tipis, opsional)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'garam', name: 'Garam (sejumput bila perlu)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Goreng tahu. Tiriskan tahu, lalu tepuk perlahan dengan tisu dapur hingga permukaannya cukup kering. Panaskan minyak di wajan kecil dengan api sedang. Tata tahu dalam satu lapisan. Tunggu hingga sisi bawahnya keemasan sebelum dibalik agar tahu tetap utuh. Goreng sekitar 5–7 menit, lalu angkat.',
      'Tumis bumbu. Sisakan sekitar 1 sendok teh minyak di wajan. Tumis bawang merah hingga layu. Masukkan bawang putih dan cabai jika suka, lalu aduk hingga harum.',
      'Masak tahu bersama kecap. Kecilkan api. Tuang air, tambahkan kecap manis dan merica, lalu aduk rata. Saat saus mulai mendidih perlahan, masukkan tahu. Masak selama 2–4 menit sambil sesekali membalik tahu agar semua sisinya terlapisi bumbu.',
      'Cicipi dan sajikan. Saat saus sudah mengilap dan melekat pada tahu, cicipi dan tambahkan garam jika perlu. Matikan api selagi masih ada sedikit saus di dasar wajan. Sajikan hangat.'
    ]
  },
  {
    id: 'ayam-goreng-lengkuas',
    name: 'Ayam Goreng Lengkuas',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/ayam-goreng-lengkuas.jpg?v=2',
    ingredients: [
      { id: 'ayam', name: 'Paha ayam bertulang (sekitar 150–180 g)', amount: 1, unit: 'potong', category: 'lauk_protein' },
      { id: 'lengkuas', name: 'Lengkuas segar (kupas & parut)', amount: 25, unit: 'gram', category: 'bumbu_dapur' },
      { id: 'bawang_merah', name: 'Bawang merah', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'kunyit', name: 'Kunyit (kupas)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'ketumbar', name: 'Ketumbar bubuk', amount: 0.5, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'daun_salam', name: 'Daun salam', amount: 1, unit: 'lembar', category: 'bumbu_dapur' },
      { id: 'serai', name: 'Serai (memarkan bagian putihnya)', amount: 0.5, unit: 'batang', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 150, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng (untuk menggoreng di wajan kecil)', amount: 1, unit: 'secukupnya', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Siapkan bumbu. Ulek bawang merah, bawang putih, kunyit, ketumbar, dan garam hingga halus. Parut lengkuas secara terpisah supaya seratnya tetap terasa saat digoreng.',
      'Ungkep ayam. Masukkan ayam, bumbu halus, lengkuas parut, daun salam, serai, dan air ke dalam panci kecil. Didihkan, lalu kecilkan api dan tutup panci. Masak sekitar 20–25 menit sambil membalik ayam sekali. Jika air hampir habis sementara ayam belum matang, tambahkan 1–2 sendok makan air. Untuk memastikan kematangan, ukur bagian daging paling tebal tanpa menyentuh tulang. Suhunya perlu mencapai 74 °C.',
      'Tiriskan ayam dan lengkuas. Angkat ayam ke piring. Keluarkan daun salam dan serai, lalu saring sisa bumbu ungkep. Tekan perlahan ampas lengkuas dengan punggung sendok untuk mengurangi airnya agar lebih mudah garing.',
      'Goreng ayam. Panaskan minyak dengan api sedang. Goreng ayam yang sudah diungkep sekitar 2–3 menit per sisi hingga permukaannya keemasan. Angkat dan tiriskan.',
      'Goreng taburan lengkuas. Kecilkan api, lalu masukkan ampas lengkuas yang sudah ditiriskan. Aduk agar seratnya matang merata. Segera angkat dengan saringan halus saat warnanya keemasan muda karena lengkuas masih akan menggelap setelah diangkat. Tiriskan, lalu taburkan di atas ayam sesaat sebelum disajikan.'
    ]
  },
  {
    id: 'tempe-mendoan',
    name: 'Tempe Mendoan',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/tempe-mendoan.jpg?v=2',
    ingredients: [
      { id: 'tempe', name: 'Tempe (iris melebar 2–3 mm)', amount: 75, unit: 'gram', category: 'lauk_protein' },
      { id: 'tepung_terigu', name: 'Tepung terigu rata (±25 g)', amount: 3, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'daun_bawang', name: 'Daun bawang kecil (iris tipis)', amount: 0.5, unit: 'batang', category: 'sayur_buah' },
      { id: 'bawang_putih', name: 'Bawang putih kecil (haluskan)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'ketumbar', name: 'Ketumbar bubuk', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air (tambahkan bertahap)', amount: 2.5, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng (kedalaman 1–2 cm di wajan kecil)', amount: 1, unit: 'secukupnya', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Buat adonan pelapis. Campurkan tepung terigu, bawang putih, ketumbar, dan garam. Tuang 2 sendok makan air sambil diaduk hingga licin, lalu masukkan daun bawang. Jika adonan masih terlalu pekat, tambahkan sisa air sedikit demi sedikit. Adonan yang pas melapisi tempe secara merata dan menetes perlahan saat diangkat.',
      'Panaskan minyak dan balut tempe. Panaskan minyak dengan api sedang cenderung besar. Teteskan sedikit adonan ke dalam minyak. Jika langsung berbuih dan naik ke permukaan, celupkan irisan tempe satu per satu ke dalam adonan hingga kedua sisinya terlapisi.',
      'Goreng sebentar. Masukkan 1–2 lembar tempe agar mudah dibalik. Goreng sekitar 45–60 detik pada sisi pertama, hingga lapisannya menyatu dan bisa diangkat dengan spatula. Balik sekali, lalu goreng sisi lainnya sekitar 30–60 detik. Angkat saat lapisan tepung sudah matang, berwarna krem kekuningan, dan masih lentur.',
      'Tiriskan dan sajikan. Letakkan mendoan sebentar di atas saringan agar kelebihan minyak menetes. Sajikan hangat saat lapisannya masih lembut.'
    ]
  },
  {
    id: 'telur-balado',
    name: 'Telur Balado',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/telur-balado.jpg?v=2',
    ingredients: [
      { id: 'telur', name: 'Telur ayam', amount: 1, unit: 'butir', category: 'lauk_protein' },
      { id: 'cabai_merah', name: 'Cabai merah keriting', amount: 3, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'cabai_rawit', name: 'Cabai rawit merah (jika suka lebih pedas)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'bawang_merah', name: 'Bawang merah kecil', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih', amount: 0.5, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'tomat', name: 'Tomat merah sedang (±20 g)', amount: 0.25, unit: 'buah', category: 'sayur_buah' },
      { id: 'garam', name: 'Garam (sejumput, sesuaikan selera)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'gula_pasir', name: 'Gula pasir (sejumput, sesuai selera)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 2, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air untuk merebus telur (hingga telur terendam)', amount: 1, unit: 'secukupnya', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Rebus telur. Letakkan telur dalam panci kecil dan tuang air hingga terendam. Setelah air mendidih, kecilkan api dan rebus selama 10 menit. Pindahkan telur ke air dingin selama beberapa menit, lalu kupas dan keringkan permukaannya.',
      'Ulek bumbu balado. Sambil menunggu telur matang, ulek kasar cabai merah, cabai rawit jika dipakai, bawang merah, bawang putih, dan garam. Masukkan tomat terakhir, lalu ulek sebentar agar sambal masih bertekstur.',
      'Goreng telur sebentar. Panaskan minyak di wajan kecil dengan api sedang. Masukkan telur utuh dan balik perlahan selama 2–3 menit sampai beberapa sisinya keemasan. Angkat dan sisakan minyak di wajan.',
      'Matangkan sambal. Tumis bumbu dengan api sedang cenderung kecil. Tambahkan gula dan aduk selama sekitar 4–6 menit hingga aroma langu cabai hilang, air tomat menyusut, dan sambal mengental. Cicipi dan sesuaikan garam.',
      'Balut telur dengan sambal. Masukkan kembali telur ke wajan. Gulingkan perlahan sambil menyendokkan sambal ke permukaannya selama sekitar 1 menit. Angkat dan sajikan hangat bersama sisa sambal baladonya.'
    ]
  },
  {
    id: 'ikan-kembung-goreng',
    name: 'Ikan Kembung Goreng',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/ikan-kembung-goreng.jpg?v=2',
    ingredients: [
      { id: 'ikan_kembung', name: 'Ikan kembung sedang (±150–200 g)', amount: 1, unit: 'ekor', category: 'lauk_protein' },
      { id: 'bawang_putih', name: 'Bawang putih', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'kunyit', name: 'Kunyit (kupas)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'ketumbar', name: 'Ketumbar bubuk', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air (untuk melarutkan bumbu)', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng (kedalaman ±1 cm di wajan)', amount: 1, unit: 'secukupnya', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Siapkan ikan. Buang insang dan isi perut, lalu bersihkan bagian dalam ikan. Tepuk permukaannya dengan tisu dapur hingga kering. Buat 2–3 sayatan dangkal di setiap sisi agar bumbu dapat masuk.',
      'Lumuri dengan bumbu. Ulek bawang putih, kunyit, ketumbar, dan garam. Tambahkan 1 sendok teh air agar bumbu mudah dioleskan. Ratakan pada permukaan ikan, sela sayatan, dan rongga perut. Diamkan sekitar 10 menit di kulkas.',
      'Goreng sisi pertama. Panaskan minyak dengan api sedang. Sisihkan gumpalan bumbu yang berlebih agar tidak cepat gosong, lalu masukkan ikan perlahan. Goreng sekitar 4–5 menit hingga sisi bawahnya keemasan dan mudah dilepas dengan spatula.',
      'Balik dan periksa kematangan. Balik ikan sekali dengan spatula lebar. Goreng sisi lainnya sekitar 3–5 menit, tergantung ketebalan ikan. Periksa bagian paling tebal di belakang kepala. Daging yang matang tampak buram hingga ke dekat tulang dan mudah terurai dengan garpu.',
      'Tiriskan dan sajikan. Angkat ikan dan tiriskan sebentar di atas rak atau saringan agar kulitnya tetap garing. Sajikan hangat.'
    ]
  },
  {
    id: 'empal-daging',
    name: 'Empal Daging',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/empal-daging.jpg?v=2',
    ingredients: [
      { id: 'daging_sapi', name: 'Daging sapi bagian paha (biarkan 1 potong)', amount: 125, unit: 'gram', category: 'lauk_protein' },
      { id: 'bawang_merah', name: 'Bawang merah', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'ketumbar', name: 'Ketumbar bubuk', amount: 0.5, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'gula_merah', name: 'Gula merah (sisir halus)', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'daun_salam', name: 'Daun salam kecil', amount: 1, unit: 'lembar', category: 'bumbu_dapur' },
      { id: 'lengkuas', name: 'Lengkuas (memarkan)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'santan', name: 'Santan cair', amount: 50, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air untuk merebus (hingga daging terendam)', amount: 350, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 2, unit: 'sdm', category: 'bumbu_dapur' }
    ],
    steps: [
      'Rebus daging hingga empuk. Masukkan daging dan air ke panci kecil. Didihkan, lalu kecilkan api dan tutup panci. Rebus perlahan sekitar 40–60 menit. Periksa dengan garpu. Jika masih terasa alot, lanjutkan merebus dan tambahkan air panas bila perlu. Angkat saat garpu mudah menembus daging tetapi potongannya masih utuh. Sisihkan 50 ml air rebusan.',
      'Iris dan gepuk daging. Setelah cukup dingin untuk dipegang, perhatikan arah seratnya. Iris melintang serat setebal sekitar 1 cm agar empal mudah digigit. Pukul perlahan dengan ulekan hingga sedikit pipih dan seratnya meregang.',
      'Ungkep bersama bumbu. Haluskan bawang merah, bawang putih, ketumbar, dan garam. Masukkan ke wajan kecil bersama santan, 50 ml air rebusan, gula merah, daun salam, dan lengkuas. Aduk hingga gula larut, lalu masukkan irisan daging. Masak dengan api kecil sekitar 10–15 menit sambil sesekali membalik daging. Angkat saat cairan menyusut dan bumbu melekat.',
      'Goreng sebentar. Panaskan minyak dengan api sedang cenderung kecil. Goreng empal sekitar 30–60 detik per sisi hingga permukaannya kecokelatan. Bumbu gula merah cepat menggelap, jadi angkat segera setelah pinggirannya sedikit garing agar bagian dalam tetap empuk. Tiriskan dan sajikan hangat.'
    ]
  },
  {
    id: 'perkedel-kentang',
    name: 'Perkedel Kentang',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/perkedel-kentang.jpg?v=2',
    ingredients: [
      { id: 'kentang', name: 'Kentang (setelah dikupas)', amount: 150, unit: 'gram', category: 'sayur_buah' },
      { id: 'bawang_merah', name: 'Bawang merah kecil (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih kecil (iris tipis)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'daun_seledri', name: 'Seledri kecil (iris halus)', amount: 1, unit: 'tangkai', category: 'sayur_buah' },
      { id: 'garam', name: 'Garam', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'telur', name: 'Telur kocok (untuk pelapis)', amount: 1.5, unit: 'sdm', category: 'lauk_protein' },
      { id: 'minyak_goreng', name: 'Minyak goreng (kedalaman 1–2 cm di wajan kecil)', amount: 1, unit: 'secukupnya', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Goreng kentang. Potong kentang setebal sekitar 1 cm, lalu tepuk permukaannya hingga kering. Panaskan minyak dengan api sedang. Goreng kentang selama 8–10 menit sambil sesekali dibalik. Angkat ketika permukaannya kuning keemasan dan bagian tengahnya mudah ditusuk garpu. Tiriskan.',
      'Siapkan bumbu. Kecilkan api, lalu goreng irisan bawang merah dan bawang putih hingga harum dan keemasan muda. Angkat, tiriskan, lalu ulek bersama garam dan merica.',
      'Bentuk perkedel. Lumatkan kentang selagi hangat. Campurkan dengan bumbu halus dan seledri, lalu cicipi untuk menyesuaikan garam. Setelah cukup dingin untuk dipegang, bagi adonan menjadi 3 bagian. Padatkan dan bentuk bulat pipih setebal sekitar 1,5 cm. Rapikan bagian tepi yang retak agar perkedel tetap utuh saat digoreng.',
      'Lapisi telur dan goreng. Panaskan kembali minyak dengan api sedang. Celupkan setiap perkedel ke telur kocok hingga terlapisi tipis, lalu masukkan perlahan ke wajan. Goreng sekitar 2 menit sampai sisi bawahnya kokoh dan keemasan. Balik sekali, lalu goreng sisi lainnya selama 1–2 menit hingga lapisan telur matang merata.',
      'Tiriskan dan sajikan. Angkat menggunakan spatula berlubang dan tiriskan sebentar. Sajikan hangat saat bagian luarnya masih sedikit garing dan bagian dalamnya lembut.'
    ]
  },
  {
    id: 'tongkol-suwir-pedas',
    name: 'Tongkol Suwir Pedas',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/tongkol-suwir-pedas.jpg?v=2',
    ingredients: [
      { id: 'ikan_tongkol', name: 'Tongkol pindang matang (daging tanpa duri)', amount: 100, unit: 'gram', category: 'lauk_protein' },
      { id: 'bawang_merah', name: 'Bawang merah', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'cabai_merah', name: 'Cabai merah keriting', amount: 3, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'cabai_rawit', name: 'Cabai rawit merah (sesuai selera)', amount: 1.5, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'tomat', name: 'Tomat merah sedang (cincang)', amount: 0.25, unit: 'buah', category: 'sayur_buah' },
      { id: 'daun_jeruk', name: 'Daun jeruk (sobek agar aromanya keluar)', amount: 1, unit: 'lembar', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 2, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'gula_pasir', name: 'Gula pasir (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'garam', name: 'Garam (sejumput bila perlu)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Suwir tongkol. Pisahkan daging ikan mengikuti arah seratnya sambil memeriksa sisa duri halus. Biarkan sebagian suwiran berukuran agak besar agar ikan tidak mudah hancur saat ditumis.',
      'Ulek bumbu. Ulek kasar bawang merah, bawang putih, cabai merah keriting, dan cabai rawit. Masukkan tomat cincang terakhir, lalu tekan sebentar agar sarinya keluar.',
      'Tumis bumbu hingga matang. Panaskan minyak dengan api sedang. Masukkan bumbu ulek dan daun jeruk. Tumis sekitar 4–6 menit sambil diaduk hingga aroma langu cabai hilang dan air tomat menyusut.',
      'Masukkan tongkol. Tambahkan suwiran ikan, air, dan gula. Aduk balik perlahan agar bumbu melapisi ikan. Masak dengan api sedang cenderung kecil selama 3–5 menit hingga tongkol panas merata, air menyusut, dan bumbu melekat.',
      'Cicipi dan sajikan. Cicipi suwiran ikan bersama bumbunya. Karena tongkol pindang biasanya sudah asin, tambahkan garam hanya jika perlu. Angkat saat suwiran masih sedikit lembap, lalu sajikan hangat.'
    ]
  },
  {
    id: 'tahu-tempe-bacem',
    name: 'Tahu & Tempe Bacem',
    category: 'lauk',
    defaultServings: 1,
    image: '/images/dishes/tahu-tempe-bacem.jpg?v=2',
    ingredients: [
      { id: 'tahu_putih', name: 'Tahu putih padat (±80 g, belah dua)', amount: 1, unit: 'buah', category: 'lauk_protein' },
      { id: 'tempe', name: 'Tempe (potong 2 iris tebal ±1,5 cm)', amount: 60, unit: 'gram', category: 'lauk_protein' },
      { id: 'air_kelapa', name: 'Air kelapa tawar / air biasa', amount: 150, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'gula_merah', name: 'Gula merah sisir (±10 g)', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'kecap_manis', name: 'Kecap manis', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'daun_salam', name: 'Daun salam', amount: 1, unit: 'lembar', category: 'bumbu_dapur' },
      { id: 'lengkuas', name: 'Lengkuas (memarkan)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'asam_jawa', name: 'Asam jawa (larutkan dengan 1 sdm air hangat & saring)', amount: 0.5, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak untuk menggoreng', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'bawang_merah', name: 'Bawang merah (bumbu halus)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (bumbu halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'ketumbar', name: 'Ketumbar bubuk (bumbu halus)', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (bumbu halus)', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' }
    ],
    steps: [
      'Siapkan kuah bacem. Haluskan bawang merah, bawang putih, ketumbar, dan garam. Masukkan ke dalam panci kecil bersama air kelapa, gula merah, kecap manis, daun salam, lengkuas, dan air asam jawa. Aduk rata.',
      'Ungkep tahu dan tempe. Tata potongan tahu dan tempe dalam satu lapis agar semuanya terkena kuah. Panaskan hingga kuah mulai mendidih, lalu kecilkan api dan tutup panci. Masak selama 20–25 menit. Balik sekali secara perlahan di pertengahan waktu agar bumbu meresap merata dan tahu tetap utuh.',
      'Pekatkan bumbu. Buka tutup panci dan lanjutkan memasak selama 5–10 menit, sampai kuah tinggal sedikit dan melapisi tahu serta tempe. Angkat dan tiriskan sebentar.',
      'Goreng sebentar. Panaskan minyak di wajan dengan api sedang-kecil. Goreng tahu dan tempe sekitar 1 menit per sisi hingga permukaannya kecokelatan. Angkat dan sajikan hangat. Bumbu gula merah cepat menggelap, jadi periksa bagian bawah sebelum membalik.'
    ]
  },

  // ================= 8+ SAYUR =================
  {
    id: 'sayur-bening-bayam',
    name: 'Sayur Bening',
    category: 'sayur',
    defaultServings: 1,
    image: '/images/dishes/sayur-bening-bayam.jpg?v=2',
    ingredients: [
      { id: 'bayam', name: 'Bayam (ambil daun dan batang mudanya)', amount: 50, unit: 'gram', category: 'sayur_buah' },
      { id: 'jagung_manis', name: 'Jagung manis (pipil bijinya)', amount: 1 / 3, unit: 'tongkol', category: 'sayur_buah' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 1.5, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'temu_kunci', name: 'Temu kunci (memarkan, opsional)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 300, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sesuaikan selera)', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' }
    ],
    steps: [
      'Siapkan sayuran. Cuci bayam dan jagung, lalu tiriskan. Jika batang muda bayam cukup panjang, potong sekitar 3 cm dan pisahkan dari daunnya.',
      'Rebus bumbu. Didihkan air dalam panci kecil. Masukkan bawang merah dan temu kunci jika digunakan. Rebus selama 2 menit hingga tercium aromanya.',
      'Masak jagung terlebih dahulu. Masukkan jagung pipil dan garam. Rebus dengan api sedang selama 4–6 menit hingga jagung empuk saat digigit. Cicipi kuah dan sesuaikan garam.',
      'Masukkan bayam terakhir. Masukkan batang muda lebih dahulu dan masak sekitar 30 detik. Tambahkan daun, lalu tekan perlahan agar terendam. Begitu daun layu dan masih hijau segar, sekitar 30–60 detik, matikan api.',
      'Sajikan. Langsung tuang sayur beserta kuahnya ke mangkuk agar bayam tidak terus melunak di panci.'
    ]
  },
  {
    id: 'tumis-kangkung',
    name: 'Tumis Kangkung',
    category: 'sayur',
    defaultServings: 1,
    image: '/images/dishes/tumis-kangkung.jpg?v=2',
    ingredients: [
      { id: 'kangkung', name: 'Kangkung (setelah disiangi)', amount: 100, unit: 'gram', category: 'sayur_buah' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'cabai_merah', name: 'Cabai merah keriting (iris serong, opsional)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sesuaikan selera)', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' }
    ],
    steps: [
      'Siapkan kangkung. Buang pangkal batang yang keras. Potong batang muda sepanjang 4–5 cm dan pisahkan dari pucuk berdaun. Cuci bersih di bawah air mengalir, lalu tiriskan agar tumisan tidak terlalu berair.',
      'Tumis bumbu. Panaskan minyak dengan api sedang. Tumis bawang merah hingga mulai layu, lalu masukkan bawang putih dan cabai jika suka. Aduk hingga harum.',
      'Masak batang lebih dahulu. Besarkan api sedikit. Masukkan batang kangkung dan aduk selama 30–60 detik hingga warnanya berubah hijau cerah.',
      'Masukkan daun dan bumbui. Tambahkan pucuk berdaun dan garam. Tuang 1 sendok makan air di tepi wajan, lalu aduk balik selama 1–2 menit hingga daun layu merata dan batang masih sedikit renyah.',
      'Cicipi dan sajikan. Sesuaikan garam, lalu segera pindahkan tumis kangkung ke piring agar tidak terus melunak di wajan.'
    ]
  },
  {
    id: 'tumis-buncis',
    name: 'Tumis Buncis',
    category: 'sayur',
    defaultServings: 1,
    image: '/images/dishes/tumis-buncis.jpg?v=2',
    ingredients: [
      { id: 'buncis', name: 'Buncis segar', amount: 100, unit: 'gram', category: 'sayur_buah' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'cabai_merah', name: 'Cabai merah keriting (iris serong, opsional)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air (30 ml)', amount: 2, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sesuaikan selera)', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' }
    ],
    steps: [
      'Siapkan buncis. Cuci dan tiriskan buncis. Potong kedua ujungnya, lalu tarik serat di sepanjang sisinya jika ada. Iris serong selebar sekitar ½–1 cm.',
      'Tumis bumbu. Panaskan minyak di wajan kecil dengan api sedang. Tumis bawang merah hingga mulai layu. Tambahkan bawang putih dan cabai jika suka, lalu aduk sampai harum.',
      'Masukkan buncis. Aduk buncis bersama bumbu selama sekitar 1 menit. Tambahkan air dan garam, lalu tutup wajan selama 2 menit agar uap membantu mematangkan buncis.',
      'Cek kematangan dan sajikan. Buka tutup wajan dan aduk selama 1–2 menit hingga air hampir habis. Cicipi satu irisan. Jika masih keras, tambahkan 1 sendok makan air dan masak sebentar lagi. Begitu buncis empuk dan masih sedikit renyah, sesuaikan garam lalu pindahkan ke piring.'
    ]
  },
  {
    id: 'sayur-sop',
    name: 'Sayur Sop',
    category: 'sayur',
    defaultServings: 1,
    image: '/images/dishes/sayur-sop.jpg?v=2',
    ingredients: [
      { id: 'kentang', name: 'Kentang (±60 g, kupas & potong dadu 1,5 cm)', amount: 0.5, unit: 'buah', category: 'sayur_buah' },
      { id: 'wortel', name: 'Wortel (±40 g, iris ½ cm)', amount: 0.5, unit: 'buah', category: 'sayur_buah' },
      { id: 'buncis', name: 'Buncis (±20 g, potong 2–3 cm)', amount: 3, unit: 'batang', category: 'sayur_buah' },
      { id: 'kol', name: 'Kol (±20 g, potong 2–3 cm)', amount: 1, unit: 'lembar', category: 'sayur_buah' },
      { id: 'daun_bawang', name: 'Daun bawang (iris tipis)', amount: 0.5, unit: 'batang', category: 'sayur_buah' },
      { id: 'daun_seledri', name: 'Seledri (iris kasar)', amount: 1, unit: 'tangkai', category: 'sayur_buah' },
      { id: 'bawang_putih', name: 'Bawang putih (memarkan & cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'garam', name: 'Garam (sesuaikan selera)', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 300, unit: 'ml', category: 'bumbu_dapur' }
    ],
    steps: [
      'Siapkan sayuran. Cuci semua sayuran. Kupas dan potong sesuai ukuran pada tabel agar waktu matangnya mudah diatur.',
      'Buat kuah sop. Panaskan minyak dalam panci kecil dengan api sedang. Tumis bawang putih sekitar 30 detik hingga harum dan mulai keemasan. Tuang air, tambahkan merica dan garam, lalu didihkan.',
      'Rebus kentang dan wortel. Masukkan kentang dan wortel terlebih dahulu. Kecilkan api agar kuah mendidih perlahan. Masak sekitar 7–9 menit, hingga garpu bisa menusuk kentang tetapi bagian tengahnya masih sedikit keras.',
      'Masukkan buncis dan kol. Tambahkan buncis dan masak selama 2 menit. Masukkan kol, lalu masak lagi selama 1–2 menit hingga kol mulai layu dan kentang empuk sampai ke tengah.',
      'Tambahkan daun bawang dan seledri. Aduk sebentar, cicipi kuah, dan sesuaikan garam. Matikan api dan sajikan hangat agar aroma seledrinya tetap terasa.'
    ]
  },
  {
    id: 'sayur-asem',
    name: 'Sayur Asem',
    category: 'sayur',
    defaultServings: 1,
    image: '/images/dishes/sayur-asem.jpg?v=2',
    ingredients: [
      { id: 'jagung_manis', name: 'Jagung manis (potong 2–3 bagian)', amount: 1 / 3, unit: 'tongkol', category: 'sayur_buah' },
      { id: 'labu_siam', name: 'Labu siam (kupas & potong dadu 1,5 cm)', amount: 50, unit: 'gram', category: 'sayur_buah' },
      { id: 'kacang_panjang', name: 'Kacang panjang (potong 3–4 cm)', amount: 2, unit: 'batang', category: 'sayur_buah' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (iris tipis)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'daun_salam', name: 'Daun salam', amount: 1, unit: 'lembar', category: 'bumbu_dapur' },
      { id: 'lengkuas', name: 'Lengkuas (memarkan)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'asam_jawa', name: 'Asam jawa (larutkan dengan 1 sdm air hangat & saring)', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sesuaikan selera)', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'gula_merah', name: 'Gula merah (sisir halus)', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air untuk kuah', amount: 350, unit: 'ml', category: 'bumbu_dapur' }
    ],
    steps: [
      'Siapkan sayuran dan asam jawa. Cuci jagung, labu siam, dan kacang panjang, lalu potong sesuai ukuran pada tabel. Remas asam jawa dalam air hangat, lalu saring agar biji dan seratnya terpisah dari larutan.',
      'Rebus jagung bersama bumbu. Didihkan 350 ml air dalam panci kecil. Masukkan jagung, bawang merah, bawang putih, daun salam, dan lengkuas. Rebus dengan api sedang selama 5–7 menit hingga kuah harum dan jagung mulai empuk.',
      'Tambahkan labu siam, lalu kacang panjang. Masukkan labu siam dan masak sekitar 4 menit. Tambahkan kacang panjang, garam, dan gula merah. Masak lagi selama 3–4 menit hingga labu siam mudah ditusuk garpu dan kacang panjang masih sedikit renyah.',
      'Atur rasa asam dan sajikan. Tuang separuh larutan asam jawa, aduk, lalu cicipi kuah. Tambahkan sisanya sedikit demi sedikit sampai rasa asamnya pas. Biarkan kuah mendidih perlahan sekitar 1 menit, lalu angkat dan sajikan hangat.'
    ]
  },
  {
    id: 'capcay-kuah',
    name: 'Capcay',
    category: 'sayur',
    defaultServings: 1,
    image: '/images/dishes/capcay-kuah.jpg?v=3',
    ingredients: [
      { id: 'wortel', name: 'Wortel (±30 g, iris serong 2–3 mm)', amount: 0.5, unit: 'buah', category: 'sayur_buah' },
      { id: 'kembang_kol', name: 'Kembang kol (potong kuntum kecil)', amount: 50, unit: 'gram', category: 'sayur_buah' },
      { id: 'sawi_putih', name: 'Sawi putih (±35 g, pisahkan batang & daun)', amount: 1, unit: 'lembar', category: 'sayur_buah' },
      { id: 'sawi_hijau', name: 'Sawi hijau (±35 g, pisahkan batang & daun)', amount: 2, unit: 'batang', category: 'sayur_buah' },
      { id: 'bawang_putih', name: 'Bawang putih besar (cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'saus_tiram', name: 'Saus tiram', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'air', name: 'Air untuk kuah', amount: 100, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'maizena', name: 'Tepung maizena (larutkan dalam 1 sdm air dingin)', amount: 0.5, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sejumput bila perlu)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Siapkan sayuran. Cuci dan tiriskan semua sayuran. Iris wortel dan potong kembang kol sesuai ukuran pada tabel. Iris bagian batang sawi selebar 1 cm dan potong daunnya selebar 3–4 cm. Pisahkan batang dari daun karena waktu matangnya berbeda.',
      'Tumis bawang dan wortel. Panaskan minyak di wajan dengan api sedang. Tumis bawang putih sekitar 30 detik hingga harum. Masukkan wortel dan kembang kol, lalu aduk selama 1 menit.',
      'Masak sayuran yang lebih keras. Tuang 100 ml air, lalu tambahkan saus tiram dan merica. Setelah kuah mendidih, tutup wajan dan masak selama 2–3 menit. Saat wortel mulai mudah ditusuk garpu, masukkan batang sawi putih dan sawi hijau. Aduk dan masak sekitar 1 menit.',
      'Masukkan daun dan kentalkan kuah. Tambahkan daun sawi, lalu aduk sampai mulai layu. Aduk kembali larutan maizena karena tepungnya mudah mengendap. Saat kuah mendidih perlahan, tuangkan larutan sedikit demi sedikit sambil diaduk. Hentikan ketika kuah cukup kental untuk melapisi sayuran. Masak sekitar 30 detik lagi.',
      'Cicipi dan sajikan. Tambahkan sedikit garam jika perlu karena saus tiram sudah asin. Segera pindahkan capcay ke piring agar sayuran tetap sedikit renyah.'
    ]
  },
  {
    id: 'lodeh-labu-siam',
    name: 'Sayur Lodeh',
    category: 'sayur',
    defaultServings: 1,
    image: '/images/dishes/sayur-lodeh.jpg?v=2',
    ingredients: [
      { id: 'labu_siam', name: 'Labu siam (kupas & potong dadu 1 cm)', amount: 50, unit: 'gram', category: 'sayur_buah' },
      { id: 'kacang_panjang', name: 'Kacang panjang (potong 3–4 cm)', amount: 2, unit: 'batang', category: 'sayur_buah' },
      { id: 'terong_ungu', name: 'Terong ungu (potong setengah lingkaran 1–1,5 cm)', amount: 50, unit: 'gram', category: 'sayur_buah' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (iris tipis)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'daun_salam', name: 'Daun salam', amount: 1, unit: 'lembar', category: 'bumbu_dapur' },
      { id: 'lengkuas', name: 'Lengkuas (memarkan)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'cabai_merah', name: 'Cabai merah keriting (iris serong, opsional)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'santan', name: 'Santan cair', amount: 100, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 150, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sesuaikan selera)', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'gula_pasir', name: 'Gula pasir (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Siapkan sayuran. Cuci labu siam, kacang panjang, dan terong, lalu potong sesuai ukuran pada tabel. Biarkan kulit terong agar potongannya tetap utuh saat dimasak.',
      'Tumis bumbu. Panaskan minyak dalam panci kecil dengan api sedang. Tumis bawang merah hingga layu, lalu masukkan bawang putih, daun salam, lengkuas, dan cabai jika suka. Aduk sebentar hingga harum.',
      'Masak labu siam dan kacang panjang. Tuang 150 ml air dan didihkan. Masukkan labu siam, garam, dan gula. Rebus sekitar 3 menit, lalu tambahkan kacang panjang dan masak 2 menit lagi.',
      'Tambahkan santan dan terong. Kecilkan api. Tuang santan perlahan sambil mengaduk kuah, lalu masukkan terong. Masak selama 4–6 menit hingga kuah bergelembung kecil. Aduk perlahan sesekali agar santan tetap menyatu dan terong tidak hancur.',
      'Cicipi dan sajikan. Periksa potongan labu siam yang paling besar. Jika mudah ditusuk garpu dan terong sudah empuk, cicipi kuahnya dan sesuaikan garam. Matikan api, lalu sajikan hangat.'
    ]
  },
  {
    id: 'oseng-tauge-tahu',
    name: 'Oseng Tauge Tahu',
    category: 'sayur',
    defaultServings: 1,
    image: '/images/dishes/oseng-tauge-tahu.jpg?v=2',
    ingredients: [
      { id: 'tauge', name: 'Tauge kacang hijau', amount: 75, unit: 'gram', category: 'sayur_buah' },
      { id: 'tahu_putih', name: 'Tahu putih padat (potong dadu 1,5 cm)', amount: 100, unit: 'gram', category: 'lauk_protein' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'cabai_merah', name: 'Cabai merah keriting (iris serong, opsional)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'daun_bawang', name: 'Daun bawang kecil (iris serong)', amount: 0.5, unit: 'batang', category: 'sayur_buah' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sesuaikan selera)', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Siapkan tauge dan tahu. Cuci tauge, buang kulit kacang yang terlepas, lalu tiriskan agar tumisan tidak berair. Tepuk potongan tahu perlahan dengan tisu dapur hingga permukaannya cukup kering.',
      'Goreng tahu. Panaskan minyak di wajan datar dengan api sedang. Tata tahu dalam satu lapisan. Biarkan sisi bawahnya keemasan sebelum dibalik agar tahu tidak hancur. Goreng sekitar 5–7 menit hingga beberapa sisinya kecokelatan, lalu angkat.',
      'Tumis bumbu. Gunakan sisa minyak di wajan untuk menumis bawang merah hingga layu. Masukkan bawang putih dan cabai jika suka, lalu aduk hingga harum.',
      'Oseng tahu dan tauge. Masukkan kembali tahu. Tambahkan air, garam, dan merica, lalu aduk perlahan agar bumbunya merata. Besarkan api sedikit, masukkan tauge dan daun bawang, lalu aduk selama 1–2 menit hingga tauge panas merata dan batangnya mulai lentur tetapi masih renyah.',
      'Cicipi dan sajikan. Sesuaikan garam, lalu segera pindahkan ke piring agar tauge tidak terus melunak di wajan.'
    ]
  },

  // ================= 6 HIDANGAN LENGKAP =================
  {
    id: 'soto-ayam',
    name: 'Soto ayam',
    category: 'lengkap',
    defaultServings: 1,
    image: '/images/dishes/soto-ayam.jpg?v=2',
    ingredients: [
      { id: 'ayam', name: 'Paha ayam bertulang (±150 g)', amount: 1, unit: 'potong', category: 'lauk_protein' },
      { id: 'air', name: 'Air', amount: 450, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'bihun', name: 'Bihun kering', amount: 20, unit: 'gram', category: 'bumbu_dapur' },
      { id: 'kol', name: 'Kol (iris tipis)', amount: 1, unit: 'lembar', category: 'sayur_buah' },
      { id: 'serai', name: 'Serai kecil (memarkan)', amount: 1, unit: 'batang', category: 'bumbu_dapur' },
      { id: 'daun_jeruk', name: 'Daun jeruk (sobek sedikit)', amount: 1, unit: 'lembar', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak untuk menumis', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam (sesuaikan selera)', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'daun_bawang', name: 'Daun bawang (iris tipis)', amount: 0.5, unit: 'batang', category: 'sayur_buah' },
      { id: 'jeruk_nipis', name: 'Jeruk nipis (pelengkap, opsional)', amount: 1, unit: 'iris', category: 'sayur_buah' },
      { id: 'bawang_goreng', name: 'Bawang goreng (pelengkap, opsional)', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'bawang_merah', name: 'Bawang merah (bumbu halus)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (bumbu halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'kunyit', name: 'Kunyit segar / ¼ sdt kunyit bubuk (bumbu halus)', amount: 1, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'jahe', name: 'Jahe (bumbu halus)', amount: 0.5, unit: 'cm', category: 'bumbu_dapur' },
      { id: 'ketumbar', name: 'Ketumbar bubuk (bumbu halus)', amount: 0.25, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput, bumbu halus)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Buat kaldu ayam. Masukkan ayam dan 450 ml air ke dalam panci kecil. Panaskan hingga mendidih perlahan, lalu kecilkan api. Angkat busa yang muncul agar kuah lebih jernih.',
      'Tumis bumbu. Sambil menunggu ayam matang, haluskan semua bahan bumbu halus. Panaskan minyak di wajan kecil, lalu tumis bumbu bersama serai dan daun jeruk selama 3–4 menit hingga harum dan aroma kunyit mentah hilang.',
      'Masak kuah soto. Masukkan tumisan bumbu dan garam ke dalam kaldu. Aduk, lalu masak dengan api kecil hingga ayam matang dan empuk, sekitar 25–30 menit sejak air mulai mendidih. Angkat ayam, biarkan agak dingin, lalu pisahkan daging dari tulang dan suwir.',
      'Siapkan bihun dan kol. Seduh bihun sesuai petunjuk kemasan, lalu tiriskan. Masukkan irisan kol ke dalam kuah panas dan masak sekitar 1 menit agar sedikit layu. Cicipi kuah dan sesuaikan garamnya.',
      'Sajikan. Tata bihun dan suwiran ayam dalam mangkuk. Tuangkan kuah panas beserta kol, lalu taburi daun bawang. Tambahkan bawang goreng dan perasan jeruk nipis sesaat sebelum disantap.'
    ]
  },
  {
    id: 'bihun-goreng-sayur',
    name: 'Bihun goreng sayur',
    category: 'lengkap',
    defaultServings: 1,
    image: '/images/dishes/bihun-goreng-sayur.jpg?v=2',
    ingredients: [
      { id: 'bihun', name: 'Bihun beras kering', amount: 60, unit: 'gram', category: 'bumbu_dapur' },
      { id: 'wortel', name: 'Wortel kecil (±25 g, iris korek api)', amount: 0.5, unit: 'buah', category: 'sayur_buah' },
      { id: 'kol', name: 'Kol (±25 g, iris tipis)', amount: 1, unit: 'lembar', category: 'sayur_buah' },
      { id: 'sawi_hijau', name: 'Sawi hijau (±30 g, potong 3 cm, pisahkan batang & daun)', amount: 2, unit: 'batang', category: 'sayur_buah' },
      { id: 'bawang_merah', name: 'Bawang merah (cincang halus)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'kecap_manis', name: 'Kecap manis', amount: 2, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'kecap_asin', name: 'Kecap asin', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'air', name: 'Air untuk menumis', amount: 1, unit: 'sdm', category: 'bumbu_dapur' }
    ],
    steps: [
      'Siapkan bihun. Lunakkan bihun sesuai petunjuk kemasan. Begitu helainya lentur dan mudah dipisahkan, segera tiriskan hingga airnya turun. Bihun akan matang lagi saat ditumis.',
      'Campur bumbu kecap. Aduk kecap manis, kecap asin, merica, dan 1 sdm air dalam mangkuk kecil agar bumbu mudah merata.',
      'Tumis bawang dan sayuran. Panaskan minyak di wajan dengan api sedang. Tumis bawang merah dan bawang putih hingga harum. Masukkan wortel dan batang sawi, lalu tumis sekitar 2 menit. Tambahkan kol dan daun sawi, lalu aduk hingga daunnya mulai layu.',
      'Masukkan bihun. Tuang campuran kecap ke atas bihun di dalam wajan. Gunakan dua spatula untuk mengangkat dan membalik bihun perlahan agar helainya tetap utuh. Masak sekitar 2–3 menit hingga warnanya merata dan cairan terserap.',
      'Cicipi dan sajikan. Jika bihun masih agak keras sementara wajan sudah kering, tambahkan 1 sdm air dan aduk sebentar hingga empuk. Angkat dan sajikan hangat.'
    ]
  },
  {
    id: 'nasi-goreng-telur',
    name: 'Nasi goreng telur',
    category: 'lengkap',
    defaultServings: 1,
    image: '/images/dishes/nasi-goreng-telur.jpg?v=2',
    ingredients: [
      { id: 'beras', name: 'Nasi putih matang dingin (±200 g, agak pera)', amount: 1, unit: 'piring', category: 'bumbu_dapur' },
      { id: 'telur', name: 'Telur ayam', amount: 1, unit: 'butir', category: 'lauk_protein' },
      { id: 'bawang_merah', name: 'Bawang merah (iris tipis)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'cabai_rawit', name: 'Cabai rawit (iris tipis, jika suka pedas)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'kecap_manis', name: 'Kecap manis', amount: 2, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 2, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'garam', name: 'Garam', amount: 0.125, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'daun_bawang', name: 'Daun bawang (iris tipis)', amount: 0.5, unit: 'batang', category: 'sayur_buah' }
    ],
    steps: [
      'Siapkan nasi. Uraikan gumpalan nasi dengan garpu agar bumbu mudah tercampur saat digoreng.',
      'Tumis bumbu. Panaskan minyak dalam wajan dengan api sedang. Tumis bawang merah sekitar 1 menit sampai layu. Masukkan bawang putih dan cabai, lalu aduk hingga harum.',
      'Buat telur orak-arik. Geser bumbu ke tepi wajan. Pecahkan telur di bagian tengah, biarkan sebentar hingga bagian bawahnya mulai mengeras, lalu aduk perlahan sampai membentuk potongan kecil.',
      'Goreng nasi. Masukkan nasi dan besarkan api ke sedang-besar. Aduk bersama telur dan bumbu selama 1–2 menit. Tambahkan kecap manis, garam, dan merica. Aduk lagi sekitar 2 menit sampai warna nasi merata dan seluruh nasi panas.',
      'Selesaikan. Masukkan daun bawang dan aduk sebentar hingga harum. Cicipi, sesuaikan garam jika perlu, lalu angkat dan sajikan hangat.'
    ]
  },
  {
    id: 'mie-goreng-jawa',
    name: 'Mie goreng jawa',
    category: 'lengkap',
    defaultServings: 1,
    image: '/images/dishes/mie-goreng-jawa.jpg?v=2',
    ingredients: [
      { id: 'mie_telur', name: 'Mie telur kering', amount: 75, unit: 'gram', category: 'bumbu_dapur' },
      { id: 'telur', name: 'Telur ayam', amount: 1, unit: 'butir', category: 'lauk_protein' },
      { id: 'kol', name: 'Kol (±25 g, iris tipis)', amount: 1, unit: 'lembar', category: 'sayur_buah' },
      { id: 'sawi_hijau', name: 'Sawi hijau (±30 g, potong 3 cm, pisahkan batang & daun)', amount: 2, unit: 'batang', category: 'sayur_buah' },
      { id: 'daun_bawang', name: 'Daun bawang (iris tipis)', amount: 0.5, unit: 'batang', category: 'sayur_buah' },
      { id: 'kecap_manis', name: 'Kecap manis', amount: 1, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'kecap_asin', name: 'Kecap asin', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air', amount: 2, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 2, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (bumbu halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'bawang_merah', name: 'Bawang merah (bumbu halus)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'kemiri', name: 'Kemiri sangrai (bumbu halus)', amount: 1, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput, bumbu halus)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'cabai_rawit', name: 'Cabai rawit (bumbu halus, jika suka pedas)', amount: 1, unit: 'buah', category: 'bumbu_dapur' }
    ],
    steps: [
      'Rebus mie. Masak mie telur sekitar 1 menit lebih singkat dari petunjuk kemasan. Tiriskan saat mie sudah lentur tetapi masih sedikit kenyal. Mie akan matang kembali saat ditumis.',
      'Tumis bumbu. Ulek semua bahan bumbu halus. Panaskan minyak dengan api sedang, lalu tumis bumbu selama 2–3 menit hingga harum dan bawang matang.',
      'Masak telur dan sayuran. Geser bumbu ke sisi wajan. Pecahkan telur di sisi yang kosong, lalu orak-arik hingga menggumpal. Masukkan batang sawi dan kol, lalu tumis sekitar 1 menit.',
      'Masukkan mie dan kecap. Campur kecap manis, kecap asin, dan air. Masukkan mie serta daun sawi ke wajan, lalu tuang campuran kecap. Aduk sambil mengangkat dan membalik mie selama 1–2 menit hingga warnanya merata, daun sawi layu, dan cairan terserap.',
      'Sajikan. Masukkan daun bawang, aduk sebentar, lalu cicipi. Angkat saat mie masih lembap dan sajikan hangat.'
    ]
  },
  {
    id: 'nasi-gila',
    name: 'Nasi gila',
    category: 'lengkap',
    defaultServings: 1,
    image: '/images/dishes/nasi-gila.jpg?v=2',
    ingredients: [
      { id: 'beras', name: 'Nasi putih hangat (±180 g)', amount: 1, unit: 'piring', category: 'bumbu_dapur' },
      { id: 'telur', name: 'Telur ayam', amount: 1, unit: 'butir', category: 'lauk_protein' },
      { id: 'bakso_sapi', name: 'Bakso sapi siap masak (iris tipis)', amount: 2, unit: 'butir', category: 'lauk_protein' },
      { id: 'sosis_sapi', name: 'Sosis ayam / sapi kecil (iris serong)', amount: 1, unit: 'buah', category: 'lauk_protein' },
      { id: 'kol', name: 'Kol (iris tipis)', amount: 1, unit: 'lembar', category: 'sayur_buah' },
      { id: 'sawi_hijau', name: 'Sawi hijau (potong 3 cm, pisahkan batang & daun)', amount: 1, unit: 'batang', category: 'sayur_buah' },
      { id: 'bawang_merah', name: 'Bawang merah (cincang)', amount: 2, unit: 'butir', category: 'bumbu_dapur' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'cabai_rawit', name: 'Cabai rawit (iris tipis, jika suka pedas)', amount: 1, unit: 'buah', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 2, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'kecap_manis', name: 'Kecap manis (bumbu saus)', amount: 2, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'saus_sambal', name: 'Saus sambal (bumbu saus)', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'saus_tiram', name: 'Saus tiram (bumbu saus)', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'air', name: 'Air (bumbu saus)', amount: 2, unit: 'sdm', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica bubuk (sejumput, bumbu saus)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Campur saus. Aduk kecap manis, saus sambal, saus tiram, air, dan merica dalam mangkuk kecil.',
      'Tumis bumbu dan telur. Panaskan minyak dengan api sedang. Tumis bawang merah, bawang putih, dan cabai sekitar 1 menit hingga harum. Geser ke sisi wajan, lalu pecahkan telur di bagian tengah. Orak-arik hingga telur menggumpal dan matang.',
      'Masak bakso, sosis, dan sayuran. Masukkan irisan bakso dan sosis. Tumis 2–3 menit hingga panas merata. Tambahkan batang sawi dan kol, lalu aduk sekitar 1 menit. Masukkan daun sawi terakhir agar teksturnya tetap terjaga.',
      'Tambahkan saus. Tuang campuran saus dan aduk 1–2 menit hingga bumbu melapisi semua bahan. Sisakan sedikit kuah kental untuk membasahi nasi. Jika tumisan terlalu kering, tambahkan 1 sdm air.',
      'Sajikan. Taruh nasi putih hangat di piring, lalu siram tumisan beserta sausnya di atas nasi. Sajikan selagi panas.'
    ]
  },
  {
    id: 'kwetiau-kuah-telur',
    name: 'Kwetiau kuah telur',
    category: 'lengkap',
    defaultServings: 1,
    image: '/images/dishes/kwetiau-kuah-telur.jpg?v=2',
    ingredients: [
      { id: 'kwetiau', name: 'Kwetiau basah (atau 60 g kwetiau kering)', amount: 150, unit: 'gram', category: 'bumbu_dapur' },
      { id: 'telur', name: 'Telur ayam (kocok lepas)', amount: 1, unit: 'butir', category: 'lauk_protein' },
      { id: 'sawi_hijau', name: 'Sawi hijau (potong 3 cm, pisahkan batang & daun)', amount: 2, unit: 'batang', category: 'sayur_buah' },
      { id: 'bawang_putih', name: 'Bawang putih (cincang halus)', amount: 1, unit: 'siung', category: 'bumbu_dapur' },
      { id: 'daun_bawang', name: 'Daun bawang (iris tipis)', amount: 0.5, unit: 'batang', category: 'sayur_buah' },
      { id: 'kaldu_ayam', name: 'Kaldu ayam tawar / air', amount: 350, unit: 'ml', category: 'bumbu_dapur' },
      { id: 'kecap_asin', name: 'Kecap asin', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'saus_tiram', name: 'Saus tiram', amount: 0.5, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'minyak_goreng', name: 'Minyak goreng', amount: 1, unit: 'sdt', category: 'bumbu_dapur' },
      { id: 'merica', name: 'Merica putih bubuk (sejumput)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true },
      { id: 'garam', name: 'Garam (jika diperlukan)', amount: 0.1, unit: 'sdt', category: 'bumbu_dapur', isNotes: true }
    ],
    steps: [
      'Siapkan kwetiau. Untuk kwetiau basah, pisahkan helainya perlahan. Jika saling menempel, siram sebentar dengan air hangat lalu tiriskan. Untuk kwetiau kering, lunakkan sesuai petunjuk kemasan hingga lentur tetapi masih sedikit kenyal, lalu tiriskan.',
      'Buat kuah. Panaskan minyak dalam panci kecil dengan api sedang. Tumis bawang putih hingga harum. Tuang kaldu, lalu tambahkan kecap asin, saus tiram, dan merica. Aduk hingga rata dan biarkan mendidih.',
      'Masak batang sawi dan telur. Masukkan batang sawi dan masak sekitar 1 menit. Kecilkan api hingga kuah mendidih perlahan. Tuang telur kocok sedikit demi sedikit dengan gerakan melingkar. Tunggu sekitar 15 detik hingga telur mulai mengeras, lalu aduk perlahan satu kali agar terbentuk serat telur.',
      'Masukkan kwetiau dan daun sawi. Aduk perlahan agar helai kwetiau tetap utuh. Masak sekitar 1–2 menit hingga kwetiau panas, daun sawi layu, dan telur matang.',
      'Sajikan. Masukkan daun bawang dan cicipi kuahnya. Tambahkan sedikit garam jika perlu, lalu angkat dan sajikan selagi panas agar tekstur kwetiau tetap kenyal.'
    ]
  }
];

import { getCustomRecipeById } from '../utils/customRecipeStorage';

const BASE_RECIPES_BY_ID = RECIPES.reduce<Record<string, Recipe>>((acc, r) => {
  acc[r.id] = r;
  return acc;
}, {});

export const RECIPES_BY_ID: Record<string, Recipe> = new Proxy(BASE_RECIPES_BY_ID, {
  get(target, prop: string) {
    if (typeof prop === 'string' && prop in target) {
      return target[prop];
    }
    if (typeof prop === 'string') {
      const custom = getCustomRecipeById(prop);
      if (custom) return custom;
    }
    return target[prop as keyof typeof target];
  }
});

export const LAUK_RECIPES = RECIPES.filter(r => r.category === 'lauk');
export const SAYUR_RECIPES = RECIPES.filter(r => r.category === 'sayur');
export const LENGKAP_RECIPES = RECIPES.filter(r => r.category === 'lengkap');
