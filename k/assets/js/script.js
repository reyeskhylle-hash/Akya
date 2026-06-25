const launchDate = new Date('2025-06-01T00:00:00');
const loader = document.getElementById('loader');
const passcodeScreen = document.getElementById('passcode-screen');
const app = document.getElementById('app');
const passcodeForm = document.getElementById('passcode-form');
const passcodeDisplay = document.getElementById('passcode-input');
const passcodeDots = passcodeDisplay.querySelectorAll('span');
const dialPad = document.querySelector('.dial-pad');
const counterElements = {
  days: document.querySelector('[data-counter="days"]'),
  months: document.querySelector('[data-counter="months"]'),
  hours: document.querySelector('[data-counter="hours"]'),
  minutes: document.querySelector('[data-counter="minutes"]'),
};
const albumFeaturePhoto = document.getElementById('albumFeaturePhoto');
const albumCounter = document.getElementById('albumCounter');
const albumPrev = document.getElementById('albumPrev');
const albumNext = document.getElementById('albumNext');
const albumStrip = document.querySelector('.album-strip');
const typewriter = document.getElementById('typewriter');
const openLetterButtons = document.querySelectorAll('.open-letter-card');
const openLetterModal = document.getElementById('openLetterModal');
const openLetterMessage = document.getElementById('openLetterMessage');
const closeLetterModal = document.getElementById('closeLetterModal');
const playToggle = document.getElementById('playToggle');
const randomReason = document.getElementById('randomReason');
const reasonsGrid = document.querySelector('.reasons-grid');
const secretButton = document.getElementById('secretButton');
const surprisePopup = document.getElementById('surprisePopup');
const body = document.body;
const floatingPlayer = document.querySelector('.floating-player');
const songAudio = new Audio('assets/audio/song/Arctic Monkeys - The Ultracheese (Official Audio).mp3');
songAudio.preload = 'auto';
songAudio.loop = false;
songAudio.volume = 0.82;
let isMusicPlaying = false;
const correctPasscode = '162025';
let enteredPasscode = '';
const revealedReasons = new Set();

const galleryItems = [
  'assets/images/album/akya/21b0c5e1-21d1-4e66-98fd-4761fa7a8e6c.jpg',
  'assets/images/album/akya/26c72228-9597-4ceb-8f68-c412ed38600a.jpg',
  'assets/images/album/akya/4684c9b0-e422-4735-8fc9-39cad0b52ba3.jpg',
  'assets/images/album/akya/551655df-85aa-47bc-a92e-aa6814b465d5.jpg',
  'assets/images/album/akya/5a941b8a-7089-40d3-95e8-cdbaa5548b1c.jpg',
  'assets/images/album/akya/70b51b67-069a-4b46-b660-26f292ab45c6.jpg',
  'assets/images/album/akya/80eda0fa-81b9-4cca-bbd4-fd020d69c070.jpg',
  'assets/images/album/akya/8fc62ff7-07c8-4da4-861c-9fe3cce3b24c.jpg',
  'assets/images/album/akya/9c8cc620-2fe0-4569-93be-5422f1e573a8.jpg',
  'assets/images/album/akya/a3432d4d-647b-4206-8aea-1d4d55933736.jpg',
  'assets/images/album/akya/a5638575-0580-4569-b113-91ba11f8fc1b.jpg',
  'assets/images/album/akya/c2a2fbb4-670f-435c-8339-9866fd8ac10e.jpg',
  'assets/images/album/akya/cc32d371-3c99-4021-928c-3f5d9d28ba84.jpg',
  'assets/images/album/akya/d01e6701-8f58-4ab7-bcf7-633427b3883c.jpg',
  'assets/images/album/akya/d992beca-a4f8-460a-bab7-1c6eb48f5d32.jpg',
  'assets/images/album/akya/01395300-fe91-468f-bb9d-7fad409ea7a2.jpg',
  'assets/images/album/akya/e07dbc5e-38a6-43e9-a0c4-10d34fc4267f.jpg',
];
let activeAlbumIndex = 0;

const letters = {
  sad: 'When you feel sad, remember I am holding you close in every heartbeat. Your tears are safe with me, and I will always choose to listen and love you through the quiet places.',
  miss: 'If you miss me, close your eyes and feel the way I miss your laugh, your hand, your presence. Distance only reminds me how precious every moment with you truly is.',
  angry: 'If you are angry with me, know that I still see the way you care. I am here to learn, apologize, and hold your heart tenderly until we find our way back together.',
  motivation: 'When you need motivation, remember you already shine brighter than every doubt. I believe in the warmth, strength, and grace inside you. Go forward with all my love behind you.',
  unloved: 'When you feel unloved, remember my love is steady, strong, and always beside you. You are cherished, adored, and the most beautiful part of my every day.',
};

