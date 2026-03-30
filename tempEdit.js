const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const start = html.indexOf('<section id="products"');
const end = html.indexOf('<section id="offers"');
if (start === -1 || end === -1) {
  throw new Error('Markers not found');
}
const newProducts = `        <section id="products" class="tab-content">
            <h2>Nos produits</h2>
            <p>Choisissez parmi des catégories de haute qualité, du vestimentaire aux articles maison.</p>
            <div id="products-content" class="products"></div>
        </section>

`;
html = html.slice(0, start) + newProducts + html.slice(end);
html = html.replace(/(\s*<div class="cart-badge" id="mini-cart">.*?<\/div>)/s, function(m){
    return '            <button id="theme-toggle" class="theme-toggle" onclick="toggleTheme()" title="Changer de thème">🌙</button>\n' + m;
});
fs.writeFileSync('index.html', html, 'utf8');
console.log('index.html updated');


