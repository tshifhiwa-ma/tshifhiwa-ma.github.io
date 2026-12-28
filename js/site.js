(function () {
    'use strict';

    var root = document.documentElement;
    var themeToggle = document.querySelector('.theme-toggle');
    var menuToggle = document.querySelector('.menu-toggle');
    var nav = document.querySelector('.nav');

    function labelThemeToggle() {
        var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    }

    if (themeToggle) {
        labelThemeToggle();
        themeToggle.addEventListener('click', function () {
            root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            labelThemeToggle();
            try {
                localStorage.setItem('theme', root.dataset.theme);
            } catch (error) {
                // Storage can be blocked; the theme still applies to this page.
            }
        });
    }

    if (menuToggle && nav) {
        var setMenu = function (open) {
            nav.classList.toggle('is-open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
        };

        menuToggle.addEventListener('click', function () {
            setMenu(!nav.classList.contains('is-open'));
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && nav.classList.contains('is-open')) {
                setMenu(false);
                menuToggle.focus();
            }
        });
    }

    var year = document.querySelector('[data-year]');
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion && 'IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -40px' });

        document.querySelectorAll('.section .card, .section-head, .timeline > li, .cta').forEach(function (element) {
            // Content already on screen stays put so it does not flash on load.
            if (element.getBoundingClientRect().top > window.innerHeight) {
                element.classList.add('reveal');
                observer.observe(element);
            }
        });
    }
}());
