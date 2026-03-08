// Product Data
const products = [
    {
        id: 1,
        name: "Short Urbano Cargo",
        price: "120.000 Gs",
        image: "CATALOGO/Screenshot 2026-03-08 190841.png",
        description: "Short estilo cargo con bolsillos laterales. Tela de alta resistencia, ideal para el día a día con un toque urbano premium."
    },
    {
        id: 2,
        name: "Jogger AMFLOW Black",
        price: "150.000 Gs",
        image: "CATALOGO/Screenshot 2026-03-08 190846.png",
        description: "Jogger de algodón rustico con puños reforzados. Comodidad y estilo en una sola prenda."
    },
    {
        id: 3,
        name: "Pantalón Cargo Pro",
        price: "180.000 Gs",
        image: "CATALOGO/Screenshot 2026-03-08 190850.png",
        description: "Pantalón cargo de corte moderno. Múltiples bolsillos y ajuste perfecto en cintura."
    },
    {
        id: 4,
        name: "Remera Street Drop",
        price: "90.000 Gs",
        image: "CATALOGO/Screenshot 2026-03-08 190854.png",
        description: "Remera oversize de algodón premium. Estampa exclusiva en espalda."
    },
    {
        id: 5,
        name: "Cargo Pant Sand",
        price: "175.000 Gs",
        image: "CATALOGO/Screenshot 2026-03-08 190857.png",
        description: "Color arena vibrante, ideal para combinar con tus mejores sneakers."
    },
    {
        id: 6,
        name: "Short Reflex",
        price: "110.000 Gs",
        image: "CATALOGO/Screenshot 2026-03-08 190901.png",
        description: "Short con detalles reflectivos para destacar incluso de noche."
    },
    {
        id: 7,
        name: "Hoodie Deep Gray",
        price: "220.000 Gs",
        image: "CATALOGO/Screenshot 2026-03-08 190907.png",
        description: "Abrigo pesado de excelente calidad. Calce cómodo y capucha amplia."
    },
    {
        id: 8,
        name: "Street Cargo Short",
        price: "125.000 Gs",
        image: "CATALOGO/Screenshot 2026-03-08 190912.png",
        description: "Versión mejorada de nuestro clásico cargo, ahora con cierres reforzados."
    }
];

// IG Simulation Data
const igPhotos = [
    "CATALOGO/Screenshot 2026-03-08 190917.png",
    "CATALOGO/Screenshot 2026-03-08 190921.png",
    "CATALOGO/Screenshot 2026-03-08 190925.png",
    "CATALOGO/Screenshot 2026-03-08 190929.png",
    "CATALOGO/Screenshot 2026-03-08 190936.png",
    "CATALOGO/Screenshot 2026-03-08 190945.png"
];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const igGrid = document.getElementById('ig-grid');
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const modal = document.getElementById('product-modal');
const closeModal = document.querySelector('.close-modal');

// Init Functions
function init() {
    renderProducts();
    renderIG();
    setupEventListeners();
    handleScroll();
}

// Render Products
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card reveal">
            <div class="product-img" onclick="openProduct(${product.id})">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <div class="product-actions">
                    <button class="btn-card btn-view" onclick="openProduct(${product.id})">Detalles</button>
                    <a href="https://wa.me/595981050728?text=Hola! Quiero comprar el producto: ${encodeURIComponent(product.name)}" 
                       class="btn-card btn-buy" target="_blank">
                        <i class="fab fa-whatsapp"></i> Comprar
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Render IG Simulation
function renderIG() {
    igGrid.innerHTML = igPhotos.map(photo => `
        <div class="ig-item reveal">
            <img src="${photo}" alt="Instagram Post" loading="lazy">
        </div>
    `).join('');
}

// Modal Logic
let currentProductSize = "M";

function openProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-title').innerText = product.name;
    document.getElementById('modal-price').innerText = product.price;
    document.getElementById('modal-desc').innerText = product.description;

    updateModalWhatsAppBtn(product.name);

    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent scroll
}

function updateModalWhatsAppBtn(productName) {
    const btn = document.getElementById('modal-wa-btn');
    const message = `Hola! Quiero comprar el producto: ${productName} (Talle: ${currentProductSize})`;
    btn.href = `https://wa.me/595981050728?text=${encodeURIComponent(message)}`;
}

// Event Listeners
function setupEventListeners() {
    // Scroll Reveal
    window.addEventListener('scroll', handleScroll);

    // Mobile Menu
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close Mobile Menu on Click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // Close Modal
    closeModal.onclick = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    }

    // Size Selector
    document.querySelectorAll('.size-opt').forEach(opt => {
        opt.onclick = function () {
            document.querySelectorAll('.size-opt').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            currentProductSize = this.getAttribute('data-size');
            const productName = document.getElementById('modal-title').innerText;
            updateModalWhatsAppBtn(productName);
        }
    });
}

// Scroll Handler (Navbar + Reveal)
function handleScroll() {
    // Navbar background
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        }
    });
}

// Run Init
window.onload = init;
