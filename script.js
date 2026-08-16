const formSection = document.getElementById('form-section');
const qrSection = document.getElementById('qr-section');
const generateQRBtn = document.getElementById('generateQRBtn');
const backBtn = document.getElementById('backBtn');

const amountInput = document.getElementById('amount');
const messageInput = document.getElementById('message');
const donorNameInput = document.getElementById('donorName');
const charCount = document.querySelector('.char-count');
const presetBtns = document.querySelectorAll('.preset-btn');

// Thông tin ngân hàng của bạn
const BANK_ID = 'MB';
const ACCOUNT_NO = '00000275296868';
const ACCOUNT_NAME = 'BUI DAI PHONG';

// Xử lý đếm ký tự
messageInput.addEventListener('input', () => {
    const len = messageInput.value.length;
    charCount.textContent = `${len} / 250`;
});

// Xử lý nút bấm số tiền
presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        amountInput.value = btn.getAttribute('data-val');
        // Xóa active ở các nút khác
        presetBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

amountInput.addEventListener('input', () => {
    presetBtns.forEach(b => b.classList.remove('active'));
});

// Hàm tạo mã ngẫu nhiên (Ví dụ: BDP123)
function generateRandomCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'BDP';
    for (let i = 0; i < 4; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// Định dạng tiền tệ
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
}

// Tạo QR
generateQRBtn.addEventListener('click', () => {
    const amount = parseInt(amountInput.value);
    if (!amount || amount < 1000) {
        alert('Vui lòng nhập số tiền tối thiểu 1.000đ');
        return;
    }

    const transactionCode = generateRandomCode();
    
    // Tạo link QR từ VietQR
    const qrUrl = `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact.png?amount=${amount}&addInfo=${transactionCode}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`;
    
    // Hiển thị lên UI
    document.getElementById('qr-image').src = qrUrl;
    document.getElementById('display-amount').textContent = formatCurrency(amount);
    document.getElementById('display-code').textContent = transactionCode;
    document.getElementById('display-code-2').textContent = `"${transactionCode}"`;

    // Chuyển màn hình
    formSection.classList.add('hidden');
    qrSection.classList.remove('hidden');

    // Lưu thông tin tạm thời (Để dành cho lúc làm Backend)
    const donorData = {
        name: donorNameInput.value || 'Ẩn danh',
        amount: amount,
        message: messageInput.value || '',
        code: transactionCode,
        timestamp: new Date().getTime()
    };
    console.log("Đang chờ thanh toán cho:", donorData);
    
    startCountdown(15 * 60); // 15 phút
});

backBtn.addEventListener('click', () => {
    qrSection.classList.add('hidden');
    formSection.classList.remove('hidden');
});

// Đếm ngược
let countdownTimer;
function startCountdown(seconds) {
    clearInterval(countdownTimer);
    const display = document.getElementById('countdown');
    
    countdownTimer = setInterval(() => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        display.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        
        if (seconds <= 0) {
            clearInterval(countdownTimer);
            display.textContent = "Hết hạn";
            // backBtn.click();
        }
        seconds--;
    }, 1000);
}
