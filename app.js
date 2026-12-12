// REHAN STORE — متجر ستاتيك: السلة محفوظة محلياً، والطلب يتبعت واتساب.
// لا توجد أسعار منشورة ولا قاعدة بيانات: السعر والشحن يُؤكَّدان عبر واتساب.
const WA_NUMBER = "201027146500";
const PRICE_NOTE = "السعر يُؤكَّد عبر واتساب";

const PRODUCTS = [
  { id:"bag-sequin-black", name:"شنطة سهرة سوداء بالترتر", cat:"accessories", cats:["accessories"], img:"assets/bag-sequin-black.jpg",
    desc:"شنطة يد كروشيه سوداء مغطاة بالترتر اللامع، بيد دائرية ذهبية أنيقة — قطعة سهرة فخمة تلفت العين من أول نظرة، وبتتعمل بإيدينا حسب الطلب باللون اللي تحبيه. صناعة يدوية، مش جاهزة.",
    colors:["أسود","لون حسب الطلب"], sizes:["حسب الطلب"], badge:"جديد" },
  { id:"mint-baby", name:"كارديجان بيبي بالكابيشو — أخضر ميرمية", cat:"kids", cats:["kids","cardigan"], img:"assets/cardigan-mint-baby.jpg",
    desc:"كارديجان بيبي بالكابيشو بلون أخضر ميرمية هادي، بوم بوم فرو على الكابيشو و٣ أزرار خشبية — تصميم أختي، وتنفيذ ريحان ستور. يتنفذ حسب الطلب بالمقاس واللون اللي تحبيه.",
    colors:["أخضر ميرمية","بيج","وردي"], sizes:["0–6 شهور","6–12 شهر","1–2 سنة"], badge:"جديد" },
  { id:"backpack-daisy", name:"شنطة ظهر كروشيه — وردة الديزي", cat:"accessories", cats:["accessories"], img:"assets/backpack-daisy.jpg",
    desc:"شنطة ظهر كروشيه بمربعات وردة الديزي — تركوازي وأبيض وبرتقالي، بغطاء ورباط. كل غرزة اتعملت بإيدينا، وبتتعمل حسب الطلب باللون اللي تحبيه. صناعة يدوية، مش جاهزة.",
    colors:["تركوازي × ديزي","لون حسب الطلب"], sizes:["حسب الطلب"], badge:"جديد" },
  { id:"navy-baby", name:"جاكيت بيبي كحلي بأذني دب", cat:"kids", cats:["kids","cardigan"], img:"assets/cardigan-navy-baby.jpg",
    desc:"جاكيت بيبي بغطاء رأس بأذني دب وأزرار خشبية — دافي ولطيف، ويتنفذ بألوان تانية حسب طلبك.",
    colors:["كحلي","بيج","وردي"], sizes:["0–6 شهور","6–12 شهر","1–2 سنة"], badge:"الأكثر طلباً" },
  { id:"pink-cardigan", name:"كارديجان وردي بغرزة ضفيرة", cat:"cardigan", cats:["cardigan"], img:"assets/cardigan-pink.jpg",
    desc:"كارديجان وردي ناعم بغرزة ضفيرة وأزرار خشبية — قطعة شتوية أنيقة تتفصل على مقاسك.",
    colors:["وردي","بيج","رمادي","كحلي"], sizes:["S","M","L","XL"], badge:"" },
  { id:"grey-cardigan", name:"كارديجان رمادي بغرزة ضفيرة", cat:"cardigan", cats:["cardigan"], img:"assets/cardigan-grey.jpg",
    desc:"كارديجان رمادي غامق بغرزة ضفيرة كلاسيكية — يناسب كل يوم، ويتنفذ بأي لون تختاريه.",
    colors:["رمادي غامق","رمادي فاتح","بيج","كحلي"], sizes:["S","M","L","XL"], badge:"" },
  { id:"olive-sweater", name:"بلوفر زيتي", cat:"cardigan", cats:["cardigan"], img:"assets/sweater-olive.jpg",
    desc:"بلوفر زيتي دافي بغرزة ناعمة — بسيط، عملي، ويتلبس على كل حاجة.",
    colors:["زيتي","بيج","بني","رمادي"], sizes:["S","M","L","XL"], badge:"" },
  { id:"baby-shoes", name:"حذاء بيبي كروشيه", cat:"kids", cats:["kids"], img:"assets/baby-shoes.jpg",
    desc:"حذاء بيبي كروشيه ناعم بألوان هادية — هدية لطيفة للمواليد، ويتنفذ بالمقاس واللون اللي تختاريهم.",
    colors:["رمادي × خردلي","وردي × رمادي","بيج"], sizes:["0–6 شهور","6–12 شهر"], badge:"هدية مثالية" },
  { id:"scarf", name:"سكارف كروشيه رمادي × بيج", cat:"accessories", cats:["accessories"], img:"assets/scarf.jpg",
    desc:"سكارف بغرزة ضفيرة بلونين — دافي وأنيق، ويتنفذ بالطول واللون اللي يناسبك.",
    colors:["رمادي × بيج","كحلي × بيج","بيج سادة"], sizes:["قصير","متوسط","طويل"], badge:"" },
  { id:"gloves-dark", name:"قفازات بدون أصابع — غامق", cat:"accessories", cats:["accessories"], img:"assets/gloves-dark.jpg",
    desc:"قفازات بدون أصابع بغرزة ضفيرة وأزرار — عملية ودافية، وتخلي إيدك حرة.",
    colors:["رمادي غامق","بني","كحلي"], sizes:["مقاس واحد"], badge:"" },
  { id:"gloves-beige", name:"قفازات بدون أصابع — بيج", cat:"accessories", cats:["accessories"], img:"assets/gloves-beige.jpg",
    desc:"قفازات بيج بدون أصابع بغرزة مفتوحة وأزرار خشبية — لمسة هادية ودافية للشتا.",
    colors:["بيج","أبيض","وردي فاتح"], sizes:["مقاس واحد"], badge:"" },
  { id:"macrame", name:"مكرمية ديكور للحائط", cat:"decor", cats:["decor"], img:"assets/macrame.jpg",
    desc:"مكرمية يدوية على فرع خشب — قطعة ديكور دافية تدي بيتك روح هاند ميد.",
    colors:["أبيض طبيعي","بيج"], sizes:["صغير","متوسط","كبير"], badge:"للبيت" },
];

