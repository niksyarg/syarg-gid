/**
 * 1. ИНИЦИАЛИЗАЦИЯ EMAILJS
 */
(function() {
    emailjs.init("fnjHrugF2yOu5EvYf"); // Твой Public Key
})();

/**
 * 2. ОБЪЕКТ ПЕРЕВОДОВ
 */
const translations = {
    'ru': {
        'nav_tours': 'Маршруты', 'nav_about': 'Обо мне', 'nav_book': 'Забронировать',
        'hero_title': 'История Тбилиси: Взгляд Изнутри', 'hero_subtitle': 'Профессиональные прогулки по городу с историком',
        'hero_btn': 'Начать путешествие', 'tours_title': 'Авторские маршруты',
        'tour1_name': 'Тайны Сололаки (50 GEL)', 'tour2_name': 'Квемо Кала (40 GEL)',
        'tour1_desc': 'Аристократический Тифлис, парадные и истории великих семей.',
        'tour2_desc': 'Древние кварталы, крепость Нарикала и старые легенды.',
        'duration_3h': '3 часа', 'duration_2h': '2 часа',
        'about_title': 'Почему я?', 'about_p': 'Я историк, и для меня Тбилиси — это не просто город, а живой архив.',
        'book_title': 'Забронировать прогулку', 'label_select_tour': 'Выберите маршрут:',
        'label_date': 'Выберите дату и время:', 'label_people': 'Количество человек (макс. 10):',
        'left_label': 'Осталось мест:', 'ph_name': 'Ваше имя', 'ph_email': 'Ваш Email',
        'ph_phone': '+995 ___ ___ ___', 'total_label': 'Итоговая сумма:', 'btn_send': 'Отправить заявку'
    },
    'ge': {
        'nav_tours': 'მარშრუტები', 'nav_about': 'ჩემს შესახებ', 'nav_book': 'დაჯავშნა',
        'hero_title': 'თბილისის ისტორია: ხედვა შიგნიდან', 'hero_subtitle': 'პროფესიონალური გასეირნება ქალაქში ისტორიკოსთან ერთად',
        'hero_btn': 'დაიწყეთ მოგზაურობა', 'tours_title': 'ავტორის მარშრუტები',
        'tour1_name': 'სოლოლაკის საიდუმლოებები (50 GEL)', 'tour2_name': 'ქვემო კალა (40 GEL)',
        'tour1_desc': 'არისტოკრატული ტიფლისი, სადარბაზოები და დიდი ოჯახების ისტორიები.',
        'tour2_desc': 'ძველი კვარტლები, ნარიყალას ციხე და ძველი ლეგენდები.',
        'duration_3h': '3 საათი', 'duration_2h': '2 საათი',
        'about_title': 'რატომ მე?', 'about_p': 'მე ისტორიკოსი ვარ და ჩემთვის თბილისი არ არის მხოლოდ ქალაქი, არამედ ცოცხალი არქივი.',
        'book_title': 'დაჯავშნეთ გასეირნება', 'label_select_tour': 'აირჩიეთ მარშრუტი:',
        'label_date': 'აირჩიეთ თარიღი და დრო:', 'label_people': 'ხალხის რაოდენობა (მაქს. 10):',
        'left_label': 'დარჩენილი ადგილები:', 'ph_name': 'თქვენი სახელი', 'ph_email': 'თქვენი Email',
        'ph_phone': '+995 ___ ___ ___', 'total_label': 'ჯამური თანხა:', 'btn_send': 'განაცხადის გაგზავნა'
    },
    'en': {
        'nav_tours': 'Routes', 'nav_about': 'About me', 'nav_book': 'Book now',
        'hero_title': 'Tbilisi History: Inside Look', 'hero_subtitle': 'Professional city walks with a historian',
        'hero_btn': 'Start Journey', 'tours_title': 'Author Routes',
        'tour1_name': 'Secrets of Sololaki (50 GEL)', 'tour2_name': 'Kvemo Kala (40 GEL)',
        'tour1_desc': 'Aristocratic Tiflis, entrance halls, and stories of great families.',
        'tour2_name': 'Kvemo Kala', 'tour2_desc': 'Ancient quarters, Narikala fortress and old legends.',
        'duration_3h': '3 hours', 'duration_2h': '2 hours',
        'about_title': 'Why me?', 'about_p': 'I am a historian, and for me Tbilisi is not just a city, but a living archive.',
        'book_title': 'Book a tour', 'label_select_tour': 'Select route:',
        'label_date': 'Select date and time:', 'label_people': 'Number of people (max. 10):',
        'left_label': 'Seats left:', 'ph_name': 'Your Name', 'ph_email': 'Your Email',
        'ph_phone': '+995 ___ ___ ___', 'total_label': 'Total amount:', 'btn_send': 'Send Request'
    }
};

