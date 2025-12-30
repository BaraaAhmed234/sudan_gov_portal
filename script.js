// بيانات المستخدمين (محاكاة قاعدة البيانات)
const users = [
    { id: 1, national_id: '1000000001', full_name: 'أحمد محمد أحمد', birth_date: '1990-01-01', birth_place: 'الخرطوم', address: 'الخرطوم، الرياض، شارع 60', phone: '0912345678', mother_name: 'فاطمة علي محمد', email: 'ahmed.mohamed@example.com', password: '123456' },
    { id: 2, national_id: '1000000002', full_name: 'محمد عثمان علي', birth_date: '1985-05-15', birth_place: 'أم درمان', address: 'أم درمان، الثورة، الحارة 6', phone: '0912345679', mother_name: 'زينب حسن إبراهيم', email: 'mohamed.osman@example.com', password: '123456' },
    { id: 3, national_id: '1000000003', full_name: 'فاطمة حسن إبراهيم', birth_date: '1992-03-20', birth_place: 'بحري', address: 'بحري، شمبات، المربع 12', phone: '0912345680', mother_name: 'مريم محمد عبد الله', email: 'fatima.hassan@example.com', password: '123456' },
    { id: 4, national_id: '1000000004', full_name: 'عمر خالد يوسف', birth_date: '1988-11-10', birth_place: 'ود مدني', address: 'ود مدني، حي الزمالك', phone: '0912345681', mother_name: 'سعاد أحمد علي', email: 'omar.khaled@example.com', password: '123456' },
    { id: 5, national_id: '1000000005', full_name: 'زينب عبد الله محمود', birth_date: '1995-07-07', birth_place: 'بورتسودان', address: 'بورتسودان، حي المطار', phone: '0912345682', mother_name: 'آمنة عثمان حسن', email: 'zainab.abdullah@example.com', password: '123456' },
    { id: 6, national_id: '1000000006', full_name: 'علي بابكر سعيد', birth_date: '1980-09-25', birth_place: 'كسلا', address: 'كسلا، حي الختمية', phone: '0912345683', mother_name: 'حليمة إبراهيم أحمد', email: 'ali.babiker@example.com', password: '123456' },
    { id: 7, national_id: '1000000007', full_name: 'مريم الصادق المهدي', birth_date: '1975-02-14', birth_place: 'أم درمان', address: 'أم درمان، الملازمين', phone: '0912345684', mother_name: 'سارة نقد الله', email: 'mariam.alsadiq@example.com', password: '123456' },
    { id: 8, national_id: '1000000008', full_name: 'حسن الترابي عبد الله', birth_date: '1970-02-01', birth_place: 'كسلا', address: 'الخرطوم، المنشية', phone: '0912345685', mother_name: 'عائشة محمد علي', email: 'hassan.alturabi@example.com', password: '123456' },
    { id: 9, national_id: '1000000009', full_name: 'إبراهيم عبود محمد', birth_date: '1965-10-26', birth_place: 'سواكن', address: 'الخرطوم، الخرطوم 2', phone: '0912345686', mother_name: 'فاطمة السيد أحمد', email: 'ibrahim.abboud@example.com', password: '123456' },
    { id: 10, national_id: '1000000010', full_name: 'جعفر نميري محمد', birth_date: '1960-01-01', birth_place: 'أم درمان', address: 'أم درمان، ود نوباوي', phone: '0912345687', mother_name: 'آمنة النميري', email: 'gafar.nimeiry@example.com', password: '123456' },
    { id: 11, national_id: '1000000011', full_name: 'سوار الذهب محمد', birth_date: '1958-01-01', birth_place: 'الأبيض', address: 'الخرطوم، العمارات', phone: '0912345688', mother_name: 'نفيسة أحمد حسن', email: 'siwar.aldhahab@example.com', password: '123456' },
    { id: 12, national_id: '1000000012', full_name: 'الصادق المهدي عبد الرحمن', birth_date: '1955-12-25', birth_place: 'أم درمان', address: 'أم درمان، الملازمين', phone: '0912345689', mother_name: 'رحمة عبد الله', email: 'alsadiq.almahdi@example.com', password: '123456' },
    { id: 13, national_id: '1000000013', full_name: 'عثمان دقنة أحمد', birth_date: '1950-01-01', birth_place: 'سواكن', address: 'بورتسودان، شرق السودان', phone: '0912345690', mother_name: 'عائشة محمد', email: 'osman.digna@example.com', password: '123456' },
    { id: 14, national_id: '1000000014', full_name: 'علي دينار محمد', birth_date: '1948-01-01', birth_place: 'الفاشر', address: 'الفاشر، قصر السلطان', phone: '0912345691', mother_name: 'كلتوم إبراهيم', email: 'ali.dinar@example.com', password: '123456' },
    { id: 15, national_id: '1000000015', full_name: 'مهيرة بت عبود', birth_date: '1945-01-01', birth_place: 'شندي', address: 'شندي، كبوشية', phone: '0912345692', mother_name: 'فاطمة أحمد', email: 'mehaira.abboud@example.com', password: '123456' },
    { id: 16, national_id: '1000000016', full_name: 'رابحة الكنانية محمد', birth_date: '1942-01-01', birth_place: 'سنار', address: 'سنار، التقاطع', phone: '0912345693', mother_name: 'مريم حسن', email: 'rabha.alkanania@example.com', password: '123456' },
    { id: 17, national_id: '1000000017', full_name: 'عبد الفضيل الماظ', birth_date: '1940-01-01', birth_place: 'الخرطوم', address: 'الخرطوم، النهر', phone: '0912345694', mother_name: 'زهرة علي', email: 'abdelfadil.almaz@example.com', password: '123456' },
    { id: 18, national_id: '1000000018', full_name: 'إسماعيل الأزهري أحمد', birth_date: '1938-10-20', birth_place: 'أم درمان', address: 'أم درمان، بيت الزعيم', phone: '0912345695', mother_name: 'مريم الأزهري', email: 'ismail.alazhari@example.com', password: '123456' },
    { id: 19, national_id: '1000000019', full_name: 'محمد أحمد المحجوب', birth_date: '1935-01-01', birth_place: 'الدويم', address: 'الخرطوم، الخرطوم 2', phone: '0912345696', mother_name: 'آمنة محمد', email: 'mohamed.almahgoub@example.com', password: '123456' },
    { id: 20, national_id: '1000000020', full_name: 'سر الختم الخليفة', birth_date: '1932-01-01', birth_place: 'الدويم', address: 'الخرطوم، المقرن', phone: '0912345697', mother_name: 'نفيسة أحمد', email: 'sirkhatim.alkhalifa@example.com', password: '123456' },
    { id: 21, national_id: '1000000021', full_name: 'بابكر عوض الله', birth_date: '1930-03-02', birth_place: 'القطينة', address: 'الخرطوم، العمارات', phone: '0912345698', mother_name: 'فاطمة حسن', email: 'babiker.awadalla@example.com', password: '123456' },
    { id: 22, national_id: '1000000022', full_name: 'الرشيد الطاهر بكر', birth_date: '1928-01-01', birth_place: 'القضارف', address: 'القضارف، ديم النور', phone: '0912345699', mother_name: 'زينب محمد', email: 'alrashid.altahir@example.com', password: '123456' }
];

