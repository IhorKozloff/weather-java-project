const navigationLinks = ['current-weather', 'about-us', 'reliability', 'contacts'];

function navigationMarkup(labels) {
    const links = navigationLinks.map((anchor, index) => `
        <li class="link-item">
            <a href="#${anchor}" class="item-link">${labels[index]}</a>
        </li>
    `).join('');

    return `<ul class="link-list">${links}</ul>`;
}

export const navBarMurkUp = {
    ua: navigationMarkup(['Погода', 'Про нас', 'Надійність', 'Контакти']),
    eng: navigationMarkup(['Weather', 'About us', 'Reliability', 'Contacts']),
    de: navigationMarkup(['Wetter', 'Über uns', 'Zuverlässigkeit', 'Kontakt']),
    fr: navigationMarkup(['Météo', 'À propos', 'Fiabilité', 'Contact']),
    it: navigationMarkup(['Meteo', 'Chi siamo', 'Affidabilità', 'Contatti'])
};
