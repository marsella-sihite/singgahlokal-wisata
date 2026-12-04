const dataDestinasi = [
  // ==================== KATEGORI ALAM (5) ====================
  {
    id: 1,
    nama: "Danau Toba & Bukit Holbung",
    kategori: "alam",
    lokasi: "Samosir, Sumatera Utara",
    harga: "Mulai Rp10rb",
    foto: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Danau vulkanik terbesar di dunia dengan hamparan perbukitan hijau yang memanjakan mata dan udara sejuk pegunungan.",
    jam: "24 Jam (Terbaik 06.00 - 17.30 WIB)",
    biaya: "Rp10.000 - Rp25.000 / orang"
  },
  {
    id: 2,
    nama: "Kawah Putih Ciwidey",
    kategori: "alam",
    lokasi: "Bandung, Jawa Barat",
    harga: "Mulai Rp30rb",
    foto: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Danau kawah belerang berwarna putih kehijauan yang dikelilingi hutan pegunungan berkabut nan eksotis.",
    jam: "07.00 - 17.00 WIB",
    biaya: "Rp30.000 - Rp81.000 / orang"
  },
  {
    id: 3,
    nama: "Gunung Bromo & Lautan Pasir",
    kategori: "alam",
    lokasi: "Probolinggo, Jawa Timur",
    harga: "Mulai Rp54rb",
    foto: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Kaldera gunung berapi aktif dengan pemandangan matahari terbit ikonik di atas lautan pasir dan savana Bukit Teletubbies.",
    jam: "24 Jam (Sunrise 04.30 - 06.30 WIB)",
    biaya: "Rp54.000 - Rp79.000 / orang"
  },
  {
    id: 4,
    nama: "Bukit Piaynemo Raja Ampat",
    kategori: "alam",
    lokasi: "Raja Ampat, Papua Barat Daya",
    harga: "Mulai Rp50rb",
    foto: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Gugusan pulau karst hijau yang tersebar di atas laguna biru jernih dengan terumbu karang kelas dunia.",
    jam: "06.00 - 17.00 WIT",
    biaya: "Rp50.000 (Retribusi Spot Foto)"
  },
  {
    id: 5,
    nama: "Air Terjun Tumpak Sewu",
    kategori: "alam",
    lokasi: "Lumajang, Jawa Timur",
    harga: "Mulai Rp20rb",
    foto: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Formasi air terjun bertingkat menyerupai tirai raksasa di lembah curam berlatar puncak Gunung Semeru.",
    jam: "07.00 - 15.00 WIB",
    biaya: "Rp20.000 / orang"
  },

  // ==================== KATEGORI BUDAYA (5) ====================
  {
    id: 6,
    nama: "Candi Borobudur",
    kategori: "budaya",
    lokasi: "Magelang, Jawa Tengah",
    harga: "Mulai Rp50rb",
    foto: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Warisan budaya Buddha terbesar di dunia dengan ribuan panel relief bersejarah serta lanskap perbukitan Menoreh.",
    jam: "06.30 - 17.00 WIB",
    biaya: "Rp50.000 (Wisatawan Domestik)"
  },
  {
    id: 7,
    nama: "Desa Adat Penglipuran",
    kategori: "budaya",
    lokasi: "Bangli, Bali",
    harga: "Mulai Rp25rb",
    foto: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Desa tradisional Bali yang dikenal sebagai salah satu desa terbersih di dunia dengan arsitektur gerbang adat yang seragam.",
    jam: "08.00 - 18.00 WITA",
    biaya: "Rp25.000 (Wisatawan Domestik)"
  },
  {
    id: 8,
    nama: "Keraton Ngayogyakarta",
    kategori: "budaya",
    lokasi: "Yogyakarta, DI Yogyakarta",
    harga: "Mulai Rp15rb",
    foto: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Istana resmi Kesultanan Yogyakarta yang menyimpan koleksi pusaka kerajaan, arsitektur Jawa klasik, dan pertunjukan gamelan.",
    jam: "08.30 - 14.00 WIB",
    biaya: "Rp15.000 / orang"
  },
  {
    id: 9,
    nama: "Desa Adat Kete Kesu",
    kategori: "budaya",
    lokasi: "Toraja Utara, Sulawesi Selatan",
    harga: "Mulai Rp15rb",
    foto: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Perkampungan tradisional Tongkonan berukir khas Toraja lengkap dengan lumbung padi dan situs pemakaman tebing kuno.",
    jam: "08.00 - 17.00 WITA",
    biaya: "Rp15.000 - Rp20.000 / orang"
  },
  {
    id: 10,
    nama: "Istana Maimun",
    kategori: "budaya",
    lokasi: "Medan, Sumatera Utara",
    harga: "Mulai Rp10rb",
    foto: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Istana peninggalan Kesultanan Deli dengan perpaduan arsitektur Melayu, Islam, Spanyol, dan Italia yang megah.",
    jam: "08.00 - 17.00 WIB",
    biaya: "Rp10.000 / orang"
  },

  // ==================== KATEGORI KULINER (5) ====================
  {
    id: 11,
    nama: "Kawasan Kuliner Kesawan",
    kategori: "kuliner",
    lokasi: "Medan, Sumatera Utara",
    harga: "Mulai Rp25rb",
    foto: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Koridor kuliner malam legendaris di antara bangunan kolonial Medan dengan bihun bebek, sate kerang, dan kopi klasik.",
    jam: "17.00 - 23.30 WIB",
    biaya: "Rp25.000 - Rp75.000 / porsi"
  },
  {
    id: 12,
    nama: "Sentra Gudeg Wijilan",
    kategori: "kuliner",
    lokasi: "Yogyakarta, DI Yogyakarta",
    harga: "Mulai Rp20rb",
    foto: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Kawasan kuliner ikonik di jantung Yogyakarta yang menyajikan gudeg nangka manis gurih, krecek pedas, dan wedang hangat.",
    jam: "06.00 - 22.00 WIB",
    biaya: "Rp20.000 - Rp50.000 / porsi"
  },
  {
    id: 13,
    nama: "Kuliner Jalan Surya Kencana",
    kategori: "kuliner",
    lokasi: "Bogor, Jawa Barat",
    harga: "Mulai Rp15rb",
    foto: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Surga jajanan legendaris di kawasan pecinan Bogor mulai dari soto kuning, laksa Bogor, ngohiang, hingga es pala segar.",
    jam: "07.00 - 21.00 WIB",
    biaya: "Rp15.000 - Rp45.000 / porsi"
  },
  {
    id: 14,
    nama: "Pasar Lama Culinary Night",
    kategori: "kuliner",
    lokasi: "Tangerang, Banten",
    harga: "Mulai Rp15rb",
    foto: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Destinasi wisata malam paling ramai dengan ratusan gerai hidangan lokal, sate ayam legendaris, laksa, dan es podeng.",
    jam: "16.00 - 23.00 WIB",
    biaya: "Rp15.000 - Rp50.000 / porsi"
  },
  {
    id: 15,
    nama: "Kawasan Kuliner Kya-Kya",
    kategori: "kuliner",
    lokasi: "Surabaya, Jawa Timur",
    harga: "Mulai Rp20rb",
    foto: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    deskripsi: "Koridor kuliner malam berornamen lampion di kawasan Kembang Jepun dengan sajian lontong balap, tahu tek, dan rujak cingur.",
    jam: "17.00 - 23.00 WIB",
    biaya: "Rp20.000 - Rp60.000 / porsi"
  }
];