// Initialize users from localStorage or use default
// Initialize users from localStorage or use default
let storedUsers = [];
try {
    const stored = localStorage.getItem('users');
    if (stored) {
        storedUsers = JSON.parse(stored);
    }
} catch (e) {
    console.error('Error reading from localStorage:', e);
}

if (!storedUsers || storedUsers.length === 0) {
    storedUsers = users;
    try {
        localStorage.setItem('users', JSON.stringify(storedUsers));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
} else {
    // Merge any missing default users if needed, or just use stored
    // For simplicity, we'll use storedUsers as the source of truth
}

let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// if (currentUser) {
//     showMainPage();
// }

// إظهار صفحة تسجيل الدخول وإخفاء صفحة الزوار
function showLoginPage() {
    document.getElementById('landingPage').classList.add('hidden');
    document.getElementById('loginContainer').classList.add('active');
    document.body.classList.remove('app-mode');
    document.body.classList.remove('landing-active');
}

// التمرير إلى قسم الخدمات
function scrollToServices() {
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
}

// تعيين class للـ body عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('landing-active');
});


// التبديل بين التسجيل والدخول
function switchTab(tab) {
    const loginBtn = document.querySelectorAll('.tab-btn')[0];
    const registerBtn = document.querySelectorAll('.tab-btn')[1];
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');

    if (tab === 'login') {
        loginBtn.classList.add('active');
        registerBtn.classList.remove('active');
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
    } else {
        registerBtn.classList.add('active');
        loginBtn.classList.remove('active');
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
    }
}

// تسجيل الدخول
// تسجيل الدخول
async function handleLogin(e) {
    e.preventDefault();
    try {
        const nationalId = document.getElementById('loginNationalId').value;
        const password = document.getElementById('loginPassword').value;

        // Ensure storedUsers is available
        if (!storedUsers || storedUsers.length === 0) {
            storedUsers = JSON.parse(localStorage.getItem('users')) || users;
        }

        if (nationalId.trim() && password.trim()) {
            // البحث عن المستخدم في البيانات المحلية
            const user = storedUsers.find(u => u.national_id === nationalId && u.password === password);

            if (user) {
                currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                showMainPage();
            } else {
                alert('الرقم الوطني أو كلمة المرور غير صحيحة');
                console.log('Login failed for:', nationalId, password);
                console.log('Stored users count:', storedUsers.length);
            }
        } else {
            alert('الرجاء إدخال الرقم الوطني وكلمة المرور');
        }
    } catch (error) {
        alert('حدث خطأ أثناء تسجيل الدخول: ' + error.message);
        console.error(error);
    }
}

// التسجيل الجديد
// التسجيل الجديد
async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const nationalId = document.getElementById('registerNationalId').value;
    const phone = document.getElementById('registerPhone').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;


    // Get verification method
    const verifyMethod = document.getElementById('registerVerifyMethod').value;

    if (name.trim() && nationalId.trim() && phone.trim() && password.trim() && email.trim()) {
        // محاكاة الاتصال بالسيرفر
        await new Promise(resolve => setTimeout(resolve, 500));

        // التحقق من وجود المستخدم مسبقاً
        if (users.some(u => u.national_id === nationalId)) {
            alert('الرقم الوطني مسجل مسبقاً');
            return;
        }

        // --- خطوة التحقق ---
        const contactInfo = verifyMethod === 'sms' ? phone : email;
        const msg = verifyMethod === 'sms' ? 'رسالة نصية إلى هاتفك' : 'رسالة إلى بريدك الإلكتروني';

        // محاكاة إرسال الكود
        const mockCode = Math.floor(1000 + Math.random() * 9000).toString();
        const userCode = prompt(`للتحقق من حسابك، قمنا بإرسال ${msg} (${contactInfo}).\n\n(لأغراض التجربة، الكود هو: ${mockCode})\n\nالرجاء إدخال الكود أدناه:`, "");

        if (userCode !== mockCode) {
            alert('كود التحقق غير صحيح. يرجى المحاولة مرة أخرى.');
            return;
        }
        // ------------------

        const newUser = {
            id: Date.now(),
            full_name: name,
            national_id: nationalId,
            phone: phone,
            password: password,
            email: email, // Added email
            address: '',
            birth_date: '',
            birth_place: '',
            mother_name: '',
            blood_type: '',
            job_title: ''
        };

        users.push(newUser);
        // تحديث LocalStorage إذا لزم الأمر
        if (storedUsers) {
            storedUsers.push(newUser);
            localStorage.setItem('users', JSON.stringify(storedUsers));
        }

        currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showMainPage();
        alert('تم التحقق وإنشاء الحساب بنجاح!');
    } else {
        alert('الرجاء ملء جميع الحقول');
    }
}

// عرض الصفحة الرئيسية
function showMainPage() {
    document.getElementById('loginContainer').classList.remove('active');
    document.getElementById('landingPage').classList.add('hidden');
    document.getElementById('mainPage').classList.add('active');
    document.getElementById('userName').textContent = `مرحباً ${currentUser.full_name}`;
    document.getElementById('trackingUserName').textContent = `مرحباً ${currentUser.full_name}`;
    document.getElementById('supportUserName').textContent = `مرحباً ${currentUser.full_name}`;
    document.getElementById('profileLink').style.display = 'inline-block';
    document.body.classList.add('app-mode');
}

// فتح صفحة التتبع
function openTracking() {
    hideAllPages();
    document.getElementById('trackingPage').classList.add('active');
}

