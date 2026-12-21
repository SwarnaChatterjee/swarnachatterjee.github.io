const figures = {
  diffuse: ["images/j0528-diffuse.webp", "Compact-source-subtracted MeerKAT map with radio contours and R500", "Compact-source-subtracted MeerKAT map at 26″ resolution. The dashed circle marks R₅₀₀. Figure 1, Chatterjee & Knowles."],
  full: ["images/j0528-radio-xray.webp", "Full-resolution MeerKAT map with XMM–Newton contours", "Full-resolution MeerKAT image with blue XMM–Newton surface-brightness contours. Figure 1, Chatterjee & Knowles."],
  profile: ["images/j0528-brightness-profile.webp", "Radial radio surface-brightness profiles compared with a central halo model", "Surface-brightness profiles from elliptical annuli and northern semi-annuli, compared with a model of the central halo. Figure 2, Chatterjee & Knowles."]
};
const buttons = document.querySelectorAll("[data-view]");
const researchImage = document.querySelector("#research-image");
const researchCaption = document.querySelector("#research-caption");
buttons.forEach(button => button.addEventListener("click", () => {
  const [src, alt, caption] = figures[button.dataset.view];
  researchImage.src = src;
  researchImage.alt = alt;
  researchCaption.textContent = caption;
  buttons.forEach(control => control.setAttribute("aria-pressed", String(control === button)));
}));
const slideButtons = document.querySelectorAll('[data-slide]');
const slides = document.querySelectorAll('[data-cluster]');
const slideNumber = document.querySelector("#slide-number");
let currentSlide = 0;
function selectSlide(index) {
  currentSlide = index;
  slides.forEach(slide => { slide.hidden = Number(slide.dataset.cluster) !== index; });
  slideButtons.forEach(control => control.setAttribute("aria-pressed", String(Number(control.dataset.slide) === index)));
  slideNumber.textContent = (index + 1) + " / " + slides.length;
}
slideButtons.forEach(button => button.addEventListener("click", () => selectSlide(Number(button.dataset.slide))));
document.querySelector("#previous-slide").addEventListener("click", () => selectSlide((currentSlide + slides.length - 1) % slides.length));
document.querySelector("#next-slide").addEventListener("click", () => selectSlide((currentSlide + 1) % slides.length));
const relicFigures = [
  ["images/a2108-composite.webp", "Abell 2108 multiwavelength composite", "Abell 2108 in optical (green), X-ray (blue), and radio (red). Chatterjee et al., Figure 3."],
  ["images/a2108-radio.webp", "uGMRT radio maps of the two relics in Abell 2108", "uGMRT 400 MHz images show the radio structures on opposite sides of the cluster. Chatterjee et al., Figure 1."],
  ["images/a2108-shock.webp", "XMM–Newton image and surface-brightness profile near the northeastern relic", "XMM–Newton image with radio contours and a surface-brightness profile across the candidate shock. Chatterjee et al., Figure 2."]
];
const relicButtons = document.querySelectorAll("[data-relic]");
relicButtons.forEach(button => button.addEventListener("click", () => {
  const [src, alt, caption] = relicFigures[Number(button.dataset.relic)];
  const figure = document.querySelector("#relic-image");
  figure.src = src;
  figure.alt = alt;
  document.querySelector("#relic-caption").textContent = caption;
  relicButtons.forEach(control => control.setAttribute("aria-pressed", String(control === button)));
}));

// Apply the settings exported by the optional local editor.
function applySiteSettings(settings) {
  const colours = {background: "--bg", panel: "--paper", accent: "--accent", text: "--text"};
  const root = document.documentElement.style;
  for (const [field, property] of Object.entries(colours)) {
    if (/^#[a-f0-9]{6}$/i.test(settings[field])) root.setProperty(property, settings[field]);
  }
  const fonts = ["Georgia", "system-ui", "Arial", "Verdana", "Trebuchet MS"];
  if (fonts.includes(settings.bodyFont)) root.setProperty("--body-font", settings.bodyFont);
  if (fonts.includes(settings.headingFont)) root.setProperty("--heading-font", settings.headingFont);
  const size = Number(settings.bodySize);
  if (size >= 14 && size <= 24) root.setProperty("--body-size", size + "px");
  if (typeof settings.name === "string") document.querySelector("#about h1").textContent = settings.name;
  if (typeof settings.tagline === "string") document.querySelector("#about .eyebrow").textContent = settings.tagline;
  if (Array.isArray(settings.bio)) {
    const paragraphs = settings.bio.map(text => {
      const paragraph = document.createElement("p");
      paragraph.className = "bio";
      paragraph.textContent = text;
      return paragraph;
    });
    document.querySelector(".profile-bio").replaceChildren(...paragraphs);
  }
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
      link.href = "mailto:" + settings.email;
    });
  }
}

if (window.siteSettings) applySiteSettings(window.siteSettings);
if (location.protocol === "file:" && window.parent !== window) {
  window.addEventListener("message", event => {
    if (event.source === window.parent && event.data?.type === "swarnascope-preview") {
      applySiteSettings(event.data.settings);
    }
  });
}
const paperPreviews = document.querySelector("#highlights");
const nextPaper = document.querySelector("#next-slide");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (paperPreviews && nextPaper) {
  setInterval(() => {
    if (document.hidden || reducedMotion.matches) return;
    if (paperPreviews.matches(":hover, :focus-within")) return;

    nextPaper.click();
  }, 8000);
}
