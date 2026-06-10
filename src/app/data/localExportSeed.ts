import type { NocoTableKey, RawRecord } from "../types/streetfood";

// Local export fallback dari file JSON yang kamu kirim.
// Dipakai hanya kalau endpoint tabel belum diisi / API kena throttling, supaya demo tetap hidup.
export const localExportSeed: Partial<Record<NocoTableKey, RawRecord[]>> = {
  "BAHAN_BAKU": [
    {
      "id_bahan": 1,
      "nama_bahan": "Daging Ayam",
      "Menu_Bahans": "48, 112, 113, 114, 115, 116, 117, 118, 119, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 218, 219, 221, 224, 228, 253, 254"
    },
    {
      "id_bahan": 2,
      "nama_bahan": "Daging Bebek",
      "Menu_Bahans": "265, 266, 343, 344, 379, 380, , "
    },
    {
      "id_bahan": 3,
      "nama_bahan": "Jeruk",
      "Menu_Bahans": "108, 242, 264, 351, 390, 416, , "
    },
    {
      "id_bahan": 4,
      "nama_bahan": "Tempe",
      "Menu_Bahans": "43, 366, 367, 383, 400, , "
    },
    {
      "id_bahan": 5,
      "nama_bahan": "Nasi",
      "Menu_Bahans": "1, 3, 6, 9, 25, 27, 31, 33, 36, 41, 47, 65, 66, 69, 77, 89, 91, 105, 107, 111, 124, 126, 215, 270, 272, 274"
    },
    {
      "id_bahan": 6,
      "nama_bahan": "Daging Sapi",
      "Menu_Bahans": "106, 283, , , "
    },
    {
      "id_bahan": 7,
      "nama_bahan": "Telur",
      "Menu_Bahans": "2, 4, 7, 10, 14, 18, 29, 34, 40, 45, 46, 57, 59, 61, 75, 79, 120, 121, 122, 125, 127, 149, 153, 154, 226, 371"
    },
    {
      "id_bahan": 8,
      "nama_bahan": "Jagung",
      "Menu_Bahans": "144, 145, 364, , "
    },
    {
      "id_bahan": 9,
      "nama_bahan": "Pisang",
      "Menu_Bahans": "44, 301, 302, 307, "
    },
    {
      "id_bahan": 10,
      "nama_bahan": "Sosis",
      "Menu_Bahans": "5, 64, 71, 73"
    },
    {
      "id_bahan": 11,
      "nama_bahan": "Cumi",
      "Menu_Bahans": "8, 11, 26, 28, 30, 32, 68, 76, 92, 418, , , "
    },
    {
      "id_bahan": 12,
      "nama_bahan": "Mie",
      "Menu_Bahans": "12, 13, 15, 16, 19, 21, 23, 24, 35, 37, 38, 49, 51, 54, 55, 56, 123, 191, 192, 193, 194, 195, 196, 197, 198, 211"
    },
    {
      "id_bahan": 13,
      "nama_bahan": "Kornet",
      "Menu_Bahans": "17, 20, 39, 52, 60, 62, 67, 74, 78"
    },
    {
      "id_bahan": 14,
      "nama_bahan": "Keju",
      "Menu_Bahans": "22, 50, 53, 58, 63, 70, 323, 325, 332, "
    },
    {
      "id_bahan": 15,
      "nama_bahan": "Tahu",
      "Menu_Bahans": "42, 384, , , , "
    },
    {
      "id_bahan": 16,
      "nama_bahan": "Kentang",
      "Menu_Bahans": "72, 212, 365, 395, , , "
    },
    {
      "id_bahan": 17,
      "nama_bahan": "Teh",
      "Menu_Bahans": "80, 82, 102, 128, 133, 137, 141, 164, 165, 233, 234, 235, 236, 237, 238, 258, 259, 260, 261, 263, 374, 403, 404, 415, , "
    },
    {
      "id_bahan": 18,
      "nama_bahan": "Sayuran",
      "Menu_Bahans": "81, 278, 410, 420, 421, "
    },
    {
      "id_bahan": 19,
      "nama_bahan": "Lemon",
      "Menu_Bahans": "83"
    },
    {
      "id_bahan": 20,
      "nama_bahan": "Kopi",
      "Menu_Bahans": "84, 97, 98, 100, 101, 109, 110, 142, 143, 156, 157, 158, 162, 163, 169, 170, 172, , "
    },
    {
      "id_bahan": 21,
      "nama_bahan": "Susu",
      "Menu_Bahans": "85, 93, 99, 176, 401, , "
    },
    {
      "id_bahan": 22,
      "nama_bahan": "Nutrisari",
      "Menu_Bahans": "86, 103, 402"
    },
    {
      "id_bahan": 23,
      "nama_bahan": "Extra Joss",
      "Menu_Bahans": "87"
    },
    {
      "id_bahan": 24,
      "nama_bahan": "Kuku Bima",
      "Menu_Bahans": "88"
    },
    {
      "id_bahan": 25,
      "nama_bahan": "Udang",
      "Menu_Bahans": "90, 324, 328, 330, 419, , , "
    },
    {
      "id_bahan": 26,
      "nama_bahan": "Jahe",
      "Menu_Bahans": "94, 95, , , "
    },
    {
      "id_bahan": 27,
      "nama_bahan": "STMJ",
      "Menu_Bahans": "96"
    },
    {
      "id_bahan": 28,
      "nama_bahan": "Milo",
      "Menu_Bahans": "104, 134, 136, 171, 352"
    },
    {
      "id_bahan": 29,
      "nama_bahan": "Teh Hijau",
      "Menu_Bahans": "129, 135, 138"
    },
    {
      "id_bahan": 30,
      "nama_bahan": "Bubuk Red Velvet ",
      "Menu_Bahans": "130"
    },
    {
      "id_bahan": 31,
      "nama_bahan": "Bubuk Taro",
      "Menu_Bahans": "131"
    },
    {
      "id_bahan": 32,
      "nama_bahan": "Cokelat ",
      "Menu_Bahans": "132, 160"
    },
    {
      "id_bahan": 33,
      "nama_bahan": "Ovaltine ",
      "Menu_Bahans": "139, 140"
    },
    {
      "id_bahan": 34,
      "nama_bahan": "Makaroni",
      "Menu_Bahans": "146, 147, 148, "
    },
    {
      "id_bahan": 35,
      "nama_bahan": "Tepung Tapioka",
      "Menu_Bahans": "150, 151, 155, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190"
    },
    {
      "id_bahan": 36,
      "nama_bahan": "Bihun",
      "Menu_Bahans": "152"
    },
    {
      "id_bahan": 37,
      "nama_bahan": "Matcha",
      "Menu_Bahans": "159"
    },
    {
      "id_bahan": 38,
      "nama_bahan": "Yakult",
      "Menu_Bahans": "161"
    },
    {
      "id_bahan": 39,
      "nama_bahan": "Tepung Terigu",
      "Menu_Bahans": "166, 167, 168, 173"
    },
    {
      "id_bahan": 40,
      "nama_bahan": "Tepung Beras Ketan",
      "Menu_Bahans": "174"
    },
    {
      "id_bahan": 41,
      "nama_bahan": "Mentega",
      "Menu_Bahans": "175"
    },
    {
      "id_bahan": 42,
      "nama_bahan": "Wonton",
      "Menu_Bahans": "209"
    },
    {
      "id_bahan": 43,
      "nama_bahan": "Bakso",
      "Menu_Bahans": "210, 222, 225, , "
    },
    {
      "id_bahan": 44,
      "nama_bahan": "Ikan",
      "Menu_Bahans": "213, 214, 216"
    },
    {
      "id_bahan": 45,
      "nama_bahan": "Kulit Pangsit",
      "Menu_Bahans": "220, 223, 252, 256, 314, 335, , "
    },
    {
      "id_bahan": 46,
      "nama_bahan": "Kwetiau",
      "Menu_Bahans": "227, , , , , "
    },
    {
      "id_bahan": 47,
      "nama_bahan": "Jamur",
      "Menu_Bahans": "229"
    },
    {
      "id_bahan": 48,
      "nama_bahan": "Rumput Laut",
      "Menu_Bahans": "230, 319, 321"
    },
    {
      "id_bahan": 49,
      "nama_bahan": "Cabai",
      "Menu_Bahans": "231, 232"
    },
    {
      "id_bahan": 50,
      "nama_bahan": "Air Mineral",
      "Menu_Bahans": "239, 262, 373, 405, 417"
    },
    {
      "id_bahan": 51,
      "nama_bahan": "Mangga",
      "Menu_Bahans": "240"
    },
    {
      "id_bahan": 52,
      "nama_bahan": "Strawberry",
      "Menu_Bahans": "241"
    },
    {
      "id_bahan": 53,
      "nama_bahan": "Jambu",
      "Menu_Bahans": "243"
    },
    {
      "id_bahan": 54,
      "nama_bahan": "Iga",
      "Menu_Bahans": "267, 268, 269"
    },
    {
      "id_bahan": 55,
      "nama_bahan": "Oncom",
      "Menu_Bahans": "271, 273"
    },
    {
      "id_bahan": 56,
      "nama_bahan": "Daging Kambing",
      "Menu_Bahans": "284"
    },
    {
      "id_bahan": 57,
      "nama_bahan": "Buah Buahan",
      "Menu_Bahans": "303, 304"
    },
    {
      "id_bahan": 58,
      "nama_bahan": "Roti",
      "Menu_Bahans": "305, 306"
    },
    {
      "id_bahan": 59,
      "nama_bahan": "Kulit Tahu",
      "Menu_Bahans": "318, 326"
    },
    {
      "id_bahan": 60,
      "nama_bahan": "Saus Mentai",
      "Menu_Bahans": "334"
    },
    {
      "id_bahan": 61,
      "nama_bahan": "Lele",
      "Menu_Bahans": "339, 340, 375, 393"
    },
    {
      "id_bahan": 62,
      "nama_bahan": "Babat",
      "Menu_Bahans": "346"
    },
    {
      "id_bahan": 63,
      "nama_bahan": "Kikil",
      "Menu_Bahans": "347, "
    },
    {
      "id_bahan": 64,
      "nama_bahan": "Ati Ayam",
      "Menu_Bahans": "348, 386, 399, , , "
    },
    {
      "id_bahan": 65,
      "nama_bahan": "Ampela Ayam",
      "Menu_Bahans": "349, 387, , , "
    },
    {
      "id_bahan": 66,
      "nama_bahan": "Kulit Ayam",
      "Menu_Bahans": "350, 381, 396, , , "
    },
    {
      "id_bahan": 67,
      "nama_bahan": "Paru",
      "Menu_Bahans": "361"
    },
    {
      "id_bahan": 68,
      "nama_bahan": "Kangkung",
      "Menu_Bahans": "372, 422, 423"
    },
    {
      "id_bahan": 69,
      "nama_bahan": "Usus Ayam",
      "Menu_Bahans": "382, 398, , , "
    },
    {
      "id_bahan": 70,
      "nama_bahan": "Telur Puyuh",
      "Menu_Bahans": "384, 397, "
    },
    {
      "id_bahan": 71,
      "nama_bahan": "Kol",
      "Menu_Bahans": "388, "
    },
    {
      "id_bahan": 72,
      "nama_bahan": "Selada Air",
      "Menu_Bahans": "389, "
    },
    {
      "id_bahan": 73,
      "nama_bahan": "Kerang Ijo",
      "Menu_Bahans": "412"
    },
    {
      "id_bahan": 74,
      "nama_bahan": "Kerang Dara",
      "Menu_Bahans": "413"
    },
    {
      "id_bahan": 75,
      "nama_bahan": "Aneka Kerang Laut",
      "Menu_Bahans": "414, "
    },
    {
      "id_bahan": 76,
      "nama_bahan": "Ceker Ayam",
      "Menu_Bahans": ", "
    },
    {
      "id_bahan": 77,
      "nama_bahan": "Pete",
      "Menu_Bahans": ", "
    },
    {
      "id_bahan": 78,
      "nama_bahan": "Kepala Ayam",
      "Menu_Bahans": ""
    },
    {
      "id_bahan": 79,
      "nama_bahan": "Kerang Tawar",
      "Menu_Bahans": ""
    },
    {
      "id_bahan": 80,
      "nama_bahan": "Ice Cream ",
      "Menu_Bahans": ", "
    }
  ],
  "DAERAH": [
    {
      "id_daerah": "1",
      "nama_daerah": "Aceh",
      "UMKMs": ""
    },
    {
      "id_daerah": "2",
      "nama_daerah": "Bali",
      "UMKMs": ""
    },
    {
      "id_daerah": "3",
      "nama_daerah": "Bandung",
      "UMKMs": ""
    },
    {
      "id_daerah": "4",
      "nama_daerah": "Bangka Belitung",
      "UMKMs": ""
    },
    {
      "id_daerah": "5",
      "nama_daerah": "Banten",
      "UMKMs": ""
    },
    {
      "id_daerah": "6",
      "nama_daerah": "Bengkulu",
      "UMKMs": ""
    },
    {
      "id_daerah": "7",
      "nama_daerah": "Bogor",
      "UMKMs": ""
    },
    {
      "id_daerah": "8",
      "nama_daerah": "Cianjur",
      "UMKMs": ""
    },
    {
      "id_daerah": "9",
      "nama_daerah": "Cirebon",
      "UMKMs": ""
    },
    {
      "id_daerah": "10",
      "nama_daerah": "DI Yogyakarta",
      "UMKMs": ""
    },
    {
      "id_daerah": "11",
      "nama_daerah": "DKI Jakarta",
      "UMKMs": ""
    },
    {
      "id_daerah": "12",
      "nama_daerah": "Garut",
      "UMKMs": ""
    },
    {
      "id_daerah": "13",
      "nama_daerah": "Gorontalo",
      "UMKMs": ""
    },
    {
      "id_daerah": "14",
      "nama_daerah": "Jakarta",
      "UMKMs": ""
    },
    {
      "id_daerah": "15",
      "nama_daerah": "Jambi",
      "UMKMs": ""
    },
    {
      "id_daerah": "16",
      "nama_daerah": "Jawa Barat",
      "UMKMs": ""
    },
    {
      "id_daerah": "17",
      "nama_daerah": "Jawa Tengah",
      "UMKMs": ""
    },
    {
      "id_daerah": "18",
      "nama_daerah": "Jawa Timur",
      "UMKMs": ""
    },
    {
      "id_daerah": "19",
      "nama_daerah": "Kalimantan Barat",
      "UMKMs": ""
    },
    {
      "id_daerah": "20",
      "nama_daerah": "Kalimantan Selatan",
      "UMKMs": ""
    },
    {
      "id_daerah": "21",
      "nama_daerah": "Kalimantan Tengah",
      "UMKMs": ""
    },
    {
      "id_daerah": "22",
      "nama_daerah": "Kalimantan Timur",
      "UMKMs": ""
    },
    {
      "id_daerah": "23",
      "nama_daerah": "Kalimantan Utara",
      "UMKMs": ""
    },
    {
      "id_daerah": "24",
      "nama_daerah": "Karawang",
      "UMKMs": ""
    },
    {
      "id_daerah": "25",
      "nama_daerah": "Kepulauan Riau",
      "UMKMs": ""
    },
    {
      "id_daerah": "26",
      "nama_daerah": "Lampung",
      "UMKMs": ""
    },
    {
      "id_daerah": "27",
      "nama_daerah": "Makassar",
      "UMKMs": ""
    },
    {
      "id_daerah": "28",
      "nama_daerah": "Malang",
      "UMKMs": ""
    },
    {
      "id_daerah": "29",
      "nama_daerah": "Maluku",
      "UMKMs": ""
    },
    {
      "id_daerah": "30",
      "nama_daerah": "Maluku Utara",
      "UMKMs": ""
    },
    {
      "id_daerah": "31",
      "nama_daerah": "Manado",
      "UMKMs": ""
    },
    {
      "id_daerah": "32",
      "nama_daerah": "Medan",
      "UMKMs": ""
    },
    {
      "id_daerah": "33",
      "nama_daerah": "Nusa Tenggara Barat",
      "UMKMs": ""
    },
    {
      "id_daerah": "34",
      "nama_daerah": "Nusa Tenggara Timur",
      "UMKMs": ""
    },
    {
      "id_daerah": "35",
      "nama_daerah": "Padang",
      "UMKMs": ""
    },
    {
      "id_daerah": "36",
      "nama_daerah": "Palembang",
      "UMKMs": ""
    },
    {
      "id_daerah": "37",
      "nama_daerah": "Papua",
      "UMKMs": ""
    },
    {
      "id_daerah": "38",
      "nama_daerah": "Papua Barat",
      "UMKMs": ""
    },
    {
      "id_daerah": "39",
      "nama_daerah": "Papua Barat Daya",
      "UMKMs": ""
    },
    {
      "id_daerah": "40",
      "nama_daerah": "Papua Pegunungan",
      "UMKMs": ""
    },
    {
      "id_daerah": "41",
      "nama_daerah": "Papua Selatan",
      "UMKMs": ""
    },
    {
      "id_daerah": "42",
      "nama_daerah": "Papua Tengah",
      "UMKMs": ""
    },
    {
      "id_daerah": "43",
      "nama_daerah": "Riau",
      "UMKMs": ""
    },
    {
      "id_daerah": "44",
      "nama_daerah": "Semarang",
      "UMKMs": ""
    },
    {
      "id_daerah": "45",
      "nama_daerah": "Solo",
      "UMKMs": ""
    },
    {
      "id_daerah": "46",
      "nama_daerah": "Sukabumi",
      "UMKMs": ""
    },
    {
      "id_daerah": "47",
      "nama_daerah": "Sulawesi Barat",
      "UMKMs": ""
    },
    {
      "id_daerah": "48",
      "nama_daerah": "Sulawesi Selatan",
      "UMKMs": ""
    },
    {
      "id_daerah": "49",
      "nama_daerah": "Sulawesi Tengah",
      "UMKMs": ""
    },
    {
      "id_daerah": "50",
      "nama_daerah": "Sulawesi Tenggara",
      "UMKMs": ""
    },
    {
      "id_daerah": "51",
      "nama_daerah": "Sulawesi Utara",
      "UMKMs": ""
    },
    {
      "id_daerah": "52",
      "nama_daerah": "Sumatera Barat",
      "UMKMs": ""
    },
    {
      "id_daerah": "53",
      "nama_daerah": "Sumatera Selatan",
      "UMKMs": ""
    },
    {
      "id_daerah": "54",
      "nama_daerah": "Sumatera Utara",
      "UMKMs": ""
    },
    {
      "id_daerah": "55",
      "nama_daerah": "Sumedang",
      "UMKMs": ""
    },
    {
      "id_daerah": "56",
      "nama_daerah": "Surabaya",
      "UMKMs": ""
    },
    {
      "id_daerah": "57",
      "nama_daerah": "Tasikmalaya",
      "UMKMs": ""
    },
    {
      "id_daerah": "58",
      "nama_daerah": "Yogyakarta",
      "UMKMs": ""
    }
  ],
  "DETAIL_OPERASIONAL": [
    {
      "id_detail": 1,
      "id_umkm": "1",
      "id_hari": "1",
      "id_jam": "1"
    },
    {
      "id_detail": 2,
      "id_umkm": "1",
      "id_hari": "2",
      "id_jam": "1"
    },
    {
      "id_detail": 3,
      "id_umkm": "1",
      "id_hari": "3",
      "id_jam": "1"
    },
    {
      "id_detail": 4,
      "id_umkm": "1",
      "id_hari": "4",
      "id_jam": "1"
    },
    {
      "id_detail": 5,
      "id_umkm": "1",
      "id_hari": "5",
      "id_jam": "1"
    },
    {
      "id_detail": 6,
      "id_umkm": "1",
      "id_hari": "6",
      "id_jam": "1"
    },
    {
      "id_detail": 7,
      "id_umkm": "1",
      "id_hari": "7",
      "id_jam": "2"
    },
    {
      "id_detail": 8,
      "id_umkm": "2",
      "id_hari": "1",
      "id_jam": "3"
    },
    {
      "id_detail": 9,
      "id_umkm": "2",
      "id_hari": "2",
      "id_jam": "3"
    },
    {
      "id_detail": 10,
      "id_umkm": "2",
      "id_hari": "3",
      "id_jam": "3"
    },
    {
      "id_detail": 11,
      "id_umkm": "2",
      "id_hari": "4",
      "id_jam": "3"
    },
    {
      "id_detail": 12,
      "id_umkm": "2",
      "id_hari": "5",
      "id_jam": "3"
    },
    {
      "id_detail": 13,
      "id_umkm": "2",
      "id_hari": "6",
      "id_jam": "3"
    },
    {
      "id_detail": 14,
      "id_umkm": "2",
      "id_hari": "7",
      "id_jam": "3"
    },
    {
      "id_detail": 15,
      "id_umkm": "3",
      "id_hari": "1",
      "id_jam": "4"
    },
    {
      "id_detail": 16,
      "id_umkm": "3",
      "id_hari": "2",
      "id_jam": "4"
    },
    {
      "id_detail": 17,
      "id_umkm": "3",
      "id_hari": "3",
      "id_jam": "4"
    },
    {
      "id_detail": 18,
      "id_umkm": "3",
      "id_hari": "4",
      "id_jam": "4"
    },
    {
      "id_detail": 19,
      "id_umkm": "3",
      "id_hari": "5",
      "id_jam": "4"
    },
    {
      "id_detail": 20,
      "id_umkm": "3",
      "id_hari": "6",
      "id_jam": "4"
    },
    {
      "id_detail": 21,
      "id_umkm": "3",
      "id_hari": "7",
      "id_jam": "4"
    },
    {
      "id_detail": 22,
      "id_umkm": "5",
      "id_hari": "1",
      "id_jam": "5"
    },
    {
      "id_detail": 23,
      "id_umkm": "5",
      "id_hari": "2",
      "id_jam": "5"
    },
    {
      "id_detail": 24,
      "id_umkm": "5",
      "id_hari": "3",
      "id_jam": "5"
    },
    {
      "id_detail": 25,
      "id_umkm": "5",
      "id_hari": "4",
      "id_jam": "5"
    },
    {
      "id_detail": 26,
      "id_umkm": "5",
      "id_hari": "5",
      "id_jam": "5"
    },
    {
      "id_detail": 27,
      "id_umkm": "5",
      "id_hari": "6",
      "id_jam": "5"
    },
    {
      "id_detail": 28,
      "id_umkm": "5",
      "id_hari": "7",
      "id_jam": null
    },
    {
      "id_detail": 29,
      "id_umkm": "6",
      "id_hari": "1",
      "id_jam": "6"
    },
    {
      "id_detail": 30,
      "id_umkm": "6",
      "id_hari": "2",
      "id_jam": "6"
    },
    {
      "id_detail": 31,
      "id_umkm": "6",
      "id_hari": "3",
      "id_jam": "6"
    },
    {
      "id_detail": 32,
      "id_umkm": "6",
      "id_hari": "4",
      "id_jam": "6"
    },
    {
      "id_detail": 33,
      "id_umkm": "6",
      "id_hari": "5",
      "id_jam": "6"
    },
    {
      "id_detail": 34,
      "id_umkm": "6",
      "id_hari": "6",
      "id_jam": "6"
    },
    {
      "id_detail": 35,
      "id_umkm": "6",
      "id_hari": "7",
      "id_jam": "6"
    },
    {
      "id_detail": 36,
      "id_umkm": "7",
      "id_hari": "1",
      "id_jam": "7"
    },
    {
      "id_detail": 37,
      "id_umkm": "7",
      "id_hari": "2",
      "id_jam": "7"
    },
    {
      "id_detail": 38,
      "id_umkm": "7",
      "id_hari": "3",
      "id_jam": "7"
    },
    {
      "id_detail": 39,
      "id_umkm": "7",
      "id_hari": "4",
      "id_jam": "7"
    },
    {
      "id_detail": 40,
      "id_umkm": "7",
      "id_hari": "5",
      "id_jam": "7"
    },
    {
      "id_detail": 41,
      "id_umkm": "7",
      "id_hari": "6",
      "id_jam": "7"
    },
    {
      "id_detail": 42,
      "id_umkm": "7",
      "id_hari": "7",
      "id_jam": null
    },
    {
      "id_detail": 43,
      "id_umkm": "8",
      "id_hari": "1",
      "id_jam": "8"
    },
    {
      "id_detail": 44,
      "id_umkm": "8",
      "id_hari": "2",
      "id_jam": "8"
    },
    {
      "id_detail": 45,
      "id_umkm": "8",
      "id_hari": "3",
      "id_jam": "8"
    },
    {
      "id_detail": 46,
      "id_umkm": "8",
      "id_hari": "4",
      "id_jam": "8"
    },
    {
      "id_detail": 47,
      "id_umkm": "8",
      "id_hari": "5",
      "id_jam": "8"
    },
    {
      "id_detail": 48,
      "id_umkm": "8",
      "id_hari": "6",
      "id_jam": "8"
    },
    {
      "id_detail": 49,
      "id_umkm": "8",
      "id_hari": "7",
      "id_jam": "8"
    },
    {
      "id_detail": 50,
      "id_umkm": "9",
      "id_hari": "1",
      "id_jam": "9"
    },
    {
      "id_detail": 51,
      "id_umkm": "9",
      "id_hari": "2",
      "id_jam": "9"
    },
    {
      "id_detail": 52,
      "id_umkm": "9",
      "id_hari": "3",
      "id_jam": "9"
    },
    {
      "id_detail": 53,
      "id_umkm": "9",
      "id_hari": "4",
      "id_jam": "9"
    },
    {
      "id_detail": 54,
      "id_umkm": "9",
      "id_hari": "5",
      "id_jam": "10"
    },
    {
      "id_detail": 55,
      "id_umkm": "9",
      "id_hari": "6",
      "id_jam": "11"
    },
    {
      "id_detail": 56,
      "id_umkm": "9",
      "id_hari": "7",
      "id_jam": null
    },
    {
      "id_detail": 57,
      "id_umkm": "10",
      "id_hari": "1",
      "id_jam": "12"
    },
    {
      "id_detail": 58,
      "id_umkm": "10",
      "id_hari": "2",
      "id_jam": "12"
    },
    {
      "id_detail": 59,
      "id_umkm": "10",
      "id_hari": "3",
      "id_jam": "12"
    },
    {
      "id_detail": 60,
      "id_umkm": "10",
      "id_hari": "4",
      "id_jam": "12"
    },
    {
      "id_detail": 61,
      "id_umkm": "10",
      "id_hari": "5",
      "id_jam": "12"
    },
    {
      "id_detail": 62,
      "id_umkm": "10",
      "id_hari": "6",
      "id_jam": "12"
    },
    {
      "id_detail": 63,
      "id_umkm": "10",
      "id_hari": "7",
      "id_jam": "12"
    },
    {
      "id_detail": 64,
      "id_umkm": "11",
      "id_hari": "1",
      "id_jam": "13"
    },
    {
      "id_detail": 65,
      "id_umkm": "11",
      "id_hari": "2",
      "id_jam": "13"
    },
    {
      "id_detail": 66,
      "id_umkm": "11",
      "id_hari": "3",
      "id_jam": "13"
    },
    {
      "id_detail": 67,
      "id_umkm": "11",
      "id_hari": "4",
      "id_jam": "13"
    },
    {
      "id_detail": 68,
      "id_umkm": "11",
      "id_hari": "5",
      "id_jam": "13"
    },
    {
      "id_detail": 69,
      "id_umkm": "11",
      "id_hari": "6",
      "id_jam": "13"
    },
    {
      "id_detail": 70,
      "id_umkm": "11",
      "id_hari": "7",
      "id_jam": "13"
    },
    {
      "id_detail": 71,
      "id_umkm": "15",
      "id_hari": "1",
      "id_jam": "8"
    },
    {
      "id_detail": 72,
      "id_umkm": "15",
      "id_hari": "2",
      "id_jam": "8"
    },
    {
      "id_detail": 73,
      "id_umkm": "15",
      "id_hari": "3",
      "id_jam": "8"
    },
    {
      "id_detail": 74,
      "id_umkm": "15",
      "id_hari": "4",
      "id_jam": "8"
    },
    {
      "id_detail": 75,
      "id_umkm": "15",
      "id_hari": "5",
      "id_jam": "8"
    },
    {
      "id_detail": 76,
      "id_umkm": "15",
      "id_hari": "6",
      "id_jam": "8"
    },
    {
      "id_detail": 77,
      "id_umkm": "15",
      "id_hari": "7",
      "id_jam": "8"
    },
    {
      "id_detail": 78,
      "id_umkm": "17",
      "id_hari": "1",
      "id_jam": "14"
    },
    {
      "id_detail": 79,
      "id_umkm": "17",
      "id_hari": "2",
      "id_jam": "14"
    },
    {
      "id_detail": 80,
      "id_umkm": "17",
      "id_hari": "3",
      "id_jam": "14"
    },
    {
      "id_detail": 81,
      "id_umkm": "17",
      "id_hari": "4",
      "id_jam": "14"
    },
    {
      "id_detail": 82,
      "id_umkm": "17",
      "id_hari": "5",
      "id_jam": "14"
    },
    {
      "id_detail": 83,
      "id_umkm": "17",
      "id_hari": "6",
      "id_jam": "14"
    },
    {
      "id_detail": 84,
      "id_umkm": "17",
      "id_hari": "7",
      "id_jam": "14"
    },
    {
      "id_detail": 85,
      "id_umkm": "12",
      "id_hari": "1",
      "id_jam": "12"
    },
    {
      "id_detail": 86,
      "id_umkm": "12",
      "id_hari": "2",
      "id_jam": "12"
    },
    {
      "id_detail": 87,
      "id_umkm": "12",
      "id_hari": "3",
      "id_jam": "12"
    },
    {
      "id_detail": 88,
      "id_umkm": "12",
      "id_hari": "4",
      "id_jam": "12"
    },
    {
      "id_detail": 89,
      "id_umkm": "12",
      "id_hari": "5",
      "id_jam": "12"
    },
    {
      "id_detail": 90,
      "id_umkm": "12",
      "id_hari": "6",
      "id_jam": "12"
    },
    {
      "id_detail": 91,
      "id_umkm": "12",
      "id_hari": "7",
      "id_jam": "12"
    },
    {
      "id_detail": 92,
      "id_umkm": "18",
      "id_hari": "1",
      "id_jam": "15"
    },
    {
      "id_detail": 93,
      "id_umkm": "18",
      "id_hari": "2",
      "id_jam": "15"
    },
    {
      "id_detail": 94,
      "id_umkm": "18",
      "id_hari": "3",
      "id_jam": "15"
    },
    {
      "id_detail": 95,
      "id_umkm": "18",
      "id_hari": "4",
      "id_jam": "15"
    },
    {
      "id_detail": 96,
      "id_umkm": "18",
      "id_hari": "5",
      "id_jam": "15"
    },
    {
      "id_detail": 97,
      "id_umkm": "18",
      "id_hari": "6",
      "id_jam": "15"
    },
    {
      "id_detail": 98,
      "id_umkm": "18",
      "id_hari": "7",
      "id_jam": "15"
    },
    {
      "id_detail": 99,
      "id_umkm": "19",
      "id_hari": "1",
      "id_jam": "16"
    },
    {
      "id_detail": 100,
      "id_umkm": "19",
      "id_hari": "2",
      "id_jam": "16"
    },
    {
      "id_detail": 101,
      "id_umkm": "19",
      "id_hari": "3",
      "id_jam": "16"
    },
    {
      "id_detail": 102,
      "id_umkm": "19",
      "id_hari": "4",
      "id_jam": "16"
    },
    {
      "id_detail": 103,
      "id_umkm": "19",
      "id_hari": "5",
      "id_jam": "16"
    },
    {
      "id_detail": 104,
      "id_umkm": "19",
      "id_hari": "6",
      "id_jam": "16"
    },
    {
      "id_detail": 105,
      "id_umkm": "19",
      "id_hari": "7",
      "id_jam": "16"
    },
    {
      "id_detail": 106,
      "id_umkm": "14",
      "id_hari": "1",
      "id_jam": "17"
    },
    {
      "id_detail": 107,
      "id_umkm": "14",
      "id_hari": "2",
      "id_jam": "17"
    },
    {
      "id_detail": 108,
      "id_umkm": "14",
      "id_hari": "3",
      "id_jam": "17"
    },
    {
      "id_detail": 109,
      "id_umkm": "14",
      "id_hari": "4",
      "id_jam": "17"
    },
    {
      "id_detail": 110,
      "id_umkm": "14",
      "id_hari": "5",
      "id_jam": "17"
    },
    {
      "id_detail": 111,
      "id_umkm": "14",
      "id_hari": "6",
      "id_jam": "17"
    },
    {
      "id_detail": 112,
      "id_umkm": "14",
      "id_hari": "7",
      "id_jam": "17"
    },
    {
      "id_detail": 113,
      "id_umkm": "20",
      "id_hari": "1",
      "id_jam": "18"
    },
    {
      "id_detail": 114,
      "id_umkm": "20",
      "id_hari": "2",
      "id_jam": "18"
    },
    {
      "id_detail": 115,
      "id_umkm": "20",
      "id_hari": "3",
      "id_jam": "18"
    },
    {
      "id_detail": 116,
      "id_umkm": "20",
      "id_hari": "4",
      "id_jam": "18"
    },
    {
      "id_detail": 117,
      "id_umkm": "20",
      "id_hari": "5",
      "id_jam": "18"
    },
    {
      "id_detail": 118,
      "id_umkm": "20",
      "id_hari": "6",
      "id_jam": "18"
    },
    {
      "id_detail": 119,
      "id_umkm": "20",
      "id_hari": "7",
      "id_jam": "18"
    },
    {
      "id_detail": 120,
      "id_umkm": "21",
      "id_hari": "1",
      "id_jam": "19"
    },
    {
      "id_detail": 121,
      "id_umkm": "21",
      "id_hari": "2",
      "id_jam": "19"
    },
    {
      "id_detail": 122,
      "id_umkm": "21",
      "id_hari": "3",
      "id_jam": "19"
    },
    {
      "id_detail": 123,
      "id_umkm": "21",
      "id_hari": "4",
      "id_jam": "19"
    },
    {
      "id_detail": 124,
      "id_umkm": "21",
      "id_hari": "5",
      "id_jam": "19"
    },
    {
      "id_detail": 125,
      "id_umkm": "21",
      "id_hari": "6",
      "id_jam": "19"
    },
    {
      "id_detail": 126,
      "id_umkm": "21",
      "id_hari": "7",
      "id_jam": "19"
    },
    {
      "id_detail": 127,
      "id_umkm": "23",
      "id_hari": "1",
      "id_jam": "5"
    },
    {
      "id_detail": 128,
      "id_umkm": "23",
      "id_hari": "2",
      "id_jam": "5"
    },
    {
      "id_detail": 129,
      "id_umkm": "23",
      "id_hari": "3",
      "id_jam": "5"
    },
    {
      "id_detail": 130,
      "id_umkm": "23",
      "id_hari": "4",
      "id_jam": "5"
    },
    {
      "id_detail": 131,
      "id_umkm": "23",
      "id_hari": "5",
      "id_jam": "5"
    },
    {
      "id_detail": 132,
      "id_umkm": "23",
      "id_hari": "6",
      "id_jam": "5"
    },
    {
      "id_detail": 133,
      "id_umkm": "23",
      "id_hari": "7",
      "id_jam": "5"
    },
    {
      "id_detail": 134,
      "id_umkm": "26",
      "id_hari": "1",
      "id_jam": "20"
    },
    {
      "id_detail": 135,
      "id_umkm": "26",
      "id_hari": "2",
      "id_jam": "20"
    },
    {
      "id_detail": 136,
      "id_umkm": "26",
      "id_hari": "3",
      "id_jam": "20"
    },
    {
      "id_detail": 137,
      "id_umkm": "26",
      "id_hari": "4",
      "id_jam": "20"
    },
    {
      "id_detail": 138,
      "id_umkm": "26",
      "id_hari": "5",
      "id_jam": "20"
    },
    {
      "id_detail": 139,
      "id_umkm": "26",
      "id_hari": "6",
      "id_jam": "20"
    },
    {
      "id_detail": 140,
      "id_umkm": "26",
      "id_hari": "7",
      "id_jam": null
    },
    {
      "id_detail": 141,
      "id_umkm": "13",
      "id_hari": "1",
      "id_jam": "21"
    },
    {
      "id_detail": 142,
      "id_umkm": "13",
      "id_hari": "2",
      "id_jam": "21"
    },
    {
      "id_detail": 143,
      "id_umkm": "13",
      "id_hari": "3",
      "id_jam": "21"
    },
    {
      "id_detail": 144,
      "id_umkm": "13",
      "id_hari": "4",
      "id_jam": "21"
    },
    {
      "id_detail": 145,
      "id_umkm": "13",
      "id_hari": "5",
      "id_jam": "21"
    },
    {
      "id_detail": 146,
      "id_umkm": "13",
      "id_hari": "6",
      "id_jam": "21"
    },
    {
      "id_detail": 147,
      "id_umkm": "13",
      "id_hari": "7",
      "id_jam": "21"
    },
    {
      "id_detail": 148,
      "id_umkm": "16",
      "id_hari": "1",
      "id_jam": "5"
    },
    {
      "id_detail": 149,
      "id_umkm": "16",
      "id_hari": "2",
      "id_jam": "5"
    },
    {
      "id_detail": 150,
      "id_umkm": "16",
      "id_hari": "3",
      "id_jam": "5"
    },
    {
      "id_detail": 151,
      "id_umkm": "16",
      "id_hari": "4",
      "id_jam": "5"
    },
    {
      "id_detail": 152,
      "id_umkm": "16",
      "id_hari": "5",
      "id_jam": "5"
    },
    {
      "id_detail": 153,
      "id_umkm": "16",
      "id_hari": "6",
      "id_jam": "5"
    },
    {
      "id_detail": 154,
      "id_umkm": "16",
      "id_hari": "7",
      "id_jam": null
    },
    {
      "id_detail": 155,
      "id_umkm": "24",
      "id_hari": "1",
      "id_jam": "22"
    },
    {
      "id_detail": 156,
      "id_umkm": "24",
      "id_hari": "2",
      "id_jam": "22"
    },
    {
      "id_detail": 157,
      "id_umkm": "24",
      "id_hari": "3",
      "id_jam": "22"
    },
    {
      "id_detail": 158,
      "id_umkm": "24",
      "id_hari": "4",
      "id_jam": "22"
    },
    {
      "id_detail": 159,
      "id_umkm": "24",
      "id_hari": "5",
      "id_jam": "22"
    },
    {
      "id_detail": 160,
      "id_umkm": "24",
      "id_hari": "6",
      "id_jam": "22"
    },
    {
      "id_detail": 161,
      "id_umkm": "24",
      "id_hari": "7",
      "id_jam": null
    },
    {
      "id_detail": 162,
      "id_umkm": "4",
      "id_hari": "1",
      "id_jam": "12"
    },
    {
      "id_detail": 163,
      "id_umkm": "4",
      "id_hari": "2",
      "id_jam": "12"
    },
    {
      "id_detail": 164,
      "id_umkm": "4",
      "id_hari": "3",
      "id_jam": "12"
    },
    {
      "id_detail": 165,
      "id_umkm": "4",
      "id_hari": "4",
      "id_jam": "12"
    },
    {
      "id_detail": 166,
      "id_umkm": "4",
      "id_hari": "5",
      "id_jam": "12"
    },
    {
      "id_detail": 167,
      "id_umkm": "4",
      "id_hari": "6",
      "id_jam": "12"
    },
    {
      "id_detail": 168,
      "id_umkm": "4",
      "id_hari": "7",
      "id_jam": "12"
    },
    {
      "id_detail": 169,
      "id_umkm": "22",
      "id_hari": "1",
      "id_jam": "23"
    },
    {
      "id_detail": 170,
      "id_umkm": "22",
      "id_hari": "2",
      "id_jam": "23"
    },
    {
      "id_detail": 171,
      "id_umkm": "22",
      "id_hari": "3",
      "id_jam": "23"
    },
    {
      "id_detail": 172,
      "id_umkm": "22",
      "id_hari": "4",
      "id_jam": "23"
    },
    {
      "id_detail": 173,
      "id_umkm": "22",
      "id_hari": "5",
      "id_jam": "23"
    },
    {
      "id_detail": 174,
      "id_umkm": "22",
      "id_hari": "6",
      "id_jam": "23"
    },
    {
      "id_detail": 175,
      "id_umkm": "22",
      "id_hari": "7",
      "id_jam": "23"
    },
    {
      "id_detail": 176,
      "id_umkm": "25",
      "id_hari": "1",
      "id_jam": "16"
    },
    {
      "id_detail": 177,
      "id_umkm": "25",
      "id_hari": "2",
      "id_jam": "16"
    },
    {
      "id_detail": 178,
      "id_umkm": "25",
      "id_hari": "3",
      "id_jam": "16"
    },
    {
      "id_detail": 179,
      "id_umkm": "25",
      "id_hari": "4",
      "id_jam": "16"
    },
    {
      "id_detail": 180,
      "id_umkm": "25",
      "id_hari": "5",
      "id_jam": "16"
    },
    {
      "id_detail": 181,
      "id_umkm": "25",
      "id_hari": "6",
      "id_jam": "16"
    },
    {
      "id_detail": 182,
      "id_umkm": "25",
      "id_hari": "7",
      "id_jam": "16"
    }
  ],
  "HARI": [
    {
      "id_hari": 1,
      "nama_hari": "Senin",
      "Detail Operasionals1": "1, 8, 15, 22, 29, 36, 43, 50, 57, 64, 71, 78, 85, 92, 99, 106, 113, 120, 127, 134, 141, 148, 155, 162, 169, 176",
      "Detail Operasionals": null
    },
    {
      "id_hari": 2,
      "nama_hari": "Selasa",
      "Detail Operasionals1": "2, 9, 16, 23, 30, 37, 44, 51, 58, 65, 72, 79, 86, 93, 100, 107, 114, 121, 128, 135, 142, 149, 156, 163, 170, 177",
      "Detail Operasionals": null
    },
    {
      "id_hari": 3,
      "nama_hari": "Rabu",
      "Detail Operasionals1": "3, 10, 17, 24, 31, 38, 45, 52, 59, 66, 73, 80, 87, 94, 101, 108, 115, 122, 129, 136, 143, 150, 157, 164, 171, 178",
      "Detail Operasionals": null
    },
    {
      "id_hari": 4,
      "nama_hari": "Kamis",
      "Detail Operasionals1": "4, 11, 18, 25, 32, 39, 46, 53, 60, 67, 74, 81, 88, 95, 102, 109, 116, 123, 130, 137, 144, 151, 158, 165, 172, 179",
      "Detail Operasionals": null
    },
    {
      "id_hari": 5,
      "nama_hari": "Jumat",
      "Detail Operasionals1": "5, 12, 19, 26, 33, 40, 47, 54, 61, 68, 75, 82, 89, 96, 103, 110, 117, 124, 131, 138, 145, 152, 159, 166, 173, 180",
      "Detail Operasionals": null
    },
    {
      "id_hari": 6,
      "nama_hari": "Sabtu",
      "Detail Operasionals1": "6, 13, 20, 27, 34, 41, 48, 55, 62, 69, 76, 83, 90, 97, 104, 111, 118, 125, 132, 139, 146, 153, 160, 167, 174, 181",
      "Detail Operasionals": null
    },
    {
      "id_hari": 7,
      "nama_hari": "Minggu",
      "Detail Operasionals1": "7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91, 98, 105, 112, 119, 126, 133, 140, 147, 154, 161, 168, 175, 182",
      "Detail Operasionals": null
    }
  ],
  "JAM_OPERASIONAL": [
    {
      "id_jam": 1,
      "jam_buka": "09:00:00",
      "jam_tutup": "03:00:00",
      "Detail Operasionals": "1, 2, 3, 4, 5, 6"
    },
    {
      "id_jam": 2,
      "jam_buka": "09:00:00",
      "jam_tutup": "01:30:00",
      "Detail Operasionals": "7"
    },
    {
      "id_jam": 3,
      "jam_buka": "06:00:00",
      "jam_tutup": "21:00:00",
      "Detail Operasionals": "8, 9, 10, 11, 12, 13, 14"
    },
    {
      "id_jam": 4,
      "jam_buka": "12:00:00",
      "jam_tutup": "23:00:00",
      "Detail Operasionals": "15, 16, 17, 18, 19, 20, 21"
    },
    {
      "id_jam": 5,
      "jam_buka": "10:00:00",
      "jam_tutup": "20:00:00",
      "Detail Operasionals": "22, 23, 24, 25, 26, 27, 127, 128, 129, 130, 131, 132, 133, 148, 149, 150, 151, 152, 153"
    },
    {
      "id_jam": 6,
      "jam_buka": "10:00:00",
      "jam_tutup": "21:00:00",
      "Detail Operasionals": "29, 30, 31, 32, 33, 34, 35"
    },
    {
      "id_jam": 7,
      "jam_buka": "11:00:00",
      "jam_tutup": "20:00:00",
      "Detail Operasionals": "36, 37, 38, 39, 40, 41"
    },
    {
      "id_jam": 8,
      "jam_buka": "08:00:00",
      "jam_tutup": "21:00:00",
      "Detail Operasionals": "43, 44, 45, 46, 47, 48, 49, 71, 72, 73, 74, 75, 76, 77"
    },
    {
      "id_jam": 9,
      "jam_buka": "11:30:00",
      "jam_tutup": "18:00:00",
      "Detail Operasionals": "50, 51, 52, 53"
    },
    {
      "id_jam": 10,
      "jam_buka": "12:00:00",
      "jam_tutup": "18:00:00",
      "Detail Operasionals": "54"
    },
    {
      "id_jam": 11,
      "jam_buka": "12:30:00",
      "jam_tutup": "20:00:00",
      "Detail Operasionals": "55"
    },
    {
      "id_jam": 12,
      "jam_buka": "17:00:00",
      "jam_tutup": "00:00:00",
      "Detail Operasionals": "57, 58, 59, 60, 61, 62, 63, 85, 86, 87, 88, 89, 90, 91, 162, 163, 164, 165, 166, 167, 168"
    },
    {
      "id_jam": 13,
      "jam_buka": "11:00:00",
      "jam_tutup": "21:00:00",
      "Detail Operasionals": "64, 65, 66, 67, 68, 69, 70"
    },
    {
      "id_jam": 14,
      "jam_buka": "07:00:00",
      "jam_tutup": "20:00:00",
      "Detail Operasionals": "78, 79, 80, 81, 82, 83, 84"
    },
    {
      "id_jam": 15,
      "jam_buka": "07:00:00",
      "jam_tutup": "14:00:00",
      "Detail Operasionals": "92, 93, 94, 95, 96, 97, 98"
    },
    {
      "id_jam": 16,
      "jam_buka": "08:00:00",
      "jam_tutup": "17:00:00",
      "Detail Operasionals": "99, 100, 101, 102, 103, 104, 105, 176, 177, 178, 179, 180, 181, 182"
    },
    {
      "id_jam": 17,
      "jam_buka": "16:30:00",
      "jam_tutup": "00:30:00",
      "Detail Operasionals": "106, 107, 108, 109, 110, 111, 112"
    },
    {
      "id_jam": 18,
      "jam_buka": "07:00:00",
      "jam_tutup": "17:00:00",
      "Detail Operasionals": "113, 114, 115, 116, 117, 118, 119"
    },
    {
      "id_jam": 19,
      "jam_buka": "09:00:00",
      "jam_tutup": "17:00:00",
      "Detail Operasionals": "120, 121, 122, 123, 124, 125, 126"
    },
    {
      "id_jam": 20,
      "jam_buka": "10:00:00",
      "jam_tutup": "22:00:00",
      "Detail Operasionals": "134, 135, 136, 137, 138, 139"
    },
    {
      "id_jam": 21,
      "jam_buka": "14:00:00",
      "jam_tutup": "22:00:00",
      "Detail Operasionals": "141, 142, 143, 144, 145, 146, 147"
    },
    {
      "id_jam": 22,
      "jam_buka": "06:00:00",
      "jam_tutup": "12:00:00",
      "Detail Operasionals": "155, 156, 157, 158, 159, 160"
    },
    {
      "id_jam": 23,
      "jam_buka": "09:00:00",
      "jam_tutup": "21:00:00",
      "Detail Operasionals": "169, 170, 171, 172, 173, 174, 175"
    }
  ],
  "JENIS_MAKANAN": [
    {
      "id_jenis": "1",
      "nama_jenis": "Berkuah",
      "MENUs": "6, 17, 18, 19, 20, 21, 22, 23, 24, 30, 31, 72, 79, 81, 140, 141, 142, 143, 144, 145, 146, 147, 158, 159, 160, 161"
    },
    {
      "id_jenis": "2",
      "nama_jenis": "Kering / Goreng",
      "MENUs": "1, 2, 3, 4, 5, 7, 8, 9, 10, 13, 14, 15, 16, 25, 26, 27, 28, 29, 32, 33, 34, 35, 36, 37, 38, 39"
    },
    {
      "id_jenis": "3",
      "nama_jenis": "Bakar / Panggang",
      "MENUs": "198, 210, 215, 227, 243, 244, 247, 248, 270, 272, 274, 284, 294, 295, 360, 364, 373, 374, 394, 396, 399, 402, 406, 408, 411, 414"
    },
    {
      "id_jenis": "4",
      "nama_jenis": "Kukus / Rebus",
      "MENUs": "169, 170, 256, 257, 258, 259, 260, 262, 263, 264, 265, 350, 391, 393, 419"
    },
    {
      "id_jenis": "5",
      "nama_jenis": "Minuman Dingin",
      "MENUs": "45, 46, 47, 48, 49, 50, 51, 52, 62, 63, 64, 67, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98"
    },
    {
      "id_jenis": "6",
      "nama_jenis": "Minuman Panas",
      "MENUs": "55, 56, 57, 58, 59, 60, 61, 68, 69, 202, 204, 329, 369, 372, 416, 438, 439, 441"
    },
    {
      "id_jenis": "7",
      "nama_jenis": "Camilan / Snack",
      "MENUs": "103, 104, 105, 106, 107, 108, 109, 110, 449, 450, 451"
    },
    {
      "id_jenis": "8",
      "nama_jenis": "Dessert / Manisan",
      "MENUs": "101, 102, 121, 122, 123, 124, 125, 174, 245, 246, 445, 446"
    },
    {
      "id_jenis": "9",
      "nama_jenis": "Saus",
      "MENUs": "176, 177"
    },
    {
      "id_jenis": "10",
      "nama_jenis": "Topping",
      "MENUs": "41"
    },
    {
      "id_jenis": "11",
      "nama_jenis": "Tumisan",
      "MENUs": "11, 12, 173, 219, 298, 336, 345, 346, 347, 348"
    }
  ],
  "KATEGORI_RASA": [
    {
      "id_rasa": 1,
      "nama_rasa": "Asin",
      "MENUs": "32, 33, 34, 38, 39, 41, 42, 43, 84, 103, 104, 105, 108, 109, 110, 140, 141, 142, 143, 144, 145, 146, 147, 161, 171, 189"
    },
    {
      "id_rasa": 2,
      "nama_rasa": "Manis",
      "MENUs": "35, 45, 49, 55, 59, 62, 64, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 114"
    },
    {
      "id_rasa": 3,
      "nama_rasa": "Pedas",
      "MENUs": "13, 16, 56, 106, 107, 151, 156, 176, 177, 209, 218, 283, 285, 286, 289, 294, 298, 394, 395, 412, 414, 415, 437, 439, 441, 442"
    },
    {
      "id_rasa": 4,
      "nama_rasa": "Gurih",
      "MENUs": "1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 25, 26, 27, 28, 29, 30, 31, 36, 37, 40, 44, 53, 54, 65, 66, 70"
    },
    {
      "id_rasa": 5,
      "nama_rasa": "Asam",
      "MENUs": "207"
    },
    {
      "id_rasa": 6,
      "nama_rasa": "Pahit",
      "MENUs": "58, 61, 68, 69, 113, 365, 367"
    },
    {
      "id_rasa": 7,
      "nama_rasa": "Tawar",
      "MENUs": "178, 184, 203, 204, 205, 299, 331, 342, 371, 372, 416"
    },
    {
      "id_rasa": 8,
      "nama_rasa": "Asam Manis",
      "MENUs": "4, 14, 15, 185, 186, 440, 477, 479"
    },
    {
      "id_rasa": 9,
      "nama_rasa": "Pedas Manis",
      "MENUs": "57, 251, 288, 302, 304, 305, 306, 438"
    },
    {
      "id_rasa": 10,
      "nama_rasa": "Creamy",
      "MENUs": "17, 18, 19, 20, 21, 22, 23, 24, 60, 111, 112, 164, 449"
    },
    {
      "id_rasa": 11,
      "nama_rasa": "Segar",
      "MENUs": "46, 47, 48, 50, 51, 52, 63, 67, 120, 174, 180, 182, 183, 187, 206, 245, 246, 281, 315, 328, 341, 370, 418"
    },
    {
      "id_rasa": 12,
      "nama_rasa": "Pedas Gurih",
      "MENUs": "3, 250, 265, 362, 476, 478, 481"
    }
  ],
  "MENU": [
    {
      "id_menu": 1,
      "nama_menu": "Nasi Omlet",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "1, 2"
    },
    {
      "id_menu": 2,
      "nama_menu": "Nasi Omlet Ft. Sosis",
      "harga": 17000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "3, 4, 5"
    },
    {
      "id_menu": 3,
      "nama_menu": "Nasi Omlet Ft. Cumi Sambal Hejo\n",
      "harga": 23000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "12",
      "id_jenis": "2",
      "Menu_Bahans": "6, 7, 8"
    },
    {
      "id_menu": 4,
      "nama_menu": "Nasi Omlet Ft. Cumi Asam Manis",
      "harga": 23000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "8",
      "id_jenis": "2",
      "Menu_Bahans": "9, 10, 11"
    },
    {
      "id_menu": 5,
      "nama_menu": "Indomie Goreng",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "12"
    },
    {
      "id_menu": 6,
      "nama_menu": "Indomie Kuah",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "13"
    },
    {
      "id_menu": 7,
      "nama_menu": "Indomie Telur",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "14, 15"
    },
    {
      "id_menu": 8,
      "nama_menu": "Indomie Kornet",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "16, 17"
    },
    {
      "id_menu": 9,
      "nama_menu": "Indomie Telur Kornet",
      "harga": 16000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "18, 19, 20"
    },
    {
      "id_menu": 10,
      "nama_menu": "Indomie Keju",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "21, 22"
    },
    {
      "id_menu": 11,
      "nama_menu": "Mie Dok-Dok",
      "harga": 16000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "11",
      "Menu_Bahans": "23"
    },
    {
      "id_menu": 12,
      "nama_menu": "Mie Tek-Tek",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "11",
      "Menu_Bahans": "24"
    },
    {
      "id_menu": 13,
      "nama_menu": "Nasi Cumi Sambal Hejo",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "25, 26"
    },
    {
      "id_menu": 14,
      "nama_menu": "Nasi Cumi Asam Manis",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "8",
      "id_jenis": "2",
      "Menu_Bahans": "27, 28"
    },
    {
      "id_menu": 15,
      "nama_menu": "Nasi Cumi Asam Manis Ft. Telur",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "8",
      "id_jenis": "2",
      "Menu_Bahans": "29, 30, 31"
    },
    {
      "id_menu": 16,
      "nama_menu": "Nasi Cumi Sambal Hejo Ft. Telor",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "32, 33, 34"
    },
    {
      "id_menu": 17,
      "nama_menu": "Indomie Susu",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "1",
      "Menu_Bahans": "35"
    },
    {
      "id_menu": 18,
      "nama_menu": "Indomie Susu Ft. Kornet",
      "harga": 19000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "1",
      "Menu_Bahans": "37, 39"
    },
    {
      "id_menu": 19,
      "nama_menu": "Indomie Susu Ft. Telor",
      "harga": 23000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "1",
      "Menu_Bahans": "38, 40"
    },
    {
      "id_menu": 20,
      "nama_menu": "Indomie Susu Ft. Keju\r",
      "harga": 25000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "1",
      "Menu_Bahans": "49, 50"
    },
    {
      "id_menu": 21,
      "nama_menu": "Indomie Susu Ft. Keju, Kornet\r",
      "harga": 28000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "1",
      "Menu_Bahans": "51, 52, 53"
    },
    {
      "id_menu": 22,
      "nama_menu": "Indomie Susu Ft. Keju, Telor",
      "harga": 28000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "1",
      "Menu_Bahans": "54, 57, 58"
    },
    {
      "id_menu": 23,
      "nama_menu": "Indomie Susu Ft. Telor, Kornet\r",
      "harga": 28000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "1",
      "Menu_Bahans": "55, 59, 60"
    },
    {
      "id_menu": 24,
      "nama_menu": "Indomie Susu Ft. Keju, Kornet, Telor",
      "harga": 30000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "1",
      "Menu_Bahans": "56, 61, 62, 63"
    },
    {
      "id_menu": 25,
      "nama_menu": "Nasi Goreng",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "36"
    },
    {
      "id_menu": 26,
      "nama_menu": "Nasi Goreng Mawud",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "41"
    },
    {
      "id_menu": 27,
      "nama_menu": "Nasi Goreng Ft. Sosis",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "64, 65"
    },
    {
      "id_menu": 28,
      "nama_menu": "Nasi Goreng Ft. Kornet",
      "harga": 18000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "66, 67"
    },
    {
      "id_menu": 29,
      "nama_menu": "Nasi Goreng Ft. Cumi",
      "harga": 26000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "68, 69"
    },
    {
      "id_menu": 30,
      "nama_menu": "Cuanki",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 31,
      "nama_menu": "Cuanki Mie",
      "harga": 15000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 32,
      "nama_menu": "Gorengan Tahu",
      "harga": 1500,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "42"
    },
    {
      "id_menu": 33,
      "nama_menu": "Gorengan Tempe",
      "harga": 1500,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "43"
    },
    {
      "id_menu": 34,
      "nama_menu": "Gorengan Bala-Bala",
      "harga": 1500,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "81"
    },
    {
      "id_menu": 35,
      "nama_menu": "Pisang Keju",
      "harga": 15000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "2",
      "id_jenis": "2",
      "Menu_Bahans": "44"
    },
    {
      "id_menu": 36,
      "nama_menu": "Sosis Kentang",
      "harga": 18000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "71, 72"
    },
    {
      "id_menu": 37,
      "nama_menu": "Sosis",
      "harga": 3000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "73"
    },
    {
      "id_menu": 38,
      "nama_menu": "Kornet",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "74"
    },
    {
      "id_menu": 39,
      "nama_menu": "Telur",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "75"
    },
    {
      "id_menu": 40,
      "nama_menu": "Nasi Goreng Ayam",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "47, 48"
    },
    {
      "id_menu": 41,
      "nama_menu": "Keju",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "1",
      "id_jenis": "10",
      "Menu_Bahans": "70"
    },
    {
      "id_menu": 42,
      "nama_menu": "Omlet",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "45"
    },
    {
      "id_menu": 43,
      "nama_menu": "Cumi",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "76"
    },
    {
      "id_menu": 44,
      "nama_menu": "Nasi Omlet Ft. Kornet",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "77, 78, 79"
    },
    {
      "id_menu": 45,
      "nama_menu": "Es Teh Manis",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "80"
    },
    {
      "id_menu": 46,
      "nama_menu": "Es Lemon Tea",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "82, 83"
    },
    {
      "id_menu": 47,
      "nama_menu": "Es Amel",
      "harga": 7000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 48,
      "nama_menu": "Es Soda Ceria",
      "harga": 10000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 49,
      "nama_menu": "Es Kosu Minimalis",
      "harga": 12000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "84, 85"
    },
    {
      "id_menu": 50,
      "nama_menu": "Nutrisari",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "86"
    },
    {
      "id_menu": 51,
      "nama_menu": "Extra Joss",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "87"
    },
    {
      "id_menu": 52,
      "nama_menu": "KukuBima",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "88"
    },
    {
      "id_menu": 53,
      "nama_menu": "Nasi Goreng Udang",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "89, 90"
    },
    {
      "id_menu": 54,
      "nama_menu": "Nasi Goreng Cumi",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "91, 92"
    },
    {
      "id_menu": 55,
      "nama_menu": "Susu Jahe Anget Sari",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "2",
      "id_jenis": "6",
      "Menu_Bahans": "93, 94"
    },
    {
      "id_menu": 56,
      "nama_menu": "Jahe Merah AMH",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "3",
      "id_jenis": "6",
      "Menu_Bahans": "95"
    },
    {
      "id_menu": 57,
      "nama_menu": "STMJ",
      "harga": 7000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "9",
      "id_jenis": "6",
      "Menu_Bahans": "96"
    },
    {
      "id_menu": 58,
      "nama_menu": "Kapal Api Hitam",
      "harga": 6000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "6",
      "id_jenis": "6",
      "Menu_Bahans": "97"
    },
    {
      "id_menu": 59,
      "nama_menu": "ABC Susu",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "2",
      "id_jenis": "6",
      "Menu_Bahans": "98, 99"
    },
    {
      "id_menu": 60,
      "nama_menu": "Torabika Creamy Latte",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "10",
      "id_jenis": "6",
      "Menu_Bahans": "100"
    },
    {
      "id_menu": 61,
      "nama_menu": "Indocafe Coffee Mix",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "6",
      "id_jenis": "6",
      "Menu_Bahans": "101"
    },
    {
      "id_menu": 62,
      "nama_menu": "Es Teh Manis",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "102"
    },
    {
      "id_menu": 63,
      "nama_menu": "Es Nutrisari",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "103"
    },
    {
      "id_menu": 64,
      "nama_menu": "Es Milo",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "104"
    },
    {
      "id_menu": 65,
      "nama_menu": "Nasi Goreng Sapi",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "105, 106"
    },
    {
      "id_menu": 66,
      "nama_menu": "Nasi Goreng Spesial",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "107"
    },
    {
      "id_menu": 67,
      "nama_menu": "Es Jeruk",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "108"
    },
    {
      "id_menu": 68,
      "nama_menu": "Goodday Cappucino",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "1",
      "id_rasa": "6",
      "id_jenis": "6",
      "Menu_Bahans": "109"
    },
    {
      "id_menu": 69,
      "nama_menu": "Torabika Cappucino",
      "harga": 7000,
      "best_seller": "Ya",
      "id_umkm": "1",
      "id_rasa": "6",
      "id_jenis": "6",
      "Menu_Bahans": "110"
    },
    {
      "id_menu": 70,
      "nama_menu": "Ayam Cola Kering Potato Keju",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "112"
    },
    {
      "id_menu": 71,
      "nama_menu": "Ayam Cola Kering Keju",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "113"
    },
    {
      "id_menu": 72,
      "nama_menu": "Ayam Cola Kuah Keju",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "114"
    },
    {
      "id_menu": 73,
      "nama_menu": "Ayam Kecap Keju",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "115"
    },
    {
      "id_menu": 74,
      "nama_menu": "Ayam Cola Kecap Kering Keju",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "116"
    },
    {
      "id_menu": 75,
      "nama_menu": "Ayam Mentega Keju",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "117"
    },
    {
      "id_menu": 76,
      "nama_menu": "Ayam Balado Keju",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "118"
    },
    {
      "id_menu": 77,
      "nama_menu": "Ayam Mentega Keju Campur",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "119"
    },
    {
      "id_menu": 78,
      "nama_menu": "Telur Cola Keju",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "120"
    },
    {
      "id_menu": 79,
      "nama_menu": "Zetli Keju (telur dadar,kuah cola,sayur)",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "121"
    },
    {
      "id_menu": 80,
      "nama_menu": "Brusli Keju (Nasi Goreng Mawut)",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "111"
    },
    {
      "id_menu": 81,
      "nama_menu": "Rolemap Keju (telur dadar, mie, kuah cola)",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "122, 123"
    },
    {
      "id_menu": 82,
      "nama_menu": "Nasi Goreng Telur Keju",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "124, 125"
    },
    {
      "id_menu": 83,
      "nama_menu": "Nasi Goreng Ayam Keju",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "126"
    },
    {
      "id_menu": 84,
      "nama_menu": "Orat Arit Telur Keju",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "15",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "127"
    },
    {
      "id_menu": 85,
      "nama_menu": "Thaitea",
      "harga": 10000,
      "best_seller": "Ya",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "128"
    },
    {
      "id_menu": 86,
      "nama_menu": "Greentea",
      "harga": 10000,
      "best_seller": "Ya",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "129"
    },
    {
      "id_menu": 87,
      "nama_menu": "Red Velvet",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "130"
    },
    {
      "id_menu": 88,
      "nama_menu": "Taro",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "131"
    },
    {
      "id_menu": 89,
      "nama_menu": "Choco Hazelnut",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "132"
    },
    {
      "id_menu": 90,
      "nama_menu": "Milo Thaitea",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "133"
    },
    {
      "id_menu": 91,
      "nama_menu": "Milo Greentea",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "134, 135"
    },
    {
      "id_menu": 92,
      "nama_menu": "Milo Original",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "136"
    },
    {
      "id_menu": 93,
      "nama_menu": "Ovaltine Thaitea",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "137"
    },
    {
      "id_menu": 94,
      "nama_menu": "Ovaltine Greentea",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "138, 140"
    },
    {
      "id_menu": 95,
      "nama_menu": "Ovaltine Original",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "139"
    },
    {
      "id_menu": 96,
      "nama_menu": "Iced Thai Coffee",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "141, 142"
    },
    {
      "id_menu": 97,
      "nama_menu": "Iced Matcha Coffee",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "143"
    },
    {
      "id_menu": 98,
      "nama_menu": "Iced Milky Coffee",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "169"
    },
    {
      "id_menu": 99,
      "nama_menu": "Iced Milo Coffee",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "170, 171"
    },
    {
      "id_menu": 100,
      "nama_menu": "Iced Velvet Coffee",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "20",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "172"
    },
    {
      "id_menu": 101,
      "nama_menu": "Jasuke Cup Sedang",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": "144"
    },
    {
      "id_menu": 102,
      "nama_menu": "Jasuke Cup Besar",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": "145"
    },
    {
      "id_menu": 103,
      "nama_menu": "Makaroni Basker Cup Sedang",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "1",
      "id_jenis": "7",
      "Menu_Bahans": "146"
    },
    {
      "id_menu": 104,
      "nama_menu": "Makaroni Basker Cup Besar",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "1",
      "id_jenis": "7",
      "Menu_Bahans": "147"
    },
    {
      "id_menu": 105,
      "nama_menu": "Maklor",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "1",
      "id_jenis": "7",
      "Menu_Bahans": "148, 149"
    },
    {
      "id_menu": 106,
      "nama_menu": "Cirambay Cup Kecil",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "3",
      "id_jenis": "7",
      "Menu_Bahans": "150"
    },
    {
      "id_menu": 107,
      "nama_menu": "Cirambay Cup Besar",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "3",
      "id_jenis": "7",
      "Menu_Bahans": "151"
    },
    {
      "id_menu": 108,
      "nama_menu": "Telor Gulung / 4 Tusuk",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "1",
      "id_jenis": "7",
      "Menu_Bahans": "46"
    },
    {
      "id_menu": 109,
      "nama_menu": "Bilor / 4 Tusuk",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "1",
      "id_jenis": "7",
      "Menu_Bahans": "152, 153"
    },
    {
      "id_menu": 110,
      "nama_menu": "Cilor / 5Tusuk",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "17",
      "id_rasa": "1",
      "id_jenis": "7",
      "Menu_Bahans": "154, 155"
    },
    {
      "id_menu": 111,
      "nama_menu": "Kopi Teman Vol.1",
      "harga": 13000,
      "best_seller": "Ya",
      "id_umkm": "21",
      "id_rasa": "10",
      "id_jenis": "5",
      "Menu_Bahans": "156"
    },
    {
      "id_menu": 112,
      "nama_menu": "Kopi Teman Vol.2",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "10",
      "id_jenis": "5",
      "Menu_Bahans": "157"
    },
    {
      "id_menu": 113,
      "nama_menu": "Kopi Kolega",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "6",
      "id_jenis": "5",
      "Menu_Bahans": "158"
    },
    {
      "id_menu": 114,
      "nama_menu": "Sobat Matcha",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "159"
    },
    {
      "id_menu": 115,
      "nama_menu": "Choco Creamy",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "160"
    },
    {
      "id_menu": 116,
      "nama_menu": "Teman Yakult",
      "harga": 9000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "161"
    },
    {
      "id_menu": 117,
      "nama_menu": "Kopi Popcorn",
      "harga": 15000,
      "best_seller": "Ya",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "162"
    },
    {
      "id_menu": 118,
      "nama_menu": "Kopi Gula Aren",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "163"
    },
    {
      "id_menu": 119,
      "nama_menu": "Thai-land Tea",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "164"
    },
    {
      "id_menu": 120,
      "nama_menu": "Fruity Tea",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "165"
    },
    {
      "id_menu": 121,
      "nama_menu": "Donat Meses",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": "166"
    },
    {
      "id_menu": 122,
      "nama_menu": "Donat Keju Spesial",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": "167"
    },
    {
      "id_menu": 123,
      "nama_menu": "Donat Gula Aren",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": "168"
    },
    {
      "id_menu": 124,
      "nama_menu": "Donat Cerita",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": "173"
    },
    {
      "id_menu": 125,
      "nama_menu": "Butter Tteok",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "21",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": "174, 175, 176"
    },
    {
      "id_menu": 126,
      "nama_menu": "Cimol Bojot (Porsi Kecil)",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "177"
    },
    {
      "id_menu": 127,
      "nama_menu": "Cimol Bojot (Porsi Besar)",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "178"
    },
    {
      "id_menu": 128,
      "nama_menu": "Cimol Isi Beef (Porsi Kecil)",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "179"
    },
    {
      "id_menu": 129,
      "nama_menu": "Cimol Isi Beef (Porsi Besar)",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "180"
    },
    {
      "id_menu": 130,
      "nama_menu": "Cimol Isi Mozzarela (Porsi Kecil)",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "181"
    },
    {
      "id_menu": 131,
      "nama_menu": "Cimol Isi Mozzarela (Porsi Besar)",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "182"
    },
    {
      "id_menu": 132,
      "nama_menu": "Cimol Isi Ayam (Porsi Kecil)",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "183"
    },
    {
      "id_menu": 133,
      "nama_menu": "Cimol Isi Ayam (Porsi Besar)",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "184"
    },
    {
      "id_menu": 134,
      "nama_menu": "Bojot Mix Moza",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "185"
    },
    {
      "id_menu": 135,
      "nama_menu": "Bojot Mix Ayam",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "186"
    },
    {
      "id_menu": 136,
      "nama_menu": "Bojot Mix Beef",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "187"
    },
    {
      "id_menu": 137,
      "nama_menu": "Ayam Mix Moza",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "188"
    },
    {
      "id_menu": 138,
      "nama_menu": "Beef Mix Ayam",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "189"
    },
    {
      "id_menu": 139,
      "nama_menu": "Moza Mix Beef",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "22",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "190"
    },
    {
      "id_menu": 140,
      "nama_menu": "Bakmie Regular Polos",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "191"
    },
    {
      "id_menu": 141,
      "nama_menu": "Bakmie Regular Bakso",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "192"
    },
    {
      "id_menu": 142,
      "nama_menu": "Bakmie Regular Pangsit",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "193"
    },
    {
      "id_menu": 143,
      "nama_menu": "Bakmie Regular Mix",
      "harga": 17000,
      "best_seller": "Ya",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "194"
    },
    {
      "id_menu": 144,
      "nama_menu": "Bakmie Spesial Polos",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "195"
    },
    {
      "id_menu": 145,
      "nama_menu": "Bakmie Spesial Bakso",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "196"
    },
    {
      "id_menu": 146,
      "nama_menu": "Bakmie Spesial Pangsit",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "197"
    },
    {
      "id_menu": 147,
      "nama_menu": "Bakmie Spesial Mix",
      "harga": 22000,
      "best_seller": "Ya",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "198"
    },
    {
      "id_menu": 148,
      "nama_menu": "Chicken Katsudon",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "199"
    },
    {
      "id_menu": 149,
      "nama_menu": "Chicken Katsudon-Curry",
      "harga": 19000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "200"
    },
    {
      "id_menu": 150,
      "nama_menu": "Chicken Katsudon-Buri",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "201"
    },
    {
      "id_menu": 151,
      "nama_menu": "Chicken Katsudon-Fire",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "202"
    },
    {
      "id_menu": 152,
      "nama_menu": "Chicken Katsudon-Special",
      "harga": 24000,
      "best_seller": "Ya",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "203"
    },
    {
      "id_menu": 153,
      "nama_menu": "Chicken Karaagedon",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "204"
    },
    {
      "id_menu": 154,
      "nama_menu": "Chicken Karaagedon-Curry",
      "harga": 19000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "205"
    },
    {
      "id_menu": 155,
      "nama_menu": "Chicken Karaagedon-Buri",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "206"
    },
    {
      "id_menu": 156,
      "nama_menu": "Chicken Karaagedon-Fire",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "207"
    },
    {
      "id_menu": 157,
      "nama_menu": "Chicken Karaagedon-Special",
      "harga": 24000,
      "best_seller": "Ya",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "208"
    },
    {
      "id_menu": 158,
      "nama_menu": "Wonton Soup",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "209"
    },
    {
      "id_menu": 159,
      "nama_menu": "Bakso Soup",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "210"
    },
    {
      "id_menu": 160,
      "nama_menu": "Ganyang Soup",
      "harga": 19000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 161,
      "nama_menu": "Extra porsi bakmie (jumbo)",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "211"
    },
    {
      "id_menu": 162,
      "nama_menu": "Fish and Chips",
      "harga": 35000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "212, 213"
    },
    {
      "id_menu": 163,
      "nama_menu": "Fish and Butter Rice",
      "harga": 35000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "214, 215"
    },
    {
      "id_menu": 164,
      "nama_menu": "Fish and Creamy Pasta",
      "harga": 35000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "10",
      "id_jenis": "2",
      "Menu_Bahans": "216, 217"
    },
    {
      "id_menu": 165,
      "nama_menu": "Extra Chicken Katsu",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "218"
    },
    {
      "id_menu": 166,
      "nama_menu": "Extra Chicken Karaage",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "219"
    },
    {
      "id_menu": 167,
      "nama_menu": "Pangsit Goreng",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "220, 221"
    },
    {
      "id_menu": 168,
      "nama_menu": "Bakso Goreng",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "222"
    },
    {
      "id_menu": 169,
      "nama_menu": "Pangsit Rebus",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "223, 224"
    },
    {
      "id_menu": 170,
      "nama_menu": "Bakso Rebus",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "225"
    },
    {
      "id_menu": 171,
      "nama_menu": "Telur",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "226"
    },
    {
      "id_menu": 172,
      "nama_menu": "Kwetiau Goreng Spesial",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "227"
    },
    {
      "id_menu": 173,
      "nama_menu": "Ayam Jamur",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "11",
      "Menu_Bahans": "228, 229"
    },
    {
      "id_menu": 174,
      "nama_menu": "Salad",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "11",
      "id_jenis": "8",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 175,
      "nama_menu": "Nori Soup",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "230"
    },
    {
      "id_menu": 176,
      "nama_menu": "Sambal Chili Oil",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "3",
      "id_jenis": "9",
      "Menu_Bahans": "231"
    },
    {
      "id_menu": 177,
      "nama_menu": "Saus Jepang",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "3",
      "id_jenis": "9",
      "Menu_Bahans": "232"
    },
    {
      "id_menu": 178,
      "nama_menu": "Es Teh Tawar",
      "harga": 2000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "7",
      "id_jenis": "5",
      "Menu_Bahans": "233"
    },
    {
      "id_menu": 179,
      "nama_menu": "Es Teh Manis",
      "harga": 4000,
      "best_seller": "Ya",
      "id_umkm": "5",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "234"
    },
    {
      "id_menu": 180,
      "nama_menu": "Es Teh Lemon",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "235"
    },
    {
      "id_menu": 181,
      "nama_menu": "Es Teh Tarik",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "236"
    },
    {
      "id_menu": 182,
      "nama_menu": "Es Teh Peach",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "237"
    },
    {
      "id_menu": 183,
      "nama_menu": "Es Teh Apel",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "238"
    },
    {
      "id_menu": 184,
      "nama_menu": "Mineral Botol",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "7",
      "id_jenis": "5",
      "Menu_Bahans": "239"
    },
    {
      "id_menu": 185,
      "nama_menu": "Jus Mangga",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "8",
      "id_jenis": "5",
      "Menu_Bahans": "240"
    },
    {
      "id_menu": 186,
      "nama_menu": "Jus Strawberry",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "8",
      "id_jenis": "5",
      "Menu_Bahans": "241"
    },
    {
      "id_menu": 187,
      "nama_menu": "Jus Jeruk",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "242"
    },
    {
      "id_menu": 188,
      "nama_menu": "Jus Jambu",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "5",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "243"
    },
    {
      "id_menu": 189,
      "nama_menu": "Bakmi Polos Asin",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "244"
    },
    {
      "id_menu": 190,
      "nama_menu": "Bakmi Polos Manis",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "2",
      "id_jenis": "1",
      "Menu_Bahans": "245"
    },
    {
      "id_menu": 191,
      "nama_menu": "Bakmi Bakso Asin",
      "harga": 25000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "246"
    },
    {
      "id_menu": 192,
      "nama_menu": "Bakmi Bakso Manis",
      "harga": 25000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "2",
      "id_jenis": "1",
      "Menu_Bahans": "247"
    },
    {
      "id_menu": 193,
      "nama_menu": "Bakmi Pangsit Asin",
      "harga": 25000,
      "best_seller": "Ya",
      "id_umkm": "7",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "248"
    },
    {
      "id_menu": 194,
      "nama_menu": "Bakmi Pangsit Manis ",
      "harga": 25000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "2",
      "id_jenis": "1",
      "Menu_Bahans": "249"
    },
    {
      "id_menu": 195,
      "nama_menu": "Bakmi Amor Asin",
      "harga": 30000,
      "best_seller": "Ya",
      "id_umkm": "7",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "250"
    },
    {
      "id_menu": 196,
      "nama_menu": "Bakmi Amor Manis",
      "harga": 30000,
      "best_seller": "Ya",
      "id_umkm": "7",
      "id_rasa": "2",
      "id_jenis": "1",
      "Menu_Bahans": "251"
    },
    {
      "id_menu": 197,
      "nama_menu": "Pangsit Goreng",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "252, 253"
    },
    {
      "id_menu": 198,
      "nama_menu": "Grilled Chicken",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": "254"
    },
    {
      "id_menu": 199,
      "nama_menu": "Chicken Roll",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "255"
    },
    {
      "id_menu": 200,
      "nama_menu": "Naga Goreng",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "256, 257"
    },
    {
      "id_menu": 201,
      "nama_menu": "Es Teh Manis",
      "harga": 5000,
      "best_seller": "Ya",
      "id_umkm": "7",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "258"
    },
    {
      "id_menu": 202,
      "nama_menu": "Teh Manis Panas",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "2",
      "id_jenis": "6",
      "Menu_Bahans": "259"
    },
    {
      "id_menu": 203,
      "nama_menu": "Es Teh Tawar",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "7",
      "id_jenis": "5",
      "Menu_Bahans": "260"
    },
    {
      "id_menu": 204,
      "nama_menu": "Teh Tawar Panas",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "7",
      "id_jenis": "6",
      "Menu_Bahans": "261"
    },
    {
      "id_menu": 205,
      "nama_menu": "Air Mineral",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "7",
      "id_jenis": "5",
      "Menu_Bahans": "262"
    },
    {
      "id_menu": 206,
      "nama_menu": "Lemon Tea",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "263"
    },
    {
      "id_menu": 207,
      "nama_menu": "Jeruk Kalamansi",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "7",
      "id_rasa": "5",
      "id_jenis": "5",
      "Menu_Bahans": "264"
    },
    {
      "id_menu": 208,
      "nama_menu": "Bebek Ori",
      "harga": 32000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "265"
    },
    {
      "id_menu": 209,
      "nama_menu": "Bebek Setan",
      "harga": 32000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "266"
    },
    {
      "id_menu": 210,
      "nama_menu": "Iga Bakar",
      "harga": 40000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": "267"
    },
    {
      "id_menu": 211,
      "nama_menu": "Iga Penyet",
      "harga": 40000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "268"
    },
    {
      "id_menu": 212,
      "nama_menu": "Palu Konro",
      "harga": 40000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "269"
    },
    {
      "id_menu": 213,
      "nama_menu": "Nasi Tutug Oncom Ori",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "270, 271"
    },
    {
      "id_menu": 214,
      "nama_menu": "Nasi Tutug Oncom Special",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "272, 273"
    },
    {
      "id_menu": 215,
      "nama_menu": "Nasi Bakar",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": "274"
    },
    {
      "id_menu": 216,
      "nama_menu": "Nasi Kebuli Ayam",
      "harga": 30000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": null,
      "Menu_Bahans": "275"
    },
    {
      "id_menu": 217,
      "nama_menu": "Nasi Kebuli Kambing",
      "harga": 35000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": null,
      "Menu_Bahans": "275"
    },
    {
      "id_menu": 218,
      "nama_menu": "Nasi Karedok Lenca & Kacang Panjang KP Panyingkiran Desa Samida Kec Selaawi Kab Garut",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "3",
      "id_jenis": null,
      "Menu_Bahans": "277"
    },
    {
      "id_menu": 219,
      "nama_menu": "Capcay SPCL",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "11",
      "Menu_Bahans": "278"
    },
    {
      "id_menu": 220,
      "nama_menu": "Sapoe Ayam",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "279"
    },
    {
      "id_menu": 221,
      "nama_menu": "Ayam Kuah Soda",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "280"
    },
    {
      "id_menu": 222,
      "nama_menu": "Ayam Black Black",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "281"
    },
    {
      "id_menu": 223,
      "nama_menu": "Ayam Rica Rica",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": ""
    },
    {
      "id_menu": 224,
      "nama_menu": "Ayam Tumis Cabai Hijau",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "282"
    },
    {
      "id_menu": 225,
      "nama_menu": "Tongseng Sapi",
      "harga": 33000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "283"
    },
    {
      "id_menu": 226,
      "nama_menu": "Tongseng Kambing",
      "harga": 33000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "284"
    },
    {
      "id_menu": 227,
      "nama_menu": "Ayam Bakar",
      "harga": 17000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": "285"
    },
    {
      "id_menu": 228,
      "nama_menu": "Ayam Gepuk",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "2",
      "id_jenis": "2",
      "Menu_Bahans": "286"
    },
    {
      "id_menu": 229,
      "nama_menu": "Ayam Barbeque",
      "harga": 17000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "287"
    },
    {
      "id_menu": 230,
      "nama_menu": "Ayam Bakakak Capoe",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "288"
    },
    {
      "id_menu": 231,
      "nama_menu": "Ayam Penyet",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "289"
    },
    {
      "id_menu": 232,
      "nama_menu": "Ayam Taliwang",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "290"
    },
    {
      "id_menu": 233,
      "nama_menu": "Ayam Panggang Bumbu Kampung",
      "harga": 17000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "291"
    },
    {
      "id_menu": 234,
      "nama_menu": "Nasi Goreng Ori",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "292"
    },
    {
      "id_menu": 235,
      "nama_menu": "Nasi Goreng Bakso",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "293"
    },
    {
      "id_menu": 236,
      "nama_menu": "Nasi Goreng Sosis",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "294"
    },
    {
      "id_menu": 237,
      "nama_menu": "Nasi Goreng Ikan Asin",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "295"
    },
    {
      "id_menu": 238,
      "nama_menu": "Nasi Goreng Kornet",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "296"
    },
    {
      "id_menu": 239,
      "nama_menu": "Nasi Goreng Ayam",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "297"
    },
    {
      "id_menu": 240,
      "nama_menu": "Nasi Goreng Special",
      "harga": 30000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "298"
    },
    {
      "id_menu": 241,
      "nama_menu": "Nasi Goreng Kambing",
      "harga": 33000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "299"
    },
    {
      "id_menu": 242,
      "nama_menu": "Nasi Goreng Sapi",
      "harga": 33000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "300"
    },
    {
      "id_menu": 243,
      "nama_menu": "Pisang bakar susu",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "2",
      "id_jenis": "3",
      "Menu_Bahans": "301"
    },
    {
      "id_menu": 244,
      "nama_menu": "Pisang bakar susu cokelat",
      "harga": 23000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "2",
      "id_jenis": "3",
      "Menu_Bahans": "302"
    },
    {
      "id_menu": 245,
      "nama_menu": "Es buah",
      "harga": 15000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "11",
      "id_jenis": "8",
      "Menu_Bahans": "303"
    },
    {
      "id_menu": 246,
      "nama_menu": "Salad buah",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "11",
      "id_jenis": "8",
      "Menu_Bahans": "304"
    },
    {
      "id_menu": 247,
      "nama_menu": "Roti bakar susu",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "2",
      "id_jenis": "3",
      "Menu_Bahans": "305"
    },
    {
      "id_menu": 248,
      "nama_menu": "Roti bakar susu cokelat",
      "harga": 17000,
      "best_seller": "Ya",
      "id_umkm": "6",
      "id_rasa": "2",
      "id_jenis": "3",
      "Menu_Bahans": "306"
    },
    {
      "id_menu": 249,
      "nama_menu": "Jus Pisang",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "6",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "307"
    },
    {
      "id_menu": 250,
      "nama_menu": "Mie San Goreng Original",
      "harga": 15500,
      "best_seller": "Ya",
      "id_umkm": "3",
      "id_rasa": "12",
      "id_jenis": "2",
      "Menu_Bahans": "308"
    },
    {
      "id_menu": 251,
      "nama_menu": "Mie San Goreng Chicken Grill",
      "harga": 23500,
      "best_seller": "Ya",
      "id_umkm": "3",
      "id_rasa": "9",
      "id_jenis": "2",
      "Menu_Bahans": "309"
    },
    {
      "id_menu": 252,
      "nama_menu": "Mie San Goreng Beef",
      "harga": 27500,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "310"
    },
    {
      "id_menu": 253,
      "nama_menu": "Mie San Kuah Original",
      "harga": 25500,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "311"
    },
    {
      "id_menu": 254,
      "nama_menu": "Mie San Kuah Chicken Grill",
      "harga": 25500,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "312"
    },
    {
      "id_menu": 255,
      "nama_menu": "Mie San Kuah Beef",
      "harga": 29500,
      "best_seller": "Ya",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "313"
    },
    {
      "id_menu": 256,
      "nama_menu": "Pangsit Rebus",
      "harga": 12500,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "314, 315"
    },
    {
      "id_menu": 257,
      "nama_menu": "Dimsum Siomay Ayam",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "316"
    },
    {
      "id_menu": 258,
      "nama_menu": "Dimsum Kulit Tahu Ayam",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "317, 318"
    },
    {
      "id_menu": 259,
      "nama_menu": "Dimsum Nori",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "319, 320"
    },
    {
      "id_menu": 260,
      "nama_menu": "Dimsum Nori Cheese ",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "321, 322, 323"
    },
    {
      "id_menu": 261,
      "nama_menu": "Udang Keju",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "324, 325"
    },
    {
      "id_menu": 262,
      "nama_menu": "Dimsum Kulit Tahu Ayam Udang",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "326, 327, 328"
    },
    {
      "id_menu": 263,
      "nama_menu": "Dimsum Siomay Ayam Udang",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "329, 330"
    },
    {
      "id_menu": 264,
      "nama_menu": "Dimsum Siomay Ayam Cheese ",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": "331, 332"
    },
    {
      "id_menu": 265,
      "nama_menu": "Dimsum Siomay Ayam Mentai",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "12",
      "id_jenis": "4",
      "Menu_Bahans": "333, 334"
    },
    {
      "id_menu": 266,
      "nama_menu": "Dragon Ball",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "3",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "335, 338"
    },
    {
      "id_menu": 267,
      "nama_menu": "Nasi Uduk",
      "harga": 11250,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "336"
    },
    {
      "id_menu": 268,
      "nama_menu": "Nasi Goreng",
      "harga": 23750,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "337"
    },
    {
      "id_menu": 269,
      "nama_menu": "Lele Goreng",
      "harga": 18750,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "339"
    },
    {
      "id_menu": 270,
      "nama_menu": "Lele Bakar",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": "340"
    },
    {
      "id_menu": 271,
      "nama_menu": "Ayam Goreng",
      "harga": 22500,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "341"
    },
    {
      "id_menu": 272,
      "nama_menu": "Ayam Bakar",
      "harga": 23750,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": "342"
    },
    {
      "id_menu": 273,
      "nama_menu": "Bebek Goreng",
      "harga": 40000,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "343"
    },
    {
      "id_menu": 274,
      "nama_menu": "Bebek Bakar",
      "harga": 40000,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": "344"
    },
    {
      "id_menu": 275,
      "nama_menu": "Soto Ayam",
      "harga": 19000,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "345"
    },
    {
      "id_menu": 276,
      "nama_menu": "Soto Babat",
      "harga": 19000,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "346"
    },
    {
      "id_menu": 277,
      "nama_menu": "Soto Kikil",
      "harga": 19000,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": "347"
    },
    {
      "id_menu": 278,
      "nama_menu": "Sate Atiampela",
      "harga": 11250,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "348, 349"
    },
    {
      "id_menu": 279,
      "nama_menu": "Sate Usus",
      "harga": 11250,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 280,
      "nama_menu": "Sate Kulit",
      "harga": 11250,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "350"
    },
    {
      "id_menu": 281,
      "nama_menu": "Es Jeruk",
      "harga": 13750,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "351"
    },
    {
      "id_menu": 282,
      "nama_menu": "Es Milo",
      "harga": 12500,
      "best_seller": "Tidak",
      "id_umkm": "2",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "352"
    },
    {
      "id_menu": 283,
      "nama_menu": "Nasi Rendang",
      "harga": 21000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "353"
    },
    {
      "id_menu": 284,
      "nama_menu": "Nasi Ayam Bakar",
      "harga": 21000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": "354, 355"
    },
    {
      "id_menu": 285,
      "nama_menu": "Nasi Ayam Balado",
      "harga": 21000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "356, 357"
    },
    {
      "id_menu": 286,
      "nama_menu": "Nasi Ayam Cabe Hijau",
      "harga": 21000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "358, 359"
    },
    {
      "id_menu": 287,
      "nama_menu": "Nasi Paru",
      "harga": 21000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "360, 361"
    },
    {
      "id_menu": 288,
      "nama_menu": "Nasi Dendeng Merah",
      "harga": 21000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "9",
      "id_jenis": "2",
      "Menu_Bahans": "362"
    },
    {
      "id_menu": 289,
      "nama_menu": "Nasi Dendeng Cabe Hijau",
      "harga": 21000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": "363"
    },
    {
      "id_menu": 290,
      "nama_menu": "Perkedel Jagung",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "364"
    },
    {
      "id_menu": 291,
      "nama_menu": "Perkedel Kentang",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "365"
    },
    {
      "id_menu": 292,
      "nama_menu": "Tempe Mendoan",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "366"
    },
    {
      "id_menu": 293,
      "nama_menu": "Tempe Goreng",
      "harga": 3000,
      "best_seller": "Tidak",
      "id_umkm": "8",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "367"
    },
    {
      "id_menu": 294,
      "nama_menu": "Ayam Bakar Pedas Taliwang",
      "harga": 18700,
      "best_seller": "Ya",
      "id_umkm": "9",
      "id_rasa": "3",
      "id_jenis": "3",
      "Menu_Bahans": "368"
    },
    {
      "id_menu": 295,
      "nama_menu": "Ayam Bakar Manis",
      "harga": 18700,
      "best_seller": "Tidak",
      "id_umkm": "9",
      "id_rasa": "2",
      "id_jenis": "3",
      "Menu_Bahans": "369"
    },
    {
      "id_menu": 296,
      "nama_menu": "Ayam Goreng Kremes",
      "harga": 18700,
      "best_seller": "Tidak",
      "id_umkm": "9",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "370"
    },
    {
      "id_menu": 297,
      "nama_menu": "Telur Dadar Renda",
      "harga": 7500,
      "best_seller": "Tidak",
      "id_umkm": "9",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "371"
    },
    {
      "id_menu": 298,
      "nama_menu": "Oseng Kangkung Belacan ",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "9",
      "id_rasa": "3",
      "id_jenis": "11",
      "Menu_Bahans": "372"
    },
    {
      "id_menu": 299,
      "nama_menu": "Air Mineral",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "9",
      "id_rasa": "7",
      "id_jenis": "5",
      "Menu_Bahans": "373"
    },
    {
      "id_menu": 300,
      "nama_menu": "Es Teh Manis",
      "harga": 6500,
      "best_seller": "Tidak",
      "id_umkm": "9",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "374"
    },
    {
      "id_menu": 301,
      "nama_menu": "Lele",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "10",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "375"
    },
    {
      "id_menu": 302,
      "nama_menu": "Ayam Paha",
      "harga": 17500,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "9",
      "id_jenis": "2",
      "Menu_Bahans": "376"
    },
    {
      "id_menu": 303,
      "nama_menu": "Nasi Uduk",
      "harga": 7500,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "4",
      "id_jenis": null,
      "Menu_Bahans": "377"
    },
    {
      "id_menu": 304,
      "nama_menu": "Ayam Dada",
      "harga": 17500,
      "best_seller": "Tidak",
      "id_umkm": "10",
      "id_rasa": "9",
      "id_jenis": "2",
      "Menu_Bahans": "378"
    },
    {
      "id_menu": 305,
      "nama_menu": "Bebek Paha",
      "harga": 31000,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "9",
      "id_jenis": "2",
      "Menu_Bahans": "379"
    },
    {
      "id_menu": 306,
      "nama_menu": "Bebek Dada",
      "harga": 32000,
      "best_seller": "Tidak",
      "id_umkm": "10",
      "id_rasa": "9",
      "id_jenis": "2",
      "Menu_Bahans": "380"
    },
    {
      "id_menu": 307,
      "nama_menu": "Kulit Goreng",
      "harga": 4500,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "381"
    },
    {
      "id_menu": 308,
      "nama_menu": "Usus Goreng",
      "harga": 4500,
      "best_seller": "Tidak",
      "id_umkm": "10",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "382"
    },
    {
      "id_menu": 309,
      "nama_menu": "Tempe Goreng",
      "harga": 2500,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "383"
    },
    {
      "id_menu": 310,
      "nama_menu": "Tahu",
      "harga": 2500,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "384"
    },
    {
      "id_menu": 311,
      "nama_menu": "Telur Puyuh",
      "harga": 5500,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "384"
    },
    {
      "id_menu": 312,
      "nama_menu": "Ati Ampela",
      "harga": 5500,
      "best_seller": "Tidak",
      "id_umkm": "10",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "386, 387"
    },
    {
      "id_menu": 313,
      "nama_menu": "Kol Goreng",
      "harga": 5000,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "388"
    },
    {
      "id_menu": 314,
      "nama_menu": "Jukut Goreng (Selada Air)",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "10",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "389"
    },
    {
      "id_menu": 315,
      "nama_menu": "Es Jeruk",
      "harga": 9000,
      "best_seller": "Ya",
      "id_umkm": "10",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "390"
    },
    {
      "id_menu": 316,
      "nama_menu": "Ayam Goreng Bawang 1",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "391"
    },
    {
      "id_menu": 317,
      "nama_menu": "Ayam Goreng Bawang 2",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "392"
    },
    {
      "id_menu": 318,
      "nama_menu": "Lele Goreng Bawang",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "393"
    },
    {
      "id_menu": 319,
      "nama_menu": "Soto",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 320,
      "nama_menu": "Telur Bawang",
      "harga": 9000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "394"
    },
    {
      "id_menu": 321,
      "nama_menu": "Perkedel Kentang",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "395"
    },
    {
      "id_menu": 322,
      "nama_menu": "Sate Kulit",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "396"
    },
    {
      "id_menu": 323,
      "nama_menu": "Sate Telur Puyuh",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "397"
    },
    {
      "id_menu": 324,
      "nama_menu": "Sate Usus",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "398"
    },
    {
      "id_menu": 325,
      "nama_menu": "Sate Ati",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": "399"
    },
    {
      "id_menu": 326,
      "nama_menu": "Tempe Bacem",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "2",
      "id_jenis": "2",
      "Menu_Bahans": "400"
    },
    {
      "id_menu": 327,
      "nama_menu": "Susu Zee",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "401"
    },
    {
      "id_menu": 328,
      "nama_menu": "Nutrisari (All Variant)",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "402"
    },
    {
      "id_menu": 329,
      "nama_menu": "Teh Manis Panas",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "2",
      "id_jenis": "6",
      "Menu_Bahans": "403"
    },
    {
      "id_menu": 330,
      "nama_menu": "Es Teh Manis",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "404"
    },
    {
      "id_menu": 331,
      "nama_menu": "Air Mineral",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "13",
      "id_rasa": "7",
      "id_jenis": "5",
      "Menu_Bahans": "405"
    },
    {
      "id_menu": 332,
      "nama_menu": "Nasi Goreng",
      "harga": 25000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "406"
    },
    {
      "id_menu": 333,
      "nama_menu": "Nasi Goreng Seafood",
      "harga": 35000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "407"
    },
    {
      "id_menu": 334,
      "nama_menu": "Mie Goreng",
      "harga": 25000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "408"
    },
    {
      "id_menu": 335,
      "nama_menu": "Mie Goreng Seafood",
      "harga": 35000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "409"
    },
    {
      "id_menu": 336,
      "nama_menu": "Fuyunghai",
      "harga": 35000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": null,
      "id_jenis": "11",
      "Menu_Bahans": "410, 411"
    },
    {
      "id_menu": 337,
      "nama_menu": "Kerang Ijo",
      "harga": 25000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "412"
    },
    {
      "id_menu": 338,
      "nama_menu": "Kerang Dara",
      "harga": 30000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "413"
    },
    {
      "id_menu": 339,
      "nama_menu": "Kerang Mix",
      "harga": 75000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": null,
      "id_jenis": null,
      "Menu_Bahans": "414"
    },
    {
      "id_menu": 340,
      "nama_menu": "Teh Manis",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": "415"
    },
    {
      "id_menu": 341,
      "nama_menu": "Jeruk Peras",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": "416"
    },
    {
      "id_menu": 342,
      "nama_menu": "Aqua Botol",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "7",
      "id_jenis": "5",
      "Menu_Bahans": "417"
    },
    {
      "id_menu": 343,
      "nama_menu": "Cumi Tepung",
      "harga": 49000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "418"
    },
    {
      "id_menu": 344,
      "nama_menu": "Udang Tepung",
      "harga": 49000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": "419"
    },
    {
      "id_menu": 345,
      "nama_menu": "Capcai",
      "harga": 25000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": null,
      "id_jenis": "11",
      "Menu_Bahans": "420"
    },
    {
      "id_menu": 346,
      "nama_menu": "Capcai Seafood",
      "harga": 35000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": null,
      "id_jenis": "11",
      "Menu_Bahans": "421"
    },
    {
      "id_menu": 347,
      "nama_menu": "Kangkung Polos",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": null,
      "id_jenis": "11",
      "Menu_Bahans": "422"
    },
    {
      "id_menu": 348,
      "nama_menu": "Kangkung Seafood",
      "harga": 35000,
      "best_seller": "Tidak",
      "id_umkm": "4",
      "id_rasa": null,
      "id_jenis": "11",
      "Menu_Bahans": "423"
    },
    {
      "id_menu": 349,
      "nama_menu": "Batagor",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "18",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 350,
      "nama_menu": "Siomay",
      "harga": 5000,
      "best_seller": "Ya",
      "id_umkm": "18",
      "id_rasa": "1",
      "id_jenis": "4",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 351,
      "nama_menu": "Nasi Goreng Ayam",
      "harga": 23000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "424"
    },
    {
      "id_menu": 352,
      "nama_menu": "Nasi Goreng Cikur",
      "harga": 23000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "425"
    },
    {
      "id_menu": 353,
      "nama_menu": "Nasi Goreng Sei Sapi",
      "harga": 28000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "426"
    },
    {
      "id_menu": 354,
      "nama_menu": "Nasi Goreng Kikil",
      "harga": 28000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": "427"
    },
    {
      "id_menu": 355,
      "nama_menu": "Mie Tek Tek Goreng",
      "harga": 26000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 356,
      "nama_menu": "Mie Tek Tek Rebus",
      "harga": 26000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 357,
      "nama_menu": "Ayam Dadu Crispy",
      "harga": 11000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 358,
      "nama_menu": "Telur Dadar Keriting",
      "harga": 10500,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 359,
      "nama_menu": "Telur Ceplok",
      "harga": 9000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 360,
      "nama_menu": "Ayam Bakar",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 361,
      "nama_menu": "Ayam Goreng",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 362,
      "nama_menu": "Tahu Lada Garam",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "12",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 363,
      "nama_menu": "Kentang Goreng",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 364,
      "nama_menu": "Pisang Bakar Coklat Susu Keju",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "2",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 365,
      "nama_menu": "Es Kopi",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "6",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 366,
      "nama_menu": "Es Kopi Susu",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 367,
      "nama_menu": "Ice Cappuccino",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "6",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 368,
      "nama_menu": "Es Teh Manis",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 369,
      "nama_menu": "Teh Manis Panas",
      "harga": 8000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "2",
      "id_jenis": "6",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 370,
      "nama_menu": "Ice Lemon Tea",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 371,
      "nama_menu": "Teh Tawar Dingin",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "7",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 372,
      "nama_menu": "Teh Tawar Panas",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "7",
      "id_jenis": "6",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 373,
      "nama_menu": "Sate Ayam",
      "harga": 40000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 374,
      "nama_menu": "Sate Sapi",
      "harga": 51000,
      "best_seller": "Tidak",
      "id_umkm": "26",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 375,
      "nama_menu": "Bakmi Original Asin",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 376,
      "nama_menu": "Bakmi Pangsit Asin",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 377,
      "nama_menu": "Bakmi Bakso Asin",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 378,
      "nama_menu": "Bakmi Ceker Asin",
      "harga": 22000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 379,
      "nama_menu": "Bakmi Bakso Pangsit Asin",
      "harga": 26000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 380,
      "nama_menu": "Bakmi Ayam Charsiu Asin",
      "harga": 26000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 381,
      "nama_menu": "Bakmi Sei Ayam Asin",
      "harga": 26000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 382,
      "nama_menu": "Bakmi Sei Sapi Asin",
      "harga": 31000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 383,
      "nama_menu": "Bakmi Ayam Charsiu Komplit Asin\n",
      "harga": 36000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 384,
      "nama_menu": "Bakmi Sei Ayam Komplit Asin",
      "harga": 36000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 385,
      "nama_menu": "Bakmi Sei Sapi Komplit Asin",
      "harga": 39000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "1",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 386,
      "nama_menu": "Bakso Goreng ",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 387,
      "nama_menu": "Pangsit Goreng ",
      "harga": 10000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 388,
      "nama_menu": "Sei Ayam",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "4",
      "id_jenis": null,
      "Menu_Bahans": ""
    },
    {
      "id_menu": 389,
      "nama_menu": "Sei Sapi",
      "harga": 17500,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "4",
      "id_jenis": null,
      "Menu_Bahans": ""
    },
    {
      "id_menu": 390,
      "nama_menu": "Ayam Charsiu ",
      "harga": 12500,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "2",
      "id_jenis": null,
      "Menu_Bahans": ""
    },
    {
      "id_menu": 391,
      "nama_menu": "Pangsit /3 pcs",
      "harga": 9500,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 392,
      "nama_menu": "Bakso /3 pcs",
      "harga": 9500,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "4",
      "id_jenis": "1",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 393,
      "nama_menu": "Ceker /3 pcs",
      "harga": 7500,
      "best_seller": "Tidak",
      "id_umkm": "23",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 394,
      "nama_menu": "Ayam Bakar Pedas",
      "harga": 19500,
      "best_seller": "Ya",
      "id_umkm": "12",
      "id_rasa": "3",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 395,
      "nama_menu": "Ayam Goreng Pedas",
      "harga": 19500,
      "best_seller": "Ya",
      "id_umkm": "12",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 396,
      "nama_menu": "Ayam Bakar Manis",
      "harga": 19500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "2",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 397,
      "nama_menu": "Ayam Goreng Manis",
      "harga": 19500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "2",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 398,
      "nama_menu": "Ayam Goreng Asin",
      "harga": 19500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 399,
      "nama_menu": "Pete Bakar ",
      "harga": 13500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 400,
      "nama_menu": "Pete Goreng ",
      "harga": 13500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 401,
      "nama_menu": "Ati Ampela Goreng ",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 402,
      "nama_menu": "Ati Ampela Bakar ",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "3",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 403,
      "nama_menu": "Kol Goreng ",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 404,
      "nama_menu": "Sate Kulit Asin ",
      "harga": 4500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 405,
      "nama_menu": "Tahu Goreng ",
      "harga": 3000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 406,
      "nama_menu": "Tahu Bakar ",
      "harga": 3000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 407,
      "nama_menu": "Tempe Goreng ",
      "harga": 2000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 408,
      "nama_menu": "Tempe Bakar ",
      "harga": 2000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 409,
      "nama_menu": "Kepala Ayam ",
      "harga": 2000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 410,
      "nama_menu": "Usus Goreng",
      "harga": 2500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 411,
      "nama_menu": "Usus Bakar ",
      "harga": 2500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "1",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 412,
      "nama_menu": "Sate Kulit Pedas",
      "harga": 4500,
      "best_seller": "Ya",
      "id_umkm": "12",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 413,
      "nama_menu": "Jukut Goreng ",
      "harga": 5500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 414,
      "nama_menu": "Bebek Pedas Bakar",
      "harga": 30000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "3",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 415,
      "nama_menu": "Bebek Pedas Goreng ",
      "harga": 30000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 416,
      "nama_menu": "Teh Tawar ",
      "harga": 1000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "7",
      "id_jenis": "6",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 417,
      "nama_menu": "Es Teh Manis",
      "harga": 6000,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 418,
      "nama_menu": "Es Jeruk",
      "harga": 8500,
      "best_seller": "Tidak",
      "id_umkm": "12",
      "id_rasa": "11",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 419,
      "nama_menu": "Mie Nyemek",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "4",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 420,
      "nama_menu": "Kwotio Goreng",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 421,
      "nama_menu": "Mie Goreng",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 422,
      "nama_menu": "Nasi Goreng Spesial",
      "harga": 19000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 423,
      "nama_menu": "Nasi Goreng Sosis",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 424,
      "nama_menu": "Nasi Goreng Biasa",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 425,
      "nama_menu": "Nasi Goreng Mawut",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 426,
      "nama_menu": "Nasi Goreng Ayam",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 427,
      "nama_menu": "Nasi Goreng Bakso",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 428,
      "nama_menu": "Sate Telur",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 429,
      "nama_menu": "Sate Usus",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 430,
      "nama_menu": "Sate Ati",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 431,
      "nama_menu": "Kulit Ayam",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 432,
      "nama_menu": "Sate Ampela",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 433,
      "nama_menu": "Sate Kikil",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 434,
      "nama_menu": "Sate Kerang Laut",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": null,
      "Menu_Bahans": ""
    },
    {
      "id_menu": 435,
      "nama_menu": "Sate Kerang Tawar",
      "harga": 4000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "4",
      "id_jenis": null,
      "Menu_Bahans": ""
    },
    {
      "id_menu": 436,
      "nama_menu": "Pecel Sayur",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "2",
      "id_jenis": null,
      "Menu_Bahans": ""
    },
    {
      "id_menu": 437,
      "nama_menu": "Ceker Pedas",
      "harga": 19500,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "3",
      "id_jenis": null,
      "Menu_Bahans": ""
    },
    {
      "id_menu": 438,
      "nama_menu": "Susu Jahe",
      "harga": 8500,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "9",
      "id_jenis": "6",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 439,
      "nama_menu": "Teh Jahe",
      "harga": 7500,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "3",
      "id_jenis": "6",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 440,
      "nama_menu": "Es Susu Jeruk",
      "harga": 11000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "8",
      "id_jenis": "5",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 441,
      "nama_menu": "Wedang Jahe",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "14",
      "id_rasa": "3",
      "id_jenis": "6",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 442,
      "nama_menu": "Crispy Lava",
      "harga": 17000,
      "best_seller": "Ya",
      "id_umkm": "11",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 443,
      "nama_menu": "Crispy Golden Cheese ",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "11",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 444,
      "nama_menu": "Crispy Lava Tower",
      "harga": 35000,
      "best_seller": "Ya",
      "id_umkm": "11",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 445,
      "nama_menu": "Ice Cream Toast Strawberry ",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "11",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 446,
      "nama_menu": "Ice Cream Toast Salted Caramel ",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "11",
      "id_rasa": "2",
      "id_jenis": "8",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 447,
      "nama_menu": "Happy Fries ",
      "harga": 7000,
      "best_seller": "Ya",
      "id_umkm": "11",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 448,
      "nama_menu": "Seaweed Fries",
      "harga": 7000,
      "best_seller": "Tidak",
      "id_umkm": "11",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 449,
      "nama_menu": "Mac n Cheese ",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "11",
      "id_rasa": "10",
      "id_jenis": "7",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 450,
      "nama_menu": "Original Corn Ribs ",
      "harga": 12000,
      "best_seller": "Tidak",
      "id_umkm": "11",
      "id_rasa": "2",
      "id_jenis": "7",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 451,
      "nama_menu": "Signature Corn Ribs ",
      "harga": 15000,
      "best_seller": "Ya",
      "id_umkm": "11",
      "id_rasa": "4",
      "id_jenis": "7",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 452,
      "nama_menu": "Pop Pop Lava",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "11",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 453,
      "nama_menu": "Cheesy Pop Pop",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "11",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 454,
      "nama_menu": "Tender Strip Supreme ",
      "harga": 17000,
      "best_seller": "Ya",
      "id_umkm": "11",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 455,
      "nama_menu": "Happy Chicken Wings ",
      "harga": 20000,
      "best_seller": "Ya",
      "id_umkm": "11",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 456,
      "nama_menu": "Sweet Iced Black Tea",
      "harga": 6000,
      "best_seller": "Ya",
      "id_umkm": "11",
      "id_rasa": "2",
      "id_jenis": "5",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 457,
      "nama_menu": "Otak Otak",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "19",
      "id_rasa": "1",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 458,
      "nama_menu": "Tahu Crispy ",
      "harga": 5000,
      "best_seller": "Tidak",
      "id_umkm": "19",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 459,
      "nama_menu": "Nasi Goreng Original ",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 460,
      "nama_menu": "Nasi Goreng Ayam",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 461,
      "nama_menu": "Nasi Goreng Bakso",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 462,
      "nama_menu": "Nasi Goreng Sosis",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 463,
      "nama_menu": "Nasi Goreng Ikan Teri",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ", "
    },
    {
      "id_menu": 464,
      "nama_menu": "Nasi Goreng Kornet",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 465,
      "nama_menu": "Nasi Goreng Kornet Keju",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 466,
      "nama_menu": "Nasi Goreng Mawut",
      "harga": 14000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 467,
      "nama_menu": "Nasi Goreng Mawut Komplit ",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 468,
      "nama_menu": "Nasi Goreng Jando ",
      "harga": 17000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 469,
      "nama_menu": "Nasi Goreng Jando Spesial",
      "harga": 20000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 470,
      "nama_menu": "Mie Goreng Original ",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 471,
      "nama_menu": "Kwetiau Original ",
      "harga": 13000,
      "best_seller": "Tidak",
      "id_umkm": "25",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 47,
      "nama_menu": "Chicken FR",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 473,
      "nama_menu": "Beef FR",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "3",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 474,
      "nama_menu": "Cumi FR",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 475,
      "nama_menu": "Udang FR",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 476,
      "nama_menu": "Cumi Lada Hitam + Nasi",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "12",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 477,
      "nama_menu": "Cumi Asam Manis + Nasi",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "8",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 478,
      "nama_menu": "Udang Lada Hitam + Nasi",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "12",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 479,
      "nama_menu": "Udang Asam Manis + Nasi",
      "harga": 18000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "8",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 480,
      "nama_menu": "Bistik Ayam + Nasi",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 481,
      "nama_menu": "Ayam Lada Hitam + Nasi",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "12",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 482,
      "nama_menu": "Ayam Rica Rica + Nasi",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "3",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 483,
      "nama_menu": "Kwetiau Goreng Ayam",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 484,
      "nama_menu": "Kwetiau Goreng Udang",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 485,
      "nama_menu": "Kwetiau Goreng Cumi",
      "harga": 15000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    },
    {
      "id_menu": 486,
      "nama_menu": "Kwetiau Goreng Sapi",
      "harga": 16000,
      "best_seller": "Tidak",
      "id_umkm": "16",
      "id_rasa": "4",
      "id_jenis": "2",
      "Menu_Bahans": ""
    }
  ],
  "MENU_BAHAN": [
    {
      "id_menu_bahan": 1,
      "id_menu": "1",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 2,
      "id_menu": "1",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 3,
      "id_menu": "2",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 4,
      "id_menu": "2",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 5,
      "id_menu": "2",
      "id_bahan": "10"
    },
    {
      "id_menu_bahan": 6,
      "id_menu": "3",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 7,
      "id_menu": "3",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 8,
      "id_menu": "3",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 9,
      "id_menu": "4",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 10,
      "id_menu": "4",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 11,
      "id_menu": "4",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 12,
      "id_menu": "5",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 13,
      "id_menu": "6",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 14,
      "id_menu": "7",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 15,
      "id_menu": "7",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 16,
      "id_menu": "8",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 17,
      "id_menu": "8",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 18,
      "id_menu": "9",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 19,
      "id_menu": "9",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 20,
      "id_menu": "9",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 21,
      "id_menu": "10",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 22,
      "id_menu": "10",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 23,
      "id_menu": "11",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 24,
      "id_menu": "12",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 25,
      "id_menu": "13",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 26,
      "id_menu": "13",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 27,
      "id_menu": "14",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 28,
      "id_menu": "14",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 29,
      "id_menu": "15",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 30,
      "id_menu": "15",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 31,
      "id_menu": "15",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 32,
      "id_menu": "16",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 33,
      "id_menu": "16",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 34,
      "id_menu": "16",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 35,
      "id_menu": "17",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 36,
      "id_menu": "25",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 37,
      "id_menu": "18",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 38,
      "id_menu": "19",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 39,
      "id_menu": "18",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 40,
      "id_menu": "19",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 41,
      "id_menu": "26",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 42,
      "id_menu": "32",
      "id_bahan": "15"
    },
    {
      "id_menu_bahan": 43,
      "id_menu": "33",
      "id_bahan": "4"
    },
    {
      "id_menu_bahan": 44,
      "id_menu": "35",
      "id_bahan": "9"
    },
    {
      "id_menu_bahan": 45,
      "id_menu": "42",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 46,
      "id_menu": "108",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 47,
      "id_menu": "40",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 48,
      "id_menu": "40",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 49,
      "id_menu": "20",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 50,
      "id_menu": "20",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 51,
      "id_menu": "21",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 52,
      "id_menu": "21",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 53,
      "id_menu": "21",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 54,
      "id_menu": "22",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 55,
      "id_menu": "23",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 56,
      "id_menu": "24",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 57,
      "id_menu": "22",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 58,
      "id_menu": "22",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 59,
      "id_menu": "23",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 60,
      "id_menu": "23",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 61,
      "id_menu": "24",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 62,
      "id_menu": "24",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 63,
      "id_menu": "24",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 64,
      "id_menu": "27",
      "id_bahan": "10"
    },
    {
      "id_menu_bahan": 65,
      "id_menu": "27",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 66,
      "id_menu": "28",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 67,
      "id_menu": "28",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 68,
      "id_menu": "29",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 69,
      "id_menu": "29",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 70,
      "id_menu": "41",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 71,
      "id_menu": "36",
      "id_bahan": "10"
    },
    {
      "id_menu_bahan": 72,
      "id_menu": "36",
      "id_bahan": "16"
    },
    {
      "id_menu_bahan": 73,
      "id_menu": "37",
      "id_bahan": "10"
    },
    {
      "id_menu_bahan": 74,
      "id_menu": "38",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 75,
      "id_menu": "39",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 76,
      "id_menu": "43",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 77,
      "id_menu": "44",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 78,
      "id_menu": "44",
      "id_bahan": "13"
    },
    {
      "id_menu_bahan": 79,
      "id_menu": "44",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 80,
      "id_menu": "45",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 81,
      "id_menu": "34",
      "id_bahan": "18"
    },
    {
      "id_menu_bahan": 82,
      "id_menu": "46",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 83,
      "id_menu": "46",
      "id_bahan": "19"
    },
    {
      "id_menu_bahan": 84,
      "id_menu": "49",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 85,
      "id_menu": "49",
      "id_bahan": "21"
    },
    {
      "id_menu_bahan": 86,
      "id_menu": "50",
      "id_bahan": "22"
    },
    {
      "id_menu_bahan": 87,
      "id_menu": "51",
      "id_bahan": "23"
    },
    {
      "id_menu_bahan": 88,
      "id_menu": "52",
      "id_bahan": "24"
    },
    {
      "id_menu_bahan": 89,
      "id_menu": "53",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 90,
      "id_menu": "53",
      "id_bahan": "25"
    },
    {
      "id_menu_bahan": 91,
      "id_menu": "54",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 92,
      "id_menu": "54",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 93,
      "id_menu": "55",
      "id_bahan": "21"
    },
    {
      "id_menu_bahan": 94,
      "id_menu": "55",
      "id_bahan": "26"
    },
    {
      "id_menu_bahan": 95,
      "id_menu": "56",
      "id_bahan": "26"
    },
    {
      "id_menu_bahan": 96,
      "id_menu": "57",
      "id_bahan": "27"
    },
    {
      "id_menu_bahan": 97,
      "id_menu": "58",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 98,
      "id_menu": "59",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 99,
      "id_menu": "59",
      "id_bahan": "21"
    },
    {
      "id_menu_bahan": 100,
      "id_menu": "60",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 101,
      "id_menu": "61",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 102,
      "id_menu": "62",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 103,
      "id_menu": "63",
      "id_bahan": "22"
    },
    {
      "id_menu_bahan": 104,
      "id_menu": "64",
      "id_bahan": "28"
    },
    {
      "id_menu_bahan": 105,
      "id_menu": "65",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 106,
      "id_menu": "65",
      "id_bahan": "6"
    },
    {
      "id_menu_bahan": 107,
      "id_menu": "66",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 108,
      "id_menu": "67",
      "id_bahan": "3"
    },
    {
      "id_menu_bahan": 109,
      "id_menu": "68",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 110,
      "id_menu": "69",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 111,
      "id_menu": "80",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 112,
      "id_menu": "70",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 113,
      "id_menu": "71",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 114,
      "id_menu": "72",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 115,
      "id_menu": "73",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 116,
      "id_menu": "74",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 117,
      "id_menu": "75",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 118,
      "id_menu": "76",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 119,
      "id_menu": "77",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 120,
      "id_menu": "78",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 121,
      "id_menu": "79",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 122,
      "id_menu": "81",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 123,
      "id_menu": "81",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 124,
      "id_menu": "82",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 125,
      "id_menu": "82",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 126,
      "id_menu": "83",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 127,
      "id_menu": "84",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 128,
      "id_menu": "85",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 129,
      "id_menu": "86",
      "id_bahan": "29"
    },
    {
      "id_menu_bahan": 130,
      "id_menu": "87",
      "id_bahan": "30"
    },
    {
      "id_menu_bahan": 131,
      "id_menu": "88",
      "id_bahan": "31"
    },
    {
      "id_menu_bahan": 132,
      "id_menu": "89",
      "id_bahan": "32"
    },
    {
      "id_menu_bahan": 133,
      "id_menu": "90",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 134,
      "id_menu": "91",
      "id_bahan": "28"
    },
    {
      "id_menu_bahan": 135,
      "id_menu": "91",
      "id_bahan": "29"
    },
    {
      "id_menu_bahan": 136,
      "id_menu": "92",
      "id_bahan": "28"
    },
    {
      "id_menu_bahan": 137,
      "id_menu": "93",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 138,
      "id_menu": "94",
      "id_bahan": "29"
    },
    {
      "id_menu_bahan": 139,
      "id_menu": "95",
      "id_bahan": "33"
    },
    {
      "id_menu_bahan": 140,
      "id_menu": "94",
      "id_bahan": "33"
    },
    {
      "id_menu_bahan": 141,
      "id_menu": "96",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 142,
      "id_menu": "96",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 143,
      "id_menu": "97",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 144,
      "id_menu": "101",
      "id_bahan": "8"
    },
    {
      "id_menu_bahan": 145,
      "id_menu": "102",
      "id_bahan": "8"
    },
    {
      "id_menu_bahan": 146,
      "id_menu": "103",
      "id_bahan": "34"
    },
    {
      "id_menu_bahan": 147,
      "id_menu": "104",
      "id_bahan": "34"
    },
    {
      "id_menu_bahan": 148,
      "id_menu": "105",
      "id_bahan": "34"
    },
    {
      "id_menu_bahan": 149,
      "id_menu": "105",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 150,
      "id_menu": "106",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 151,
      "id_menu": "107",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 152,
      "id_menu": "109",
      "id_bahan": "36"
    },
    {
      "id_menu_bahan": 153,
      "id_menu": "109",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 154,
      "id_menu": "110",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 155,
      "id_menu": "110",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 156,
      "id_menu": "111",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 157,
      "id_menu": "112",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 158,
      "id_menu": "113",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 159,
      "id_menu": "114",
      "id_bahan": "37"
    },
    {
      "id_menu_bahan": 160,
      "id_menu": "115",
      "id_bahan": "32"
    },
    {
      "id_menu_bahan": 161,
      "id_menu": "116",
      "id_bahan": "38"
    },
    {
      "id_menu_bahan": 162,
      "id_menu": "117",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 163,
      "id_menu": "118",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 164,
      "id_menu": "119",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 165,
      "id_menu": "120",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 166,
      "id_menu": "121",
      "id_bahan": "39"
    },
    {
      "id_menu_bahan": 167,
      "id_menu": "122",
      "id_bahan": "39"
    },
    {
      "id_menu_bahan": 168,
      "id_menu": "123",
      "id_bahan": "39"
    },
    {
      "id_menu_bahan": 169,
      "id_menu": "98",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 170,
      "id_menu": "99",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 171,
      "id_menu": "99",
      "id_bahan": "28"
    },
    {
      "id_menu_bahan": 172,
      "id_menu": "100",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": 173,
      "id_menu": "124",
      "id_bahan": "39"
    },
    {
      "id_menu_bahan": 174,
      "id_menu": "125",
      "id_bahan": "40"
    },
    {
      "id_menu_bahan": 175,
      "id_menu": "125",
      "id_bahan": "41"
    },
    {
      "id_menu_bahan": 176,
      "id_menu": "125",
      "id_bahan": "21"
    },
    {
      "id_menu_bahan": 177,
      "id_menu": "126",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 178,
      "id_menu": "127",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 179,
      "id_menu": "128",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 180,
      "id_menu": "129",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 181,
      "id_menu": "130",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 182,
      "id_menu": "131",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 183,
      "id_menu": "132",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 184,
      "id_menu": "133",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 185,
      "id_menu": "134",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 186,
      "id_menu": "135",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 187,
      "id_menu": "136",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 188,
      "id_menu": "137",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 189,
      "id_menu": "138",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 190,
      "id_menu": "139",
      "id_bahan": "35"
    },
    {
      "id_menu_bahan": 191,
      "id_menu": "140",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 192,
      "id_menu": "141",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 193,
      "id_menu": "142",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 194,
      "id_menu": "143",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 195,
      "id_menu": "144",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 196,
      "id_menu": "145",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 197,
      "id_menu": "146",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 198,
      "id_menu": "147",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 199,
      "id_menu": "148",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 200,
      "id_menu": "149",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 201,
      "id_menu": "150",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 202,
      "id_menu": "151",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 203,
      "id_menu": "152",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 204,
      "id_menu": "153",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 205,
      "id_menu": "154",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 206,
      "id_menu": "155",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 207,
      "id_menu": "156",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 208,
      "id_menu": "157",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 209,
      "id_menu": "158",
      "id_bahan": "42"
    },
    {
      "id_menu_bahan": 210,
      "id_menu": "159",
      "id_bahan": "43"
    },
    {
      "id_menu_bahan": 211,
      "id_menu": "161",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 212,
      "id_menu": "162",
      "id_bahan": "16"
    },
    {
      "id_menu_bahan": 213,
      "id_menu": "162",
      "id_bahan": "44"
    },
    {
      "id_menu_bahan": 214,
      "id_menu": "163",
      "id_bahan": "44"
    },
    {
      "id_menu_bahan": 215,
      "id_menu": "163",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 216,
      "id_menu": "164",
      "id_bahan": "44"
    },
    {
      "id_menu_bahan": 217,
      "id_menu": "164",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 218,
      "id_menu": "165",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 219,
      "id_menu": "166",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 220,
      "id_menu": "167",
      "id_bahan": "45"
    },
    {
      "id_menu_bahan": 221,
      "id_menu": "167",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 222,
      "id_menu": "168",
      "id_bahan": "43"
    },
    {
      "id_menu_bahan": 223,
      "id_menu": "169",
      "id_bahan": "45"
    },
    {
      "id_menu_bahan": 224,
      "id_menu": "169",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 225,
      "id_menu": "170",
      "id_bahan": "43"
    },
    {
      "id_menu_bahan": 226,
      "id_menu": "171",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 227,
      "id_menu": "172",
      "id_bahan": "46"
    },
    {
      "id_menu_bahan": 228,
      "id_menu": "173",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 229,
      "id_menu": "173",
      "id_bahan": "47"
    },
    {
      "id_menu_bahan": 230,
      "id_menu": "175",
      "id_bahan": "48"
    },
    {
      "id_menu_bahan": 231,
      "id_menu": "176",
      "id_bahan": "49"
    },
    {
      "id_menu_bahan": 232,
      "id_menu": "177",
      "id_bahan": "49"
    },
    {
      "id_menu_bahan": 233,
      "id_menu": "178",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 234,
      "id_menu": "179",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 235,
      "id_menu": "180",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 236,
      "id_menu": "181",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 237,
      "id_menu": "182",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 238,
      "id_menu": "183",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 239,
      "id_menu": "184",
      "id_bahan": "50"
    },
    {
      "id_menu_bahan": 240,
      "id_menu": "185",
      "id_bahan": "51"
    },
    {
      "id_menu_bahan": 241,
      "id_menu": "186",
      "id_bahan": "52"
    },
    {
      "id_menu_bahan": 242,
      "id_menu": "187",
      "id_bahan": "3"
    },
    {
      "id_menu_bahan": 243,
      "id_menu": "188",
      "id_bahan": "53"
    },
    {
      "id_menu_bahan": 244,
      "id_menu": "189",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 245,
      "id_menu": "190",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 246,
      "id_menu": "191",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 247,
      "id_menu": "192",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 248,
      "id_menu": "193",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 249,
      "id_menu": "194",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 250,
      "id_menu": "195",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 251,
      "id_menu": "196",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 252,
      "id_menu": "197",
      "id_bahan": "45"
    },
    {
      "id_menu_bahan": 253,
      "id_menu": "197",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 254,
      "id_menu": "198",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 255,
      "id_menu": "199",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 256,
      "id_menu": "200",
      "id_bahan": "45"
    },
    {
      "id_menu_bahan": 257,
      "id_menu": "200",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 258,
      "id_menu": "201",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 259,
      "id_menu": "202",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 260,
      "id_menu": "203",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 261,
      "id_menu": "204",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 262,
      "id_menu": "205",
      "id_bahan": "50"
    },
    {
      "id_menu_bahan": 263,
      "id_menu": "206",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 264,
      "id_menu": "207",
      "id_bahan": "3"
    },
    {
      "id_menu_bahan": 265,
      "id_menu": "208",
      "id_bahan": "2"
    },
    {
      "id_menu_bahan": 266,
      "id_menu": "209",
      "id_bahan": "2"
    },
    {
      "id_menu_bahan": 267,
      "id_menu": "210",
      "id_bahan": "54"
    },
    {
      "id_menu_bahan": 268,
      "id_menu": "211",
      "id_bahan": "54"
    },
    {
      "id_menu_bahan": 269,
      "id_menu": "212",
      "id_bahan": "54"
    },
    {
      "id_menu_bahan": 270,
      "id_menu": "213",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 271,
      "id_menu": "213",
      "id_bahan": "55"
    },
    {
      "id_menu_bahan": 272,
      "id_menu": "214",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 273,
      "id_menu": "214",
      "id_bahan": "55"
    },
    {
      "id_menu_bahan": 274,
      "id_menu": "215",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 275,
      "id_menu": "216",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 275,
      "id_menu": "217",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 277,
      "id_menu": "218",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 278,
      "id_menu": "219",
      "id_bahan": "18"
    },
    {
      "id_menu_bahan": 279,
      "id_menu": "220",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 280,
      "id_menu": "221",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 281,
      "id_menu": "222",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 282,
      "id_menu": "224",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 283,
      "id_menu": "225",
      "id_bahan": "6"
    },
    {
      "id_menu_bahan": 284,
      "id_menu": "226",
      "id_bahan": "56"
    },
    {
      "id_menu_bahan": 285,
      "id_menu": "227",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 286,
      "id_menu": "228",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 287,
      "id_menu": "229",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 288,
      "id_menu": "230",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 289,
      "id_menu": "231",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 290,
      "id_menu": "232",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 291,
      "id_menu": "233",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 292,
      "id_menu": "234",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 293,
      "id_menu": "235",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 295,
      "id_menu": "237",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 294,
      "id_menu": "236",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 296,
      "id_menu": "238",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 297,
      "id_menu": "239",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 298,
      "id_menu": "240",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 299,
      "id_menu": "241",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 300,
      "id_menu": "242",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 301,
      "id_menu": "243",
      "id_bahan": "9"
    },
    {
      "id_menu_bahan": 302,
      "id_menu": "244",
      "id_bahan": "9"
    },
    {
      "id_menu_bahan": 303,
      "id_menu": "245",
      "id_bahan": "57"
    },
    {
      "id_menu_bahan": 304,
      "id_menu": "246",
      "id_bahan": "57"
    },
    {
      "id_menu_bahan": 305,
      "id_menu": "247",
      "id_bahan": "58"
    },
    {
      "id_menu_bahan": 306,
      "id_menu": "248",
      "id_bahan": "58"
    },
    {
      "id_menu_bahan": 307,
      "id_menu": "249",
      "id_bahan": "9"
    },
    {
      "id_menu_bahan": 308,
      "id_menu": "250",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 309,
      "id_menu": "251",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 310,
      "id_menu": "252",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 311,
      "id_menu": "253",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 312,
      "id_menu": "254",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 313,
      "id_menu": "255",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 314,
      "id_menu": "256",
      "id_bahan": "45"
    },
    {
      "id_menu_bahan": 315,
      "id_menu": "256",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 316,
      "id_menu": "257",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 317,
      "id_menu": "258",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 318,
      "id_menu": "258",
      "id_bahan": "59"
    },
    {
      "id_menu_bahan": 319,
      "id_menu": "259",
      "id_bahan": "48"
    },
    {
      "id_menu_bahan": 320,
      "id_menu": "259",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 321,
      "id_menu": "260",
      "id_bahan": "48"
    },
    {
      "id_menu_bahan": 322,
      "id_menu": "260",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 323,
      "id_menu": "260",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 324,
      "id_menu": "261",
      "id_bahan": "25"
    },
    {
      "id_menu_bahan": 325,
      "id_menu": "261",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 326,
      "id_menu": "262",
      "id_bahan": "59"
    },
    {
      "id_menu_bahan": 327,
      "id_menu": "262",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 328,
      "id_menu": "262",
      "id_bahan": "25"
    },
    {
      "id_menu_bahan": 329,
      "id_menu": "263",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 330,
      "id_menu": "263",
      "id_bahan": "25"
    },
    {
      "id_menu_bahan": 331,
      "id_menu": "264",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 332,
      "id_menu": "264",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": 333,
      "id_menu": "265",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 334,
      "id_menu": "265",
      "id_bahan": "60"
    },
    {
      "id_menu_bahan": 335,
      "id_menu": "266",
      "id_bahan": "45"
    },
    {
      "id_menu_bahan": 336,
      "id_menu": "267",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 337,
      "id_menu": "268",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 338,
      "id_menu": "266",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 339,
      "id_menu": "269",
      "id_bahan": "61"
    },
    {
      "id_menu_bahan": 340,
      "id_menu": "270",
      "id_bahan": "61"
    },
    {
      "id_menu_bahan": 341,
      "id_menu": "271",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 342,
      "id_menu": "272",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 343,
      "id_menu": "273",
      "id_bahan": "2"
    },
    {
      "id_menu_bahan": 344,
      "id_menu": "274",
      "id_bahan": "2"
    },
    {
      "id_menu_bahan": 345,
      "id_menu": "275",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 346,
      "id_menu": "276",
      "id_bahan": "62"
    },
    {
      "id_menu_bahan": 347,
      "id_menu": "277",
      "id_bahan": "63"
    },
    {
      "id_menu_bahan": 348,
      "id_menu": "278",
      "id_bahan": "64"
    },
    {
      "id_menu_bahan": 349,
      "id_menu": "278",
      "id_bahan": "65"
    },
    {
      "id_menu_bahan": 350,
      "id_menu": "280",
      "id_bahan": "66"
    },
    {
      "id_menu_bahan": 351,
      "id_menu": "281",
      "id_bahan": "3"
    },
    {
      "id_menu_bahan": 352,
      "id_menu": "282",
      "id_bahan": "28"
    },
    {
      "id_menu_bahan": 353,
      "id_menu": "283",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 354,
      "id_menu": "284",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 355,
      "id_menu": "284",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 356,
      "id_menu": "285",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 357,
      "id_menu": "285",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 358,
      "id_menu": "286",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 359,
      "id_menu": "286",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 360,
      "id_menu": "287",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 361,
      "id_menu": "287",
      "id_bahan": "67"
    },
    {
      "id_menu_bahan": 362,
      "id_menu": "288",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 363,
      "id_menu": "289",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 364,
      "id_menu": "290",
      "id_bahan": "8"
    },
    {
      "id_menu_bahan": 365,
      "id_menu": "291",
      "id_bahan": "16"
    },
    {
      "id_menu_bahan": 366,
      "id_menu": "292",
      "id_bahan": "4"
    },
    {
      "id_menu_bahan": 367,
      "id_menu": "293",
      "id_bahan": "4"
    },
    {
      "id_menu_bahan": 368,
      "id_menu": "294",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 369,
      "id_menu": "295",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 370,
      "id_menu": "296",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 371,
      "id_menu": "297",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 372,
      "id_menu": "298",
      "id_bahan": "68"
    },
    {
      "id_menu_bahan": 373,
      "id_menu": "299",
      "id_bahan": "50"
    },
    {
      "id_menu_bahan": 374,
      "id_menu": "300",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 375,
      "id_menu": "301",
      "id_bahan": "61"
    },
    {
      "id_menu_bahan": 376,
      "id_menu": "302",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 377,
      "id_menu": "303",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 378,
      "id_menu": "304",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 379,
      "id_menu": "305",
      "id_bahan": "2"
    },
    {
      "id_menu_bahan": 380,
      "id_menu": "306",
      "id_bahan": "2"
    },
    {
      "id_menu_bahan": 381,
      "id_menu": "307",
      "id_bahan": "66"
    },
    {
      "id_menu_bahan": 382,
      "id_menu": "308",
      "id_bahan": "69"
    },
    {
      "id_menu_bahan": 383,
      "id_menu": "309",
      "id_bahan": "4"
    },
    {
      "id_menu_bahan": 384,
      "id_menu": "310",
      "id_bahan": "15"
    },
    {
      "id_menu_bahan": 384,
      "id_menu": "311",
      "id_bahan": "70"
    },
    {
      "id_menu_bahan": 386,
      "id_menu": "312",
      "id_bahan": "64"
    },
    {
      "id_menu_bahan": 387,
      "id_menu": "312",
      "id_bahan": "65"
    },
    {
      "id_menu_bahan": 388,
      "id_menu": "313",
      "id_bahan": "71"
    },
    {
      "id_menu_bahan": 389,
      "id_menu": "314",
      "id_bahan": "72"
    },
    {
      "id_menu_bahan": 390,
      "id_menu": "315",
      "id_bahan": "3"
    },
    {
      "id_menu_bahan": 391,
      "id_menu": "316",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 392,
      "id_menu": "317",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": 393,
      "id_menu": "318",
      "id_bahan": "61"
    },
    {
      "id_menu_bahan": 394,
      "id_menu": "320",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 395,
      "id_menu": "321",
      "id_bahan": "16"
    },
    {
      "id_menu_bahan": 396,
      "id_menu": "322",
      "id_bahan": "66"
    },
    {
      "id_menu_bahan": 397,
      "id_menu": "323",
      "id_bahan": "70"
    },
    {
      "id_menu_bahan": 398,
      "id_menu": "324",
      "id_bahan": "69"
    },
    {
      "id_menu_bahan": 399,
      "id_menu": "325",
      "id_bahan": "64"
    },
    {
      "id_menu_bahan": 400,
      "id_menu": "326",
      "id_bahan": "4"
    },
    {
      "id_menu_bahan": 401,
      "id_menu": "327",
      "id_bahan": "21"
    },
    {
      "id_menu_bahan": 402,
      "id_menu": "328",
      "id_bahan": "22"
    },
    {
      "id_menu_bahan": 403,
      "id_menu": "329",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 404,
      "id_menu": "330",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 405,
      "id_menu": "331",
      "id_bahan": "50"
    },
    {
      "id_menu_bahan": 406,
      "id_menu": "332",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 407,
      "id_menu": "333",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 408,
      "id_menu": "334",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 409,
      "id_menu": "335",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": 410,
      "id_menu": "336",
      "id_bahan": "18"
    },
    {
      "id_menu_bahan": 411,
      "id_menu": "336",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": 412,
      "id_menu": "337",
      "id_bahan": "73"
    },
    {
      "id_menu_bahan": 413,
      "id_menu": "338",
      "id_bahan": "74"
    },
    {
      "id_menu_bahan": 414,
      "id_menu": "339",
      "id_bahan": "75"
    },
    {
      "id_menu_bahan": 415,
      "id_menu": "340",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": 416,
      "id_menu": "341",
      "id_bahan": "3"
    },
    {
      "id_menu_bahan": 417,
      "id_menu": "342",
      "id_bahan": "50"
    },
    {
      "id_menu_bahan": 418,
      "id_menu": "343",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": 419,
      "id_menu": "344",
      "id_bahan": "25"
    },
    {
      "id_menu_bahan": 420,
      "id_menu": "345",
      "id_bahan": "18"
    },
    {
      "id_menu_bahan": 421,
      "id_menu": "346",
      "id_bahan": "18"
    },
    {
      "id_menu_bahan": 422,
      "id_menu": "347",
      "id_bahan": "68"
    },
    {
      "id_menu_bahan": 423,
      "id_menu": "348",
      "id_bahan": "68"
    },
    {
      "id_menu_bahan": 424,
      "id_menu": "351",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 425,
      "id_menu": "352",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 426,
      "id_menu": "353",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": 427,
      "id_menu": "354",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "355",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "356",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "357",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "358",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "359",
      "id_bahan": "7"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "360",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "361",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "362",
      "id_bahan": "15"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "363",
      "id_bahan": "16"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "364",
      "id_bahan": "9"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "365",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "366",
      "id_bahan": "20"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "368",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "369",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "370",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "371",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "372",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "373",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "374",
      "id_bahan": "6"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "375",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "376",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "377",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "378",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "379",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "380",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "381",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "382",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "383",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "384",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "385",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "386",
      "id_bahan": "43"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "387",
      "id_bahan": "45"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "387",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "388",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "389",
      "id_bahan": "6"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "390",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "391",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "391",
      "id_bahan": "45"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "392",
      "id_bahan": "43"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "393",
      "id_bahan": "76"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "394",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "395",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "396",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "397",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "398",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "399",
      "id_bahan": "77"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "400",
      "id_bahan": "77"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "401",
      "id_bahan": "64"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "401",
      "id_bahan": "65"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "402",
      "id_bahan": "64"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "402",
      "id_bahan": "65"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "403",
      "id_bahan": "71"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "404",
      "id_bahan": "66"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "405",
      "id_bahan": "15"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "406",
      "id_bahan": "15"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "407",
      "id_bahan": "4"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "408",
      "id_bahan": "4"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "409",
      "id_bahan": "78"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "410",
      "id_bahan": "69"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "411",
      "id_bahan": "69"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "412",
      "id_bahan": "66"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "413",
      "id_bahan": "72"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "414",
      "id_bahan": "2"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "415",
      "id_bahan": "2"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "416",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "417",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "418",
      "id_bahan": "3"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "419",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "421",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "422",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "423",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "424",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "425",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "426",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "427",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "428",
      "id_bahan": "70"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "429",
      "id_bahan": "69"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "430",
      "id_bahan": "64"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "431",
      "id_bahan": "66"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "432",
      "id_bahan": "65"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "433",
      "id_bahan": "63"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "434",
      "id_bahan": "75"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "435",
      "id_bahan": "79"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "436",
      "id_bahan": "18"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "437",
      "id_bahan": "76"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "438",
      "id_bahan": "21"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "438",
      "id_bahan": "26"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "439",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "439",
      "id_bahan": "26"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "440",
      "id_bahan": "21"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "440",
      "id_bahan": "3"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "441",
      "id_bahan": "26"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "442",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "443",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "444",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "445",
      "id_bahan": "80"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "446",
      "id_bahan": "80"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "447",
      "id_bahan": "16"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "448",
      "id_bahan": "16"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "449",
      "id_bahan": "34"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "449",
      "id_bahan": "14"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "450",
      "id_bahan": "8"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "451",
      "id_bahan": "8"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "452",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "453",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "454",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "455",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "456",
      "id_bahan": "17"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "458",
      "id_bahan": "15"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "459",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "460",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "461",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "462",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "463",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "463",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "464",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "465",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "466",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "467",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "468",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "469",
      "id_bahan": "5"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "470",
      "id_bahan": "12"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "471",
      "id_bahan": "46"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "473",
      "id_bahan": "6"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "474",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "475",
      "id_bahan": "25"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "476",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "477",
      "id_bahan": "11"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "478",
      "id_bahan": "25"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "479",
      "id_bahan": "25"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "480",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "481",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "482",
      "id_bahan": "1"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "483",
      "id_bahan": "46"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "484",
      "id_bahan": "46"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "485",
      "id_bahan": "46"
    },
    {
      "id_menu_bahan": null,
      "id_menu": "486",
      "id_bahan": "46"
    }
  ],
  "METODE_PEMBAYARAN": [
    {
      "id_pembayaran": 1,
      "nama_pembayaran": "Cash/Tunai",
      "UMKM_Pembayarans": "1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1"
    },
    {
      "id_pembayaran": 2,
      "nama_pembayaran": "QRIS",
      "UMKM_Pembayarans": "2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2"
    },
    {
      "id_pembayaran": 3,
      "nama_pembayaran": "Transfer Bank",
      "UMKM_Pembayarans": ""
    },
    {
      "id_pembayaran": 4,
      "nama_pembayaran": "E-Wallet",
      "UMKM_Pembayarans": "3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3"
    }
  ],
  "MITRA": [
    {
      "id_mitra": 1,
      "nama_mitra": "GoFood",
      "UMKM_Mitras": "1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13, 14",
      "mitra_umkms": "Look at this! Warkop Minimalis, Jalan Gelap Nyawang on GoFood. https://gofood.link/a/NgVfcao, Look at this! Bebek Stallone, Gelap Nyawang on GoFood. https://gofood.link/u/aW7mr, Look at this! KEDAI BWJ 75 PLUS, JL. GELAP NYAWANG on GoFood. https://gofood.link/a/JupZXHs, Look at this! Sate Kompeni Gelap Nyawang, Dago on GoFood. https://gofood.link/u/pgPYR, Look at this! Bakmie Ganyang, Gelap Nyawang on GoFood. https://gofood.link/a/HVa3aSu, Look at this! AYAM TALIWANG NYAWANG, Jl.Gelap Nyawang Dpan MBA ITB on GoFood. https://gofood.link/u/0dzzxv, Look at this! Bakmi Amor, Jl. Gelap Nyawang No.8 on GoFood. https://gofood.link/a/JaXoNbu, Look at this! Black Romantic, Gelap Nyawang on GoFood. https://gofood.link/a/yM9Z3RW, Look at this! Rm Padang Pak Datuak on GoFood. https://gofood.link/a/Arjttrf, Look at this! MIE SAN GK, Jl. Gelap Nyawang on GoFood. https://gofood.link/a/Nwxkchh, Look at this! Kedai Nyantap's, Gelapnyawang on GoFood. https://gofood.link/a/HvugpVw, Look at this! Bakso Rusuk Al-Fatih Coblong, Jl. Gelap Nyawang, Coblong on GoFood. https://gofood.link/a/NQxux1G, Look at this! Ayam Cola Kabita HC, Pujasera Gelap Nyawang on GoFood. https://gofood.link/a/yM9BBVS, Look at this! Ayam Bakar Si Bungsu, Dago on GoFood. https://gofood.link/u/qvDjb"
    },
    {
      "id_mitra": 2,
      "nama_mitra": "GrabFood",
      "UMKM_Mitras": "",
      "mitra_umkms": null
    },
    {
      "id_mitra": 3,
      "nama_mitra": "ShopeeFood",
      "UMKM_Mitras": "5",
      "mitra_umkms": "https://spf.shopee.co.id/7VDCvXSyEU, https://spf.shopee.co.id/8KmJyRiyMo"
    },
    {
      "id_mitra": 4,
      "nama_mitra": "MaximFood",
      "UMKM_Mitras": "",
      "mitra_umkms": null
    },
    {
      "id_mitra": 5,
      "nama_mitra": "Tidak Ada",
      "UMKM_Mitras": "",
      "mitra_umkms": null
    }
  ],
  "UMKM": [
    {
      "id_umkm": 1,
      "nama_umkm": "Warkop Minimalis",
      "alamat": "Jl. Gelap Nyawang ",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26",
      "UMKM_Mitras": "1",
      "Detail Operasionals1": "1, 2, 3, 4, 5, 6, 7",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 2,
      "nama_umkm": "Kedai BWJ",
      "alamat": "Ruko Bawah, Jl. Gelap Nyawang",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282",
      "UMKM_Mitras": "3",
      "Detail Operasionals1": "8, 9, 10, 11, 12, 13, 14",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 3,
      "nama_umkm": "Mie SAN GK ",
      "alamat": "Jl. Gelap Nyawang 12",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 265, 266",
      "UMKM_Mitras": "11",
      "Detail Operasionals1": "15, 16, 17, 18, 19, 20, 21",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 4,
      "nama_umkm": "Dapur Laut",
      "alamat": "Jl. Gelap Nyawang",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 344, 345, 346, 347, 348",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "162, 163, 164, 165, 166, 167, 168",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 5,
      "nama_umkm": "Bakmie Ganyang",
      "alamat": "Jl. Gelap Nyawang No.2",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165",
      "UMKM_Mitras": "4",
      "Detail Operasionals1": "22, 23, 24, 25, 26, 27, 28",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 6,
      "nama_umkm": "Black Romantic",
      "alamat": "Jl. Gelap Nyawang No. 10 Blok B",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233",
      "UMKM_Mitras": "9",
      "Detail Operasionals1": "29, 30, 31, 32, 33, 34, 35",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 7,
      "nama_umkm": "Bakmi Amor",
      "alamat": "Jl. Gelap Nyawang No.8",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207",
      "UMKM_Mitras": "8",
      "Detail Operasionals1": "36, 37, 38, 39, 40, 41, 42",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 8,
      "nama_umkm": "RM Pak Datuak",
      "alamat": "Jl. Gelap Nyawang No.4",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "283, 284, 285, 286, 287, 288, 289, 290, 291, 292, 293",
      "UMKM_Mitras": "10",
      "Detail Operasionals1": "43, 44, 45, 46, 47, 48, 49",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 9,
      "nama_umkm": "Ayam taliwang nyawang",
      "alamat": "Jl. Gelap Nyawang No.1",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "294, 295, 296, 297, 298, 299, 300",
      "UMKM_Mitras": "7",
      "Detail Operasionals1": "50, 51, 52, 53, 54, 55, 56",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 10,
      "nama_umkm": "Bebek Stallone",
      "alamat": "Jl. Gelap Nyawang No.12, RW.04",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315",
      "UMKM_Mitras": "2",
      "Detail Operasionals1": "57, 58, 59, 60, 61, 62, 63",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 11,
      "nama_umkm": "Carlo's Chicken ",
      "alamat": "Jl. Gelap Nyawang No.5",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "442, 443, 444, 445, 446, 447, 448, 449, 450, 451, 452, 453, 454, 455, 456",
      "UMKM_Mitras": "5",
      "Detail Operasionals1": "64, 65, 66, 67, 68, 69, 70",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 12,
      "nama_umkm": "Ayam bakar & goreng si bungsu",
      "alamat": "Jl. Gelap Nyawang No.12",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "394, 395, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418",
      "UMKM_Mitras": "14",
      "Detail Operasionals1": "85, 86, 87, 88, 89, 90, 91",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 13,
      "nama_umkm": "Warung Idub",
      "alamat": "Jl. Gelap Nyawang No.6",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 327, 328, 329, 330, 331",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "141, 142, 143, 144, 145, 146, 147",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 14,
      "nama_umkm": "Angkringan Mas Jo",
      "alamat": "Jl. Gelap Nyawang",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "419, 420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 430, 431, 432, 433, 434, 435, 436, 437, 438, 439, 440, 441",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "106, 107, 108, 109, 110, 111, 112",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 15,
      "nama_umkm": "Ayam Cola Kabita HC",
      "alamat": "Ruko Bawah, Jl. Gelap Nyawang",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84",
      "UMKM_Mitras": "13",
      "Detail Operasionals1": "71, 72, 73, 74, 75, 76, 77",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 16,
      "nama_umkm": "Warung Asmad",
      "alamat": "Jl. Gelap Nyawang",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "40, 53, 54, 62, 63, 64, 65, 66, 67, 172, 47, 473, 474, 475, 476, 477, 478, 479, 480, 481, 482, 483, 484, 485, 486",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "148, 149, 150, 151, 152, 153, 154",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 17,
      "nama_umkm": "Jasuke Makaroni",
      "alamat": "Jl. Gelap Nyawang PKL 01",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "101, 102, 103, 104, 105, 106, 107, 108, 109, 110",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "78, 79, 80, 81, 82, 83, 84",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 18,
      "nama_umkm": "Batagor dan siomay",
      "alamat": "Jl. Gelap Nyawang PKL 07",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "349, 350",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "92, 93, 94, 95, 96, 97, 98",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 19,
      "nama_umkm": "Otak otak tahu crispy",
      "alamat": "Jl. Gelap Nyawang PKL 14",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "457, 458",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "99, 100, 101, 102, 103, 104, 105",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 20,
      "nama_umkm": "Thaitea Ganesha",
      "alamat": "Jl. Gelap Nyawang",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "113, 114, 115, 116, 117, 118, 119",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 21,
      "nama_umkm": "Selintas",
      "alamat": "Jl. Gelap Nyawang",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "120, 121, 122, 123, 124, 125, 126",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 22,
      "nama_umkm": "Cimol bojot AA",
      "alamat": "Jl. Gelap Nyawang",
      "status_halal": "Halal tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "169, 170, 171, 172, 173, 174, 175",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 23,
      "nama_umkm": "Bakmie Tjap Naga",
      "alamat": "Jl. Gelap Nyawang Blk. B ",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "375, 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390, 391, 392, 393",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "127, 128, 129, 130, 131, 132, 133",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 24,
      "nama_umkm": "Nasi Kuning dan Uduk Ibu Omas",
      "alamat": "Jl. Gelap Nyawang PKL 19",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "155, 156, 157, 158, 159, 160, 161",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 25,
      "nama_umkm": "Nasi Goreng Ganesha",
      "alamat": "Jl. Gelap Nyawang",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "459, 460, 461, 462, 463, 464, 465, 466, 467, 468, 469, 470, 471",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "176, 177, 178, 179, 180, 181, 182",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": 26,
      "nama_umkm": "Kedai Nyantap's",
      "alamat": "Jl. Gelap Nyawang No.12",
      "status_halal": "halal belum tersertifikasi",
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "351, 352, 353, 354, 355, 356, 357, 358, 359, 360, 361, 362, 363, 364, 365, 366, 367, 368, 369, 370, 371, 372, 373, 374",
      "UMKM_Mitras": "12",
      "Detail Operasionals1": "134, 135, 136, 137, 138, 139, 140",
      "UMKM_Pembayarans": "1, 2, 3"
    },
    {
      "id_umkm": null,
      "nama_umkm": null,
      "alamat": null,
      "status_halal": null,
      "id_daerah": null,
      "foto UMKM": null,
      "MENUs": "",
      "UMKM_Mitras": "",
      "Detail Operasionals1": "",
      "UMKM_Pembayarans": ""
    }
  ],
  "UMKM_MITRA": [
    {
      "id_umkm_mitra": 1,
      "link_umkm_mitra": "Look at this! Warkop Minimalis, Jalan Gelap Nyawang on GoFood. https://gofood.link/a/NgVfcao",
      "id_umkm": "1",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 2,
      "link_umkm_mitra": "Look at this! Bebek Stallone, Gelap Nyawang on GoFood. https://gofood.link/u/aW7mr",
      "id_umkm": "10",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 3,
      "link_umkm_mitra": "Look at this! KEDAI BWJ 75 PLUS, JL. GELAP NYAWANG on GoFood. https://gofood.link/a/JupZXHs",
      "id_umkm": "2",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 4,
      "link_umkm_mitra": "Look at this! Bakmie Ganyang, Gelap Nyawang on GoFood. https://gofood.link/a/HVa3aSu",
      "id_umkm": "5",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 5,
      "link_umkm_mitra": "https://spf.shopee.co.id/7VDCvXSyEU",
      "id_umkm": "11",
      "id_mitra": "3"
    },
    {
      "id_umkm_mitra": 7,
      "link_umkm_mitra": "Look at this! AYAM TALIWANG NYAWANG, Jl.Gelap Nyawang Dpan MBA ITB on GoFood. https://gofood.link/u/0dzzxv",
      "id_umkm": "9",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 8,
      "link_umkm_mitra": "Look at this! Bakmi Amor, Jl. Gelap Nyawang No.8 on GoFood. https://gofood.link/a/JaXoNbu",
      "id_umkm": "7",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 9,
      "link_umkm_mitra": "Look at this! Black Romantic, Gelap Nyawang on GoFood. https://gofood.link/a/yM9Z3RW",
      "id_umkm": "6",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 10,
      "link_umkm_mitra": "Look at this! Rm Padang Pak Datuak on GoFood. https://gofood.link/a/Arjttrf",
      "id_umkm": "8",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 11,
      "link_umkm_mitra": "Look at this! MIE SAN GK, Jl. Gelap Nyawang on GoFood. https://gofood.link/a/Nwxkchh",
      "id_umkm": "3",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 12,
      "link_umkm_mitra": "Look at this! Kedai Nyantap's, Gelapnyawang on GoFood. https://gofood.link/a/HvugpVw",
      "id_umkm": "26",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 13,
      "link_umkm_mitra": "Look at this! Ayam Cola Kabita HC, Pujasera Gelap Nyawang on GoFood. https://gofood.link/a/yM9BBVS",
      "id_umkm": "15",
      "id_mitra": "1"
    },
    {
      "id_umkm_mitra": 14,
      "link_umkm_mitra": "Look at this! Ayam Bakar Si Bungsu, Dago on GoFood. https://gofood.link/u/qvDjb",
      "id_umkm": "12",
      "id_mitra": "1"
    }
  ],
  "UMKM_PEMBAYARAN": [
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "1",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "2",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "1",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "1",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "2",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "2",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "3",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "3",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "3",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "4",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "4",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "4",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "5",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "5",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "5",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "6",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "6",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "6",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "7",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "7",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "7",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "8",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "8",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "8",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "9",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "9",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "9",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "10",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "10",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "10",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "11",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "11",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "11",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "12",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "12",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "12",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "13",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "13",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "13",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "14",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "14",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "14",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "15",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "15",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "15",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "16",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "16",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "16",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "17",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "17",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "17",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "18",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "18",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "18",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "19",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "19",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "19",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "20",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "20",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "20",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "21",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "21",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "21",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "22",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "22",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "22",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "23",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "23",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "23",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "24",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "24",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "24",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "25",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "25",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "25",
      "id_pembayaran": "4"
    },
    {
      "id_umkm_pembayaran": 1,
      "id_umkm": "26",
      "id_pembayaran": "1"
    },
    {
      "id_umkm_pembayaran": 2,
      "id_umkm": "26",
      "id_pembayaran": "2"
    },
    {
      "id_umkm_pembayaran": 3,
      "id_umkm": "26",
      "id_pembayaran": "4"
    }
  ]
} as Partial<Record<NocoTableKey, RawRecord[]>>;
