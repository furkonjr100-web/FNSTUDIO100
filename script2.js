// =======================
// DATA PRODUK
// =======================
const products = [
  { id:1, code:"FN-001", name:"Polly cotton sablon A3+A3", price:80000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:2, code:"FN-002", name:"Polly cotton sablon A3+A4", price:75000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:3, code:"FN-003", name:"Polly cotton sablon A3+A5", price:73000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:4, code:"FN-004", name:"Polly cotton sablon A3+A6", price:71000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:5, code:"FN-005", name:"Polly cotton sablon A3+A7", price:70000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:6, code:"FN-006", name:"Polly cotton sablon A3", price:60000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:7, code:"FN-007", name:"Polly cotton sablon A4+A4", price:73000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:8, code:"FN-008", name:"Polly cotton sablon A4+A5", price:70000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:9, code:"FN-009", name:"Polly cotton sablon A4+A6", price:67000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:10, code:"FN-010", name:"Polly cotton sablon A4+A7", price:64000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:11, code:"FN-011", name:"Polly cotton sablon A4", price:56000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:12, code:"FN-012", name:"Polly cotton sablon A5+A5", price:67000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:13, code:"FN-013", name:"Polly cotton sablon A5+A6", price:65000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:14, code:"FN-014", name:"Polly cotton sablon A5+A7", price:62000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:15, code:"FN-015", name:"Polly cotton sablon A5", price:54000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:16, code:"FN-016", name:"Polly cotton sablon A6+A6", price:64000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:17, code:"FN-017", name:"Polly cotton sablon A6+A7", price:60000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:18, code:"FN-018", name:"Polly cotton sablon A6", price:52000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:19, code:"FN-019", name:"Polly cotton sablon A7+A7", price:57000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },
  { id:20, code:"FN-020", name:"Polly cotton sablon A7", price:50000, category:"sablon pakaian", img:"baju1 upload ke2 shoppy.jpeg" },

  { id:21, code:"FN-021", name:"Spanduk/Banner Per Meter 280 gsm", price:25000, category:"banner", img:"banner_22122025.png" },
  { id:22, code:"FN-022", name:"Spanduk/Banner Per Meter 340 gsm", price:32000, category:"banner", img:"banner_22122025.png" },
  { id:23, code:"FN-023", name:"Spanduk/Banner Per Meter 440", price:45000, category:"banner", img:"banner_22122025.png" },

  { id:24, code:"FN-024", name:"Stiker Hologram 4x8 34pcs", price:33000, category:"stiker", img:"sablon_baju.png" },
  { id:25, code:"FN-025", name:"Stiker Hologram 7x14 10pcs", price:28000, category:"stiker", img:"sablon_baju.png" },
  { id:26, code:"FN-026", name:"Stiker Hologram 10x14 12pcs", price:26000, category:"stiker", img:"sablon_baju.png" },

  { id:27, code:"FN-027", name:"Kartu Nama 1 sisi, laminating kilat", price:31000, category:"kartu nama", img:"kartu_nama.png" },
  { id:28, code:"FN-028", name:"Kartu Nama 2 sisi, laminating kilat", price:46000, category:"kartu nama", img:"kartu_nama.png" },
  { id:29, code:"FN-029", name:"Kartu Nama 2 sisi, laminating doof", price:56000, category:"kartu nama", img:"kartu_nama.png" },

  { id:30, code:"FN-030", name:"Stempel 3,2X6,7 cm", price:70000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:31, code:"FN-031", name:"Stempel 5cm Bulat", price:70000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:32, code:"FN-032", name:"Stempel 4,3X7,8 cm", price:88000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:33, code:"FN-033", name:"Stempel 5,3X7,8 cm", price:92000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:34, code:"FN-034", name:"Stempel 6,6X8,5 cm", price:121000, category:"stempel", img:"Stempel_2_2025.jpeg" },
  { id:35, code:"FN-035", name:"Stempel 7,8x10,3", price:144000, category:"stempel", img:"Stempel_2_2025.jpeg" },

  { id:36, code:"FN-036", name:"Cetak Polaroid 2R", price:17000, category:"cetak foto", img:"foto+bingkai.png" },

  { id:37, code:"FN-037", name:"Cetak Foto+Bingkai 6R 15X20", price:17000, category:"cetak foto", img:"foto+bingkai.png" },
  { id:38, code:"FN-038", name:"Cetak Foto+Bingkai 10R 20X30", price:22000, category:"cetak foto", img:"foto+bingkai.png" },
  { id:39, code:"FN-039", name:"Cetak Foto+Bingkai kaca 10R 20X25", price:46000, category:"cetak foto", img:"foto+bingkai.png" },

  { id:40, code:"FN-040", name:"Sablon Topi jaring costum", price:30000, category:"sablon pakaian", img:"sablon_topi.png" },
  { id:41, code:"FN-041", name:"Sablon Topi baseball costum", price:30000, category:"sablon pakaian", img:"sablon_topi.png" },

  { id:42, code:"FN-042", name:"Hangtag/Label Pakaian", price:45000, category:"hangtag & hiasan dinding", img:"kartu_nama.png" },

  { id:43, code:"FN-043", name:"Hiasan Dinding Costum", price:30000, category:"hangtag & hiasan dinding", img:"kartu_nama.png" },
  { id:46, code:"FN-044", name:"Kaos Sablon Request Nama", price:55000, category:"sablon pakaian", img:"KAOS NAMA KAMU.png" },

];

