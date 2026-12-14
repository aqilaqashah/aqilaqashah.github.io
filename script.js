// Mobile navigation
const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));

// Remember the visitor's theme choice; light mode is the default.
const theme = document.querySelector('#theme');
if (localStorage.getItem('aqil-theme') === 'dark') document.body.classList.add('dark');
function updateTheme() {
  const dark = document.body.classList.contains('dark');
  theme.textContent = dark ? '☀' : '☾';
  theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#111916' : '#f8faf9';
}
updateTheme();
theme.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('aqil-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  updateTheme();
});

// Rotate the short role statement.
const role = document.querySelector('#role');
const roles = ['Data Engineering', 'Software Development', 'Data Analytics', 'Problem Solving'];
let roleIndex = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    role.animate([{opacity:0, transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}], {duration:350});
    role.textContent = roles[roleIndex];
  }, 2600);
}

// Reading progress bar.
const progress = document.querySelector('#progress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
}
addEventListener('scroll', updateProgress, {passive:true});
updateProgress();

// Subtle reveal animation for content as it enters the screen.
const revealItems = document.querySelectorAll('.label,.two,.facts,.skill,.tool,.project,.edu-card,.interests>div');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
  }), {threshold:0.12});
  revealItems.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
} else revealItems.forEach(el => el.classList.add('visible'));

document.querySelector('#year').textContent = new Date().getFullYear();
