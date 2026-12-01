/* ==========================================================
   PENGATURAN KINGPIG — edit bagian ini saja
   ========================================================== */
const CONFIG = {
  whatsapp: "6285731636736",   // Nomor WA format 62 (tanpa 0 / +)
  instagram: "kingpig.madiun", // Username Instagram tanpa @
  jamBuka: "08:00",            // GANTI: jam buka (format 24 jam)
  jamTutup: "21:00",           // GANTI: jam tutup (format 24 jam)
  pesanAwal: "Halo KingPig, saya mau tanya produk"
};

const CATEGORIES = [
  { id: "mentah", label: "Babi Mentah" },
  { id: "matang", label: "Babi Siap Matang" },
  { id: "sei",    label: "Sei & NTT" },
  { id: "bali",   label: "Masakan Bali" },
  { id: "lain",   label: "Makanan Lainnya" }
];

/* image: nama file di folder images/ TANPA ekstensi (mis. "iga babi"). Ekstensi jpg/jpeg/png/webp dicari otomatis. Kosongkan "" untuk memakai ikon.
   price: teks harga (mis. "Rp 95.000 / kg"), kosongkan "" untuk "Tanya harga".
   Harga di bawah adalah estimasi 2026, sesuaikan dengan harga toko kamu. */
const PRODUCTS = [
  // Babi Mentah
  { cat:"mentah", name:"Paha Babi (Ham)",      icon:"🥩", image:"paha babi", price:"Rp 85.000 / kg", desc:"Daging paha segar, cocok untuk dipanggang, direbus, atau diolah." },
  { cat:"mentah", name:"Samcan (Pork Belly)",  icon:"🥓", image:"samcan babi", price:"Rp 110.000 / kg", desc:"Perut babi berlapis daging dan lemak untuk panggang, babi kecap, atau sei." },
  { cat:"mentah", name:"Iga Babi",             icon:"🍖", image:"iga babi", price:"Rp 105.000 / kg", desc:"Iga segar untuk sup, bakar, atau dimasak dengan bumbu pilihan." },
  { cat:"mentah", name:"Loin & Tenderloin",    icon:"🥩", image:"tenderloin", price:"Rp 115.000 / kg", desc:"Bagian empuk rendah lemak untuk steak, tumis, dan roll." },
  { cat:"mentah", name:"Daging Has & Sengkel", icon:"🥩", image:"sengkel babi", price:"Rp 90.000 / kg", desc:"Daging merah untuk tumis dan semur." },
  { cat:"mentah", name:"Kepala Babi",          icon:"🐖", image:"kepala babi", price:"Rp 45.000 / kg", desc:"Kepala babi bersih untuk olahan tradisional dan acara adat." },
  { cat:"mentah", name:"Kaki / Kikil Babi",    icon:"🦶", image:"kaki babi", price:"Rp 55.000 / kg", desc:"Kaki babi bersih untuk sup dan masakan berkuah kental." },
  { cat:"mentah", name:"Jeroan Babi",          icon:"🍲", image:"jeroan babi", price:"Rp 50.000 / kg", desc:"Hati, usus, paru, dan lainnya, sudah dibersihkan." },
  { cat:"mentah", name:"Tulang & Lemak Babi",  icon:"🦴", image:"tulang babi", price:"Rp 40.000 / kg", desc:"Tulang untuk kaldu dan lemak untuk minyak atau campuran masakan." },
  { cat:"mentah", name:"Daging Babi Giling",   icon:"🥩", image:"daging babi", price:"Rp 95.000 / kg", desc:"Daging giling segar untuk bakso, sosis, pangsit, dan isian." },

  // Babi Siap Matang
  { cat:"matang", name:"Babi Panggang",        icon:"🔥", image:"babi panggang", price:"Rp 180.000 / kg", desc:"Babi panggang matang dengan kulit renyah, siap disantap." },
  { cat:"matang", name:"Babi Kecap",           icon:"🍛", image:"babi kecap", price:"Rp 35.000 / porsi", desc:"Babi masak kecap manis gurih, lauk praktis untuk keluarga." },
  { cat:"matang", name:"Babi Rica-Rica",       icon:"🌶️", image:"rica rica babi", price:"Rp 35.000 / porsi", desc:"Masakan pedas dengan bumbu rica yang kuat." },
  { cat:"matang", name:"Iga Babi Bakar",       icon:"🍖", image:"iga babi bakar", price:"Rp 45.000 / porsi", desc:"Iga empuk berbumbu, dibakar hingga matang." },
  { cat:"matang", name:"Sup Iga Babi",         icon:"🍲", image:"sup iga babi", price:"Rp 40.000 / porsi", desc:"Sup iga berkuah bening, siap dihangatkan." },
  { cat:"matang", name:"Bakso Babi",           icon:"🍢", image:"bakso babi", price:"Rp 50.000 / 500 gr", desc:"Bakso daging babi kenyal untuk kuah atau digoreng." },

  // Sei & NTT
  { cat:"sei", name:"Sei Babi Asap",           icon:"💨", image:"sei babi asap", price:"Rp 40.000 / 250 gr", desc:"Daging babi asap khas NTT, diiris tipis dengan aroma asap khas." },
  { cat:"sei", name:"Sei Babi Lemak",          icon:"🥓", image:"sei lemak babi", price:"Rp 35.000 / 250 gr", desc:"Sei bagian berlemak yang juicy dan gurih." },
  { cat:"sei", name:"Sambal Lu'at",            icon:"🌶️", image:"sambal luat", price:"Rp 15.000 / pot", desc:"Sambal segar khas Timor pendamping sei." },
  { cat:"sei", name:"Tumis Daun Pepaya / Singkong", icon:"🥬", image:"tumis daun pepaya", price:"Rp 15.000 / porsi", desc:"Sayur tumis pendamping sei ala NTT." },
  { cat:"sei", name:"Paket Sei Nasi Jagung",   icon:"🍱", image:"paket sei nasi jagung", price:"Rp 45.000 / paket", desc:"Sei, sambal lu'at, sayur, dan nasi dalam satu paket." },

  // Masakan Bali
  { cat:"bali", name:"Babi Guling",            icon:"🐖", image:"babi guling", price:"Rp 55.000 / porsi", desc:"Babi guling berbumbu base genep, kulit renyah dan daging juicy." },
  { cat:"bali", name:"Be Celeng Base Genep",   icon:"🍛", image:"be base genep", price:"Rp 40.000 / porsi", desc:"Babi masak bumbu dasar lengkap khas Bali." },
  { cat:"bali", name:"Lawar Babi",             icon:"🥗", image:"lawar babi", price:"Rp 30.000 / porsi", desc:"Campuran sayur, kelapa, dan daging babi dengan bumbu Bali." },
  { cat:"bali", name:"Sate Babi / Sate Lilit", icon:"🍢", image:"sate babi", price:"Rp 30.000 / 10 tusuk", desc:"Sate babi bakar dengan bumbu Bali." },
  { cat:"bali", name:"Babi Betutu",            icon:"🔥", image:"babi betutu", price:"Rp 45.000 / porsi", desc:"Babi berbumbu rempah, dimasak lama hingga empuk." },
  { cat:"bali", name:"Sambal Matah",           icon:"🌶️", image:"sambal matah", price:"Rp 12.000 / pot", desc:"Sambal mentah segar dari irisan bawang, serai, dan cabai." },

  // Makanan Lainnya
  { cat:"lain", name:"Nasi Kuning & Nasi Putih", icon:"🍚", image:"nasi putih", price:"Rp 8.000 - 10.000 / porsi", desc:"Nasi pendamping untuk semua lauk." },
  { cat:"lain", name:"Sayur Urab",             icon:"🥬", image:"sayur urab", price:"Rp 12.000 / porsi", desc:"Sayuran segar berkelapa dengan bumbu ringan." },
  { cat:"lain", name:"Kerupuk Kulit Babi",     icon:"🍘", image:"kerupuk kulit", price:"Rp 25.000 / 250 gr", desc:"Camilan renyah dari kulit babi." },
  { cat:"lain", name:"Paket Nasi Box",         icon:"🍱", image:"paket nasi box", price:"Rp 35.000 / box", desc:"Nasi lengkap dengan lauk pilihan untuk acara dan kantor." },
  { cat:"lain", name:"Paket Catering Acara",   icon:"🎉", image:"paket catering", price:"Mulai Rp 35.000 / porsi", desc:"Pesanan jumlah besar untuk pesta dan acara keluarga." }
];