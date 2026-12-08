import { refs } from '../constants';
import { onLanguageSwitcherChange } from './onLanguageSwitcherChange';

function setOpen(menu, isOpen) {
    menu.trigger.setAttribute('aria-expanded', String(isOpen));
    menu.panel.toggleAttribute('inert', !isOpen);
}

export function initHeaderMenus() {
    const language = {
        wrapper: refs.languageMenuEl,
        trigger: refs.languageTriggerEl,
        panel: refs.languageOptionsEl
    };
    const settings = {
        wrapper: refs.burgerMenuWrapperEl,
        trigger: refs.burgerMenuOpenBtnEl,
        panel: refs.burgerMenuEl
    };
    const menus = [language, settings];
    const options = Array.from(refs.languageOptionEls);

    function openMenu(menu) {
        menus.forEach(item => setOpen(item, item === menu));
    }

    menus.forEach(menu => {
        menu.trigger.addEventListener('click', () => {
            if (!menu.panel.hasAttribute('inert')) {
                setOpen(menu, false);
                return;
            }
            openMenu(menu);
            if (menu === language) {
                (options.find(option => option.getAttribute('aria-pressed') === 'true') || options[0]).focus();
            }
        });
    });

    language.trigger.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        openMenu(language);
        options[event.key === 'ArrowDown' ? 0 : options.length - 1].focus();
    });

    language.panel.addEventListener('keydown', event => {
        const index = options.indexOf(document.activeElement);
        let nextIndex;
        switch (event.key) {
            case 'ArrowDown': nextIndex = (index + 1) % options.length; break;
            case 'ArrowUp': nextIndex = (index - 1 + options.length) % options.length; break;
            case 'Home': nextIndex = 0; break;
            case 'End': nextIndex = options.length - 1; break;
            default: return;
        }
        event.preventDefault();
        options[nextIndex].focus();
    });

    language.panel.addEventListener('click', event => {
        const option = event.target.closest('.language-option');
        if (!option) return;
        onLanguageSwitcherChange(option.dataset.language);
        setOpen(language, false);
        language.trigger.focus();
    });

    function closeOutside(event) {
        menus.forEach(menu => {
            if (!menu.panel.hasAttribute('inert') && !menu.wrapper.contains(event.target)) {
                setOpen(menu, false);
            }
        });
    }

    document.addEventListener('click', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const open = menus.find(menu => !menu.panel.hasAttribute('inert'));
        if (open) {
            setOpen(open, false);
            open.trigger.focus();
        }
    });
}
