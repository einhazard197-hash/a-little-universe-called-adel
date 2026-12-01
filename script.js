const spreads = [...document.querySelectorAll('.spread')];
const intro = document.getElementById('intro');
const bookArea = document.getElementById('bookArea');
const openBookButton = document.getElementById('openBook');
const nextButton = document.getElementById('nextPage');
const prevButton = document.getElementById('prevPage');
const restartButton = document.getElementById('restartBook');
const pageCounter = document.getElementById('pageCounter');
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const photoModal = document.getElementById('photoModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const letterModal = document.getElementById('letterModal');
let currentSpread = 0;
let isPlaying = false;

const spreadNames = ['Pembuka', 'Potongan kenangan I', 'Potongan kenangan II', 'Potongan kenangan III', 'Tentang Adel', 'Sepotong surat'];

const secretLetters = [
  {
    title: 'Untuk hari yang berat',
    text: 'Kalau hari ini terasa melelahkan, tidak apa-apa untuk berhenti sebentar. Kamu tidak harus selalu kuat atau punya jawaban untuk semuanya. Istirahatlah kalau memang perlu. Semoga esok terasa sedikit lebih ringan. Dan kalau suatu hari semuanya terasa sulit, jangan lupa bahwa dirimu tetap berharga, bahkan ketika sedang tidak baik-baik saja.',
    closing: 'take your time ♡'
  },
  {
    title: 'Untuk saat kamu ragu',
    text: 'Jangan terlalu keras pada diri sendiri, ya. Kamu sudah berjalan sejauh ini dan melewati banyak hal, termasuk yang mungkin tidak semua orang tahu. Tidak perlu selalu membandingkan perjalananmu dengan orang lain. Percayalah sedikit lebih banyak pada dirimu sendiri. Masih banyak hal menarik yang bisa kamu temui, dan masih banyak sisi dirimu yang belum sempat kamu kenali.',
    closing: 'believe in yourself ♡'
  },
  {
    title: 'Untuk hari bahagiamu',
    text: 'Semoga kamu punya banyak alasan untuk tertawa lepas, bertemu orang-orang baik, mencoba hal-hal baru, dan mengumpulkan cerita yang kelak ingin kamu kenang. Semoga hal-hal yang sedang kamu usahakan menemukan jalannya, dan semoga selalu ada kebahagiaan kecil di antara hari-harimu. Selamat bertambah usia, Adel. Semoga tahun ini membawa banyak cerita baik untukmu.',
    closing: "here's to more beautiful days ♡"
  }
];

function showSpread(index) {
  currentSpread = Math.max(0, Math.min(index, spreads.length - 1));
  spreads.forEach((spread, i) => spread.classList.toggle('active', i === currentSpread));
  prevButton.disabled = currentSpread === 0;
  nextButton.disabled = currentSpread === spreads.length - 1;
  pageCounter.textContent = `${spreadNames[currentSpread]} · ${currentSpread + 1} dari ${spreads.length}`;
  bookArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function turnNext() { if (currentSpread < spreads.length - 1) showSpread(currentSpread + 1); }
function turnPrevious() { if (currentSpread > 0) showSpread(currentSpread - 1); }
function restartBook() { showSpread(0); }

openBookButton.addEventListener('click', async () => {
  intro.hidden = true;
  bookArea.hidden = false;
  showSpread(0);
  try {
    await music.play();
    isPlaying = true;
    updateMusicButton();
  } catch {
    musicLabel.textContent = 'Pilih lagu MP3';
  }
});
nextButton.addEventListener('click', turnNext);
prevButton.addEventListener('click', turnPrevious);
restartButton.addEventListener('click', restartBook);

musicToggle.addEventListener('click', async () => {
  if (isPlaying) {
    music.pause();
    isPlaying = false;
  } else {
    try {
      await music.play();
      isPlaying = true;
    } catch {
      musicLabel.textContent = 'Tambahkan file MP3';
      return;
    }
  }
  updateMusicButton();
});
function updateMusicButton() {
  musicLabel.textContent = isPlaying ? 'Jeda musik' : 'Putar musik';
  musicToggle.setAttribute('aria-label', isPlaying ? 'Jeda musik' : 'Putar musik');
}

// Foto akan terbuka lebih besar ketika disentuh/diklik.
document.querySelectorAll('.photo-slot').forEach((slot) => {
  const fileName = slot.dataset.photo;
  const imagePath = `assets/photos/${fileName}`;
  const image = new Image();
  image.onload = () => {
    const placeholder = slot.querySelector('.photo-placeholder');
    if (!placeholder) return;
    const photo = document.createElement('img');
    photo.src = imagePath;
    photo.alt = slot.dataset.caption || 'Foto kenangan';
    placeholder.replaceWith(photo);
  };
  image.src = imagePath;

  slot.addEventListener('click', () => {
    const loadedPhoto = slot.querySelector('img');
    if (!loadedPhoto) {
      modalCaption.textContent = `Tambahkan ${fileName} ke folder assets/photos untuk mengisi bingkai ini.`;
      modalImage.removeAttribute('src');
    } else {
      modalImage.src = loadedPhoto.src;
      modalCaption.textContent = slot.dataset.caption || '';
    }
    photoModal.classList.add('open');
    photoModal.setAttribute('aria-hidden', 'false');
  });
});

document.querySelectorAll('.envelope-card').forEach((button) => {
  button.addEventListener('click', () => {
    const letter = secretLetters[Number(button.dataset.letter)];
    document.getElementById('letterTitle').textContent = letter.title;
    document.getElementById('letterText').textContent = letter.text;
    document.getElementById('letterClosing').textContent = letter.closing;

    letterModal.classList.add('open');
    letterModal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal(modal) {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}
photoModal.querySelector('.modal-close').addEventListener('click', () => closeModal(photoModal));
letterModal.querySelector('.modal-close').addEventListener('click', () => closeModal(letterModal));
[photoModal, letterModal].forEach((modal) => {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal(modal);
  });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal(photoModal);
    closeModal(letterModal);
  }
  if (bookArea.hidden || photoModal.classList.contains('open') || letterModal.classList.contains('open')) return;
  if (event.key === 'ArrowRight') turnNext();
  if (event.key === 'ArrowLeft') turnPrevious();
});
prevButton.disabled = true;
nextButton.disabled = false;
