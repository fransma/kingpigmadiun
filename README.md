# KingPig — Website Katalog

Website statis (HTML, CSS, JavaScript) untuk menampilkan produk KingPig. Tanpa pembayaran, pemesanan lewat WhatsApp.

## Struktur
```
kingpig/
├── index.html
├── css/style.css
├── js/
│   ├── products.js   <- edit nomor WA, Instagram, dan daftar produk di sini
│   └── script.js
├── images/           <- foto produk
└── README.md
```

## Yang wajib diganti
Buka `js/products.js`, ubah:
- `whatsapp`: nomor WA format 62, contoh `6281234567890`
- `instagram`: username tanpa @

## Jalankan di VS Code
Install ekstensi **Live Server**, klik kanan `index.html` > *Open with Live Server*.

## Upload ke GitHub Pages
1. Buat repository baru di GitHub, upload semua isi folder ini.
2. Buka *Settings > Pages*.
3. Pada *Branch* pilih `main` dan folder `/ (root)`, lalu *Save*.
4. Situs aktif di `https://username.github.io/nama-repo/`.