const grid = document.getElementById("productGrid");
const noResults = document.getElementById("noResults");
const searchInput = document.getElementById("searchInput");
let activeFilter = "all";

let cart = [];
try { cart = JSON.parse(localStorage.getItem("rehan-cart") || "[]"); } catch { cart = []; }
const saveCart = () => localStorage.setItem("rehan-cart", JSON.stringify(cart));

function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(t._timer); t._timer = setTimeout(()=> t.hidden = true, 2600);
}

function renderProducts(){
  const q = (searchInput.value || "").trim();
  const list = PRODUCTS.filter(p =>
    (activeFilter === "all" || p.cats.includes(activeFilter)) &&
    (!q || (p.name + " " + p.desc).includes(q))
  );
  grid.innerHTML = list.map(p => `
    <article class="card">
      <img src="${p.img}" alt="${p.name} — REHAN STORE" loading="lazy" data-open="${p.id}">
      <div class="card-body">
        ${p.badge ? `<span class="tag">${p.badge}</span>` : ""}
        <h3>${p.name}</h3><p>${p.desc}</p>
        <span class="price">${PRICE_NOTE}</span>
        <div class="card-actions">
          <button class="btn primary" data-open="${p.id}">اختار اللون والمقاس</button>
          <button class="btn outline" data-quick="${p.id}">+ أضف للسلة</button>
        </div>
      </div>
    </article>`).join("");
  noResults.hidden = list.length > 0;
}
grid.addEventListener("click", e => {
  const open = e.target.closest("[data-open]");
  const quick = e.target.closest("[data-quick]");
  if (open) openDialog(open.dataset.open);
  if (quick) { const p = PRODUCTS.find(x => x.id === quick.dataset.quick);
    addToCart(p, p.colors[0], p.sizes[0], 1); }
});

