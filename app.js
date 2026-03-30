let cart = [];
let currentCategory = 'all';
let deliveryDate = ''; // Variable pour stocker la date de livraison souhaitée
let currentUser = null; // Utilisateur connecté
let users = JSON.parse(localStorage.getItem('kbs_users') || '[]'); // Base de données utilisateurs
let orders = JSON.parse(localStorage.getItem('kbs_orders') || '[]'); // Historique des commandes
let currentLang = localStorage.getItem('kbs_lang') || 'fr';

const translations = {
    fr: {
        home: 'Accueil',
        products: 'Produits',
        offers: 'Offres du jour',
        orders: 'Mes commandes',
        account: 'Mon compte',
        rewards: 'Récompenses',
        topSales: 'Top ventes',
        news: 'Nouveautés',
        subscription: 'Abonnement',
        feedback: 'Commentaires',
        contact: 'Appeler la direction',
        heroTitle: 'Bienvenue sur KBS Market 🛒',
        heroDesc: 'Bonjour et bienvenue chez KBS Market, boutique en ligne fiable avec livraison rapide partout au Congo.',
        heroCta: 'Profitez de nos offres exclusives, commandes sécurisées et service client premium 24/7.',
        login: 'Connexion',
        register: 'Inscription',
        email: 'Votre email',
        password: 'Mot de passe',
        loginBtn: 'Se connecter',
        registerBtn: "S'inscrire",
        selectLang: 'EN'
    },
    en: {
        home: 'Home',
        products: 'Products',
        offers: 'Daily deals',
        orders: 'My orders',
        account: 'My account',
        rewards: 'Rewards',
        topSales: 'Top sales',
        news: 'News',
        subscription: 'Subscription',
        feedback: 'Feedback',
        contact: 'Contact management',
        heroTitle: 'Welcome to KBS Market 🛒',
        heroDesc: 'Hello and welcome to KBS Market, your reliable online store with fast delivery across Congo.',
        heroCta: 'Enjoy exclusive offers, secure orders, and premium 24/7 customer service.',
        login: 'Login',
        register: 'Register',
        email: 'Your email',
        password: 'Password',
        loginBtn: 'Sign in',
        registerBtn: 'Create account',
        selectLang: 'FR'
    }
};


const productsData = [

    {id: 2, category: 'nike', name: 'Paire de basket Nike', description: 'Modèle Nike premium', price: 25000, type: 'shoes'},
    {id: 3, category: 'tshirt', name: 'T-shirt', description: 'T-shirt coton confortable', price: 9500, type: 'clothing'},
    {id: 4, category: 'parcelle', name: 'Ensemble chemise & pantalon kaki', description: 'Ensemble classe pour toutes occasions', price: 20000, type: 'clothing'},
    {id: 5, category: 'parcelle', name: 'Bombers', description: 'Bombers moderne et stylé', price: 17500, type: 'clothing'},
    {id: 6, category: 'parcelle', name: 'Pull', description: 'Pull confortable et résistant', price: 16000, type: 'clothing'},
    {id: 7, category: 'parcelle', name: 'Jackets', description: 'Jackets haut de gamme', price: 16000, type: 'clothing'},
    {id: 8, category: 'parcelle', name: 'Pantalon tissu', description: 'Pantalon tissu de marque', price: 16000, type: 'pants'},
    {id: 9, category: 'vestes', name: 'Veste Catégorie 0', description: 'Veste premium catégorie 0', price: 200000, type: 'clothing'},
    {id: 10, category: 'vestes', name: 'Veste Catégorie 1', description: 'Veste haute de gamme catégorie 1', price: 90000, type: 'clothing'},
    {id: 11, category: 'vestes', name: 'Veste Catégorie 2', description: 'Veste standard catégorie 2', price: 75000, type: 'clothing'},
    {id: 12, category: 'chaussures', name: 'Paire de chaussure J.MWeston', description: 'J.MWeston double/triple semelle', price: 95000, type: 'shoes'},
    {id: 13, category: 'chaussures', name: 'Paire de chaussure John-Foster', description: 'John-Foster confortable', price: 75000, type: 'shoes'},
    {id: 14, category: 'chaussures', name: 'Paire de chaussure Anax', description: 'Anax stylée', price: 75000, type: 'shoes'},
    {id: 15, category: 'pagnes', name: 'Super Wax Premium', description: 'Super wax hollandais', price: 95000, type: 'fabric'},
    {id: 16, category: 'pagnes', name: 'Vlisco Hollandais', description: 'Vlisco Hollandais exclusif', price: 55000, type: 'fabric'},
    {id: 17, category: 'pagnes', name: 'Super Vasco', description: 'Super Vasco élégant', price: 18000, type: 'fabric'},
    {id: 18, category: 'pagnes', name: 'Boyoma Vasco', description: 'Boyoma Vasco raffiné', price: 12000, type: 'fabric'},
    {id: 19, category: 'sandales', name: 'Paires de sandale homme', description: 'Sandale confortable', price: 16000, type: 'shoes'}
];

