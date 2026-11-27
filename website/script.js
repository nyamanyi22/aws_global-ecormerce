const products = [
  {id:1,name:"Studio Wireless Headphones",category:"Tech",price:59,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",tag:"BESTSELLER"},
  {id:2,name:"Everyday Ceramic Vase",category:"Home",price:28,image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85",tag:"NEW"},
  {id:3,name:"Minimal Crossbody Bag",category:"Accessories",price:42,image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=85",tag:"POPULAR"},
  {id:4,name:"Portable Bluetooth Speaker",category:"Tech",price:46,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",tag:""},
  {id:5,name:"Soft Cotton Throw",category:"Home",price:35,image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85",tag:""},
  {id:6,name:"Classic Everyday Watch",category:"Accessories",price:74,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",tag:"LIMITED"},
  {id:7,name:"Desk Lamp in Sage",category:"Home",price:39,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",tag:""},
  {id:8,name:"Compact Digital Camera",category:"Tech",price:89,image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",tag:""}
];
// Product images are loaded from Unsplash. Replace these URLs with local assets if you want an offline demo.
let activeCategory = "All";
let cart = [];
const $ = (selector) => document.querySelector(selector);
const money = (amount) => `$${amount.toFixed(2)}`;

function renderProducts() {
  const query = $("#searchInput").value.trim().toLowerCase();
  let visible = products.filter(p => (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)));
  const sort = $("#sortSelect").value;
  if (sort === "low") visible.sort((a,b) => a.price-b.price);
  if (sort === "high") visible.sort((a,b) => b.price-a.price);
  $("#productGrid").innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#e6eadf,#c9d4c0)'">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button>
      </div>
      <div class="product-meta"><div><h3 class="product-name">${p.name}</h3><p class="product-category">${p.category}</p></div><span class="product-price">${money(p.price)}</span></div>
    </article>`).join("");
  $("#emptyState").hidden = visible.length !== 0;
}
function addToCart(id) {
  const item = cart.find(p => p.id === id);
  if (item) item.quantity++;
  else cart.push({...products.find(p => p.id === id),quantity:1});
  renderCart();
  showToast("Added to your bag");
}
function changeQuantity(id, delta) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(p => p.id !== id);
  renderCart();
}
function removeFromCart(id) { cart = cart.filter(p => p.id !== id); renderCart(); }
function renderCart() {
  const count = cart.reduce((sum,p) => sum+p.quantity,0);
  const total = cart.reduce((sum,p) => sum+p.price*p.quantity,0);
  $("#cartCount").textContent = count;
  $("#drawerCount").textContent = `(${count})`;
  $("#cartItems").innerHTML = cart.map(p => `
    <div class="cart-line">
      <img class="cart-thumb" src="${p.image}" alt="">
      <div><h3>${p.name}</h3><p>${money(p.price)}</p>
        <div class="quantity-control"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${p.quantity}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div>
        <button class="remove-item" data-remove="${p.id}">Remove</button>
      </div><strong class="line-price">${money(p.price*p.quantity)}</strong>
    </div>`).join("");
  $("#cartEmpty").style.display = count ? "none" : "block";
  $("#cartFooter").hidden = count === 0;
  $("#cartSubtotal").textContent = money(total);
}
function openCart() { document.body.classList.add("cart-open"); $("#cartDrawer").setAttribute("aria-hidden","false"); }
function closeCart() { document.body.classList.remove("cart-open"); $("#cartDrawer").setAttribute("aria-hidden","true"); }
let toastTimer;
function showToast(message) { $("#toast").textContent = message; $("#toast").classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => $("#toast").classList.remove("show"),2200); }

$("#productGrid").addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
$("#cartItems").addEventListener("click", e => {
  const qty = e.target.closest("[data-qty]");
  const remove = e.target.closest("[data-remove]");
  if (qty) changeQuantity(Number(qty.dataset.qty),Number(qty.dataset.delta));
  if (remove) removeFromCart(Number(remove.dataset.remove));
});
$("#filterList").addEventListener("click", e => {
  const button = e.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active",chip === button));
  renderProducts();
});
$("#searchInput").addEventListener("input",renderProducts);
$("#sortSelect").addEventListener("change",renderProducts);
$("#cartToggle").addEventListener("click",openCart);
$("#cartClose").addEventListener("click",closeCart);
$("#drawerBackdrop").addEventListener("click",closeCart);
$("#continueShopping").addEventListener("click",closeCart);
$("#menuToggle").addEventListener("click",() => $(".main-nav").classList.toggle("open"));
$(".main-nav").addEventListener("click",e => {if(e.target.tagName === "A") $(".main-nav").classList.remove("open");});
$("#checkoutButton").addEventListener("click",() => showToast("Checkout is disabled in this demonstration."));
$("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
