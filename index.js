/*
  What requires in the further:
  1. State the REAL name of company in companyName.
  2. State working corporate mail in contactEmail.
*/
const SITE_CONFIG = {
    companyName: "KYPRA", // THIS IS A TEMPORARY NAME — need to change in further
    contactEmail: "",    // for example: MyslovsForCyprus@company.com
    projectLinks: {
        atomy: "https://github.com/Aftengel/atomyCyprus",
        telegram: "https://github.com/Aftengel/AtomyKvantBot",
        apps: "https://github.com/Aftengel/apod_flutter"
    }
};

const translations = {
    ru: {
        navAbout: "О компании", navProjects: "Проекты", navApproach: "Подход", navContact: "Контакты",
        headerCta: "Связаться", heroEyebrow: "CYPRUS · TECHNOLOGY · PEOPLE",
        heroTitle: "Создаём цифровое<br><em>с ясной целью.</em>",
        heroCopy: "Разрабатываем веб-продукты, автоматизацию и мобильные приложения, которые помогают людям и компаниям решать повседневные задачи.",
        heroButton1: "Наши проекты", heroButton2: "Узнать о компании", heroBottomLeft: "НЕБОЛЬШАЯ КОМАНДА. БОЛЬШИЕ ИДЕИ.",
        aboutKicker: "О КОМПАНИИ", aboutTitle: "Технологии должны<br>делать жизнь <em>проще.</em>",
        aboutLead: "Мы — технологическая компания, зарегистрированная на Кипре. Соединяем разработку, дизайн и разработку мобильных приложений, чтобы превращать идеи в работающие цифровые решения.",
        aboutBody: "Наша цель — создавать понятные и надёжные инструменты для людей и бизнеса: от современных сайтов до автоматизированных процессов и мобильных приложений, которые решают реальные задачи.",
        aboutLink: "Расскажите о своей идее", capability1: "Веб-разработка", capabilityNote1: "Сайты и цифровые продукты",
        capability2: "Автоматизация", capabilityNote2: "Боты и интеграции", capability3: "Мобильные приложения", capabilityNote3: "Приложения на Flutter",
        projectsKicker: "ИЗБРАННЫЕ ПРОЕКТЫ", projectsTitle: "Идеи, которые<br><em>становятся реальностью.</em>",
        projectsIntro: "Небольшая подборка направлений и продуктов, над которыми мы работаем.",
        projectType1: "Веб-сайт", project1Copy: "Веб-проект с акцентом на ясную структуру, удобный пользовательский опыт и современный визуальный язык.",
        projectType2: "Автоматизация", project2Copy: "Бот для общения с пользователями и автоматизации повторяющихся задач. Возможности проекта можно адаптировать под конкретный сценарий.",
        projectType3: "Flutter-приложения", project3Copy: "Разработка мобильных приложений на Flutter для Android с удобным интерфейсом и практическими функциями.",
        githubLink: "Открыть на GitHub", githubSoon: "GitHub · ссылка скоро появится",
        projectsFootnote: "Ссылки на публичные репозитории GitHub будут добавлены по мере подготовки проектов к публикации.",
        islandKicker: "НАШ ОСТРОВ", islandTitle: "Вдохновлены местом.<br><em>Открыты миру.</em>",
        islandCopy: "Кипр — точка, где встречаются культуры, идеи и новые возможности. Здесь находится наша отправная точка.",
        approachKicker: "КАК МЫ РАБОТАЕМ", approachTitle: "Меньше сложностей.<br><em>Больше смысла.</em>",
        step1Title: "Понимаем задачу", step1Copy: "Изучаем цель, аудиторию и контекст — прежде чем выбирать инструменты.",
        step2Title: "Проектируем решение", step2Copy: "Находим баланс между удобством, технической реализацией и масштабируемостью.",
        step3Title: "Создаём и развиваем", step3Copy: "Запускаем рабочий продукт и улучшаем его на основе обратной связи.",
        contactKicker: "05 / СЛЕДУЮЩИЙ ШАГ", contactTitle: "Есть идея?<br><em>Давайте обсудим.</em>",
        contactCopy: "Расскажите, что хотите создать. Мы открыты к новым проектам, партнёрствам и интересным задачам.",
        contactButton: "Написать нам", contactPlaceholder: "Корпоративная почта будет добавлена перед запуском сайта.",
        footerLine: "Цифровые решения с Кипра — для людей и бизнеса по всему миру.", backTop: "Наверх", rights: "Все права защищены.",
        legalNote: "Компания зарегистрирована на Кипре · Регистрационные данные будут добавлены",
    },
    en: {
        navAbout: "About", navProjects: "Projects", navApproach: "Approach", navContact: "Contact",
        headerCta: "Get in touch", heroEyebrow: "CYPRUS · TECHNOLOGY · PEOPLE",
        heroTitle: "Building digital<br><em>with intention.</em>",
        heroCopy: "We develop web products, automation and mobile apps that help people and businesses solve everyday tasks.",
        heroButton1: "Explore projects", heroButton2: "About the company", heroBottomLeft: "SMALL TEAM. BIG IDEAS.",
        aboutKicker: "ABOUT THE COMPANY", aboutTitle: "Technology should<br>make life <em>simpler.</em>",
        aboutLead: "We are a technology company registered in Cyprus. We bring together engineering, design and mobile application development to turn ideas into useful digital solutions.",
        aboutBody: "Our goal is to create clear and reliable tools for people and businesses — from modern websites to automated workflows and mobile applications that solve real problems.",
        aboutLink: "Tell us about your idea", capability1: "Web development", capabilityNote1: "Websites and digital products",
        capability2: "Automation", capabilityNote2: "Bots and integrations", capability3: "Mobile applications", capabilityNote3: "Flutter applications",
        projectsKicker: "SELECTED PROJECTS", projectsTitle: "Ideas that<br><em>become reality.</em>",
        projectsIntro: "A selection of the products and areas we are working on.",
        projectType1: "Website", project1Copy: "A web project focused on clear structure, a thoughtful user experience and a contemporary visual language.",
        projectType2: "Automation", project2Copy: "A bot for user interaction and repetitive task automation. Its features can be tailored to a specific workflow.",
        projectType3: "Flutter applications", project3Copy: "Flutter-based Android applications with clear interfaces and practical features.",
        githubLink: "View on GitHub", githubSoon: "GitHub · link coming soon",
        projectsFootnote: "Links to public GitHub repositories will be added as the projects are prepared for release.",
        islandKicker: "OUR ISLAND", islandTitle: "Inspired by place.<br><em>Open to the world.</em>",
        islandCopy: "Cyprus is where cultures, ideas and new opportunities meet. It is where our journey begins.",
        approachKicker: "HOW WE WORK", approachTitle: "Less complexity.<br><em>More meaning.</em>",
        step1Title: "Understand the challenge", step1Copy: "We explore the goal, audience and context before choosing the tools.",
        step2Title: "Design the solution", step2Copy: "We balance usability, technical execution and room to scale.",
        step3Title: "Build and evolve", step3Copy: "We launch a working product and improve it through feedback.",
        contactKicker: "05 / THE NEXT STEP", contactTitle: "Have an idea?<br><em>Let's talk.</em>",
        contactCopy: "Tell us what you would like to build. We are open to new projects, partnerships and interesting challenges.",
        contactButton: "Email us", contactPlaceholder: "A company email address will be added before launch.",
        footerLine: "Digital solutions from Cyprus — for people and businesses around the world.", backTop: "Back to top", rights: "All rights reserved.",
        legalNote: "Company registered in Cyprus · Registration details to be added",
    }
};

