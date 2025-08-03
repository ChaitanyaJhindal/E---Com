// Global Cart Management System
// To be included in all product pages

// Product pricing data
const PRODUCT_PRICES = {
  'b144': 82,
  'b154': 56,
  'b50': 45,
  'b107': 38,
  'b109': 42,
  'b124': 35,
  'b132': 40,
  'b180': 48,
  'b108': 52,
  'b120': 65,
  'b126': 38,
  'b178': 58,
  'b121': 32,
  'b163': 36,
  'b169': 75,
  'b135': 70,
  'b140': 68,
  'b142': 72,
  'b113': 45,
  'b127': 42,
  'b175': 48,
  'b158': 85,
  'b159': 88,
  'b164': 82,
  // Conference Pads
  'b118': 35,
  'b119': 45,
  // Diary products
  'd301': 120,
  'd302': 135,
  'd303': 150,
  'd304': 110,
  'd201': 35,
  'd202': 42,
  'd203': 38,
  'd204': 48,
  'd101': 28,
  'd102': 32,
  'd103': 25,
  'd104': 30,
  'd401': 65,
  'd402': 72,
  'd403': 68,
  'd404': 75,
  // Pen products
  'pen-001': 85,
  'pen-002': 92,
  'pen-003': 78,
  'pen-004': 65,
  // Add more products as needed
};

// Product images data
const PRODUCT_IMAGES = {
  'b144': 'assets/images/b144.jpg',
  'b154': 'assets/images/b154.jpg',
  'b50': 'assets/images/b50.jpg',
  'b107': 'assets/images/b107.jpg',
  'b109': 'assets/images/b109.jpg',
  'b124': 'assets/images/b124.jpg',
  'b132': 'assets/images/b132.jpg',
  'b180': 'assets/images/b180.jpg',
  'b108': 'assets/images/b108.jpg',
  'b120': 'assets/images/b120.jpg',
  'b126': 'assets/images/b126.jpg',
  'b178': 'assets/images/b178.jpg',
  'b121': 'assets/images/b121.jpg',
  'b163': 'assets/images/b163.jpg',
  'b169': 'assets/images/b169.jpg',
  'b135': 'assets/images/b135.jpg',
  'b140': 'assets/images/b140.jpg',
  'b142': 'assets/images/b142.jpg',
  'b113': 'assets/images/b113.jpg',
  'b127': 'assets/images/b127.jpg',
  'b175': 'assets/images/b175.jpg',
  'b158': 'assets/images/b158.jpg',
  'b159': 'assets/images/b159.jpg',
  'b164': 'assets/images/b164.jpg',
  // Conference Pads
  'b118': 'assets/images/b118.jpg',
  'b119': 'assets/images/conference-pads.jpg',
  // Diary products
  'd301': 'assets/images/exe-diary1.jpg',
  'd302': 'assets/images/exe-diary2.jpg',
  'd303': 'assets/images/exe-diary3.jpg',
  'd304': 'assets/images/exe-diary4.jpg',
  'd201': 'assets/images/pers1.jpg',
  'd202': 'assets/images/pers2.jpg',
  'd203': 'assets/images/pers3.jpg',
  'd204': 'assets/images/pers4.jpg',
  'd101': 'assets/images/poc1.jpg',
  'd102': 'assets/images/poc2.jpg',
  'd103': 'assets/images/poc3.jpg',
  'd104': 'assets/images/poc4.jpg',
  'd401': 'assets/images/des1.jpg',
  'd402': 'assets/images/des2.jpg',
  'd403': 'assets/images/des3.jpg',
  'd404': 'assets/images/des4.jpg',
  // Pen products
  'pen-001': 'assets/images/multifunction-pen-1.jpg',
  'pen-002': 'assets/images/multifunction-pen-2.jpg',
  'pen-003': 'assets/images/multifunction-pen-3.jpg',
  'pen-004': 'assets/images/multifunction-pen-4.jpg',
};

