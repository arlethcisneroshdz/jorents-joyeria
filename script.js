
const products = [
  {id:1,name:'Anillo Aurora',category:'Anillos',price:399,image:'rings-01.webp',badge:'Favorito'},
  {id:2,name:'Anillo Promesa',category:'Anillos',price:549,image:'rings-02.webp',badge:''},
  {id:3,name:'Anillo Brisa',category:'Anillos',price:299,image:'rings-03.webp',badge:'Nuevo'},
  {id:4,name:'Anillo Celeste',category:'Anillos',price:450,image:'rings-04.webp',badge:''},
  {id:5,name:'Anillo Destello',category:'Anillos',price:250,image:'rings-05.webp',badge:''},
  {id:6,name:'Anillo Infinito',category:'Anillos',price:599,image:'rings-06.webp',badge:''},
  {id:7,name:'Anillo Serena',category:'Anillos',price:349,image:'rings-07.webp',badge:''},
  {id:8,name:'Anillo Alba',category:'Anillos',price:499,image:'rings-08.webp',badge:'Edición especial'},

  {id:9,name:'Collar Esencia',category:'Collares',price:499,image:'necklaces-01.webp',badge:'Nuevo'},
  {id:10,name:'Collar Constelación',category:'Collares',price:599,image:'necklaces-02.webp',badge:''},
  {id:11,name:'Collar Luna',category:'Collares',price:399,image:'necklaces-03.webp',badge:''},
  {id:12,name:'Collar Vínculo',category:'Collares',price:550,image:'necklaces-04.webp',badge:''},
  {id:13,name:'Collar Gota de Luz',category:'Collares',price:299,image:'necklaces-05.webp',badge:''},
  {id:14,name:'Collar Aura',category:'Collares',price:450,image:'necklaces-06.webp',badge:''},
  {id:15,name:'Collar Horizonte',category:'Collares',price:600,image:'necklaces-07.webp',badge:''},
  {id:16,name:'Collar Flor de Sol',category:'Collares',price:350,image:'necklaces-08.webp',badge:''},
  {id:17,name:'Collar Mini Corazón',category:'Collares',price:250,image:'necklaces-09.webp',badge:''},

  {id:18,name:'Pulsera Vínculo',category:'Pulseras',price:399,image:'bracelets-01.webp',badge:''},
  {id:19,name:'Pulsera Destino',category:'Pulseras',price:499,image:'bracelets-02.webp',badge:''},
  {id:20,name:'Pulsera Esencial',category:'Pulseras',price:250,image:'bracelets-03.webp',badge:''},
  {id:21,name:'Pulsera Brillo',category:'Pulseras',price:350,image:'bracelets-04.webp',badge:''},
  {id:22,name:'Pulsera Nudo',category:'Pulseras',price:450,image:'bracelets-05.webp',badge:''},
  {id:23,name:'Pulsera Amatista',category:'Pulseras',price:599,image:'bracelets-06.webp',badge:''},
  {id:24,name:'Pulsera Serena',category:'Pulseras',price:299,image:'bracelets-07.webp',badge:''},
  {id:25,name:'Pulsera Solsticio',category:'Pulseras',price:550,image:'bracelets-08.webp',badge:''},

  {id:26,name:'Aretes Destello',category:'Aretes',price:399,image:'earrings-01.webp',badge:'Favorito'},
  {id:27,name:'Aretes Luz',category:'Aretes',price:299,image:'earrings-02.webp',badge:''},
  {id:28,name:'Aretes Perla',category:'Aretes',price:550,image:'earrings-03.webp',badge:''},
  {id:29,name:'Aretes Mini Aro',category:'Aretes',price:250,image:'earrings-04.webp',badge:''},
  {id:30,name:'Aretes Flor',category:'Aretes',price:450,image:'earrings-05.webp',badge:''},
  {id:31,name:'Aretes Aurora',category:'Aretes',price:599,image:'earrings-06.webp',badge:''},
  {id:32,name:'Aretes Gota',category:'Aretes',price:350,image:'earrings-07.webp',badge:''},
  {id:33,name:'Aretes Estrella',category:'Aretes',price:499,image:'earrings-08.webp',badge:''},

  {id:34,name:'Set Armonía',category:'Sets',price:899,image:'sets-01.webp',badge:'Set'},
  {id:35,name:'Set Aurora',category:'Sets',price:1099,image:'sets-02.webp',badge:'Set'},
  {id:36,name:'Set Esencia',category:'Sets',price:799,image:'sets-03.webp',badge:'Set'},
  {id:37,name:'Set Destello',category:'Sets',price:599,image:'sets-04.webp',badge:'Set'},
  {id:38,name:'Set Constelación',category:'Sets',price:1200,image:'sets-05.webp',badge:'Edición especial'},
  {id:39,name:'Set Serena',category:'Sets',price:950,image:'sets-06.webp',badge:'Set'},
  {id:40,name:'Set Regalo Especial',category:'Sets',price:699,image:'sets-07.webp',badge:'Set'},

  {id:41,name:'Calendario de Adviento JORENTS',category:'Edición especial',price:2000,image:'calendario-adviento.webp',badge:'Edición navideña'}
];

