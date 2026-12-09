import { refs } from "../constants";

export function onInformBtnClick () {
    refs.footerInformBtn.classList.toggle('rotated');
    const expanded = refs.secondaryInformText.classList.toggle('active');
    refs.footerInformBtn.setAttribute('aria-expanded', String(expanded));
    refs.footerSectionEl.classList.toggle('footer-section__extended-text');
};