// فتح صفحة الدعم
function openSupport() {
    hideAllPages();
    document.getElementById('supportPage').classList.add('active');
}

// إخفاء كل الصفحات
function hideAllPages() {
    document.getElementById('loginContainer').classList.remove('active');
    document.getElementById('landingPage').classList.add('hidden');
    document.getElementById('mainPage').classList.remove('active');
    document.getElementById('servicePage').classList.remove('active');
    document.getElementById('applicationPage').classList.remove('active');
    document.getElementById('trackingPage').classList.remove('active');
    document.getElementById('supportPage').classList.remove('active');
    document.getElementById('profilePage').style.display = 'none';
}

// تتبع الطلب
async function trackRequest() {
    const id = document.getElementById('requestId').value.trim();
    if (!id) {
        alert('الرجاء إدخال رقم الطلب');
        return;
    }

    const requests = JSON.parse(localStorage.getItem('requests')) || [];
    const request = requests.find(r => r.id === id);

    if (request) {
        // Show result
        document.getElementById('trackingResult').style.display = 'block';
        document.getElementById('resultId').textContent = request.id;
        document.getElementById('resultType').textContent = request.serviceName;

        const statusText = document.getElementById('resultStatusText');
        statusText.textContent = getStatusText(request.status);
        statusText.className = 'status-badge ' + getStatusClass(request.status);

        // Update steps
        updateTrackingSteps(request.status);
    } else {
        alert('لم يتم العثور على طلب بهذا الرقم');
        document.getElementById('trackingResult').style.display = 'none';
    }
}

function getStatusText(status) {
    switch (status) {
        case 'pending': return 'قيد المعالجة';
        case 'approved': return 'تمت الموافقة';
        case 'rejected': return 'مرفوض';
        default: return status;
    }
}

function getStatusClass(status) {
    switch (status) {
        case 'pending': return 'status-pending';
        case 'approved': return 'status-approved';
        case 'rejected': return 'status-rejected';
        default: return '';
    }
}

function updateTrackingSteps(status) {
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');

    step2.classList.remove('active');
    step3.classList.remove('active');

    if (status === 'pending') {
        step2.classList.add('active');
    } else if (status === 'approved') {
        step2.classList.add('active');
        step3.classList.add('active');
    }
}

// التبديل في الأسئلة الشائعة
function toggleFaq(element) {
    element.classList.toggle('active');
}

// تسجيل الخروج
function logout() {
    currentUser = null;
    hideAllPages();
    document.getElementById('landingPage').classList.remove('hidden');
    document.body.classList.remove('app-mode');
    localStorage.removeItem('currentUser');
}

// فتح صفحة الملف الشخصي
function openProfile() {
    if (!currentUser) return;

    // استخدام البيانات الموجودة في currentUser مباشرة
    const user = currentUser;

    // ملء بيانات الملف الشخصي
    document.getElementById('profileFullName').textContent = user.full_name;
    document.getElementById('profileNationalId').textContent = `الرقم الوطني: ${user.national_id}`;
    document.getElementById('profilePhone').textContent = user.phone;
    document.getElementById('profileEmail').textContent = user.email || '-';
    document.getElementById('profileAddress').textContent = user.address || '-';
    document.getElementById('profileBirthDate').textContent = user.birth_date || '-';
    document.getElementById('profileBirthPlace').textContent = user.birth_place || '-';
    document.getElementById('profileMotherName').textContent = user.mother_name || '-';

    // إخفاء كل الصفحات وإظهار صفحة الملف الشخصي
    hideAllPages();
    document.getElementById('profilePage').style.display = 'block';
}

