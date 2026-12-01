document.addEventListener("DOMContentLoaded", async () => {
  const page = document.body;
  const isServicePage = Boolean(page.dataset.serviceSection);
  const isItaPage = Boolean(page.dataset.itaSection);
  const isOrganizationPage = Boolean(page.dataset.organizationSection);
  const isPerformancePage = Boolean(page.dataset.performanceSection);
  const sectionId = page.dataset.aboutSection || page.dataset.serviceSection || page.dataset.itaSection || page.dataset.organizationSection || page.dataset.performanceSection;
  const mount = document.getElementById("aboutSectionMount") || document.getElementById("serviceSectionMount") || document.getElementById("itaSectionMount");
  const pageError = document.getElementById("aboutSectionError") || document.getElementById("serviceSectionError") || document.getElementById("itaSectionError");

  if (!sectionId || !mount) return;

  try {
    const sourcePage = isServicePage ? "services.html" : isItaPage ? "ita.html" : isOrganizationPage ? "organization.html" : isPerformancePage ? "performance.html" : "about.html";
    const response = await fetch(sourcePage, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const source = await response.text();
    const template = new DOMParser().parseFromString(source, "text/html");
    const section = template.querySelector(`section#${CSS.escape(sectionId)}[data-page-content-section]`);
    if (!section) throw new Error("Section not found");

    mount.replaceChildren(section.cloneNode(true));
    page.dataset.page = isServicePage ? "services" : isItaPage ? "ita" : isOrganizationPage ? "organization" : isPerformancePage ? "performance" : "about";

    const loadScript = (src) => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load ${src}`));
      document.body.append(script);
    });
    await loadScript("assets/js/backend-config.js");
    await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
    await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js");
    await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js");
    await loadScript("assets/js/backend.js?v=2");
    await window.KrasangBackend?.ready;
    await loadScript("assets/js/script.js?v=5.5");
    document.dispatchEvent(new Event("DOMContentLoaded"));
  } catch (error) {
    if (pageError) pageError.hidden = false;
    console.error("Unable to load the requested page section", error);
  }
}, { once: true });
