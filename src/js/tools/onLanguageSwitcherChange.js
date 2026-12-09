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
        aboutText: [
            'Ми віримо, що гарна погода — це не лише сонячні дні, а й можливість проводити більше часу з близькими, відкривати нові місця та створювати незабутні спогади.',
            'W-Clear допомагає планувати подорожі, прогулянки, зустрічі з друзями та активний відпочинок. Зручний доступ до інформації про погоду дозволяє краще підготуватися до будь-яких змін і насолоджуватися кожною миттю.',
            'Незалежно від пори року та вашого місцезнаходження, завжди можна знайти привід для нових пригод. Відкривайте навколишній світ, діліться враженнями та наповнюйте кожен день яскравими подіями разом із W-Clear.'
        ],
        footerTitle: 'Сучасні <span>технології</span>',
        footerText: 'Сучасні технології дозволяють отримувати інформацію про погоду швидко та зручно. W-Clear поєднує актуальні метеорологічні дані, зрозумілий інтерфейс і зручні інструменти для планування повсякденного життя. Температура, вологість, атмосферний тиск, швидкість вітру та інші погодні показники доступні в одному місці.',
        footerDetails: 'Можливість вибору міста, мови інтерфейсу та сезонного оформлення робить застосунок більш персоналізованим. Ми прагнемо зробити інформацію про погоду доступною, зрозумілою та корисною для кожного користувача, незалежно від його місцезнаходження та пристрою.',
        changeCity: 'Змінити місто?',
        citySearch: ['Знайдіть своє місто', 'Місто, регіон', 'Шукати', 'Наприклад: Київ або Kyiv.', 'Закрити'],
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
        aboutText: [
            'We believe that good weather is about more than sunny days. It is an opportunity to spend more time with loved ones, discover new places, and create unforgettable memories.',
            'W-Clear helps you plan trips, outdoor activities, walks, and meetings with friends. Easy access to weather information allows you to prepare for changing conditions and enjoy every moment with greater confidence.',
            'Regardless of the season or your location, there is always a reason to discover something new. Explore the world around you, share your experiences, and make every day a little more memorable with W-Clear.'
        ],
        footerTitle: 'Modern <span>technology</span>',
        footerText: 'Modern technology makes weather information easier and faster to access. W-Clear combines up-to-date meteorological data, an intuitive interface, and convenient tools for everyday planning. Temperature, humidity, atmospheric pressure, wind speed, and other weather conditions are available in one place.',
        footerDetails: 'Customizable location settings, multiple interface languages, and seasonal themes provide a more personalized experience. Our goal is to make weather information accessible, understandable, and useful for everyone, regardless of their location or the device they use.',
        changeCity: 'Change city?',
        citySearch: ['Find your city', 'City, region', 'Search', 'For example: Kyiv.', 'Close'],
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
        aboutText: [
            'Wir glauben, dass gutes Wetter mehr bedeutet als nur sonnige Tage. Es bietet die Möglichkeit, mehr Zeit mit unseren Liebsten zu verbringen, neue Orte zu entdecken und unvergessliche Erinnerungen zu schaffen.',
            'W-Clear hilft Ihnen bei der Planung von Reisen, Spaziergängen, Treffen mit Freunden und Aktivitäten im Freien. Der einfache Zugang zu Wetterinformationen ermöglicht es Ihnen, sich besser auf wechselnde Bedingungen vorzubereiten.',
            'Unabhängig von der Jahreszeit oder Ihrem Standort gibt es immer einen Grund für neue Abenteuer. Entdecken Sie die Welt, teilen Sie Ihre Erlebnisse und gestalten Sie jeden Tag mit W-Clear ein wenig besonderer.'
        ],
        footerTitle: 'Moderne <span>Technologien</span>',
        footerText: 'Moderne Technologien ermöglichen einen schnellen und einfachen Zugang zu Wetterinformationen. W-Clear verbindet aktuelle meteorologische Daten mit einer intuitiven Benutzeroberfläche und praktischen Werkzeugen für die tägliche Planung. Temperatur, Luftfeuchtigkeit, Luftdruck, Windgeschwindigkeit und weitere Wetterdaten stehen an einem Ort zur Verfügung.',
        footerDetails: 'Die Auswahl des Standorts, der Sprache und des saisonalen Designs ermöglicht ein personalisiertes Nutzererlebnis. Unser Ziel ist es, Wetterinformationen für alle Menschen zugänglich, verständlich und nützlich zu machen, unabhängig von ihrem Standort oder dem verwendeten Gerät.',
        changeCity: 'Stadt ändern?',
        citySearch: ['Finde deine Stadt', 'Stadt, Region', 'Suchen', 'Zum Beispiel: Berlin.', 'Schließen'],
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
        aboutText: [
            'Nous croyons que le beau temps ne se résume pas aux journées ensoleillées. C\'est aussi l\'occasion de passer du temps avec ses proches, de découvrir de nouveaux endroits et de créer des souvenirs inoubliables.',
            'W-Clear vous aide à organiser vos voyages, vos promenades, vos rencontres entre amis et vos activités en plein air. Un accès simple aux informations météorologiques vous permet de mieux anticiper les changements.',
            'Quelle que soit la saison ou votre localisation, il existe toujours une occasion de vivre de nouvelles aventures. Explorez le monde, partagez vos expériences et profitez pleinement de chaque journée avec W-Clear.'
        ],
        footerTitle: 'Technologies <span>modernes</span>',
        footerText: 'Les technologies modernes permettent d\'accéder rapidement et facilement aux informations météorologiques. W-Clear associe des données météorologiques actualisées, une interface intuitive et des outils pratiques pour organiser votre quotidien. La température, l\'humidité, la pression atmosphérique, la vitesse du vent et d\'autres indicateurs sont disponibles au même endroit.',
        footerDetails: 'Le choix de la ville, de la langue et du thème saisonnier offre une expérience personnalisée. Notre objectif est de rendre les informations météorologiques accessibles, compréhensibles et utiles à tous, quel que soit l\'appareil utilisé.',
        changeCity: 'Changer de ville ?',
        citySearch: ['Trouvez votre ville', 'Ville, région', 'Rechercher', 'Par exemple : Paris.', 'Fermer'],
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
        aboutText: [
            'Crediamo che il bel tempo non significhi soltanto giornate di sole, ma anche la possibilità di trascorrere più tempo con le persone care, scoprire nuovi luoghi e creare ricordi indimenticabili.',
            'W-Clear ti aiuta a organizzare viaggi, passeggiate, incontri con gli amici e attività all\'aria aperta. Un facile accesso alle informazioni meteorologiche permette di prepararsi meglio ai cambiamenti e godersi ogni momento.',
            'Indipendentemente dalla stagione o dalla tua posizione, c\'è sempre un motivo per vivere nuove avventure. Esplora il mondo, condividi le tue esperienze e rendi ogni giornata speciale insieme a W-Clear.'
        ],
        footerTitle: 'Tecnologie <span>moderne</span>',
        footerText: 'Le tecnologie moderne consentono di accedere alle informazioni meteorologiche in modo semplice e veloce. W-Clear combina dati meteorologici aggiornati, un\'interfaccia intuitiva e strumenti pratici per organizzare la vita quotidiana. Temperatura, umidità, pressione atmosferica, velocità del vento e altri indicatori sono disponibili in un unico luogo.',
        footerDetails: 'La possibilità di scegliere la città, la lingua e il tema stagionale offre un\'esperienza personalizzata. Il nostro obiettivo è rendere le informazioni meteorologiche accessibili, comprensibili e utili a tutti, indipendentemente dalla posizione o dal dispositivo utilizzato.',
        changeCity: 'Cambiare città?',
        citySearch: ['Trova la tua città', 'Città, regione', 'Cerca', 'Per esempio: Roma.', 'Chiudi'],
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
    refs.aboutTextEls.forEach((paragraph, index) => {
        paragraph.textContent = text.aboutText[index];
    });
    refs.footerTextEl.textContent = text.footerText;
    refs.footerDetailsEl.textContent = text.footerDetails;
    refs.footerTittleOutletEl.innerHTML = `<h2 class="footer-tittle" id="footer-technology-title">${text.footerTitle}</h2>`;
    refs.cityChangerBtnEl.textContent = text.changeCity;
    refs.futureWeatherTextOutlet.innerHTML = `
        <h2>${text.forecastTitle}</h2>
        <h3 class="soon-tittle">${text.comingSoon}</h3>
        <h3 class="text-tittle">${text.forecastSubtitle}</h3>
        <p>${text.forecastText}</p>
        <p>${text.currentWeatherText}</p>
    `;

    const [searchTitle, searchPlaceholder, searchButton, searchTip, searchClose] = text.citySearch;
    refs.weatherFormEl.querySelector('.form-tittle').textContent = searchTitle;
    refs.weatherFormEl.elements.city.placeholder = searchPlaceholder;
    refs.weatherFormEl.querySelector('.weather-btn').textContent = searchButton;
    refs.weatherFormEl.querySelector('.form-tips').textContent = searchTip;
    refs.cityChangerCloseBtnEl.setAttribute('aria-label', searchClose);
}

export function onLanguageSwitcherChange(language) {
    if (localStorage.getItem('userLanguage') === language) {
        return;
    }
    localStorage.setItem('userLanguage', language);
    LanguageSwitcher();
    getWeather();
}
