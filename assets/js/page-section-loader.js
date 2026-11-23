document.addEventListener("DOMContentLoaded", async () => {
  const page = document.body;
  const isServicePage = Boolean(page.dataset.serviceSection);
  const isItaPage = Boolean(page.dataset.itaSection);
  const sectionId = page.dataset.aboutSection || page.dataset.serviceSection || page.dataset.itaSection;
  const mount = document.getElementById("aboutSectionMount") || document.getElementById("serviceSectionMount") || document.getElementById("itaSectionMount");
  const pageError = document.getElementById("aboutSectionError") || document.getElementById("serviceSectionError") || document.getElementById("itaSectionError");

  if (!sectionId || !mount) return;

  try {
    const sourcePage = isServicePage ? "services.html" : isItaPage ? "ita.html" : "about.html";
    const response = await fetch(sourcePage, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const source = await response.text();
    const template = new DOMParser().parseFromString(source, "text/html");
    const section = template.querySelector(`section#${CSS.escape(sectionId)}[data-page-content-section]`);
    if (!section) throw new Error("Section not found");

    mount.replaceChildren(section.cloneNode(true));
    page.dataset.page = isServicePage ? "services" : isItaPage ? "ita" : "about";

    const siteScript = document.createElement("script");
    siteScript.src = "assets/js/script.js?v=5.4";
    siteScript.onload = () => document.dispatchEvent(new Event("DOMContentLoaded"));
    document.body.append(siteScript);
  } catch (error) {
    if (pageError) pageError.hidden = false;
    console.error("Unable to load the requested page section", error);
  }
}, { once: true });
