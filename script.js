// ==========================================
// JAJ Plans - House Construction Plans Store
// ==========================================

// Cart state
let cart = [];

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartFooter = document.getElementById('cartFooter');
const plansGrid = document.getElementById('plansGrid');
const contactForm = document.getElementById('contactForm');

// ==========================================
// NAVBAR
// ==========================================

// Scroll effect
window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Active link highlight
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', function () {
  const scrollY = window.scrollY + 100;
  sections.forEach(function (section) {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector('.nav-link[href="#' + id + '"]');
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll('.nav-link').forEach(function (l) {
          l.classList.remove('active');
        });
        link.classList.add('active');
      }
    }
  });
});

// Mobile menu
hamburger.addEventListener('click', function () {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// ==========================================
// FILTERS
// ==========================================

const filterBtns = document.querySelectorAll('.filter-btn');
const planCards = document.querySelectorAll('.plan-card');
const categoryCards = document.querySelectorAll('.category-card');

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    var filter = this.getAttribute('data-filter');
    applyFilter(filter);

    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    this.classList.add('active');
  });
});

categoryCards.forEach(function (card) {
  card.addEventListener('click', function () {
    var category = this.getAttribute('data-category');
    applyFilter(category);

    // Update filter buttons
    filterBtns.forEach(function (b) {
      b.classList.remove('active');
      if (b.getAttribute('data-filter') === category) {
        b.classList.add('active');
      }
    });

    // Scroll to catalogue
    document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' });
  });
});

function applyFilter(filter) {
  planCards.forEach(function (card) {
    if (filter === 'all' || card.getAttribute('data-category') === filter) {
      card.classList.remove('hidden');
      card.style.animation = 'fadeInUp 0.4s ease forwards';
    } else {
      card.classList.add('hidden');
    }
  });
}

// ==========================================
// CART
// ==========================================

function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function addToCart(name, price) {
  // Check if already in cart
  var existing = cart.find(function (item) { return item.name === name; });
  if (existing) {
    showNotification(name + ' est deja dans votre panier', 'info');
    openCart();
    return;
  }

  cart.push({ name: name, price: price, id: Date.now() });
  updateCartUI();
  showNotification(name + ' ajoute au panier !', 'success');
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(function (item) { return item.id !== id; });
  updateCartUI();
}

function updateCartUI() {
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Votre panier est vide</p>';
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';

  var html = '';
  var total = 0;

  cart.forEach(function (item) {
    total += item.price;
    html += '<div class="cart-item">' +
      '<div class="cart-item-info">' +
      '<h4>' + item.name + '</h4>' +
      '<span>' + formatPrice(item.price) + ' FCFA</span>' +
      '</div>' +
      '<button class="cart-item-remove" onclick="removeFromCart(' + item.id + ')">' +
      '<i class="fas fa-trash"></i>' +
      '</button>' +
      '</div>';
  });

  cartItems.innerHTML = html;
  cartTotal.textContent = formatPrice(total) + ' FCFA';

  // Update WhatsApp link with cart details
  var waLink = cartFooter.querySelector('.btn-whatsapp');
  if (waLink) {
    var message = 'Bonjour ! Je souhaite commander les plans suivants :\n\n';
    cart.forEach(function (item) {
      message += '- ' + item.name + ' : ' + formatPrice(item.price) + ' FCFA\n';
    });
    message += '\nTotal : ' + formatPrice(total) + ' FCFA\n\nMerci !';
    waLink.href = 'https://wa.me/221770000000?text=' + encodeURIComponent(message);
  }
}

function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// ==========================================
// NOTIFICATIONS
// ==========================================

function showNotification(message, type) {
  // Remove existing notifications
  var existing = document.querySelector('.notification');
  if (existing) existing.remove();

  var notification = document.createElement('div');
  notification.className = 'notification notification-' + (type || 'success');
  notification.innerHTML = '<i class="fas fa-' + (type === 'success' ? 'check-circle' : 'info-circle') + '"></i> ' + message;

  // Style the notification
  notification.style.cssText = 'position:fixed;top:90px;right:20px;z-index:3000;' +
    'padding:14px 24px;border-radius:10px;font-size:0.9rem;font-weight:500;' +
    'display:flex;align-items:center;gap:10px;animation:fadeInUp 0.3s ease;' +
    'box-shadow:0 5px 20px rgba(0,0,0,0.15);font-family:Poppins,sans-serif;' +
    (type === 'success'
      ? 'background:#10b981;color:#fff;'
      : 'background:#3b82f6;color:#fff;');

  document.body.appendChild(notification);

  setTimeout(function () {
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(-10px)';
    notification.style.transition = 'all 0.3s ease';
    setTimeout(function () { notification.remove(); }, 300);
  }, 2500);
}

// ==========================================
// CONTACT FORM
// ==========================================

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  showNotification('Message envoye avec succes ! Nous vous repondrons rapidement.', 'success');
  this.reset();
});

// ==========================================
// SCROLL ANIMATIONS (Intersection Observer)
// ==========================================

var observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.service-card, .step, .testimonial-card, .category-card').forEach(function (el) {
  el.style.opacity = '0';
  observer.observe(el);
});
