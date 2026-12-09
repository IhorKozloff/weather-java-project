import { refs } from './js/constants'
import { 
    onCityChangerClick,
    onCityChangerOverlayCloseBtn,
    onCloseOverlayEscBtn,
    onSearchFormSubmit,
    onSeasonThemeListClick,
    initHeaderMenus,
    onInformBtnClick,
    LanguageSwitcher,
    updateActiveHeaderLink,
    getWeather,
    seasonThemeSwitcher
} from './js/tools';

async function onStart () {
    const currentLang = localStorage.getItem("userLanguage");
    const currentSeasonTheme = localStorage.getItem("userTheme");

    function setLanguage () {
        if (!currentLang) {
            localStorage.setItem("userLanguage", "ua");
            LanguageSwitcher();
        } else {
            LanguageSwitcher();
        }
    }
    
    function setTheme () {
        if (!currentSeasonTheme) {
            localStorage.setItem("userTheme", "noTheme");
            seasonThemeSwitcher();
        } else {
            seasonThemeSwitcher();
        }
    }


    setLanguage();
    setTheme();
    getWeather(); 
};





refs.seasonThemeListEl.addEventListener('click', onSeasonThemeListClick)
initHeaderMenus();
window.addEventListener('hashchange', updateActiveHeaderLink);
refs.weatherFormEl.addEventListener('submit', onSearchFormSubmit);
refs.cityChangerBtnEl.addEventListener('click', onCityChangerClick);
refs.footerInformBtn.addEventListener('click', onInformBtnClick);
refs.cityChangerCloseBtnEl.addEventListener('click', onCityChangerOverlayCloseBtn)
refs.cityChangerOverlay.addEventListener('cancel', onCloseOverlayEscBtn);
refs.cityChangerOverlay.addEventListener('click', event => {
    if (event.target === refs.cityChangerOverlay) onCityChangerOverlayCloseBtn();
});



onStart()