// بيانات الخدمات
const servicesData = {
    passport: {
        title: 'استخراج جواز السفر',
        icon: '<i class="fas fa-passport"></i>',
        description: 'خدمة إصدار وتجديد جوازات السفر السودانية للمواطنين',
        requirements: [
            'صورة شخصية حديثة (4×6)',
            'أصل بطاقة الرقم الوطني وصورة منها',
            'شهادة الميلاد أو المستخرج',
            'دفع الرسوم المقررة',
            'في حالة التجديد: الجواز القديم'
        ],
        duration: 'مدة الإنجاز: 7-14 يوم عمل',
        fees: 'الرسوم: 5000 جنيه سوداني',
        formFields: [
            { name: 'fullName', label: 'الاسم الكامل', type: 'text', required: true },
            { name: 'nationalId', label: 'الرقم الوطني', type: 'text', required: true },
            { name: 'birthDate', label: 'تاريخ الميلاد', type: 'date', required: true },
            { name: 'birthPlace', label: 'مكان الميلاد', type: 'text', required: true },
            { name: 'phone', label: 'رقم الهاتف', type: 'tel', required: true },
            { name: 'email', label: 'البريد الإلكتروني', type: 'email', required: false },
            { name: 'address', label: 'العنوان الكامل', type: 'textarea', required: true },
            { name: 'passportType', label: 'نوع الطلب', type: 'select', options: ['إصدار جديد', 'تجديد', 'بدل فاقد'], required: true }
        ],
        files: ['صورة شخصية', 'صورة الرقم الوطني', 'شهادة الميلاد']
    },
    nationalId: {
        title: 'الرقم الوطني',
        icon: '<i class="fas fa-id-card"></i>',
        description: 'خدمة إصدار وتجديد بطاقة الرقم الوطني',
        requirements: [
            'شهادة الميلاد الأصلية',
            'صورتان شخصيتان حديثتان',
            'شهادة سكن من الحي السكني',
            'دفع الرسوم المقررة',
            'في حالة الفقد: محضر بوليسي'
        ],
        duration: 'مدة الإنجاز: 14 يوم عمل',
        fees: 'الرسوم: 2000 جنيه سوداني',
        formFields: [
            { name: 'fullName', label: 'الاسم الكامل', type: 'text', required: true },
            { name: 'motherName', label: 'اسم الأم', type: 'text', required: true },
            { name: 'birthDate', label: 'تاريخ الميلاد', type: 'date', required: true },
            { name: 'birthPlace', label: 'مكان الميلاد', type: 'text', required: true },
            { name: 'phone', label: 'رقم الهاتف', type: 'tel', required: true },
            { name: 'currentAddress', label: 'العنوان الحالي', type: 'textarea', required: true },
            { name: 'requestType', label: 'نوع الطلب', type: 'select', options: ['إصدار جديد', 'تجديد', 'بدل فاقد', 'بدل تالف'], required: true }
        ],
        files: ['صورة شخصية (1)', 'صورة شخصية (2)', 'شهادة الميلاد', 'شهادة السكن']
    },
    digitalId: {
        title: 'إصدار هوية رقمية',
        icon: '<i class="fas fa-fingerprint"></i>',
        description: 'خدمة إصدار الهوية الرقمية للمواطنين والمقيمين',
        requirements: [
            'رقم وطني ساري المفعول',
            'رقم هاتف مسجل باسم مقدم الطلب',
            'صورة شخصية حديثة',
            'بريد إلكتروني فعال'
        ],
        duration: 'مدة الإنجاز: فوري',
        fees: 'مجانية',
        formFields: [
            { name: 'fullName', label: 'الاسم الكامل', type: 'text', required: true },
            { name: 'nationalId', label: 'الرقم الوطني', type: 'text', required: true },
            { name: 'phone', label: 'رقم الهاتف', type: 'tel', required: true },
            { name: 'email', label: 'البريد الإلكتروني', type: 'email', required: true },
            { name: 'birthDate', label: 'تاريخ الميلاد', type: 'date', required: true }
        ],
        files: ['صورة شخصية', 'صورة الرقم الوطني']
    },
    certificate: {
        title: 'الشهادات الأمنية',
        icon: '<i class="fas fa-file-alt"></i>',
        description: 'استخراج شهادات حسن السيرة والسلوك',
        requirements: [
            'طلب رسمي موضحاً به سبب الطلب',
            'صورة من بطاقة الرقم الوطني',
            'صورة شخصية حديثة',
            'دفع الرسوم المقررة',
            'خطاب من جهة العمل (إن وجد)'
        ],
        duration: 'مدة الإنجاز: 5-7 أيام عمل',
        fees: 'الرسوم: 1000 جنيه سوداني',
        formFields: [
            { name: 'fullName', label: 'الاسم الكامل', type: 'text', required: true },
            { name: 'nationalId', label: 'الرقم الوطني', type: 'text', required: true },
            { name: 'phone', label: 'رقم الهاتف', type: 'tel', required: true },
            { name: 'email', label: 'البريد الإلكتروني', type: 'email', required: false },
            { name: 'purpose', label: 'الغرض من الطلب', type: 'select', options: ['توظيف', 'سفر', 'دراسة', 'أخرى'], required: true },
            { name: 'employer', label: 'جهة العمل (إن وجدت)', type: 'text', required: false },
            { name: 'notes', label: 'ملاحظات إضافية', type: 'textarea', required: false }
        ],
        files: ['صورة الرقم الوطني', 'صورة شخصية', 'خطاب جهة العمل (اختياري)']
    },
    license: {
        title: 'رخص القيادة',
        icon: '<i class="fas fa-id-card-clip"></i>',
        description: 'إصدار وتجديد رخص القيادة للمركبات',
        requirements: [
            'بطاقة الرقم الوطني',
            'صورتان شخصيتان حديثتان',
            'شهادة لياقة طبية',
            'اجتياز اختبار القيادة (للمستجدين)',
            'الرخصة القديمة (للتجديد)',
            'دفع الرسوم المقررة'
        ],
        duration: 'مدة الإنجاز: 3-5 أيام عمل',
        fees: 'الرسوم: 3000 جنيه سوداني',
        formFields: [
            { name: 'fullName', label: 'الاسم الكامل', type: 'text', required: true },
            { name: 'nationalId', label: 'الرقم الوطني', type: 'text', required: true },
            { name: 'birthDate', label: 'تاريخ الميلاد', type: 'date', required: true },
            { name: 'phone', label: 'رقم الهاتف', type: 'tel', required: true },
            { name: 'address', label: 'العنوان', type: 'textarea', required: true },
            { name: 'licenseType', label: 'نوع الرخصة', type: 'select', options: ['خاصة', 'عامة', 'دراجة نارية'], required: true },
            { name: 'requestType', label: 'نوع الطلب', type: 'select', options: ['إصدار جديد', 'تجديد', 'ترقية'], required: true },
            { name: 'bloodType', label: 'فصيلة الدم', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'], required: true }
        ],
        files: ['صورة الرقم الوطني', 'صورة شخصية (1)', 'صورة شخصية (2)', 'شهادة اللياقة الطبية']
    },
    vehicle: {
        title: 'تسجيل المركبات',
        icon: '<i class="fas fa-car"></i>',
        description: 'خدمات تسجيل ونقل ملكية المركبات',
        requirements: [
            'فاتورة شراء المركبة',
            'بطاقة الرقم الوطني للمالك',
            'شهادة الجمارك (للمركبات المستوردة)',
            'شهادة فحص فني للمركبة',
            'تأمين ساري المفعول',
            'دفع الرسوم المقررة'
        ],
        duration: 'مدة الإنجاز: 7-10 أيام عمل',
        fees: 'الرسوم: تختلف حسب نوع المركبة',
        formFields: [
            { name: 'ownerName', label: 'اسم المالك', type: 'text', required: true },
            { name: 'nationalId', label: 'الرقم الوطني', type: 'text', required: true },
            { name: 'phone', label: 'رقم الهاتف', type: 'tel', required: true },
            { name: 'address', label: 'العنوان', type: 'textarea', required: true },
            { name: 'vehicleType', label: 'نوع المركبة', type: 'select', options: ['سيارة خاصة', 'سيارة نقل', 'حافلة', 'دراجة نارية'], required: true },
            { name: 'brand', label: 'العلامة التجارية', type: 'text', required: true },
            { name: 'model', label: 'الموديل', type: 'text', required: true },
            { name: 'year', label: 'سنة الصنع', type: 'number', required: true },
            { name: 'color', label: 'اللون', type: 'text', required: true },
            { name: 'chassisNumber', label: 'رقم الشاصي', type: 'text', required: true },
            { name: 'engineNumber', label: 'رقم المحرك', type: 'text', required: true },
            { name: 'serviceType', label: 'نوع الخدمة', type: 'select', options: ['تسجيل جديد', 'نقل ملكية', 'تجديد'], required: true }
        ],
        files: ['صورة الرقم الوطني', 'فاتورة الشراء', 'شهادة الجمارك', 'شهادة الفحص الفني', 'بوليصة التأمين']
    },
    birthCertificate: {
        title: 'شهادة الميلاد',
        icon: '<i class="fas fa-baby"></i>',
        description: 'استخراج شهادة الميلاد للمواليد الجدد أو بدل فاقد',
        requirements: [
            'إخطار الولادة من المستشفى',
            'صورة من الرقم الوطني للأب والأم',
            'قسيمة الزواج',
            'دفع الرسوم المقررة'
        ],
        duration: 'مدة الإنجاز: 3-5 أيام عمل',
        fees: 'الرسوم: 1500 جنيه سوداني',
        formFields: [
            { name: 'childName', label: 'اسم المولود', type: 'text', required: true },
            { name: 'birthDate', label: 'تاريخ الميلاد', type: 'date', required: true },
            { name: 'birthPlace', label: 'مكان الميلاد', type: 'text', required: true },
            { name: 'gender', label: 'النوع', type: 'select', options: ['ذكر', 'أنثى'], required: true },
            { name: 'fatherName', label: 'اسم الأب', type: 'text', required: true },
            { name: 'fatherNationalId', label: 'الرقم الوطني للأب', type: 'text', required: true },
            { name: 'motherName', label: 'اسم الأم', type: 'text', required: true },
            { name: 'motherNationalId', label: 'الرقم الوطني للأم', type: 'text', required: true },
            { name: 'requestType', label: 'نوع الطلب', type: 'select', options: ['إصدار جديد', 'بدل فاقد'], required: true }
        ],
        files: ['إخطار الولادة', 'الرقم الوطني للأب', 'الرقم الوطني للأم', 'قسيمة الزواج']
    },
    marriageCertificate: {
        title: 'وثيقة الزواج',
        icon: '<i class="fas fa-ring"></i>',
        description: 'توثيق عقود الزواج وإصدار القسائم',
        requirements: [
            'حضور الزوجين والولي والشهود',
            'بطاقة الرقم الوطني للزوجين',
            'شهادة خلو طرف (للعسكريين)',
            'دفع الرسوم المقررة'
        ],
        duration: 'مدة الإنجاز: 1-3 أيام عمل',
        fees: 'الرسوم: 5000 جنيه سوداني',
        formFields: [
            { name: 'husbandName', label: 'اسم الزوج', type: 'text', required: true },
            { name: 'husbandNationalId', label: 'الرقم الوطني للزوج', type: 'text', required: true },
            { name: 'wifeName', label: 'اسم الزوجة', type: 'text', required: true },
            { name: 'wifeNationalId', label: 'الرقم الوطني للزوجة', type: 'text', required: true },
            { name: 'contractDate', label: 'تاريخ العقد', type: 'date', required: true },
            { name: 'contractPlace', label: 'مكان العقد', type: 'text', required: true },
            { name: 'waliName', label: 'اسم الولي', type: 'text', required: true },
            { name: 'requestType', label: 'نوع الطلب', type: 'select', options: ['توثيق جديد', 'إصدار قسيمة', 'بدل فاقد'], required: true }
        ],
        files: ['الرقم الوطني للزوج', 'الرقم الوطني للزوجة', 'شهادة الشهود']
    },
    appointmentBooking: {
        title: 'حجز المواعيد',
        icon: '<i class="fas fa-calendar-check"></i>',
        description: 'حجز مواعيد مسبقة لزيارة مراكز الخدمات',
        requirements: [
            'تحديد الخدمة المطلوبة',
            'اختيار المركز المناسب',
            'اختيار الموعد المتاح'
        ],
        duration: 'فوري',
        fees: 'مجانية',
        formFields: [
            { name: 'fullName', label: 'الاسم الكامل', type: 'text', required: true },
            { name: 'nationalId', label: 'الرقم الوطني', type: 'text', required: true },
            { name: 'phone', label: 'رقم الهاتف', type: 'tel', required: true },
            { name: 'serviceType', label: 'نوع الخدمة', type: 'select', options: ['استخراج جواز السفر', 'الرقم الوطني', 'إصدار هوية رقمية', 'الشهادات الأمنية', 'رخص القيادة', 'تسجيل المركبات', 'شهادة الميلاد', 'وثيقة الزواج'], required: true },
            { name: 'center', label: 'المركز', type: 'select', options: ['مجمع الخرطوم', 'مجمع أم درمان', 'مجمع بحري', 'مجمع خدمات الجمهور - المقرن'], required: true },
            { name: 'appointmentDate', label: 'تاريخ الموعد', type: 'date', required: true },
            { name: 'appointmentTime', label: 'وقت الموعد', type: 'select', options: ['08:00 صباحاً', '09:00 صباحاً', '10:00 صباحاً', '11:00 صباحاً', '12:00 ظهراً', '01:00 ظهراً'], required: true }
        ],
        files: []
    }
};

let currentServiceId = null;

// فتح صفحة الخدمة
function openService(serviceId) {
    currentServiceId = serviceId;
    const service = servicesData[serviceId];
    const serviceDetail = document.getElementById('serviceDetail');

    let requirementsList = '';
    service.requirements.forEach(req => {
        requirementsList += `<li>${req}</li>`;
    });

    serviceDetail.innerHTML = `
        <div class="service-icon" style="margin-bottom: 20px;">${service.icon}</div>
        <h2>${service.title}</h2>
        <p style="font-size: 16px; color: #666; margin: 20px 0;">${service.description}</p>
        
        <div class="requirements">
            <h3>المستندات المطلوبة:</h3>
            <ul>${requirementsList}</ul>
        </div>

        <div style="background: #f0f8f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin-bottom: 8px;"><strong>${service.duration}</strong></p>
            <p><strong>${service.fees}</strong></p>
        </div>

        <button class="apply-btn" onclick="openApplicationForm('${serviceId}')">تقديم طلب</button>
    `;

    document.getElementById('mainPage').classList.remove('active');
    document.getElementById('servicePage').classList.add('active');
}

// فتح صفحة تقديم الطلب
function openApplicationForm(serviceId) {
    const service = servicesData[serviceId];
    const applicationForm = document.getElementById('applicationForm');

    let formFieldsHTML = '';
    let fileFieldsHTML = '';

    // إنشاء حقول النموذج
    service.formFields.forEach(field => {
        if (field.type === 'textarea') {
            formFieldsHTML += `
                <div class="form-group">
                    <label>${field.label} ${field.required ? '*' : ''}</label>
                    <textarea name="${field.name}" ${field.required ? 'required' : ''} rows="3" style="width: 100%; padding: 12px 15px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 15px; font-family: inherit;"></textarea>
                </div>
            `;
        } else if (field.type === 'select') {
            let optionsHTML = '<option value="">-- اختر --</option>';
            field.options.forEach(opt => {
                optionsHTML += `<option value="${opt}">${opt}</option>`;
            });
            formFieldsHTML += `
                <div class="form-group">
                    <label>${field.label} ${field.required ? '*' : ''}</label>
                    <select name="${field.name}" ${field.required ? 'required' : ''} style="width: 100%; padding: 12px 15px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 15px; background: #f0f9ff;">
                        ${optionsHTML}
                    </select>
                </div>
            `;
        } else {
            formFieldsHTML += `
                <div class="form-group">
                    <label>${field.label} ${field.required ? '*' : ''}</label>
                    <input type="${field.type}" name="${field.name}" ${field.required ? 'required' : ''}>
                </div>
            `;
        }
    });

    // إنشاء حقول رفع الملفات
    service.files.forEach((fileName, index) => {
        fileFieldsHTML += `
            <div class="form-group">
                <label>${fileName}</label>
                <div class="file-upload" onclick="document.getElementById('file${index}').click()">
                    <input type="file" id="file${index}" accept="image/*,.pdf" onchange="handleFileUpload(event, ${index})">
                    <div class="file-upload-icon"><i class="fas fa-paperclip"></i></div>
                    <div class="file-upload-text">اضغط لرفع الملف</div>
                </div>
                <div class="uploaded-files" id="uploadedFile${index}"></div>
            </div>
        `;
    });

    applicationForm.innerHTML = `
        <h2>تقديم طلب: ${service.title}</h2>
        <form id="serviceApplicationForm" onsubmit="submitApplication(event, '${serviceId}')">
            <div class="form-row">
                ${formFieldsHTML}
            </div>
            
            <h3 style="color: #0f172a; margin: 30px 0 20px 0;">المستندات المطلوبة</h3>
            <div class="form-row">
                ${fileFieldsHTML}
            </div>

            <button type="submit" class="submit-application-btn">رفع الطلب</button>
        </form>
        <div class="success-message" id="successMessage">
            <h3 style="margin-bottom: 10px;"><i class="fas fa-check-circle"></i> تم تقديم الطلب بنجاح!</h3>
            <p>سيتم مراجعة طلبك والتواصل معك خلال ${service.duration.split(':')[1].trim()}</p>
        </div>
    `;

    document.getElementById('servicePage').classList.remove('active');
    document.getElementById('applicationPage').classList.add('active');

    // Auto-fill form data from currentUser
    if (currentUser) {
        const form = document.getElementById('serviceApplicationForm');

        // Map user properties to form field names
        const fieldMapping = {
            'fullName': currentUser.full_name,
            'nationalId': currentUser.national_id,
            'phone': currentUser.phone,
            'email': currentUser.email,
            'address': currentUser.address,
            'currentAddress': currentUser.address,
            'birthDate': currentUser.birth_date,
            'birthPlace': currentUser.birth_place,
            'motherName': currentUser.mother_name,
            'bloodType': currentUser.blood_type,
            'jobTitle': currentUser.job_title
        };

        for (const [fieldName, value] of Object.entries(fieldMapping)) {
            if (value) {
                const input = form.elements[fieldName];
                if (input) {
                    input.value = value;
                    // Trigger visual update if needed
                    input.dispatchEvent(new Event('input'));
                }
            }
        }
    }
}

// معالجة رفع الملفات
const uploadedFiles = {};
function handleFileUpload(event, fileIndex) {
    const file = event.target.files[0];
    if (file) {
        uploadedFiles[fileIndex] = file;
        const uploadedFileDiv = document.getElementById(`uploadedFile${fileIndex}`);
        uploadedFileDiv.innerHTML = `
            <div class="uploaded-file">
                <span><i class="fas fa-check"></i> ${file.name}</span>
                <button type="button" class="remove-file" onclick="removeFile(${fileIndex})">إزالة</button>
            </div>
        `;
    }
}

function removeFile(fileIndex) {
    delete uploadedFiles[fileIndex];
    document.getElementById(`uploadedFile${fileIndex}`).innerHTML = '';
    document.getElementById(`file${fileIndex}`).value = '';
}

// متغيرات مؤقتة لعملية الدفع
let pendingApplication = null;
let selectedPaymentMethod = null;

// تقديم الطلب
async function submitApplication(event, serviceId) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const requestData = {};

    // Convert FormData to object
    for (const [key, value] of formData.entries()) {
        requestData[key] = value;
    }

    // حفظ بيانات الطلب مؤقتاً
    pendingApplication = {
        serviceId: serviceId,
        formData: requestData,
        formElement: form
    };

    // التحقق من الرسوم
    const service = servicesData[serviceId];
    let fees = 0;
    if (service.fees !== 'مجانية') {
        // استخراج الرقم من النص (مثال: "الرسوم: 5000 جنيه سوداني")
        const match = service.fees.match(/\d+/);
        if (match) {
            fees = parseInt(match[0]);
        }
    }

    // إذا كانت الخدمة مجانية، قم بالحفظ مباشرة
    if (fees === 0) {
        completeApplicationSubmission();
    } else {
        // عرض نافذة الدفع
        showPaymentModal(fees);
    }
}

