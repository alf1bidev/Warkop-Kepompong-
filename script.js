let products = [
    { id: 1, name: "Indomie Spesial Kepompong", category: "Makanan", price: 15000, img: "🍜" },
    { id: 2, name: "Pancong Lumer Keju Meler", category: "Makanan", price: 12000, img: "🥞" },
    { id: 3, name: "Es Kopi Susu Aren Gede", category: "Minuman", price: 14000, img: "☕" },
    { id: 4, name: "Es Teh Manis Jumbo Royal", category: "Minuman", price: 6000, img: "🥤" },
];

let cart = [];
let incomingOrders = []; 
let currentRole = 'customer'; 
let currentMethod = 'offline'; 
let lastAdminUsed = 1; 

// --- LOGIN SYSTEM ---
function openLoginModal() {
    if (currentRole === 'admin') return;
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-error').classList.add('hidden');
}
function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
}
function submitLogin() {
    const user = document.getElementById('login-user').value.trim();
    const pass = document.getElementById('login-pass').value;

    if (user === "contoh" && pass === "123") {
        currentRole = 'admin';
        closeLoginModal();
        applyRoleUI();
    } else {
        document.getElementById('login-error').classList.remove('hidden');
    }
}
function switchToCustomer() {
    currentRole = 'customer';
    applyRoleUI();
}
function applyRoleUI() {
    const adminPanel = document.getElementById('admin-panel');
    const cartBox = document.getElementById('cart-box');
    const methodSelector = document.getElementById('method-selector');
    const cartBlocked = document.getElementById('cart-admin-blocked');
    
    if (currentRole === 'admin') {
        if (adminPanel) adminPanel.classList.remove('hidden');
        if (cartBox) cartBox.classList.add('hidden');
        if (methodSelector) methodSelector.classList.add('hidden');
        if (cartBlocked) cartBlocked.classList.remove('hidden');
        renderAdminOrders();
    } else {
        if (adminPanel) adminPanel.classList.add('hidden');
        if (cartBox) cartBox.classList.remove('hidden');
        if (methodSelector) methodSelector.classList.remove('hidden');
        if (cartBlocked) cartBlocked.classList.add('hidden');
    }
    renderMenu();
}

// --- METHOD HANDLE ---
function switchMethod(method) {
    currentMethod = method;
    const btnOffline = document.getElementById('btn-method-offline');
    const btnOnline = document.getElementById('btn-method-online');
    const badgeMethod = document.getElementById('badge-method');
    
    if (method === 'offline') {
        btnOffline.className = "flex-1 py-2.5 rounded-xl bg-amber-500 text-neutral-950 font-bold text-center cursor-pointer";
        btnOnline.className = "flex-1 py-2.5 rounded-xl text-neutral-400 text-center cursor-pointer";
        badgeMethod.innerText = "Offline";
    } else {
        btnOnline.className = "flex-1 py-2.5 rounded-xl bg-amber-500 text-neutral-950 font-bold text-center cursor-pointer";
        btnOffline.className = "flex-1 py-2.5 rounded-xl text-neutral-400 text-center cursor-pointer";
        badgeMethod.innerText = "Via Online";
    }
    renderInputFields();
}

function renderInputFields() {
    const container = document.getElementById('dynamic-input-container');
    if (!container) return;
    
    if (currentMethod === 'offline') {
        container.innerHTML = `
            <div>
                <label class="block text-xs text-neutral-400 mb-1.5 font-medium">Nomor Meja Tempat Duduk:</label>
                <input type="text" id="input-offline-table" placeholder="Contoh: Meja 05" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-sm text-neutral-100 focus:outline-none focus:border-amber-500">
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="space-y-3 animate-fade">
                <div>
                    <label class="block text-xs text-neutral-400 mb-1.5 font-medium">Nomor WhatsApp Anda:</label>
                    <input type="text" id="input-online-phone" placeholder="Contoh: +6281234567890" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-sm text-neutral-100 focus:outline-none focus:border-amber-500">
                </div>
                <div>
                    <label class="block text-xs text-neutral-400 mb-1.5 font-medium">Alamat Lengkap Pengiriman:</label>
                    <textarea id="input-online-address" rows="2" placeholder="Tulis alamat jalan..." class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-sm text-neutral-100 focus:outline-none focus:border-amber-500"></textarea>
                </div>
            </div>
        `;
    }
}

