import { getWeather, seasonThemeSwitcher, closeOverlay } from '../tools';

export async function onSearchFormSubmit (event) {
    event.preventDefault();

    const request = event.currentTarget.elements.city.value
   
    
    getWeather(request);

    closeOverlay();
};

export function onSeasonThemeListClick (event) {
    const option = event.target.closest('.season-theme-options-item');
    if (!option) {
        return;
    }
    localStorage.setItem("userTheme", option.dataset.value);
    seasonThemeSwitcher();
};