// إكمال عملية التقديم بعد الدفع أو للخدمات المجانية
function completeApplicationSubmission() {
    if (!pendingApplication) return;

    const { serviceId, formData, formElement } = pendingApplication;

    // Create new request object
    const newRequest = {
        id: 'REQ-' + Date.now(),
        userId: currentUser.id,
        userNationalId: currentUser.national_id,
        userName: currentUser.full_name,
        serviceType: serviceId,
        serviceName: servicesData[serviceId].title,
        status: 'pending', // pending, approved, rejected
        date: new Date().toISOString().split('T')[0],
        data: formData,
        paymentStatus: 'paid'
    };

    // Save to localStorage
    const requests = JSON.parse(localStorage.getItem('requests')) || [];
    requests.push(newRequest);
    localStorage.setItem('requests', JSON.stringify(requests));

    // Simulate success
    document.getElementById('successMessage').classList.add('show');
    document.getElementById('serviceApplicationForm').style.display = 'none';

    // العودة للرئيسية بعد 3 ثواني
    setTimeout(() => {
        backToMain();
        document.getElementById('serviceApplicationForm').style.display = 'block';
        document.getElementById('successMessage').classList.remove('show');
        // Reset form
        if (formElement) formElement.reset();
        pendingApplication = null;
    }, 3000);
}

