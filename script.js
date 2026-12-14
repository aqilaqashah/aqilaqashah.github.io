const $ = (s) => document.querySelector(s);
const nav = $("#nav-links");
$("#menu-toggle").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

$("#theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  $("#theme-toggle").textContent = document.body.classList.contains("dark") ? "☾" : "☼";
  localStorage.setItem("aqil-theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("aqil-theme") === "dark") {
  document.body.classList.add("dark");
  $("#theme-toggle").textContent = "☾";
}

const progress = $("#progress");
const sections = [...document.querySelectorAll("main section[id]")];
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
  let current = "home";
  sections.forEach(section => { if (scrollY >= section.offsetTop - 180) current = section.id; });
  nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
}
addEventListener("scroll", onScroll, {passive:true}); onScroll();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } });
}, {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
$("#year").textContent = new Date().getFullYear();

// Contact form uses the visitor's email application; no server or third-party service is required.
$("#contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const message = $("#message").value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  location.href = `mailto:aqilaqashah121@gmail.com?subject=${subject}&body=${body}`;
});

// Local FAQ assistant with preset answers (not a live generative AI service).
const assistant = $("#assistant-panel");
$("#assistant-launch").addEventListener("click", () => assistant.hidden = !assistant.hidden);
$("#assistant-close").addEventListener("click", () => assistant.hidden = true);
const responses = [
  {keys:["study","education","university","degree"], text:"Aqil is a first-year Bachelor of Computer Science (Data Engineering) student at Universiti Teknologi Malaysia (UTM), Johor Bahru. He previously completed Foundation in Engineering at UiTM Dengkil."},
  {keys:["skill","stack","language","tool","aws","git"], text:"Aqil lists C++, HTML and Java as programming languages. His tools include Git, GitHub, VS Code, Dev-C++ and AWS, which he is currently learning."},
  {keys:["project","creative","industry","talk"], text:"Aqil's first listed work is an industry talk about Creative Thinking. You can view the LinkedIn post through the Projects section. Two project spaces are reserved for future work."},
  {keys:["contact","email","linkedin","github","reach"], text:"You can email Aqil at aqilaqashah121@gmail.com, connect on LinkedIn at linkedin.com/in/aqil-aqashah, or visit github.com/aqilaqashah."}
];
function addMessage(text, type) {
  const el = document.createElement("div"); el.className = type === "user" ? "user-message" : "bot-message"; el.textContent = text;
  $("#assistant-body").appendChild(el); $("#assistant-body").scrollTop = $("#assistant-body").scrollHeight;
}
function reply(question) {
  const q = question.toLowerCase();
  const found = responses.find(item => item.keys.some(k => q.includes(k)));
  addMessage(found ? found.text : "I can help with Aqil's education, technology stack, projects and contact details. Try asking about one of those topics.", "bot");
}
$("#assistant-form").addEventListener("submit", e => {
  e.preventDefault(); const input = $("#assistant-question"); const q = input.value.trim(); if (!q) return;
  addMessage(q, "user"); input.value = ""; setTimeout(() => reply(q), 250);
});
document.querySelectorAll("[data-q]").forEach(button => button.addEventListener("click", () => {
  addMessage(button.dataset.q, "user"); setTimeout(() => reply(button.dataset.q), 180);
}));
