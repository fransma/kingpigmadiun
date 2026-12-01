const $ = (s) => document.querySelector(s);
const grid = $("#grid"), tabs = $("#tabs"), search = $("#search"), empty = $("#empty");
let activeCat = CATEGORIES[0].id;   // kategori pertama yang tampil saat website dibuka

/* Daftar ekstensi foto yang dicoba otomatis (huruf kecil dan besar, untuk hosting Linux) */
const IMG_EXT = ["jpg","jpeg","png","webp","avif","jfif","gif","bmp",
                 "JPG","JPEG","PNG","WEBP","AVIF","JFIF","GIF"];

/* Coba ekstensi lain bila foto tidak ditemukan; kalau tetap tidak ada, tampilkan ikon */
function nextImg(img){
  const i = Number(img.dataset.i) + 1;
  if (i < IMG_EXT.length){
    img.dataset.i = i;
    img.src = `images/${encodeURIComponent(img.dataset.base)}.${IMG_EXT[i]}`;
  } else {
    const s = document.createElement("span");
    s.textContent = img.dataset.icon;
    img.replaceWith(s);
  }
}

const waLink = (text) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text || CONFIG.pesanAwal)}`;

function renderTabs() {
  tabs.innerHTML = "";
  CATEGORIES.forEach((c) => {
    const b = document.createElement("button");
    b.className = "tab";
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", c.id === activeCat);
    b.textContent = c.label;
    b.addEventListener("click", () => {
      activeCat = c.id;
      search.value = "";
      renderTabs();
      renderProducts(true);
    });
    tabs.appendChild(b);
  });
}

function renderProducts(animate = false) {
  const q = search.value.trim().toLowerCase();
  const list = PRODUCTS.filter((p) =>
    p.cat === activeCat &&
    (!q || (p.name + " " + p.desc).toLowerCase().includes(q))
  );
  grid.classList.toggle("anim", animate === true);
  grid.innerHTML = list.map((p, i) => {
    const thumb = p.image
      ? `<img src="images/${encodeURIComponent(p.image)}.${IMG_EXT[0]}" alt="${p.name}" loading="lazy" data-i="0" data-base="${p.image}" data-icon="${p.icon}" onerror="nextImg(this)">`
      : `<span aria-hidden="true">${p.icon}</span>`;
    return `
      <article class="card" style="--i:${i}">
        <div class="thumb">${thumb}</div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="price">${p.price || "Tanya harga via WhatsApp"}</div>
          <a class="order" target="_blank" rel="noopener"
             href="${waLink("Halo KingPig, saya mau pesan: " + p.name)}">Pesan lewat WhatsApp</a>
        </div>
      </article>`;
  }).join("");
  empty.hidden = list.length > 0;
}

search.addEventListener("input", () => renderProducts(false));

document.querySelectorAll("[data-wa]").forEach((a) => (a.href = waLink()));
document.querySelectorAll("[data-ig]").forEach((a) => (a.href = `https://instagram.com/${CONFIG.instagram}`));
$("#year").textContent = new Date().getFullYear();

renderTabs();
renderProducts(false);

/* Mulai animasi produk saat bagian produk terlihat di layar */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      renderProducts(true);
    }
  }, { threshold: 0.15 });
  io.observe(grid);
} else {
  renderProducts(true);
}

/* ---------- Logo (cari nama & ekstensi otomatis; sembunyikan bila tidak ada) ---------- */
const LOGO_FILES = [];
["logo","logo kingpig","logo-kingpig","kingpig"].forEach((n) =>
  ["png","jpg","jpeg","webp","svg","jfif","PNG","JPG","JPEG","WEBP"].forEach((e) => LOGO_FILES.push(`${n}.${e}`))
);
function nextLogo(img){
  const i = (Number(img.dataset.i) || 0) + 1;
  if (i < LOGO_FILES.length){
    img.dataset.i = i;
    img.src = `images/${encodeURIComponent(LOGO_FILES[i])}`;
  } else img.classList.add("gone");
}

/* ---------- Kata berganti di judul ---------- */
const KATA = ["Babi Guling","Sei Babi Asap","Lawar Bali","Iga Babi Bakar","Be Celeng Base Genep","Sambal Matah"];
let k = 0;
const kataEl = $("#kata");
setInterval(() => {
  k = (k + 1) % KATA.length;
  kataEl.textContent = KATA[k];
  kataEl.style.animation = "none"; void kataEl.offsetWidth; kataEl.style.animation = "";
}, 2200);

/* ---------- Jam buka, jam digital, status buka/tutup (WIB) ---------- */
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmt = (t) => t.replace(":", ".");
document.querySelectorAll(".jam-text").forEach((e) => (e.textContent = `${fmt(CONFIG.jamBuka)} - ${fmt(CONFIG.jamTutup)} WIB`));

function tick() {
  const now = new Date();
  const waktu = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta", hour12: false });
  const [h, m, d] = waktu.split(":").map(Number);
  $("#clock").textContent = waktu;
  $("#clock-date").textContent = now.toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("#detik").style.width = ((d + 1) / 60 * 100) + "%";

  const menit = h * 60 + m;
  const buka = menit >= toMin(CONFIG.jamBuka) && menit < toMin(CONFIG.jamTutup);
  const teks = buka
    ? `Buka sekarang, tutup pukul ${fmt(CONFIG.jamTutup)} WIB`
    : `Tutup, buka lagi pukul ${fmt(CONFIG.jamBuka)} WIB`;
  document.querySelectorAll("[data-status]").forEach((e) => (e.textContent = teks));
  document.querySelectorAll("[data-dot]").forEach((e) => (e.className = "dot " + (buka ? "buka" : "tutup")));
}
tick();
setInterval(tick, 1000);