// Global cart functionality
class CartManager {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem("cart") || "[]");
  }

  // Add item to cart
  addToCart(product) {
    const existingItem = this.cart.find(item => 
      item.id === product.id && item.branding === product.branding
    );

    if (existingItem) {
      existingItem.quantity += product.quantity;
    } else {
      // Add price and image to product data
      product.price = PRODUCT_PRICES[product.id] || 50;
      product.image = PRODUCT_IMAGES[product.id] || 'assets/images/notebooks.jpg';
      this.cart.push(product);
    }

    this.saveCart();
    this.updateCartCount();
    this.showAddedToCartMessage(product);
  }

  // Remove item from cart
  removeFromCart(index) {
    this.cart.splice(index, 1);
    this.saveCart();
    this.updateCartCount();
  }

  // Update quantity
  updateQuantity(index, quantity) {
    if (quantity > 0) {
      this.cart[index].quantity = quantity;
    } else {
      this.removeFromCart(index);
    }
    this.saveCart();
    this.updateCartCount();
  }

  // Save cart to localStorage
  saveCart() {
    localStorage.setItem("cart", JSON.stringify(this.cart));
  }

  // Get cart items
  getCart() {
    return this.cart;
  }

  // Get cart total
  getCartTotal() {
    return this.cart.reduce((total, item) => {
      const price = item.price || PRODUCT_PRICES[item.id] || 50;
      return total + (price * item.quantity);
    }, 0);
  }

  // Get cart item count
  getCartCount() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  // Update cart count in UI
  updateCartCount() {
    const cartCount = this.getCartCount();
    const cartCountElements = document.querySelectorAll('#cart-count, .cart-count');
    
    cartCountElements.forEach(element => {
      element.textContent = cartCount;
      element.style.display = cartCount > 0 ? 'inline-block' : 'none';
    });
  }

  // Show success message when item is added
  showAddedToCartMessage(product) {
    // Create and show a modern toast notification
    const toast = document.createElement('div');
    toast.className = 'cart-toast';
    toast.innerHTML = `
      <div class="toast-content">
        <span class="toast-icon">✅</span>
        <div class="toast-text">
          <strong>${product.name}</strong> added to cart!
        </div>
      </div>
    `;

    // Add styles for the toast
    const style = document.createElement('style');
    style.textContent = `
      .cart-toast {
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(76, 175, 80, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-in 2.5s;
        animation-fill-mode: both;
      }
      
      .toast-content {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      
      .toast-icon {
        font-size: 1.2rem;
      }
      
      .toast-text {
        font-weight: 500;
      }
      
      @keyframes slideInRight {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      @keyframes fadeOut {
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
          transform: translateX(100%);
        }
      }
    `;

    document.head.appendChild(style);
    document.body.appendChild(toast);

    // Remove toast after animation
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3000);
  }
}

// Create global cart manager instance
const cartManager = new CartManager();

// Enhanced product page functionality
function initializeProductPage(productConfig) {
  const qtyInput = document.getElementById('qtyInput');
  const orderBtn = document.getElementById('orderBtn');
  let selectedBranding = null;

  // Quantity controls
  function updateQty(change) {
    let val = parseInt(qtyInput.value || '1', 10);
    val = isNaN(val) ? 1 : val + change;
    if (val < 1) val = 1;
    if (val > 999) val = 999;
    qtyInput.value = val;
  }

  // Make updateQty globally available
  window.updateQty = updateQty;

  // Quantity input validation
  if (qtyInput) {
    qtyInput.addEventListener('input', function() {
      let val = parseInt(qtyInput.value || '1', 10);
      if (isNaN(val) || val < 1) val = 1;
      if (val > 999) val = 999;
      qtyInput.value = val;
    });
  }

  // Branding selection logic
  document.querySelectorAll('.brand-pill').forEach(function(pill) {
    pill.addEventListener('click', function() {
      document.querySelectorAll('.brand-pill').forEach(function(p) {
        p.classList.remove('selected-branding');
      });
      pill.classList.add('selected-branding');
      selectedBranding = pill.textContent.trim();
    });
  });

  // Enhanced Add to Cart functionality
  function addToCart() {
    const qty = parseInt(qtyInput.value, 10) || 1;
    
    // Check if branding is required and selected
    const brandingOptions = document.querySelectorAll('.brand-pill');
    if (brandingOptions.length > 0 && !selectedBranding) {
      showBrandingAlert();
      return;
    }

    // Create product object
    const product = {
      id: productConfig.id,
      name: productConfig.name,
      branding: selectedBranding || 'Standard',
      quantity: qty
    };

    // Add to cart using cart manager
    cartManager.addToCart(product);

    // Update button text temporarily
    const originalText = orderBtn.textContent;
    orderBtn.textContent = 'Added to Cart! ✓';
    orderBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
    
    setTimeout(() => {
      orderBtn.textContent = originalText;
      orderBtn.style.background = '';
    }, 2000);
  }

  // Show branding selection alert
  function showBrandingAlert() {
    const alert = document.createElement('div');
    alert.className = 'branding-alert';
    alert.innerHTML = `
      <div class="alert-content">
        <span class="alert-icon">⚠️</span>
        <span>Please select a branding option!</span>
      </div>
    `;

    // Add styles for the alert
    const style = document.createElement('style');
    style.textContent = `
      .branding-alert {
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(255, 152, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-in 2.5s;
        animation-fill-mode: both;
      }
      
      .alert-content {
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
      }
    `;

    document.head.appendChild(style);
    document.body.appendChild(alert);

    // Highlight branding options
    document.querySelectorAll('.brand-pill').forEach(pill => {
      pill.style.animation = 'pulse 0.5s ease-in-out 3';
      pill.style.animationDelay = Math.random() * 0.3 + 's';
    });

    // Add pulse animation
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
    `;
    document.head.appendChild(pulseStyle);

    // Remove alert after animation
    setTimeout(() => {
      if (alert.parentNode) {
        alert.parentNode.removeChild(alert);
      }
    }, 3000);
  }

  // Attach add to cart function to button
  if (orderBtn) {
    orderBtn.onclick = addToCart;
    // Update button text
    orderBtn.textContent = 'Add to Cart';
  }

  // Make addToCart globally available for compatibility
  window.addToCart = addToCart;
  window.placeOrder = addToCart; // For backward compatibility

  // Update cart count on page load
  cartManager.updateCartCount();
}

// Auto-initialize if DOM is already loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    cartManager.updateCartCount();
  });
} else {
  cartManager.updateCartCount();
}
