(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-nav');
  const toast = document.querySelector('.toast');
  const chatStatus = document.querySelector('[data-chat-status]');
  let toastTimer;

  document.querySelector('[data-year]').textContent = new Date().getFullYear();

  const announce = (message) => {
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 4200);
  };

  const closeMenu = () => {
    if (!navigation || !menuButton) return;
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.querySelectorAll('[data-toast]').forEach((element) => {
    element.addEventListener('click', () => announce(element.dataset.toast));
  });

  const openMessenger = () => {
    if (typeof window.Genesys !== 'function') {
      announce('Web messaging is still loading. Please try again in a moment.');
      if (chatStatus) chatStatus.textContent = 'Web messaging is still loading.';
      return;
    }

    window.Genesys(
      'command',
      'Messenger.open',
      {},
      () => {
        closeMenu();
        if (chatStatus) chatStatus.textContent = 'Web messaging opened successfully.';
      },
      () => {
        announce('The messenger could not be opened. Check the deployment allowlist and try again.');
        if (chatStatus) chatStatus.textContent = 'Web messaging could not be opened.';
      }
    );
  };

  document.querySelectorAll('[data-open-chat]').forEach((button) => {
    button.addEventListener('click', openMessenger);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
})();
