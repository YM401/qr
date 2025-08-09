// متغيرات عامة ملوكية
let currentPage = 1;
let totalPages = 4;
let countdownInterval;
// ========== تحديد موعد الحفل الملوكي ==========
// لتغيير موعد الحفل، عدل التاريخ والوقت في السطر التالي:
// التنسيق: 'YYYY-MM-DDTHH:MM:SS' (سنة-شهر-يوم T ساعة:دقيقة:ثانية)
let eventDate = new Date('2024-12-25T19:00:00'); // 25 ديسمبر 2024 الساعة 7 مساءً

// أمثلة لتواريخ أخرى:
// let eventDate = new Date('2024-12-31T20:00:00'); // 31 ديسمبر 2024 الساعة 8 مساءً
// let eventDate = new Date('2025-01-15T18:30:00'); // 15 يناير 2025 الساعة 6:30 مساءً
// let eventDate = new Date('2025-02-14T19:00:00'); // 14 فبراير 2025 الساعة 7 مساءً

// بيانات الحقول القابلة للتحرير
const editableFields = {
    'bride-name': 'فاطمة أحمد محمد',
    'groom-name': 'محمد علي حسن',
    'event-date': 'الأربعاء 25 ديسمبر 2024',
    'event-time': '7:00 مساءً',
    'venue-name': 'قصر الأحلام الذهبية',
    'venue-address': 'شارع النيل الملوكي، المعادي، القاهرة',
    'venue-phone': '01234567890',
    'car-directions': 'من وسط البلد: اتجه جنوباً على كورنيش النيل لمدة 20 دقيقة',
    'metro-directions': 'الخط الأول - محطة المعادي ثم عربة ملوكية لمدة 5 دقائق'
};

// تهيئة التطبيق عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    initializeRoyalApp();
});

// تهيئة التطبيق الملوكي
function initializeRoyalApp() {
    // إخفاء شاشة التحميل بعد 3 ثوان
    setTimeout(() => {
        hideRoyalLoading();
    }, 3000);
    
    // تهيئة العد التنازلي
    initializeRoyalCountdown();
    
    // تهيئة التأثيرات الملوكية
    initializeRoyalEffects();
    
    // تهيئة الحقول القابلة للتحرير
    initializeEditableFields();
    
    // تهيئة الجسيمات الذهبية
    initializeGoldenParticles();
    
    // تحميل البيانات المحفوظة
    loadSavedRoyalData();
    
    // تهيئة مؤشر الصفحات
    initializePageIndicator();
}

// إخفاء شاشة التحميل الملوكية
function hideRoyalLoading() {
    const loadingScreen = document.getElementById('royalLoading');
    loadingScreen.classList.add('hidden');
    
    // إزالة العنصر من DOM بعد انتهاء الانيميشن
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.remove();
        }
    }, 800);
    
    // بدء التأثيرات الملوكية
    startRoyalEffects();
}

// تهيئة العد التنازلي الملوكي
function initializeRoyalCountdown() {
    // تعيين التاريخ الافتراضي في حقل الإدخال
    const dateInput = document.getElementById('eventDateTime');
    if (dateInput) {
        const defaultDate = new Date(eventDate);
        dateInput.value = defaultDate.toISOString().slice(0, 16);
    }
    
    // بدء العد التنازلي
    startRoyalCountdown();
}

// بدء العد التنازلي الملوكي
function startRoyalCountdown() {
    // مسح العداد السابق إن وجد
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    
    countdownInterval = setInterval(() => {
        updateRoyalCountdownDisplay();
    }, 1000);
    
    // تحديث فوري
    updateRoyalCountdownDisplay();
}

// تحديث عرض العد التنازلي الملوكي
function updateRoyalCountdownDisplay() {
    const now = new Date().getTime();
    const eventTime = eventDate.getTime();
    const timeLeft = eventTime - now;
    
    if (timeLeft > 0) {
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        // تحديث العرض مع تأثير الانيميشن الملوكي
        updateRoyalTimeUnit('days', days, 365);
        updateRoyalTimeUnit('hours', hours, 24);
        updateRoyalTimeUnit('minutes', minutes, 60);
        updateRoyalTimeUnit('seconds', seconds, 60);
    } else {
        // انتهى الوقت - عرض رسالة ملوكية
        showRoyalEventStarted();
    }
}