// ---- product dialog ----
const dialog = document.getElementById("productDialog");
const dialogBody = document.getElementById("dialogBody");
let dlg = { product:null, color:"", size:"", qty:1 };
function openDialog(id){
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  dlg = { product:p, color:p.colors[0], size:p.sizes[0], qty:1 };
  renderDialog();
  if (typeof dialog.showModal === "function") dialog.showModal();
}
function renderDialog(){
  const p = dlg.product;
  dialogBody.innerHTML = `
    <div class="dialog-body">
      <img src="${p.img}" alt="${p.name}">
      <div class="dialog-info">
        <h2>${p.name}</h2><p>${p.desc}</p>
        <span class="price">${PRICE_NOTE}</span>
        <strong>اللون</strong>
        <div class="opt-group">${p.colors.map(c => `<button class="opt ${c===dlg.color?"active":""}" data-color="${c}">${c}</button>`).join("")}</div>
        <strong>المقاس / العمر</strong>
        <div class="opt-group">${p.sizes.map(s => `<button class="opt ${s===dlg.size?"active":""}" data-size="${s}">${s}</button>`).join("")}</div>
        <div class="qty"><strong>الكمية</strong>
          <button data-qty="-1" aria-label="تقليل الكمية">−</button><span>${dlg.qty}</span>
          <button data-qty="1" aria-label="زيادة الكمية">+</button>
        </div>
        <button class="btn primary" id="dlgAdd">أضف للسلة 🛒</button>
        <a class="btn outline" id="dlgWa" target="_blank" rel="noopener">اسأل عنه على واتساب</a>
        <p class="hint">كل قطعة تُصنع حسب الطلب — هنأكد معاك السعر ومدة التنفيذ قبل ما نبدأ.</p>
      </div>
    </div>`;
  document.getElementById("dlgWa").href = waLink(`أهلاً، عايز أسأل عن: ${p.name} — اللون: ${dlg.color}، المقاس: ${dlg.size}.`);
}
dialogBody.addEventListener("click", e => {
  const c = e.target.closest("[data-color]"); if (c) { dlg.color = c.dataset.color; renderDialog(); return; }
  const s = e.target.closest("[data-size]"); if (s) { dlg.size = s.dataset.size; renderDialog(); return; }
  const q = e.target.closest("[data-qty]"); if (q) { dlg.qty = Math.max(1, Math.min(9, dlg.qty + Number(q.dataset.qty))); renderDialog(); return; }
  if (e.target.closest("#dlgAdd")) { addToCart(dlg.product, dlg.color, dlg.size, dlg.qty); dialog.close(); openCart(); }
});

// ---- cart ----
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

function cartQty(){ return cart.reduce((n,i)=> n + i.qty, 0); }
function renderCart(){
  cartCount.textContent = cartQty();
  if (!cart.length) { cartItems.innerHTML = `<p class="empty">سلتك فاضية لسه — اختار قطعة من المنتجات وابدأ. 🧶</p>`; return; }
  cartItems.innerHTML = cart.map((it, idx) => `
    <div class="cart-item">
      ${it.img ? `<img src="${it.img}" alt="">` : ""}
      <div class="info"><strong>${it.name}</strong><small>${it.color} · ${it.size}</small></div>
      <div class="qty">
        <button data-dec="${idx}" aria-label="تقليل">−</button><span>${it.qty}</span>
        <button data-inc="${idx}" aria-label="زيادة">+</button>
      </div>
      <button class="close" data-del="${idx}" aria-label="حذف من السلة">✕</button>
    </div>`).join("");
}
function addToCart(p, color, size, qty){
  const key = p.id + "|" + color + "|" + size;
  const found = cart.find(i => i.key === key);
  if (found) found.qty = Math.min(9, found.qty + qty);
  else cart.push({ key, id:p.id, name:p.name, img:p.img, color, size, qty });
  saveCart(); renderCart(); toast("اتضافت للسلة ✅");
}
cartItems.addEventListener("click", e => {
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), del = e.target.closest("[data-del]");
  if (inc) cart[+inc.dataset.inc].qty = Math.min(9, cart[+inc.dataset.inc].qty + 1);
  if (dec) { const it = cart[+dec.dataset.dec]; it.qty -= 1; if (it.qty <= 0) cart.splice(+dec.dataset.dec, 1); }
  if (del) cart.splice(+del.dataset.del, 1);
  saveCart(); renderCart();
});
function openCart(){ drawer.hidden = false; overlay.hidden = false; renderCart(); }
function closeCart(){ drawer.hidden = true; overlay.hidden = true; }
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });
document.getElementById("clearCart").addEventListener("click", () => {
  if (!cart.length) return;
  if (confirm("متأكد إنك عايز تفرّغ السلة؟")) { cart = []; saveCart(); renderCart(); }
});

