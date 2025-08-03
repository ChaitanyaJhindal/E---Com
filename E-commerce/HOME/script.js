document.addEventListener('DOMContentLoaded', () => {
  // === LOGIN CHECK & PROFILE DISPLAY ===
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('username');
  const email = localStorage.getItem('useremail');
  const loginLink = document.querySelector('.login-link');
  const dropdown = document.getElementById('profileDropdown');
  const profileAvatar = document.getElementById('profileAvatar');
  const dropdownAvatar = document.getElementById('dropdownAvatar');
  const profileName = document.getElementById('profileName');
  const profileEmail = document.getElementById('profileEmail');
  const profileToggleBtn = document.getElementById('profileToggleBtn');

  // Show/hide login or profile
  if (token && name) {
    if (loginLink) loginLink.style.display = 'none';
    if (dropdown) dropdown.style.display = 'inline-block';
    if (profileAvatar) {
      profileAvatar.textContent = name[0]?.toUpperCase() || '?';
      profileAvatar.className = 'profile-avatar';
      profileAvatar.removeAttribute('style');
    }
    if (dropdownAvatar) {
      dropdownAvatar.textContent = name[0]?.toUpperCase() || '?';
      dropdownAvatar.className = 'avatar-big';
      dropdownAvatar.removeAttribute('style');
    }
    if (profileName) profileName.textContent = name.toUpperCase();
    if (profileEmail) profileEmail.textContent = email || "";
    
    // Check admin privileges
    checkAdminPrivileges(email);
  } else {
    if (dropdown) dropdown.style.display = 'none';
    if (loginLink) loginLink.style.display = 'flex';
  }

  // Check admin privileges function
  async function checkAdminPrivileges(userEmail) {
    try {
      const response = await fetch(`http://localhost:3000/api/check-admin?email=${encodeURIComponent(userEmail)}`);
      if (response.ok) {
        const result = await response.json();
        const adminPanelLink = document.getElementById('adminPanelLink');
        
        if (result.isAdmin && adminPanelLink) {
          adminPanelLink.style.display = 'block';
          console.log('✅ Admin privileges confirmed - Admin panel accessible');
        } else {
          console.log('ℹ️ Regular user - Admin panel hidden');
        }
      }
    } catch (error) {
      console.error('❌ Error checking admin privileges:', error);
    }
  }

  // Dropdown toggle logic
  if (profileToggleBtn && dropdown) {
    profileToggleBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      dropdown.classList.toggle('open');
      if (profileAvatar) {
        profileAvatar.className = 'profile-avatar';
        profileAvatar.removeAttribute('style');
      }
    });
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
        if (profileAvatar) {
          profileAvatar.className = 'profile-avatar';
          profileAvatar.removeAttribute('style');
        }
      }
    });
  }

  // Setup all other interactions
  if (typeof setupAllInteractions === "function") {
    setupAllInteractions();
  }
});

// === DROPDOWN TOGGLE (legacy support) ===
function toggleDropdown() {
  const content = document.getElementById('dropdownContent');
  content.style.display = content.style.display === 'block' ? 'none' : 'block';
}

// === LOGOUT FUNCTION ===
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  localStorage.removeItem('useremail');
  window.location.reload();
}

// === COMMON INTERACTION SETUP ===
function setupAllInteractions() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Category card click (optional navigation)
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function () {
      const categoryName = this.querySelector('h3').textContent;
      console.log(`Clicked on category: ${categoryName}`);
    });
  });

  // Dropdown search (category dropdown in hero)
  const searchDropdown = document.querySelector('.search-dropdown');
  if (searchDropdown) {
    searchDropdown.addEventListener('change', function () {
      const selectedCategory = this.value;
      console.log(`Selected category: ${selectedCategory}`);
    });
  }

  // === SEARCH FUNCTIONALITY ===
  const searchInput = document.querySelector('.search-input');
  const searchBtn = document.querySelector('.search-btn');
  const categoryCards = document.querySelectorAll('.category-card');

  // "No results" message
  let noResults = document.getElementById('noResultsMsg');
  if (!noResults) {
    noResults = document.createElement('div');
    noResults.id = 'noResultsMsg';
    noResults.style.textAlign = 'center';
    noResults.style.margin = '2rem 0';
    noResults.style.fontWeight = 'bold';
    noResults.style.color = '#e11d48';
    noResults.style.display = 'none';
    const grid = document.querySelector('.category-grid');
    if (grid) grid.appendChild(noResults);
  }

  // Filter function
  function filterCategories() {
    const query = searchInput.value.trim().toLowerCase();
    let found = false;
    categoryCards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();
      if (
        query === "" ||
        title.includes(query) ||
        desc.includes(query)
      ) {
        card.style.display = "";
        found = true;
      } else {
        card.style.display = "none";
      }
    });
    if (!found && query) {
      noResults.textContent = "No results found.";
      noResults.style.display = "";
    } else {
      noResults.style.display = "none";
    }
  }

  // Search button click & Enter key
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', function(e) {
      e.preventDefault();
      filterCategories();
    });
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        filterCategories();
      }
    });
  }

  // All Location buttons
  document.querySelectorAll('.location-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      alert('Location selection feature would open here');
    });
  });

  // View clients (future logic)
  const viewClientsBtn = document.querySelector('.view-clients-btn');
  if (viewClientsBtn) {
    viewClientsBtn.addEventListener('click', function () {
      alert('Navigating to clients page');
    });
  }

  // Header shadow on scroll
  window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.category-card, .feature-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });

  // Carousel pause on hover
  const track = document.querySelector('.carousel-track');
  if (track) {
    track.addEventListener('mouseenter', () => {
      track.style.animationPlayState = 'paused';
    });
    track.addEventListener('mouseleave', () => {
      track.style.animationPlayState = 'running';
    });
  }

  // Add loading state to all buttons (except search/location buttons)
  document.querySelectorAll('button').forEach(button => {
    // Skip search and location buttons for loading state
    if (
      button.classList.contains('search-btn') ||
      button.classList.contains('location-btn')
    ) return;
    button.addEventListener('click', function () {
      if (!this.disabled) addLoadingState(this);
    });
  });
}

// === Button loading state animation ===
function addLoadingState(button) {
  const originalText = button.textContent;
  button.textContent = 'Loading...';
  button.disabled = true;

  setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
  }, 2000);
}

// === CART COUNT FUNCTIONALITY ===
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElement = document.getElementById('cart-count');
  
  if (cartCountElement) {
    cartCountElement.textContent = cartCount;
    cartCountElement.style.display = cartCount > 0 ? 'inline-block' : 'none';
  }
}

// Update cart count on page load and when storage changes
document.addEventListener('DOMContentLoaded', updateCartCount);
window.addEventListener('storage', updateCartCount);

// Also update cart count periodically in case localStorage is updated from same page
setInterval(updateCartCount, 1000);

// === SCROLL TO TOP FUNCTIONALITY ===
// Create scroll-to-top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.title = 'Scroll to top';
document.body.appendChild(scrollTopBtn);

// Show/hide scroll-to-top button based on scroll position
window.addEventListener('scroll', function() {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

// Scroll to top when button is clicked
scrollTopBtn.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});