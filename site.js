// Données produits (partagées)
const PRODUCTS = {
  garcons: [["Sweat Nike",299],["Veste en Jean",349],["Ensemble Sport",399],["Doudoune",449],["T-shirt Sport",129],["Jogging Confort",199],["Chemise Élégante",229],["Casquette Style",89]],
  filles: [["ترينغ بيج بحبال وردية",279,"Gemini_Generated_Image_8a67fcb96748a68c (1).jpeg"],["فستان كروشيه جملي بكاب",249,"Gemini_Generated_Image_8a67fcb96748a68c.jpeg"],["صديري فرو أسود + فستان تويد",329,"Gemini_Generated_Image_8a67fcb96748a68c (3).jpeg"],["بوليرو فرو بيج وفستان نجوم + حقيبة",359,"Gemini_Generated_Image_8a67fcb96748a68c (4).jpeg"],["بوليرو فرو أسود وفستان مربعات + حقيبة",159,"Gemini_Generated_Image_8a67fcb96748a68c (5).jpeg"],["كنزة فرو عنابي وبنطال مضلع",119,"Gemini_Generated_Image_8a67fcb96748a68c (6).jpeg"],["صديري فرو أزرق وكنزة وتنورة",99,"Gemini_Generated_Image_8a67fcb96748a68c (7).jpeg"],["كنزة مخططة بياقة ورباط",59,"Gemini_Generated_Image_8a67fcb96748a68c (8).jpeg"]]
};
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};
const getCart = () => store.get('cart', []);
const cartCount = () => getCart().reduce((s,i)=>s+i.qty,0);
const cartTotal = () => getCart().reduce((s,i)=>s+i.qty*i.price,0);
function addItem(item){
  const c = getCart(), f = c.find(i=>(i.id||i.name)===(item.id||item.name) && i.size===item.size);
  if (f) f.qty += item.qty; else c.push(item);
  store.set('cart', c); updateBadge();
}
function updateBadge(){ const b=document.getElementById('cartCount'); if(b) b.textContent=cartCount(); }
function pic(src, emoji){
  return `<img src="${src}" alt="" style="max-width:100%;max-height:100%;object-fit:contain" onerror="nextExt(this,'${emoji}')">`;
}
function nextExt(img, emoji){
  const exts = ['png','jpg','jpeg','webp'], m = img.src.match(/\.(png|jpg|jpeg|webp)(\?.*)?$/i);
  const i = m ? exts.indexOf(m[1].toLowerCase()) : -1;
  if (i >= 0 && i < exts.length - 1) { img.src = img.src.replace(/\.(png|jpg|jpeg|webp)(\?.*)?$/i, '.' + exts[i+1]); return; }
  img.onerror = null; img.parentElement.classList.add('ph'); img.replaceWith(document.createTextNode(emoji));
}
function layout(active){
  const links=[['index.html','Accueil'],['garcons.html','Garçons'],['filles.html','Filles'],['apropos.html','À propos'],['contact.html','Contact']];
  document.getElementById('hdr').outerHTML = `<header>
    <a class="logo" href="index.html">👑 Yassin <span>Shop</span></a>
    <nav>${links.map(l=>`<a href="${l[0]}" ${l[0]===active?'class="active"':''}>${l[1]}</a>`).join('')}</nav>
    <div class="cart" onclick="location.href='panier.html'">🛒<b id="cartCount">0</b></div></header>`;
  updateBadge();
}