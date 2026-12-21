// Données produits (partagées)
const PRODUCTS = {
  garcons: [["Sweat Nike",299],["Veste en Jean",349],["Ensemble Sport",399],["Doudoune",449],["T-shirt Sport",129],["Jogging Confort",199],["Chemise Élégante",229],["Casquette Style",89]],
  filles: [["Robe Princesse",279],["Sweat Lapin",249],["Ensemble Rose",329],["Veste Douce",359],["Jupe Tutu",159],["T-shirt Cœur",119],["Legging Confort",99],["Serre-tête Nœud",59]]
};
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};
const getCart = () => store.get('cart', []);
const cartCount = () => getCart().reduce((s,i)=>s+i.qty,0);
const cartTotal = () => getCart().reduce((s,i)=>s+i.qty*i.price,0);
function addItem(item){
  const c = getCart(), f = c.find(i=>i.name===item.name && i.size===item.size);
  if (f) f.qty += item.qty; else c.push(item);
  store.set('cart', c); updateBadge();
}
function updateBadge(){ const b=document.getElementById('cartCount'); if(b) b.textContent=cartCount(); }
function pic(src, emoji){ return `<img src="${src}" alt="" style="max-width:100%;max-height:100%;object-fit:contain" onerror="this.parentElement.classList.add('ph');this.replaceWith(document.createTextNode('${emoji}'))">`; }
function layout(active){
  const links=[['index.html','Accueil'],['garcons.html','Garçons'],['filles.html','Filles'],['apropos.html','À propos'],['contact.html','Contact']];
  document.getElementById('hdr').outerHTML = `<header>
    <a class="logo" href="index.html">👑 Yassin <span>Shop</span></a>
    <nav>${links.map(l=>`<a href="${l[0]}" ${l[0]===active?'class="active"':''}>${l[1]}</a>`).join('')}</nav>
    <div class="cart" onclick="location.href='panier.html'">🛒<b id="cartCount">0</b></div></header>`;
  document.body.insertAdjacentHTML('beforeend','<footer>© 2026 Yassin Shop – Tous droits réservés</footer>');
  updateBadge();
}