// عرض نافذة الدفع
function showPaymentModal(amount) {
    document.getElementById('paymentAmount').textContent = amount;
    document.getElementById('paymentModal').style.display = 'block';
    document.getElementById('paymentDetails').style.display = 'none';
    document.getElementById('confirmPaymentBtn').style.display = 'none';


    // إزالة التحديد السابق
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    selectedPaymentMethod = null;
}

// اختيار طريقة التحقق في التسجيل
function selectVerifyMethod(method, element) {
    document.getElementById('registerVerifyMethod').value = method;
    // Update UI
    const options = element.parentElement.children;
    for (let i = 0; i < options.length; i++) {
        options[i].classList.remove('selected');
    }
    element.classList.add('selected');
}

// إغلاق نافذة الدفع
function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

// اختيار طريقة الدفع
function selectPaymentMethod(element, method) {
    selectedPaymentMethod = method;

    // تحديث الواجهة
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');

    const detailsDiv = document.getElementById('paymentDetails');
    detailsDiv.style.display = 'block';

    let instructionHTML = '';

    // ---------------------------------------------------------
    let formHTML = '';

    switch (method) {
        case 'bok':
            instructionHTML = `
                <div class="payment-instruction">
                    <h5><i class="fas fa-info-circle"></i> خطوات الدفع عبر بنكك:</h5>
                    <ol>
                        <li>افتح تطبيق بنكك (Bankak).</li>
                        <li>اختر "دفع الفواتير" (Bill Payments).</li>
                        <li>اختر "خدمات حكومية" ثم "وزارة الداخلية".</li>
                        <li>أدخل المبلغ المطلوب وأكد العملية.</li>
                    </ol>
                </div>
            `;
            formHTML = `
                <h4><i class="fas fa-mobile-alt"></i> بيانات التحويل</h4>
                <div class="form-group">
                    <label>رقم الحساب المحول منه</label>
                    <input type="text" placeholder="أدخل رقم حسابك">
                </div>
            `;
            break;
        case 'faisal':
            instructionHTML = `
                <div class="payment-instruction">
                    <h5><i class="fas fa-info-circle"></i> خطوات الدفع عبر فوري:</h5>
                    <ol>
                        <li>افتح تطبيق فوري.</li>
                        <li>اختر "دفع فواتير" ثم "خدمات حكومية".</li>
                        <li>أدخل المبلغ المطلوب وأكد العملية.</li>
                    </ol>
                </div>
            `;
            formHTML = `
                <h4><i class="fas fa-university"></i> بيانات الدفع</h4>
                <div class="form-group">
                    <label>رقم الهاتف المسجل</label>
                    <input type="tel" placeholder="09xxxxxxxx">
                </div>
            `;
            break;
        case 'omdurman':
            instructionHTML = `
                <div class="payment-instruction">
                    <h5><i class="fas fa-info-circle"></i> خطوات الدفع عبر أوكاش:</h5>
                    <ol>
                        <li>افتح تطبيق أوكاش.</li>
                        <li>اختر "المدفوعات الحكومية".</li>
                        <li>أدخل المبلغ المطلوب وأكد العملية.</li>
                    </ol>
                </div>
            `;
            formHTML = `
                <h4><i class="fas fa-landmark"></i> بيانات الدفع</h4>
                <div class="form-group">
                    <label>رقم الهاتف</label>
                    <input type="tel" placeholder="09xxxxxxxx">
                </div>
            `;
            break;
        case 'card':
            instructionHTML = `
                <div class="payment-instruction">
                    <h5><i class="fas fa-info-circle"></i> الدفع بالبطاقة المصرفية:</h5>
                    <ol>
                        <li>أدخل بيانات البطاقة في الأسفل.</li>
                        <li>تأكد من صلاحية البطاقة وكفاية الرصيد.</li>
                        <li>اضغط على "تأكيد الدفع".</li>
                    </ol>
                </div>
            `;
            formHTML = `
                <h4><i class="fas fa-credit-card"></i> بيانات البطاقة</h4>
                <div class="form-group">
                    <label>رقم البطاقة</label>
                    <input type="text" placeholder="xxxx xxxx xxxx xxxx">
                </div>
                <div style="display: flex; gap: 10px;">
                    <div class="form-group" style="flex: 1;">
                        <label>تاريخ الانتهاء</label>
                        <input type="text" placeholder="MM/YY">
                    </div>
                    <div class="form-group" style="flex: 1;">
                        <label>CVV</label>
                        <input type="text" placeholder="123">
                    </div>
                </div>
            `;
            break;
        case 'kashi':
            instructionHTML = `
                <div class="payment-instruction">
                    <h5><i class="fas fa-info-circle"></i> خطوات الدفع عبر كاشي:</h5>
                    <ol>
                        <li>توجه لأقرب نقطة كاشي.</li>
                        <li>اطلب خدمة "دفع رسوم حكومية".</li>
                        <li>ادفع المبلغ واستلم الإيصال.</li>
                    </ol>
                </div>
            `;
            formHTML = `
                <h4><i class="fas fa-money-bill-wave"></i> تأكيد الدفع</h4>
                <div class="form-group">
                    <label>رقم الهاتف</label>
                    <input type="tel" placeholder="09xxxxxxxx">
                </div>
            `;
            break;
    }

    detailsDiv.innerHTML = instructionHTML + formHTML;
    document.getElementById('confirmPaymentBtn').style.display = 'block';
}

