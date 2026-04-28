/**
 * NEUSHOP - Checkout Logic
 */
document.addEventListener('DOMContentLoaded', () => {
    const cart = JSON.parse(localStorage.getItem('neuShopCart')) || [];
    const summaryContainer = document.getElementById('checkoutSummaryList');
    const finalTotalEl = document.getElementById('finalTotal');
    const checkoutForm = document.getElementById('checkoutForm');

    // 1. Kiểm tra giỏ hàng
    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống. Quay lại mua sắm nhé!');
        window.location.href = 'index.html';
        return;
    }

    // 2. Render danh sách tóm tắt
    const formatPrice = (p) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p);

    summaryContainer.innerHTML = cart.map(item => `
        <div class="summary-item">
            <img src="${item.image}" onerror="this.src='assets/img/neu.jpg'">
            <div style="flex-grow: 1;">
                <div style="font-weight: 600; font-size: 0.9rem;">${item.name}</div>
                <small style="color: #666;">Size: ${item.size || 'N/A'}</small>
                <div style="color: var(--primary-color); font-weight: 500;">${formatPrice(item.price)}</div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    finalTotalEl.textContent = formatPrice(total);

    // 3. Xử lý Đặt hàng
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const orderData = {
            orderId: 'NEU-' + Math.floor(100000 + Math.random() * 900000),
            date: new Date().toLocaleString('vi-VN'),
            customer: {
                name: document.getElementById('custName').value,
                phone: document.getElementById('custPhone').value,
                point: document.getElementById('deliveryPoint').value,
                note: document.getElementById('orderNote').value
            },
            items: cart,
            total: total,
            payment: document.querySelector('input[name="payment"]:checked').value,
            status: 'Chờ xác nhận'
        };

        // Lưu vào danh sách đơn hàng toàn hệ thống
        const allOrders = JSON.parse(localStorage.getItem('neuOrders')) || [];
        allOrders.unshift(orderData);
        localStorage.setItem('neuOrders', JSON.stringify(allOrders));

        // Xóa giỏ hàng sau khi đặt thành công
        localStorage.removeItem('neuShopCart');

        // Hiển thị thông báo và chuyển hướng
        alert(`Chúc mừng ${orderData.customer.name}! Đơn hàng ${orderData.orderId} đã được ghi nhận. Chúng mình sẽ sớm liên hệ qua SĐT ${orderData.customer.phone}.`);
        window.location.href = 'index.html';
    });
});