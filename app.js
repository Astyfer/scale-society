const grid=document.getElementById('productGrid');
const cart=new Map();
const money=n=>'₹'+n.toLocaleString('en-IN');
function renderProducts(category='All'){
  grid.innerHTML=PRODUCTS.filter(p=>category==='All'||p.category===category).map(p=>`<article class="product"><div class="product-art">${p.emoji}</div><p class="category">${p.category.toUpperCase()}</p><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add" data-id="${p.id}">ADD +</button></div></article>`).join('');
}
function renderCart(){
  const entries=[...cart.entries()].map(([id,qty])=>({product:PRODUCTS.find(p=>p.id===id),qty}));
  document.getElementById('cartCount').textContent=entries.reduce((s,x)=>s+x.qty,0);
  document.getElementById('cartItems').innerHTML=entries.length?entries.map(({product:p,qty})=>`<div class="cart-row"><span>${p.name}<br><small>${money(p.price)} × ${qty}</small></span><span>${money(p.price*qty)} <button data-remove="${p.id}" aria-label="Remove ${p.name}">✕</button></span></div>`).join(''):'<p class="empty">Your garage is looking a little empty.</p>';
  document.getElementById('subtotal').textContent=money(entries.reduce((s,x)=>s+x.product.price*x.qty,0));
}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;const id=Number(b.dataset.id);cart.set(id,(cart.get(id)||0)+1);renderCart();b.textContent='ADDED ✓';setTimeout(()=>b.textContent='ADD +',700)});
document.getElementById('cartItems').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(!b)return;cart.delete(Number(b.dataset.remove));renderCart()});
document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===b));renderProducts(b.dataset.category)});
const drawer=document.getElementById('drawer'),shade=document.getElementById('shade');
function toggleCart(open){drawer.classList.toggle('open',open);shade.classList.toggle('open',open)}
document.getElementById('cartToggle').onclick=()=>toggleCart(true);document.getElementById('cartClose').onclick=()=>toggleCart(false);shade.onclick=()=>toggleCart(false);
document.getElementById('checkout').onclick=()=>alert('Checkout preview only. Connect a payment gateway and secure order backend before accepting real orders.');
document.getElementById('year').textContent=new Date().getFullYear();renderProducts();renderCart();
