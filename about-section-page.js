document.addEventListener("DOMContentLoaded", async () => {
  const page = document.body;
  const isServicePage = Boolean(page.dataset.serviceSection);
  const sectionId = page.dataset.aboutSection || page.dataset.serviceSection;
  const mount = document.getElementById("aboutSectionMount") || document.getElementById("serviceSectionMount");
  const pageError = document.getElementById("aboutSectionError") || document.getElementById("serviceSectionError");

  if (!sectionId || !mount) return;

  try {
    const sourcePage = isServicePage ? "services.html" : "about.html";
    const response = await fetch(sourcePage, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const source = await response.text();
    const template = new DOMParser().parseFromString(source, "text/html");
    const section = template.querySelector(`section#${CSS.escape(sectionId)}[data-page-content-section]`);
    if (!section) throw new Error("Section not found");

    mount.replaceChildren(section.cloneNode(true));
    page.dataset.page = isServicePage ? "services" : "about";

    const siteScript = document.createElement("script");
    siteScript.src = "script.js?v=5.3";
    siteScript.onload = () => document.dispatchEvent(new Event("DOMContentLoaded"));
    document.body.append(siteScript);
  } catch (error) {
    if (pageError) pageError.hidden = false;
    console.error("Unable to load the requested About section", error);
  }
}, { once: true });