// معالجة الدفع
function processPayment() {
    if (!selectedPaymentMethod) {
        alert('الرجاء اختيار طريقة دفع');
        return;
    }

    const btn = document.getElementById('confirmPaymentBtn');
    const originalText = btn.textContent;
    btn.textContent = 'جاري المعالجة...';
    btn.disabled = true;

    // محاكاة عملية الدفع
    setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        closePaymentModal();
        completeApplicationSubmission();
    }, 2000);
}

// العودة للخدمة
function backToService() {
    hideAllPages();
    document.getElementById('servicePage').classList.add('active');
}

// العودة للصفحة الرئيسية
function backToMain() {
    hideAllPages();
    document.getElementById('mainPage').classList.add('active');
}

// ---------------------------------------------------------
// Forgot Password Logic
// ---------------------------------------------------------

let fpCurrentUser = null;
let fpCurrentCode = null;

function showForgotPassword() {
    document.getElementById('forgotPasswordModal').style.display = 'block';

    // Reset state
    document.getElementById('fpStep1').style.display = 'block';
    document.getElementById('fpStep2').style.display = 'none';
    document.getElementById('fpStep3').style.display = 'none';
    document.getElementById('fpNationalId').value = '';
    fpCurrentUser = null;
    fpCurrentCode = null;
}

