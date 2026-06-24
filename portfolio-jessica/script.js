document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => observer.observe(item));

  const header = document.querySelector('.site-header');
  const setHeaderState = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    }
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  const hero = document.querySelector('.hero-card');
  if (hero && !prefersReducedMotion) {
    window.addEventListener('mousemove', (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 8;
      const y = (event.clientY / window.innerHeight - 0.5) * 8;
      hero.style.transform = `perspective(1200px) rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    window.addEventListener('mouseleave', () => {
      hero.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
    });
  }

  const heroImage = document.getElementById('heroImage');
  if (heroImage) {
    heroImage.addEventListener('error', () => {
      heroImage.src = 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80';
    });
  }

  const buttons = Array.from(document.querySelectorAll('.thumb'));
  const galleryMain = document.getElementById('galleryMain');
  const galleryTitle = document.getElementById('galleryTitle');
  const galleryInfo = document.getElementById('galleryInfo');

  const setGalleryItem = (button) => {
    buttons.forEach((btn) => btn.classList.toggle('is-active', btn === button));
    if (galleryMain && button) {
      const imageSrc = button.dataset.image || 'hero-image.jpg';
      galleryMain.onerror = () => {
        galleryMain.src = 'hero-image.jpg';
        galleryMain.alt = 'Imagem de apoio';
      };
      galleryMain.src = imageSrc;
      galleryMain.alt = button.dataset.title || 'Portfólio Jessica Neves';
    }
    if (galleryTitle && button) {
      galleryTitle.textContent = button.dataset.title;
    }
    if (galleryInfo && button) {
      galleryInfo.textContent = button.dataset.info;
    }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => setGalleryItem(button));
  });

  if (buttons.length) {
    let activeIndex = 0;
    setInterval(() => {
      activeIndex = (activeIndex + 1) % buttons.length;
      setGalleryItem(buttons[activeIndex]);
    }, 8000);
  }

  const form = document.querySelector('#contactForm');
  const status = document.querySelector('#formStatus');

  if (form && status) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());

      status.textContent = 'Enviando sua mensagem...';
      status.className = 'form-status is-loading';

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await response.json();
        if (response.ok && result.ok) {
          status.textContent = 'Mensagem enviada com sucesso. Em breve retornarei o contato.';
          status.className = 'form-status is-success';
          form.reset();
        } else {
          throw new Error(result.message || 'Não foi possível enviar.');
        }
      } catch (error) {
        status.textContent = error.message;
        status.className = 'form-status is-error';
      }
    });
  }
});
