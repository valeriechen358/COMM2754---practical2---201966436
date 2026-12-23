
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );

    menuButton.textContent = isOpen ? '✕' : '☰';
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      menuButton.textContent = '☰';
    });
  });
}

const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

const positionForm = document.querySelector('#position-form');

if (positionForm) {
  positionForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = document.querySelector('#position-message');

    message.textContent =
      'Thanks for sharing! This is a prototype, so your idea has not been published or saved.';

    positionForm.reset();
  });
}
