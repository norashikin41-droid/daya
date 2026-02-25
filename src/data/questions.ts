import { Question, Level } from '../types';

export const QUESTIONS_LEVEL_1: Question[] = [
  {
    id: 1,
    topic: "Inersia",
    text: "Apakah yang dimaksudkan dengan inersia?",
    options: [
      "Kecenderungan objek untuk kekal dalam keadaan asal",
      "Daya yang menarik objek ke pusat bumi",
      "Kadar perubahan halaju",
      "Hasil darab jisim dan halaju"
    ],
    correctAnswer: 0,
    explanation: "Inersia ialah sifat semula jadi sesuatu objek yang cenderung menentang sebarang perubahan kepada keadaan asalnya, sama ada pegun atau bergerak."
  },
  {
    id: 2,
    topic: "Momentum",
    text: "Rumus bagi momentum ialah...",
    options: [
      "p = m / v",
      "p = m + v",
      "p = m * v",
      "p = 1/2 * m * v^2"
    ],
    correctAnswer: 2,
    explanation: "Momentum (p) ditakrifkan sebagai hasil darab jisim (m) dan halaju (v)."
  },
  {
    id: 3,
    topic: "Daya",
    text: "Unit S.I. bagi daya ialah...",
    options: [
      "Joule (J)",
      "Newton (N)",
      "Watt (W)",
      "Pascal (Pa)"
    ],
    correctAnswer: 1,
    explanation: "Daya diukur dalam unit Newton (N), dinamakan sempena Sir Isaac Newton."
  },
  {
    id: 4,
    topic: "Inersia",
    text: "Antara berikut, objek manakah mempunyai inersia paling besar?",
    options: [
      "Sebuah basikal",
      "Sebuah kereta",
      "Sebuah lori tangki minyak",
      "Sebuah motosikal"
    ],
    correctAnswer: 2,
    explanation: "Semakin besar jisim sesuatu objek, semakin besar inersianya."
  },
  {
    id: 5,
    topic: "Momentum",
    text: "Sebuah kereta berjisim 1000kg bergerak dengan halaju 20m/s. Berapakah momentumnya?",
    options: [
      "50 kg m/s",
      "20,000 kg m/s",
      "1,020 kg m/s",
      "200,000 kg m/s"
    ],
    correctAnswer: 1,
    explanation: "p = m * v = 1000 * 20 = 20,000 kg m/s."
  },
  {
    id: 6,
    topic: "Daya",
    text: "Apakah yang berlaku apabila daya bersih bertindak ke atas objek yang pegun?",
    options: [
      "Objek kekal pegun",
      "Objek mula bergerak",
      "Jisim objek bertambah",
      "Inersia objek berkurang"
    ],
    correctAnswer: 1,
    explanation: "Daya bersih menyebabkan perubahan dalam keadaan gerakan objek, seperti memulakan gerakan."
  },
  {
    id: 7,
    topic: "Inersia",
    text: "Mengapakah pemandu perlu memakai tali pinggang keledar?",
    options: [
      "Untuk mengurangkan momentum",
      "Untuk mengatasi kesan inersia semasa berhenti mengejut",
      "Untuk menambah daya geseran",
      "Untuk mengurangkan jisim pemandu"
    ],
    correctAnswer: 1,
    explanation: "Tali pinggang keledar menghalang pemandu daripada terhumban ke hadapan disebabkan inersia apabila kereta berhenti mengejut."
  },
  {
    id: 8,
    topic: "Momentum",
    text: "Dalam perlanggaran kenyal, apakah yang diabadikan?",
    options: [
      "Hanya momentum",
      "Hanya tenaga kinetik",
      "Kedua-dua momentum dan tenaga kinetik",
      "Tiada satu pun di atas"
    ],
    correctAnswer: 2,
    explanation: "Dalam perlanggaran kenyal, kedua-dua jumlah momentum dan jumlah tenaga kinetik adalah diabadikan."
  },
  {
    id: 9,
    topic: "Daya",
    text: "Daya ialah kuantiti...",
    options: [
      "Skalar",
      "Vektor",
      "Asas",
      "Tanpa unit"
    ],
    correctAnswer: 1,
    explanation: "Daya mempunyai magnitud dan arah, maka ia adalah kuantiti vektor."
  },
  {
    id: 10,
    topic: "Inersia",
    text: "Jika jisim sebuah kapal terbang digandakan, inersianya akan...",
    options: [
      "Menjadi separuh",
      "Kekal sama",
      "Menjadi dua kali ganda",
      "Menjadi empat kali ganda"
    ],
    correctAnswer: 2,
    explanation: "Inersia berkadar terus dengan jisim."
  }
];

