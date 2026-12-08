const projects = {
  northline: {
    title: "Northline Architecture",
    category: "BUSINESS WEBSITE",
    description: "A calm, editorial-style website concept for an architecture studio. The layout uses generous spacing, a restrained palette and strong typography to let the work speak.",
    role: "Art direction, UI design",
    year: "2026"
  },
  forma: {
    title: "Forma Objects",
    category: "E-COMMERCE",
    description: "A refined storefront concept for considered home objects, designed to make product discovery feel simple, tactile and welcoming.",
    role: "E-commerce UI concept",
    year: "2026"
  },
  mira: {
    title: "Mira Chen — Photographer",
    category: "CREATIVE PORTFOLIO",
    description: "A personal portfolio direction for a photographer, with a strong typographic identity and a gallery-first composition.",
    role: "Portfolio design",
    year: "2026"
  },
  sora: {
    title: "Sora Wellness",
    category: "CONCEPT WEBSITE",
    description: "A gentle wellness website concept focused on calm visual language, clear content hierarchy and a warm, welcoming first impression.",
    role: "Concept, UI design",
    year: "2026"
  },
  atelier: {
    title: "Atelier Coffee",
    category: "BUSINESS WEBSITE",
    description: "A neighbourhood coffee shop website concept with a warm identity, clear location information and a friendly brand voice.",
    role: "Brand direction, web design",
    year: "2026"
  },
  sunday: {
    title: "Sunday Supply",
    category: "E-COMMERCE",
    description: "A bright lifestyle shop concept using playful typography, bold colour and simple product storytelling.",
    role: "Storefront concept",
    year: "2026"
  }
};

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = [...document.querySelectorAll(".project-card")];
const searchInput = document.getElementById("projectSearch");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function updateProjects() {
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.title.toLowerCase().includes(term);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });

  emptyState.hidden = visible !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updateProjects();
  });
});

searchInput.addEventListener("input", updateProjects);

const dialog = document.getElementById("projectDialog");
const dialogClose = document.getElementById("dialogClose");

document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;

    document.getElementById("dialogCategory").textContent = project.category;
    document.getElementById("dialogTitle").textContent = project.title;
    document.getElementById("dialogDescription").textContent = project.description;
    document.getElementById("dialogRole").textContent = project.role;
    document.getElementById("dialogYear").textContent = project.year;
    dialog.showModal();
  });
});

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
document.getElementById("dialogContact").addEventListener("click", () => dialog.close());

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
