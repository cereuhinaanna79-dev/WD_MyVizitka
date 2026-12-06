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

  updateHud();
})();