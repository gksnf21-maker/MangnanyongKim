// ==================== DOM Elements ====================
const header = document.getElementById('header');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const currentYear = document.getElementById('currentYear');

// Stats elements
const statBars = document.querySelectorAll('.stat-bar-fill');

// Pokedex elements
const pokedexBtns = document.querySelectorAll('.pokedex-btn');
const pokedexText = document.getElementById('pokedexText');

// Moves filter
const moveFilterBtns = document.querySelectorAll('.move-filter-btn');
const moveCards = document.querySelectorAll('.move-card');

// Facts slider
const factsTrack = document.getElementById('factsTrack');
const factsPrev = document.getElementById('factsPrev');
const factsNext = document.getElementById('factsNext');
const factsDots = document.getElementById('factsDots');

// ==================== Pokedex Entries ====================
const pokedexEntries = {
  red: '"아주 드물게 발견되는 포켓몬. 바다에서 조난당한 사람을 구해주었다는 전설이 있다."',
  gold: '"16시간 만에 지구를 한 바퀴 돌 수 있다. 바다에서 조난당한 사람을 찾아 도움을 준다."',
  crystal: '"마음씨 좋은 포켓몬으로 바다에서 조난당한 배나 사람을 육지까지 데려다준다."',
  sword: '"바다에서 조난당한 사람을 돕는다고 전해진다. 매우 희귀해서 환상의 포켓몬으로 여겨지기도 했다."'
};

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
  // Set current year
  currentYear.textContent = new Date().getFullYear();
  
  // Initialize facts slider
  initFactsSlider();
  
  // Initialize stats chart
  initStatsChart();
  
  // Animate on scroll
  initScrollAnimations();
});

// ==================== Header Scroll Effect ====================
window.addEventListener('scroll', () => {
  // Header shadow
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  // Back to top button
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
  
  // Update active nav link
  updateActiveNavLink();
});

// ==================== Mobile Navigation ====================
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ==================== Active Nav Link ====================
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      if (navLink) navLink.classList.add('active');
    }
  });
}

// ==================== Back to Top ====================
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==================== Pokedex Entries ====================
pokedexBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    pokedexBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const entry = btn.dataset.entry;
    pokedexText.style.opacity = '0';
    
    setTimeout(() => {
      pokedexText.textContent = pokedexEntries[entry];
      pokedexText.style.opacity = '1';
    }, 200);
  });
});

// ==================== Stats Animation ====================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animate stat bars
        if (entry.target.id === 'stats') {
          animateStatBars();
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  const statsSection = document.getElementById('stats');
  if (statsSection) observer.observe(statsSection);
}

function animateStatBars() {
  statBars.forEach(bar => {
    const value = bar.dataset.value;
    const percentage = (value / 160) * 100; // Max stat is around 160
    setTimeout(() => {
      bar.style.width = `${Math.min(percentage, 100)}%`;
    }, 200);
  });
}

// ==================== Stats Chart (Canvas) ====================
function initStatsChart() {
  const canvas = document.getElementById('statsChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = 100;
  
  const stats = [91, 134, 95, 100, 100, 80]; // HP, Atk, Def, SpA, SpD, Spe
  const labels = ['HP', '공격', '방어', '특공', '특방', '스피드'];
  const maxStat = 160;
  
  // Draw hexagon background
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();
  
  // Draw stat polygon
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    const statRadius = (stats[i] / maxStat) * radius;
    const x = centerX + statRadius * Math.cos(angle);
    const y = centerY + statRadius * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(245, 166, 35, 0.3)';
  ctx.fill();
  ctx.strokeStyle = '#f5a623';
  ctx.lineWidth = 3;
  ctx.stroke();
  
  // Draw labels
  ctx.font = '12px Noto Sans KR';
  ctx.fillStyle = '#718096';
  ctx.textAlign = 'center';
  
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    const labelRadius = radius + 25;
    const x = centerX + labelRadius * Math.cos(angle);
    const y = centerY + labelRadius * Math.sin(angle) + 5;
    ctx.fillText(labels[i], x, y);
  }
}

// ==================== Moves Filter ====================
moveFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    moveFilterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filter = btn.dataset.type;
    
    moveCards.forEach(card => {
      const cardType = card.dataset.type;
      
      if (filter === 'all' || cardType === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn 0.4s ease';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ==================== Facts Slider ====================
let currentSlide = 0;
let totalSlides = 0;
let slidesPerView = 3;

function initFactsSlider() {
  const factCards = document.querySelectorAll('.fact-card');
  totalSlides = factCards.length;
  
  // Adjust slides per view based on screen size
  updateSlidesPerView();
  window.addEventListener('resize', updateSlidesPerView);
  
  // Create dots
  createDots();
  
  // Event listeners
  factsPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
  factsNext.addEventListener('click', () => goToSlide(currentSlide + 1));
}

function updateSlidesPerView() {
  if (window.innerWidth <= 768) {
    slidesPerView = 1;
  } else if (window.innerWidth <= 1024) {
    slidesPerView = 2;
  } else {
    slidesPerView = 3;
  }
  createDots();
  goToSlide(0);
}

function createDots() {
  factsDots.innerHTML = '';
  const numDots = Math.ceil(totalSlides / slidesPerView);
  
  for (let i = 0; i < numDots; i++) {
    const dot = document.createElement('div');
    dot.className = `facts-dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    factsDots.appendChild(dot);
  }
}

function goToSlide(index) {
  const maxIndex = Math.ceil(totalSlides / slidesPerView) - 1;
  
  if (index < 0) index = maxIndex;
  if (index > maxIndex) index = 0;
  
  currentSlide = index;
  
  const cardWidth = factsTrack.querySelector('.fact-card').offsetWidth + 16; // Including margin
  const offset = currentSlide * slidesPerView * cardWidth;
  
  factsTrack.style.transform = `translateX(-${offset}px)`;
  
  // Update dots
  document.querySelectorAll('.facts-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

// ==================== Fade In Animation ====================
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// ==================== Smooth Scroll ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerOffset = 70;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});