// =======================
// INIT
// =======================
document.addEventListener('DOMContentLoaded', () => {

  const produkGrid = document.getElementById('produk-grid');
  const filterCategory = document.getElementById('filter-category');
  const searchInput = document.getElementById('search');

  const cartBtn = document.getElementById('cart-btn');
  const cartModal = document.getElementById('cart-modal');
  const closeCart = document.getElementById('close-cart');
  const cartItemsEl = document.getElementById('cart-items');
  const cartCountEl = document.getElementById('cart-count');
  const cartTotalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');

  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  // MODAL GAMBAR
  const imageModal = document.getElementById('image-modal');
  const modalImg = document.getElementById('modal-img');
  const closeImage = document.getElementById('close-image');

  const modalName = document.getElementById("modal-name");
  const modalCode = document.getElementById("modal-code");
  const modalPrice = document.getElementById("modal-price");
  const modalCategory = document.getElementById("modal-category");

  const copyCodeBtn = document.getElementById("copy-code-btn");
  const modalAddCart = document.getElementById("modal-add-cart");

  let selectedProduct = null;

  let cart = JSON.parse(localStorage.getItem('cart') || '[]');

  // =======================
  // FORMAT RUPIAH
  // =======================
  function formatRupiah(number){
    return 'Rp ' + number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  // =======================
  // RENDER PRODUK
  // =======================
  function renderProducts(list){
    produkGrid.innerHTML = '';
    if(list.length === 0){
      produkGrid.innerHTML = '<p>Tidak ada produk.</p>';
      return;
    }

    list.forEach(p => {
      const card = document.createElement('div');
      card.className = 'card reveal-zoom';

      card.innerHTML = `
        <img src="${p.img}" data-img="${p.img}">
        <div class="meta">
          <h3>${p.name}</h3>
            <p class="product-code">
              <strong>Kode:</strong> ${p.code}
            </p>
          <div class="price">${formatRupiah(p.price)}</div>
        </div>
        <p style="color:#777">Kategori: ${p.category}</p>
        <div class="card-actions">
          <button class="btn" data-id="${p.id}">Lihat</button>
          <button class="btn primary" data-add="${p.id}">Tambah</button>
        </div>
      `;

      produkGrid.appendChild(card);
      setTimeout(()=>{
    card.classList.add("active");
},80*p.id);
    });
  }

  // =======================
  // FILTER
  // =======================
  function applyFilter(){

    const cat = filterCategory.value;
    const q = searchInput.value.toLowerCase();

    const filtered = products.filter(p => {

        const cocokNama = p.name.toLowerCase().includes(q);

        const cocokKode = p.code.toLowerCase().includes(q);

        return (cat === "all" || p.category === cat)
            && (cocokNama || cocokKode);

    });

    renderProducts(filtered);

}

  // =======================
  // CART
  // =======================
  function saveCart(){
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
  }

  function updateCartUI(){
  cartCountEl.textContent = cart.reduce((s,i)=>s+i.qty,0);
  cartItemsEl.innerHTML = '';

  let total = 0;

  cart.forEach(item => {
    const prod = products.find(p => p.id === item.id);

    const row = document.createElement('div');
    row.className = 'cart-item';

    row.innerHTML = `
      <img src="${prod.img}">
      
      <div style="flex:1">
        <div><strong>${prod.name}</strong></div>
        <div>${item.qty} x ${formatRupiah(prod.price)}</div>
      </div>

      <button class="btn remove-btn" data-remove="${item.id}">
        Hapus
      </button>
    `;

    cartItemsEl.appendChild(row);
    total += prod.price * item.qty;
  });

  cartTotalEl.textContent = formatRupiah(total);

  // tombol hapus
  document.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.remove;

      cart = cart.filter(item => item.id !== id);

      saveCart();
    });
  });
}

  function addToCart(id){
    const idx = cart.findIndex(c => c.id === id);
    if(idx > -1) cart[idx].qty++;
    else cart.push({id, qty:1});

    saveCart();
    cartModal.setAttribute('aria-hidden','false');
  }

  // =======================
  // EVENT PRODUK (FIX SEMUA)
  // =======================
