/* ==========================================================================
   AHTSON HOLDINGS LTD — Main JavaScript
   Vanilla JS, no dependencies. Progressive enhancement over static HTML.
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  var body = document.body;
  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function prefersReducedMotion() {
    return reduceMotionQuery.matches;
  }

  /* Signals to the inline head script that main.js is active. */
  window.__ahlReady = true;

  /* ------------------------------------------------------------------------
     1. Dynamic copyright year
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Header scroll state + back-to-top visibility + scroll spy
     ------------------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  var backToTop = document.getElementById('back-to-top');
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var spySections = spyLinks
    .map(function (link) {
      var id = link.getAttribute('href');
      return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
    })
    .filter(Boolean);
  var lastCurrentId = '';
  var scrollTicking = false;

  function setCurrentNav(id) {
    if (id === lastCurrentId) return;
    lastCurrentId = id;
    spyLinks.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateScrollUI() {
    scrollTicking = false;
    var y = window.pageYOffset || html.scrollTop || 0;

    if (header) {
      header.classList.toggle('is-scrolled', y > 8);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > 640);
    }

    if (spySections.length) {
      var headerH = header ? header.offsetHeight : 74;
      var line = y + headerH + window.innerHeight * 0.32;
      var currentId = spySections[0].id;

      for (var i = 0; i < spySections.length; i++) {
        var top = spySections[i].getBoundingClientRect().top + y;
        if (top <= line) {
          currentId = spySections[i].id;
        }
      }

      var atBottom = window.innerHeight + y >= html.scrollHeight - 4;
      if (atBottom) {
        currentId = spySections[spySections.length - 1].id;
      }
      setCurrentNav(currentId);
    }
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  window.addEventListener('load', requestScrollUpdate);
  updateScrollUI();

  /* ------------------------------------------------------------------------
     3. Mobile navigation (accessible disclosure + focus trap)
     ------------------------------------------------------------------------ */
  var nav = document.getElementById('primary-navigation');
  var navToggle = document.getElementById('nav-toggle');
  var navBackdrop = document.getElementById('nav-backdrop');
  var brandLink = document.querySelector('.brand');
  var mobileNavQuery = window.matchMedia('(max-width: 1023.98px)');

  function isMenuOpen() {
    return !!(nav && nav.classList.contains('is-open'));
  }

  function openMenu() {
    if (!nav || !navToggle) return;
    nav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    if (navBackdrop) navBackdrop.hidden = false;
    body.classList.add('nav-open');
  }

  function closeMenu(returnFocus) {
    if (!nav || !navToggle) return;
    var wasOpen = nav.classList.contains('is-open');
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    if (navBackdrop) navBackdrop.hidden = true;
    body.classList.remove('nav-open');
    if (wasOpen && returnFocus) {
      navToggle.focus();
    }
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      if (isMenuOpen()) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', function () {
        closeMenu(false);
      });
    }

    nav.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a') : null;
      if (link && mobileNavQuery.matches) {
        closeMenu(false);
      }
    });

    if (brandLink) {
      brandLink.addEventListener('click', function () {
        if (isMenuOpen()) closeMenu(false);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (!isMenuOpen()) return;

      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === 'Tab') {
        var focusable = [brandLink, navToggle]
          .concat(Array.prototype.slice.call(nav.querySelectorAll('a, button')))
          .filter(function (el) {
            return el && el.offsetParent !== null;
          });

        /* Keep DOM order: brand, nav links, nav CTA, toggle */
        focusable.sort(function (a, b) {
          if (a === b) return 0;
          return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
        });

        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (event.shiftKey && (document.activeElement === first || !header.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    var handleNavBreakpoint = function () {
      /* Crossing the mobile/desktop breakpoint in either direction resets the menu state. */
      if (isMenuOpen()) closeMenu(false);
    };
    if (mobileNavQuery.addEventListener) {
      mobileNavQuery.addEventListener('change', handleNavBreakpoint);
    } else if (mobileNavQuery.addListener) {
      mobileNavQuery.addListener(handleNavBreakpoint);
    }
  }

  /* ------------------------------------------------------------------------
     4. Scroll reveal animations
     ------------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var revealObserver = null;

  function revealNow(el) {
    el.classList.add('is-revealed');
    if (revealObserver) revealObserver.unobserve(el);
  }

  if (revealEls.length) {
    var groupCounts = new Map();
    revealEls.forEach(function (el) {
      var parent = el.parentElement;
      var index = groupCounts.get(parent) || 0;
      groupCounts.set(parent, index + 1);
      var step = parent && parent.classList.contains('services__grid') ? 55 : 80;
      var delay = Math.min(index, 5) * step;
      el.style.setProperty('--reveal-delay', delay + 'ms');
    });

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      revealEls.forEach(revealNow);
    } else {
      revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -7% 0px', threshold: 0.06 }
      );

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Services category filter
     ------------------------------------------------------------------------ */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var servicesGrid = document.getElementById('services-grid');
  var servicesCount = document.getElementById('services-count');
  var serviceCards = Array.prototype.slice.call(document.querySelectorAll('.service-card'));
  var activeFilter = 'all';
  var filterLabels = {
    all: 'All Services',
    operations: 'Operations Consulting',
    safety: 'Safety & Quality',
    training: 'Training',
    inspection: 'Inspection & Surveying'
  };

  function applyFilter(filter) {
    if (!servicesGrid || !serviceCards.length) return;
    if (!filterLabels[filter]) filter = 'all';
    activeFilter = filter;

    var visibleCount = 0;
    serviceCards.forEach(function (card) {
      var show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) {
        visibleCount += 1;
        if (prefersReducedMotion() || !revealObserver) {
          revealNow(card);
        } else {
          window.requestAnimationFrame(function () {
            revealNow(card);
          });
        }
      }
    });

    servicesGrid.classList.add('is-filtering');
    servicesGrid.dataset.visible = String(visibleCount);

    filterButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', button.dataset.filter === filter ? 'true' : 'false');
    });

    if (servicesCount) {
      if (filter === 'all') {
        servicesCount.textContent = 'Showing all ' + visibleCount + ' services';
      } else {
        servicesCount.textContent =
          'Showing ' + visibleCount + ' ' + (visibleCount === 1 ? 'service' : 'services') +
          ' in ' + filterLabels[filter];
      }
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyFilter(button.dataset.filter);
    });
  });

  /* Footer service links: reset any active filter so the target card is visible. */
  var footerServiceLinks = Array.prototype.slice.call(document.querySelectorAll('[data-footer-service]'));
  footerServiceLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (activeFilter !== 'all') {
        applyFilter('all');
      }
    });
  });

  /* Deep links (e.g. index.html#service-hazop) when arriving with a filter or reload. */
  function revealServiceFromHash() {
    var hash = window.location.hash;
    if (!hash || hash.indexOf('#service-') !== 0) return;
    var target = document.getElementById(hash.slice(1));
    if (target && target.classList.contains('service-card') && target.hidden) {
      applyFilter('all');
      window.requestAnimationFrame(function () {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start'
        });
      });
    }
  }

  window.addEventListener('hashchange', revealServiceFromHash);
  if (window.location.hash) {
    window.setTimeout(revealServiceFromHash, 60);
  }

  /* ------------------------------------------------------------------------
     6. Contact form: validation, mailto composition, success state
     ------------------------------------------------------------------------ */
  var form = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');
  var successPanel = document.getElementById('form-success');
  var successMailto = document.getElementById('success-mailto');
  var sendAnotherBtn = document.getElementById('send-another');
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var phonePattern = /^[+\d\s().-]+$/;

  var fieldConfig = {
    name: {
      required: true,
      validate: function (value) {
        if (!value) return 'Please enter your name.';
        if (value.length < 2) return 'Please enter at least 2 characters for your name.';
        return '';
      }
    },
    company: {
      required: false,
      validate: function () {
        return '';
      }
    },
    email: {
      required: true,
      validate: function (value) {
        if (!value) return 'Please enter your email address.';
        if (!emailPattern.test(value)) {
          return 'Please enter a valid email address, for example name@company.com.';
        }
        return '';
      }
    },
    phone: {
      required: false,
      validate: function (value) {
        if (!value) return '';
        var digits = value.replace(/\D/g, '');
        if (!phonePattern.test(value) || digits.length < 7 || digits.length > 15) {
          return 'Please enter a valid phone number (7 to 15 digits), or leave this field blank.';
        }
        return '';
      }
    },
    service: {
      required: true,
      validate: function (value) {
        if (!value) return 'Please select the service you are interested in.';
        return '';
      }
    },
    message: {
      required: true,
      validate: function (value) {
        if (!value) return 'Please enter a message.';
        if (value.length < 10) return 'Please include a little more detail (at least 10 characters).';
        return '';
      }
    }
  };

  function getField(name) {
    return form ? form.elements.namedItem(name) : null;
  }

  function setFieldError(field, message) {
    if (!field) return;
    var errorEl = document.getElementById(field.id + '-error');
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
    } else {
      field.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  function validateField(field) {
    if (!field || !field.name) return '';
    var config = fieldConfig[field.name];
    if (!config) return '';
    var value = (field.value || '').trim();
    var message = config.validate(value);
    setFieldError(field, message);
    return message;
  }

  function setFormStatus(message) {
    if (formStatus) formStatus.textContent = message || '';
  }

  function restoreForm() {
    if (!form || !successPanel) return;
    successPanel.hidden = true;
    form.hidden = false;
    if (formStatus) formStatus.textContent = '';
  }

  function showSuccess(mailto) {
    if (!form || !successPanel) return;
    if (successMailto) successMailto.setAttribute('href', mailto);
    setFormStatus('');
    form.hidden = true;
    successPanel.hidden = false;
    successPanel.focus();
  }

  function clearAllErrors() {
    if (!form) return;
    Object.keys(fieldConfig).forEach(function (name) {
      var field = getField(name);
      if (field) setFieldError(field, '');
    });
    setFormStatus('');
  }

  function buildMailto(data) {
    var recipient = 'ahtsonholdings@gmail.com';
    var subject = 'Service Enquiry: ' + data.service + ' - ' + data.name;
    var lines = [
      'Hello AHTSON HOLDINGS LTD,',
      '',
      'Name: ' + data.name,
      'Company: ' + (data.company || 'Not provided'),
      'Email: ' + data.email,
      'Phone: ' + (data.phone || 'Not provided'),
      'Service Interested In: ' + data.service,
      '',
      'Message:',
      data.message,
      '',
      '---',
      'Sent from the AHTSON HOLDINGS LTD website contact form.'
    ];
    return 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\r\n'));
  }

  if (form) {
    Object.keys(fieldConfig).forEach(function (name) {
      var field = getField(name);
      if (!field) return;

      field.addEventListener('blur', function () {
        /* Only validate optional fields on blur when the visitor typed something. */
        if (!fieldConfig[name].required && !field.value.trim()) {
          setFieldError(field, '');
          return;
        }
        validateField(field);
      });

      var liveEvent = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(liveEvent, function () {
        if (field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
        if (formStatus && formStatus.textContent) {
          setFormStatus('');
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setFormStatus('');

      var firstInvalid = null;
      var invalidCount = 0;

      Object.keys(fieldConfig).forEach(function (name) {
        var field = getField(name);
        if (!field) return;
        var message = validateField(field);
        if (message) {
          invalidCount += 1;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (invalidCount > 0) {
        setFormStatus(
          'Please review ' + invalidCount + ' highlighted ' + (invalidCount === 1 ? 'field' : 'fields') + ' and try again.'
        );
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      var data = {
        name: getField('name').value.trim(),
        company: getField('company') ? getField('company').value.trim() : '',
        email: getField('email').value.trim(),
        phone: getField('phone') ? getField('phone').value.trim() : '',
        service: getField('service').value,
        message: getField('message').value.trim()
      };

      var mailto = buildMailto(data);

      /* Open the visitor's email app with the pre-filled message. */
      var launcher = document.createElement('a');
      launcher.href = mailto;
      launcher.style.display = 'none';
      launcher.setAttribute('aria-hidden', 'true');
      launcher.tabIndex = -1;
      document.body.appendChild(launcher);
      launcher.click();
      document.body.removeChild(launcher);

      showSuccess(mailto);
    });

    if (sendAnotherBtn) {
      sendAnotherBtn.addEventListener('click', function () {
        restoreForm();
        form.reset();
        clearAllErrors();
        var nameField = getField('name');
        if (nameField) nameField.focus();
      });
    }
  }

  /* "Enquire" links on service cards pre-select the matching option in the form. */
  var enquireLinks = Array.prototype.slice.call(document.querySelectorAll('[data-enquire-service]'));
  enquireLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      var serviceSelect = getField('service');
      if (!serviceSelect) return;
      if (successPanel && !successPanel.hidden) {
        restoreForm();
      }
      var requested = link.dataset.enquireService;
      var matched = Array.prototype.some.call(serviceSelect.options, function (option) {
        return option.value === requested;
      });
      serviceSelect.value = matched ? requested : '';
      setFieldError(serviceSelect, '');
    });
  });
})();
