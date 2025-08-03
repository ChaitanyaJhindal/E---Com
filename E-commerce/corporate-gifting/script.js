// Sample product data
const products = [
    {
        id: 1,
        title: "Premium Notebook Set",
        price: 750,
        category: "stationery",
        brand: "premium",
        occasion: "corporate",
        availability: "in-stock"
    },
    {
        id: 2,
        title: "Wireless Bluetooth Speaker",
        price: 1250,
        category: "electronics",
        brand: "standard",
        occasion: "appreciation",
        availability: "in-stock"
    },
    {
        id: 3,
        title: "Corporate T-Shirt",
        price: 450,
        category: "apparel",
        brand: "standard",
        occasion: "corporate",
        availability: "in-stock"
    },
    {
        id: 4,
        title: "Executive Pen Set",
        price: 950,
        category: "accessories",
        brand: "premium",
        occasion: "client",
        availability: "in-stock"
    },
    {
        id: 5,
        title: "Smart Watch",
        price: 2500,
        category: "electronics",
        brand: "luxury",
        occasion: "appreciation",
        availability: "out-of-stock"
    },
    {
        id: 6,
        title: "Leather Portfolio",
        price: 1800,
        category: "accessories",
        brand: "luxury",
        occasion: "client",
        availability: "in-stock"
    }
];

let filteredProducts = [...products];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
});

// Render products to the grid
function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('products-grid');
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1;">No products found matching your criteria.</p>';
        return;
    }
    
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-category="${product.category}" data-price="${product.price}" data-brand="${product.brand}" data-occasion="${product.occasion}" data-availability="${product.availability}">
            <div class="product-image">
                Product Image
            </div>
            <div class="product-info">
                <h4 class="product-title">${product.title}</h4>
                <p class="product-price">Starting at ₹${product.price}</p>
                ${product.availability === 'out-of-stock' ? '<p style="color: #e74c3c; font-size: 0.9rem;">Out of Stock</p>' : ''}
            </div>
        </div>
    `).join('');
}

// Apply filters function
function applyFilters() {
    const category = document.getElementById('category').value;
    const priceRange = document.getElementById('price-range').value;
    const availability = document.getElementById('availability').value;
    const brand = document.getElementById('brand').value;
    const occasion = document.getElementById('occasion').value;
    
    filteredProducts = products.filter(product => {
        // Category filter
        if (category && product.category !== category) return false;
        
        // Price range filter
        if (priceRange) {
            const [min, max] = priceRange.split('-').map(p => p.replace('+', ''));
            const price = product.price;
            
            if (priceRange === '2000+') {
                if (price < 2000) return false;
            } else {
                const minPrice = parseInt(min);
                const maxPrice = parseInt(max);
                if (price < minPrice || price > maxPrice) return false;
            }
        }
        
        // Availability filter
        if (availability && product.availability !== availability) return false;
        
        // Brand filter
        if (brand && product.brand !== brand) return false;
        
        // Occasion filter
        if (occasion && product.occasion !== occasion) return false;
        
        return true;
    });
    
    renderProducts(filteredProducts);
    
    // Show filter applied message
    showFilterMessage();
}

// Show filter applied message
function showFilterMessage() {
    const existingMessage = document.querySelector('.filter-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const message = document.createElement('div');
    message.className = 'filter-message';
    message.style.cssText = `
        background: #d4edda;
        color: #155724;
        padding: 0.75rem 1rem;
        border-radius: 4px;
        margin-bottom: 1rem;
        border: 1px solid #c3e6cb;
    `;
    message.textContent = `Filters applied. Showing ${filteredProducts.length} product(s).`;
    
    const productsSection = document.querySelector('.products-section');
    productsSection.insertBefore(message, productsSection.querySelector('h3').nextSibling);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 3000);
}

// Reset filters function
function resetFilters() {
    document.getElementById('category').value = '';
    document.getElementById('price-range').value = '';
    document.getElementById('availability').value = '';
    document.getElementById('brand').value = '';
    document.getElementById('occasion').value = '';
    
    filteredProducts = [...products];
    renderProducts(filteredProducts);
}

// Add reset button functionality
document.addEventListener('DOMContentLoaded', function() {
    const resetBtn = document.createElement('button');
    resetBtn.textContent = 'Reset Filters';
    resetBtn.className = 'apply-filters-btn';
    resetBtn.style.marginLeft = '1rem';
    resetBtn.style.background = '#6c757d';
    resetBtn.onclick = resetFilters;
    
    const applyBtn = document.querySelector('.apply-filters-btn');
    applyBtn.parentNode.insertBefore(resetBtn, applyBtn.nextSibling);
});

// Add smooth scrolling for sidebar navigation
document.querySelectorAll('.sidebar-nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.sidebar-nav a').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
    });
});

// Add search functionality
function addSearchFunctionality() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search products...';
    searchInput.style.cssText = `
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 1rem;
        margin-bottom: 1rem;
    `;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const searchResults = products.filter(product => 
            product.title.toLowerCase().includes(searchTerm)
        );
        renderProducts(searchResults);
    });
    
    const filterSection = document.querySelector('.filter-section');
    filterSection.insertBefore(searchInput, filterSection.querySelector('h3').nextSibling);
}

// Initialize search functionality
document.addEventListener('DOMContentLoaded', addSearchFunctionality);