produkGrid.addEventListener("click",(e)=>{

    const lihat = e.target.closest("[data-id]");
    const add = e.target.closest("[data-add]");

    if(lihat){

        const id = Number(lihat.dataset.id);

        const p = products.find(x=>x.id===id);

        selectedProduct = p;

        modalImg.src = p.img;

        modalName.textContent = p.name;

        modalCode.textContent = p.code;

        modalPrice.textContent = formatRupiah(p.price);

        modalCategory.textContent = p.category;

        imageModal.setAttribute("aria-hidden","false");

        return;
    }

    if(add){

        addToCart(Number(add.dataset.add));

    }

});
 // code copy di keranjang mungkin
copyCodeBtn.addEventListener("click",()=>{

    if(!selectedProduct) return;

    navigator.clipboard.writeText(selectedProduct.code);

    alert("Kode berhasil disalin");

});

modalAddCart.addEventListener("click",()=>{

    if(!selectedProduct) return;

    addToCart(selectedProduct.id);

});

  // =======================
  // MODAL GAMBAR
  // =======================
  closeImage.addEventListener('click', () => {
    imageModal.setAttribute('aria-hidden','true');
  });

  imageModal.addEventListener('click', (e) => {
    if(e.target === imageModal){
      imageModal.setAttribute('aria-hidden','true');
    }
  });

  // =======================
  // CART MODAL
  // =======================
  cartBtn.addEventListener('click', () => {
    cartModal.setAttribute('aria-hidden','false');
  });

  closeCart.addEventListener('click', () => {
    cartModal.setAttribute('aria-hidden','true');
  });

  cartModal.addEventListener('click', (e) => {
    if(e.target === cartModal){
      cartModal.setAttribute('aria-hidden','true');
    }
  });

  // =======================
  // FILTER EVENT
  // =======================
  filterCategory.addEventListener('change', applyFilter);
  searchInput.addEventListener('input', applyFilter);

  // =======================
  // NAV MOBILE
  // =======================
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
  });

  // =======================
  // FORM WA
  // =======================
  const contactForm = document.getElementById('contact-form');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const productCode = document.getElementById('productCode').value;

    const message = document.getElementById('message').value;

    const text = `Halo FN Studio, saya ingin order:

Nama: ${name}
Email: ${email}
No WA: ${phone}
Code Produk: ${productCode}
Pesan:
${message}`;

    const url = "https://wa.me/6283191685705?text=" + encodeURIComponent(text);
    window.open(url, '_blank');
  });

  // =======================
  // INIT LOAD
  // =======================
  renderProducts(products);
  applyFilter();
  updateCartUI();

  document.getElementById('year').textContent = new Date().getFullYear();

  //===== tambahkan animasi from chat gpt
  /*===============================
  SCROLL REVEAL
================================*/

const revealElements = document.querySelectorAll(
".reveal,.reveal-left,.reveal-right,.reveal-zoom"
);

function revealOnScroll(){

    const revealElements = document.querySelectorAll(
        ".reveal,.reveal-left,.reveal-right,.reveal-zoom"
    );

    const windowHeight = window.innerHeight;

    revealElements.forEach(el=>{

        if(el.getBoundingClientRect().top < windowHeight-100){
            el.classList.add("active");
        }

    });

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();
});