/**
 * 3. БАЗА ДАННЫХ ГРУПП (LocalStorage)
 */
let groupBookings = JSON.parse(localStorage.getItem('tbilisi_bookings')) || {
    "2026-04-27 10:00": 10,
    "2026-04-27 16:00": 10,
    "2026-04-28 12:00": 10
};

/**
 * 4. ФУНКЦИИ ПЕРЕКЛЮЧЕНИЯ ЯЗЫКА И РАСЧЕТА
 */
function setLanguage(lang) {
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        const translation = translations[lang][key];
        if (translation) {
            if (element.tagName === 'INPUT') element.placeholder = translation;
            else element.innerText = translation;
        }
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === lang) btn.classList.add('active');
    });
    localStorage.setItem('preferred_lang', lang);
    calculateTotal();
}

function calculateTotal() {
    const tourSelect = document.getElementById('tour-select');
    const dateSelect = document.getElementById('tour-date');
    const peopleInput = document.getElementById('people-count');
    const selectedDate = (dateSelect && dateSelect.value) ? dateSelect.value : "2026-04-27 10:00";
    const price = parseInt(tourSelect.value) || 0;
    const count = parseInt(peopleInput.value) || 1;

    document.getElementById('total-price').innerText = price * count;
    const available = groupBookings[selectedDate] !== undefined ? groupBookings[selectedDate] : 10;
    document.getElementById('slots').innerText = available;
    peopleInput.max = available;
}

/**
 * 5. ОТПРАВКА ФОРМЫ (РЕАЛЬНАЯ)
 */
document.getElementById('tour-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const dateEl = document.getElementById('tour-date');
    const selectedDate = dateEl ? dateEl.value : "2026-04-27 10:00";
    const count = parseInt(document.getElementById('people-count').value);

    if (groupBookings[selectedDate] < count) {
        alert('Ошибка: мест не осталось!');
        return;
    }

    const submitBtn = document.getElementById('submit-btn');
    submitBtn.innerText = 'Отправка...';
    submitBtn.disabled = true;

    const templateParams = {
        name: document.getElementById('user-name').value,
        email: document.getElementById('user-email').value,
        phone: document.getElementById('user-phone').value,
        tour: document.getElementById('tour-select').options[document.getElementById('tour-select').selectedIndex].text,
        date: selectedDate,
        people: count,
        total: document.getElementById('total-price').innerText
    };

    // ОТПРАВКА ЧЕРЕЗ EMAILJS
    emailjs.send("service_1mwde2h", "template_vszm4ni", templateParams)
        .then(() => {
            groupBookings[selectedDate] -= count;
            localStorage.setItem('tbilisi_bookings', JSON.stringify(groupBookings));
            alert('Гамарджоба! Ваша заявка успешно отправлена на почту гида.');
            calculateTotal();
            if(window.location.hash === "#admin") showAdmin();
            submitBtn.disabled = false;
            submitBtn.innerText = 'Отправить заявку';
        }, (error) => {
            alert('Ошибка при отправке: ' + JSON.stringify(error));
            submitBtn.disabled = false;
            submitBtn.innerText = 'Попробовать снова';
        });
});

/**
 * 6. ПАНЕЛЬ ГИДА
 */
function showAdmin() {
    const adminPanel = document.getElementById('admin-panel');
    const adminData = document.getElementById('admin-data');
    if (!adminPanel) return;

    adminPanel.style.display = "block";
    adminData.innerHTML = "";
    
    for (let slot in groupBookings) {
        const booked = 10 - groupBookings[slot];
        adminData.innerHTML += `<p style="color:white; margin: 5px 0;">📅 ${slot} — Занято: <b>${booked}</b>, Свободно: <b>${groupBookings[slot]}</b></p>`;
    }
}

/**
 * 7. ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
 */
window.onload = () => {
    const savedLang = localStorage.getItem('preferred_lang') || 'ru';
    setLanguage(savedLang);
    calculateTotal();
    if(window.location.hash === "#admin") showAdmin();
};