export const QUESTIONS_LEVEL_2: Question[] = [
  {
    id: 11,
    topic: "Hukum Newton Pertama",
    text: "Hukum Newton Pertama juga dikenali sebagai...",
    options: [
      "Hukum Inersia",
      "Hukum Pecutan",
      "Hukum Tindakan-Tindak Balas",
      "Hukum Graviti"
    ],
    correctAnswer: 0,
    explanation: "Hukum Newton Pertama menyatakan objek kekal pegun atau bergerak dengan halaju seragam kecuali bertindak oleh daya luar."
  },
  {
    id: 12,
    topic: "Hukum Newton Kedua",
    text: "Menurut Hukum Newton Kedua, F = ...",
    options: [
      "m + a",
      "m / a",
      "m * a",
      "v / t"
    ],
    correctAnswer: 2,
    explanation: "F = ma menyatakan daya bersih adalah hasil darab jisim dan pecutan."
  },
  {
    id: 13,
    topic: "Hukum Newton Ketiga",
    text: "Hukum Newton Ketiga menyatakan bahawa bagi setiap tindakan, terdapat tindak balas yang...",
    options: [
      "Sama magnitud dan sama arah",
      "Sama magnitud tetapi bertentangan arah",
      "Berbeza magnitud dan berbeza arah",
      "Sifar"
    ],
    correctAnswer: 1,
    explanation: "Setiap daya tindakan mempunyai daya tindak balas yang sama magnitud tetapi bertentangan arah."
  },
  {
    id: 14,
    topic: "Hukum Newton Kedua",
    text: "Jika daya yang sama dikenakan ke atas objek yang lebih berat, pecutannya akan...",
    options: [
      "Bertambah",
      "Berkurang",
      "Kekal sama",
      "Menjadi sifar"
    ],
    correctAnswer: 1,
    explanation: "Dari F=ma, pecutan a = F/m. Jika m bertambah, a berkurang."
  },
  {
    id: 15,
    topic: "Hukum Newton Ketiga",
    text: "Contoh aplikasi Hukum Newton Ketiga ialah...",
    options: [
      "Sebuah buku di atas meja",
      "Pelancaran roket",
      "Pemandu memakai tali pinggang",
      "Bola bergolek di padang"
    ],
    correctAnswer: 1,
    explanation: "Roket menolak gas ke bawah (tindakan), dan gas menolak roket ke atas (tindak balas)."
  },
  {
    id: 16,
    topic: "Hukum Newton Pertama",
    text: "Sebuah kotak di atas lantai licin tidak bergerak. Ini bermakna...",
    options: [
      "Tiada daya bertindak ke atasnya",
      "Daya paduan adalah sifar",
      "Hanya daya graviti bertindak",
      "Inersianya adalah sifar"
    ],
    correctAnswer: 1,
    explanation: "Apabila daya paduan sifar, objek pegun akan kekal pegun."
  },
  {
    id: 17,
    topic: "Hukum Newton Kedua",
    text: "Daya 10N bertindak ke atas objek 2kg. Berapakah pecutannya?",
    options: [
      "20 m/s^2",
      "5 m/s^2",
      "12 m/s^2",
      "8 m/s^2"
    ],
    correctAnswer: 1,
    explanation: "a = F / m = 10 / 2 = 5 m/s^2."
  },
  {
    id: 18,
    topic: "Hukum Newton Ketiga",
    text: "Apabila anda mendayung sampan ke belakang, sampan bergerak ke hadapan. Ini adalah...",
    options: [
      "Hukum Newton Pertama",
      "Hukum Newton Kedua",
      "Hukum Newton Ketiga",
      "Hukum Archimedes"
    ],
    correctAnswer: 2,
    explanation: "Tindakan menolak air ke belakang menghasilkan tindak balas air menolak sampan ke hadapan."
  },
  {
    id: 19,
    topic: "Hukum Newton Kedua",
    text: "Pecutan sesuatu objek adalah berkadar terus dengan...",
    options: [
      "Jisimnya",
      "Daya bersih yang bertindak",
      "Isipadunya",
      "Ketumpatannya"
    ],
    correctAnswer: 1,
    explanation: "Pecutan (a) berkadar terus dengan daya paduan (F) apabila jisim (m) tetap."
  },
  {
    id: 20,
    topic: "Hukum Newton Pertama",
    text: "Objek yang sedang bergerak akan terus bergerak dengan halaju malar jika...",
    options: [
      "Daya geseran diabaikan",
      "Daya paduan adalah sifar",
      "Daya graviti bertambah",
      "Jisimnya berkurang"
    ],
    correctAnswer: 1,
    explanation: "Ini adalah pernyataan Hukum Newton Pertama."
  }
];