// --- ORDER PROCESSOR ---
function processCheckout() {
    if (cart.length === 0) {
        alert('Keranjang Anda masih kosong.');
        return;
    }

    // ALUR A: MAKAN DI SINI (OFFLINE) -> PESANAN DI PROSES HANGAT & NYAMAN
    if (currentMethod === 'offline') {
        const tableField = document.getElementById('input-offline-table');
        const tableNum = tableField ? tableField.value.trim() : "";
        if (!tableNum) {
            alert('Silakan masukkan nomor meja Anda!');
            return;
        }

        const orderId = incomingOrders.length + 1;
        let orderDetails = [];
        let totalBiaya = 0;
        
        cart.forEach(item => {
            const liveProd = products.find(p => p.id === item.id) || item;
            orderDetails.push(`${item.name} (${item.qty}x)`);
            totalBiaya += liveProd.price * item.qty;
        });

        incomingOrders.unshift({
            id: orderId,
            table: tableNum,
            items: orderDetails.join(', '),
            total: totalBiaya,
            time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        });

        // Notifikasi Balasan yang Hangat & Nyaman untuk Pengunjung
        alert(`✨ Pesanan Anda Berhasil Diterima! ✨\n\nTerima kasih banyak sudah memesan di Warkop Kepompong. Pesanan Anda saat ini sedang langsung diproses dan dibuatkan dengan sepenuh hati oleh tim dapur kami.\n\nSilakan bersantai dan menunggu beberapa saat ya, pesanan hangat akan segera diantar ke ${tableNum}. Selamat menikmati suasana! ☕😊`);
        
        cart = [];
        renderCart();
        return;
    }

    // ALUR B: VIA ONLINE -> DIARAHKAN LANGSUNG KE WA ADMIN (+62813-1553-6975)
    const phoneField = document.getElementById('input-online-phone');
    const addressField = document.getElementById('input-online-address');
    const phone = phoneField ? phoneField.value.trim() : "";
    const address = addressField ? addressField.value.trim() : "";
    
    if (!phone || !address) {
        alert('Mohon lengkapi data kontak WA dan alamat Anda!');
        return;
    }

    let msg = `*NOTA ORDER - WARKOP KEPOMPONG*\n==============================\n`;
    msg += `Metode: Via Online (Delivery)\n`;
    msg += `WA Pemesan: ${phone}\n`;
    msg += `Alamat Kirim: ${address}\n==============================\nDaftar Menu:\n`;

    let total = 0;
    cart.forEach(item => {
        const liveProd = products.find(p => p.id === item.id) || item;
        msg += `• ${item.name} (${item.qty}x) -> Rp ${(liveProd.price * item.qty).toLocaleString('id-ID')}\n`;
        total += liveProd.price * item.qty;
    });

    msg += `==============================\n*TOTAL AKHIR: Rp ${total.toLocaleString('id-ID')}*\n\n_Pesanan via online web._`;

    // Sistem Rotasi antara Nomor Utama Admin (+6281315536975) dan Admin Cadangan (+62812-2250-5239)
    const admin1 = "6281315536975";
    const admin2 = "62812-2250-5239";
    let targetAdmin = (lastAdminUsed === 1) ? admin1 : admin2;
    lastAdminUsed = (lastAdminUsed === 1) ? 2 : 1;

    // Menggunakan skema wa.me resmi terbungkus HTTPS murni agar langsung meluncur ke aplikasi WA HP tanpa error
    const finalLink = `https://wa.me/${targetAdmin}?text=${encodeURIComponent(msg)}`;
    window.open(finalLink, '_blank');
}

// --- RENDER COMPONENT ---
function renderAdminOrders() {
    const listContainer = document.getElementById('admin-orders-list');
    const badge = document.getElementById('order-badge-count');
    if (!listContainer) return;

    if (badge) badge.innerText = `${incomingOrders.length} Pesanan`;

    if (incomingOrders.length === 0) {
        listContainer.innerHTML = `<p class="italic text-center py-8">Belum ada pesanan makan di tempat saat ini.</p>`;
        return;
    }

    listContainer.innerHTML = '';
    incomingOrders.forEach(ord => {
        const itemRow = document.createElement('div');
        itemRow.className = "bg-neutral-900 border border-neutral-800 p-3 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2";
        itemRow.innerHTML = `
            <div>
                <p class="font-bold text-amber-500">📍 [${ord.time}] - ${ord.table}</p>
                <p class="text-neutral-300 font-medium">${ord.items}</p>
            </div>
            <div class="text-right w-full sm:w-auto border-t sm:border-t-0 border-neutral-800 pt-2 sm:pt-0">
                <span class="font-bold block text-emerald-500">Rp ${ord.total.toLocaleString('id-ID')}</span>
                <button onclick="finishOrder(${ord.id})" class="text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800 px-2.5 py-1 rounded-md mt-1 hover:bg-emerald-900 transition-all cursor-pointer">Selesai / Antar</button>
            </div>
        `;
        listContainer.appendChild(itemRow);
    });
}

function finishOrder(id) {
    incomingOrders = incomingOrders.filter(o => o.id !== id);
    renderAdminOrders();
}