function renderProducts(category = 'all') {
    const container = document.getElementById('products-content');
    if (!container) return;

    const filtered = category === 'all' ? productsData : productsData.filter(item => item.category === category);
    container.innerHTML = '';

    if (filtered.length === 0) {
        container.innerHTML = '<p>Aucun produit trouvé pour cette catégorie.</p>';
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product';

        let sizeSelector = '';

        if (product.type === 'clothing') {
            sizeSelector = `
                <select id="size-${product.id}" class="size-selector" required>
                    <option value="">Choisir taille</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                    <option value="XXXL">XXXL</option>
                    <option value="XXXXL">XXXXL</option>
                    <option value="5XL">5XL</option>
                </select>
            `;
        } else if (product.type === 'pants') {
            sizeSelector = `
                <select id="size-${product.id}" class="size-selector" required>
                    <option value="">Choisir taille</option>
                    ${Array.from({length: 27}, (_, i) => `<option value="${28 + i}">${28 + i}</option>`).join('')}
                </select>
            `;
        } else if (product.type === 'shoes') {
            sizeSelector = `
                <select id="size-${product.id}" class="size-selector" required>
                    <option value="">Choisir pointure</option>
                    ${Array.from({length: 13}, (_, i) => `<option value="${38 + i}">${38 + i}</option>`).join('')}
                </select>
            `;
        }

        card.innerHTML = `<h2>${product.name}</h2>
            <p>${product.description}</p>
            <strong>${product.price.toLocaleString()} FCFA</strong>
            ${sizeSelector}
            <button onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.type}')">Ajouter au panier</button>`;

        container.appendChild(card);
    });
}

function showCategory(categoryId) {
    currentCategory = categoryId;
    renderProducts(categoryId);

    document.querySelectorAll('.sidebar-nav a').forEach(link => {
        link.classList.toggle('active', link.dataset.category === categoryId);
    });

    openTab('products', { noCategoryToggle: true });
}

function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    
    // Ajouter la classe de transition
    root.classList.add('theme-transitioning');
    
    // Changer mon le thème
    root.setAttribute('data-theme', newTheme);
    
    // Sauvegarder la préférence
    localStorage.setItem('theme', newTheme);
    
    // Mettre à jour l'icône du bouton de thème
    const button = document.getElementById('theme-toggle');
    if (button) button.textContent = isDark ? '🌙' : '☀️';
    
    // Retirer la classe de transition après l'animation
    setTimeout(() => {
        root.classList.remove('theme-transitioning');
    }, 400);
}

function addToCart(productId, productName, productPrice, productType) {
    const sizeSelector = document.getElementById(`size-${productId}`);
    let selectedSize = '';

    if (productType === 'clothing' || productType === 'pants' || productType === 'shoes') {
        if (!sizeSelector || !sizeSelector.value) {
            alert('Veuillez sélectionner une taille avant d\'ajouter au panier.');
            return;
        }
        selectedSize = sizeSelector.value;
    }

    const cartItem = {
        id: productId,
        name: productName,
        price: productPrice,
        size: selectedSize,
        quantity: 1
    };

    const existingItem = cart.find(item => item.id === productId && item.size === selectedSize);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(cartItem);
    }

    updateCartDisplay();
    showNotification(`${productName}${selectedSize ? ' (Taille: ' + selectedSize + ')' : ''} ajouté au panier !`);
}

