// Active nav highlighting
const page = document.body.dataset.page;
if (page) {
  const link = document.querySelector(`.nav__links a[data-page="${page}"]`);
  if (link) link.classList.add("active");
}

// Footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
