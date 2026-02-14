const data = {
    frontend: [
        { title: "HTML5 & CSS3", desc: "Веб-баракчанын пайдубалы. Түзүм жана дизайнды үйрөнүү.", link: "https://developer.mozilla.org/ru/docs/Learn/HTML" },
        { title: "JavaScript Basic", desc: "Сайттын мээси. Интерактивдүүлүктү жана логиканы башкарат.", link: "https://learn.javascript.ru/" },
        { title: "React.js", desc: "Эң популярдуу заманбап фреймворк. Компоненттер менен иштөө.", link: "https://react.dev/" }
    ],
    backend: [
        { title: "Node.js / Python", desc: "Сервердик программалоо тилдери. Маалыматтарды иштетүү.", link: "https://nodejs.org/" },
        { title: "Databases (SQL)", desc: "Маалыматтар базасы менен иштөө. Колдонуучулардын маалыматын сактоо.", link: "https://www.postgresql.org/" },
        { title: "API Development", desc: "Фронтенд менен Бэкендди байланыштыруучу технологиялар.", link: "https://restfulapi.net/" }
    ],
    mobile: [
        { title: "Flutter / React Native", desc: "Бир эле код менен Android жана iOS үчүн тиркеме жасоо.", link: "https://flutter.dev/" },
        { title: "Mobile UI/UX", desc: "Мобилдик тиркемелердин дизайны жана ыңгайлуулугу.", link: "https://www.figma.com/" },
        { title: "App Store / Play Market", desc: "Даяр тиркемени дүйнөгө жарыялоо жолдору.", link: "https://play.google.com/console/" }
    ]
};

function showPath(choice) {
    const menu = document.getElementById('main-menu');
    const area = document.getElementById('roadmap-area');
    const list = document.getElementById('path-list');
    const title = document.getElementById('path-title');

    // Башкы менюну жашыруу
    menu.style.display = 'none';
    area.classList.remove('hidden');
    
    // Титулду өзгөртүү
    const titles = {
        frontend: "Frontend Developer Жолу",
        backend: "Backend Developer Жолу",
        mobile: "Mobile Developer Жолу"
    };
    title.innerText = titles[choice];

    // Тизмени тазалоо жана маалыматты кошуу
    list.innerHTML = "";
    data[choice].forEach((item, index) => {
        setTimeout(() => {
            let div = document.createElement('div');
            div.className = 'step';
            div.innerHTML = `
                <div class="step-content">
                    <h3>${index + 1}. ${item.title}</h3>
                    <p>${item.desc}</p>
                    <a href="${item.link}" target="_blank" class="learn-more">Кененирээк →</a>
                </div>
            `;
            list.appendChild(div);
        }, index * 200);
    });
}

function goBack() {
    // Кайра башкы менюга кайтуу
    document.getElementById('main-menu').style.display = 'grid';
    document.getElementById('roadmap-area').classList.add('hidden');
}
function goBack() {
    const menu = document.getElementById('main-menu');
    const area = document.getElementById('roadmap-area');
    
    area.classList.add('hidden'); // Жол картасын жашыруу
    menu.style.display = 'grid'; // Менюну кайра чыгаруу
}