// تحديث وحدة الوقت الملوكية مع تأثير التقدم
function updateRoyalTimeUnit(unitId, newValue, maxValue) {
    const element = document.getElementById(unitId);
    const progressElement = document.getElementById(unitId + '-progress');
    
    if (element) {
        const currentValue = element.textContent;
        const formattedValue = newValue.toString().padStart(2, '0');
        
        if (currentValue !== formattedValue) {
            // تأثير التغيير
            element.style.transform = 'scale(1.2)';
            element.style.color = '#FFA500';
            
            setTimeout(() => {
                element.textContent = formattedValue;
                element.style.transform = 'scale(1)';
                element.style.color = '';
            }, 200);
            
            // إنشاء شرارات ملوكية
            createRoyalSparkles(element);
        }
    }
    
    // تحديث شريط التقدم الدائري
    if (progressElement) {
        const percentage = (newValue / maxValue) * 360;
        progressElement.style.background = `conic-gradient(#FFD700 ${percentage}deg, transparent ${percentage}deg)`;
    }
}

// عرض رسالة بدء الحفل الملوكي
function showRoyalEventStarted() {
    clearInterval(countdownInterval);
    
    const countdownContainer = document.querySelector('.countdown-container');
    if (countdownContainer) {
        countdownContainer.innerHTML = `
            <div class="royal-event-started">
                <div class="celebration-crown">👑</div>
                <h3>بدأ الحفل الملوكي!</h3>
                <p>نتمنى لكم أوقاتاً ملوكية سعيدة</p>
                <div class="royal-celebration">🎉 ✨ 🎊 ✨ 🎉</div>
            </div>
        `;
        
        // إضافة تأثير الاحتفال الملوكي
        createRoyalCelebration();
    }
}



// التنقل بين الصفحات
function nextPage() {
    if (currentPage < totalPages) {
        changePage(currentPage + 1);
    }
}

function prevPage() {
    if (currentPage > 1) {
        changePage(currentPage - 1);
    }
}

function changePage(pageNumber) {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    
    const currentPageElement = document.getElementById(`page${currentPage}`);
    const nextPageElement = document.getElementById(`page${pageNumber}`);
    
    if (currentPageElement && nextPageElement) {
        // إزالة الفئة النشطة من الصفحة الحالية
        currentPageElement.classList.remove('active');
        
        // إضافة تأثير الانتقال
        if (pageNumber > currentPage) {
            currentPageElement.classList.add('prev');
            nextPageElement.style.transform = 'translateX(100%)';
        } else {
            currentPageElement.style.transform = 'translateX(100%)';
            nextPageElement.classList.remove('prev');
        }
        
        // تحديث الصفحة الحالية
        currentPage = pageNumber;
        
        // إظهار الصفحة الجديدة
        setTimeout(() => {
            nextPageElement.classList.add('active');
            nextPageElement.style.transform = 'translateX(0)';
            
            // تنظيف الفئات
            setTimeout(() => {
                currentPageElement.classList.remove('prev');
                currentPageElement.style.transform = '';
            }, 400);
        }, 50);
        
        // تحديث مؤشر الصفحات
        updatePageIndicator();
        
        // تأثيرات خاصة بكل صفحة
        handlePageSpecialEffects(pageNumber);
        
        // حفظ الصفحة الحالية
        localStorage.setItem('royalCurrentPage', currentPage);
    }
}

// إغلاق الدعوة
function closeInvitation() {
    showRoyalNotification('شكراً لزيارة الدعوة الملوكية!', 'success');
    
    // تأثير إغلاق ملوكي
    const container = document.getElementById('royalContainer');
    if (container) {
        container.style.transform = 'scale(0.8)';
        container.style.opacity = '0.5';
        
        setTimeout(() => {
            container.style.transform = 'scale(1)';
            container.style.opacity = '1';
        }, 1000);
    }
    
    // إنشاء تأثير الوداع الملوكي
    createRoyalFarewell();
}

