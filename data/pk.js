window.TO_DATA_PK = {
  "code": "PK",
  "name": "Pengetahuan Kuantitatif",
  "durationSec": 1200,
  "idealPerQuestionSec": 60,
  "questions": [
    {
      "id": "PK-1",
      "subtes": "PK",
      "topic": "Fungsi Kuadrat",
      "text": "Untuk bilangan real a dan b, grafik fungsi $f(x) = x^2 - ax + 7$ melalui titik (2, 3), (b, 12), dan (b + 6, 12). Nilai a + 2b adalah...",
      "options": [
        "2",
        "4",
        "8",
        "12",
        "14"
      ],
      "answer": 0,
      "exp": "Substitusi (2,3): 4 - 2a + 7 = 3 → a = 4. Sumbu simetri x = 2, maka $\\frac{2b + 6}{2} = 2$ → $b = -1$. Jadi a + 2b = 4 + (-2) = 2.",
      "type": "pg"
    },
    {
      "id": "PK-2",
      "subtes": "PK",
      "topic": "Fungsi Kuadrat",
      "text": "Untuk bilangan real p dan q, grafik fungsi $f(x) = x^2 - qx + 11$ melalui titik (3, 2), (p, 6), dan (p + 4, 6). Nilai 2p + q adalah...",
      "options": [
        "5",
        "6",
        "7",
        "8",
        "10"
      ],
      "answer": 3,
      "exp": "Substitusi (3,2): 9 - 3q + 11 = 2 → q = 6. Sumbu simetri x = 3, maka $\\frac{2p + 4}{2} = 3$ → $p = 1$. Jadi 2p + q = 2(1) + 6 = 8.",
      "type": "pg"
    },
    {
      "id": "PK-3",
      "subtes": "PK",
      "topic": "Kecukupan Data",
      "text": "Untuk bilangan real negatif a, di antara a, akar pangkat 3 dari a, dan $a^3$, apakah $a^3$ merupakan bilangan terkecil?\n(1) $-2 < a < -\\frac{1}{9}$\n(2) $-1 < a < 0$",
      "options": [
        "Pernyataan (1) SAJA cukup, (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup, (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup, SATU saja tidak cukup.",
        "Pernyataan (1) SAJA cukup dan (2) SAJA cukup.",
        "Pernyataan (1) dan (2) tidak cukup."
      ],
      "answer": 1,
      "exp": "(1) mencakup $a < -1$ ($a^3$ terkecil) dan $-1 < a < -\\frac{1}{9}$ (bukan terkecil) → tidak cukup. (2) $-1 < a < 0$ selalu membuat $a^3$ bukan yang terkecil (jawaban pasti TIDAK) → cukup.",
      "type": "pg"
    },
    {
      "id": "PK-4",
      "subtes": "PK",
      "topic": "Fungsi Invers & Pertidaksamaan",
      "text": "Diketahui $f^{-1}(x) = (x + 2)^4 + 1$ dengan $x > -2$. Jika memenuhi $2 < f^{-1}(b) < 17$, pernyataan yang benar adalah:\n(1) $b < 0$\n(2) $-1 < b < 0$\n(3) $-1$ merupakan salah satu nilai $b$\n(4) $b$ merupakan bilangan negatif",
      "options": [
        "(1), (2), dan (3)",
        "(1) dan (3)",
        "(2) dan (4)",
        "(1), (2), dan (4)",
        "Semua pilihan"
      ],
      "answer": 3,
      "exp": "$1 < (b+2)^4 < 16$ dengan $b > -2$ → $1 < b+2 < 2$ → $-1 < b < 0$. Karena pertidaksamaan bersifat ketat, $b = -1$ tidak termasuk, sehingga (3) salah. Pernyataan (1), (2), dan (4) benar.",
      "type": "pgk"
    },
    {
      "id": "PK-5",
      "subtes": "PK",
      "topic": "Trigonometri",
      "text": "Diketahui interval sudut 90° < x < 135°. Bandingkan kuantitas:\n$P = \\sin 2x$\n$Q = \\frac{1}{2}$",
      "options": [
        "P > Q",
        "P < Q",
        "P = Q",
        "Tidak dapat ditentukan"
      ],
      "answer": 1,
      "exp": "180° < 2x < 270° (kuadran III), sehingga $\\sin 2x < 0$. Maka $P < 0 < \\frac{1}{2} = Q$.",
      "type": "kuant"
    },
    {
      "id": "PK-6",
      "subtes": "PK",
      "topic": "Limit / Aljabar Fungsi",
      "text": "Jika $f(x) = x^2$, bentuk yang setara dengan $\\frac{f(x + h) - f(x)}{h}$ adalah...",
      "options": [
        "h",
        "2x",
        "2x + h",
        "x + 2h",
        "$2x^2 + h$"
      ],
      "answer": 2,
      "exp": "$\\frac{(x+h)^2 - x^2}{h} = \\frac{2xh + h^2}{h} = 2x + h$.",
      "type": "pg"
    },
    {
      "id": "PK-7",
      "subtes": "PK",
      "topic": "Komposisi Fungsi",
      "text": "Diketahui $f(x) = 2x - 3$ dan $g(x) = x^2 + 1$. Bandingkan kuantitas:\n$P = (g \\circ f)(2)$\n$Q = 2$",
      "options": [
        "P > Q",
        "P < Q",
        "P = Q",
        "Tidak dapat ditentukan"
      ],
      "answer": 2,
      "exp": "$f(2) = 1$ → $g(1) = 1^2 + 1 = 2$. Jadi $P = Q$.",
      "type": "kuant"
    },
    {
      "id": "PK-8",
      "subtes": "PK",
      "topic": "Peluang",
      "text": "Dipilih secara acak satu bilangan dua digit yang kedua digitnya ganjil (1, 3, 5, 7, 9). Peluang digit puluhan kurang dari digit satuan adalah...",
      "options": [
        "$\\frac{1}{10}$",
        "$\\frac{1}{5}$",
        "$\\frac{1}{4}$",
        "$\\frac{1}{3}$",
        "$\\frac{2}{5}$"
      ],
      "answer": 4,
      "exp": "$\\text{Total} = 5 \\times 5 = 25$. Pasangan dengan puluhan $<$ satuan = $\\binom{5}{2} = 10$ → $\\frac{10}{25} = \\frac{2}{5}$.",
      "type": "pg"
    },
    {
      "id": "PK-9",
      "subtes": "PK",
      "topic": "Peluang & Kombinasi",
      "text": "Sebuah kotak berisi kartu bernomor 1 sampai 9. Jika diambil 2 kartu berbeda sekaligus secara acak, peluang jumlah angkanya genap adalah...",
      "options": [
        "$\\frac{3}{9}$",
        "$\\frac{4}{9}$",
        "$\\frac{16}{36}$",
        "$\\frac{18}{36}$",
        "$\\frac{20}{36}$"
      ],
      "answer": 1,
      "exp": "C(5,2) + C(4,2) = 10 + 6 = 16 dari C(9,2) = 36 → $\\frac{16}{36} = \\frac{4}{9}$.",
      "type": "pg"
    },
    {
      "id": "PK-10",
      "subtes": "PK",
      "topic": "Peluang & Kuantitas P/Q",
      "text": "Dipilih secara acak satu bilangan dua digit yang kedua digitnya berbeda dan ganjil. Bandingkan:\nP = Peluang digit puluhan > digit satuan\n$Q = \\frac{1}{3}$",
      "options": [
        "P > Q",
        "P < Q",
        "P = Q",
        "Tidak dapat ditentukan"
      ],
      "answer": 0,
      "exp": "$\\text{Total} = 5 \\times 4 = 20$, yang memenuhi $= 10$ → $P = \\frac{1}{2}$. Karena $\\frac{1}{3} < \\frac{1}{2} < \\frac{2}{3}$, maka $Q < P < 2Q$.",
      "type": "kuant"
    },
    {
      "id": "PK-11",
      "subtes": "PK",
      "topic": "Teori Bilangan",
      "text": "Banyaknya bilangan dua digit yang bersisa 3 jika dibagi 7 adalah... Jawab dengan angka saja.",
      "answer": "13",
      "exp": "$10 \\le 7k + 3 \\le 99$ → $1 \\le k \\le 13$, jadi ada 13 bilangan.",
      "type": "isian"
    },
    {
      "id": "PK-12",
      "subtes": "PK",
      "topic": "Teori Bilangan",
      "text": "Banyaknya bilangan genap positif kurang dari 30 yang bersisa 2 atau 3 jika dibagi 5 adalah k. Bandingkan:\nP = k\nQ = 6",
      "options": [
        "P > Q",
        "P < Q",
        "P = Q",
        "Tidak dapat ditentukan"
      ],
      "answer": 2,
      "exp": "Sisa 2: 2, 12, 22 (3); sisa 3: 8, 18, 28 (3) → k = 6, maka P = Q.",
      "type": "kuant"
    },
    {
      "id": "PK-13",
      "subtes": "PK",
      "topic": "Barisan Geometri",
      "text": "Suatu barisan geometri memiliki rasio -3 dan suku ke-5 sama dengan 1. Pernyataan yang benar:\nTentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut.",
      "exp": "U5 = 81a = 1 → a > 0 ((1) salah). U9 = 81 > 0 ((2) benar). Rasio negatif → hasil kali dua suku berurutan selalu negatif ((4) benar).",
      "type": "bs",
      "statements": [
        {
          "text": "Suku ke-1 negatif",
          "answer": false
        },
        {
          "text": "Suku ke-9 positif",
          "answer": true
        },
        {
          "text": "Jumlah dua suku berurutan negatif",
          "answer": false
        },
        {
          "text": "Hasil kali dua suku berurutan negatif",
          "answer": true
        }
      ]
    },
    {
      "id": "PK-14",
      "subtes": "PK",
      "topic": "Geometri Lingkaran",
      "text": "Perhatikan gambar lingkaran berpusat di O dengan luas 9π berikut:\n<div class=\"my-3 p-3 rounded-2xl bg-[#FAF6F0] text-[#1F3D2B] border border-[#E2D5C3]\"><svg viewBox=\"0 0 260 220\" class=\"h-auto mx-auto\" role=\"img\" aria-label=\"Lingkaran pusat O dengan juring MON\" style=\"width:100%;max-width:260px;height:auto;display:block\"><path d=\"M 130 110 L 199.3 70 A 80 80 0 0 0 130 30 Z\" fill=\"#C8A27A\" fill-opacity=\"0.45\"/><circle cx=\"130\" cy=\"110\" r=\"80\" fill=\"none\" stroke=\"#1F3D2B\" stroke-width=\"2.5\"/><line x1=\"130\" y1=\"110\" x2=\"130\" y2=\"30\" stroke=\"#1F3D2B\" stroke-width=\"2\"/><line x1=\"130\" y1=\"110\" x2=\"199.3\" y2=\"70\" stroke=\"#1F3D2B\" stroke-width=\"2\"/><circle cx=\"130\" cy=\"110\" r=\"3.5\" fill=\"#1F3D2B\"/><circle cx=\"130\" cy=\"30\" r=\"3.5\" fill=\"#1F3D2B\"/><circle cx=\"199.3\" cy=\"70\" r=\"3.5\" fill=\"#1F3D2B\"/><path d=\"M 130 85 A 25 25 0 0 1 151.6 97.5\" fill=\"none\" stroke=\"#1F3D2B\" stroke-width=\"1.5\"/><text x=\"117\" y=\"122\" font-size=\"16\" font-weight=\"bold\" fill=\"#1F3D2B\">O</text><text x=\"125\" y=\"20\" font-size=\"16\" font-weight=\"bold\" fill=\"#1F3D2B\">M</text><text x=\"208\" y=\"74\" font-size=\"16\" font-weight=\"bold\" fill=\"#1F3D2B\">N</text><text x=\"176\" y=\"36\" font-size=\"15\" font-weight=\"bold\" fill=\"#1F3D2B\">busur = π</text></svg></div>\nTitik M dan N pada lingkaran sehingga panjang busur MN = π. Pernyataan yang benar:\n(1) Jari-jari = 3\n(2) Keliling = 6π\n(3) Luas juring MON = 3/2 π\n(4) Sudut MON = 60°",
      "options": [
        "(1), (2), dan (3)",
        "(1) dan (3)",
        "(2) dan (4)",
        "(4) saja",
        "Semua pilihan"
      ],
      "answer": 4,
      "exp": "r = 3, keliling = $6\\pi$, sudut = 60°, luas juring = $\\frac{1}{6}(9\\pi) = \\frac{3}{2}\\pi$. Semua pernyataan benar.",
      "type": "pgk"
    },
    {
      "id": "PK-15",
      "subtes": "PK",
      "topic": "Geometri Lingkaran",
      "text": "Keliling lingkaran berpusat di O adalah $8\\pi$. Titik A dan B pada lingkaran sehingga luas juring AOB = $2\\pi$. Banyak pernyataan yang benar:\n(1) Jari-jari = 4\n(2) Luas lingkaran = $16\\pi$\n(3) Panjang busur AB = $2\\pi$\n(4) Sudut AOB = 45°",
      "options": [
        "0",
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 3,
      "exp": "$r = 4$, luas = $16\\pi$, sudut = $45^\\circ$ (benar); panjang busur = $\\frac{1}{8}(8\\pi) = \\pi$ (salah). Total 3 benar.",
      "type": "pg"
    },
    {
      "id": "PK-16",
      "subtes": "PK",
      "topic": "Bangun Ruang (Kubus)",
      "text": "Perhatikan kubus ABCD.EFGH dengan panjang rusuk 4 cm berikut:\n<div class=\"my-3 p-3 rounded-2xl bg-[#FAF6F0] text-[#1F3D2B] border border-[#E2D5C3]\"><svg viewBox=\"0 0 280 230\" class=\"h-auto mx-auto\" role=\"img\" aria-label=\"Kubus ABCD.EFGH dengan titik K dan L\" style=\"width:100%;max-width:280px;height:auto;display:block\"><g stroke=\"#1F3D2B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"><line x1=\"55\" y1=\"190\" x2=\"105\" y2=\"148\"/><line x1=\"105\" y1=\"148\" x2=\"225\" y2=\"148\"/><line x1=\"105\" y1=\"148\" x2=\"105\" y2=\"43\"/></g><g stroke=\"#1F3D2B\" stroke-width=\"1.2\" opacity=\"0.75\"><line x1=\"55\" y1=\"85\" x2=\"225\" y2=\"43\"/><line x1=\"105\" y1=\"43\" x2=\"175\" y2=\"85\"/><line x1=\"55\" y1=\"85\" x2=\"175\" y2=\"190\"/></g><g stroke=\"#1F3D2B\" stroke-width=\"2\" fill=\"none\"><rect x=\"55\" y=\"85\" width=\"120\" height=\"105\"/><line x1=\"55\" y1=\"85\" x2=\"105\" y2=\"43\"/><line x1=\"175\" y1=\"85\" x2=\"225\" y2=\"43\"/><line x1=\"175\" y1=\"190\" x2=\"225\" y2=\"148\"/><line x1=\"105\" y1=\"43\" x2=\"225\" y2=\"43\"/><line x1=\"225\" y1=\"43\" x2=\"225\" y2=\"148\"/></g><line x1=\"85\" y1=\"111\" x2=\"140\" y2=\"64\" stroke=\"#C8A27A\" stroke-width=\"2.5\"/><circle cx=\"140\" cy=\"64\" r=\"4\" fill=\"#C8A27A\" stroke=\"#1F3D2B\" stroke-width=\"1.5\"/><circle cx=\"85\" cy=\"111\" r=\"4\" fill=\"#C8A27A\" stroke=\"#1F3D2B\" stroke-width=\"1.5\"/><g font-size=\"15\" font-weight=\"bold\" fill=\"#1F3D2B\"><text x=\"42\" y=\"198\">A</text><text x=\"176\" y=\"202\">B</text><text x=\"230\" y=\"152\">C</text><text x=\"92\" y=\"150\">D</text><text x=\"41\" y=\"86\">E</text><text x=\"184\" y=\"80\">F</text><text x=\"230\" y=\"44\">G</text><text x=\"93\" y=\"40\">H</text><text x=\"139\" y=\"54\">L</text><text x=\"72\" y=\"124\">K</text></g></svg></div>\nL adalah perpotongan diagonal EG dan FH. Titik K berada pada garis BE sehingga EK : KB = 1 : 3. Jarak KL adalah...",
      "options": [
        "$\\sqrt{3}$",
        "$\\sqrt{6}$",
        "$\\frac{1}{2}\\sqrt{3}$",
        "$2\\sqrt{6}$",
        "$4\\sqrt{2}$"
      ],
      "answer": 1,
      "exp": "$L(2,2,4)$ dan $K(1,0,3)$ → $KL = \\sqrt{(2-1)^2 + (2-0)^2 + (4-3)^2} = \\sqrt{6}$.",
      "type": "pg"
    },
    {
      "id": "PK-17",
      "subtes": "PK",
      "topic": "Statistika",
      "text": "Data 4, 6, 7, 7, 9, 11, x memiliki rata-rata 8. Banyak pernyataan yang benar:\n(1) x = 12\n(2) Median = 7\n(3) Modus tunggal = 7\n(4) Jangkauan = 8",
      "options": [
        "0",
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 4,
      "exp": "$\\text{Jumlah} = 56 \\rightarrow x = 12$. Urutan: $4, 6, 7, 7, 9, 11, 12$ → median 7, modus 7, jangkauan 8. Semua 4 benar.",
      "type": "pg"
    },
    {
      "id": "PK-18",
      "subtes": "PK",
      "topic": "SPLTV",
      "text": "Jika x + y = 3, y + z = 4, dan x + z = 5, maka nilai xyz adalah... Jawab dengan angka saja.",
      "answer": "6",
      "exp": "$x + y + z = 6 \\rightarrow x = 2,\\ y = 1,\\ z = 3 \\rightarrow xyz = 6$.",
      "type": "isian"
    },
    {
      "id": "PK-19",
      "subtes": "PK",
      "topic": "SPLDV",
      "text": "Sistem persamaan:\n(k - 1)x + 2y = 4\n3x + ky = 6\nmemiliki tak hingga solusi ketika nilai k sama dengan...",
      "options": [
        "-2",
        "-1",
        "1",
        "2",
        "3"
      ],
      "answer": 4,
      "exp": "$\\frac{k-1}{3} = \\frac{2}{k} = \\frac{4}{6} = \\frac{2}{3}$ → $k = 3$.",
      "type": "pg"
    },
    {
      "id": "PK-20",
      "subtes": "PK",
      "topic": "SPLDV & Kuantitas P/Q",
      "text": "Diketahui sistem ax + y = 5 dan 2x - y = 1 memiliki solusi (x, y) dengan x > 0 dan y > 0. Bandingkan:\nP = a\nQ = 2",
      "options": [
        "P > Q",
        "P < Q",
        "P = Q",
        "Tidak dapat ditentukan"
      ],
      "answer": 3,
      "exp": "$x = \\frac{6}{a+2} > 0$ dan $y = 2x - 1 > 0$ → $-2 < a < 10$. Hubungan a dan 2 tidak dapat ditentukan.",
      "type": "kuant"
    }
  ]
};
