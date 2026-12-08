import { refs } from '../constants';

function setMenuOpen(isOpen) {
    refs.burgerMenuOpenBtnEl.setAttribute('aria-expanded', String(isOpen));
    refs.burgerMenuEl.toggleAttribute('inert', !isOpen);
}

export function onBurgerMenuToggle() {
    setMenuOpen(refs.burgerMenuEl.hasAttribute('inert'));
}

export function onBurgerMenuOutsideClick(event) {
    if (!refs.burgerMenuEl.hasAttribute('inert') && !refs.burgerMenuWrapperEl.contains(event.target)) {
        setMenuOpen(false);
    }
}

export function onBurgerMenuEscape(event) {
    if (event.key === 'Escape' && !refs.burgerMenuEl.hasAttribute('inert')) {
        setMenuOpen(false);
        refs.burgerMenuOpenBtnEl.focus();
    }
}
