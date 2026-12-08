import { refs, weatherComponentsNames } from '../constants';
import { iconGenerator } from '../tools/iconGenerator';

const moment = require('moment')

function weatherTemplateDataCreator () {
    const language = localStorage.getItem("userLanguage");
    return  weatherComponentsNames.find(item => item.language === language);
};

function weatherCard({ name, inch }, value, iconPath) {
    return `
        <li class="current-weather-item">
            <svg class="weather-component-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="${iconPath}" />
            </svg>
            <div class="weather-component-content">
                <div class="weather-component">${name}</div>
                <div class="weather-component-reading">
                    <span class="weather-component-value">${value}</span>
                    <span class="weather-component-inch">${inch}</span>
                </div>
            </div>
        </li>
    `;
}

export function weatherCreator (data) {
    
    const { id, description } = data.weather[0];
    const weatherIconClass = iconGenerator(id);
    
    const { components: { wind, visibility, pressure, humidity, cloudiness, tMinMax} } = weatherTemplateDataCreator();

    refs.heroWeatherOutletEl.innerHTML = `

        <div class="current-weather-preview-content-wrapper ${weatherIconClass}">

            <div class="city-name-wrapper"">
                <p class="city-name">${data.name}</p>
            </div>


            

            <div class="current-weather-lower-content">
                <div class="current-weather-temperature-wrapper">
                    <span class="current-weather-temperature">${Math.round(data.main.temp)}</span>
                </div>
                <p class="current-weather-description">${description}</p>
            </div>
        

        </div>
    `;
    
    
    
    refs.currentWeatherOutletEl.innerHTML = `
        <div class="current-weather-summary">
            <p class="current-weather-city">${data.name}</p>
            <span class="current-weather-summary-date">${moment(Date.now()).locale("ru").format('L').split("/").join(".")}</span>
            <div class="current-weather-condition-icon ${weatherIconClass}" aria-hidden="true"></div>
            <p class="current-weather-summary-temperature">${Math.round(data.main.temp)}<span>&deg;</span></p>
            <p class="current-weather-summary-description">${description}</p>
        </div>

        <ul class="current-weather-list">
            ${weatherCard(wind, data.wind.speed,
                "M3 8h12a2.5 2.5 0 1 0-2.5-2.5M3 12h16a2 2 0 1 1-2 2M3 16h8a2.5 2.5 0 1 1-2.5 2.5")}
            ${weatherCard(visibility, data.visibility / 1000,
                "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12ZM14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z")}
            ${weatherCard(pressure, Math.round(data.main.pressure / 1.33),
                "M4 18a9 9 0 1 1 16 0H4ZM12 14l4-4M7 11l1 1M12 7v1M17 14h1")}
            ${weatherCard(humidity, data.main.humidity,
                "M12 3c3 4 7 8.1 7 12a7 7 0 0 1-14 0c0-3.9 4-8 7-12ZM8 15a4 4 0 0 0 4 4")}
            ${weatherCard(cloudiness, data.clouds.all,
                "M6.5 18a4.5 4.5 0 1 1 .8-8.9 5.5 5.5 0 0 1 10.6 1.4H19a3.75 3.75 0 0 1 0 7.5H6.5Z")}
            ${weatherCard(tMinMax, `${Math.round(data.main.temp_min)} - ${Math.round(data.main.temp_max)}`,
                "M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0ZM12 17v-6M17 7h3M17 11h2")}
        </ul>
    
    `;
        
    
    refs.cityChangerBtnEl.classList.remove('hidden')

    
}