function renderMenu() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;
    grid.innerHTML = '';

    products.forEach(p => {
        const card = document.createElement('div');
        card.className = "bg-neutral-900 border border-neutral-800 rounded-2xl p-5 flex flex-col justify-between hover:border-neutral-700 transition-all";
        
        let acts = (currentRole === 'customer') 
            ? `<button onclick="addToCart(${p.id})" class="w-full mt-4 bg-neutral-800 hover:bg-amber-500 hover:text-neutral-950 text-amber-500 font-bold py-2.5 rounded-xl text-xs cursor-pointer">Tambah Pesanan</button>`
            : `
                <div class="mt-4 pt-3 border-t border-neutral-800 space-y-2">
                    <label class="block text-[10px] text-neutral-500 font-bold">UBAH HARGA (Rp):</label>
                    <div class="flex gap-2">
                        <input type="number" value="${p.price}" oninput="updatePrice(${p.id}, this.value)" class="w-full bg-neutral-950 text-xs border border-neutral-800 rounded-lg px-2 py-1 text-amber-500 focus:outline-none">
                        <button onclick="deleteProduct(${p.id})" class="text-xs bg-red-950 text-red-400 border border-red-900 px-2 rounded-lg cursor-pointer">Hapus</button>
                    </div>
                </div>
            `;

        card.innerHTML = `
            <div class="flex items-start justify-between">
                <div class="space-y-1">
                    <span class="text-[10px] uppercase font-bold text-neutral-400 bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800">${p.category}</span>
                    <h4 class="font-bold text-sm text-neutral-200 pt-1">${p.name}</h4>
                    <p class="text-amber-500 font-bold text-sm">Rp ${p.price.toLocaleString('id-ID')}</p>
                </div>
                <span class="text-2xl p-2 bg-neutral-950 border border-neutral-800 rounded-xl">${p.img}</span>
            </div>
            ${acts}
        `;
        grid.appendChild(card);
    });
}

function addProduct(e) {
    e.preventDefault();
    const name = document.getElementById('prod-name').value.trim();
    const category = document.getElementById('prod-category').value;
    const price = parseInt(document.getElementById('prod-price').value);

    if(!name || isNaN(price)) return;
    const icons = category === 'Makanan' ? ['🍜', '🥞', '🥪'] : ['☕', '🥤', '🍹'];
    products.push({ id: Date.now(), name, category, price, img: icons[0] });
    document.getElementById('product-form').reset();
    renderMenu();
}

function updatePrice(id, val) {
    const p = products.find(prod => prod.id === id);
    if (p && !isNaN(parseInt(val))) {
        p.price = parseInt(val);
        updateCartTotals();
    }
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    cart = cart.filter(c => c.id !== id);
    renderMenu();
    renderCart();
}

function addToCart(id) {
    const p = products.find(prod => prod.id === id);
    if (!p) return;
    const c = cart.find(item => item.id === id);
    if (c) { c.qty++; } else { cart.push({ ...p, qty: 1 }); }
    renderCart();
}

function changeQty(id, d) {
    const c = cart.find(item => item.id === id);
    if (c) { c.qty += d; if (c.qty <= 0) cart = cart.filter(item => item.id !== id); }
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-items');
    if (!container) return;
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p class="text-xs text-neutral-500 italic text-center py-6">Keranjang kosong. Yuk isi pesanan!</p>';
        updateCartTotals();
        return;
    }

    cart.forEach(item => {
        const liveProd = products.find(p => p.id === item.id) || item;
        const div = document.createElement('div');
        div.className = "flex items-center justify-between bg-neutral-950 p-2.5 rounded-xl border border-neutral-800 text-xs";
        div.innerHTML = `
            <div>
                <p class="font-semibold text-neutral-300">${item.name}</p>
                <p class="text-amber-500 font-bold">Rp ${(liveProd.price * item.qty).toLocaleString('id-ID')}</p>
            </div>
            <div class="flex items-center gap-2 bg-neutral-900 px-2 py-1 rounded-lg border border-neutral-800">
                <button onclick="changeQty(${item.id}, -1)" class="text-neutral-400 font-extrabold px-1 cursor-pointer">-</button>
                <span class="font-bold text-neutral-200">${item.qty}</span>
                <button onclick="changeQty(${item.id}, 1)" class="text-neutral-400 font-extrabold px-1 cursor-pointer">+</button>
            </div>
        `;
        container.appendChild(div);
    });
    updateCartTotals();
}

function updateCartTotals() {
    let total = 0, count = 0;
    cart.forEach(item => {
        const liveProd = products.find(p => p.id === item.id) || item;
        total += liveProd.price * item.qty; count += item.qty;
    });
    const t = document.getElementById('cart-total'), c = document.getElementById('cart-count');
    if (t) t.innerText = `Rp ${total.toLocaleString('id-ID')}`;
    if (c) c.innerText = count;
}

document.addEventListener("DOMContentLoaded", () => {
    renderMenu();
    renderCart();
    renderInputFields();
});
