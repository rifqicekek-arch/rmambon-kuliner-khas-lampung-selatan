const foods = [
  {
    nama: "Otak-otak Kalianda",
    kategori: "camilan",
    ikon: "🐟",
    gambar: "otak otak.jpg",
    deskripsi: "Ikan berbumbu yang dibungkus daun pisang lalu dipanggang, biasanya disajikan dengan saus kacang.",
    bahan: "Ikan tenggiri atau belida, bumbu, daun pisang"
  },
  {
    nama: "Pindang Ikan Simba",
    kategori: "lauk",
    ikon: "🍲",
    gambar: "ikan simba.jpg",
    deskripsi: "Olahan pindang khas Kalianda yang menggunakan ikan simba, ikan laut berukuran besar.",
    bahan: "Ikan simba dan bumbu pindang"
  },
  {
    nama: "Ikan Tengkurungan Bakar",
    kategori: "lauk",
    ikon: "🔥",
    gambar: "tengkurungan.jpg",
    deskripsi: "Ikan laut hasil tangkapan di Kalianda yang umumnya diolah dengan cara dibakar.",
    bahan: "Ikan tengkurungan dan bumbu bakar"
  },
  {
    nama: "Sayur Asam Kalianda",
    kategori: "lauk",
    ikon: "🥣",
    gambar: "sayur asam.jpg",
    deskripsi: "Sayur asam dengan ciri khas pada kuahnya.",
    bahan: "Sayuran, bawang merah, cabai, daun salam"
  },
  {
    nama: "Seruit",
    kategori: "lauk",
    ikon: "🌶️",
    gambar: "seruit.jpg",
    deskripsi: "Hidangan khas Lampung berupa paduan sambal, tempoyak, dan ikan yang disantap dengan lalapan.",
    bahan: "Sambal terasi, tempoyak, pindang ikan, jeruk"
  },
  {
    nama: "Gulai Taboh",
    kategori: "lauk",
    ikon: "🥥",
    gambar: "gulai taboh.jpg",
    deskripsi: "Gulai santan khas Lampung yang gurih, dapat dipadukan dengan ikan dan sayuran.",
    bahan: "Santan, ikan, rebung atau kacang panjang"
  },
  {
    nama: "Tempoyak",
    kategori: "olahan",
    ikon: "🍈",
    gambar: "tempoyak.jpg",
    deskripsi: "Daging durian yang difermentasi selama beberapa hari, dimakan sebagai pelengkap atau campuran masakan.",
    bahan: "Durian dan garam"
  },
  {
    nama: "Lempok Durian",
    kategori: "camilan",
    ikon: "🍬",
    gambar: "lampok durian.jpg",
    deskripsi: "Camilan manis bertekstur mirip dodol yang cocok dijadikan oleh-oleh.",
    bahan: "Durian dan gula"
  },
  {
    nama: "Geguduh",
    kategori: "camilan",
    ikon: "🍌",
    gambar: "geguduh.jpg",
    deskripsi: "Kudapan manis khas Lampung dari pisang matang, nikmat disantap bersama teh atau kopi.",
    bahan: "Pisang matang"
  }
];

const grid = document.getElementById("foodGrid");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const filters = document.querySelectorAll(".filter");
const modal = document.getElementById("modal");
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

let activeFilter = "semua";

function renderFoods() {
  const keyword = search.value.trim().toLowerCase();
  const result = foods.filter((food) => {
    const cocokKategori = activeFilter === "semua" || food.kategori === activeFilter;
    const cocokNama = food.nama.toLowerCase().includes(keyword);
    return cocokKategori && cocokNama;
  });

  grid.innerHTML = "";
  empty.hidden = result.length > 0;

  result.forEach((food) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      ${food.gambar
        ? `<img class="food-image" src="${food.gambar}" alt="${food.nama}" loading="lazy">`
        : `<div class="icon">${food.ikon}</div>`}
      <h3>${food.nama}</h3>
      <span class="tag">${food.kategori}</span>
      <button class="btn">Lihat Detail</button>
    `;
    card.querySelector("button").addEventListener("click", () => openModal(food));
    grid.appendChild(card);
  });
}

function openModal(food) {
  document.getElementById("modalTitle").textContent = food.nama;
  document.getElementById("modalDesc").textContent = food.deskripsi;
  document.getElementById("modalMix").textContent = food.bahan;
  modal.showModal();
}

if (grid && empty && search && modal) {
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      renderFoods();
    });
  });

  search.addEventListener("input", renderFoods);

  document.getElementById("modalClose").addEventListener("click", () => modal.close());
  renderFoods();
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", false);
    });
  });
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function setupEntryForm(formId, nameId, textId, listId, storageKey, emptyText) {
  const form = document.getElementById(formId);
  const list = document.getElementById(listId);

  if (!form || !list) return;

  function renderEntries() {
    const entries = JSON.parse(localStorage.getItem(storageKey) || "[]");

    if (entries.length === 0) {
      list.innerHTML = `<p>${escapeHtml(emptyText)}</p>`;
      return;
    }

    list.innerHTML = entries.map((entry) => `
      <article class="comment-item">
        <strong>${escapeHtml(entry.name)}</strong>
        <p>${escapeHtml(entry.text)}</p>
        <small>${escapeHtml(entry.date)}</small>
      </article>
    `).join("");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById(nameId).value.trim();
    const text = document.getElementById(textId).value.trim();
    if (!name || !text) return;

    const entries = JSON.parse(localStorage.getItem(storageKey) || "[]");
    entries.unshift({
      name,
      text,
      date: new Date().toLocaleString("id-ID")
    });
    localStorage.setItem(storageKey, JSON.stringify(entries));

    form.reset();
    renderEntries();
  });

  renderEntries();
}

setupEntryForm("commentForm", "commentName", "commentText", "commentList", "lampungComments", "Belum ada komentar. Jadilah yang pertama!");
setupEntryForm("messageForm", "messageName", "messageText", "messageList", "lampungMessages", "Belum ada pesan atau kesan.");
