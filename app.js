"use strict";

const deck = document.querySelector("#deck");
const titleSlide = document.querySelector("#slide-1");
const slideMenu = document.querySelector("#slide-menu");
const menuToggle = document.querySelector("#menu-toggle");
const overviewToggle = document.querySelector("#overview-toggle");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const slideLinks = document.querySelector("#slide-links");
const slideSteps = document.querySelector("#slide-steps");
const announcement = document.querySelector("#slide-announcement");
const motionToggle = document.querySelector("#motion-toggle");
const progress = document.querySelector(".progress-track");
const progressFill = document.querySelector(".progress-fill");
const currentNumber = document.querySelector("#current-number");
const currentLabel = document.querySelector("#current-label");
let current = 0;
let overview = false;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

const slideElements = [titleSlide];
titleSlide.querySelector(".open-slide").addEventListener("click", () => showSlide(0));
slides.slice(1).forEach((slide, index) => {
  const number = index + 2;
  const article = element("article", "slide content-slide");
  article.id = `slide-${number}`;
  article.dataset.pattern = String(number % 4);
  article.setAttribute("aria-labelledby", `heading-${number}`);

  const printBrand = element("div", "print-brand");
  const universityLogo = element("img", "university-logo");
  universityLogo.src = "assets/king-abdulaziz-university.png";
  universityLogo.alt = "King Abdulaziz University logo";
  const facultySlot = element("span", "logo-placeholder");
  facultySlot.setAttribute("role", "img");
  facultySlot.setAttribute("aria-label", "Faculty of Medicine logo not yet provided");
  printBrand.append(universityLogo, facultySlot);
  const content = element("div", "slide-content");
  content.append(element("p", "eyebrow", `${slide.category}  /  ${String(number).padStart(2, "0")}`));
  const heading = element("h2", "slide-title", slide.title);
  heading.id = `heading-${number}`;
  heading.tabIndex = -1;
  content.append(heading, element("div", "title-rule"));

  const placeholder = element("div", "placeholder-card");
  const label = slide.kind === "activity" ? "ACTIVITY PLACEHOLDER" : slide.kind === "references" ? "SOURCE PLACEHOLDER" : "CONTENT PLACEHOLDER";
  placeholder.append(element("span", "placeholder-icon", "+"), element("p", "placeholder-label", label), element("h3", "", "Content coming soon"));
  const description = slide.kind === "references"
    ? "Verified references and image credits will be added here."
    : slide.kind === "activity"
      ? "This activity will be added when its content is ready."
      : "Verified presentation content will be added here.";
  placeholder.append(element("p", "placeholder-description", description));
  const browse = element("button", "browse-button", "Explore the deck  ↗");
  browse.type = "button";
  browse.addEventListener("click", () => {
    setMenu(true);
    slideLinks.querySelector("button").focus();
  });
  placeholder.append(browse);
  content.append(placeholder);

  const side = element("div", "slide-aside");
  side.setAttribute("aria-hidden", "true");
  const orbit = element("span", "section-orbit");
  orbit.append(element("span", "orbit-core"), element("span", "orbit-ring"), element("span", "orbit-ring orbit-ring-alt"));
  side.append(orbit, element("span", "aside-number", String(number).padStart(2, "0")), element("span", "aside-line"), element("span", "aside-caption", "MEDICAL BIOLOGY\nGROUP 23"));
  const openButton = element("button", "open-slide", "Open slide");
  openButton.type = "button";
  openButton.addEventListener("click", () => showSlide(number - 1));
  article.append(printBrand, content, side, openButton);
  deck.append(article);
  slideElements.push(article);
});

slides.forEach((slide, index) => {
  const item = element("li");
  const button = element("button", "slide-link");
  button.type = "button";
  button.append(element("span", "link-number", String(index + 1).padStart(2, "0")), element("span", "", slide.title));
  button.addEventListener("click", () => {
    showSlide(index);
    setMenu(false);
    menuToggle.focus();
  });
  item.append(button);
  slideLinks.append(item);

  const step = element("button", "step-button");
  step.type = "button";
  step.setAttribute("aria-label", `Slide ${index + 1}: ${slide.title}`);
  step.addEventListener("click", () => showSlide(index));
  slideSteps.append(step);
});

function setMenu(open) {
  slideMenu.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
}

function setOverview(enabled) {
  overview = enabled;
  document.body.classList.toggle("overview", enabled);
  overviewToggle.setAttribute("aria-pressed", String(enabled));
  overviewToggle.textContent = enabled ? "Exit overview" : "Overview";
  render();
}

function render() {
  slideElements.forEach((slide, index) => {
    slide.hidden = !overview && index !== current;
  });
  slideLinks.querySelectorAll("button").forEach((button, index) => {
    if (index === current) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  slideSteps.querySelectorAll("button").forEach((button, index) => {
    if (index === current) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  currentNumber.textContent = String(current + 1).padStart(2, "0");
  currentLabel.textContent = slides[current].title;
  progress.setAttribute("aria-valuenow", String(current + 1));
  progressFill.style.width = `${((current + 1) / slides.length) * 100}%`;
  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  announcement.textContent = `Slide ${current + 1} of ${slides.length}: ${slides[current].title}`;
}

function showSlide(index) {
  if (index < 0 || index >= slides.length) return;
  const moveFocus = slideElements.some(slide => slide.contains(document.activeElement));
  current = index;
  if (overview) setOverview(false);
  else render();
  window.scrollTo(0, 0);
  if (moveFocus) slideElements[current].querySelector("h1, h2").focus({ preventScroll: true });
  if (window.location.hash !== `#slide-${index + 1}`) {
    history.replaceState(null, "", `#slide-${index + 1}`);
  }
}

menuToggle.addEventListener("click", () => setMenu(slideMenu.hidden));
document.querySelector("#start-presentation").addEventListener("click", () => showSlide(1));
document.querySelector("#explore-slides").addEventListener("click", () => {
  setMenu(true);
  slideLinks.querySelector("button").focus();
});
motionToggle.addEventListener("click", () => {
  const paused = document.body.classList.toggle("motion-paused");
  motionToggle.textContent = paused ? "Resume motion" : "Pause motion";
});
document.querySelector(".close-menu").addEventListener("click", () => {
  setMenu(false);
  menuToggle.focus();
});
overviewToggle.addEventListener("click", () => {
  setMenu(false);
  setOverview(!overview);
});
document.querySelector("#print-button").addEventListener("click", () => window.print());
previous.addEventListener("click", () => showSlide(current - 1));
next.addEventListener("click", () => showSlide(current + 1));
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  showSlide(0);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !slideMenu.hidden) {
    setMenu(false);
    menuToggle.focus();
    return;
  }
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable) return;
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    showSlide(current + (event.key === "ArrowRight" ? 1 : -1));
  }
});

const initialSlide = /^#slide-(10|[1-9])$/.exec(window.location.hash);
if (initialSlide) current = Number(initialSlide[1]) - 1;
render();
