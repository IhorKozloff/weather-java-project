import { refs } from '../constants';

const { cityChangerOverlay: dialog, cityChangerBtnEl: trigger, weatherFormEl: form } = refs;
const viewport = window.visualViewport;

function positionDialog() {
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    const width = viewport?.width ?? document.documentElement.clientWidth;
    const height = viewport?.height ?? document.documentElement.clientHeight;

    dialog.style.setProperty('--city-search-viewport-left', `${left}px`);
    dialog.style.setProperty('--city-search-viewport-top', `${top}px`);
    dialog.style.setProperty('--city-search-viewport-width', `${width}px`);
    dialog.style.setProperty('--city-search-viewport-height', `${height}px`);

    if (!dialog.open) return;

    const weather = trigger.closest('.hero-weather-panel-wrapper').getBoundingClientRect();
    const gutter = parseFloat(getComputedStyle(dialog).paddingTop);
    const maxLeft = Math.max(0, dialog.clientWidth - form.offsetWidth - 2 * gutter);
    const maxTop = Math.max(0, dialog.clientHeight - form.offsetHeight - 2 * gutter);
    const anchorLeft = weather.right - left - gutter - form.offsetWidth;
    const anchorTop = trigger.getBoundingClientRect().bottom - top + 12 - gutter;

    dialog.style.setProperty('--city-search-anchor-left', `${Math.min(maxLeft, Math.max(0, anchorLeft))}px`);
    dialog.style.setProperty('--city-search-anchor-top', `${Math.min(maxTop, Math.max(0, anchorTop))}px`);
}

export async function closeOverlay() {
    if (!dialog.classList.contains('is-open')) return;

    dialog.classList.remove('is-open');
    form.inert = true;
    await Promise.allSettled(form.getAnimations().map(animation => animation.finished));
    dialog.close();
    form.inert = false;
    viewport?.removeEventListener('resize', positionDialog);
    viewport?.removeEventListener('scroll', positionDialog);
    window.removeEventListener('resize', positionDialog);
    trigger.focus({ preventScroll: true });
}

export function onCityChangerClick() {
    if (dialog.open) return;

    positionDialog();
    dialog.showModal();
    positionDialog();
    dialog.classList.add('is-open');
    viewport?.addEventListener('resize', positionDialog);
    viewport?.addEventListener('scroll', positionDialog);
    window.addEventListener('resize', positionDialog);
}

export function onCityChangerOverlayCloseBtn() {
    closeOverlay();
}

export function onCloseOverlayEscBtn(event) {
    event.preventDefault();
    closeOverlay();
}
