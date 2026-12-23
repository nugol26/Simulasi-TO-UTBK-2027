window.TO_DATA_PM = {
    code: 'PM',
    name: 'Penalaran Matematika',
    durationSec: 2550, // 42,5 menit
    idealPerQuestionSec: 127,
    questions: [
        {
            id: 'PM-1', subtes: 'PM', topic: 'Aritmetika Sosial',
            text: 'Harga sebuah buku setelah didiskon 20% adalah Rp64.000. Harga buku sebelum diskon adalah...',
            options: ['Rp75.000', 'Rp76.800', 'Rp80.000', 'Rp82.000', 'Rp84.000'], answer: 2,
            exp: 'Harga setelah diskon 20% = 80% × harga awal = Rp64.000.\nHarga awal = Rp64.000 / 0,8 = Rp80.000.'
        },
        {
            id: 'PM-2', subtes: 'PM', topic: 'Peluang & Kombinatorika',
            text: 'Dua buah dadu dilambungkan bersamaan satu kali. Peluang munculnya mata dadu berjumlah 9 adalah...',
            options: ['1/12', '1/9', '1/6', '5/36', '2/9'], answer: 1,
            exp: 'Pasangan mata dadu berjumlah 9: (3,6), (4,5), (5,4), dan (6,3) → 4 kejadian.\nPeluang = 4/36 = 1/9.'
        }
    ]
};
