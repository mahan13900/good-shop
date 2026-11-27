const products = [
 {id:1,name:"کیبورد مکانیکال RGB مدل Phantom",category:"کیبورد",price:2450000,old:2890000,rating:"۴.۹",badge:"پرفروش",image:"https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=700&q=85"},
 {id:2,name:"ماوس گیمینگ Precision X",category:"ماوس",price:1380000,old:1590000,rating:"۴.۸",badge:"۱۵٪ تخفیف",image:"https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85"},
 {id:3,name:"هدست گیمینگ Surround Pro",category:"هدست",price:3190000,old:0,rating:"۵.۰",badge:"انتخاب گیمرها",image:"https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=700&q=85"},
 {id:4,name:"مانیتور UltraWide 27 اینچ",category:"مانیتور",price:12990000,old:13990000,rating:"۴.۷",badge:"ویژه",image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=85"},
 {id:5,name:"کنترلر بی‌سیم Nova",category:"کنترلر",price:2890000,old:0,rating:"۴.۸",badge:"جدید",image:"https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=700&q=85"},
 {id:6,name:"کیبورد Compact 60% RGB",category:"کیبورد",price:1980000,old:2290000,rating:"۴.۹",badge:"۱۰٪ تخفیف",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85"},
 {id:7,name:"ماوس بی‌سیم LightSpeed",category:"ماوس",price:2150000,old:0,rating:"۴.۶",badge:"محبوب",image:"https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=700&q=85"},
 {id:8,name:"هدست استریو RGB Pulse",category:"هدست",price:2690000,old:2990000,rating:"۴.۸",badge:"۱۰٪ تخفیف",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"}
];
const format = n => new Intl.NumberFormat('fa-IR').format(n);
let activeFilter = "همه", searchTerm = "", cart = JSON.parse(localStorage.getItem("goodshop-cart") || "[]");
const grid = document.getElementById("productGrid");
const empty = document.getElementById("emptyState");
function renderProducts(){
 let list = products.filter(p => (activeFilter==="همه" || p.category===activeFilter) && (p.name.toLowerCase().includes(searchTerm) || p.category.includes(searchTerm)));
 const sort = document.getElementById("sortSelect").value;
 if(sort==="low") list.sort((a,b)=>a.price-b.price);
 if(sort==="high") list.sort((a,b)=>b.price-a.price);
 grid.innerHTML = list.map(p=>`<article class="product-card">
   <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-badge ${p.old?'sale':''}">${p.badge}</span><button class="favorite" data-fav="${p.id}" aria-label="علاقه‌مندی">♡</button></div>
   <div class="product-info"><span class="product-category">${p.category} / GAMING GEAR</span><h3>${p.name}</h3><div class="product-meta"><span>موجود در انبار</span><span class="rating">★ ${p.rating}</span></div>
   <div class="product-buy"><div class="price">${p.old?`<small>${format(p.old)} تومان</small>`:''}<strong>${format(p.price)}</strong><em>تومان</em></div><button class="add-cart" data-add="${p.id}" aria-label="افزودن به سبد خرید">＋</button></div></div></article>`).join("");
 empty.hidden = list.length !== 0;
}
function setFilter(category){
 activeFilter=category;
 document.querySelectorAll(".filter-pill").forEach(b=>b.classList.toggle("selected",b.dataset.filter===category));
 renderProducts();
}
function showToast(message){const t=document.getElementById("toast");document.getElementById("toastText").textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2300)}
function saveCart(){localStorage.setItem("goodshop-cart",JSON.stringify(cart));renderCart()}
function addToCart(id){const p=products.find(x=>x.id===id);const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast(`${p.name} به سبد خرید اضافه شد`)}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 document.getElementById("cartCount").textContent=format(count);document.getElementById("drawerCount").textContent=`(${format(count)})`;document.getElementById("cartTotal").textContent=`${format(total)} تومان`;
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${format(p.price)} تومان</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${format(x.qty)}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove" data-remove="${p.id}">✕</button></div>`}).join(""):`<div class="cart-empty"><span>♧</span><b>سبدت هنوز خالیه!</b><small>یه محصول خفن انتخاب کن و برگرد.</small></div>`;
}
function openDrawer(id){document.getElementById(id).classList.add("open");document.getElementById("drawerBackdrop").classList.add("show");document.body.style.overflow="hidden"}
function closeDrawers(){document.querySelectorAll(".drawer").forEach(d=>d.classList.remove("open"));document.getElementById("drawerBackdrop").classList.remove("show");document.body.style.overflow=""}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add)addToCart(+add.dataset.add);
 const cat=e.target.closest("[data-category]");if(cat){setFilter(cat.dataset.category);closeDrawers();document.getElementById("products").scrollIntoView({behavior:"smooth"});}
 const qty=e.target.closest("[data-qty]");if(qty){const item=cart.find(x=>x.id===+qty.dataset.qty);item.qty+=+qty.dataset.delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);saveCart()}
 const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==+remove.dataset.remove);saveCart()}
 const fav=e.target.closest("[data-fav]");if(fav){fav.classList.toggle("liked");fav.textContent=fav.classList.contains("liked")?"♥":"♡"}
 const close=e.target.closest("[data-close]");if(close)closeDrawers();
});
document.getElementById("cartTrigger").addEventListener("click",()=>openDrawer("cartDrawer"));
document.getElementById("drawerBackdrop").addEventListener("click",closeDrawers);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.querySelectorAll(".filter-pill").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("searchTrigger").addEventListener("click",()=>{document.getElementById("searchBar").classList.toggle("open");document.getElementById("searchInput").focus()});
document.getElementById("searchClose").addEventListener("click",()=>{document.getElementById("searchBar").classList.remove("open");document.getElementById("searchInput").value="";searchTerm="";renderProducts()});
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();document.getElementById("products").scrollIntoView({behavior:"smooth"});renderProducts()});
document.getElementById("allCategories").addEventListener("click",()=>openDrawer("categoryDrawer"));
document.getElementById("showAll").addEventListener("click",()=>{setFilter("همه");document.getElementById("searchInput").value="";searchTerm="";renderProducts()});
document.getElementById("checkoutBtn").addEventListener("click",()=>showToast("این نسخه نمایشی است؛ برای پرداخت باید درگاه متصل شود."));
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();showToast("عضویت نمایشی با موفقیت ثبت شد!");e.target.reset()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeDrawers();document.getElementById("searchBar").classList.remove("open")}});
renderProducts();renderCart();