const gridContainer = document.getElementById("destination-grid");
const resultStatus = document.getElementById("result-status");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const heroCategorySelect = document.getElementById("hero-category-select");
const heroSearchBtn = document.getElementById("hero-search-btn");
const scrollProgress = document.getElementById("scroll-progress");

const modalBackdrop = document.getElementById("detail-modal");
const modalClose = document.getElementById("modal-close");
const modalDone = document.getElementById("modal-done");
const modalImg = document.getElementById("modal-img");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalLocation = document.getElementById("modal-location");
const modalDesc = document.getElementById("modal-desc");
const modalHours = document.getElementById("modal-hours");
const modalCost = document.getElementById("modal-cost");

let kategoriAktif = "semua";
let kataKunci = "";

// Indikator Progres Scroll di Puncak Layar
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${percent}%`;
});

// Efek 3D Tilt Interaktif pada Setiap Kartu
function pasangEfekTilt(card) {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
}

function renderDestinasi() {
  const hasil = dataDestinasi.filter((item) => {
    const cocokKategori = kategoriAktif === "semua" || item.kategori === kategoriAktif;
    const cocokTeks =
      item.nama.toLowerCase().includes(kataKunci) ||
      item.lokasi.toLowerCase().includes(kataKunci) ||
      item.deskripsi.toLowerCase().includes(kataKunci);
    return cocokKategori && cocokTeks;
  });

  resultStatus.style.opacity = "0";
  setTimeout(() => {
    resultStatus.textContent = `Menampilkan ${hasil.length} destinasi (${kategoriAktif.toUpperCase()})`;
    resultStatus.style.opacity = "1";
  }, 120);

  gridContainer.innerHTML = "";

  if (hasil.length === 0) {
    gridContainer.innerHTML = `
      <p style="grid-column: 1 / -1; text-align: center; color: #475569; padding: 2rem 0;">
        Destinasi tidak ditemukan. Coba ganti kata kunci atau pilih kategori <strong>Semua</strong>.
      </p>
    `;
    return;
  }

  hasil.forEach((item, idx) => {
    const card = document.createElement("article");
    card.className = "dest-card";
    card.style.animationDelay = `${Math.min(idx * 0.06, 0.5)}s`;

    card.innerHTML = `
      <div class="dest-photo-box">
        <span class="card-pill">${item.kategori}</span>
        <img src="${item.foto}" alt="${item.nama}" loading="lazy" />
      </div>
      <div class="dest-card-body">
        <div class="dest-header-row">
          <h3>${item.nama}</h3>
          <span class="dest-price-tag">${item.harga}</span>
        </div>
        <p class="dest-loc">&#128205; ${item.lokasi}</p>
        <p class="dest-desc">${item.deskripsi}</p>
        <button class="btn-card-detail" data-id="${item.id}">
          Lihat Panduan <span>&rarr;</span>
        </button>
      </div>
    `;
    gridContainer.appendChild(card);
    pasangEfekTilt(card);
  });

  document.querySelectorAll(".btn-card-detail").forEach((btn) => {
    btn.addEventListener("click", () => {
      bukaModal(Number(btn.getAttribute("data-id")));
    });
  });
}

function setKategoriAktif(kategori) {
  kategoriAktif = kategori;
  heroCategorySelect.value = kategori;

  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-filter") === kategori);
  });

  renderDestinasi();
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setKategoriAktif(btn.getAttribute("data-filter"));
  });
});

heroSearchBtn.addEventListener("click", () => {
  kataKunci = searchInput.value.trim().toLowerCase();
  setKategoriAktif(heroCategorySelect.value);
  document.getElementById("destinasi").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  kataKunci = searchInput.value.trim().toLowerCase();
  renderDestinasi();
});

document.querySelectorAll("[data-quick-filter], [data-footer-filter]").forEach((el) => {
  el.addEventListener("click", () => {
    const kat = el.getAttribute("data-quick-filter") || el.getAttribute("data-footer-filter");
    kataKunci = "";
    searchInput.value = "";
    setKategoriAktif(kat);
    document.getElementById("destinasi").scrollIntoView({ behavior: "smooth" });
  });
});

function bukaModal(id) {
  const item = dataDestinasi.find((d) => d.id === id);
  if (!item) return;

  modalImg.src = item.foto;
  modalImg.alt = item.nama;
  modalBadge.textContent = item.kategori;
  modalTitle.textContent = item.nama;
  modalLocation.textContent = `Lokasi: ${item.lokasi}`;
  modalDesc.textContent = item.deskripsi;
  modalHours.textContent = item.jam;
  modalCost.textContent = item.biaya;

  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
}

function tutupModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", tutupModal);
modalDone.addEventListener("click", tutupModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) tutupModal();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

renderDestinasi();