const reasons = [
  'For the way you make ordinary days feel special.',
  'For your kindness that softens every moment.',
  'For the laughter we share and the quiet comfort of your presence.',
  'For the courage you wear in your gentlest moments.',
  'For the way your eyes tell me I am home.',
  'For your thoughtful heart and generous spirit.',
  'For the countless ways you show up with love.',
  'For the warmth you bring to our shared dreams.',
  'For the way your voice makes everything better.',
  'For how you believe in us even when life feels heavy.',
  'For the small surprises that brighten my soul.',
  'For the way you celebrate both our joys and our growth.',
  'For your tenderness in our hardest conversations.',
  'For making every chapter of us feel worth remembering.',
  'For being the love I never knew I needed until you arrived.',
];


const animateCounter = () => {
  const now = new Date();
  const diff = now - launchDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const months = launchDate.getMonth() + 1;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor(diff / (1000 * 60));

  counterElements.days.textContent = days.toLocaleString();
  counterElements.months.textContent = months.toLocaleString();
  counterElements.hours.textContent = hours.toLocaleString();
  counterElements.minutes.textContent = minutes.toLocaleString();
};

const renderGallery = () => {
  albumStrip.innerHTML = galleryItems
    .map(
      (src, index) => `
      <button class="album-page" type="button" aria-label="Open album photo ${index + 1}" data-index="${index}" style="--tilt: ${(index % 5) - 2}deg">
        <img src="${src}" alt="Album photo ${index + 1}" loading="${index < 4 ? 'eager' : 'lazy'}" />
        <span>${String(index + 1).padStart(2, '0')}</span>
      </button>
    `
    )
    .join('');
  setActiveAlbumPhoto(0);
};

const renderReasons = () => {
  reasonsGrid.innerHTML = reasons
    .map(
      (reason, index) => `
        <article class="reason-card reason-card--locked" style="animation-delay: ${index * 0.08}s">
          <h3>Reason ${index + 1}</h3>
          <p>A reason is waiting to be revealed.</p>
        </article>
      `
    )
    .join('');
};

const typewriteText = () => {
  const message = `My dearest Khrizzia,

I've been thinking a lot lately, and there are so many things I wish I had said sooner.

First, I want to thank you. Thank you for loving me, for staying, for being patient with me even on the days when I wasn't the best boyfriend I could be. Thank you for every message, every call, every laugh, every effort you've made for us. I don't think I've told you enough how much those things mean to me.

I know there have been times when I made you feel unseen. Times when you needed understanding, comfort, or simply someone to ask if you were okay, and I failed to give you that. I know that saying "I love you" means very little if my actions don't make you feel loved. And for the moments that made you question your importance in my life, I'm truly sorry.

The truth is, you have never been just another part of my life. You became one of the most beautiful parts of it.

You are the person I want to tell stories to at the end of my day. You're the person whose messages I look for. You're the person whose happiness matters to me more than you probably realize. You have been my comfort, my safe place, and one of the greatest blessings I've ever received.

What hurts me the most is knowing that there were moments when you felt alone while being in a relationship with me. Knowing that there were times when you wished I would ask how you were doing, what was bothering you, or what was in your heart. Looking back, I understand why you felt hurt. I understand why you felt disappointed. And if I could take those moments back and do better, I would.

I can't change the mistakes I've already made, but I want you to know that I am willing to learn from them. I am willing to listen more, understand more, and love you better. Not because I'm afraid of losing you, but because you deserve to be loved in a way that makes you feel secure, valued, and important every single day.

These past six months may not seem like a lifetime, but every memory we've made has become precious to me. Every joke, every late-night conversation, every small moment that probably seemed ordinary at the time has become something I treasure.

And if there's one thing I hope you never forget, it's this:

You are not difficult to love.

You are not someone I have to love.

You are someone I choose to love.

Every day.

Even on the days we're okay.
Even on the days we're struggling.
Even on the days we don't understand each other completely.

I choose you.

Thank you for being Khrizzia.
Thank you for being part of my life.
Thank you for giving me memories that I will always carry in my heart.

I love you more than my words can fully explain, and I hope that from this day forward, I can show that love in ways that make you feel it, not just hear it.

Forever yours,

Khyle ❤️`;
  let index = 0;
  const speed = 40;

  const writer = setInterval(() => {
    if (index <= message.length) {
      typewriter.textContent = message.slice(0, index).replace(/\n/g, '\n');
      index += 1;
    } else {
      clearInterval(writer);
    }
  }, speed);
};

const showLetter = (key) => {
  openLetterMessage.textContent = letters[key];
  openLetterModal.classList.remove('hidden');
};

const hideLetter = () => {
  openLetterModal.classList.add('hidden');
};

