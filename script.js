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

// Simple offline portfolio assistant (prewritten answers; no external AI service).
const assistantLaunch = document.querySelector('#assistant-launch');
const assistantPanel = document.querySelector('#assistant-panel');
const assistantClose = document.querySelector('#assistant-close');
const assistantMessages = document.querySelector('#assistant-messages');
assistantLaunch.addEventListener('click', () => { assistantPanel.hidden = !assistantPanel.hidden; });
assistantClose.addEventListener('click', () => { assistantPanel.hidden = true; });
const answers = {
  studies: "Aqil is a first-year Bachelor of Computer Science (Data Engineering) student at Universiti Teknologi Malaysia (UTM), Johor Bahru. He previously completed Foundation in Engineering at UiTM Dengkil.",
  tools: "Aqil is familiar with GitHub, Visual Studio Code and Dev-C++. He is also learning Git and Amazon Web Services (AWS). His programming languages include C++, HTML and Java.",
  contact: "You can reach Aqil at aqilaqashah121@gmail.com, visit github.com/aqilaqashah, or connect on LinkedIn at linkedin.com/in/aqil-aqashah."
};
function answerQuestion(question) {
  const q = question.toLowerCase();
  const answer = q.includes('study') || q.includes('education') ? answers.studies :
    q.includes('tool') || q.includes('skill') || q.includes('aws') || q.includes('git') ? answers.tools :
    q.includes('contact') || q.includes('email') || q.includes('linkedin') || q.includes('github') ? answers.contact :
    "This portfolio covers Aqil’s education, skills, tools and contact details. Use the buttons below to explore those topics.";
  assistantMessages.innerHTML = `<p class="assistant-bubble">${answer}</p>`;
}
document.querySelectorAll('.assistant-questions button').forEach(button => {
  button.addEventListener('click', () => answerQuestion(button.dataset.question));
});
