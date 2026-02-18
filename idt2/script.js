const menu = [
    { id: 1, cat: 'coffee', name: 'Monsoon Malabar (Hot)', price: 280, desc: 'Single origin, notes of dark chocolate and spice.', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600' },
    { id: 2, cat: 'plates', name: 'Smashed Avocado & Dukkha', price: 420, desc: 'Sourdough, desi-spiced dukkha, and radish.', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600' },
    { id: 3, cat: 'coffee', name: 'Iced Rose Latte', price: 310, desc: 'Signature espresso with organic rose water syrup.', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600' },
    { id: 4, cat: 'plates', name: 'Truffle Mushroom Melt', price: 380, desc: 'Wild mushrooms, truffle oil, and aged cheddar.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600' }
];

let cart = [];

function renderMenu(cat, btn) {
    const container = document.getElementById('menu-container');
    if(btn) {
        document.querySelectorAll('.t-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
    
    const items = cat === 'all' ? menu : menu.filter(i => i.cat === cat);
    
    container.innerHTML = items.map(i => `
        <div class="item-card">
            <div class="img-wrap"><img src="${i.img}"></div>
            <h3>${i.name}</h3>
            <p>${i.desc}</p>
            <div class="price-row">
                <span class="price">₹${i.price}</span>
                <button class="add-small" onclick="addToCart(${i.id})">ADD TO BAG</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = menu.find(i => i.id === id);
    cart.push(item);
    document.getElementById('count').innerText = cart.length;
    updateCart();
}

function updateCart() {
    const total = cart.reduce((s, i) => s + i.price, 0);
    document.getElementById('total-price').innerText = `₹${total}`;
    document.getElementById('cart-items').innerHTML = cart.map(i => `
        <div style="display:flex; justify-content:space-between; margin-bottom:20px;">
            <div>
                <div style="font-weight:600">${i.name}</div>
                <div style="font-size:0.8rem; color:#828E82">₹${i.price}</div>
            </div>
        </div>
    `).join('');
}

function toggleCart() { document.getElementById('cart-panel').classList.toggle('active'); }

function checkout() {
    const msg = `New Order: ${cart.map(i => i.name).join(', ')}. Total: ₹${cart.reduce((s,i)=>s+i.price,0)}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`);
}

renderMenu('all');