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

    var email = document.getElementById('email');
    var emailHint = document.getElementById('email-hint');
    if (email && emailHint) {
        var domains = ['gmail.com', 'googlemail.com', 'ymail.com', 'mail.com', 'yahoo.com', 'yahoo.co.uk', 'yahoo.co.za',
            'outlook.com', 'hotmail.com', 'hotmail.co.uk', 'hotmail.co.za', 'live.com', 'live.co.za', 'icloud.com',
            'webmail.co.za', 'mweb.co.za', 'telkomsa.net', 'vodamail.co.za'];
        var formatMessage = 'Enter a full email address, like name@example.com.';
        var emailTimer;
        var emailVisited = false;
        var shownHint = '';

        // True when one added, missing, wrong or swapped letter separates the two.
        var isOneTypo = function (typed, known) {
            if (typed === known || Math.abs(typed.length - known.length) > 1) {
                return false;
            }
            var i = 0;
            while (typed[i] === known[i]) {
                i++;
            }
            if (typed.length === known.length) {
                return typed.slice(i + 1) === known.slice(i + 1) ||
                    (typed[i] === known[i + 1] && typed[i + 1] === known[i] && typed.slice(i + 2) === known.slice(i + 2));
            }
            return typed.length > known.length ?
                typed.slice(i + 1) === known.slice(i) :
                typed.slice(i) === known.slice(i + 1);
        };

        var suggestEmail = function (value) {
            var at = value.lastIndexOf('@') + 1;
            var domain = value.slice(at).toLowerCase();
            if (domains.indexOf(domain) !== -1) {
                return '';
            }
            var match = domains.filter(function (known) {
                return isOneTypo(domain, known);
            })[0] || domain.replace(/\.(con|cmo|comm|ocm|vom|xom)$/, '.com');
            return match === domain ? '' : value.slice(0, at) + match;
        };

        var isFullEmail = function () {
            email.setCustomValidity('');
            var valid = email.validity.valid && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value);
            if (email.value && !valid) {
                email.setCustomValidity(formatMessage);
            }
            return valid;
        };

        var showEmailHint = function () {
            var value = email.value;
            var valid = isFullEmail();
            var state = '';
            var message = '';
            var suggestion = '';

            if (value && !valid) {
                if (emailVisited || value.indexOf('@') !== -1) {
                    state = 'is-error';
                    message = formatMessage;
                }
            } else if (value) {
                suggestion = suggestEmail(value);
                state = suggestion ? 'is-warning' : 'is-ok';
                message = suggestion ? 'Did you mean ' : '\u2713 Email address looks good.';
            }

            // Rebuilding an unchanged hint on blur would swallow a click on the suggestion.
            if (shownHint === message + suggestion) {
                return;
            }
            shownHint = message + suggestion;
            emailHint.className = 'field-hint ' + state;
            emailHint.textContent = message;
            email.setAttribute('aria-invalid', String(state === 'is-error'));

            if (suggestion) {
                var fix = document.createElement('button');
                fix.type = 'button';
                fix.textContent = suggestion;
                fix.addEventListener('click', function () {
                    email.value = suggestion;
                    showEmailHint();
                    email.focus();
                });
                emailHint.append(fix, '?');
            }
        };

        email.addEventListener('input', function () {
            isFullEmail();
            clearTimeout(emailTimer);
            emailTimer = setTimeout(showEmailHint, 600);
        });

        email.addEventListener('blur', function () {
            emailVisited = true;
            clearTimeout(emailTimer);
            showEmailHint();
        });

        email.form.addEventListener('reset', function () {
            emailVisited = false;
            clearTimeout(emailTimer);
            // The reset event fires before the values are cleared.
            setTimeout(showEmailHint);
        });
    }

    var form = document.querySelector('.form');
    var formStatus = document.getElementById('form-status');
    if (form && formStatus && window.fetch) {
        var sendButton = form.querySelector('[type="submit"]');
        var sendLabel = sendButton.innerHTML;

        var setStatus = function (state, message) {
            formStatus.className = 'form-status full ' + state;
            formStatus.textContent = message;
        };

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            sendButton.disabled = true;
            sendButton.textContent = 'Sending\u2026';
            setStatus('', '');

            fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(form)
            }).then(function (response) {
                return response.json();
            }).then(function (result) {
                if (String(result.success) !== 'true') {
                    throw new Error(result.message);
                }
                form.reset();
                setStatus('is-ok', '\u2713 Thanks, your message has been sent. I\u2019ll get back to you soon.');
            }).catch(function () {
                setStatus('is-error', 'Sorry, your message could not be sent. Please try again or email me at Tshifhiwa667@gmail.com.');
            }).then(function () {
                sendButton.disabled = false;
                sendButton.innerHTML = sendLabel;
            });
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
