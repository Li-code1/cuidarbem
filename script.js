// ===== Cuidar Bem — Scripts =====
const WHATSAPP_NUMBER = "5511999999999"; // troque pelo número real (DDI + DDD + número)

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
});

nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

// Sombra no header ao rolar
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Link ativo conforme a seção visível
const sections = document.querySelectorAll("main section[id]");
const navLinks = nav.querySelectorAll("a:not(.btn)");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

// Animação de entrada
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Máscara de telefone
const phoneInput = document.querySelector('input[name="whatsapp"]');
phoneInput.addEventListener("input", (e) => {
  let v = e.target.value.replace(/\D/g, "").slice(0, 11);
  if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, v.length - 4)}-${v.slice(-4)}`;
  else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
  else if (v.length > 0) v = `(${v}`;
  e.target.value = v;
});

// Formulário -> abre o WhatsApp com a mensagem pronta
const form = document.getElementById("contactForm");
const formError = document.getElementById("formError");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  const whats = form.whatsapp.value.trim();
  const msg = form.mensagem.value.trim();

  if (!nome || !whats || !msg) {
    formError.textContent = "Por favor, preencha todos os campos.";
    return;
  }
  if (whats.replace(/\D/g, "").length < 10) {
    formError.textContent = "Informe um WhatsApp válido com DDD.";
    return;
  }
  formError.textContent = "";

  const texto = `Olá! Meu nome é ${nome}.\nMeu WhatsApp: ${whats}\n\n${msg}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  form.reset();
});

// Ano automático no rodapé
document.getElementById("year").textContent = new Date().getFullYear();