// تهيئة التأثيرات الملوكية
function initializeRoyalEffects() {
    // تأثير النقر على الصفحة
    document.addEventListener('click', function(e) {
        if (!e.target.closest('button') && !e.target.closest('[contenteditable]')) {
            createRoyalClickEffect(e.clientX, e.clientY);
        }
    });
    
    // تأثير التمرير على العناصر
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر الملوكية
    document.querySelectorAll('.royal-frame, .detail-royal-card, .palace-card, .direction-royal-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
}

// بدء التأثيرات الملوكية
function startRoyalEffects() {
    // تأثير الظهور التدريجي للعناصر
    const elements = document.querySelectorAll('.royal-header, .royal-content, .navigation-section');
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// تهيئة الحقول القابلة للتحرير
function initializeEditableFields() {
    const editableElements = document.querySelectorAll('[contenteditable="true"]');
    
    editableElements.forEach(element => {
        const fieldName = element.getAttribute('data-field');
        
        element.addEventListener('focus', function() {
            this.style.background = 'rgba(255, 215, 0, 0.15)';
            this.style.borderRadius = '10px';
            this.style.padding = '10px';
            this.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.4)';
            this.style.outline = '2px solid rgba(255, 215, 0, 0.6)';
        });
        
        element.addEventListener('blur', function() {
            this.style.background = '';
            this.style.borderRadius = '';
            this.style.padding = '';
            this.style.boxShadow = '';
            this.style.outline = '';
            
            // حفظ البيانات
            saveRoyalData();
            
            // تحديث الأسماء في الدعوة النهائية
            updateInvitationNames();
            
            // إذا كان النص فارغاً، استعادة النص الأصلي
            if (this.textContent.trim() === '' && fieldName && editableFields[fieldName]) {
                this.textContent = editableFields[fieldName];
            }
        });
        
        // منع إدخال أسطر جديدة في بعض الحقول
        if (element.classList.contains('royal-name') || element.classList.contains('detail-value')) {
            element.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.blur();
                }
            });
        }
    });
}

// تحديث أسماء العروسين في الدعوة النهائية
function updateInvitationNames() {
    const brideNameElement = document.querySelector('[data-field="bride-name"]');
    const groomNameElement = document.querySelector('[data-field="groom-name"]');
    const brideNameInv = document.querySelector('.bride-name-inv');
    const groomNameInv = document.querySelector('.groom-name-inv');
    
    if (brideNameElement && brideNameInv) {
        const firstName = brideNameElement.textContent.split(' ')[0];
        brideNameInv.textContent = `الأميرة ${firstName}`;
    }
    
    if (groomNameElement && groomNameInv) {
        const firstName = groomNameElement.textContent.split(' ')[0];
        groomNameInv.textContent = `الأمير ${firstName}`;
    }
}

// تهيئة الجسيمات الذهبية
function initializeGoldenParticles() {
    const particlesContainer = document.getElementById('goldenParticles');
    if (!particlesContainer) return;
    
    const particleEmojis = ['✨', '⭐', '🌟', '💫', '👑', '💎', '🔮'];
    
    setInterval(() => {
        createGoldenParticle(particlesContainer, particleEmojis);
    }, 2000);
}

// إنشاء جسيم ذهبي
function createGoldenParticle(container, emojis) {
    const particle = document.createElement('div');
    particle.className = 'golden-particle';
    particle.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = Math.random() * 100 + '%';
    particle.style.fontSize = (Math.random() * 8 + 12) + 'px';
    particle.style.animationDuration = (Math.random() * 4 + 8) + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    container.appendChild(particle);
    
    // إزالة الجسيم بعد انتهاء الانيميشن
    setTimeout(() => {
        if (container.contains(particle)) {
            container.removeChild(particle);
        }
    }, 12000);
}