let currentLanguage = "ru";
const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const desktopNav = document.querySelector(".desktop-nav");

function applyLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        if (translations[language][key]) element.innerHTML = translations[language][key];
    });
    languageToggle.textContent = language === "ru" ? "EN" : "RU";
    languageToggle.setAttribute("aria-label", language === "ru" ? "Switch language to English" : "Переключить язык на русский");
}

languageToggle.addEventListener("click", () => {
    applyLanguage(currentLanguage === "ru" ? "en" : "ru");
});

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
    desktopNav.classList.toggle("is-open", !isOpen);
});

desktopNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        desktopNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

document.querySelectorAll("[data-company-name]").forEach((element) => {
    element.textContent = SITE_CONFIG.companyName;
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

Object.entries(SITE_CONFIG.projectLinks).forEach(([project, url]) => {
    if (!url) return;
    const link = document.querySelector(`[data-project-link="${project}"]`);
    const placeholder = document.querySelector(`[data-project-placeholder="${project}"]`);
    if (link) {
        link.href = url;
        link.hidden = false;
    }
    if (placeholder) placeholder.hidden = true;
});

const emailLink = document.querySelector("[data-email-link]");
const emailPlaceholder = document.querySelector(".contact-placeholder");
if (SITE_CONFIG.contactEmail && emailLink) {
    emailLink.href = `mailto:${SITE_CONFIG.contactEmail}`;
    emailLink.hidden = false;
    if (emailPlaceholder) emailPlaceholder.hidden = true;
}

const revealElements = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                activeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => observer.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
        image.style.display = "none";
        image.parentElement.classList.add("image-unavailable");
    }, { once: true });
});