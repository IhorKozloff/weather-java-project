import { refs, navBarMurkUp, modalMenuTittles } from '../constants';
import { getWeather } from '../tools';

const pageTranslations = {
    ua: {
        locale: 'uk',
        languageLabel: 'Мова',
        heroTitle: 'Погода - <span>плани</span> на майбутнє',
        heroText: 'Правдива погода допоможе швидко та без зусиль скласти плани на майбутнє, зустрічі з друзями чи відпочинок на природі.',
        viewWeather: 'Дивитися',
        aboutTitle: 'Дружня <span>спільнота</span>',
        footerTitle: 'Новітнє <span>обладнання</span>',
        changeCity: 'Змінити місто?',
        citySearch: ['Введіть назву міста для пошуку', 'Місто, регіон', 'Шукати', 'Наприклад: Київ або Kyiv.'],
        forecastTitle: 'Погода - <span>надихає</span>',
        comingSoon: 'Скоро на сайті',
        forecastSubtitle: 'Найточніший прогноз погоди',
        forecastText: 'Дружня команда кваліфікованих розробників працює над тим, щоб наша програма могла надавати інформацію про погоду на найближчі 7, 10 днів, а також на цілий місяць уперед.',
        currentWeatherText: 'А поки що, нижче пропонуємо ознайомитися з погодою на сьогоднішній день. Та нехай удача супроводжує вас!'
    },
    eng: {
        locale: 'en',
        languageLabel: 'Language',
        heroTitle: 'Weather - <span>plans</span> for the future',
        heroText: 'True weather will help you quickly and effortlessly make plans for the future, meet friends or relax in nature.',
        viewWeather: 'Watch',
        aboutTitle: 'Friendly <span>community</span>',
        footerTitle: 'Latest <span>equipment</span>',
        changeCity: 'Change city?',
        citySearch: ['Enter a city name to search', 'City, region', 'Search', 'For example: Kyiv.'],
        forecastTitle: 'Weather - <span>inspires</span>',
        comingSoon: 'Coming soon',
        forecastSubtitle: 'The most accurate weather forecast',
        forecastText: 'A friendly team of qualified developers is working on so that our application can provide weather information on the next 7, 10 days, as well as a whole month ahead.',
        currentWeatherText: 'In the meantime, below we offer you to get acquainted with the weather for today. And may good luck accompany you!'
    },
    de: {
        locale: 'de',
        languageLabel: 'Sprache',
        heroTitle: 'Wetter für deine <span>Pläne</span>',
        heroText: 'Verlässliche Wetterdaten helfen dir, Treffen mit Freunden und Ausflüge ins Freie zu planen.',
        viewWeather: 'Wetter ansehen',
        aboutTitle: 'Eine freundliche <span>Gemeinschaft</span>',
        footerTitle: 'Moderne <span>Ausrüstung</span>',
        changeCity: 'Stadt ändern?',
        citySearch: ['Gib einen Stadtnamen ein', 'Stadt, Region', 'Suchen', 'Zum Beispiel: Berlin.'],
        forecastTitle: 'Wetter <span>inspiriert</span>',
        comingSoon: 'Demnächst verfügbar',
        forecastSubtitle: 'Präzise Wettervorhersage',
        forecastText: 'Unser Team arbeitet an Wettervorhersagen für die nächsten 7 und 10 Tage sowie für einen ganzen Monat.',
        currentWeatherText: 'Bis dahin findest du weiter unten das aktuelle Wetter.'
    },
    fr: {
        locale: 'fr',
        languageLabel: 'Langue',
        heroTitle: 'La météo pour <span>préparer</span> vos projets',
        heroText: 'Une météo fiable vous aide à organiser vos rencontres entre amis et vos sorties en plein air.',
        viewWeather: 'Voir la météo',
        aboutTitle: 'Une communauté <span>chaleureuse</span>',
        footerTitle: 'Des équipements <span>modernes</span>',
        changeCity: 'Changer de ville ?',
        citySearch: ['Saisissez le nom d’une ville', 'Ville, région', 'Rechercher', 'Par exemple : Paris.'],
        forecastTitle: 'La météo <span>inspire</span>',
        comingSoon: 'Bientôt disponible',
        forecastSubtitle: 'Des prévisions météo précises',
        forecastText: 'Notre équipe travaille sur des prévisions à 7 et 10 jours, ainsi que sur des prévisions pour un mois entier.',
        currentWeatherText: 'En attendant, retrouvez la météo actuelle ci-dessous.'
    },
    it: {
        locale: 'it',
        languageLabel: 'Lingua',
        heroTitle: 'Il meteo per <span>organizzare</span> i tuoi programmi',
        heroText: 'Previsioni affidabili ti aiutano a organizzare incontri con gli amici e attività all’aria aperta.',
        viewWeather: 'Guarda il meteo',
        aboutTitle: 'Una comunità <span>accogliente</span>',
        footerTitle: 'Attrezzature <span>moderne</span>',
        changeCity: 'Cambiare città?',
        citySearch: ['Inserisci il nome di una città', 'Città, regione', 'Cerca', 'Per esempio: Roma.'],
        forecastTitle: 'Il meteo <span>ispira</span>',
        comingSoon: 'Prossimamente',
        forecastSubtitle: 'Previsioni meteo precise',
        forecastText: 'Il nostro team lavora a previsioni per i prossimi 7 e 10 giorni e per un mese intero.',
        currentWeatherText: 'Nel frattempo, puoi consultare il meteo di oggi qui sotto.'
    }
};