// إنشاء شرارات ملوكية
function createRoyalSparkles(targetElement) {
    const rect = targetElement.getBoundingClientRect();
    const sparkleContainer = document.createElement('div');
    sparkleContainer.style.cssText = `
        position: fixed;
        top: ${rect.top + rect.height / 2}px;
        left: ${rect.left + rect.width / 2}px;
        pointer-events: none;
        z-index: 1000;
    `;
    
    document.body.appendChild(sparkleContainer);
    
    const sparkleEmojis = ['✨', '⭐', '🌟', '💫', '👑', '💎'];
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
        sparkle.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 12 + 8}px;
            color: #FFD700;
            animation: royalSparkleExplosion 1.5s ease-out forwards;
            animation-delay: ${Math.random() * 0.3}s;
            transform: rotate(${Math.random() * 360}deg);
        `;
        
        sparkleContainer.appendChild(sparkle);
    }
    
    // إضافة انيميشن CSS إذا لم يكن موجوداً
    if (!document.getElementById('royalSparkleAnimation')) {
        const style = document.createElement('style');
        style.id = 'royalSparkleAnimation';
        style.textContent = `
            @keyframes royalSparkleExplosion {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: scale(1.5) rotate(180deg);
                    opacity: 0.8;
                }
                100% {
                    transform: scale(0) rotate(360deg) translate(${Math.random() * 80 - 40}px, ${Math.random() * 80 - 40}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        if (document.body.contains(sparkleContainer)) {
            document.body.removeChild(sparkleContainer);
        }
    }, 2000);
}

