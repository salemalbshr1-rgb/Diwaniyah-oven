// Menu Data
const menuItems = [
    // خبز التنور
    { id: 1, name: 'خبز عادي', category: 'bread', price: '2 ريال', description: 'خبز تنور طازج يُخبز يومياً', emoji: '🍞' },
    { id: 2, name: 'خبز بالسمن البلدي', category: 'bread', price: '3 ريال', description: 'خبز تنور طازج بالسمن البلدي الفاخر', emoji: '🫓' },
    
    // فطائر الجبن
    { id: 3, name: 'فطيرة جبن سائل', category: 'pastries', price: '8 ريال', description: 'فطيرة جبن سائل بخبز طري ومخبوز على التنور، تقدم ساخنة وبنكهة الجبنة الذائبة', emoji: '🧀' },
    { id: 4, name: 'فطيرة جبن مثلثات', category: 'pastries', price: '8 ريال', description: 'فطيرة جبن مثلثات على خبز تنور، مقرمشة من برا ودبيان جبن من جوا، نكهة ما تقاوم', emoji: '🥐' },
    { id: 5, name: 'فطيرة جبن شيدر', category: 'pastries', price: '8 ريال', description: 'فطيرة مخبوزة على خبز التنور البلدي، محشوة بجبن شيدر يذوب بحرارة التنور ويعطيك طعم غني وقوي', emoji: '🧈' },
    { id: 6, name: 'فطيرة جبن كبيري', category: 'pastries', price: '9 ريال', description: 'فطيرة كبيري كريمية، على خبز تنور طري ومقرمش من الأطراف - طعم رايق ودافي', emoji: '🥖' },
    { id: 7, name: 'فطيرة لبنه', category: 'pastries', price: '9 ريال', description: 'فطيرة محشوة بلبنة ناعمة وطازجة، ومخبوزة على خبز تنور دافي وطري، بطعم خفيف ومنعش', emoji: '🥛' },
    { id: 8, name: 'فطيرة جبن موزاريلا', category: 'pastries', price: '10 ريال', description: 'فطيرة محشوة بجبن موزاريلا مطاطي وذائب، ومخبوزة على خبز تنور طري ومقرمش. تتميز بقوام الجبن الممدود ونكهته الخفيفة، مثالية لعشاق الجبن الكلاسيكي', emoji: '🍕' },
    
    // فطائر أخرى
    { id: 9, name: 'فطيرة زعتر', category: 'pastries', price: '6 ريال', description: 'فطيرة مخبوزة بعجينة لينة وهشة، محشوة بخليط زعتر عربي مع زيت الزيتون، تقدم بنكهة تراثية تفوح بالأصالة والدفا', emoji: '🌿' },
    { id: 10, name: 'فطيرة رهش', category: 'pastries', price: '8 ريال', description: 'فطيرة محشوة برهش فاخر (طحينة حلوة)، تُخبز على خبز تنور دافي وطري، بطعم تراثي غني يذوب في الفم', emoji: '🍯' },
    { id: 11, name: 'فطيرة فول سوداني', category: 'pastries', price: '9 ريال', description: 'فطيرة غنية بطعم الفول السوداني، محشوة بكريمة ناعمة ومحمصة من الداخل، ومخبوزة على خبز تنور دافي وطري', emoji: '🥜' },
    { id: 12, name: 'فطيرة نوتيلا', category: 'pastries', price: '10 ريال', description: 'فطيرة نوتيلا بالتنور، شوكولاتة تذوب على خبز طري ومقرمش، طعمها يفجرك', emoji: '🍫' },
    { id: 13, name: 'فطيرة فلافل', category: 'pastries', price: '10 ريال', description: 'فطيرة محشوة بفلافل مقرمشة وطازجة، ملفوفة بخبز تنور حار ومخبوز على الصاج، ومقدمة مع الجبن السائل أو حسب الطلب', emoji: '🧆' },
    
    // أطباق خاصة
    { id: 14, name: 'بيتزا الديوانية', category: 'special', price: '17 ريال', description: 'بيتزا محضرة على خبز التنور الطازج، بنكهته المميزة ورائحته الشهية، ومغطاة بخليط غني من أجود أنواع الجبن الذائبة', emoji: '🍕' },
    { id: 15, name: 'بوكس الجمعة', category: 'special', price: '60 ريال', description: 'تشكيلة مختارة من ألذ الفطاير من الخبز حمر (حساوي) المخبوزة على خبز تنور طري ومحفر، تجمع بين النكهات الحلوة والمالحة في صندوق واحد', emoji: '📦' },
    
    // مشروبات باردة
    { id: 16, name: 'ميرندا', category: 'drinks', price: '4 ريال', description: 'مشروب غازي منعش بنكهة البرتقال', emoji: '🍊' },
    { id: 17, name: 'سفن اب', category: 'drinks', price: '4 ريال', description: 'مشروب غازي بنكهة الليمون', emoji: '🍋' },
    { id: 18, name: 'حمضيات', category: 'drinks', price: '4 ريال', description: 'مشروب غازي بنكهة الحمضيات المنعشة', emoji: '🥤' },
    
    // مشروبات ساخنة
    { id: 19, name: 'شاي أحمر', category: 'drinks', price: '3 ريال', description: 'شاي تقليدي بالهيل', emoji: '🍵' },
    { id: 20, name: 'قهوة عربية', category: 'drinks', price: '5 ريال', description: 'قهوة عربية أصيلة بالهيل والزعفران', emoji: '☕' },
    { id: 21, name: 'قهوة تركية', category: 'drinks', price: '6 ريال', description: 'قهوة تركية أصيلة محضرة بطريقة تقليدية', emoji: '☕' },
    { id: 22, name: 'كابتشينو', category: 'drinks', price: '8 ريال', description: 'كابتشينو كريمي مع رغوة الحليب', emoji: '☕' }
];

