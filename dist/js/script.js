// Carousel Otomatis
let slideIndex = 0;
function showSlides() {
  let slides = document.querySelectorAll(".slides");
  slides.forEach((s) => s.classList.remove("active"));
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex - 1].classList.add("active");
  setTimeout(showSlides, 3000);
}
showSlides();

const hamburger = document.querySelector(".ri-menu-3-line");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("menu-active");
});

window.onscroll = () => {
  menu.classList.remove("menu-active");
};

let currentPage = 1;
const productsPerPage = 9;
let filteredData = products;

// Fungsi Menampilkan Produk
function displayProducts(data) {
  const grid = document.getElementById("productGrid");
  const paginationContainer = document.getElementById("pagination");
  grid.innerHTML = "";

  if (data.length === 0) {
    grid.innerHTML = `
      <div class="no-product">
        <i class="fas fa-box-open"></i>
        <p>Maaf, produk belum tersedia.</p>
      </div>`;
    paginationContainer.innerHTML = "";
    return;
  }

  const startIndex = (currentPage - 1) * productsPerPage;
  const paginated = data.slice(startIndex, startIndex + productsPerPage);

  paginated.forEach((p) => {
    grid.innerHTML += `
      <div class="product-card">
        <div class="img-container">
          <img src="${p.gambar}" onclick="openModal('${p.gambar}')">
        </div>
        <h3>${p.nama}</h3>
        <div class="info">
          <span class="kode">KODE: ${p.kode}</span>
          <span class="price">${p.harga}</span>
        </div>
        <button onclick="orderWhatsApp('${p.kode}')">
          <i class="fab fa-whatsapp"></i> Pesan Sekarang
        </button>
      </div>`;
  });
  renderPagination(data.length);
}

// Fungsi Pagination
function renderPagination(totalItems) {
  const container = document.getElementById("pagination");
  container.innerHTML = "";
  const pageCount = Math.ceil(totalItems / productsPerPage);

  if (pageCount <= 1) return;

  // Tombol PREVIOUS
  const prevBtn = document.createElement("button");
  prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
  prevBtn.className = "page-btn";
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      displayProducts(filteredData);
      window.scrollTo(0, document.getElementById("products").offsetTop - 100);
    }
  };
  container.appendChild(prevBtn);

  // LOGIKA TAMPILKAN 3 ANGKA
  let startPage, endPage;
  if (pageCount <= 3) {
    startPage = 1;
    endPage = pageCount;
  } else {
    if (currentPage <= 2) {
      startPage = 1;
      endPage = 3;
    } else if (currentPage + 1 >= pageCount) {
      startPage = pageCount - 2;
      endPage = pageCount;
    } else {
      startPage = currentPage - 1;
      endPage = currentPage + 1;
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    btn.className = `page-btn ${i === currentPage ? "active" : ""}`;
    btn.onclick = () => {
      currentPage = i;
      displayProducts(filteredData);
      window.scrollTo(0, document.getElementById("products").offsetTop - 100);
    };
    container.appendChild(btn);
  }

  // Tombol NEXT
  const nextBtn = document.createElement("button");
  nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
  nextBtn.className = "page-btn";
  nextBtn.disabled = currentPage === pageCount;
  nextBtn.onclick = () => {
    if (currentPage < pageCount) {
      currentPage++;
      displayProducts(filteredData);
      window.scrollTo(0, document.getElementById("products").offsetTop - 100);
    }
  };
  container.appendChild(nextBtn);
}

// Fungsi Filter & Sub-Filter
function showSubFilter(kat) {
  const subContainer = document.getElementById("subFilterContainer");
  subContainer.innerHTML = "";
  currentPage = 1;

  // List Sub-Kategori (Samakan persis dengan yang ada di products-data.js)
  let subs = [];
  if (kat === "blanko") subs = ["Avis", "Byar", "Cantik", "Fadhil", "Falah", "Griya Silver", "HC", "Hepi", "Jago", "Lintang", "Maliq", "Rayya", "Salma", "Salma Eco", "Salma Murce"];
  if (kat === "custom") subs = ["Hardcover", "Softcover"];

  if (subs.length > 0) {
    subContainer.style.display = "flex";
    subContainer.innerHTML = `<button class="btn-sub active" onclick="filterBySub('all-sub', '${kat}')">Semua ${kat}</button>`;
    subs.forEach((s) => {
      subContainer.innerHTML += `<button class="btn-sub" onclick="filterBySub('${s.toLowerCase()}', '${kat}')">${s}</button>`;
    });
  } else {
    subContainer.style.display = "none";
  }

  // Logika Filter Data
  filteredData = kat === "all" ? products : products.filter((p) => p.kategori === kat);

  // Update styling tombol aktif
  const allBtns = document.querySelectorAll(".filter-buttons .btn");
  allBtns.forEach((b) => b.classList.remove("active"));

  // Mencari tombol yang diklik berdasarkan teks atau parameter
  const clickedBtn = Array.from(allBtns).find((btn) => btn.getAttribute("onclick").includes(`'${kat}'`));
  if (clickedBtn) clickedBtn.classList.add("active");

  displayProducts(filteredData);
}

function filterBySub(sub, katUtama) {
  currentPage = 1;
  if (sub === "all-sub") {
    filteredData = products.filter((p) => p.kategori === katUtama);
  } else {
    filteredData = products.filter((p) => p.kategori === katUtama && p.subKategori === sub);
  }

  document.querySelectorAll(".btn-sub").forEach((b) => b.classList.remove("active"));
  event.target.classList.add("active");
  displayProducts(filteredData);
}

// Fungsi Search
function searchProducts() {
  const term = document.getElementById("searchInput").value.toLowerCase();
  currentPage = 1;
  filteredData = products.filter((p) => p.nama.toLowerCase().includes(term) || p.kode.toLowerCase().includes(term) || p.harga.toLowerCase().includes(term));
  displayProducts(filteredData);
}

// WhatsApp & Modal
function orderWhatsApp(kode) {
  window.open(`https://wa.me/6288215095294?text=Halo AEY CREATIVE, saya mau pesan kode: ${kode}`, "_blank");
}

function openModal(src) {
  document.getElementById("imageModal").style.display = "block";
  document.getElementById("imgFull").src = src;
}

window.onload = () => displayProducts(products);