// إنشاء تأثير النقر الملوكي
function createRoyalClickEffect(x, y) {
    const effect = document.createElement('div');
    effect.innerHTML = '👑';
    effect.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 2rem;
        color: #FFD700;
        pointer-events: none;
        z-index: 1000;
        animation: royalClickEffect 1s ease-out forwards;
        transform: translate(-50%, -50%);
    `;
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        if (document.body.contains(effect)) {
            document.body.removeChild(effect);
        }
    }, 1000);
    
    // إضافة انيميشن النقر الملوكي
    if (!document.getElementById('royalClickAnimation')) {
        const style = document.createElement('style');
        style.id = 'royalClickAnimation';
        style.textContent = `
            @keyframes royalClickEffect {
                0% {
                    transform: translate(-50%, -50%) scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: translate(-50%, -50%) scale(1.5) rotate(180deg);
                    opacity: 0.8;
                }
                100% {
                    transform: translate(-50%, -50%) scale(0) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// إنشاء احتفال ملوكي
function createRoyalCelebration() {
    const celebrationEmojis = ['👑', '💎', '✨', '🎉', '🎊', '🌟', '💫', '🔮'];
    
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.innerHTML = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
            emoji.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: -50px;
                font-size: ${Math.random() * 25 + 15}px;
                animation: royalCelebrationFall 4s linear forwards;
                pointer-events: none;
                z-index: 1000;
                color: #FFD700;
            `;
            
            document.body.appendChild(emoji);
            
            setTimeout(() => {
                if (document.body.contains(emoji)) {
                    document.body.removeChild(emoji);
                }
            }, 4000);
        }, i * 80);
    }
    
    // إضافة انيميشن الاحتفال الملوكي
    if (!document.getElementById('royalCelebrationAnimation')) {
        const style = document.createElement('style');
        style.id = 'royalCelebrationAnimation';
        style.textContent = `
            @keyframes royalCelebrationFall {
                0% {
                    transform: translateY(-50px) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
            
            .royal-event-started {
                text-align: center;
                padding: 50px;
                background: linear-gradient(135deg, #FFD700, #FFA500);
                color: #1a1a1a;
                border-radius: 20px;
                animation: royalCelebrationPulse 2s infinite;
                box-shadow: 0 0 40px rgba(255, 215, 0, 0.8);
            }
            
            .celebration-crown {
                font-size: 5rem;
                margin-bottom: 20px;
                animation: crownBounce 1s infinite;
            }
            
            .royal-event-started h3 {
                font-size: 2.5rem;
                margin-bottom: 15px;
                font-family: 'Amiri', serif;
            }
            
            .royal-celebration {
                font-size: 2rem;
                margin-top: 20px;
                animation: sparkleRotate 3s linear infinite;
            }
            
            @keyframes royalCelebrationPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
        `;
        document.head.appendChild(style);
    }
}

// إنشاء تأثير الوداع الملوكي
function createRoyalFarewell() {
    const farewellEmojis = ['👑', '✨', '💎', '🌟'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.innerHTML = farewellEmojis[Math.floor(Math.random() * farewellEmojis.length)];
            emoji.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                font-size: ${Math.random() * 20 + 10}px;
                animation: royalFarewellSpread 3s ease-out forwards;
                pointer-events: none;
                z-index: 1000;
                color: #FFD700;
                transform: translate(-50%, -50%);
            `;
            
            document.body.appendChild(emoji);
            
            setTimeout(() => {
                if (document.body.contains(emoji)) {
                    document.body.removeChild(emoji);
                }
            }, 3000);
        }, i * 100);
    }
    
    // إضافة انيميشن الوداع
    if (!document.getElementById('royalFarewellAnimation')) {
        const style = document.createElement('style');
        style.id = 'royalFarewellAnimation';
        style.textContent = `
            @keyframes royalFarewellSpread {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 1;
                }
                50% {
                    transform: translate(-50%, -50%) scale(1.5);
                    opacity: 0.8;
                }
                100% {
                    transform: translate(-50%, -50%) scale(0) translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// إظهار الإشعارات الملوكية
function showRoyalNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `royal-notification ${type}`;
    
    const icon = type === 'success' ? '👑' : type === 'error' ? '⚠️' : 'ℹ️';
    const bgColor = type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3';
    
    notification.innerHTML = `
        <div class="royal-notification-content">
            <span class="notification-icon">${icon}</span>
            <span class="notification-text">${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        background: ${bgColor};
        color: white;
        padding: 20px 25px;
        border-radius: 15px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: royalSlideInRight 0.5s ease;
        max-width: 350px;
        border: 2px solid #FFD700;
    `;
    
    document.body.appendChild(notification);
    
    // إزالة الإشعار بعد 4 ثوان
    setTimeout(() => {
        notification.style.animation = 'royalSlideOutRight 0.5s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 4000);
    
    // إضافة انيميشن الإشعارات
    if (!document.getElementById('royalNotificationAnimation')) {
        const style = document.createElement('style');
        style.id = 'royalNotificationAnimation';
        style.textContent = `
            @keyframes royalSlideInRight {
                0% {
                    transform: translateX(100%);
                    opacity: 0;
                }
                100% {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes royalSlideOutRight {
                0% {
                    transform: translateX(0);
                    opacity: 1;
                }
                100% {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            .royal-notification-content {
                display: flex;
                align-items: center;
                gap: 15px;
            }
            
            .notification-icon {
                font-size: 1.5rem;
            }
            
            .notification-text {
                font-weight: 600;
                font-size: 1.1rem;
            }
        `;
        document.head.appendChild(style);
    }
}

// تهيئة مؤشر الصفحات
function initializePageIndicator() {
    const indicators = document.querySelectorAll('.indicator-dot');
    
    indicators.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            changePage(index + 1);
        });
    });
    
    updatePageIndicator();
}

// تحديث مؤشر الصفحات
function updatePageIndicator() {
    const indicators = document.querySelectorAll('.indicator-dot');
    
    indicators.forEach((dot, index) => {
        if (index + 1 === currentPage) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// معالجة التأثيرات الخاصة بكل صفحة
function handlePageSpecialEffects(pageNumber) {
    switch(pageNumber) {
        case 1:
            // تأثيرات الصفحة الأولى
            setTimeout(() => {
                createRoyalSparkles(document.querySelector('.royal-couple'));
            }, 500);
            break;
        case 2:
            // تأثيرات صفحة العد التنازلي
            setTimeout(() => {
                const timeCards = document.querySelectorAll('.time-card');
                timeCards.forEach((card, index) => {
                    setTimeout(() => {
                        createRoyalSparkles(card);
                    }, index * 200);
                });
            }, 300);
            break;
        case 3:
            // تأثيرات صفحة القصر
            setTimeout(() => {
                createRoyalSparkles(document.querySelector('.palace-card'));
            }, 400);
            break;
        case 4:
            // تأثيرات الدعوة النهائية
            setTimeout(() => {
                createRoyalCelebration();
            }, 600);
            break;
    }
}

// حفظ البيانات الملوكية
function saveRoyalData() {
    const editableElements = document.querySelectorAll('[contenteditable="true"]');
    const data = {};
    
    editableElements.forEach(element => {
        const fieldName = element.getAttribute('data-field');
        if (fieldName) {
            data[fieldName] = element.textContent.trim();
        }
    });
    
    localStorage.setItem('royalInvitationData', JSON.stringify(data));
}

// تحميل البيانات المحفوظة
function loadSavedRoyalData() {
    // تحميل بيانات الدعوة
    const savedData = localStorage.getItem('royalInvitationData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        Object.keys(data).forEach(fieldName => {
            const element = document.querySelector(`[data-field="${fieldName}"]`);
            if (element && data[fieldName]) {
                element.textContent = data[fieldName];
            }
        });
        
        // تحديث أسماء الدعوة النهائية
        updateInvitationNames();
    }
    
    // تحميل تاريخ الحفل
    const savedEventDate = localStorage.getItem('royalEventDate');
    if (savedEventDate) {
        eventDate = new Date(savedEventDate);
        const dateInput = document.getElementById('eventDateTime');
        if (dateInput) {
            dateInput.value = eventDate.toISOString().slice(0, 16);
        }
    }
    
    // تحميل الصفحة الحالية
    const savedPage = localStorage.getItem('royalCurrentPage');
    if (savedPage) {
        const pageNum = parseInt(savedPage);
        if (pageNum >= 1 && pageNum <= totalPages) {
            setTimeout(() => {
                changePage(pageNum);
            }, 100);
        }
    }
}

// تأكيد الحضور
function confirmAttendance() {
    showRoyalNotification('شكراً لتأكيد حضوركم الملوكي! نتطلع لرؤيتكم في القصر', 'success');
    createRoyalSparkles(event.target);
    
    // يمكن إضافة إرسال البيانات لخادم هنا
    console.log('تم تأكيد الحضور الملوكي');
}

// مشاركة الدعوة
function shareInvitation() {
    if (navigator.share) {
        navigator.share({
            title: 'دعوة خطوبة ملوكية',
            text: 'يسعدنا دعوتكم لحضور حفل خطوبتنا الملوكي',
            url: window.location.href
        }).then(() => {
            showRoyalNotification('تم مشاركة الدعوة الملوكية بنجاح!', 'success');
        }).catch(() => {
            fallbackRoyalShare();
        });
    } else {
        fallbackRoyalShare();
    }
}

// مشاركة احتياطية
function fallbackRoyalShare() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        showRoyalNotification('تم نسخ رابط الدعوة الملوكية!', 'success');
    }).catch(() => {
        showRoyalNotification('يرجى نسخ الرابط يدوياً', 'info');
    });
}

// فتح في خرائط جوجل
function openInGoogleMaps() {
    const addressElement = document.querySelector('[data-field="venue-address"]');
    const address = addressElement ? addressElement.textContent : 'قصر الأحلام الذهبية، المعادي، القاهرة';
    const encodedAddress = encodeURIComponent(address);
    const url = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    window.open(url, '_blank');
}

// مشاركة الموقع
function shareLocation() {
    const addressElement = document.querySelector('[data-field="venue-address"]');
    const address = addressElement ? addressElement.textContent : 'قصر الأحلام الذهبية، المعادي، القاهرة';
    const text = `موقع القصر الملوكي: ${address}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'موقع القصر الملوكي',
            text: text
        });
    } else {
        navigator.clipboard.writeText(text).then(() => {
            showRoyalNotification('تم نسخ عنوان القصر الملوكي!', 'success');
        });
    }
}

// حفظ البيانات عند إغلاق الصفحة
window.addEventListener('beforeunload', function() {
    saveRoyalData();
});

// دعم لوحة المفاتيح للتنقل
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'ArrowLeft':
            nextPage();
            break;
        case 'ArrowRight':
            prevPage();
            break;
        case 'Escape':
            closeInvitation();
            break;
        case '1':
        case '2':
        case '3':
        case '4':
            changePage(parseInt(e.key));
            break;
    }
});

// تحسين الأداء للأجهزة المحمولة
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleRoyalSwipe();
});

function handleRoyalSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // السحب لليسار - الصفحة التالية
            nextPage();
        } else {
            // السحب لليمين - الصفحة السابقة
            prevPage();
        }
    }
}