// ---- WhatsApp checkout ----
function waLink(text){ return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text); }
function orderText(form){
  const lines = ["أهلاً REHAN STORE، عايز أطلب:", ""];
  cart.forEach((it, i) => lines.push(`${i+1}. ${it.name} — اللون: ${it.color}، المقاس: ${it.size}، الكمية: ${it.qty}`));
  lines.push("", `الاسم: ${form.name.value}`, `الهاتف: ${form.phone.value}`, `المحافظة: ${form.gov.value}`, `العنوان: ${form.address.value}`);
  if (form.notes.value.trim()) lines.push(`ملاحظات: ${form.notes.value.trim()}`);
  lines.push("", "من فضلك أكّدلي السعر والشحن وموعد التجهيز.");
  return lines.join("\n");
}
document.getElementById("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!cart.length) { toast("السلة فاضية — ضيف قطعة الأول"); return; }
  window.open(waLink(orderText(e.target)), "_blank");
  toast("هيتفتح واتساب برسالة طلبك ✅");
});
document.getElementById("copyOrder").addEventListener("click", async e => {
  const form = document.getElementById("checkoutForm");
  if (!cart.length) { toast("السلة فاضية"); return; }
  try { await navigator.clipboard.writeText(orderText(form)); toast("اتنسخت تفاصيل الطلب ✅"); }
  catch { toast("انسخها يدوياً من واتساب"); }
});

// ---- custom order ----
const customForm = document.getElementById("customForm");
function customText(){
  const f = new FormData(customForm);
  return `أهلاً REHAN STORE، عايز أطلب تصميم خاص:\n• نوع القطعة: ${f.get("type")}\n• اللون المفضل: ${f.get("color")}\n• المقاس / العمر: ${f.get("size")}${f.get("details") ? `\n• التفاصيل: ${f.get("details")}` : ""}\n\nمن فضلك أكّدلي السعر ومدة التنفيذ.`;
}
customForm.addEventListener("submit", e => {
  e.preventDefault();
  window.open(waLink(customText()), "_blank");
  toast("هيتفتح واتساب بطلبك الخاص ✅");
});
document.getElementById("addCustomToCart").addEventListener("click", () => {
  if (!customForm.reportValidity()) return;
  const f = new FormData(customForm);
  cart.push({ key:"custom-" + Date.now(), id:"custom", name:`تصميم خاص: ${f.get("type")}`, img:"", color:f.get("color"), size:f.get("size"), qty:1 });
  saveCart(); renderCart(); toast("اتضافت للسلة ✅"); openCart();
});

// ---- filters / search ----
document.querySelectorAll(".chip").forEach(ch => ch.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  ch.classList.add("active"); activeFilter = ch.dataset.filter; renderProducts();
}));
searchInput.addEventListener("input", renderProducts);

// ---- PWA install ----
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); deferredPrompt = e;
  document.getElementById("installBtn").hidden = false;
});
document.getElementById("installBtn").addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice; deferredPrompt = null;
  document.getElementById("installBtn").hidden = true;
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts(); renderCart();