const revealReason = () => {
  const remainingIndexes = reasons
    .map((_, index) => index)
    .filter((index) => !revealedReasons.has(index));

  if (!remainingIndexes.length) {
    randomReason.textContent = 'All reasons revealed';
    return;
  }

  const randomIndex = remainingIndexes[Math.floor(Math.random() * remainingIndexes.length)];
  const message = reasons[randomIndex];
  const existing = document.querySelector('.reason-card.highlighted');
  if (existing) existing.classList.remove('highlighted');
  const card = reasonsGrid.children[randomIndex];
  if (card) {
    revealedReasons.add(randomIndex);
    card.classList.remove('reason-card--locked');
    card.classList.add('highlighted');
    card.querySelector('p').textContent = message;
    card.style.transition = 'transform 0.35s ease, box-shadow 0.35s ease';
    card.style.transform = 'translateY(-8px)';
    setTimeout(() => {
      card.style.transform = '';
    }, 450);
  }
  randomReason.textContent = `Reveal another reason`;
};

const revealSecret = () => {
  surprisePopup.classList.toggle('hidden');
  if (!surprisePopup.classList.contains('hidden')) {
    createConfetti();
  }
};

const createConfetti = () => {
  const layer = surprisePopup.querySelector('.confetti-layer');
  if (!layer) return;
  layer.innerHTML = '';
  const colors = ['#f2d8c7', '#d8b4a6', '#f5e6db', '#c99982', '#ffffff'];
  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement('span');
    const size = Math.random() * 10 + 8;
    piece.style.position = 'absolute';
    piece.style.width = `${size}px`;
    piece.style.height = `${size}px`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = '50%';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = `${Math.random() * 40}%`;
    piece.style.opacity = `${0.7 + Math.random() * 0.3}`;
    piece.style.transform = `translateY(0) rotate(${Math.random() * 360}deg)`;
    piece.style.animation = `confettiFall ${2 + Math.random() * 2}s ease forwards`;
    layer.appendChild(piece);
  }
};

const createFloatingHearts = () => {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;
  for (let i = 0; i < 12; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart-float';
    heart.style.left = `${12 + Math.random() * 76}%`;
    heart.style.top = `${10 + Math.random() * 55}%`;
    heart.style.opacity = `${0.3 + Math.random() * 0.35}`;
    heart.style.animation = `floatHeart ${8 + Math.random() * 7}s ease-in-out infinite ${Math.random() * 2}s`;
    hero.appendChild(heart);
  }
};

const setActiveAlbumPhoto = (index) => {
  activeAlbumIndex = (index + galleryItems.length) % galleryItems.length;
  const src = galleryItems[activeAlbumIndex];
  albumFeaturePhoto.style.backgroundImage = `url('${src}')`;
  albumCounter.textContent = `Photo ${activeAlbumIndex + 1} / ${galleryItems.length}`;

  albumStrip.querySelectorAll('.album-page').forEach((page, pageIndex) => {
    const isActive = pageIndex === activeAlbumIndex;
    page.classList.toggle('is-active', isActive);
    page.setAttribute('aria-current', isActive ? 'true' : 'false');
    if (isActive) {
      page.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
};

const openAlbumLightbox = () => {
    const src = galleryItems[activeAlbumIndex];
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = `
      <div class="lightbox-content glass-card">
        <button class="lightbox-close" aria-label="Close photo">×</button>
        <img class="lightbox-photo" src="${src}" alt="Selected album photo" />
      </div>
    `;
    document.body.appendChild(lightbox);
    body.classList.add('modal-active');
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
      body.classList.remove('modal-active');
      lightbox.remove();
    });
    lightbox.addEventListener('click', (clickEvent) => {
      if (clickEvent.target === lightbox) {
        body.classList.remove('modal-active');
        lightbox.remove();
      }
    });
};

const initGalleryLightbox = () => {
  albumStrip.addEventListener('click', (event) => {
    const page = event.target.closest('.album-page');
    if (!page) return;
    setActiveAlbumPhoto(Number(page.dataset.index));
  });

  albumFeaturePhoto.addEventListener('click', openAlbumLightbox);
  albumFeaturePhoto.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openAlbumLightbox();
    }
  });

  albumPrev.addEventListener('click', () => setActiveAlbumPhoto(activeAlbumIndex - 1));
  albumNext.addEventListener('click', () => setActiveAlbumPhoto(activeAlbumIndex + 1));

  albumFeaturePhoto.setAttribute('tabindex', '0');
  albumFeaturePhoto.setAttribute('role', 'button');
  albumFeaturePhoto.setAttribute('aria-label', 'Open selected album photo');
};

