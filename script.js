const products = [
  {id:1,name:'Anillo Aurora',category:'Anillos',price:1290,image:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85',badge:'Favorito'},
  {id:2,name:'Collar Esencia',category:'Collares',price:1590,image:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85',badge:'Nuevo'},
  {id:3,name:'Aretes Destello',category:'Aretes',price:890,image:'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85',badge:''},
  {id:4,name:'Pulsera Vínculo',category:'Pulseras',price:1190,image:'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=85',badge:''},
  {id:5,name:'Anillo Promesa',category:'Anillos',price:1790,image:'https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=800&q=85',badge:'Edición especial'},
  {id:6,name:'Collar Constelación',category:'Collares',price:1450,image:'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=85',badge:''},
  {id:7,name:'Set Armonía',category:'Sets',price:2290,image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85',badge:'Set'},
  {id:8,name:'Aretes Luz',category:'Aretes',price:990,image:'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85',badge:''}
];
let activeFilter = 'Todos';
let cart = [];
let favorites = new Set();
const money = value => new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(value);
const grid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');

function visibleProducts(){
  const term = (searchInput?.value || '').trim().toLocaleLowerCase('es-MX');
  let result = products.filter(p => (activeFilter === 'Todos' || p.category === activeFilter) && `${p.name} ${p.category}`.toLocaleLowerCase('es-MX').includes(term));
  if(sortSelect?.value === 'low') result.sort((a,b)=>a.price-b.price);
  if(sortSelect?.value === 'high') result.sort((a,b)=>b.price-a.price);
  return result;
}
function renderProducts(){
  const list = visibleProducts();
  if(!list.length){grid.innerHTML='<p class="empty-cart">No encontramos piezas con esa búsqueda.</p>';return;}
  grid.innerHTML = list.map(p=>`<article class="product-card">
    <div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">${p.badge?`<span class="product-badge">${p.badge}</span>`:''}
    <button class="favorite-button ${favorites.has(p.id)?'selected':''}" data-favorite="${p.id}" aria-label="${favorites.has(p.id)?'Quitar de':'Agregar a'} favoritos">${favorites.has(p.id)?'♥':'♡'}</button>
    <button class="quick-add" data-add="${p.id}">Añadir a la bolsa +</button></div>
    <div class="product-info"><p class="product-type">${p.category}</p><h3 class="product-name">${p.name}</h3><p class="product-price">${money(p.price)} MXN</p></div>
  </article>`).join('');
}
function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove('show'),2400)}
function addToCart(id){const found=cart.find(item=>item.id===id);if(found)found.quantity++;else cart.push({id,quantity:1});renderCart();showToast(`${products.find(p=>p.id===id).name} se añadió a tu bolsa.`)}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.quantity,0);
  document.getElementById('cart-count').textContent=count;
  const items=document.getElementById('cart-items');
  if(!cart.length){items.innerHTML='<p class="empty-cart">Tu bolsa está esperando una pieza especial.</p>';}
  else items.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<article class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${money(p.price)} MXN</p><div class="quantity-controls"><button data-quantity="${p.id}" data-change="-1" aria-label="Reducir cantidad">−</button><span>${item.quantity}</span><button data-quantity="${p.id}" data-change="1" aria-label="Aumentar cantidad">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Eliminar ${p.name}">×</button></article>`}).join('');
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.quantity,0);
  document.getElementById('cart-total').textContent=money(total)+' MXN';
}
function openCart(){document.getElementById('cart-drawer').classList.add('open');document.getElementById('drawer-backdrop').classList.add('open');document.getElementById('cart-drawer').setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeCart(){document.getElementById('cart-drawer').classList.remove('open');document.getElementById('drawer-backdrop').classList.remove('open');document.getElementById('cart-drawer').setAttribute('aria-hidden','true');document.body.style.overflow=''}

document.addEventListener('click',event=>{
  const add=event.target.closest('[data-add]');if(add){addToCart(Number(add.dataset.add));return;}
  const favorite=event.target.closest('[data-favorite]');if(favorite){const id=Number(favorite.dataset.favorite);favorites.has(id)?favorites.delete(id):favorites.add(id);renderProducts();return;}
  const filter=event.target.closest('[data-filter]');if(filter){activeFilter=filter.dataset.filter;document.querySelectorAll('.filter-button').forEach(b=>b.classList.toggle('active',b===filter));renderProducts();return;}
  const categoryLink=event.target.closest('[data-category-link]');if(categoryLink){activeFilter=categoryLink.dataset.categoryLink;document.querySelectorAll('.filter-button').forEach(b=>b.classList.toggle('active',b.dataset.filter===activeFilter));renderProducts();}
  const quantity=event.target.closest('[data-quantity]');if(quantity){const id=Number(quantity.dataset.quantity),item=cart.find(x=>x.id===id);if(item){item.quantity+=Number(quantity.dataset.change);if(item.quantity<=0)cart=cart.filter(x=>x.id!==id);renderCart();}return;}
  const remove=event.target.closest('[data-remove]');if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));renderCart();return;}
});
searchInput.addEventListener('input',renderProducts);sortSelect.addEventListener('change',renderProducts);
document.getElementById('search-toggle').addEventListener('click',()=>{const panel=document.getElementById('search-panel');panel.hidden=!panel.hidden;if(!panel.hidden)searchInput.focus()});
document.getElementById('cart-toggle').addEventListener('click',openCart);document.getElementById('cart-close').addEventListener('click',closeCart);document.getElementById('drawer-backdrop').addEventListener('click',closeCart);
document.getElementById('checkout-button').addEventListener('click',()=>showToast('La pasarela de pago debe configurarse antes de recibir pedidos.'));
document.querySelector('.menu-toggle').addEventListener('click',()=>{const nav=document.getElementById('main-nav');const open=nav.classList.toggle('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded',String(open))});
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>{document.getElementById('main-nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false')}));
document.getElementById('newsletter-form').addEventListener('submit',event=>{event.preventDefault();document.getElementById('newsletter-message').textContent='¡Gracias por tu interés! La suscripción aún no está conectada a una lista de correo.';event.target.reset()});
document.getElementById('year').textContent=new Date().getFullYear();
renderProducts();renderCart();