function closeForgotPasswordModal() {
    document.getElementById('forgotPasswordModal').style.display = 'none';
}

function checkUserForRecovery() {
    const nationalId = document.getElementById('fpNationalId').value.trim();
    if (!nationalId) {
        alert('الرجاء إدخال الرقم الوطني');
        return;
    }

    // Refresh storedUsers
    if (!storedUsers || storedUsers.length === 0) {
        storedUsers = JSON.parse(localStorage.getItem('users')) || users;
    }

    const user = storedUsers.find(u => u.national_id === nationalId);

    if (user) {
        fpCurrentUser = user;

        // Show options
        document.getElementById('fpStep1').style.display = 'none';
        document.getElementById('fpStep2').style.display = 'block';


        const optionsDiv = document.getElementById('fpOptions');
        optionsDiv.innerHTML = '<div class="verify-options"></div><input type="hidden" id="fpSelectedMethod">';
        const container = optionsDiv.querySelector('.verify-options');

        // Phone Option
        if (user.phone) {
            const maskedPhone = maskString(user.phone, 'phone');
            container.innerHTML += `
                <div class="verify-option" onclick="selectRecoveryMethod('phone', this)">
                    <i class="fas fa-mobile-alt"></i>
                    <span>إرسال رمز للجوال</span>
                    <span style="font-size: 12px; color: #666; margin-top: 5px;" dir="ltr">${maskedPhone}</span>
                </div>
            `;
        }

        // Email Option
        if (user.email) {
            const maskedEmail = maskString(user.email, 'email');
            container.innerHTML += `
                <div class="verify-option" onclick="selectRecoveryMethod('email', this)">
                    <i class="fas fa-envelope"></i>
                    <span>إرسال للبريد الإلكتروني</span>
                    <span style="font-size: 12px; color: #666; margin-top: 5px;" dir="ltr">${maskedEmail}</span>
                </div>
            `;
        }

        if (!user.phone && !user.email) {
            optionsDiv.innerHTML = '<p style="color: red;">عذراً، لا توجد بيانات اتصال مسجلة لهذا الحساب. يرجى مراجعة الدعم الفني.</p>';
            document.getElementById('fpSendBtn').style.display = 'none';
        } else {
            document.getElementById('fpSendBtn').style.display = 'block';
            document.getElementById('fpCodeInputGroup').style.display = 'none';
            document.getElementById('fpVerifyBtn').style.display = 'none';
        }

    } else {
        alert('لم يتم العثور على حساب بهذا الرقم الوطني');
    }
}

function selectRecoveryMethod(method, element) {
    document.getElementById('fpSelectedMethod').value = method;
    // Update UI
    const options = element.parentElement.children;
    for (let i = 0; i < options.length; i++) {
        options[i].classList.remove('selected');
    }
    element.classList.add('selected');
}

function sendRecoveryCode() {
    const selectedMethod = document.getElementById('fpSelectedMethod').value;

    if (!selectedMethod) {
        alert('الرجاء اختيار وسيلة استعادة');
        return;
    }

    // Generate Code
    fpCurrentCode = Math.floor(1000 + Math.random() * 9000).toString();

    // Simulate Sending
    const target = selectedMethod === 'phone' ? fpCurrentUser.phone : fpCurrentUser.email;
    alert(`(محاكاة) تم إرسال الرمز ${fpCurrentCode} إلى ${target}`);

    // UI Update
    document.getElementById('fpSendBtn').style.display = 'none';
    document.getElementById('fpCodeInputGroup').style.display = 'block';
    document.getElementById('fpVerifyBtn').style.display = 'block';
    document.getElementById('fpOptions').style.opacity = '0.5';
    document.getElementById('fpOptions').style.pointerEvents = 'none';
}

function verifyRecoveryCode() {
    const inputCode = document.getElementById('fpCode').value.trim();
    if (inputCode === fpCurrentCode) {
        // Success
        document.getElementById('fpStep2').style.display = 'none';
        document.getElementById('fpStep3').style.display = 'block';
    } else {
        alert('الرمز غير صحيح، حاول مرة أخرى');
    }
}

function resetPassword() {
    const newPass = document.getElementById('fpNewPassword').value;
    if (newPass && newPass.length >= 4) {
        // Update User
        fpCurrentUser.password = newPass;

        // Update in List
        if (storedUsers) {
            const index = storedUsers.findIndex(u => u.national_id === fpCurrentUser.national_id);
            if (index !== -1) {
                storedUsers[index] = fpCurrentUser;
                localStorage.setItem('users', JSON.stringify(storedUsers));
            }
        }

        alert('تم تغيير كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول.');
        closeForgotPasswordModal();
        switchTab('login'); // Switch to login tab
    } else {
        alert('الرجاء إدخال كلمة مرور قوية (4 خانات على الأقل)');
    }
}

function maskString(str, type) {
    if (!str) return '';
    if (type === 'phone') {
        if (str.length <= 4) return '****';
        return str.substring(0, str.length - 4) + '****';
    } else if (type === 'email') {
        const parts = str.split('@');
        if (parts.length < 2) return str;
        const name = parts[0];
        const domain = parts[1];
        if (name.length <= 2) {
            return name[0] + '***@' + domain;
        }
        return name.substring(0, 3) + '***@' + domain;
    }
    return str;
}

// التحكم في القائمة المتنقلة للجوال
function toggleMobileMenu() {
    const navLinks = document.querySelector('.landing-nav-links');
    navLinks.classList.toggle('active');
}

// إغلاق القائمة عند الضغط على أي رابط (للجوال)
document.addEventListener('DOMContentLoaded', function () {
    const landingLinks = document.querySelectorAll('.landing-nav-links a');
    landingLinks.forEach(link => {
        link.addEventListener('click', () => {
            const navLinks = document.querySelector('.landing-nav-links');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });
});
