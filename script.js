(() => {
  const scene = document.querySelector('.lamp-scene');
  const lamp = document.getElementById('lampTouch');

  if (scene && lamp) {
    lamp.addEventListener('click', () => {
      const isOn = scene.classList.toggle('is-on');
      lamp.setAttribute('aria-pressed', String(isOn));
      lamp.setAttribute('aria-label', isOn ? 'Выключить свечение лампочек' : 'Включить свечение лампочек');
    });
  }

  const portrait = document.getElementById('annaPhoto');
  const portraitFrame = portrait?.closest('.portrait-frame');

  if (portrait && portraitFrame) {
    const showPortrait = () => portraitFrame.classList.add('has-photo');
    if (portrait.complete && portrait.naturalWidth > 0) showPortrait();
    portrait.addEventListener('load', showPortrait);
  }

  const revealTargets = document.querySelectorAll(
    '.section-kicker, .about-grid, .values-row, .section-heading, .achievement-grid, .experience-note, .skills-layout, .beyond-content, .contact-heading, .contact > p, .contact-email'
  );

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal-ready'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  /* --- Игра «Охота за искрами инсайтов» --- */
  const insights = {
    1: {
      title: 'Инсайт #1 · Зажигаем суть',
      text: 'Любая сильная система начинается с ясного вопроса: какую реальную проблему мы решаем и какой путь к результату самый короткий.'
    },
    2: {
      title: 'Инсайт #2 · Взгляд с нескольких сторон',
      text: 'Бизнес-цели, логика процессов, технологии и опыт пользователей работают лучше всего, когда их собирают в единую картину.'
    },
    3: {
      title: 'Инсайт #3 · От идеи к действию',
      text: 'Аналитика и no-code ускоряют путь от гипотезы до работающего инструмента — без долгих простоев и лишней сложности.'
    },
    4: {
      title: 'Инсайт #4 · Смыслы + ИИ',
      text: 'ИИ-агенты приносят максимум пользы тогда, когда встроены в понятный процесс, а не добавлены ради модного тренда.'
    },
    5: {
      title: 'Инсайт #5 · Энергия в движении',
      text: 'Свежая энергия за пределами задач помогает возвращаться к сложным проектам с лёгкостью, вниманием и точностью.'
    }
  };

  const totalSparks = Object.keys(insights).length;
  const foundIds = new Set();

  const sparkNodes = document.querySelectorAll('.spark-hunt-node[data-spark-id]');
  const sparkCountEl = document.getElementById('sparkCount');
  const sparkHudBtn = document.getElementById('sparkHud');
  const modal = document.getElementById('sparkModal');
  const modalKicker = document.getElementById('sparkModalKicker');
  const modalTitle = document.getElementById('sparkModalTitle');
  const modalBody = document.getElementById('sparkModalBody');
  const modalSlots = document.getElementById('sparkModalSlots');
  const modalClose = document.getElementById('sparkModalClose');
  const modalContinue = document.getElementById('sparkModalContinue');
  const modalCta = document.getElementById('sparkModalCta');

  const renderSlots = () => {
    if (!modalSlots) return;
    modalSlots.innerHTML = '';
    for (let i = 1; i <= totalSparks; i += 1) {
      const slot = document.createElement('span');
      slot.className = `spark-slot${foundIds.has(i) ? ' is-found' : ''}`;
      modalSlots.appendChild(slot);
    }
  };

  const updateHud = () => {
    if (sparkCountEl) {
      sparkCountEl.textContent = `${foundIds.size} / ${totalSparks}`;
    }
    renderSlots();
  };

  const openModal = ({ kicker, title, body, showCta }) => {
    if (!modal || !modalKicker || !modalTitle || !modalBody) return;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalBody.textContent = body;
    if (modalCta) modalCta.hidden = !showCta;
    renderSlots();
    modal.hidden = false;
  };

  const closeModal = () => {
    if (modal) modal.hidden = true;
  };

  sparkNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const id = Number(node.getAttribute('data-spark-id'));
      if (!insights[id]) return;

      foundIds.add(id);
      node.classList.add('is-collected');
      updateHud();

      const allFound = foundIds.size === totalSparks;
      openModal({
        kicker: allFound
          ? 'ВСЕ ИСКРЫ СОБРАНЫ · 5 / 5'
          : `ИСКРА ПОЙМАНА · ${foundIds.size} ИЗ ${totalSparks}`,
        title: allFound ? 'Система зажжена на максимум' : insights[id].title,
        body: allFound
          ? `${insights[id].text} Вы собрали все 5 искр инсайтов — если у вас есть задача по аналитике, автоматизации или ИИ, напишите и обсудим решение.`
          : insights[id].text,
        showCta: allFound
      });
    });
  });

  sparkHudBtn?.addEventListener('click', () => {
    const allFound = foundIds.size === totalSparks;
    openModal({
      kicker: `ОХОТА ЗА ИСКРАМИ · ${foundIds.size} / ${totalSparks}`,
      title: allFound ? 'Все 5 искр найдены' : 'Найдите искры на разделах сайта',
      body: allFound
        ? 'Отличный результат! Все инсайты открыты — переходите к контактам, чтобы обсудить ваш проект.'
        : 'Листайте страницы сайта и нажимайте на светящиеся искорки, чтобы открыть инсайты о подходе к аналитике, no-code и ИИ.',
      showCta: allFound
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalContinue?.addEventListener('click', closeModal);
  modalCta?.addEventListener('click', closeModal);

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  /* =====================================================
     ЛР №8 (DOM): шапка, меню навигации, бургер, кнопки
     ===================================================== */
  const header = document.querySelector('.site-header');
  const burger = document.getElementById('burgerBtn');
  const nav = document.getElementById('siteNav');
  const navLinks = nav ? nav.querySelectorAll('a[href^="#"]') : [];

  // Шапка получает тёмный фон, когда страницу прокрутили
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Бургер-меню: открыть / закрыть
  const setMenu = (open) => {
    if (!burger || !nav) return;
    nav.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  };

  burger?.addEventListener('click', () => {
    setMenu(!nav.classList.contains('is-open'));
  });

  // Меню закрывается: при клике на пункт, по Escape, при клике вне меню, при расширении окна
  navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  document.addEventListener('click', (event) => {
    if (!nav || !burger) return;
    if (!nav.contains(event.target) && !burger.contains(event.target)) setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setMenu(false);
  });

  // Подсветка пункта меню текущего раздела
  const sectionIds = Array.from(navLinks).map((a) => a.getAttribute('href').slice(1));
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) => {
            a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // Обработчик на все интерактивные кнопки: короткая анимация нажатия
  const pressTargets = document.querySelectorAll(
    '.button-modern, .header-link, .burger, .feedback-submit, .spark-hud, .spark-btn-primary, .spark-btn-secondary'
  );
  pressTargets.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.remove('is-pressed');
      void btn.offsetWidth; // перезапуск анимации
      btn.classList.add('is-pressed');
    });
    btn.addEventListener('animationend', () => btn.classList.remove('is-pressed'));
  });

    /* =====================================================
     ЛР №9: отправка (email остаётся в запросе) + мгновенная лента
     ===================================================== */
  const ENDPOINT = 'https://forminit.com/f/q0mdhucm4pq'; // или твой https://getform.io/f/...
  const STORAGE_REVIEWS_KEY = 'ac_portfolio_reviews_v1';

  const form = document.getElementById('feedbackForm');
  const statusEl = document.getElementById('feedbackStatus');
  const submitBtn = document.getElementById('feedbackSubmit');
  const reviewsListEl = document.getElementById('reviewsList');
  const reviewsCounterEl = document.getElementById('reviewsCounter');

  const setStatus = (text, type) => {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.classList.remove('is-ok', 'is-error');
    if (type) statusEl.classList.add(`is-${type}`);
  };

  const loadReviews = () => {
    try {
      const raw = localStorage.getItem(STORAGE_REVIEWS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  };

  const saveReviews = (items) => {
    try {
      localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(items.slice(0, 100)));
    } catch (_) {}
  };

  const formatDateRu = (iso) => {
    const d = iso ? new Date(iso) : new Date();
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const renderReviews = () => {
    if (!reviewsListEl) return;
    const items = loadReviews();
    reviewsListEl.innerHTML = '';

    if (reviewsCounterEl) {
      reviewsCounterEl.textContent = `${items.length} отзывов`;
    }

    if (!items.length) {
      const empty = document.createElement('p');
      empty.className = 'reviews-empty';
      empty.textContent = 'Пока отзывов нет — отправьте первый через форму выше.';
      reviewsListEl.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'review-card';

      const meta = document.createElement('div');
      meta.className = 'review-meta';

      const author = document.createElement('span');
      author.className = 'review-author';
      author.textContent = item.name || 'Одногруппник';

      const date = document.createElement('time');
      date.textContent = formatDateRu(item.date);

      const text = document.createElement('p');
      text.className = 'review-text';
      text.textContent = item.message || '';

      meta.append(author, date);
      card.append(meta, text);
      reviewsListEl.appendChild(card);
    });
  };

  const validateForm = () => {
    let valid = true;
    form.querySelectorAll('input[required], textarea[required]').forEach((field) => {
      const wrapper = field.closest('.feedback-field');
      const ok = field.value.trim().length > 0 && field.checkValidity();
      wrapper?.classList.toggle('is-invalid', !ok);
      if (!ok) valid = false;
    });
    return valid;
  };

  form?.addEventListener('input', (event) => {
    event.target.closest('.feedback-field')?.classList.remove('is-invalid');
  });

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      setStatus('Проверьте, пожалуйста, имя, email и текст отзыва', 'error');
      return;
    }

    submitBtn.disabled = true;
    setStatus('Отправляем…');

    const formData = new FormData(form);
    const nameVal = String(formData.get('name') || '').trim();
    const emailVal = String(formData.get('email') || '').trim();
    const messageVal = String(formData.get('message') || '').trim();

    // Сохраняем локально сразу, чтобы отзыв гарантированно появился на сайте
    const addLocalReview = () => {
      const items = loadReviews();
      items.unshift({
        name: nameVal,
        message: messageVal,
        date: new Date().toISOString()
      });
      saveReviews(items);
      renderReviews();
    };

    try {
      const isGetform = ENDPOINT.includes('getform.io');
      const response = await fetch(
        ENDPOINT,
        isGetform
          ? {
              method: 'POST',
              headers: { Accept: 'application/json' },
              body: formData
            }
          : {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
              },
              body: JSON.stringify({
                blocks: [
                  { type: 'sender', properties: { email: emailVal } },
                  { type: 'text', name: 'name', value: nameVal },
                  { type: 'text', name: 'message', value: messageVal }
                ]
              })
            }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      addLocalReview();
      form.reset();
      setStatus('Спасибо за отзыв! Он сохранён и появился ниже', 'ok');
    } catch (error) {
      console.error('Ошибка отправки:', error);
      // Если эндпоинт недоступен/не настроен, всё равно можно показать локально для проверки:
      addLocalReview();
      form.reset();
      setStatus('Отзыв добавлен локально (проверьте эндпоинт формы в консоли)', 'error');
    } finally {
      submitBtn.disabled = false;
    }
  });

  renderReviews();


})();
