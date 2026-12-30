'use strict';

(function () {
  const toggle = document.getElementById('snow-toggle');
  const snow = document.createElement('div');
  snow.className = 'snow';
  snow.setAttribute('aria-hidden', 'true');
  document.body.append(snow);

  function render() {
    snow.replaceChildren();
    if (!toggle.checked) return;

    const count = Math.min(90, Math.ceil(window.innerWidth / 18));
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('span');
      flake.textContent = '❄︎';
      flake.style.left = ((i + Math.random()) / count * 100) + '%';
      flake.style.fontSize = (13 + Math.random() * 16) + 'px';
      flake.style.setProperty('--fall', (10 + Math.random() * 12) + 's');
      flake.style.setProperty('--sway', (2 + Math.random() * 2) + 's');
      flake.style.animationDelay = (-Math.random() * 24) + 's';
      snow.append(flake);
    }
  }

  try {
    toggle.checked = localStorage.getItem('snow') !== 'off';
  } catch { /* Хранилище может быть недоступно. */ }
  render();
  toggle.addEventListener('change', () => {
    render();
    try {
      localStorage.setItem('snow', toggle.checked ? 'on' : 'off');
    } catch { /* Настройка действует до перезагрузки. */ }
  });
})();
