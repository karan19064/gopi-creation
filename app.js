// Default product list
const defaultProducts = [
    {
        id: "1",
        title: "Elegant Pastel Kurti",
        category: "kurti",
        price: "₹799",
        sizes: "M, L, XL, XXL",
        image: "assets/kurti.png",
        description: "Premium quality pink Kurti featuring elegant floral embroidery. Comfortable fit, breathable cotton fabric ideal for everyday wear."
    },
    {
        id: "2",
        title: "Classic Kurti & Pant Set",
        category: "pant_pair",
        price: "₹1,299",
        sizes: "M, L, XL, XXL",
        image: "assets/pant_pair.png",
        description: "Fashionable cotton kurti and matching pant set. Lightweight fabric, beautiful designer print, perfect for family functions and casual outings."
    },
    {
        id: "3",
        title: "Floral Printed Tunic",
        category: "tunic",
        price: "₹649",
        sizes: "M, L, XL, XXL",
        image: "assets/tunic.png",
        description: "Stylish printed floral tunic top. Perfect blend of modern design and traditional styling. Made from soft, breathable premium cotton."
    },
    {
        id: "4",
        title: "Premium Cotton Pants",
        category: "cotton_pant",
        price: "₹499",
        sizes: "S, M, L, XL, XXL",
        image: "assets/cotton_pant.png",
        description: "Super comfortable, premium quality cotton pants for women. Features convenient side pockets, elasticated waistband, and durable stitching."
    },
    {
        id: "5",
        title: "Cozy Night Wear Set",
        category: "night_wear",
        price: "₹899",
        sizes: "L, XL, XXL",
        image: "assets/night_wear.png",
        description: "Cozy, premium fabric ladies night wear set. High-quality stitching, soft-to-skin touch, designed to ensure style and maximum comfort."
    }
];

// Initialize products state from localStorage
let products = JSON.parse(localStorage.getItem('gopi_products')) || [...defaultProducts];

// Save products to localStorage helper
function saveProducts() {
    localStorage.setItem('gopi_products', JSON.stringify(products));
}