function updateCartDisplay() {
    let cartList = document.getElementById("cart-list");
    let totalDisplay = document.getElementById("total");

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${item.name}${item.size ? ' (Taille: ' + item.size + ')' : ''} - ${item.price.toLocaleString()} FCFA x ${item.quantity} 
        <button onclick="removeFromCart(${index})">Supprimer</button>`;
        cartList.appendChild(li);
        total += item.price * item.quantity;
    });

    totalDisplay.textContent = "Total: " + total.toLocaleString() + " FCFA";
    let miniCart = document.getElementById('mini-cart');
    if (miniCart) {
        miniCart.textContent = `Panier : ${cart.length} article${cart.length > 1 ? 's' : ''}`;
    }
}

function removeFromCart(index) {
    let removedItem = cart[index].name;
    cart.splice(index, 1);
    updateCartDisplay();
    showNotification(`${removedItem} supprimé du panier!`);
}

function showNotification(message) {
    // Créer une notification temporaire
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Afficher la notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Masquer et supprimer après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function checkout() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    // Ouvrir l'onglet des commandes
    openTab('orders');
    showNotification("Remplissez le formulaire ci-dessous pour finaliser votre commande");
}

// Fonction pour basculer le menu de la sidebar
function toggleSidebarNav() {
    const sidebarNav = document.getElementById('sidebarNav');
    const toggleBtn = document.querySelector('.toggle-nav');
    sidebarNav.classList.toggle('hidden');
    toggleBtn.classList.toggle('collapsed');
}


// Fonction pour basculer la sidebar (taskbar style)
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

// Fermer la sidebar
function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
}

// Fonction pour basculer le menu
function toggleMenu() {
    toggleSidebar();
}

// Fermer le menu quand on clique sur un lien ou un onglet
function setupMenuClose() {
    const sidebarLinks = document.querySelectorAll('.sidebar nav a, .tab-btn');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeSidebar();
        });
    });
}

// Initialiser le menu au chargement
document.addEventListener('DOMContentLoaded', setupMenuClose);

// Changer l'image principale avec les images de la galerie
function changeImage(imgElement) {
    let mainImage = document.getElementById("main-nike");
    if (mainImage) {
        mainImage.src = imgElement.src;
        mainImage.alt = imgElement.alt || 'Image produit';
    }
}

// Télécharger l'image actuellement affichée
function downloadCurrentImage() {
    let mainImage = document.getElementById("main-nike");
    if (!mainImage || !mainImage.src) {
        alert("Aucune image trouvée à télécharger.");
        return;
    }

    let imageUrl = mainImage.src;
    let filename = imageUrl.split('/').pop().split('?')[0] || 'image.jpg';

    let link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function filterProducts() {
    const query = (document.getElementById('search').value || '').toLowerCase().trim();
    if (!query) {
        openTab('products', { noCategoryToggle: true });
        renderProducts(currentCategory === 'all' ? 'all' : currentCategory);
        return;
    }

    const navMap = {
        'accueil': 'home',
        'maison': 'home',
        'produits': 'products',
        'offres': 'offers',
        'offre': 'offers',
        'promotions': 'offers',
        'commandes': 'orders',
        'commande': 'orders',
        'compte': 'account',
        'connexion': 'account',
        'inscription': 'account',
        'profil': 'account',
        'rewards': 'rewards',
        'récompenses': 'rewards',
        'top ventes': 'top-sales',
        'top': 'top-sales',
        'nouveautés': 'news',
        'news': 'news',
        'abonnement': 'subscription',
        'feedback': 'feedback',
        'commentaires': 'feedback',
        'contact': 'contact'
    };

    for (const key in navMap) {
        if (query.includes(key)) {
            openTab(navMap[key]);
            return;
        }
    }

    openTab('products', { noCategoryToggle: true });
    const products = document.querySelectorAll('#products-content .product');
    let anyVisible = false;

    products.forEach(product => {
        const title = product.querySelector('h2')?.textContent.toLowerCase() || '';
        const desc = product.querySelector('p')?.textContent.toLowerCase() || '';
        if (title.includes(query) || desc.includes(query)) {
            product.style.display = 'block';
            anyVisible = true;
        } else {
            product.style.display = 'none';
        }
    });

    const noResults = document.getElementById('no-results-message');
    if (noResults) {
        noResults.remove();
    }

    if (!anyVisible) {
        const container = document.getElementById('products-content');
        const msg = document.createElement('p');
        msg.id = 'no-results-message';
        msg.textContent = 'Aucun produit trouvé pour "' + query + '".';
        msg.style.padding = '16px';
        msg.style.color = 'var(--text)';
        container.appendChild(msg);
    }
}

function activateSearch() {
    const searchInput = document.getElementById('search');
    if (searchInput) {
        searchInput.focus();
        if (searchInput.value.trim()) {
            filterProducts();
        }
    }
}

function trackOrder() {
    const code = document.getElementById('trackId').value.trim();
    const status = document.getElementById('orderStatus');

    if (!code) {
        status.textContent = 'Veuillez entrer une date de livraison souhaitée.';
        status.style.color = 'red';
        return;
    }

    // Vérifier le format date DD/MM/YYYY
    const dateRegex = /^([0-2][0-9]|3[0-1])\/(0[1-9]|1[0-2])\/(20\d{2})$/;
    if (!dateRegex.test(code)) {
        status.textContent = "Cette date n'est pas correcte cher(e) client(e).";
        status.style.color = 'red';
        return;
    }

    // Enregistrer la date de livraison souhaitée
    deliveryDate = code;
    status.textContent = 'Date enregistrée.';
    status.style.color = 'green';
}

// Envoyer la commande via WhatsApp
function sendOrder() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let deliveryCity = document.getElementById("delivery-city").value;

    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    if (name === "" || phone === "" || address === "") {
        alert("Veuillez remplir tous les champs obligatoires (Nom, Téléphone, Adresse) !");
        return;
    }

    if (!isValidPhoneNumber(phone)) {
        alert("Veuillez entrer un numéro de téléphone valide !");
        return;
    }

    let paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    if (!paymentMethod) {
        alert("Veuillez sélectionner un mode de paiement !");
        return;
    }
    paymentMethod = paymentMethod.value;

    // Générer numéro de commande unique
    let orderNumber = 'KBS-' + Date.now().toString().slice(-8);
    let orderDate = new Date().toLocaleDateString('fr-FR');

    let total = 0;
    let message = "";

    // En-tête compact
    message += "*🏪 KBS MARKET - FACTURE* 🏪\n";
    message += "*N° Commande:* " + orderNumber + " | *Date:* " + orderDate + "\n\n";

    // Produits commandés
    message += "*🛍️ PRODUITS*\n";
    cart.forEach(item => {
        let productName = item.name.substring(0, 20);
        if (item.size) {
            productName += ` (${item.size})`;
        }
        let qty = item.quantity;
        let price = (item.price * item.quantity).toLocaleString();
        message += `• ${productName} (${qty}) : ${price} FCFA\n`;
        total += item.price * item.quantity;
    });

    // Total et paiement
    message += `\n*TOTAL: ${total.toLocaleString()} FCFA*\n`;
    message += `*Lieu: ${deliveryCity}* | Livraison: OFFERTE\n\n`;

    // Mode de paiement
    if (paymentMethod === 'MTN') {
        message += "*MTN MONEY*\n";
        message += "Composez: *105#\n";
        message += "Numéro: 064245946\n";
    } else if (paymentMethod === 'Airtel') {
        message += "*AIRTEL MONEY*\n";
        message += "Composez: *128#\n";
        message += "Numéro: 053521666\n";
    } else {
        message += "*PAIEMENT À LA LIVRAISON*\n";
        message += "Vous payerez au livreur\n";
    }

    message += `\nRéférence: *${orderNumber}*\n\n`;

    // Client & adresse
    message += `*${name}*\n`;
    message += `${phone} | ${email || 'N/A'}\n`;
    message += `📍 ${address}, ${deliveryCity}\n\n`;

    if (deliveryDate) {
        message += `Livraison souhaitée: ${deliveryDate}\n\n`;
    }

    // Contact
    message += "*📞 KBS Market*\n";
    message += "+242 04 044 06 15\n";
    message += "kbs.market25@gmail.com";

    let whatsappNumber = "242040440615";
    let url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

    // Vider le panier après envoi
    cart = [];
    deliveryDate = ''; // Réinitialiser la date de livraison
    updateCartDisplay();
    showNotification("✅ Facture envoyée !");
}

function openTab(tabId, options = {}) {
    // Masquer toutes les sections d'onglets
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Masquer tous les boutons d'onglets actifs
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.classList.remove('active');
        button.setAttribute('aria-selected', 'false');
    });

    // Afficher l'onglet demandé
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }

    // Activer le bouton correspondant
    const activeButton = document.querySelector(`.tab-btn[onclick="openTab('${tabId}')"]`);
    if (activeButton) {
        activeButton.classList.add('active');
        activeButton.setAttribute('aria-selected', 'true');
    }

    // Gestion spéciale pour l'onglet produits
    if (tabId === 'products' && !options.noCategoryToggle) {
        currentCategory = 'all';
        renderProducts('all');
        document.querySelectorAll('.sidebar-nav a').forEach(link => {
            link.classList.remove('active');
        });
    }
}

function isValidPhoneNumber(phone) {
    // Validation simple pour les numéros de téléphone congolais
    // Accepte les formats: +242XXXXXXXXX, 242XXXXXXXXX, 0XXXXXXXXX
    let phoneRegex = /^[\d\s\-\+()]{7,}$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 7;
}

function togglePayButtons() {
    // Afficher les boutons de paiement direct que si MTN ou Airtel est choisi
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const quickPayButtons = document.getElementById('quickPayButtons');
    
    if (paymentMethod === 'MTN' || paymentMethod === 'Airtel') {
        quickPayButtons.style.display = 'block';
    } else {
        quickPayButtons.style.display = 'none';
    }
}

function submitFeedback() {
    let feedbackText = document.getElementById('feedback-text').value.trim();
    let feedbackMsg = document.getElementById('feedback-msg');
    if (!feedbackText) {
        feedbackMsg.textContent = 'Veuillez écrire un avis avant de soumettre.';
        feedbackMsg.style.color = 'red';
        return;
    }
    feedbackMsg.textContent = 'Merci pour votre avis ! Il a bien été envoyé.';
    feedbackMsg.style.color = 'green';
    document.getElementById('feedback-text').value = '';
}

// Initialiser l'affichage au chargement
document.addEventListener("DOMContentLoaded", function() {
    // Initialiser le thème
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const button = document.getElementById('theme-toggle');
    if (button) button.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    
    displayCart();
    openTab('home');
    renderProducts('all');
    checkUserSession(); // Vérifier si un utilisateur est déjà connecté
    applyTranslations();

    const searchInput = document.getElementById('search');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                filterProducts();
            }
        });
    }
} );

// Fonctions pour la gestion des utilisateurs et comptes

function showRegisterForm() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
    document.getElementById('user-profile').style.display = 'none';
    document.getElementById('order-history').style.display = 'none';
}

function showLoginForm() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('user-profile').style.display = 'none';
    document.getElementById('order-history').style.display = 'none';
}

function registerUser() {
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const phone = document.getElementById('register-phone').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;

    if (!name || !email || !phone || !password) {
        showNotification('Veuillez remplir tous les champs');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas');
        return;
    }

    if (password.length < 6) {
        showNotification('Le mot de passe doit contenir au moins 6 caractères');
        return;
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        showNotification('Cet email est déjà utilisé');
        return;
    }

    // Créer le nouvel utilisateur
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        password: password, // En production, utiliser un hash
        createdAt: new Date().toISOString(),
        points: 0,
        isPremium: false
    };

    users.push(newUser);
    localStorage.setItem('kbs_users', JSON.stringify(users));

    // Connecter automatiquement l'utilisateur
    currentUser = newUser;
    localStorage.setItem('kbs_current_user', JSON.stringify(newUser));

    showNotification('Inscription réussie ! Bienvenue ' + name);
    updateAccountDisplay();

    // Vider le formulaire
    document.getElementById('register-name').value = '';
    document.getElementById('register-email').value = '';
    document.getElementById('register-phone').value = '';
    document.getElementById('register-password').value = '';
    document.getElementById('register-confirm-password').value = '';
}

function loginUser() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        showNotification('Veuillez saisir votre email et mot de passe');
        return;
    }

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        showNotification('Email ou mot de passe incorrect');
        return;
    }

    currentUser = user;
    localStorage.setItem('kbs_current_user', JSON.stringify(user));

    showNotification('Connexion réussie ! Bienvenue ' + user.name);
    updateAccountDisplay();

    // Vider le formulaire
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('kbs_current_user');
    showNotification('Déconnexion réussie');
    updateAccountDisplay();
}

function checkUserSession() {
    const savedUser = localStorage.getItem('kbs_current_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        // Vérifier que l'utilisateur existe toujours dans la base
        const userExists = users.find(u => u.id === currentUser.id);
        if (userExists) {
            updateAccountDisplay();
        } else {
            logoutUser();
        }
    }
}

function applyTranslations() {
    const t = translations[currentLang] || translations.fr;

    // Boutons onglets
    document.querySelector('.tab-btn[onclick="openTab(\'home\')"]').textContent = t.home;
    document.querySelector('.tab-btn[onclick="openTab(\'products\')"]').textContent = t.products;
    document.querySelector('.tab-btn[onclick="openTab(\'offers\')"]').textContent = t.offers;
    document.querySelector('.tab-btn[onclick="openTab(\'orders\')"]').textContent = t.orders;
    document.querySelector('.tab-btn[onclick="openTab(\'account\')"]').textContent = t.account;
    document.querySelector('.tab-btn[onclick="openTab(\'rewards\')"]').textContent = t.rewards;
    document.querySelector('.tab-btn[onclick="openTab(\'top-sales\')"]').textContent = t.topSales;
    document.querySelector('.tab-btn[onclick="openTab(\'news\')"]').textContent = t.news;
    document.querySelector('.tab-btn[onclick="openTab(\'subscription\')"]').textContent = t.subscription;
    document.querySelector('.tab-btn[onclick="openTab(\'feedback\')"]').textContent = t.feedback;
    document.querySelector('.tab-btn[onclick="openTab(\'contact\')"]').textContent = t.contact;

    // Hero
    const heroTitle = document.querySelector('.hero h1');
    const heroDesc = document.querySelector('.hero p');
    const heroCta = document.querySelector('.hero-cta');
    if (heroTitle) heroTitle.textContent = t.heroTitle;
    if (heroDesc) heroDesc.textContent = t.heroDesc;
    if (heroCta) heroCta.textContent = t.heroCta;

    // Formulaire compte
    document.querySelector('#login-form h3').textContent = t.login;
    document.querySelector('#register-form h3').textContent = t.register;
    document.querySelector('#login-email').placeholder = t.email;
    document.querySelector('#login-password').placeholder = t.password;
    document.querySelector('#register-email').placeholder = t.email;
    document.querySelector('#register-password').placeholder = t.password;
    document.querySelector('#login-form button').textContent = t.loginBtn;
    document.querySelector('#register-form button').textContent = t.registerBtn;

    // Language button
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = t.selectLang;
}

function toggleLanguage() {
    currentLang = currentLang === 'fr' ? 'en' : 'fr';
    localStorage.setItem('kbs_lang', currentLang);
    applyTranslations();
}

function updateAccountDisplay() {
    const accountContent = document.getElementById('account-content');
    const orderHistory = document.getElementById('order-history');

    if (currentUser) {
        // Utilisateur connecté
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('user-profile').style.display = 'block';
        orderHistory.style.display = 'block';

        // Afficher les informations utilisateur
        const userInfo = document.getElementById('user-info');
        userInfo.innerHTML = `
            <p><strong>Nom:</strong> ${currentUser.name}</p>
            <p><strong>Email:</strong> ${currentUser.email}</p>
            <p><strong>Téléphone:</strong> ${currentUser.phone}</p>
            <p><strong>Points fidélité:</strong> ${currentUser.points}</p>
            <p><strong>Statut:</strong> ${currentUser.isPremium ? 'Premium' : 'Standard'}</p>
            <p><strong>Membre depuis:</strong> ${new Date(currentUser.createdAt).toLocaleDateString('fr-FR')}</p>
        `;

        // Afficher l'historique des commandes
        displayOrderHistory();
    } else {
        // Aucun utilisateur connecté
        document.getElementById('login-form').style.display = 'block';
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('user-profile').style.display = 'none';
        orderHistory.style.display = 'none';
    }
}

function displayOrderHistory() {
    const orderHistoryContent = document.getElementById('order-history-content');

    if (!currentUser) {
        orderHistoryContent.innerHTML = '<p>Veuillez vous connecter pour voir votre historique.</p>';
        return;
    }

    const userOrders = orders.filter(order => order.userId === currentUser.id);

    if (userOrders.length === 0) {
        orderHistoryContent.innerHTML = '<p>Aucune commande trouvée. Effectuez votre première commande !</p>';
        return;
    }

    let html = '<div class="orders-list">';
    userOrders.forEach(order => {
        const orderDate = new Date(order.date).toLocaleDateString('fr-FR');
        const statusClass = order.status === 'delivered' ? 'status-delivered' : 
                           order.status === 'shipped' ? 'status-shipped' : 'status-pending';

        html += `
            <div class="order-card">
                <div class="order-header">
                    <h4>Commande ${order.orderNumber}</h4>
                    <span class="order-date">${orderDate}</span>
                </div>
                <div class="order-status ${statusClass}">${getStatusText(order.status)}</div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span>${item.name}${item.size ? ' (' + item.size + ')' : ''}</span>
                            <span>${item.quantity}x - ${(item.price * item.quantity).toLocaleString()} FCFA</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-total">
                    <strong>Total: ${order.total.toLocaleString()} FCFA</strong>
                </div>
                <div class="order-address">
                    <small>Livraison: ${order.deliveryAddress}, ${order.deliveryCity}</small>
                </div>
            </div>
        `;
    });
    html += '</div>';

    orderHistoryContent.innerHTML = html;
}

function getStatusText(status) {
    switch(status) {
        case 'pending': return 'En attente';
        case 'confirmed': return 'Confirmée';
        case 'shipped': return 'Expédiée';
        case 'delivered': return 'Livrée';
        default: return 'Statut inconnu';
    }
}

// Modifier la fonction sendOrder pour enregistrer la commande
function sendOrder() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let deliveryCity = document.getElementById("delivery-city").value;

    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    if (name === "" || phone === "" || address === "") {
        alert("Veuillez remplir tous les champs obligatoires (Nom, Téléphone, Adresse) !");
        return;
    }

    if (!isValidPhoneNumber(phone)) {
        alert("Veuillez entrer un numéro de téléphone valide !");
        return;
    }

    let paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    if (!paymentMethod) {
        alert("Veuillez sélectionner un mode de paiement !");
        return;
    }
    paymentMethod = paymentMethod.value;

    // Générer numéro de commande unique
    let orderNumber = 'KBS-' + Date.now().toString().slice(-8);
    let orderDate = new Date().toISOString();

    let total = 0;
    let message = "";

    // En-tête compact
    message += "*🏪 KBS MARKET - FACTURE* 🏪\n";
    message += "*N° Commande:* " + orderNumber + " | *Date:* " + new Date().toLocaleDateString('fr-FR') + "\n\n";

    // Produits commandés
    message += "*🛍️ PRODUITS*\n";
    cart.forEach(item => {
        let productName = item.name.substring(0, 20);
        if (item.size) {
            productName += ` (${item.size})`;
        }
        let qty = item.quantity;
        let price = (item.price * item.quantity).toLocaleString();
        message += `• ${productName} (${qty}) : ${price} FCFA\n`;
        total += item.price * item.quantity;
    });

    // Total et paiement
    message += `\n*TOTAL: ${total.toLocaleString()} FCFA*\n`;
    message += `*Lieu: ${deliveryCity}* | Livraison: OFFERTE\n\n`;

    // Mode de paiement
    if (paymentMethod === 'MTN') {
        message += "*MTN MONEY*\n";
        message += "Composez: *105#\n";
        message += "Numéro: 064245946\n";
    } else if (paymentMethod === 'Airtel') {
        message += "*AIRTEL MONEY*\n";
        message += "Composez: *128#\n";
        message += "Numéro: 053521666\n";
    } else {
        message += "*PAIEMENT À LA LIVRAISON*\n";
        message += "Vous payerez au livreur\n";
    }

    message += `\nRéférence: *${orderNumber}*\n\n`;

    // Client & adresse
    message += `*${name}*\n`;
    message += `${phone} | ${email || 'N/A'}\n`;
    message += `📍 ${address}, ${deliveryCity}\n\n`;

    if (deliveryDate) {
        message += `Livraison souhaitée: ${deliveryDate}\n\n`;
    }

    // Contact
    message += "*📞 KBS Market*\n";
    message += "+242 04 044 06 15\n";
    message += "kbs.market25@gmail.com";

    let whatsappNumber = "242040440615";
    let url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

    // Enregistrer la commande dans l'historique si utilisateur connecté
    if (currentUser) {
        const orderData = {
            id: Date.now(),
            userId: currentUser.id,
            orderNumber: orderNumber,
            date: orderDate,
            items: [...cart],
            total: total,
            status: 'pending',
            paymentMethod: paymentMethod,
            deliveryAddress: address,
            deliveryCity: deliveryCity,
            customerName: name,
            customerEmail: email,
            customerPhone: phone
        };

        orders.push(orderData);
        localStorage.setItem('kbs_orders', JSON.stringify(orders));

        // Ajouter des points de fidélité
        currentUser.points += Math.floor(total / 100); // 1 point par 100 FCFA
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('kbs_users', JSON.stringify(users));
            localStorage.setItem('kbs_current_user', JSON.stringify(currentUser));
        }
    }

    // Récupérer la méthode de notification choisie
    let notificationMethod = document.querySelector('input[name="notificationMethod"]:checked');
    notificationMethod = notificationMethod ? notificationMethod.value : 'whatsapp'; // Défaut WhatsApp

    // Envoyer confirmation automatique si utilisateur connecté
    if (currentUser) {
        const orderData = {
            items: [...cart],
            total: total,
            address: address,
            phone: phone,
            paymentMethod: paymentMethod
        };
        sendOrderConfirmation(orderData, notificationMethod);
    }

    // Vider le panier après envoi
    cart = [];
    deliveryDate = ''; // Réinitialiser la date de livraison
    updateCartDisplay();
    showNotification("✅ Facture envoyée !");
}

// ── CHATBOT ASSISTANT IA ──
const chatbotResponses = {
    'comment commander': 'Pour commander : 1) Ajoutez articles au panier, 2) Cliquez "Procéder à la commande", 3) Remplissez vos informations, 4) Choisissez le paiement (MTN/Airtel ou à la livraison), 5) Confirmez via WhatsApp. Simple et rapide ! 🛒',
    'paiement': 'Nous acceptons : MTN Money (*105#, 064245946), Airtel Money (*128#, 053521666), et Paiement à la livraison. Tous les modes sont sécurisés. 💳',
    'livraison': 'Livraison gratuite à Brazzaville et Pointe-Noire en 24-48h. Suivi en temps réel. Vous recevrez une confirmation par SMS/WhatsApp. 🚚',
    'retour': 'Retour gratuit sous 48h après réception. Qualité garantie. Si problème, contactez-nous au +242 04 044 06 15. 📦',
    'recherche': 'Utilisez la barre de recherche en haut pour trouver rapidement un produit. Ou explorez les catégories dans la sidebar. 🔍',
    'taille': 'Sélectionnez la taille avant d\'ajouter au panier. Vêtements (S-XXXL), Chaussures (38-50), Pantalons (28-54). Obligatoire ! 👕',
    'promo': 'Consultez notre onglet "Offres du jour" pour les promotions actuelles et réductions exclusives. 🔥',
    'abonnement': 'Abonnez-vous pour -10% sur chaque commande, accès prioritaire aux nouveautés, et livraison gratuite. Cliquez sur "Abonnement". ⭐',
    'contact': 'Service client: +242 04 044 06 15 | Email: kbs.market25@gmail.com | WhatsApp: +242 04 044 06 15 📞',
    'aide': 'Je peux vous aider avec : commande, paiement, livraison, retour, recherche, tailles, promos, abonnement. Posez votre question ! 🤖',
    'prix': 'Les prix varient par produit. Nos vêtements : 9,500 - 200,000 FCFA. Cherchez un article spécifique pour connaître son prix exact. 💰',
    'panier': 'Cliquez sur "Ajouter au panier" après avoir choisi la taille. Votre panier s\'affiche en haut. Modifiez la quantité ou supprimez des articles facilement. 🛍️',
    'code promo': 'Nous n\'avons pas de codes promo actuellement. Restez abonné pour -10% ! Nos offres du jour changeent régulièrement. 🎁',
    'frais de livraison': 'Livraison GRATUITE à Brazzaville et Pointe-Noire ! Pas de frais cachés, prix communiqué clairement. 🎉',
    'temps de livraison': '24-48h à Brazzaville et Pointe-Noire. Délai peut varier selon les conditions météo. Vous serez notifié par SMS/WhatsApp. ⏰',
    'suivi de commande': 'Après confirmation, vous recevrez un numéro de suivi par WhatsApp. Vous pouvez voir l\'état de votre livraison en temps réel. 📍',
    'problème de commande': 'Un souci ? Contactez-nous au +242 04 044 06 15 avec votre numéro de commande. Nous règlons tout rapidement ! 🆘',
    'garantie': 'Tous nos produits sont garantis qualité. Retour gratuit 48h si vous n\'êtes pas satisfait. Zéro risque ! ✅',
    'remboursement': 'Retour gratuit sous 48h. Remboursement effectué via le même moyen de paiement dans 3-5 jours. 💵',
    'authenticit': 'Tous nos produits sont 100% authentiques et proviennent de fournisseurs vérifiés. Qualité garantie. 🔐',
    'comment payer': 'MTN: Tapez *105# | Airtel: Tapez *128# | À la livraison: Payez le livreur. Tous les modes sont simples et sécurisés. 💳',
    'mtn money': 'MTN Money: tapez *105# sur votre téléphone MTN. Numéro destinataire: 064245946. Montant: votre total. Confirmez avec votre PIN. 📱',
    'airtel money': 'Airtel Money: tapez *128# sur votre téléphone Airtel. Numéro destinataire: 053521666. Montant: votre total. Confirmez avec votre PIN. 📱',
    'paiement à la livraison': 'Choisissez cette option lors de la commande. Le livreur vous donnera le produit, vous payez à ce moment. Simple et sûr ! 💰',
    'solde panier': 'Votre total s\'affiche en temps réel. Cliquez "Procéder à la commande" pour voir le récapitulatif final avant paiement. 💹',
    'créer compte': 'Aucun compte requis ! Commandez directement en remplissant votre nom, email, téléphone et adresse. Très rapide ! ⚡',
    'mon historique': 'Vous recevez un numéro de commande et confirmation par WhatsApp. Gardez-le pour suivi. Nous gardons tous les détails. 📋',
    'modifier commande': 'Modifiez avant de confirmer sur WhatsApp. Une fois envoyée au vendeur, contactez-nous au +242 04 044 06 15. ✏️',
    'annuler commande': 'Avant confirmation WhatsApp: modifiez votre panier. Après: contactez-nous immédiatement. Remboursement rapide ! ❌',
    'promotion': 'Consultez l\'onglet "Offres du jour" pour les meilleures promos. Changement quotidien ! 🌟',
    'newsletter': 'Abonnez-vous via la page "Abonnement" pour recevoir offres exclusives et -10% sur vos commandes ! 📧',
    'coupons': 'Aucun coupon actuellement. Notre programme d\'abonnement offre -10% directs sur chaque commande. 🎫',
    'chaussures': 'Pointures: 38-50. Nike, J.MWeston, John-Foster, Anax disponibles. Choix de la taille OBLIGATOIRE. 👟',
    'vêtements': 'Tailles: S-XXXL. T-shirts, chemises, vestes, bombers, pulls, jackets. Tous les styles, tous les budgets ! 👔',
    'pantalons': 'Tailles: 28-54. Pantalons tissu de qualité supérieure. Choix de taille OBLIGATOIRE avant achat. 👖',
    'tissus': 'Pagnes hollandais, Super Wax, Vlisco, Vasco. Parfaits pour vos créations. Qualité premium garantie ! 🧵',
    'catégories': 'Parcourez: Basket, Nike, T-shirt, Ensembles, Bombers, Pulls, Jackets, Vestes, Chaussures, Pagnes, Sandales. Tout en un ! 📂',
    'heure d\'ouverture': 'Disponibles 24/7 ! Commandez quand vous voulez. Notre service client répond du lundi-samedi: 8h-20h. 🕐',
    'whatsapp': 'Notre WhatsApp: +242 04 044 06 15. Écrivez-nous pour questions urgentes. Réponse rapide garantie ! 💬',
    'appel': 'Téléphone: +242 04 044 06 15 ou +242 05 352 16 83. Lun-Sam: 8h-20h. Écoutez nos équipes amicales ! ☎️',
    'email': 'Écrivez à: kbs.market25@gmail.com. Nous répondons en moins de 2h. Pour demandes formelles et devis. 📧',
    'facebook': 'Suivez-nous sur Facebook! Offres exclusives, vidéos produits, concours. Page: KBS Market. Rejoignez la communauté! 👍',
    'avis clients': 'Consultez nos avis dans l\'onglet "Commentaires". Clients satisfaits, produits approuvés. Laissez votre avis aussi ! ⭐',
    'qualité': 'Tous nos produits passent contrôle qualité strict. Fournisseurs vérifiés. Zéro compromis sur qualité! ✅',
    'marques': 'Nous proposons: Nike, J.MWeston, John-Foster, Anax, Vlisco, Super Wax. Marques reconnus et authentiques. 🏷️',
    'nouveau produit': 'Consultez "Nouveautés" pour dernières arrivages. Mises à jour régulières. Soyez abonné pour ne rien rater ! 🆕',
    'stock': 'Produits affichés = en stock. Si rupture rare, on vous prévient. Réservation possible sur demande. 📦',
    'où acheter': 'En ligne seulement ! Livraison à Brazzaville et Pointe-Noire. Pas de magasin physique. Digital first! 🌐',
    'international': 'Actuellement Congo seulement. Brazzaville et Pointe-Noire. Expansion prévue ! 🌍',
    'taxe': 'Tous les prix affichés INCLUENT les taxes. Zéro surprise à la caisse ! 🎯',
    'assurance': 'Produit assuré jusqu\'à livraison. Emballage protégé. Réclamation possible sous 48h. 🛡️',
    'condition de vente': 'Retour 48h gratuit. Produits originaux garantis. Paiement sécurisé. Consultez CGV complètes en footer. 📜',
    'confidentialité': 'Vos données personnelles sont protégées. Zéro partage, zéro spam. Politique privacy disponible. 🔒',
    'comment chercher': '1) Barre de recherche en haut, ou 2) Cliquez "Produits" et parcourez les catégories dans la sidebar. Super facile ! 🔎',
    'filtrer produits': 'Utilisez les catégories sidebar: Basket, Nike, T-shirt, Vestes, etc. Chaque catégorie affiche ses produits. 🎯',
    'produit indisponible': 'Hors stock? Écrivez-nous pour demander notification ou réservation. Réstock généralement en 3-7 jours. 📬',
    'commander sans compte': 'Oui! Aucun compte obligatoire. Remplissez juste nom, email, téléphone, adresse. Rapide et simple ! ⚡',
    'où sont mes infos': 'Confirmées par WhatsApp. La facture vous est envoyée par message. Gardez votre numéro de commande. 💌'
};

function toggleChatbot() {
    const widget = document.getElementById('chatbot-widget');
    const toggle = document.getElementById('chatbot-toggle');
    widget.classList.toggle('active');
}

function sendChatMessage() {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Ajouter le message de l'utilisateur
    addChatMessage(message, 'user');
    input.value = '';
    
    // Simuler une réponse IA
    setTimeout(() => {
        const response = generateChatbotResponse(message);
        addChatMessage(response, 'bot');
    }, 300);
}

function addChatMessage(message, sender) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageEl = document.createElement('div');
    messageEl.className = `chat-message ${sender}`;
    messageEl.textContent = message;
    messagesContainer.appendChild(messageEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateChatbotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Chercher une réponse correspondante
    for (let key in chatbotResponses) {
        if (lowerMessage.includes(key)) {
            return chatbotResponses[key];
        }
    }
    
    // Réponse par défaut intelligente
    const suggestions = ['commande', 'paiement', 'livraison', 'taille', 'retour', 'produit', 'panier', 'contact'];
    return `Je n\'ai pas trouvé réponse précise. Essayez: "${suggestions[Math.floor(Math.random() * suggestions.length)]}", "comment commander", "où trouver produit XYZ", "frais de livraison"... 😊`;
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

// Fonction de confirmation automatique des commandes
function sendOrderConfirmation(orderData, notificationMethod) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return; // Ne pas envoyer si pas connecté

    const orderNumber = 'CMD-' + Date.now();
    const confirmationMessage = `🛒 Confirmation de commande KBS Market

Bonjour ${user.name},

Votre commande n°${orderNumber} a été enregistrée avec succès !

📦 Détails de la commande:
${orderData.items.map(item => `- ${item.name} (${item.quantity}x) - ${item.price} FCFA`).join('\n')}

💰 Total: ${orderData.total} FCFA
📍 Adresse: ${orderData.address}
📞 Téléphone: ${orderData.phone}

⏰ Délai de livraison: 24-48h
💳 Mode de paiement: ${orderData.paymentMethod}

Merci pour votre confiance ! 🎉
KBS Market - +242 04 044 06 15`;

    // Sauvegarder la commande dans l'historique utilisateur
    const userHistory = JSON.parse(localStorage.getItem(`orderHistory_${user.email}`)) || [];
    userHistory.push({
        orderNumber,
        date: new Date().toISOString(),
        items: orderData.items,
        total: orderData.total,
        status: 'confirmée',
        notificationMethod
    });
    localStorage.setItem(`orderHistory_${user.email}`, JSON.stringify(userHistory));

    // Simulation des notifications selon la méthode choisie
    switch(notificationMethod) {
        case 'email':
            // Simulation email
            console.log('📧 Email envoyé à:', user.email);
            console.log('Sujet: Confirmation de commande KBS Market');
            console.log('Message:', confirmationMessage);
            alert(`✅ Confirmation envoyée par email à ${user.email}`);
            break;

        case 'sms':
            // Simulation SMS
            console.log('📱 SMS envoyé au:', user.phone || orderData.phone);
            console.log('Message:', confirmationMessage.substring(0, 160) + '...'); // Limite SMS
            alert(`✅ Confirmation envoyée par SMS au ${user.phone || orderData.phone}`);
            break;

        case 'whatsapp':
            // Simulation WhatsApp (déjà envoyé via sendOrder)
            console.log('💬 WhatsApp déjà envoyé avec les détails de commande');
            alert('✅ Confirmation envoyée via WhatsApp');
            break;

        default:
            // Par défaut WhatsApp
            console.log('💬 Confirmation WhatsApp par défaut');
            alert('✅ Confirmation envoyée via WhatsApp');
    }

    // Afficher la confirmation dans l'interface
    showOrderConfirmation(orderNumber, orderData);
}

function showOrderConfirmation(orderNumber, orderData) {
    const modal = document.createElement('div');
    modal.className = 'order-confirmation-modal';
    modal.innerHTML = `
        <div class="confirmation-content">
            <h2>🎉 Commande Confirmée !</h2>
            <p><strong>Numéro de commande:</strong> ${orderNumber}</p>
            <p><strong>Total:</strong> ${orderData.total} FCFA</p>
            <p><strong>Adresse:</strong> ${orderData.address}</p>
            <p><strong>Téléphone:</strong> ${orderData.phone}</p>
            <p>Vous recevrez une confirmation par votre méthode préférée.</p>
            <button onclick="this.parentElement.parentElement.remove()">Fermer</button>
        </div>
    `;
    document.body.appendChild(modal);
}