// Booking Data
const timeSlots = ['12:00', '13:00', '14:00', '15:00', '18:00', '19:00', '20:00', '21:00'];
const bookedSlots = {
    '12:00': 5,
    '13:00': 10,
    '14:00': 6,
    '15:00': 3,
    '18:00': 7,
    '19:00': 9,
    '20:00': 8,
    '21:00': 4
};
const totalCapacity = 10;

// Page Navigation
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.add('hidden');
    });
    
    // Show selected page
    document.getElementById('page-' + pageName).classList.remove('hidden');
    
    // Update navigation buttons
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.classList.remove('bg-white', 'text-amber-900', 'shadow-md');
        btn.classList.add('hover:bg-amber-800');
    });
    
    const activeBtn = document.getElementById('nav-' + pageName);
    activeBtn.classList.add('bg-white', 'text-amber-900', 'shadow-md');
    activeBtn.classList.remove('hover:bg-amber-800');
    
    // Initialize page content if needed
    if (pageName === 'menu') {
        renderMenu('all');
    } else if (pageName === 'booking') {
        renderTimeSlots();
        populateTimeSelect();
    }
}

// Menu Functions
function renderMenu(category) {
    const menuContainer = document.getElementById('menu-items');
    const filtered = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
    
    menuContainer.innerHTML = filtered.map(item => `
        <div class="menu-item bg-white rounded-2xl overflow-hidden shadow-lg">
            <div class="h-56 overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                <div class="text-9xl">${item.emoji}</div>
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-3">
                    <h3 class="text-2xl font-bold text-amber-900">${item.name}</h3>
                    <span class="bg-gradient-to-r from-amber-900 to-amber-700 text-white px-4 py-1 rounded-full font-bold text-lg">
                        ${item.price}
                    </span>
                </div>
                <p class="text-gray-600 text-lg">${item.description}</p>
            </div>
        </div>
    `).join('');
}

function filterMenu(category) {
    // Update category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.remove('bg-white', 'text-amber-900', 'border-2', 'border-amber-900');
            btn.classList.add('bg-gradient-to-r', 'from-amber-900', 'to-amber-700', 'text-white', 'shadow-lg');
        } else {
            btn.classList.add('bg-white', 'text-amber-900', 'border-2', 'border-amber-900');
            btn.classList.remove('bg-gradient-to-r', 'from-amber-900', 'to-amber-700', 'text-white', 'shadow-lg');
        }
    });
    
    renderMenu(category);
}

// Booking Functions
function renderTimeSlots() {
    const slotsContainer = document.getElementById('time-slots');
    
    slotsContainer.innerHTML = timeSlots.map(slot => {
        const occupied = bookedSlots[slot] || 0;
        const percentage = (occupied / totalCapacity) * 100;
        const isAvailable = occupied < totalCapacity;
        
        let barColor = 'bg-green-500';
        if (percentage >= 80) barColor = 'bg-red-500';
        else if (percentage >= 50) barColor = 'bg-yellow-500';
        
        return `
            <div class="p-5 rounded-xl border-2 ${isAvailable ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}">
                <div class="flex justify-between items-center mb-3">
                    <span class="text-2xl font-bold text-gray-800">${slot}</span>
                    <span class="px-4 py-1 rounded-full font-bold ${isAvailable ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}">
                        ${isAvailable ? 'متاح' : 'ممتلئ'}
                    </span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-4 mb-2">
                    <div class="${barColor} h-4 rounded-full transition-all" style="width: ${percentage}%"></div>
                </div>
                <p class="text-sm text-gray-600">
                    ${occupied} من ${totalCapacity} طاولات محجوزة
                </p>
            </div>
        `;
    }).join('');
}

function populateTimeSelect() {
    const timeSelect = document.getElementById('booking-time');
    timeSelect.innerHTML = '<option value="">اختر الوقت</option>' + 
        timeSlots.map(slot => {
            const isFull = bookedSlots[slot] >= totalCapacity;
            return `<option value="${slot}">${slot} ${isFull ? '(ممتلئ)' : ''}</option>`;
        }).join('');
}

function submitBooking() {
    const name = document.getElementById('booking-name').value;
    const phone = document.getElementById('booking-phone').value;
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    const guests = document.getElementById('booking-guests').value;
    
    if (!name || !phone || !date || !time) {
        alert('الرجاء تعبئة جميع الحقول المطلوبة');
        return;
    }
    
    alert(`تم استلام طلب الحجز!\n\nالاسم: ${name}\nالهاتف: ${phone}\nالتاريخ: ${date}\nالوقت: ${time}\nعدد الأشخاص: ${guests}\n\nسيتم التواصل معكم قريباً للتأكيد.`);
    
    // Clear form
    document.getElementById('booking-name').value = '';
    document.getElementById('booking-phone').value = '';
    document.getElementById('booking-date').value = '';
    document.getElementById('booking-time').value = '';
    document.getElementById('booking-guests').value = '2';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    showPage('home');
});