// Render products grid
function renderProducts(filter = 'all') {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    const filtered = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">No products found in this category.</p>
                <p>Click "Admin Panel" to add your first product!</p>
            </div>
        `;
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Format category name for UI
        const categoryLabels = {
            kurti: 'Kurti',
            pant_pair: 'Pant Pair',
            tunic: 'Tunic',
            cotton_pant: 'Cotton Pant',
            night_wear: 'Night Wear'
        };
        const catLabel = categoryLabels[p.category] || p.category;

        // WhatsApp prefilled messages
        const msgText = encodeURIComponent(`Hello Gopi Creation! I am interested in ordering: "${p.title}" (${catLabel}) in size: ___ (Available sizes: ${p.sizes || 'Free Size'}) priced at ${p.price}.`);
        const waPooja = `https://wa.me/917203039118?text=${msgText}`;
        const waDharmishtha = `https://wa.me/919824333244?text=${msgText}`;

        const sizeBadges = (p.sizes || 'Free Size').split(',').map(s => `<span style="font-size: 0.75rem; border: 1px solid var(--border); padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 500; background-color: var(--bg-light);">${s.trim()}</span>`).join('');

        card.innerHTML = `
            <div class="product-image-container">
                <span class="category-tag">${catLabel}</span>
                <img src="${p.image}" class="product-image" alt="${p.title}" onerror="this.src='https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'">
            </div>
            <div class="product-details">
                <h3 class="product-title">${p.title}</h3>
                <p class="product-description">${p.description}</p>
                <div class="product-sizes" style="margin-bottom: 1.2rem; display: flex; gap: 0.4rem; flex-wrap: wrap; align-items: center;">
                    <span style="font-size: 0.8rem; font-weight: 600; margin-right: 0.2rem; color: var(--text-muted);">Sizes:</span>
                    ${sizeBadges}
                </div>
                <div class="product-price-row">
                    <span class="product-price">${p.price}</span>
                </div>
                <div class="order-btn-group">
                    <a href="${waPooja}" target="_blank" class="order-btn pooja" title="Order via Pooja Ben">
                        <span>💬</span> Pooja
                    </a>
                    <a href="${waDharmishtha}" target="_blank" class="order-btn dharmishtha" title="Order via Dharmishtha Ben">
                        <span>💬</span> Dharmishtha
                    </a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Render admin panel products list
function renderAdminProducts() {
    const list = document.getElementById('admin-products-list');
    list.innerHTML = '';

    products.forEach(p => {
        const row = document.createElement('div');
        row.className = 'admin-product-row';
        
        row.innerHTML = `
            <img src="${p.image}" alt="${p.title}" onerror="this.src='https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80'">
            <div class="admin-product-info">
                <h5>${p.title}</h5>
                <p>Category: ${p.category} | Price: ${p.price} | Sizes: ${p.sizes || 'Free Size'}</p>
            </div>
            <div class="admin-actions">
                <button class="admin-btn delete" onclick="deleteProduct('${p.id}')">Delete</button>
            </div>
        `;
        list.appendChild(row);
    });
}

// Add custom product
let uploadedBase64Image = "";

const fileInput = document.getElementById('new-image-file');
const uploadStatusText = document.getElementById('upload-status-text');
const imagePreview = document.getElementById('image-upload-preview');

fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(evt) {
            uploadedBase64Image = evt.target.result;
            imagePreview.src = uploadedBase64Image;
            imagePreview.style.display = 'block';
            uploadStatusText.innerText = "Change Selected Image";
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('add-product-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const title = document.getElementById('new-title').value.trim();
    const category = document.getElementById('new-category').value;
    const priceVal = document.getElementById('new-price').value.trim();
    const sizes = document.getElementById('new-sizes').value.trim();
    const desc = document.getElementById('new-desc').value.trim();

    // Check if image is uploaded
    if (!uploadedBase64Image) {
        alert("Please upload an image first.");
        return;
    }

    // Standardize price string (add ₹ prefix if not present)
    const formattedPrice = priceVal.startsWith('₹') ? priceVal : `₹${priceVal}`;

    const newProduct = {
        id: Date.now().toString(),
        title: title,
        category: category,
        price: formattedPrice,
        sizes: sizes || 'Free Size',
        image: uploadedBase64Image,
        description: desc
    };

    products.push(newProduct);
    saveProducts();
    renderProducts();
    renderAdminProducts();

    // Reset Form
    document.getElementById('add-product-form').reset();
    uploadedBase64Image = "";
    imagePreview.style.display = 'none';
    uploadStatusText.innerText = "Click or Drag & Drop Image Here";

    alert("Product added successfully!");
});

// Delete Product
function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        products = products.filter(p => p.id !== id);
        saveProducts();
        renderProducts();
        renderAdminProducts();
    }
}

// Reset products to default
function resetProductsToDefault() {
    if (confirm("Reset the catalog to default fashion products? (This overrides custom items)")) {
        products = [...defaultProducts];
        saveProducts();
        renderProducts();
        renderAdminProducts();
        alert("Catalog reset to defaults.");
    }
}

// Admin authorization modal controls
function openAdminModal() {
    document.getElementById('admin-login-modal').classList.add('active');
}

function closeAdminModal() {
    document.getElementById('admin-login-modal').classList.remove('active');
}

function closeAdminDashboard() {
    document.getElementById('admin-dashboard-modal').classList.remove('active');
}

document.getElementById('admin-login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const pin = document.getElementById('admin-pin').value;
    if (pin === 'gopi123') {
        closeAdminModal();
        document.getElementById('admin-pin').value = ''; // Reset pin input
        document.getElementById('admin-dashboard-modal').classList.add('active');
        renderAdminProducts();
    } else {
        alert("Incorrect Admin PIN code. Please try again.");
    }
});

// Navigation & Category Filter Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Render initial products catalog
    renderProducts();

    // Setup filter chip event listeners
    const chips = document.querySelectorAll('.filter-btn');
    chips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            chips.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            const category = e.target.getAttribute('data-category');
            renderProducts(category);
        });
    });

    // Sticky header scroll behavior
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Hamburger Toggle
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when links are clicked
    const links = navLinks.querySelectorAll('a, button');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-active');
            hamburger.classList.remove('active');
        });
    });
});
