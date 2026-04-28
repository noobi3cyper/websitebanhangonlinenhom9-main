document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. STATE MANAGEMENT & INITIALIZATION
    // ==========================================

    function initDatabase() {
        if (!localStorage.getItem('neuProducts')) {
            const initialData = [
                // --- TRANG PHỤC ---
                { id: 101, type: 'TRANG_PHUC', name: "Áo Bomber NEU - Heritage", price: 450000, size: "L", condition: "Mới 100%", image: "assets/uploads/image_4f735d.jpg", seller: "NEU Store", desc: "Phiên bản giới hạn logo thêu sắc nét." },
                { id: 102, type: 'TRANG_PHUC', name: "Áo Phông Thể Dục NEU", price: 120000, size: "M", condition: "Mới 100%", image: "https://placehold.co/500x500?text=Ao+The+Duc+NEU", seller: "NEU Store", desc: "Chất liệu thun lạnh thoáng mát." },

                // --- PHỤ KIỆN ---
                { id: 201, type: 'PHU_KIEN', name: "Dây Đeo Thẻ NEU Lụa", price: 35000, size: "Free Size", condition: "Mới 100%", image: "https://placehold.co/500x500?text=Day+Deo+The+NEU", seller: "NEU Store", desc: "Màu xanh đặc trưng NEU, móc khóa chắc chắn." },
                { id: 202, type: 'PHU_KIEN', name: "Túi Tote Canvas NEU", price: 95000, size: "Free Size", condition: "Mới 100%", image: "https://placehold.co/500x500?text=Tui+Tote+Canvas", seller: "NEU Store", desc: "Túi vải dày dặn, đựng vừa laptop 14-inch." },
                { id: 203, type: 'PHU_KIEN', name: "Sổ Tay Chấm Bi NEU", price: 65000, size: "A5", condition: "Mới 100%", image: "https://placehold.co/500x500?text=So+Tay+NEU", seller: "NEU Store", desc: "Sổ tay định lượng 100gsm chống thấm mực." },

                // --- ĐỒ LƯU NIỆM ---
                { id: 301, type: 'DO_LUU_NIEM', name: "Gấu Bông Cử Nhân NEU", price: 185000, size: "30cm", condition: "Mới 100%", image: "https://bizweb.dktcdn.net/100/393/295/products/gau-bong-cu-nhan-10-1635398246726.jpg", seller: "NEU Store", desc: "Chất liệu bông gòn cao cấp, mặc áo cử nhân logo trường." },
                { id: 302, type: 'DO_LUU_NIEM', name: "Ly Sứ NEU - Classy Blue", price: 65000, size: "350ml", condition: "Mới 100%", image: "https://placehold.co/500x500?text=Ly+Su+NEU", seller: "NEU Store", desc: "Ly sứ tráng men cao cấp, in logo chìm tinh tế." },
                { id: 303, type: 'DO_LUU_NIEM', name: "Bình Giữ Nhiệt K64", price: 220000, size: "500ml", condition: "Mới 100%", image: "https://placehold.co/500x500?text=Binh+Giu+Nhiet+NEU", seller: "NEU Store", desc: "Inox 304 an toàn, giữ nhiệt 12h liên tục." }
            ];
            localStorage.setItem('neuProducts', JSON.stringify(initialData));
        }

        if (!localStorage.getItem('mockUsers')) {
            const users = [
                { email: 'admin@st.neu.edu.vn', password: '123', name: 'Admin' },
                { email: 'student@st.neu.edu.vn', password: '123', name: 'Sinh Viên NEU' }
            ];
            localStorage.setItem('mockUsers', JSON.stringify(users));
        }
    }

    initDatabase();

    let products = JSON.parse(localStorage.getItem('neuProducts')) || [];
    let cart = JSON.parse(localStorage.getItem('neuShopCart')) || [];

    const productGrid = document.getElementById('productGrid');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItemsContainer = document.getElementById('cartItems');
    const formatPrice = (p) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p);

    // ==========================================
    // 2. RENDER ENGINE
    // ==========================================

    const renderCard = (item) => {
        let badgeClass = '', typeText = '';
        switch(item.type) {
            case 'TRANG_PHUC': badgeClass = 'badge-official'; typeText = 'Trang phục'; break;
            case 'PHU_KIEN': badgeClass = 'badge-service'; typeText = 'Phụ kiện'; break;
            case 'DO_LUU_NIEM': badgeClass = 'badge-club'; typeText = 'Đồ lưu niệm'; break;
            default: badgeClass = 'badge-official'; typeText = 'Sản phẩm';
        }

        const isSubPage = window.location.pathname.includes('/pages/');
        const detailLink = isSubPage ? `product-detail.html?id=${item.id}` : `product-detail.html?id=${item.id}`;

        return `
        <div class="product-card">
            <a href="${detailLink}">
                <div class="product-img">
                    <span class="badge ${badgeClass}">${typeText}</span>
                    <img src="${isSubPage && !item.image.startsWith('http') ? '../' + item.image : item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/500x500?text=NEUHUB'">
                </div>
            </a>
            <div class="product-info">
                <div class="product-seller"><i class="fa-solid fa-store"></i> ${item.seller}</div>
                <a href="${detailLink}"><h3 class="product-title">${item.name}</h3></a>
                ${item.size ? `<small style="display:block; color:#666; margin-bottom:4px;">Size: ${item.size}</small>` : ''}
                <div class="product-price">${formatPrice(item.price)}</div>
                <p style="font-size: 0.85rem; color: #666; margin-top: 8px; flex-grow: 1; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                    ${item.desc}
                </p>
                <button class="btn btn-primary btn-block btn-add-cart" data-id="${item.id}" style="margin-top: 15px; font-size: 0.9rem;">
                    <i class="fa-solid fa-cart-plus"></i> Thêm vào giỏ
                </button>
            </div>
        </div>`;
    };

    window.renderCard = renderCard; // Export để dùng ở các trang khác

    const displayItems = (filter = 'all') => {
        if (!productGrid) return;
        const filtered = filter === 'all' ? products : products.filter(p => p.type === filter);
        productGrid.innerHTML = filtered.length ? filtered.map(renderCard).join('') : '<p style="grid-column:1/-1; text-align:center; padding:3rem; color:#666;">Chưa có sản phẩm nào.</p>';
    };

    // ==========================================
    // 3. CART LOGIC
    // ==========================================

    const updateCartUI = () => {
        document.querySelectorAll('.cart-count').forEach(el => el.textContent = cart.length);
        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<div style="text-align:center; padding: 2rem; color: #6b7280;">Giỏ hàng trống.</div>`;
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item" style="display:flex; gap:10px; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
                    <img src="${item.image}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                    <div style="flex-grow: 1;">
                        <h4 style="font-size: 0.9rem;">${item.name}</h4>
                        <div style="color: var(--primary-color); font-weight: bold;">${formatPrice(item.price)}</div>
                        <button class="btn-remove-item" data-id="${item.id}" style="border:none; background:none; color:red; cursor:pointer; font-size:0.8rem;">Xóa</button>
                    </div>
                </div>
            `).join('');
        }
        const totalEl = document.getElementById('cartTotal');
        if (totalEl) totalEl.textContent = formatPrice(cart.reduce((sum, item) => sum + item.price, 0));
    };

    const toggleCart = () => {
        cartSidebar?.classList.toggle('active');
        cartOverlay?.classList.toggle('active');
    };

    // ==========================================
    // 4. AUTH & RBAC SYSTEM
    // ==========================================

    const updateAuthUI = () => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        const unauthMenu = document.getElementById('unauthMenu');
        const authMenu = document.getElementById('authMenu');
        const dynamicUserActions = document.getElementById('dynamicUserActions');
        const userGreeting = document.getElementById('userGreeting');

        if (currentUser) {
            if(unauthMenu) unauthMenu.style.display = 'none';
            if(authMenu) authMenu.style.display = 'block';
            if(userGreeting) {
                userGreeting.innerText = `Chào, ${currentUser.name}`;
                userGreeting.style.display = 'inline-block';
            }

            let isSub = window.location.pathname.includes('/pages/');
            let menuContent = `<a href="#" class="dropdown-item"><i class="fa-solid fa-user-gear"></i> Tài khoản</a>`;
            if (currentUser.email === 'admin@st.neu.edu.vn') {
                menuContent += `<a href="${isSub ? '../' : ''}admin.html" class="dropdown-item" style="color:var(--primary-color); font-weight:700;"><i class="fa-solid fa-shield-halved"></i> Quản lý hệ thống</a>`;
            }
            menuContent += `<hr><a href="#" id="logoutBtn" class="dropdown-item" style="color:#ef4444;"><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</a>`;
            if(dynamicUserActions) dynamicUserActions.innerHTML = menuContent;

            document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('currentUser');
                window.location.reload();
            });
        } else {
            if(unauthMenu) unauthMenu.style.display = 'block';
            if(authMenu) authMenu.style.display = 'none';
            if(userGreeting) userGreeting.style.display = 'none';
        }
    };

    // ==========================================
    // 5. EVENT LISTENERS
    // ==========================================

    document.addEventListener('click', (e) => {
        if (e.target.closest('#searchToggleBtn')) {
            e.stopPropagation();
            document.getElementById('searchDropdown')?.classList.toggle('active');
            document.getElementById('searchInput')?.focus();
        }

        const addBtn = e.target.closest('.btn-add-cart');
        if (addBtn) {
            const id = parseInt(addBtn.dataset.id);
            const product = products.find(p => p.id === id);
            if (product && !cart.find(i => i.id === id)) {
                cart.push(product);
                localStorage.setItem('neuShopCart', JSON.stringify(cart));
                updateCartUI();
            }
            if (!cartSidebar?.classList.contains('active')) toggleCart();
        }

        if (e.target.closest('.btn-remove-item')) {
            cart = cart.filter(i => i.id !== parseInt(e.target.closest('.btn-remove-item').dataset.id));
            localStorage.setItem('neuShopCart', JSON.stringify(cart));
            updateCartUI();
        }

        if (e.target.closest('#cartBtn') || e.target.closest('#closeCartBtn') || e.target === cartOverlay) toggleCart();

        if (e.target.closest('#userDropdownBtn')) {
            e.stopPropagation();
            document.getElementById('userDropdownMenu')?.classList.toggle('show');
        }

        const filterBtn = e.target.closest('.filter-btn');
        if (filterBtn) {
            document.querySelector('.filter-btn.active')?.classList.remove('active');
            filterBtn.classList.add('active');
            displayItems(filterBtn.dataset.category);
        }

        if (!e.target.closest('.search-container')) document.getElementById('searchDropdown')?.classList.remove('active');
        if (!e.target.closest('.user-dropdown-container')) document.getElementById('userDropdownMenu')?.classList.remove('show');
    });

    document.getElementById('dropdownLoginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('mockUsers'));
        const user = users.find(u => u.email === document.getElementById('loginEmail').value && u.password === document.getElementById('loginPassword').value);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            updateAuthUI();
            document.getElementById('userDropdownMenu')?.classList.remove('show');
        } else alert("Sai thông tin đăng nhập!");
    });

    const handleSearch = () => {
        const query = document.getElementById('searchInput')?.value.trim().toLowerCase();
        if (query) {
            const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query));
            if (productGrid) productGrid.innerHTML = filtered.length ? filtered.map(renderCard).join('') : '<p style="grid-column:1/-1; text-align:center; padding:2rem;">Không tìm thấy.</p>';
            document.getElementById('searchDropdown')?.classList.remove('active');
        }
    };
    document.getElementById('executeSearchBtn')?.addEventListener('click', handleSearch);
    document.getElementById('searchInput')?.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearch(); });

    // ==========================================
    // 6. INITIALIZE
    // ==========================================
    updateAuthUI();
    updateCartUI();

    // Slider Logic
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('sliderDots');
    if (slides.length && dotsContainer) {
        let current = 0;
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.onclick = () => {
                slides[current].classList.remove('active');
                current = i;
                slides[current].classList.add('active');
                document.querySelectorAll('.dot').forEach((d, idx) => d.classList.toggle('active', idx === current));
            };
            dotsContainer.appendChild(dot);
        });
        setInterval(() => {
            slides[current].classList.remove('active');
            current = (current + 1) % slides.length;
            slides[current].classList.add('active');
            document.querySelectorAll('.dot').forEach((d, idx) => d.classList.toggle('active', idx === current));
        }, 5000);
    }

    if (productGrid) displayItems(productGrid.getAttribute('data-default-filter') || 'all');
});
window.showToast = (message, type = 'success') => {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    if(type === 'error') toast.style.borderColor = '#ef4444';
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}" style="color: ${type === 'success' ? 'var(--primary-color)' : '#ef4444'}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};