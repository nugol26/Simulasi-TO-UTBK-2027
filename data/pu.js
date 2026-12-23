window.TO_DATA_PU = {
    code: 'PU',
    name: 'Penalaran Umum',
    durationSec: 480, // 8 menit
    idealPerQuestionSec: 48,
    questions: [
        {
            id: 'PU-1', subtes: 'PU', topic: 'Pola Bilangan',
            text: 'Perhatikan barisan bilangan: 3, 6, 12, 24, 48, ... Bilangan selanjutnya adalah...',
            options: ['60', '72', '84', '96', '108'], answer: 3,
            exp: 'Barisan geometri dengan rasio r = 2.\nBilangan selanjutnya = 48 × 2 = 96.'
        },
        {
            id: 'PU-2', subtes: 'PU', topic: 'Silogisme',
            text: 'Semua mahasiswa baru mengikuti orientasi.\nSebagian peserta orientasi membawa laptop.\nSimpulan yang paling tepat adalah...',
            options: [
                'Semua mahasiswa baru membawa laptop.',
                'Sebagian mahasiswa baru pasti membawa laptop.',
                'Semua yang membawa laptop adalah mahasiswa baru.',
                'Tidak dapat ditarik simpulan pasti tentang mahasiswa baru yang membawa laptop.',
                'Tidak ada mahasiswa baru yang membawa laptop.'
            ], answer: 3,
            exp: 'Pernyataan "sebagian peserta orientasi membawa laptop" tidak menjamin irisan pasti dengan mahasiswa baru.'
        }
    ]
};