const showPasscodeScreen = () => {
  loader.classList.remove('overlay--active');
  passcodeScreen.classList.remove('overlay--hidden');
};

const unlockApp = () => {
  passcodeScreen.classList.add('overlay--hidden');
  app.classList.remove('hidden');
};

const updatePasscodeDisplay = () => {
  passcodeDots.forEach((dot, index) => {
    dot.classList.toggle('filled', index < enteredPasscode.length);
  });
};

const clearPasscode = () => {
  enteredPasscode = '';
  updatePasscodeDisplay();
};

const showPasscodeError = () => {
  clearPasscode();
  passcodeForm.classList.add('shake');
  setTimeout(() => passcodeForm.classList.remove('shake'), 550);
};

const initPasscode = () => {
  dialPad.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const { digit, action } = button.dataset;

    if (digit && enteredPasscode.length < correctPasscode.length) {
      enteredPasscode += digit;
    }

    if (action === 'backspace') {
      enteredPasscode = enteredPasscode.slice(0, -1);
    }

    if (action === 'clear') {
      clearPasscode();
      return;
    }

    updatePasscodeDisplay();
  });

  passcodeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (enteredPasscode === correctPasscode) {
      unlockApp();
    } else {
      showPasscodeError();
    }
  });
};

const initOpenLetters = () => {
  openLetterButtons.forEach((button) => {
    button.addEventListener('click', () => showLetter(button.dataset.key));
  });
  closeLetterModal.addEventListener('click', hideLetter);
  openLetterModal.addEventListener('click', (event) => {
    if (event.target === openLetterModal) hideLetter();
  });
};

const initMusic = () => {
  const updateMusicButton = () => {
    playToggle.textContent = isMusicPlaying ? 'Pause' : 'Play';
    playToggle.classList.toggle('playing', isMusicPlaying);
  };

  playToggle.addEventListener('click', () => {
    isMusicPlaying = !isMusicPlaying;
    if (isMusicPlaying) {
      songAudio.play().catch((error) => {
        console.warn('Audio playback failed:', error);
        isMusicPlaying = false;
      });
    } else {
      songAudio.pause();
    }
    updateMusicButton();
  });

  songAudio.addEventListener('ended', () => {
    isMusicPlaying = false;
    updateMusicButton();
  });

  updateMusicButton();
};

const init = () => {
  setTimeout(() => {
    loader.classList.add('overlay--hidden');
    showPasscodeScreen();
  }, 1800);
  animateCounter();
  setInterval(animateCounter, 60000);
  renderGallery();
  renderReasons();
  typewriteText();
  initPasscode();
  initOpenLetters();
  initMusic();
  initGalleryLightbox();
  initScrollReveal();
  createPetalRain();
  randomReason.addEventListener('click', revealReason);
  secretButton.addEventListener('click', revealSecret);
  createFloatingHearts();
};

const createPetalRain = () => {
  const petalLayer = document.querySelector('.petal-layer');
  if (!petalLayer) return;

  const colors = [
    'rgba(255, 244, 224, 0.98)',
    'rgba(255, 213, 226, 0.98)',
    'rgba(255, 238, 232, 0.95)',
  ];

  const createPetal = () => {
    const petal = document.createElement('span');
    petal.className = 'petal';
    const size = 12 + Math.random() * 18;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 0.75}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.top = `${-20 - Math.random() * 40}px`;
    petal.style.background = `radial-gradient(circle at 30% 30%, ${colors[Math.floor(Math.random() * colors.length)]}, rgba(255, 183, 203, 0.82))`;
    petal.style.animationDuration = `${7 + Math.random() * 4}s`;
    petal.style.animationDelay = `${Math.random() * 4}s`;
    petal.style.opacity = `${0.6 + Math.random() * 0.3}`;
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;

    petalLayer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 13000);
  };

  for (let i = 0; i < 18; i += 1) {
    setTimeout(createPetal, i * 250);
  }

  setInterval(() => {
    for (let i = 0; i < 4; i += 1) createPetal();
  }, 1500);
};

const initScrollReveal = () => {
  const selectors = [
    '.hero-copy',
    '.hero-actions',
    '.hero-logo-wrap',
    '.section-heading',
    '.counter-card',
    '.album-viewer',
    '.album-feature',
    '.album-strip',
    '.letter-card',
    '.open-letter-card',
    '.reasons-grid',
    '.reason-card',
    '.secret-card',
    '.surprise-popup',
    '.floating-player',
    '.passcode-card',
    '.letter-modal',
    '.glass-card',
    '.section'
  ];

  selectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.classList.add('scroll-reveal');
    });
  });

  const revealElements = document.querySelectorAll('.scroll-reveal');
  if (!revealElements.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((element) => observer.observe(element));
};

window.addEventListener('DOMContentLoaded', init);