export const QUESTIONS_LEVEL_3: Question[] = [
  {
    id: 21,
    topic: "Impuls",
    text: "Impuls ditakrifkan sebagai...",
    options: [
      "Kadar perubahan momentum",
      "Perubahan momentum",
      "Hasil darab daya dan pecutan",
      "Daya per unit luas"
    ],
    correctAnswer: 1,
    explanation: "Impuls ialah perubahan momentum, atau J = Ft."
  },
  {
    id: 22,
    topic: "Daya Impuls",
    text: "Daya impuls bertambah apabila masa perlanggaran...",
    options: [
      "Bertambah",
      "Berkurang",
      "Kekal sama",
      "Menjadi sifar"
    ],
    correctAnswer: 1,
    explanation: "F = (mv - mu) / t. Jika masa (t) berkurang, daya impuls (F) bertambah."
  },
  {
    id: 23,
    topic: "Graviti",
    text: "Pecutan graviti di Bumi (g) adalah kira-kira...",
    options: [
      "5.0 m/s^2",
      "9.81 m/s^2",
      "1.62 m/s^2",
      "100 m/s^2"
    ],
    correctAnswer: 1,
    explanation: "Nilai piawai bagi pecutan graviti di permukaan Bumi ialah 9.81 m/s^2."
  },
  {
    id: 24,
    topic: "Geseran",
    text: "Daya geseran sentiasa bertindak dalam arah yang...",
    options: [
      "Sama dengan arah gerakan",
      "Bertentangan dengan arah gerakan",
      "Menegak ke atas",
      "Menuju ke pusat Bumi"
    ],
    correctAnswer: 1,
    explanation: "Geseran menentang gerakan antara dua permukaan yang bersentuhan."
  },
  {
    id: 25,
    topic: "Daya Impuls",
    text: "Mengapakah pemain bola sepak memakai pelindung tulang kering?",
    options: [
      "Untuk menambah masa perlanggaran dan mengurangkan daya impuls",
      "Untuk menambah daya impuls",
      "Untuk mengurangkan inersia",
      "Untuk menambah momentum"
    ],
    correctAnswer: 0,
    explanation: "Bahan lembut pada pelindung menambah masa impak, seterusnya mengurangkan daya impuls yang bertindak pada kaki."
  },
  {
    id: 26,
    topic: "Graviti",
    text: "Berat sesuatu objek diukur menggunakan...",
    options: [
      "Neraca tuas",
      "Neraca spring",
      "Pembaris meter",
      "Jam randik"
    ],
    correctAnswer: 1,
    explanation: "Neraca spring mengukur daya tarikan graviti (berat) ke atas objek."
  },
  {
    id: 27,
    topic: "Impuls",
    text: "Seorang pemain tenis memukul bola dengan daya 50N selama 0.1s. Berapakah impulsnya?",
    options: [
      "500 Ns",
      "5 Ns",
      "50.1 Ns",
      "49.9 Ns"
    ],
    correctAnswer: 1,
    explanation: "Impuls J = F * t = 50 * 0.1 = 5 Ns."
  },
  {
    id: 28,
    topic: "Geseran",
    text: "Antara berikut, yang manakah mengurangkan geseran?",
    options: [
      "Menggunakan pelincir",
      "Menambah beban",
      "Menggunakan permukaan kasar",
      "Menambah luas permukaan"
    ],
    correctAnswer: 0,
    explanation: "Pelincir seperti minyak atau gris mengurangkan sentuhan terus antara permukaan, mengurangkan geseran."
  },
  {
    id: 29,
    topic: "Graviti",
    text: "Jika anda berada di Bulan, apakah yang akan berubah?",
    options: [
      "Jisim anda",
      "Berat anda",
      "Inersia anda",
      "Bilangan atom dalam badan anda"
    ],
    correctAnswer: 1,
    explanation: "Jisim adalah tetap, tetapi berat berubah mengikut kekuatan medan graviti (Bulan mempunyai graviti lebih lemah)."
  },
  {
    id: 30,
    topic: "Daya Impuls",
    text: "Zon remuk pada kereta direka untuk...",
    options: [
      "Memendekkan masa perlanggaran",
      "Memanjangkan masa perlanggaran untuk mengurangkan daya impuls",
      "Menjadikan kereta lebih cantik",
      "Menambah kelajuan kereta"
    ],
    correctAnswer: 1,
    explanation: "Zon remuk memanjang masa impak semasa kemalangan, mengurangkan daya impuls yang dialami penumpang."
  }
];

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "Asas Kuasa Gerakan",
    focus: ["Inersia", "Momentum", "Daya"],
    questions: QUESTIONS_LEVEL_1,
    minScore: 8
  },
  {
    id: 2,
    title: "Hukum Pertahanan Newton",
    focus: ["Hukum Newton 1", "Hukum Newton 2", "Hukum Newton 3"],
    questions: QUESTIONS_LEVEL_2,
    minScore: 8
  },
  {
    id: 3,
    title: "Kuasa Impuls & Graviti",
    focus: ["Impuls", "Daya Impuls", "Graviti", "Geseran"],
    questions: QUESTIONS_LEVEL_3,
    minScore: 8
  }
];