// وظائف شريط التمرير المخصص
function initRoyalScrollIndicator() {
    const scrollIndicator = document.getElementById('royalScrollIndicator');
    const scrollThumb = document.getElementById('scrollThumb');
    
    if (!scrollIndicator || !scrollThumb) return;
    
    // تحديث موضع شريط التمرير
    function updateScrollIndicator() {
        const currentPage = document.querySelector('.royal-page.active');
        if (!currentPage) return;
        
        const scrollTop = currentPage.scrollTop;
        const scrollHeight = currentPage.scrollHeight - currentPage.clientHeight;
        
        if (scrollHeight > 0) {
            const scrollPercentage = scrollTop / scrollHeight;
            const trackHeight = 200; // ارتفاع المسار
            const thumbHeight = Math.max(20, (currentPage.clientHeight / currentPage.scrollHeight) * trackHeight);
            const thumbPosition = scrollPercentage * (trackHeight - thumbHeight);
            
            scrollThumb.style.height = thumbHeight + 'px';
            scrollThumb.style.top = thumbPosition + 'px';
            
            // إظهار أو إخفاء شريط التمرير
            if (scrollHeight > 10) {
                scrollIndicator.classList.add('visible');
            } else {
                scrollIndicator.classList.remove('visible');
            }
        } else {
            scrollIndicator.classList.remove('visible');
        }
    }
    
    // مراقبة التمرير في الصفحة النشطة
    function attachScrollListener() {
        const currentPage = document.querySelector('.royal-page.active');
        if (currentPage) {
            currentPage.addEventListener('scroll', updateScrollIndicator);
            updateScrollIndicator();
        }
    }
    
    // إزالة مستمع التمرير من الصفحة السابقة
    function removeScrollListener() {
        const pages = document.querySelectorAll('.royal-page');
        pages.forEach(page => {
            page.removeEventListener('scroll', updateScrollIndicator);
        });
    }
    
    // تحديث عند تغيير الصفحة
    const originalChangePage = changePage;
    changePage = function(pageNum) {
        removeScrollListener();
        originalChangePage(pageNum);
        setTimeout(attachScrollListener, 100);
    };
    
    // تحديث عند تحميل الصفحة
    attachScrollListener();
    
    // تحديث عند تغيير حجم النافذة
    window.addEventListener('resize', updateScrollIndicator);
}