function localizeSettings({ tittles, buttonLabel, seasons }) {
    refs.seasonThemeLabel.forEach((title, index) => {
        title.textContent = tittles[index];
    });
    refs.burgerMenuOpenBtnEl.setAttribute('aria-label', buttonLabel);
    if (refs.burgerMenuLabelEl) {
        refs.burgerMenuLabelEl.textContent = buttonLabel;
    }
    refs.seasonThemeOptionsEl.forEach(option => {
        option.setAttribute('aria-label', seasons[option.dataset.value]);
    });
}

export function updateActiveHeaderLink() {
    const target = window.location.hash || '#current-weather';
    refs.headerSectionEl.querySelectorAll('.header-nav .item-link').forEach(link => {
        if (link.hash === target) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

export function LanguageSwitcher() {
    const savedLanguage = localStorage.getItem('userLanguage');
    const menu = modalMenuTittles.find(item => item.name === savedLanguage) || modalMenuTittles[0];
    const language = menu.name;
    if (language !== savedLanguage) {
        localStorage.setItem('userLanguage', language);
    }

    const text = pageTranslations[language];
    document.documentElement.lang = text.locale;
    refs.languageOptionEls.forEach(option => {
        const selected = option.dataset.language === language;
        option.setAttribute('aria-pressed', String(selected));
        if (selected) {
            refs.languageCurrentCodeEl.textContent = option.querySelector('.language-code').textContent;
            const languageName = option.querySelector('.language-name').textContent;
            refs.languageTriggerEl.setAttribute('aria-label', `${text.languageLabel}: ${languageName}`);
        }
    });
    localizeSettings(menu);

    refs.navigationEl.forEach(nav => {
        nav.innerHTML = navBarMurkUp[language];
    });
    updateActiveHeaderLink();
    refs.heroTittlePanel.innerHTML = `
        <h1 class="hero-tittle">${text.heroTitle}</h1>
        <p class="hero-about">${text.heroText}</p>
        <a href="#current-weather">
            <button type="button" class="hero-btn">${text.viewWeather}</button>
        </a>
    `;
    refs.aboutTittleOutletEl.innerHTML = `<h2 class="about-tittle">${text.aboutTitle}</h2>`;
    refs.footerTittleOutletEl.innerHTML = `<h2 class="footer-tittle">${text.footerTitle}</h2>`;
    refs.cityChangerBtnEl.textContent = text.changeCity;
    refs.futureWeatherTextOutlet.innerHTML = `
        <h2>${text.forecastTitle}</h2>
        <h3 class="soon-tittle">${text.comingSoon}</h3>
        <h3 class="text-tittle">${text.forecastSubtitle}</h3>
        <p>${text.forecastText}</p>
        <p>${text.currentWeatherText}</p>
    `;

    const [searchTitle, searchPlaceholder, searchButton, searchTip] = text.citySearch;
    refs.weatherFormEl.querySelector('.form-tittle').textContent = searchTitle;
    refs.weatherFormEl.elements.city.placeholder = searchPlaceholder;
    refs.weatherFormEl.querySelector('.weather-btn').textContent = searchButton;
    refs.weatherFormEl.querySelector('.form-tips').textContent = searchTip;
}

export function onLanguageSwitcherChange(language) {
    if (localStorage.getItem('userLanguage') === language) {
        return;
    }
    localStorage.setItem('userLanguage', language);
    LanguageSwitcher();
    getWeather();
}