let activeFilter = 'Todos';
let cart = [];
let favorites = new Set();

const money = value =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0
  }).format(value);

const grid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');

function visibleProducts() {
  const term = (searchInput?.value || '').trim().toLocaleLowerCase('es-MX');

  let result = products.filter(p =>
    (activeFilter === 'Todos' || p.category === activeFilter) &&
    `${p.name} ${p.category}`.toLocaleLowerCase('es-MX').includes(term)
  );

  if (sortSelect?.value === 'low') {
    result.sort((a, b) => a.price - b.price);
  }

  if (sortSelect?.value === 'high') {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
}

// CATÁLOGO: botón de compra debajo de la información del producto.
function renderProducts() {
  const list = visibleProducts();

  if (!list.length) {
    grid.innerHTML =
      '<p class="empty-cart">No encontramos piezas con esa búsqueda.</p>';
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="product-card">

      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${p.image}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='jorents-logo.webp'"
        >

        ${p.badge
          ? `<span class="product-badge">${p.badge}</span>`
          : ''
        }

        <button
          type="button"
          class="favorite-button ${favorites.has(p.id) ? 'selected' : ''}"
          data-favorite="${p.id}"
          aria-label="${favorites.has(p.id) ? 'Quitar de' : 'Agregar a'} favoritos"
        >${favorites.has(p.id) ? '♥' : '♡'}</button>
      </div>

      <div class="product-info">
        <p class="product-type">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">${money(p.price)} MXN</p>

        ${['Anillos', 'Pulseras'].includes(p.category) ? `
          <label class="size-picker">
            ${p.category === 'Anillos'
              ? 'Talla de anillo'
              : 'Talla de pulsera'
            }

            <select data-size-for="${p.id}" required>
              <option value="">Elegir talla</option>

              ${(p.category === 'Anillos'
                ? ['5', '6', '7', '8', '9']
                : ['S · 15 cm', 'M · 17 cm', 'L · 19 cm']
              ).map(size => `
                <option value="${size}">${size}</option>
              `).join('')}
            </select>
          </label>
        ` : ''}

        <button
          type="button"
          class="quick-add"
          data-add="${p.id}"
        >Añadir a la bolsa +</button>

      </div>
    </article>
  `).join('');
}

function showToast(message) {
  const toast = document.getElementById('toast');

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function addToCart(id, size = '') {
  const product = products.find(p => p.id === id);

  if (!product) return;

  const found = cart.find(item =>
    item.id === id && item.size === size
  );

  if (found) {
    found.quantity++;
  } else {
    cart.push({
      id,
      quantity: 1,
      size
    });
  }

  renderCart();

  showToast(
    `${product.name}${size ? ` · Talla ${size}` : ''} se añadió a tu bolsa.`
  );
}

function renderCart() {
  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  document.getElementById('cart-count').textContent = count;

  const items = document.getElementById('cart-items');

  if (!cart.length) {
    items.innerHTML =
      '<p class="empty-cart">Tu bolsa está esperando una pieza especial.</p>';
  } else {
    items.innerHTML = cart.map((item, index) => {
      const p = products.find(x => x.id === item.id);

      return `
        <article class="cart-item">
          <img src="${p.image}" alt="${p.name}">

          <div>
            <h3>${p.name}</h3>
            <p>
              ${money(p.price)} MXN
              ${item.size ? ` · Talla ${item.size}` : ''}
            </p>

            <div class="quantity-controls">
              <button
                data-quantity-index="${index}"
                data-change="-1"
                aria-label="Reducir cantidad"
              >−</button>

              <span>${item.quantity}</span>

              <button
                data-quantity-index="${index}"
                data-change="1"
                aria-label="Aumentar cantidad"
              >+</button>
            </div>
          </div>

          <button
            class="remove-item"
            data-remove-index="${index}"
            aria-label="Eliminar ${p.name}"
          >×</button>
        </article>
      `;
    }).join('');
  }

  const total = totalCart();

  document.getElementById('cart-total').textContent =
    money(total) + ' MXN';
}

function totalCart() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);

    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function openCart() {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('drawer-backdrop').classList.add('open');

  document.getElementById('cart-drawer').setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('drawer-backdrop').classList.remove('open');

  document.getElementById('cart-drawer').setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';
}

function openCheckout() {
  if (!cart.length) {
    showToast('Agrega una joya a tu bolsa antes de continuar.');
    return;
  }

  document.getElementById('checkout-total').textContent =
    money(totalCart()) + ' MXN';

  document.getElementById('checkout-overlay').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  document.getElementById('checkout-overlay').hidden = true;
  document.body.style.overflow = '';
}

function dismissWelcome() {
  document.getElementById('welcome-overlay').classList.add('welcome-hidden');
  document.body.classList.remove('welcome-open');
}

// ACCESO Y CUENTA: demostración, sin guardar credenciales en un servidor.
const welcome = document.getElementById('welcome-overlay');

document.body.classList.add('welcome-open');

document.getElementById('continue-guest').addEventListener('click', () => {
  dismissWelcome();
  showToast('Puedes explorar JORENTS como invitado.');
});

document.querySelectorAll('.welcome-dismiss').forEach(button => {
  button.addEventListener('click', dismissWelcome);
});

document.getElementById('account-toggle').addEventListener('click', () => {
  welcome.classList.remove('welcome-hidden');
  document.body.classList.add('welcome-open');
});

document.getElementById('account-form').addEventListener('submit', event => {
  event.preventDefault();

  const email = document.getElementById('account-email').value;

  dismissWelcome();

  showToast(
    `Demostración: no se creó cuenta ni se inició sesión con ${email}.`
  );

  event.target.reset();
});

document.getElementById('create-account').addEventListener('click', () => {
  const form = document.getElementById('account-form');
  const password = document.getElementById('account-password');
  const email = document.getElementById('account-email');

  if (
    !email.value ||
    !email.checkValidity() ||
    !password.value ||
    password.value.length < 4
  ) {
    showToast(
      'Completa un correo válido y una contraseña de demostración de 4 caracteres.'
    );
    return;
  }

  dismissWelcome();

  showToast('Demo: el registro no se almacena ni se envía.');

  form.reset();
});

// EVENTOS DEL CATÁLOGO, FAVORITOS Y CARRITO.
document.addEventListener('click', event => {
  const add = event.target.closest('[data-add]');

  if (add) {
    const id = Number(add.dataset.add);
    const product = products.find(p => p.id === id);

    if (!product) return;

    const sizeSelect = grid.querySelector(`[data-size-for="${id}"]`);
    let size = '';

    if (sizeSelect) {
      size = sizeSelect.value;

      if (!size) {
        sizeSelect.focus();

        showToast('Selecciona una talla antes de añadir esta pieza.');

        return;
      }
    }

    addToCart(id, size);

    return;
  }

  const favorite = event.target.closest('[data-favorite]');

  if (favorite) {
    const id = Number(favorite.dataset.favorite);

    if (favorites.has(id)) {
      favorites.delete(id);
    } else {
      favorites.add(id);
    }

    renderProducts();

    return;
  }

  const filter = event.target.closest('[data-filter]');

  if (filter) {
    activeFilter = filter.dataset.filter;

    document.querySelectorAll('.filter-button').forEach(button => {
      button.classList.toggle('active', button === filter);
    });

    renderProducts();

    return;
  }

  const categoryLink = event.target.closest('[data-category-link]');

  if (categoryLink) {
    activeFilter = categoryLink.dataset.categoryLink;

    document.querySelectorAll('.filter-button').forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.filter === activeFilter
      );
    });

    renderProducts();

    return;
  }

  const quantity = event.target.closest('[data-quantity-index]');

  if (quantity) {
    const index = Number(quantity.dataset.quantityIndex);
    const item = cart[index];

    if (item) {
      item.quantity += Number(quantity.dataset.change);

      if (item.quantity <= 0) {
        cart.splice(index, 1);
      }

      renderCart();
    }

    return;
  }

  const remove = event.target.closest('[data-remove-index]');

  if (remove) {
    cart.splice(Number(remove.dataset.removeIndex), 1);
    renderCart();

    return;
  }
});

// BUSCADOR Y ORDENAMIENTO.
searchInput.addEventListener('input', renderProducts);
sortSelect.addEventListener('change', renderProducts);

document.getElementById('search-toggle').addEventListener('click', () => {
  const panel = document.getElementById('search-panel');

  panel.hidden = !panel.hidden;

  if (!panel.hidden) {
    searchInput.focus();
  }
});

// APERTURA Y CIERRE DEL CARRITO.
document.getElementById('cart-toggle').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);

document.getElementById('drawer-backdrop').addEventListener('click', closeCart);

// PROCESO DE COMPRA DE DEMOSTRACIÓN.
document.getElementById('checkout-button').addEventListener('click', openCheckout);

document.getElementById('checkout-close').addEventListener('click', closeCheckout);

document.getElementById('checkout-overlay').addEventListener('click', event => {
  if (event.target.id === 'checkout-overlay') {
    closeCheckout();
  }
});

document.getElementById('checkout-form').addEventListener('submit', event => {
  event.preventDefault();

  const orderId =
    'JR-' + Math.random().toString(36).slice(2, 7).toUpperCase();

  closeCheckout();
  closeCart();

  showToast(
    `Pedido de demostración ${orderId}: no se realizó ningún cobro.`
  );

  cart = [];

  renderCart();

  event.target.reset();
});

// MENÚ RESPONSIVO.
document.querySelector('.menu-toggle').addEventListener('click', () => {
  const nav = document.getElementById('main-nav');
  const open = nav.classList.toggle('open');

  document.querySelector('.menu-toggle').setAttribute(
    'aria-expanded',
    String(open)
  );
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('main-nav').classList.remove('open');

    document.querySelector('.menu-toggle').setAttribute(
      'aria-expanded',
      'false'
    );
  });
});

// SUSCRIPCIÓN DEMOSTRATIVA AL BOLETÍN.
document.getElementById('newsletter-form').addEventListener('submit', event => {
  event.preventDefault();

  document.getElementById('newsletter-message').textContent =
    '¡Gracias por tu interés! La suscripción aún no está conectada a una lista de correo.';

  event.target.reset();
});

// AÑO DEL PIE DE PÁGINA E INICIALIZACIÓN.
document.getElementById('year').textContent = new Date().getFullYear();

renderProducts();
renderCart();
