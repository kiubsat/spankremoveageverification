// ==UserScript==
// @name         Remove Age Verification / Auth Modal + Unlock Scroll + Remove All Blurs
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Remove modais, destrava scroll, remove safety-blur e todos os blurs de thumbnails
// @author       Você
// @match        *://*/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    const SELECTORS_TO_REMOVE = [
        '#advanced-adv',
        '#register-age-verification',
        '#adv-entry-flow-step1',
        '#adv-entry-flow-step2',
        '#adv-verification',
        '.adv-advanced-required-modal',
        '#av-wrapper',
        '.remodal-overlay',
        '#modal-loader',
        '[data-id="languageModal"]',
        '#alpine-notifications',
        '#safety-blur' // <-- camada de blur de segurança
    ];

    function removeUnwantedElements() {
        SELECTORS_TO_REMOVE.forEach(sel => {
            document.querySelectorAll(sel).forEach(el => el.remove());
        });
    }

    function unlockScroll() {
        const html = document.documentElement;
        const body = document.body;
        if (html) {
            html.classList.remove('overflow-hidden');
            html.style.overflow = 'auto';
            html.style.overflowY = 'auto';
            html.style.height = 'auto';
        }
        if (body) {
            body.classList.remove('overflow-hidden', 'fixed', 'h-full', 'w-full');
            body.style.position = 'static';
            body.style.overflow = 'auto';
            body.style.overflowY = 'auto';
            body.style.height = 'auto';
            body.style.width = 'auto';
        }
    }

    function removeBlurs() {
        // 1. Remove classes de blur
        document.querySelectorAll('[class*="backdrop-blur"], [class*="blur-"], [class*="blur"]').forEach(el => {
            if (el.classList) {
                Array.from(el.classList).forEach(cls => {
                    if (/^(backdrop-blur|blur)(-.*)?$/.test(cls)) {
                        el.classList.remove(cls);
                    }
                });
            }
        });

        // 2. Remove filter/backdrop-filter inline com blur de qualquer elemento
        document.querySelectorAll('[style*="blur"], [style*="filter"]').forEach(el => {
            if (el.style) {
                if (el.style.filter && el.style.filter.includes('blur')) {
                    el.style.filter = el.style.filter.replace(/blur\([^)]+\)/g, '').trim();
                }
                if (el.style.backdropFilter && el.style.backdropFilter.includes('blur')) {
                    el.style.backdropFilter = 'none';
                }
                if (el.style.webkitBackdropFilter && el.style.webkitBackdropFilter.includes('blur')) {
                    el.style.webkitBackdropFilter = 'none';
                }
            }
        });
    }

    function injectGlobalCSS() {
        const styleId = 'tm-remove-blur-style';
        if (document.getElementById(styleId)) return;

        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
            /* Remove safety blur */
            #safety-blur {
                display: none !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
                filter: none !important;
            }

            /* Remove blur de qualquer elemento, incluindo thumbnails/imagens/vídeos */
            *, *::before, *::after {
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }

            img, video, picture, [class*="thumb"], [class*="thumbnail"], [class*="preview"] {
                filter: none !important;
                -webkit-filter: none !important;
            }

            /* Remove classes utilitárias de blur que possam estar aplicando filtro */
            [class*="backdrop-blur"],
            [class*="blur-"],
            [class*="safety"] {
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
                filter: none !important;
                -webkit-filter: none !important;
            }
        `;
        (document.head || document.documentElement).appendChild(style);
    }

    function applyAll() {
        removeUnwantedElements();
        unlockScroll();
        removeBlurs();
        injectGlobalCSS();
    }

    // Debounce
    let scheduled = false;
    function scheduleApply() {
        if (scheduled) return;
        scheduled = true;
        const run = () => {
            applyAll();
            scheduled = false;
        };
        if (window.requestIdleCallback) {
            requestIdleCallback(run, { timeout: 200 });
        } else {
            setTimeout(run, 200);
        }
    }

    injectGlobalCSS();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyAll);
    } else {
        applyAll();
    }
    window.addEventListener('load', applyAll);

    const observer = new MutationObserver(scheduleApply);
    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style']
    });

    setInterval(applyAll, 5000);
})();