// وظائف أزرار التمرير
function scrollToTop() {
    const currentPage = document.querySelector('.royal-page.active');
    if (currentPage) {
        currentPage.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // تأثير بصري
        createRoyalSparkles(currentPage, 'top');
    }
}

function scrollToBottom() {
    const currentPage = document.querySelector('.royal-page.active');
    if (currentPage) {
        currentPage.scrollTo({
            top: currentPage.scrollHeight,
            behavior: 'smooth'
        });
        
        // تأثير بصري
        createRoyalSparkles(currentPage, 'bottom');
    }
}

// تأثير الشرارات عند التمرير
function createRoyalSparkles(container, position) {
    const sparkleCount = 8;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.color = '#FFD700';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        
        if (position === 'top') {
            sparkle.style.top = '20px';
        } else {
            sparkle.style.bottom = '20px';
        }
        
        sparkle.style.left = Math.random() * (container.clientWidth - 50) + 'px';
        
        container.appendChild(sparkle);
        
        // أنيميشن الشرارة
        sparkle.animate([
            { 
                opacity: 0, 
                transform: 'scale(0) rotate(0deg)' 
            },
            { 
                opacity: 1, 
                transform: 'scale(1.2) rotate(180deg)' 
            },
            { 
                opacity: 0, 
                transform: 'scale(0) rotate(360deg)' 
            }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => {
            sparkle.remove();
        };
    }
}

// تهيئة شريط التمرير عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initRoyalScrollIndicator, 1000);
});