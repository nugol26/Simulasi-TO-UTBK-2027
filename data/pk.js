window.TO_DATA_PK = {
    code: 'PK',
    name: 'Pengetahuan Kuantitatif',
    durationSec: 1800, // 30 menit
    idealPerQuestionSec: 90,
    questions: [
        {
            id: 'PK-1', subtes: 'PK', topic: 'Bilangan & Eksponen',
            text: 'Jika 2^x = 8 dan 3^y = 27, maka nilai dari x^2 + y adalah...',
            options: ['9', '10', '12', '15', '18'], answer: 2,
            exp: '2^x = 2^3 ⇒ x = 3.\n3^y = 3^3 ⇒ y = 3.\nx^2 + y = 3^2 + 3 = 12.'
        },
        {
            id: 'PK-2', subtes: 'PK', topic: 'Geometri Sudut',
            text: 'Sebuah segitiga memiliki besar sudut 2x, 3x, dan 4x. Besar sudut terbesar pada segitiga tersebut adalah...',
            options: ['40°', '60°', '72°', '80°', '90°'], answer: 3,
            exp: '2x + 3x + 4x = 180° ⇒ 9x = 180° ⇒ x = 20°.\nSudut terbesar = 4(20°) = 80°.'
        }
    ]
};
