const storage = {

  getItem(key, fallback = null) {

    try {

      const value = localStorage.getItem(key);

      return value === null ? fallback : value;

    } catch (error) {

      console.warn(`Could not read storage key: ${key}`, error);

      return fallback;

    }

  },

  setItem(key, value) {

    try {

      localStorage.setItem(key, String(value));

      window.KrasangBackend?.queueWrite(key, String(value));

      return true;

    } catch (error) {

      console.warn(`Could not save storage key: ${key}`, error);

      return false;

    }

  },

  removeItem(key) {

    try {

      localStorage.removeItem(key);

      return true;

    } catch (error) {

      console.warn(`Could not remove storage key: ${key}`, error);

      return false;

    }

  }

};

if (document.body?.dataset.page === "staff") document.body.style.visibility = "hidden";

const HOME_INLINE_EDITS_KEY = "krasang_home_inline_data";

function applyHomeInlineEdits() {
  let edits = {};
  try { edits = JSON.parse(storage.getItem(HOME_INLINE_EDITS_KEY, "{}")) || {}; } catch (error) { return; }
  const pageKey = decodeURIComponent(window.location.pathname.split("/").pop() || "index.html");
  document.body.dataset.adminEditPage = pageKey;
  Object.entries(edits).forEach(([selector, edit]) => {
    let element;
    try { element = document.querySelector(selector); } catch (error) { return; }
    if (!element || element.isContentEditable) return;
    if (edit?.type === "image") {
      const imageUrl = String(edit.value || "");
      if (element instanceof HTMLImageElement) {
        if (imageUrl && element.getAttribute("src") !== imageUrl) element.setAttribute("src", imageUrl);
      } else if (element.matches(".hero, .page-banner, .news-image")) {
        const backgroundImage = `url("${imageUrl.replaceAll('"', "%22")}")`;
        if (element.dataset.homeInlineBackground !== element.style.backgroundImage) {
          element.style.backgroundImage = backgroundImage;
          element.dataset.homeInlineBackground = element.style.backgroundImage;
        }
      } else if (element.id === "homeAnnouncement") {
        const image = element.querySelector("#homeAnnouncementImage");
        const link = element.querySelector("#homeAnnouncementLink");
        const placeholder = element.querySelector("#homeAnnouncementPlaceholder");
        if (image && link && placeholder && imageUrl) {
          if (image.getAttribute("src") !== imageUrl) image.setAttribute("src", imageUrl);
          link.hidden = false;
          placeholder.hidden = true;
        }
      }
    } else if (edit?.type === "link" && element.matches("a.footer-fb-btn")) {
      const linkUrl = String(edit.value || "");
      if (linkUrl) element.href = linkUrl;
    } else if (edit?.type === "text" && element.textContent !== String(edit.value ?? "")) {
      element.textContent = String(edit.value ?? "");
    }
  });
}

document.addEventListener("DOMContentLoaded", applyHomeInlineEdits);
if (document.documentElement && typeof MutationObserver !== "undefined") {
  const homeInlineEditObserver = new MutationObserver(() => applyHomeInlineEdits());
  homeInlineEditObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
}



const defaultNewsData = [

  {

    tag: "ข่าวป้องกันปราบปราม",

    title: "สายตรวจ สภ.กระสัง ออกตรวจตราพื้นที่เข้มงวดเพื่อป้องกันเหตุอาชญากรรมในชุมชน",

    description: "เจ้าหน้าที่สายตรวจและชุดปฏิบัติการพิเศษเพิ่มความถี่การตรวจตราจุดเสี่ยง ชุมชน และย่านเศรษฐกิจ เพื่อสร้างความอุ่นใจแก่ประชาชน",

    date: "4 พ.ย. 2568",

    imageClass: "news-1"

  },

  {

    tag: "ข่าวอำนวยการ",

    title: "การประชุมขับเคลื่อนนโยบายและการบริหารจัดการภายในสถานีตำรวจภูธรกระสัง",

    description: "งานอำนวยการจัดประชุมติดตามผลการดำเนินงาน ยกระดับการบริการประชาชน และขับเคลื่อนโครงการประเมินคุณธรรมและความโปร่งใส (ITA)",

    date: "3 พ.ย. 2568",

    imageClass: "news-2"

  },

  {

    tag: "ข่าวจราจร",

    title: "งานจราจร สภ.กระสัง กวดขันวินัยจราจรและอำนวยความสะดวกช่วงเวลาเร่งด่วน",

    description: "เจ้าหน้าที่ตำรวจจราจรปฏิบัติหน้าที่อำนวยความสะดวกหน้าสถานศึกษา ทางแยกหลัก และรณรงค์สวมหมวกนิรภัย 100% เพื่อลดอุบัติเหตุ",

    date: "2 พ.ย. 2568",

    imageClass: "news-4"

  },

  {

    tag: "ข่าวสืบสวน",

    title: "ชุดสืบสวน สภ.กระสัง สืบสวนขยายผลปราบปรามเครือข่ายยาเสพติดและคดีทรัพย์",

    description: "การปฏิบัติการเชิงรุกของชุดสืบสวนในการรวบรวมพยานหลักฐาน ตรวจสอบกล้องวงจรปิด และติดตามจับกุมผู้กระทำผิดอย่างมีประสิทธิภาพ",

    date: "1 พ.ย. 2568",

    imageClass: "news-3"

  },

  {

    tag: "ข่าวสอบสวน",

    title: "งานสอบสวน สภ.กระสัง พัฒนาระบบอำนวยความยุติธรรมและบริการรับแจ้งความประชาชน",

    description: "พนักงานสอบสวนพร้อมให้คำปรึกษาทางกฎหมาย รับเรื่องร้องทุกข์ และเร่งรัดสำนวนคดีด้วยความเป็นธรรม รวดเร็ว และโปร่งใส",

    date: "30 ต.ค. 2568",

    imageClass: "news-5"

  }

];



const NEWS_STORAGE_KEY = "krasang_news_data";

const SERVICES_STORAGE_KEY = "krasang_services_data";

const STATION_STORAGE_KEY = "krasang_station_data";
const FOOTER_STORAGE_KEY = "krasang_footer_data";

const defaultFooterData = {
  stationName: "สถานีตำรวจภูธรกระสัง",
  stationNameEn: "KRASANG POLICE STATION",
  emergency: "🚨 โทร 191",
  desc: "ตำรวจภูธรจังหวัดบุรีรัมย์ · ตำรวจภูธรภาค 3\nมุ่งมั่นพิทักษ์สันติราษฎร์ ป้องกันและปราบปรามอาชญากรรม อำนวยความยุติธรรม โปร่งใส เพื่อความสงบสุขและปลอดภัยของประชาชน",
  address: "เลขที่ 211 หมู่ 9 ตำบลกระสัง อำเภอกระสัง จังหวัดบุรีรัมย์ 31160",
  phone: "044-691-111, 044-691-318",
  fax: "044-691-112",
  email: "krasang.police@royalthaipolice.go.th",
  fbName: "สถานีตำรวจภูธรกระสัง",
  fbUrl: "https://www.facebook.com/krasangpolice",
  hoursEmergency: "24 ชั่วโมง",
  hoursAdmin: "จันทร์-ศุกร์ 08.30 - 16.30 น."
};

const DOCUMENT_STORAGE_KEY = "krasang_document_data";

const PAGE_CONTENT_STORAGE_KEY = "krasang_page_content_data";
const COMMANDERS_STORAGE_KEY = "krasang_commanders_data";


const defaultCommanderData = [
  {
    name: "พ.ต.อ.ยรรยง ทองใบใหญ่",
    nameEn: "Pol.Col. Yanyong Tongbaiyai",
    position: "ผู้กำกับการสถานีตำรวจภูธรกระสัง",
    positionEn: "Superintendent of Krasang Police Station",
    phone: "08-8059-8880",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    status: "หัวหน้าสถานี"
  },
  {
    name: "พ.ต.ท. ... ...",
    nameEn: "",
    position: "รองผู้กำกับการ (ป้องกันปราบปราม)",
    positionEn: "Deputy Superintendent (Prevention and Suppression)",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
    status: ""
  },
  {
    name: "พ.ต.ท. ... ...",
    nameEn: "",
    position: "รองผู้กำกับการ (สืบสวน)",
    positionEn: "Deputy Superintendent (Investigation)",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
    status: ""
  },
  {
    name: "พ.ต.ท. ... ...",
    nameEn: "",
    position: "รองผู้กำกับการ (สอบสวน)",
    positionEn: "Deputy Superintendent (Inquiry)",
    image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=500&q=80",
    status: ""
  }
];

function getCommanderRank(person) {
  const position = String(person?.position || "");
  if (/รอง\s*(?:ผู้กำกับ|ผกก)/.test(position)) return 1;
  if (/(?:ผู้กำกับ|ผกก)/.test(position)) return 0;
  if (/สารวัตร|สว\.?/.test(position)) return 2;
  return 3;
}

function sortCommanderData(commanders) {
  return commanders
    .map((person, index) => ({ person, index }))
    .sort((a, b) => getCommanderRank(a.person) - getCommanderRank(b.person) || a.index - b.index)
    .map(({ person }) => person);
}


const defaultServiceData = [

  { title: "แจ้งความออนไลน์", detail: "เข้าถึงได้ 24 ชั่วโมง", status: "เปิด" },

  { title: "แจ้งเอกสารหาย", detail: "รับเรื่องทุกรูปแบบ", status: "เปิด" },

  { title: "หนังสือรับรองความประพฤติ", detail: "กำลังตรวจสอบ", status: "ตรวจสอบ" },

  { title: "ร้องเรียน/ร้องทุกข์", detail: "รับเรื่องจากชุมชน", status: "เปิด" }

];



const defaultStationData = {

  stationName: "สถานีตำรวจภูธรกระสัง",

  stationNameEn: "KRASANG POLICE STATION",

  phone: "0XX-XXX-XXXX",

  hotline: "191",

  heroText: "ตำรวจกระสังพร้อมดูแล เคียงข้างคุณ 24 ชั่วโมง",

  mission: "มุ่งมั่นพิทักษ์สันติราษฎร์ ป้องกันและปราบปรามอาชญากรรม อำนวยความยุติธรรม โปร่งใส เป็นธรรมตามหลักธรรมาภิบาล เพื่อความปลอดภัยของประชาชนในพื้นที่อำเภอกระสังและผู้มาเยือนทุกท่าน",

  logoUrl: "",

  stationImageUrl: "",

  announcementImageUrl: "",

  announcementLink: ""

};



const defaultDocumentData = {

  emergency: "191",

  stationPhone: "0XX-XXX-XXXX",

  stationName: "สถานีตำรวจภูธรกระสัง",

  heroText: "กระสังเมืองปลอดภัย - ตำรวจกระสังพร้อมดูแล เคียงข้างคุณ 24 ชั่วโมง",

  mission: "มุ่งมั่นพิทักษ์สันติราษฎร์ ป้องกันและปราบปรามอาชญากรรม อำนวยความยุติธรรม โปร่งใส เป็นธรรมตามหลักธรรมาภิบาล เพื่อความปลอดภัยของประชาชนในพื้นที่อำเภอกระสังและผู้มาเยือนทุกท่าน",

  mainMenu: "เกี่ยวกับ สภ.: ประวัติความเป็นมา, วิสัยทัศน์ พันธกิจ, โครงสร้างองค์กร\nบริการประชาชน: แจ้งความออนไลน์, แจ้งเอกสารหาย, หนังสือรับรองความประพฤติ, ร้องเรียน/ร้องทุกข์, คู่มือการให้บริการประชาชน, ชำระค่าปรับออนไลน์\nประเมิน ITA: OIT, แบบวัดการรับรู้ IIT, แบบวัดการรับรู้ EIT\nข้อมูลหน่วยงาน: สถิติคดี, ข้อมูลงบประมาณ, ข้อมูลบุคลากร, ทำเนียบผู้บังคับบัญชา\nข่าวสาร: ข่าวป้องกันปราบปราม, ข่าวอำนวยการ, ข่าวจราจร, ข่าวสืบสวน, ข่าวสอบสวน\nผลการปฏิบัติ: ผลการปฏิบัติงานประจำเดือน, รายงานประจำปี\nติดต่อเรา: ที่ตั้ง, เบอร์โทร, แผนที่",

  menuMigrationVersion: 2,

  services: "แจ้งความออนไลน์, แจ้งเอกสารหาย, หนังสือรับรองความประพฤติ, ร้องเรียน/ร้องทุกข์"

};



const defaultMenuFallbacks = {

  "เกี่ยวกับ สภ.": ["ประวัติความเป็นมา", "วิสัยทัศน์ พันธกิจ", "โครงสร้างองค์กร"],

  "บริการประชาชน": ["แจ้งความออนไลน์", "แจ้งเอกสารหาย", "หนังสือรับรองความประพฤติ", "ร้องเรียน/ร้องทุกข์", "คู่มือการให้บริการประชาชน", "ชำระค่าปรับออนไลน์"],

  "ประเมิน ITA": ["OIT", "แบบวัดการรับรู้ IIT", "แบบวัดการรับรู้ EIT"],

  "ข้อมูลหน่วยงาน": ["สถิติคดี", "ข้อมูลงบประมาณ", "ข้อมูลบุคลากร", "ทำเนียบผู้บังคับบัญชา"],

  "ข่าวสาร": ["ข่าวป้องกันปราบปราม", "ข่าวอำนวยการ", "ข่าวจราจร", "ข่าวสืบสวน", "ข่าวสอบสวน"],

  "ผลการปฏิบัติ": ["ผลการปฏิบัติงานประจำเดือน", "รายงานประจำปี"],

  "ติดต่อเรา": ["ที่ตั้ง", "เบอร์โทร", "แผนที่"]

};



function parseMainMenuMap(sourceText = "") {

  const result = {};

  String(sourceText)

    .split(/\n+/)

    .filter(Boolean)

    .forEach((line) => {

      const separatorIndex = line.indexOf(":");

      if (separatorIndex === -1) return;

      const label = line.slice(0, separatorIndex).trim();

      const values = line.slice(separatorIndex + 1).trim();

      result[label] = values;

    });

  return result;

}



function buildMainMenuText(menuMap) {

  return Object.entries(menuMap)

    .filter(([, value]) => typeof value === "string" && value.trim())

    .map(([label, value]) => `${label}: ${value}`)

    .join("\n");

}



const menuPageMap = {

  "เกี่ยวกับ สภ.": "about.html",

  "บริการประชาชน": "services.html",

  "ประเมิน ITA": "ita.html",

  "ข้อมูลหน่วยงาน": "organization.html",

  "ข่าวสาร": "news.html",

  "ผลการปฏิบัติ": "performance.html",

  "ติดต่อเรา": "contact.html"

};



const subMenuItemMap = {

  // เกี่ยวกับ สภ.

  "ประวัติความเป็นมา": "about-history.html",

  "วิสัยทัศน์ พันธกิจ": "about-vision.html",

  "โครงสร้างองค์กร": "about-structure.html",

  "ทำเนียบผู้บังคับบัญชา": "commanders.html",



  // บริการประชาชน

  "แจ้งความออนไลน์": "service-online-report.html",

  "แจ้งเอกสารหาย": "service-lost-document.html",

  "หนังสือรับรองความประพฤติ": "service-conduct-certificate.html",

  "ร้องเรียน/ร้องทุกข์": "service-complaint.html",

  "คู่มือการให้บริการประชาชน": "service-guide.html",

  "ชำระค่าปรับออนไลน์": "service-fine-payment.html",

  "ขอใช้เสียง": "service-permits.html",

  "ขออนุญาตบินโดรน": "service-permits.html",



  // ประเมิน ITA

  "OIT": "ita-oit.html",

  "แบบวัดการรับรู้ IIT": "ita-iit.html",

  "แบบวัดการรับรู้ EIT": "ita-eit.html",



  // ข้อมูลหน่วยงาน

  "สถิติคดี": "organization-crime-stats.html",

  "ข้อมูลงบประมาณ": "organization-budget.html",

  "ข้อมูลบุคลากร": "organization-personnel.html",



  // ข่าวสาร (5 ข่าวหลัก)

  "ข่าวป้องกันปราบปราม": "news-crime-prevention.html",

  "ข่าวอำนวยการ": "news-administration.html",

  "ข่าวจราจร": "news-traffic.html",

  "ข่าวสืบสวน": "news-investigation.html",

  "ข่าวสอบสวน": "news-inquiry.html",

  "ป้องกันปราบปราม": "news-crime-prevention.html",

  "อำนวยการ": "news-administration.html",

  "จราจร": "news-traffic.html",

  "สืบสวน": "news-investigation.html",

  "สอบสวน": "news-inquiry.html",

  "ข่าวประชาสัมพันธ์": "news.html",



  // ผลการปฏิบัติ

  "ผลการปฏิบัติงานประจำเดือน": "performance-monthly.html",

  "รายงานประจำปี": "performance-annual.html",



  // ติดต่อเรา

  "ที่ตั้ง": "contact.html#info",

  "เบอร์โทร": "contact.html#info",

  "แผนที่": "contact.html#map"

};



function getCommanderData() {
  try {
    const saved = storage.getItem(COMMANDERS_STORAGE_KEY, JSON.stringify(defaultCommanderData));
    const parsed = JSON.parse(saved);

    if (Array.isArray(parsed) && parsed.length) {
      return sortCommanderData(parsed.map((person, index) => {
        const position = String(person.position || "");
        const fallback = defaultCommanderData.find((item) => item.position === position) || defaultCommanderData[index] || {};
        const savedName = String(person.name || "");
        const isPlaceholderName = !savedName || savedName.includes("...");
        return {
          name: isPlaceholderName && fallback.name ? fallback.name : savedName,
          nameEn: String(person.nameEn ?? (isPlaceholderName ? fallback.nameEn : "") ?? ""),
          position,
          positionEn: String(person.positionEn ?? fallback.positionEn ?? ""),
          phone: String(person.phone ?? fallback.phone ?? ""),
          image: String(person.image || ""),
          status: String(person.status || "")
        };
      }));
    }
  } catch (error) {
    console.warn("Unable to parse commander data", error);
  }

  return sortCommanderData(defaultCommanderData.map((person) => ({ ...person })));
}


function saveCommanderData(commanders) {
  const normalized = Array.isArray(commanders)
    ? commanders
        .filter((person) => person && (person.name || person.nameEn || person.position || person.positionEn || person.phone || person.image || person.status))
        .map((person) => ({
          name: String(person.name || ""),
          nameEn: String(person.nameEn || ""),
          position: String(person.position || ""),
          positionEn: String(person.positionEn || ""),
          phone: String(person.phone || ""),
          image: String(person.image || ""),
          status: String(person.status || "")
        }))
    : [];

  if (!normalized.length) {
    storage.setItem(COMMANDERS_STORAGE_KEY, JSON.stringify(defaultCommanderData.map((person) => ({ ...person }))));
    return;
  }

  storage.setItem(COMMANDERS_STORAGE_KEY, JSON.stringify(sortCommanderData(normalized)));
}


function renderCommanderCards() {
  const commandersList = document.getElementById("commandersList");

  if (!commandersList) return;

  const commanders = getCommanderData();
  const leaderIndex = commanders.findIndex((person) => getCommanderRank(person) === 0);
  const featuredLeaderIndex = leaderIndex >= 0 ? leaderIndex : (commanders.length ? 0 : -1);
  const leader = featuredLeaderIndex >= 0 ? commanders[featuredLeaderIndex] : null;
  const deputies = commanders.filter((person, index) => index !== featuredLeaderIndex && getCommanderRank(person) === 1);
  const otherCommanders = commanders.filter((person, index) => index !== featuredLeaderIndex && getCommanderRank(person) !== 1);

  const makeCommanderCard = (person, cardClass = "") => {
    const name = person.name || "พ.ต.อ. ... ...";
    const nameEn = person.nameEn ? `<div class="commander-name-en">${escapeHtml(person.nameEn)}</div>` : "";
    const position = person.position || "ผู้บังคับบัญชา";
    const positionEn = person.positionEn ? `<div class="commander-position-en">${escapeHtml(person.positionEn)}</div>` : "";
    const phone = person.phone ? `<a class="commander-phone" href="tel:${escapeHtml(person.phone.replace(/[^+\d]/g, ""))}">☎ ${escapeHtml(person.phone)}</a>` : "";
    const status = person.status ? `<span class="status-chip status-approved" style="margin-top:12px;">${escapeHtml(person.status)}</span>` : "";
    const image = person.image || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80";

    return `
      <div class="commander-card ${cardClass}">
        <img class="commander-avatar" src="${escapeHtml(image)}" alt="${escapeHtml(position)}" loading="lazy" />
        <div class="commander-name">${escapeHtml(name)}</div>
        ${nameEn}
        <div class="commander-position">${escapeHtml(position)}</div>
        ${positionEn}
        ${phone}
        ${status}
      </div>
    `;
  };

  commandersList.innerHTML = `
    <div class="commander-featured-wrap">${leader ? makeCommanderCard(leader, "commander-card-featured") : ""}</div>
    ${deputies.length ? `<div class="commander-rank-grid commander-deputy-grid">${deputies.map((person) => makeCommanderCard(person)).join("")}</div>` : ""}
    ${otherCommanders.length ? `<div class="commander-rank-grid commander-other-grid">${otherCommanders.map((person) => makeCommanderCard(person)).join("")}</div>` : ""}
  `;
}


function renderCommanderEditorList() {
  const list = document.getElementById("commandersEditorList");

  if (!list) return;

  const commanders = getCommanderData();

  list.innerHTML = commanders.map((person, index) => {
    const imageValue = person.image || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80";

    return `
      <div class="commanders-editor-row" data-index="${index}" style="padding:16px;border:1px solid rgba(13,59,102,0.12);border-radius:14px;background:#f9fbff;display:grid;gap:12px;">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;">
          <label style="display:grid;gap:6px;">
            <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">ชื่อ</span>
            <input type="text" data-field="name" value="${escapeHtml(person.name || "")}" style="min-height:40px;" />
          </label>
          <label style="display:grid;gap:6px;">
            <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">ชื่อภาษาอังกฤษ</span>
            <input type="text" data-field="nameEn" value="${escapeHtml(person.nameEn || "")}" style="min-height:40px;" placeholder="English name" />
          </label>
          <label style="display:grid;gap:6px;">
            <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">ตำแหน่ง</span>
            <input type="text" data-field="position" value="${escapeHtml(person.position || "")}" style="min-height:40px;" />
          </label>
          <label style="display:grid;gap:6px;">
            <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">ตำแหน่งภาษาอังกฤษ</span>
            <input type="text" data-field="positionEn" value="${escapeHtml(person.positionEn || "")}" style="min-height:40px;" placeholder="English position" />
          </label>
          <label style="display:grid;gap:6px;grid-column:1 / -1;">
            <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">รูปภาพ</span>
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
              <img src="${escapeHtml(imageValue)}" alt="Preview" style="width:74px;height:74px;border-radius:50%;object-fit:cover;border:2px solid rgba(13,59,102,0.12);background:#fff;" />
              <div style="display:grid;gap:8px;flex:1;min-width:220px;">
                <input type="url" data-field="image" value="${escapeHtml(person.image || "")}" style="min-height:40px;" placeholder="https://..." />
                <input type="file" accept="image/*" class="commander-image-upload" data-index="${index}" style="font-size:0.75rem;" />
              </div>
            </div>
          </label>
          <label style="display:grid;gap:6px;">
            <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">สถานะ</span>
            <input type="text" data-field="status" value="${escapeHtml(person.status || "")}" style="min-height:40px;" placeholder="หัวหน้าสถานี" />
          </label>
          <label style="display:grid;gap:6px;">
            <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">เบอร์โทรศัพท์ (ถ้ามี)</span>
            <input type="tel" data-field="phone" value="${escapeHtml(person.phone || "")}" style="min-height:40px;" placeholder="08-8059-8880" />
          </label>
        </div>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-light small commander-remove-btn" data-index="${index}" style="min-height:32px;">ลบ</button>
        </div>
      </div>
    `;
  }).join("");

  list.querySelectorAll(".commander-remove-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index || 0);
      const current = getCommanderData();
      current.splice(index, 1);
      saveCommanderData(current);
      renderCommanderCards();
      renderCommanderEditorList();
    });
  });

  list.querySelectorAll(".commander-image-upload").forEach((input) => {
    input.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];

      if (!file) return;

      const reader = new FileReader();

      reader.onload = () => {
        const index = Number(input.dataset.index || 0);
        const current = getCommanderData();

        if (!current[index]) return;

        current[index].image = String(reader.result || "");
        saveCommanderData(current);
        renderCommanderCards();
        renderCommanderEditorList();
      };

      reader.readAsDataURL(file);
    });
  });
}


function renderMainNavigation() {

  const navList = document.getElementById("mainNavigation");

  if (!navList) return;



  const documentData = getDocumentData();

  const menuMap = parseMainMenuMap(documentData.mainMenu);

  const orderedLabels = [

    "เกี่ยวกับ สภ.",

    "บริการประชาชน",

    "ประเมิน ITA",

    "ข้อมูลหน่วยงาน",

    "ข่าวสาร",

    "ผลการปฏิบัติ",

    "ติดต่อเรา"

  ];



  // Detect current active page

  const currentPath = window.location.pathname.split("/").pop() || "index.html";



  navList.innerHTML = `
    <li class="nav-item nav-home ${currentPath === "index.html" ? "active-nav" : ""}">
      <a href="index.html">หน้าแรก</a>
    </li>
  ` + orderedLabels

    .map((label) => {

      const rawValues = menuMap[label] || "";

      const values = String(rawValues)

        .split(",")

        .map((item) => item.trim())

        .filter(Boolean);

      const menuItems = values.length ? values : defaultMenuFallbacks[label] || [];
      const isItaMenu = label === "\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19 ITA";
      const displayLabel = isItaMenu ? "\u0e21\u0e32\u0e15\u0e23\u0e10\u0e32\u0e19 ITA" : label;
      const displayMenuItems = isItaMenu ? ["ITA 2569"] : menuItems;



      const mainHref = menuPageMap[label] || "#";

      const isCurrentActive = currentPath === mainHref;



      const dropdownHtml = displayMenuItems

        .map((item) => {

          const subHref = item === "ITA 2569" ? "ita-2569.html" : (subMenuItemMap[item] || (mainHref + '#' + encodeURIComponent(item)));

          return `<li><a href="${subHref}">${escapeHtml(item)}</a></li>`;

        })

        .join("");



      return `

        <li class="nav-item has-menu ${isCurrentActive ? 'active-nav' : ''} ${isItaMenu ? 'ita-nav' : ''}">

          <a href="${mainHref}">${escapeHtml(displayLabel)}</a>

          <ul class="dropdown">${dropdownHtml}</ul>

        </li>

      `;

    })

    .join("");

}



function escapeHtml(value = "") {

  return String(value)

    .replace(/&/g, "&amp;")

    .replace(/</g, "&lt;")

    .replace(/>/g, "&gt;")

    .replace(/\"/g, "&quot;")

    .replace(/'/g, "&#039;");

}



function getNewsData() {

  try {

    const cached = JSON.parse(storage.getItem(NEWS_STORAGE_KEY, "null"));

    if (Array.isArray(cached) && cached.length) {

      const hasFiveCategories = cached.some((item) =>

        item.tag && (

          item.tag.includes("ป้องกันปราบปราม") ||

          item.tag.includes("อำนวยการ") ||

          item.tag.includes("จราจร") ||

          item.tag.includes("สืบสวน") ||

          item.tag.includes("สอบสวน")

        )

      );

      if (hasFiveCategories) {

        return cached;

      }

      // Auto-migrate cached news to the 5 core categories

      saveNewsData(defaultNewsData);

      return defaultNewsData;

    }

  } catch (error) {

    console.warn("Failed to read news data from localStorage", error);

  }



  return defaultNewsData;

}



function saveNewsData(data) {

  storage.setItem(NEWS_STORAGE_KEY, JSON.stringify(data));

  renderAdminDashboardStats();

}



function getServiceData() {

  try {

    const cached = JSON.parse(storage.getItem(SERVICES_STORAGE_KEY, "null"));

    if (Array.isArray(cached) && cached.length) {

      return cached;

    }

  } catch (error) {

    console.warn("Failed to read service data from localStorage", error);

  }



  return defaultServiceData;

}



function saveServiceData(data) {

  storage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(data));

}



function getServiceMeta(title = "", index = 0) {

  const t = String(title || "").trim();

  if (t.includes("แจ้งความ") || t.includes("ออนไลน์")) return { emoji: "🚨", iconClass: "icon-report" };

  if (t.includes("เอกสาร") || t.includes("หาย")) return { emoji: "🪪", iconClass: "icon-lost" };

  if (t.includes("ความประพฤติ") || t.includes("ประวัติ") || t.includes("รับรอง")) return { emoji: "📜", iconClass: "icon-cert" };

  if (t.includes("ร้องเรียน") || t.includes("ร้องทุกข์") || t.includes("เบาะแส")) return { emoji: "⚖️", iconClass: "icon-complaint" };

  if (t.includes("เสียง")) return { emoji: "🔊", iconClass: "icon-sound" };

  if (t.includes("โดรน")) return { emoji: "🚁", iconClass: "icon-drone" };



  const defaultList = [

    { emoji: "🚨", iconClass: "icon-report" },

    { emoji: "🪪", iconClass: "icon-lost" },

    { emoji: "📜", iconClass: "icon-cert" },

    { emoji: "⚖️", iconClass: "icon-complaint" }

  ];

  return defaultList[index % defaultList.length];

}

function getServiceIconSvg(iconClass) {
  const icons = {
    "icon-report": '<path d="M8 3h7l4 4v14H8z"/><path d="M15 3v5h5M12 12h3M12 16h5"/><path d="M5 7H4v14h11"/>',
    "icon-lost": '<path d="M8 3h7l4 4v14H8z"/><path d="M15 3v5h5M11 12h5M11 16h5"/><path d="M5 7H4v14h11"/>',
    "icon-cert": '<path d="M8 3h7l4 4v11H8z"/><path d="M15 3v5h5M11 12h5M11 15h3"/><circle cx="16" cy="18" r="3"/><path d="m14.5 20.5-.5 2 2-1 2 1-.5-2"/>',
    "icon-complaint": '<path d="M4 5h16v12H9l-5 4z"/><path d="M8 9h8M8 13h5"/>',
    "icon-sound": '<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16 9a5 5 0 0 1 0 6M18 6a9 9 0 0 1 0 12"/>',
    "icon-drone": '<path d="M12 9v6M9 12h6M4 6l5 4M20 6l-5 4M4 18l5-4M20 18l-5-4"/><circle cx="4" cy="6" r="2"/><circle cx="20" cy="6" r="2"/><circle cx="4" cy="18" r="2"/><circle cx="20" cy="18" r="2"/><circle cx="12" cy="12" r="3"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[iconClass] || icons["icon-report"]}</svg>`;
}



function renderServices() {

  const services = getServiceData();

  const adminContainer = document.querySelector(".task-list");

  const publicContainer = document.querySelector(".service-grid");



  const serviceLinks = {

    "แจ้งความออนไลน์": "service-online-report.html",

    "แจ้งเอกสารหาย": "service-lost-document.html",

    "หนังสือรับรองความประพฤติ": "service-conduct-certificate.html",

    "ร้องเรียน/ร้องทุกข์": "service-complaint.html",

    "ขอใช้เสียง": "service-permits.html",

    "ขออนุญาตบินโดรน": "service-permits.html"

  };



  if (adminContainer) {

    adminContainer.innerHTML = services

      .map((service, index) => {

        const meta = getServiceMeta(service.title, index);

        return `

          <div class="task-item">

            <div>

              <strong>${meta.emoji} ${escapeHtml(service.title || "รายการใหม่")}</strong>

              <small>${escapeHtml(service.detail || "")}</small>

            </div>

            <span class="pill ${service.status === "เปิด" ? "success" : "neutral"}">${escapeHtml(service.status || "เปิด")}</span>

          </div>

        `;

      })

      .join("");

  }



  if (publicContainer) {

    publicContainer.innerHTML = services

      .slice(0, 4)

      .map((service, index) => {

        const meta = getServiceMeta(service.title, index);

        const link = serviceLinks[service.title] || "services.html";

        return `

          <a href="${link}" class="service-card-link" title="คลิกเพื่อดูบริการ ${escapeHtml(service.title)}">

            <article class="service-card">

              <div class="icon ${meta.iconClass}">${getServiceIconSvg(meta.iconClass)}</div>

              <h4>${escapeHtml(service.title || "บริการประชาชน")}</h4>

              <p>${escapeHtml(service.detail || "")}</p>

              <span class="service-link-label">เข้าสู่บริการ &rarr;</span>

            </article>

          </a>

        `;

      })

      .join("");

  }

}





function compressImageFile(file, maxWidth = 1200, maxHeight = 800, quality = 0.82) {

  return new Promise((resolve) => {

    const reader = new FileReader();

    reader.onload = (e) => {

      const img = new Image();

      img.onload = () => {

        let width = img.width;

        let height = img.height;

        if (width > maxWidth || height > maxHeight) {

          const ratio = Math.min(maxWidth / width, maxHeight / height);

          width = Math.round(width * ratio);

          height = Math.round(height * ratio);

        }

        const canvas = document.createElement("canvas");

        canvas.width = width;

        canvas.height = height;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL("image/jpeg", quality));

      };

      img.onerror = () => resolve(String(e.target.result || ""));

      img.src = String(e.target.result || "");

    };

    reader.onerror = () => resolve("");

    reader.readAsDataURL(file);

  });

}



function applyStationBranding(source) {

  const data = source || getStationData();



  // 1. Apply logo across all brand-mark elements

  const logoUrl = data.logoUrl || "";

  document.querySelectorAll(".brand-mark").forEach((el) => {

    if (logoUrl) {

      el.classList.add("has-custom-logo");

      el.innerHTML = `<img src="${escapeHtml(logoUrl)}" alt="โลโก้ สภ.กระสัง" />`;

    } else {

      el.classList.remove("has-custom-logo");

      el.innerHTML = "สภ.";

    }

  });



  // 2. Apply Station hero image

  const stationImageUrl = data.stationImageUrl || "";

  const heroEl = document.querySelector(".hero");

  if (heroEl) {

    if (stationImageUrl) {

      heroEl.style.backgroundImage = `url('${stationImageUrl}')`;

    } else {

      heroEl.style.backgroundImage = "";

    }

  }



  // Update page-banner on inner pages

  document.querySelectorAll(".page-banner").forEach((banner) => {

    if (stationImageUrl) {

      banner.style.backgroundImage = `url('${stationImageUrl}')`;

    }

  });



  // Update admin-hero on staff.html

  const adminHero = document.querySelector(".admin-hero");

  if (adminHero && stationImageUrl) {

    adminHero.style.backgroundImage = `url('${stationImageUrl}')`;

  }



  // Update preview boxes if on staff.html

  updateStationPreviews(data);

}



function updateStationPreviews(data) {

  const stationData = data || getStationData();

  const logoBox = document.getElementById("stationLogoPreview");

  const modalLogoBox = document.getElementById("modalLogoPreview");

  const logoUrl = stationData.logoUrl || "";



  [logoBox, modalLogoBox].forEach((box) => {

    if (box) {

      if (logoUrl) {

        box.classList.add("has-custom-image");

        box.innerHTML = `<img src="${escapeHtml(logoUrl)}" alt="โลโก้ สภ.กระสัง" style="width:100%;height:100%;object-fit:contain;" />`;

      } else {

        box.classList.remove("has-custom-image");

        box.innerHTML = `<span class="logo-preview-placeholder">สภ.</span>`;

      }

    }

  });



  const bannerBox = document.getElementById("stationImagePreview");

  const modalBannerBox = document.getElementById("modalImagePreview");

  const bannerUrl = stationData.stationImageUrl || "";



  [bannerBox, modalBannerBox].forEach((box) => {

    if (box) {

      if (bannerUrl) {

        box.classList.add("has-custom-image");

        box.style.backgroundImage = `url('${bannerUrl}')`;

        box.innerHTML = "";

      } else {

        box.classList.remove("has-custom-image");

        box.style.backgroundImage = "";

        box.innerHTML = `<span class="banner-preview-placeholder">ภาพหน้าสถานี</span>`;

      }

    }

  });



  const modalLogoUrlInput = document.getElementById("modalLogoUrlInput");

  if (modalLogoUrlInput && modalLogoUrlInput.value !== logoUrl) {

    modalLogoUrlInput.value = logoUrl;

  }



  const modalImageUrlInput = document.getElementById("modalStationImageUrlInput");

  if (modalImageUrlInput && modalImageUrlInput.value !== bannerUrl) {

    modalImageUrlInput.value = bannerUrl;

  }

  const announcementUrl = stationData.announcementImageUrl || "";
  ["stationAnnouncementPreview", "modalAnnouncementPreview"].forEach((id) => {
    const box = document.getElementById(id);
    if (box) box.innerHTML = announcementUrl ? `<img src="${escapeHtml(announcementUrl)}" alt="ตัวอย่างภาพประชาสัมพันธ์" />` : "ภาพประชาสัมพันธ์";
  });
  const announcementUrlInput = document.getElementById("modalAnnouncementUrlInput");
  const announcementLinkInput = document.getElementById("modalAnnouncementLinkInput");
  if (announcementUrlInput && announcementUrlInput.value !== announcementUrl) announcementUrlInput.value = announcementUrl;
  if (announcementLinkInput && announcementLinkInput.value !== (stationData.announcementLink || "")) announcementLinkInput.value = stationData.announcementLink || "";
  const announcementImage = document.getElementById("homeAnnouncementImage");
  const announcementAnchor = document.getElementById("homeAnnouncementLink");
  const announcementPlaceholder = document.getElementById("homeAnnouncementPlaceholder");
  if (announcementImage && announcementAnchor && announcementPlaceholder) {
    if (announcementUrl) {
      announcementImage.src = announcementUrl;
      announcementAnchor.hidden = false;
      announcementPlaceholder.hidden = true;
      if (stationData.announcementLink) {
        announcementAnchor.href = stationData.announcementLink;
        announcementAnchor.classList.add("is-linked");
        announcementAnchor.removeAttribute("aria-disabled");
        announcementAnchor.tabIndex = 0;
      } else {
        announcementAnchor.removeAttribute("href");
        announcementAnchor.classList.remove("is-linked");
        announcementAnchor.setAttribute("aria-disabled", "true");
        announcementAnchor.tabIndex = -1;
      }
    } else {
      announcementAnchor.hidden = true;
      announcementPlaceholder.hidden = false;
    }
  }
  const dashboardAnnouncementUrl = document.getElementById("dashboardAnnouncementImageUrlInput");
  const dashboardAnnouncementLink = document.getElementById("dashboardAnnouncementLinkInput");
  if (dashboardAnnouncementUrl) dashboardAnnouncementUrl.value = announcementUrl;
  if (dashboardAnnouncementLink) dashboardAnnouncementLink.value = stationData.announcementLink || "";

}



function getStationData() {

  try {

    const cached = JSON.parse(storage.getItem(STATION_STORAGE_KEY, "null"));

    if (cached && typeof cached === "object") {

      return { ...defaultStationData, ...cached };

    }

  } catch (error) {

    console.warn("Failed to read station data from localStorage", error);

  }



  return { ...defaultStationData };

}



function saveStationData(data) {

  storage.setItem(STATION_STORAGE_KEY, JSON.stringify(data));

}



function getDocumentData() {

  try {

    const cached = JSON.parse(storage.getItem(DOCUMENT_STORAGE_KEY, "null"));

    if (cached && typeof cached === "object") {

      const merged = { ...defaultDocumentData, ...cached };

      // Auto-migrate old news submenu if it still has old division categories

      if (merged.mainMenu) {

        const lines = String(merged.mainMenu).split("\n");

        let modified = false;

        const targetNewsLine = "ข่าวสาร: ข่าวป้องกันปราบปราม, ข่าวอำนวยการ, ข่าวจราจร, ข่าวสืบสวน, ข่าวสอบสวน";

        const updatedLines = lines.map((line) => {

          if (line.trim().startsWith("ข่าวสาร:")) {

            if (line.trim() !== targetNewsLine) {

              modified = true;

              return targetNewsLine;

            }

          }

          return line;

        });

        if (modified) {

          merged.mainMenu = updatedLines.join("\n");

          saveDocumentData(merged);

        }

        const servicesLineIndex = merged.mainMenu.split("\n").findIndex((line) => line.trim().startsWith("บริการประชาชน:"));
        if (servicesLineIndex >= 0) {
          const menuLines = merged.mainMenu.split("\n");
          if (!menuLines[servicesLineIndex].includes("คู่มือการให้บริการประชาชน")) {
            menuLines[servicesLineIndex] = `${menuLines[servicesLineIndex]}, คู่มือการให้บริการประชาชน`;
            merged.mainMenu = menuLines.join("\n");
            saveDocumentData(merged);
          }
        }

      }

      if (merged.mainMenu) {
        const menuMap = parseMainMenuMap(merged.mainMenu);
        const servicesLabel = Object.keys(menuPageMap).find((label) => menuPageMap[label] === "services.html");
        const finePaymentItem = Object.keys(subMenuItemMap).find((item) => subMenuItemMap[item] === "service-fine-payment.html");
        if (servicesLabel && finePaymentItem) {
          const serviceItems = String(menuMap[servicesLabel] || "").split(",").map((item) => item.trim()).filter(Boolean);
          if (!serviceItems.includes(finePaymentItem)) {
            menuMap[servicesLabel] = [...serviceItems, finePaymentItem].join(", ");
            merged.mainMenu = buildMainMenuText(menuMap);
            saveDocumentData(merged);
          }
        }

        const aboutLabel = Object.keys(menuPageMap).find((label) => menuPageMap[label] === "about.html");
        const organizationLabel = Object.keys(menuPageMap).find((label) => menuPageMap[label] === "organization.html");
        const commandersItem = Object.keys(subMenuItemMap).find((item) => subMenuItemMap[item] === "commanders.html");

        if (aboutLabel && organizationLabel && commandersItem) {
          const aboutItems = String(menuMap[aboutLabel] || "").split(",").map((item) => item.trim()).filter(Boolean);
          const organizationItems = String(menuMap[organizationLabel] || "").split(",").map((item) => item.trim()).filter(Boolean);
          const wasInAbout = aboutItems.includes(commandersItem);
          const missingFromOrganization = !organizationItems.includes(commandersItem);

          if (wasInAbout || missingFromOrganization) {
            menuMap[aboutLabel] = aboutItems.filter((item) => item !== commandersItem).join(", ");
            menuMap[organizationLabel] = [...organizationItems, ...(missingFromOrganization ? [commandersItem] : [])].join(", ");
            merged.mainMenu = buildMainMenuText(menuMap);
            saveDocumentData(merged);
          }
        }

        if (Number(cached.menuMigrationVersion || 0) < 2) {
          const organizationLabel = Object.keys(menuPageMap).find((label) => menuPageMap[label] === "organization.html");
          const defaultOrganizationItems = organizationLabel ? (defaultMenuFallbacks[organizationLabel] || []) : [];

          if (organizationLabel && defaultOrganizationItems.length) {
            const organizationItems = String(menuMap[organizationLabel] || "").split(",").map((item) => item.trim()).filter(Boolean);
            menuMap[organizationLabel] = [...defaultOrganizationItems.filter((item) => !organizationItems.includes(item)), ...organizationItems].join(", ");
            merged.mainMenu = buildMainMenuText(menuMap);
          }

          merged.menuMigrationVersion = 2;
          saveDocumentData(merged);
        }
      }

      return merged;

    }

  } catch (error) {

    console.warn("Failed to read document data from localStorage", error);

  }



  return { ...defaultDocumentData };

}



function saveDocumentData(data) {

  storage.setItem(DOCUMENT_STORAGE_KEY, JSON.stringify(data));

}



const pageContentMetadata = {

  about: {

    label: "เกี่ยวกับ สภ.",

    file: "about.html",

    titleSelector: ".page-title",

    descriptionSelector: ".page-desc",

    sections: [

      { id: "history", label: "ประวัติความเป็นมา" },

      { id: "vision", label: "วิสัยทัศน์ / พันธกิจ" },

      { id: "structure", label: "โครงสร้างองค์กร" },


    ]

  },

  services: {

    label: "บริการประชาชน",

    file: "services.html",

    titleSelector: ".page-title",

    descriptionSelector: ".page-desc",

    sections: [

      { id: "online-report", label: "แจ้งความออนไลน์" },

      { id: "lost-document", label: "แจ้งเอกสารหาย" },

      { id: "conduct-certificate", label: "หนังสือรับรองความประพฤติ" },

      { id: "complaint", label: "ร้องเรียน / ร้องทุกข์" },

      { id: "permits", label: "อนุญาตใช้เสียง / โดรน" },

      { id: "fine-payment", label: "ชำระค่าปรับออนไลน์" },

      { id: "service-guide", label: "คู่มือการให้บริการประชาชน" }

    ]

  },

  organization: {

    label: "ข้อมูลหน่วยงาน",

    file: "organization.html",

    titleSelector: ".page-title",

    descriptionSelector: ".page-desc",

    sections: [

      { id: "crime-stats", label: "สถิติคดี" },

      { id: "budget", label: "ข้อมูลงบประมาณ" },

      { id: "personnel", label: "ข้อมูลบุคลากร" }

    ]

  },

  performance: {

    label: "ผลการปฏิบัติ",

    file: "performance.html",

    titleSelector: ".page-title",

    descriptionSelector: ".page-desc",

    sections: [

      { id: "monthly", label: "ผลการปฏิบัติงานประจำเดือน" },

      { id: "annual", label: "รายงานประจำปี" },

      { id: "projects", label: "โครงการเด่น" }

    ]

  },

  contact: {

    label: "ติดต่อเรา",

    file: "contact.html",

    titleSelector: ".page-title",

    descriptionSelector: ".page-desc",

    sections: [

      { id: "info", label: "ข้อมูลติดต่อ" },

      { id: "map", label: "แผนที่" },

      { id: "emergency", label: "เบอร์ฉุกเฉิน" }

    ]

  },

  news: {

    label: "ข่าวสาร",

    file: "news.html",

    titleSelector: ".page-title",

    descriptionSelector: ".page-desc",

    sections: []

  }

};



function getPageContentData() {

  try {

    const cached = JSON.parse(storage.getItem(PAGE_CONTENT_STORAGE_KEY, "{}"));

    return cached && typeof cached === "object" ? cached : {};

  } catch (error) {

    console.warn("Failed to read page content data from localStorage", error);

    return {};

  }

}



function savePageContentData(data) {

  storage.setItem(PAGE_CONTENT_STORAGE_KEY, JSON.stringify(data));

}



function normalizeSectionOverride(value) {

  if (typeof value === "string") {

    return { title: "", body: value };

  }

  if (value && typeof value === "object") {

    return {

      title: String(value.title || ""),

      body: String(value.body || ""),

      stats: value.stats && typeof value.stats === "object" ? value.stats : null

    };

  }

  return { title: "", body: "" };

}


function getMarkupTextLines(markup = "") {

  const withBreaks = String(markup)
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<\/(?:p|div|li|h[1-6]|span|strong|small|em|a|label|td|th)\s*>/gi, "\n");

  const holder = document.createElement("div");

  holder.innerHTML = withBreaks;

  return (holder.textContent || "").split(/\r?\n+/).map((line) => line.trim()).filter(Boolean);

}


function replaceFirstMarkupText(markup, oldText, newText) {

  if (!oldText || oldText === newText) return markup;

  const escapedOld = escapeHtml(oldText);

  const escapedNew = escapeHtml(newText);

  const textIndex = markup.indexOf(escapedOld);

  if (textIndex >= 0) return `${markup.slice(0, textIndex)}${escapedNew}${markup.slice(textIndex + escapedOld.length)}`;

  const holder = document.createElement("div");

  holder.innerHTML = markup;

  const walker = document.createTreeWalker(holder, NodeFilter.SHOW_TEXT);

  let node;

  while ((node = walker.nextNode())) {

    const index = node.nodeValue.indexOf(oldText);

    if (index >= 0) {

      node.nodeValue = `${node.nodeValue.slice(0, index)}${newText}${node.nodeValue.slice(index + oldText.length)}`;

      return holder.innerHTML;

    }

  }

  return markup;

}


function mergeEditedTextIntoMarkup(templateHtml, sourceText, editedText) {

  const sourceLines = String(sourceText || "").split(/\r?\n+/).map((line) => line.trim()).filter(Boolean);

  const editedLines = String(editedText || "").split(/\r?\n+/).map((line) => line.trim()).filter(Boolean);

  const rows = sourceLines.length + 1;

  const cols = editedLines.length + 1;

  const lcs = Array.from({ length: rows }, () => Array(cols).fill(0));

  for (let i = sourceLines.length - 1; i >= 0; i -= 1) {

    for (let j = editedLines.length - 1; j >= 0; j -= 1) {

      lcs[i][j] = sourceLines[i] === editedLines[j]
        ? 1 + lcs[i + 1][j + 1]
        : Math.max(lcs[i + 1][j], lcs[i][j + 1]);

    }

  }

  const edits = [];

  const additions = [];

  let i = 0;

  let j = 0;

  while (i < sourceLines.length || j < editedLines.length) {

    if (i < sourceLines.length && j < editedLines.length && sourceLines[i] === editedLines[j]) {

      i += 1;

      j += 1;

    } else if (i < sourceLines.length && j < editedLines.length && lcs[i + 1][j] === lcs[i][j + 1]) {

      edits.push([sourceLines[i], editedLines[j]]);

      i += 1;

      j += 1;

    } else if (j < editedLines.length && (i >= sourceLines.length || lcs[i][j + 1] > lcs[i + 1][j])) {

      additions.push(editedLines[j]);

      j += 1;

    } else if (i < sourceLines.length) {

      edits.push([sourceLines[i], ""]);

      i += 1;

    }

  }

  let result = String(templateHtml || "");

  edits.forEach(([oldText, newText]) => {

    result = replaceFirstMarkupText(result, oldText, newText);

  });

  if (additions.length) {

    result += additions.map((line) => `<p>${escapeHtml(line)}</p>`).join("");

  }

  return result;

}


function markupStructureScore(markup = "") {

  const holder = document.createElement("div");

  holder.innerHTML = String(markup || "");

  return holder.querySelectorAll("[class], [style], table, ul, ol, figure, img, iframe").length;

}


function restoreLostMarkup(templateHtml, editedHtml) {

  const templateScore = markupStructureScore(templateHtml);

  const editedScore = markupStructureScore(editedHtml);

  if (templateScore < 2 || editedScore >= templateScore * 0.45) return editedHtml;

  return mergeEditedTextIntoMarkup(templateHtml, getMarkupTextLines(templateHtml).join("\n"), getMarkupTextLines(editedHtml).join("\n"));

}


function readCrimeStats(bodyHtml = "") {
  const defaults = {
    violent: 0,
    propertyTotal: 14,
    propertyArrested: 12,
    drugTotal: 28,
    drugProsecuted: 28,
    trafficCurrent: 8,
    trafficPrevious: null
  };
  const holder = document.createElement("div");
  holder.innerHTML = bodyHtml;
  const text = (holder.textContent || "").replace(/\s+/g, " ");
  const segment = (label, nextLabels) => {
    const start = text.indexOf(label);
    if (start < 0) return "";
    const rest = text.slice(start + label.length);
    const ends = nextLabels.map((next) => rest.indexOf(next)).filter((index) => index >= 0);
    return rest.slice(0, ends.length ? Math.min(...ends) : rest.length);
  };
  const count = (value, fallback = null) => {
    const parsed = String(value || "").match(/\d[\d,]*/);
    return parsed ? Number(parsed[0].replace(/,/g, "")) : fallback;
  };
  const violentText = segment("คดีอุกฉกรรจ์และสะเทือนขวัญ", ["คดีเกี่ยวกับทรัพย์", "คดียาเสพติด", "อุบัติเหตุจราจร"]);
  const propertyText = segment("คดีเกี่ยวกับทรัพย์", ["คดียาเสพติด", "อุบัติเหตุจราจร"]);
  const drugText = segment("คดียาเสพติด", ["อุบัติเหตุจราจร"]);
  const trafficText = segment("อุบัติเหตุจราจร", []);
  const firstCaseCount = (value, fallback) => count(value.match(/\d[\d,]*\s*คดี/)?.[0], fallback);

  defaults.violent = firstCaseCount(violentText, defaults.violent);
  defaults.propertyTotal = firstCaseCount(propertyText, defaults.propertyTotal);
  defaults.propertyArrested = count(propertyText.match(/จับกุม(?:ได้)?\s*\d[\d,]*\s*คดี/)?.[0], defaults.propertyArrested);
  defaults.drugTotal = firstCaseCount(drugText, defaults.drugTotal);
  defaults.drugProsecuted = count(drugText.match(/(?:จับกุม|ดำเนินคดี)(?:ได้)?\s*\d[\d,]*\s*(?:คดี|ราย)/)?.[0], /100%/.test(drugText) ? defaults.drugTotal : defaults.drugProsecuted);
  defaults.trafficCurrent = count(trafficText.match(/\d[\d,]*\s*ครั้ง/)?.[0], defaults.trafficCurrent);
  defaults.trafficPrevious = count(trafficText.match(/จาก(?:ปีก่อน|ปีที่แล้ว)\s*\d[\d,]*\s*ครั้ง/)?.[0], defaults.trafficPrevious);
  return defaults;
}


function normalizeCrimeStats(stats, bodyHtml = "") {
  const fallback = readCrimeStats(bodyHtml);
  const toCount = (key) => {
    const value = stats?.[key];
    const hasValue = stats && Object.prototype.hasOwnProperty.call(stats, key);
    if (!hasValue) return fallback[key];
    if (key === "trafficPrevious" && (value === "" || value === null || value === undefined)) return null;
    if (value === "" || value === null || value === undefined) return fallback[key];
    const parsed = Number(value);
    return Number.isFinite(parsed) ? Math.max(0, Math.floor(parsed)) : fallback[key];
  };
  return {
    violent: toCount("violent"),
    propertyTotal: toCount("propertyTotal"),
    propertyArrested: toCount("propertyArrested"),
    drugTotal: toCount("drugTotal"),
    drugProsecuted: toCount("drugProsecuted"),
    trafficCurrent: toCount("trafficCurrent"),
    trafficPrevious: toCount("trafficPrevious")
  };
}


function formatCrimePercent(numerator, denominator) {
  if (!(denominator > 0)) return "0";
  return ((numerator / denominator) * 100).toFixed(1).replace(/\.0$/, "");
}


function renderCrimeStatsMarkup(statsInput, bodyHtml = "") {
  const stats = normalizeCrimeStats(statsInput, bodyHtml);
  const trafficChange = stats.trafficPrevious > 0
    ? stats.trafficPrevious - stats.trafficCurrent
    : null;
  const trafficMessage = trafficChange === null
    ? "ยังไม่มีข้อมูลปีก่อนสำหรับเปรียบเทียบ"
    : trafficChange > 0
      ? `ลดลง ${formatCrimePercent(trafficChange, stats.trafficPrevious)}% จากปีก่อน`
      : trafficChange < 0
        ? `เพิ่มขึ้น ${formatCrimePercent(Math.abs(trafficChange), stats.trafficPrevious)}% จากปีก่อน`
        : "เท่ากับปีก่อน";
  return `<div class="crime-stats-grid">
    <article class="crime-stat-card crime-stat-calm"><span>คดีอุกฉกรรจ์และสะเทือนขวัญ</span><strong>${stats.violent} <small>คดี</small></strong><em>สงบเรียบร้อย</em></article>
    <article class="crime-stat-card crime-stat-property"><span>คดีเกี่ยวกับทรัพย์</span><strong>${stats.propertyTotal} <small>คดี</small></strong><em>จับกุมได้ ${stats.propertyArrested} คดี (${formatCrimePercent(stats.propertyArrested, stats.propertyTotal)}%)</em></article>
    <article class="crime-stat-card crime-stat-drug"><span>คดียาเสพติด</span><strong>${stats.drugTotal} <small>คดี</small></strong><em>ดำเนินคดี ${stats.drugProsecuted} คดี (${formatCrimePercent(stats.drugProsecuted, stats.drugTotal)}%)</em></article>
    <article class="crime-stat-card crime-stat-traffic"><span>อุบัติเหตุจราจร</span><strong>${stats.trafficCurrent} <small>ครั้ง</small></strong><em>${escapeHtml(trafficMessage)}</em></article>
  </div>`;
}



async function fetchPageContentTemplate(pageKey) {

  const meta = pageContentMetadata[pageKey];

  if (!meta) return { pageTitle: "", pageDescription: "", sections: {} };



  try {

    const response = await fetch(meta.file, { cache: "no-store" });

    const html = await response.text();

    const parser = new DOMParser();

    const doc = parser.parseFromString(html, "text/html");

    const result = {

      pageTitle: doc.querySelector(meta.titleSelector)?.textContent?.trim() || "",

      pageDescription: doc.querySelector(meta.descriptionSelector)?.textContent?.trim() || "",

      sections: {}

    };



    meta.sections.forEach(({ id }) => {

      const section = doc.querySelector(`section#${id}`);

      if (!section) return;

      const titleNode = section.querySelector(".content-box-title");

      const title = titleNode ? titleNode.textContent.trim() : "";

      const bodyNode = section.querySelector(".content-box-body") || section;

      const body = bodyNode ? bodyNode.innerHTML.replace(titleNode ? titleNode.outerHTML : "", "") : "";

      result.sections[id] = { title, body };

    });



    return result;

  } catch (error) {

    console.warn(`Unable to fetch page template for ${pageKey}`, error);

    return { pageTitle: "", pageDescription: "", sections: {} };

  }

}



function renderOrganizationCrimeStats(pageData = {}) {
  const section = document.querySelector('#crime-stats[data-page-content-section="crime-stats"]');
  const cards = section?.querySelector(".crime-stats-grid");
  if (!cards) return;
  const config = normalizeSectionOverride(pageData.sections?.["crime-stats"]);
  const bodyHtml = config.body || cards.outerHTML;
  const stats = config.stats || readCrimeStats(bodyHtml);
  cards.outerHTML = renderCrimeStatsMarkup(stats, bodyHtml);
}


function applyPageContentOverrides() {

  const pageKey = document.body.dataset.page;

  const pageData = getPageContentData()[pageKey];

  if (!pageKey) return;

  if (!pageData) {
    if (pageKey === "organization") renderOrganizationCrimeStats({});
    return;
  }



  const titleEl = document.querySelector(".page-title");

  if (titleEl && pageData.pageTitle) {

    titleEl.textContent = pageData.pageTitle;

  }



  const descriptionEl = document.querySelector(".page-desc");

  if (descriptionEl && pageData.pageDescription) {

    descriptionEl.textContent = pageData.pageDescription;

  }



  Object.entries(pageData.sections || {}).forEach(([sectionId, sectionConfig]) => {

    const section = document.querySelector(`section[data-page-content-section="${sectionId}"]`);

    if (!section) return;



    const override = normalizeSectionOverride(sectionConfig);

    const sectionIcon = section.querySelector(".icon-badge")?.textContent.trim() || "";
    let titleText = (override.title || section.querySelector(".content-box-title")?.textContent.trim() || "").trim();
    while (sectionIcon && titleText.startsWith(sectionIcon)) titleText = titleText.slice(sectionIcon.length).trim();

    const defaultSection = section.cloneNode(true);
    defaultSection.querySelector(".content-box-title")?.remove();
    let bodyHtml = sectionId === "crime-stats" && override.stats
      ? renderCrimeStatsMarkup(override.stats, override.body || defaultSection.innerHTML)
      : (override.body || defaultSection.innerHTML);

    if (override.body && !(sectionId === "crime-stats" && override.stats)) {
      const plainText = (html) => {
        const holder = document.createElement("div");
        holder.innerHTML = html;
        return (holder.textContent || "").replace(/\s+/g, "");
      };
      if (plainText(override.body) === plainText(defaultSection.innerHTML)) bodyHtml = defaultSection.innerHTML;
    }

    if (override.body && sectionId !== "crime-stats") {
      bodyHtml = restoreLostMarkup(defaultSection.innerHTML, bodyHtml);
    }

    if (sectionId === "crime-stats" && bodyHtml && !bodyHtml.includes("crime-stat-card")) {
      const textSource = document.createElement("div");
      textSource.innerHTML = bodyHtml
        .replace(/<br\s*\/?\s*>/gi, "\n")
        .replace(/<\/(?:p|div|li|h[1-6])\s*>/gi, "\n");
      const lines = (textSource.textContent || "").split(/\r?\n+/).map((line) => line.trim()).filter(Boolean);
      const groups = [];
      const isCrimeLabel = (line) => /^(?:คดี|อุบัติเหตุ)/.test(line);
      for (let i = 0; i < lines.length; i += 1) {
        if (!isCrimeLabel(lines[i])) continue;
        const nextLabel = lines.findIndex((line, index) => index > i && isCrimeLabel(line));
        const end = nextLabel === -1 ? lines.length : nextLabel;
        const details = lines.slice(i + 1, end);
        groups.push({ label: lines[i], value: details[0] || "", status: details.slice(1).join(" ") });
        i = end - 1;
      }
      if (groups.length < 2) {
        groups.length = 0;
        const flattened = (textSource.textContent || "").replace(/\s+/g, " ").trim();
        const labels = [...flattened.matchAll(/คดีอุกฉกรรจ์และสะเทือนขวัญ|คดีเกี่ยวกับทรัพย์|คดียาเสพติด|อุบัติเหตุจราจร/g)];
        labels.forEach((match, index) => {
          const start = match.index + match[0].length;
          const end = labels[index + 1]?.index ?? flattened.length;
          const detail = flattened.slice(start, end).trim();
          const value = detail.match(/^\d[\d,]*\s*(?:คดี|ครั้ง)/)?.[0] || "";
          groups.push({ label: match[0], value, status: detail.slice(value.length).trim() });
        });
      }
      if (groups.length >= 2) {
        const variants = ["crime-stat-calm", "crime-stat-property", "crime-stat-drug", "crime-stat-traffic"];
        bodyHtml = `<div class="crime-stats-grid">${groups.map((group, index) => `
          <article class="crime-stat-card ${variants[index % variants.length]}">
            <span>${escapeHtml(group.label)}</span>
            <strong>${escapeHtml(group.value)}</strong>
            ${group.status ? `<em>${escapeHtml(group.status)}</em>` : ""}
          </article>`).join("")}</div>`;
      }

    }



    const headingHtml = `

      <h2 class="content-box-title">

        <span class="icon-badge">${section.querySelector(".icon-badge")?.textContent || "•"}</span>

        <span>${escapeHtml(titleText)}</span>

      </h2>

    `;



    section.innerHTML = `${headingHtml}<div class="content-box-body">${bodyHtml || ""}</div>`;

  });

  if (pageKey === "organization") renderOrganizationCrimeStats(pageData);

}



function getNewsTagClass(tag = "") {

  if (tag.includes("ป้องกันปราบปราม")) return "tag-suppression";

  if (tag.includes("อำนวยการ")) return "tag-admin";

  if (tag.includes("จราจร")) return "tag-traffic";

  if (tag.includes("สืบสวน")) return "tag-detective";

  if (tag.includes("สอบสวน")) return "tag-inquiry";

  if (tag.includes("ประชาสัมพันธ์")) return "tag-pr";

  if (tag.includes("กิจกรรม")) return "tag-activity";

  if (tag.includes("จับกุม")) return "tag-arrest";

  return "tag-general";
}



function renderNewsCards() {

  const newsData = getNewsData();



  document.querySelectorAll(".news-grid").forEach((container) => {

    const previewEditingNews = document.body.dataset.page === "news" && document.body.classList.contains("admin-preview-edit-mode");

    container.innerHTML = newsData

      .map((item, newsIndex) => {

        const imageStyle = item.image ? `background-image: url('${item.image}')` : "";

        const tag = item.tag || "ประชาสัมพันธ์";

        const tagClass = getNewsTagClass(tag);

        return `

          <article class="news-card" data-category="${escapeHtml(tag)}">

            <div class="news-image ${item.imageClass || "news-1"}" style="${imageStyle}"></div>

            <div class="news-body">

              <div class="news-card-meta">

                <span class="news-tag ${tagClass}">${escapeHtml(tag)}</span>

                <span class="news-date">${escapeHtml(item.date || "ล่าสุด")}</span>

              </div>

              <h4>${escapeHtml(item.title || "หัวข้อข่าว")}</h4>

              <p>${escapeHtml(item.description || "")}</p>

              <div class="news-card-footer">

                <a href="news.html?article=${newsIndex}" class="news-read-more">อ่านต่อ <span>&rarr;</span></a>
                ${previewEditingNews ? `<div class="news-admin-card-actions"><button type="button" class="btn btn-secondary small" data-admin-news-action="edit" data-news-index="${newsIndex}">แก้ไข</button><button type="button" class="btn btn-danger small" data-admin-news-action="delete" data-news-index="${newsIndex}">ลบ</button></div>` : ""}

              </div>

            </div>

          </article>

        `;

      })

      .join("");

    if (previewEditingNews) {
      container.insertAdjacentHTML("afterbegin", `<div class="news-admin-toolbar"><strong>จัดการข่าว</strong><button type="button" class="btn btn-primary small" data-admin-news-action="create">✍️ โพสต์ข่าว</button></div>`);
    }

    const categoryFilter = String(document.body.dataset.newsCategory || "").trim();
    if (categoryFilter) {
      container.querySelectorAll(".news-card").forEach((card) => {
        const tag = card.dataset.category || "";
        card.style.display = tag.includes(categoryFilter) || categoryFilter.includes(tag) ? "" : "none";
      });
    }
  });



  document.querySelectorAll(".news-stack").forEach((container) => {

    const stackItems = document.body.dataset.page === "staff" ? newsData : newsData.slice(0, 5);
    container.innerHTML = stackItems

      .map(

        (item, newsIndex) => `

          <div class="news-item ${item.image ? "news-item-with-image" : ""}">

            ${item.image ? `<div class="news-item-thumb" style="background-image: url('${item.image}')"></div>` : ""}

            <div class="news-item-copy">

              <span class="tag ${getNewsTagClass(item.tag || "")}">${escapeHtml(item.tag || "ข่าวสาร")}</span>

              <strong>${escapeHtml(item.title || "หัวข้อข่าว")}</strong>

              ${item.date ? `<small>${escapeHtml(item.date)}</small>` : ""}

            </div>

            ${document.body.dataset.page === "staff" ? `<div class="news-item-actions"><button class="btn btn-secondary small news-edit-button" type="button" data-edit-news-index="${newsIndex}">แก้ไข</button><button class="btn btn-danger small news-delete-button" type="button" data-delete-news-index="${newsIndex}">ลบ</button></div>` : ""}

          </div>

        `

      )

      .join("");

  });



  // Re-apply home news filter if active

  if (typeof applyCurrentHomeNewsFilter === "function") {

    applyCurrentHomeNewsFilter();

  }

}



function renderNewsArticle() {
  const articleIndex = new URLSearchParams(window.location.search).get("article");
  if (articleIndex === null) return;

  const item = getNewsData()[Number(articleIndex)];
  const grid = document.querySelector(".news-grid");
  if (!grid || !item) return;

  document.body.classList.add("is-news-article");
  const tag = item.tag || "ประชาสัมพันธ์";
  const imageStyle = item.image ? `background-image: url('${item.image}')` : "";
  const paragraphs = String(item.content || item.description || "")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");

  grid.innerHTML = `
    <article class="news-article-page">
      <a class="news-article-back" href="news.html">&larr; กลับไปหน้าข่าว</a>
      <h1>${escapeHtml(item.title || "ข่าวประชาสัมพันธ์")}</h1>
      <div class="news-article-meta">
        <span class="news-article-author">ตราสัญลักษณ์ สภ.กระสัง</span>
        <span>By ${escapeHtml(item.author || "Admin")}</span><span aria-hidden="true">&bull;</span>
        <time>${escapeHtml(item.date || "ล่าสุด")}</time><span aria-hidden="true">&bull;</span>
        <span>${escapeHtml(tag)}</span>
      </div>
      <div class="news-article-image ${item.imageClass || "news-1"}" style="${imageStyle}" role="img" aria-label="ภาพประกอบข่าว"></div>
      <div class="news-article-content">${paragraphs}</div>
    </article>
  `;
}


function applyCurrentHomeNewsFilter() {

  const activePill = document.querySelector(".news-filter-pill.active");

  if (!activePill) return;

  const filter = activePill.dataset.homeFilter || "all";

  const cards = document.querySelectorAll("#news .news-card");

  cards.forEach((card) => {

    const cat = card.dataset.category || "";

    if (filter === "all" || cat.includes(filter) || filter.includes(cat)) {

      card.style.display = "";

    } else {

      card.style.display = "none";

    }

  });

}



function initHomeNewsFilter() {

  const pills = document.querySelectorAll(".news-filter-pill");

  if (!pills.length) return;



  pills.forEach((pill) => {

    pill.addEventListener("click", () => {

      pills.forEach((p) => p.classList.remove("active"));

      pill.classList.add("active");

      applyCurrentHomeNewsFilter();

    });

  });



  const urlParams = new URLSearchParams(window.location.search);

  const tagParam = urlParams.get("tag");

  if (tagParam) {

    const targetPill = Array.from(pills).find(

      (p) => p.dataset.homeFilter === tagParam || tagParam.includes(p.dataset.homeFilter) || p.dataset.homeFilter.includes(tagParam)

    );

    if (targetPill) {

      targetPill.click();

      const newsSection = document.getElementById("news");

      if (newsSection) {

        setTimeout(() => newsSection.scrollIntoView({ behavior: "smooth" }), 150);

      }

    }

  }

}



const defaultReportData = [

  {

    key: "sound",

    label: "การขอใช้เสียง",

    icon: "📣",

    type: "type-sound",

    entries: [

      { title: "ขอใช้เสียงงานเทศกาลชุมชน", place: "ลานกีฬาตำบลกระสัง", date: "25 พฤศจิกายน 2568", time: "18:00-21:00 น.", status: "รออนุมัติ" },

      { title: "ขอใช้เสียงประกอบการแสดงดนตรี", place: "ศาลาอเนกประสงค์เทศบาลกระสัง", date: "30 พฤศจิกายน 2568", time: "19:00-22:00 น.", status: "รอพิจารณา" }

    ]

  },

  {

    key: "drone",

    label: "การขออนุญาตบินโดรน",

    icon: "🚁",

    type: "type-drone",

    entries: [

      { title: "บินโดรนสำรวจพื้นที่อำเภอ", place: "ทุ่งนาหลังวัดพระธาตุ", date: "27 พฤศจิกายน 2568", time: "09:00-11:00 น.", status: "อนุมัติแล้ว" },

      { title: "บินโดรนถ่ายภาพกิจกรรมชุมชน", place: "ลานกิจกรรมหน้าอาคารศาลา", date: "2 ธันวาคม 2568", time: "08:30-10:30 น.", status: "รอตรวจสอบ" }

    ]

  },

  {

    key: "missing",

    label: "ประกาศติดตามหาคนหาย",

    icon: "🧭",

    type: "type-missing",

    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80",

    entries: [

      { title: "ติดตามบุคคลสูญหาย", place: "บ้านเลขที่ 45 หมู่ 3 ตำบลกระสัง", date: "22 พฤศจิกายน 2568", time: "06:30 น.", status: "กำลังติดตาม" },

      { title: "ค้นหาผู้ป่วยหลุดจากบ้าน", place: "ถนนสันทราย-กระสัง", date: "24 พฤศจิกายน 2568", time: "15:45 น.", status: "ติดตามต่อ" }

    ]

  },

  {

    key: "lost",

    label: "ประกาศหาของหาย",

    icon: "🧳",

    type: "type-lost",

    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",

    entries: [

      { title: "กระเป๋าสตางค์หายบริเวณตลาด", place: "ตลาดสดเทศบาลกระสัง", date: "20 พฤศจิกายน 2568", time: "12:15 น.", status: "รอผู้แจ้ง" },

      { title: "โทรศัพท์มือถือหาย", place: "หน้าโรงพยาบาลชุมชน", date: "23 พฤศจิกายน 2568", time: "17:40 น.", status: "อยู่ระหว่างตรวจสอบ" }

    ]

  }

];



const REPORT_STORAGE_KEY = "krasang_report_data";

const reportStatuses = ["รออนุมัติ", "รอพิจารณา", "อนุมัติแล้ว", "รอตรวจสอบ", "กำลังติดตาม", "ติดตามต่อ", "อยู่ระหว่างตรวจสอบ", "รอผู้แจ้ง"];



function getReportData() {

  try {

    const cached = JSON.parse(storage.getItem(REPORT_STORAGE_KEY, "null"));

    if (Array.isArray(cached) && cached.length) {

      return defaultReportData.map((fallback) => {

        const item = cached.find((entry) => entry.key === fallback.key) || {};

        let entries = Array.isArray(item.entries) && item.entries.length ? item.entries : fallback.entries;

        

        entries = entries.map((entry, idx) => {

          const fallbackEntry = (fallback.entries && fallback.entries[idx]) || (fallback.entries && fallback.entries[0]) || {};

          const isPlaceEmpty = !entry.place || entry.place === "-";

          const isDateEmpty = !entry.date || entry.date === "-";

          const isTitleDefault = !entry.title || entry.title === fallback.label;

          

          if (isPlaceEmpty && isDateEmpty && isTitleDefault && fallbackEntry.title) {

            return { ...fallbackEntry };

          }

          return entry;

        });



        const safeIcon = (!item.icon || item.icon === "\ufffd" || item.icon === "") ? fallback.icon : item.icon;

        return {

          ...fallback,

          ...item,

          icon: safeIcon,

          entries

        };

      });

    }

  } catch (error) {

    console.warn("Failed to read report data from localStorage", error);

  }



  return defaultReportData;

}



function saveReportData(data) {

  storage.setItem(REPORT_STORAGE_KEY, JSON.stringify(data));

  renderAdminDashboardStats();

}


function parseThaiNewsDate(value) {

  if (!value) return null;

  const directDate = new Date(value);

  if (!Number.isNaN(directDate.getTime())) return directDate;

  const match = String(value).trim().match(/^(\d{1,2})\s+([^\s]+)\s+(\d{4})$/u);

  if (!match) return null;

  const monthAliases = [
    ["ม.ค.", "มกราคม"], ["ก.พ.", "กุมภาพันธ์"], ["มี.ค.", "มีนาคม"], ["เม.ย.", "เมษายน"],
    ["พ.ค.", "พฤษภาคม"], ["มิ.ย.", "มิถุนายน"], ["ก.ค.", "กรกฎาคม"], ["ส.ค.", "สิงหาคม"],
    ["ก.ย.", "กันยายน"], ["ต.ค.", "ตุลาคม"], ["พ.ย.", "พฤศจิกายน"], ["ธ.ค.", "ธันวาคม"]
  ];

  const monthToken = match[2];
  const monthIndex = monthAliases.findIndex((aliases) => aliases.some((alias) => monthToken === alias || monthToken === alias.replace(/\.$/, "")));

  if (monthIndex < 0) return null;

  let year = Number(match[3]);

  if (year > 2400) year -= 543;

  const parsed = new Date(year, monthIndex, Number(match[1]));

  return Number.isNaN(parsed.getTime()) ? null : parsed;

}


function renderAdminDashboardStats() {

  const statNodes = document.querySelectorAll("[data-admin-stat]");

  if (!statNodes.length) return;

  const entries = getReportData().flatMap((category) => category.entries || []);

  const completedStatuses = [reportStatuses[2], "เสร็จสิ้น", "เสร็จสิ้นแล้ว"];

  const pendingStatuses = [reportStatuses[0], reportStatuses[1], reportStatuses[3]];

  const completed = entries.filter((entry) => completedStatuses.includes(String(entry.status || "").trim())).length;

  const pending = entries.filter((entry) => pendingStatuses.includes(String(entry.status || "").trim())).length;

  const now = new Date();

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

  const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29);

  const newsCount = getNewsData().filter((item) => {
    const publishedAt = parseThaiNewsDate(item.publishedAt || item.date);

    return publishedAt && publishedAt >= cutoff && publishedAt < today;

  }).length;

  const percentage = entries.length ? ((completed / entries.length) * 100).toFixed(1) : "0.0";

  const values = {
    total: String(entries.length),
    completed: String(completed),
    "completion-rate": `${percentage}%`,
    pending: String(pending).padStart(2, "0"),
    news: String(newsCount)
  };

  statNodes.forEach((node) => {
    const value = values[node.dataset.adminStat];

    if (value !== undefined) node.textContent = value;

  });

}



function createEmptyReportRow(key = "sound") {

  return {

    key,

    title: "",

    place: "",

    date: "",

    time: "",

    status: "รออนุมัติ",
    image: ""

  };

}



function buildReportOptions(selectedKey) {

  return defaultReportData

    .map(

      (item) => `

        <option value="${item.key}" ${selectedKey === item.key ? "selected" : ""}>${item.label}</option>

      `

    )

    .join("");

}



function renderReportRows(rows) {

  const container = document.getElementById("reportEntriesContainer");

  if (!container) return;



  const keyLabels = {

    sound: "📣 การขอใช้เสียง",

    drone: "🚁 การขออนุญาตบินโดรน",

    missing: "🧭 ประกาศติดตามหาคนหาย",

    lost: "🧳 ประกาศหาของหาย"

  };



  container.innerHTML = rows

    .map(

      (row, index) => {

        const itemTitle = row.title || keyLabels[row.key] || `รายการที่ ${index + 1}`;

        return `

      <div class="report-row report-row-card" data-index="${index}">

        <div class="report-row-head">

          <div class="report-row-badge">

            <span class="report-row-num">#${index + 1}</span>

            <span class="report-row-name">${escapeHtml(itemTitle)}</span>

          </div>

          <button type="button" class="remove-report-btn" data-remove-index="${index}">

            <span>ลบรายการ</span>

          </button>

        </div>



        <div class="report-row-fields">

          <div class="field-item col-key">

            <label>

              <span class="field-label">หมวดหมู่</span>

              <select data-field="key">

                ${buildReportOptions(row.key)}

              </select>

            </label>

          </div>



          <div class="field-item col-title">

            <label>

              <span class="field-label">เรื่อง / รายละเอียด</span>

              <input data-field="title" value="${(row.title || "").replace(/"/g, '&quot;')}" placeholder="เช่น ขอใช้เสียงงานเทศกาลชุมชน" />

            </label>

          </div>



          <div class="field-item col-status">

            <label>

              <span class="field-label">สถานะ</span>

              <select data-field="status">

                ${reportStatuses

                  .map(

                    (status) => `

                      <option value="${status}" ${row.status === status ? "selected" : ""}>${status}</option>

                    `

                  )

                  .join("")}

              </select>

            </label>

          </div>



          <div class="field-item col-place">

            <label>

              <span class="field-label">สถานที่</span>

              <input data-field="place" value="${(row.place || "").replace(/"/g, '&quot;')}" placeholder="เช่น ลานกีฬาตำบลกระสัง" />

            </label>

          </div>



          <div class="field-item col-date">

            <label>

              <span class="field-label">วันที่</span>

              <input data-field="date" value="${(row.date || "").replace(/"/g, '&quot;')}" placeholder="เช่น 25 พฤศจิกายน 2568" />

            </label>

          </div>



          <div class="field-item col-time">

            <label>

              <span class="field-label">เวลา</span>

              <input data-field="time" value="${(row.time || "").replace(/"/g, '&quot;')}" placeholder="เช่น 18:00-21:00 น." />

            </label>

          </div>

          <div class="field-item col-image">

            <label>

              <span class="field-label">รูปภาพประกอบ (URL)</span>

              <input data-field="image" value="${(row.image || "").replace(/"/g, '&quot;')}" placeholder="วางลิงก์รูปภาพ หรือเว้นว่างได้" />

            </label>

          </div>

        </div>

      </div>

    `;

      }

    )

    .join("");

}



function readReportRows() {

  const rows = Array.from(document.querySelectorAll(".report-row"));

  return rows.map((row) => ({

    key: row.querySelector('[data-field="key"]').value,

    title: row.querySelector('[data-field="title"]').value.trim(),

    place: row.querySelector('[data-field="place"]').value.trim(),

    date: row.querySelector('[data-field="date"]').value.trim(),

    time: row.querySelector('[data-field="time"]').value.trim(),

    status: row.querySelector('[data-field="status"]').value.trim(),
    image: row.querySelector('[data-field="image"]')?.value.trim() || ""

  }));

}



function populateReportForm() {

  const existingRows = readReportRows();

  const rows = existingRows.length ? existingRows : [createEmptyReportRow()];

  renderReportRows(rows);

}



function getReportStatusChip(status = "รออนุมัติ") {

  let chipClass = "status-pending";

  if (status === "อนุมัติแล้ว") {

    chipClass = "status-approved";

  } else if (["กำลังติดตาม", "ติดตามต่อ"].includes(status)) {

    chipClass = "status-tracking";

  } else if (["อยู่ระหว่างตรวจสอบ", "รอผู้แจ้ง"].includes(status)) {

    chipClass = "status-review";

  } else if (["รออนุมัติ", "รอพิจารณา", "รอตรวจสอบ"].includes(status)) {

    chipClass = "status-pending";

  } else {

    chipClass = "status-neutral";

  }

  return `<span class="status-chip ${chipClass}"><span class="status-dot"></span> ${escapeHtml(status)}</span>`;

}



function renderReportCards() {

  const data = getReportData();



  const categoryBadges = {

    sound: "ขออนุญาต",

    drone: "ขออนุญาต",

    missing: "ประกาศด่วน",

    lost: "ทรัพย์สิน"

  };



  document.querySelectorAll("[data-report-list]").forEach((container) => {

    container.innerHTML = data

      .map((item) => {

        const isFeatureCard = item.key === "missing" || item.key === "lost";

        const entries = (item.entries || []).slice(0, 2);

        const badgeLabel = item.badge || categoryBadges[item.key] || "รายงาน";



        let entriesHtml = "";

        if (!entries.length) {

          entriesHtml = `<div class="report-empty-state">ไม่มีรายการค้างตรวจสอบ</div>`;

        } else {

          entriesHtml = entries

            .map((entry) => {

              const title = entry.title || item.label;

              const hasPlace = entry.place && entry.place !== "-";

              const placeText = hasPlace ? entry.place : "ไม่ระบุสถานที่";

              

              const hasDate = entry.date && entry.date !== "-";

              let dateTimeText = "";

              if (hasDate) {

                dateTimeText = entry.date;

                if (entry.time && entry.time !== "-") {

                  dateTimeText += ` · ${entry.time}`;

                }

              } else {

                dateTimeText = "วันเวลา: ตามประกาศ";

              }



              const statusChipHtml = getReportStatusChip(entry.status);



              if (isFeatureCard && (entry.image || item.image)) {

                const img = entry.image || item.image;

                return `

                  <div class="report-entry-item has-thumb">

                    <div class="entry-thumb-box" style="background-image: url('${img}')"></div>

                    <div class="entry-body-box">

                      <div class="entry-top">

                        <strong class="entry-title">${escapeHtml(title)}</strong>

                        ${statusChipHtml}

                      </div>

                      <div class="entry-meta">

                        <span class="meta-item ${!hasPlace ? 'text-muted' : ''}"><span class="meta-icon">⌖</span> ${escapeHtml(placeText)}</span>

                        <span class="meta-item ${!hasDate ? 'text-muted' : ''}"><span class="meta-icon">🕒</span> ${escapeHtml(dateTimeText)}</span>

                      </div>

                    </div>

                  </div>

                `;

              }



              return `

                <div class="report-entry-item">

                  <div class="entry-top">

                    <strong class="entry-title">${escapeHtml(title)}</strong>

                    ${statusChipHtml}

                  </div>

                  <div class="entry-meta">

                    <span class="meta-item ${!hasPlace ? 'text-muted' : ''}"><span class="meta-icon">⌖</span> ${escapeHtml(placeText)}</span>

                    <span class="meta-item ${!hasDate ? 'text-muted' : ''}"><span class="meta-icon">🕒</span> ${escapeHtml(dateTimeText)}</span>

                  </div>

                </div>

              `;

            })

            .join("");

        }



        return `

          <article class="request-card ${item.type}">

            <div class="request-card-head">

              <div class="request-head-left">

                <div class="request-icon-wrap">${item.icon || "📋"}</div>

                <div class="request-head-info">

                  <span class="request-category-tag">${escapeHtml(badgeLabel)}</span>

                  <h4 class="request-card-title">${escapeHtml(item.label)}</h4>

                </div>

              </div>

              <div class="request-count-pill">${entries.length} รายการ</div>

            </div>

            <div class="request-entries-list">

              ${entriesHtml}

            </div>

          </article>

        `;

      })

      .join("");

  });

}




function getFooterData() {
  try {
    const cached = JSON.parse(storage.getItem(FOOTER_STORAGE_KEY, "null"));
    if (cached && typeof cached === "object") {
      return { ...defaultFooterData, ...cached };
    }
  } catch (e) {
    console.warn("Failed to parse footer data from localStorage", e);
  }
  return { ...defaultFooterData };
}

function saveFooterData(data) {
  storage.setItem(FOOTER_STORAGE_KEY, JSON.stringify(data));
}

function renderFooterData(data) {
  const f = data || getFooterData();

  document.querySelectorAll(".site-footer").forEach((footerNode) => {
    // 1. Station Name
    const titleEl = footerNode.querySelector(".footer-station-name");
    if (titleEl && f.stationName) titleEl.textContent = f.stationName;

    // 2. Station Name EN
    const subtitleEl = footerNode.querySelector(".footer-station-en");
    if (subtitleEl && f.stationNameEn) subtitleEl.textContent = f.stationNameEn;

    // 3. Slogan / Affiliation Description
    const descEl = footerNode.querySelector(".footer-station-desc");
    if (descEl && f.desc) {
      descEl.innerHTML = escapeHtml(f.desc).replace(/\n/g, "<br>");
    }

    // 4. Emergency hotline text
    const emText = footerNode.querySelector(".footer-emergency-text");
    if (emText && f.emergency) emText.textContent = f.emergency;

    // 5. Address
    const addressEl = footerNode.querySelector(".footer-address-val");
    if (addressEl && f.address) addressEl.textContent = f.address;

    // 6. Phone numbers
    const phoneEl = footerNode.querySelector(".footer-phone-val");
    if (phoneEl && f.phone) {
      const parts = f.phone.split(",").map((p) => {
        const clean = p.trim();
        const numOnly = clean.replace(/[^0-9]/g, "");
        return `<a href="tel:${numOnly}">${escapeHtml(clean)}</a>`;
      });
      phoneEl.innerHTML = parts.join(", ");
    }

    // 7. Fax
    const faxEl = footerNode.querySelector(".footer-fax-val");
    if (faxEl && f.fax) faxEl.textContent = f.fax;

    // 8. Email
    const emailEl = footerNode.querySelector(".footer-email-val");
    if (emailEl && f.email) {
      emailEl.href = `mailto:${f.email}`;
      emailEl.textContent = f.email;
    }

    // 9. Facebook Title & Link
    const fbTitle = footerNode.querySelector(".footer-fb-title");
    if (fbTitle && f.fbName) fbTitle.textContent = f.fbName;

    const fbBtn = footerNode.querySelector(".footer-fb-btn");
    if (fbBtn && f.fbUrl) {
      fbBtn.href = f.fbUrl;
    }

    // 10. Service Hours
    const hoursEl = footerNode.querySelector(".footer-hours-val");
    if (hoursEl) {
      const emH = escapeHtml(f.hoursEmergency || "24 ชั่วโมง");
      const adH = escapeHtml(f.hoursAdmin || "จันทร์-ศุกร์ 08.30 - 16.30 น.");
      hoursEl.innerHTML = `• รับแจ้งความ / ศูนย์วิทยุ / สายตรวจ: <strong>${emH}</strong><br>• งานธุรการและอำนวยการ: ${adH}`;
    }

    // 11. Copyright text
    const copyrightP = footerNode.querySelector(".footer-bottom p");
    if (copyrightP) {
      const year = new Date().getFullYear();
      copyrightP.innerHTML = `© <span id="year">${year}</span> ${escapeHtml(f.stationName || "สถานีตำรวจภูธรกระสัง")} · ${escapeHtml(f.stationNameEn || "KRASANG POLICE STATION")} · ภ.จว.บุรีรัมย์ · ตำรวจภูธรภาค 3`;
    }
  });
}

function initFooterManager() {
  const footerForm = document.getElementById("footerForm");
  const saveBtn = document.getElementById("saveFooterButton");
  const resetBtn = document.getElementById("resetFooterButton");
  const livePreview = document.getElementById("footerLivePreview");

  if (!footerForm) return;

  const inputs = {
    stationName: document.getElementById("footerStationNameInput"),
    stationNameEn: document.getElementById("footerStationNameEnInput"),
    emergency: document.getElementById("footerEmergencyInput"),
    desc: document.getElementById("footerDescInput"),
    address: document.getElementById("footerAddressInput"),
    phone: document.getElementById("footerPhoneInput"),
    fax: document.getElementById("footerFaxInput"),
    email: document.getElementById("footerEmailInput"),
    fbName: document.getElementById("footerFbNameInput"),
    fbUrl: document.getElementById("footerFbUrlInput"),
    hoursEmergency: document.getElementById("footerHoursEmergencyInput"),
    hoursAdmin: document.getElementById("footerHoursAdminInput")
  };

  // Populate live preview structure from page footer if empty
  if (livePreview && livePreview.children.length === 0) {
    const pageFooter = document.querySelector("footer.site-footer");
    if (pageFooter) {
      livePreview.innerHTML = pageFooter.innerHTML;
    }
  }

  function readFormInputs() {
    return {
      stationName: inputs.stationName?.value.trim() || defaultFooterData.stationName,
      stationNameEn: inputs.stationNameEn?.value.trim() || defaultFooterData.stationNameEn,
      emergency: inputs.emergency?.value.trim() || defaultFooterData.emergency,
      desc: inputs.desc?.value.trim() || defaultFooterData.desc,
      address: inputs.address?.value.trim() || defaultFooterData.address,
      phone: inputs.phone?.value.trim() || defaultFooterData.phone,
      fax: inputs.fax?.value.trim() || defaultFooterData.fax,
      email: inputs.email?.value.trim() || defaultFooterData.email,
      fbName: inputs.fbName?.value.trim() || defaultFooterData.fbName,
      fbUrl: inputs.fbUrl?.value.trim() || defaultFooterData.fbUrl,
      hoursEmergency: inputs.hoursEmergency?.value.trim() || defaultFooterData.hoursEmergency,
      hoursAdmin: inputs.hoursAdmin?.value.trim() || defaultFooterData.hoursAdmin
    };
  }

  function updateLivePreview() {
    const current = readFormInputs();
    renderFooterData(current);
  }

  function populateForm() {
    const data = getFooterData();
    if (inputs.stationName) inputs.stationName.value = data.stationName || "";
    if (inputs.stationNameEn) inputs.stationNameEn.value = data.stationNameEn || "";
    if (inputs.emergency) inputs.emergency.value = data.emergency || "";
    if (inputs.desc) inputs.desc.value = data.desc || "";
    if (inputs.address) inputs.address.value = data.address || "";
    if (inputs.phone) inputs.phone.value = data.phone || "";
    if (inputs.fax) inputs.fax.value = data.fax || "";
    if (inputs.email) inputs.email.value = data.email || "";
    if (inputs.fbName) inputs.fbName.value = data.fbName || "";
    if (inputs.fbUrl) inputs.fbUrl.value = data.fbUrl || "";
    if (inputs.hoursEmergency) inputs.hoursEmergency.value = data.hoursEmergency || "";
    if (inputs.hoursAdmin) inputs.hoursAdmin.value = data.hoursAdmin || "";

    updateLivePreview();
  }

  // Instant preview on typing
  footerForm.addEventListener("input", () => {
    updateLivePreview();
  });

  // Save button
  if (saveBtn) {
    saveBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const current = readFormInputs();
      saveFooterData(current);
      renderFooterData(current);
      window.alert("บันทึกข้อมูลส่วนท้ายเว็บ (Footer) เรียบร้อยแล้ว ข้อมูลจะแสดงผลที่ส่วนท้ายของทุกหน้าทันที");
    });
  }

  // Reset button
  if (resetBtn) {
    resetBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (window.confirm("คุณต้องการรีเซ็ตข้อมูลส่วนท้ายเว็บกลับเป็นค่ามาตรฐานเริ่มต้นหรือไม่?")) {
        saveFooterData(defaultFooterData);
        populateForm();
        renderFooterData(defaultFooterData);
      }
    });
  }

  populateForm();
}


document.addEventListener("DOMContentLoaded", async () => {

  if (window.KrasangBackend) await window.KrasangBackend.ready;

  if (document.body.dataset.page === "staff") {
    const adminSession = await window.KrasangBackend?.getSession();
    if (!adminSession || !window.KrasangBackend?.isAdmin()) {
      window.location.replace("login.html");
      return;
    }
    document.body.style.visibility = "visible";
    const staffUserName = document.getElementById("staffUserName");
    if (staffUserName) staffUserName.textContent = adminSession.email || "Admin";
  }

  const adminHomepagePreview = document.getElementById("adminHomepagePreview");
  if (adminHomepagePreview) {
    let homepageEditMode = false;
    let homepageEditTargets = [];
    let closeInlineContextEditor = null;
    const toggleHomepageEditMode = document.getElementById("toggleHomepageEditMode");
    const editableTextSelector = "#heroTitle,#heroSubtitle,#heroDescription,.brand-lg,.brand-sub,.main-nav a,.eyebrow,.hero-notes span,.hero-emergency-info,.hero-actions a,.section-title h3,.section-title p,.mini-title,.info-card .label,.info-card strong,.service-card h4,.service-card p,.service-link-label,.news-card h4,.news-card p,.news-tag,.news-date,.about-section h3,.about-section p,.contact-section h3,.contact-section p,.footer-col h3,.footer-col h4,.footer-col p,.footer-col strong,.footer-col span,h1,h2,h3,h4,p,span,strong,a";

    const cssSelectorFor = (element, previewDocument) => {
      const pageKey = decodeURIComponent(previewDocument.location.pathname.split("/").pop() || "index.html");
      const sharedElement = element.closest("header.site-header,footer.site-footer");
      const pageScope = sharedElement ? "body" : `body[data-admin-edit-page="${pageKey}"]`;
      const root = element.closest("[id],header.site-header,footer.site-footer,section.hero,section.home-announcement,section.public-report-section,section.about-section,section.contact-section") || previewDocument.body;
      const rootSelector = root.id
        ? `#${CSS.escape(root.id)}`
        : `${root.tagName.toLowerCase()}${Array.from(root.classList).map((className) => `.${CSS.escape(className)}`).join("")}`;
      const selectorPrefix = root === previewDocument.body ? pageScope : `${pageScope} ${rootSelector}`;
      if (element === root) return selectorPrefix;
      const path = [];
      let current = element;
      while (current && current !== root) {
        const siblings = Array.from(current.parentElement?.children || []).filter((sibling) => sibling.tagName === current.tagName);
        if (!current.parentElement || !siblings.length) return "";
        path.unshift(`${current.tagName.toLowerCase()}:nth-of-type(${siblings.indexOf(current) + 1})`);
        current = current.parentElement;
      }
      return current === root ? `${selectorPrefix} > ${path.join(" > ")}` : "";
    };

    const persistInlineEdit = (selector, edit) => {
      let savedEdits = {};
      try { savedEdits = JSON.parse(storage.getItem(HOME_INLINE_EDITS_KEY, "{}")) || {}; } catch (error) { savedEdits = {}; }
      savedEdits[selector] = edit;
      if (!storage.setItem(HOME_INLINE_EDITS_KEY, JSON.stringify(savedEdits))) {
        window.alert("บันทึกไม่ได้ กรุณาตรวจสอบพื้นที่จัดเก็บข้อมูล");
        return false;
      }
      return true;
    };

    toggleHomepageEditMode?.addEventListener("click", () => {
      homepageEditMode = !homepageEditMode;
      toggleHomepageEditMode.textContent = homepageEditMode ? "ออกจากโหมดแก้ไข" : "เข้าโหมดแก้ไข";
      toggleHomepageEditMode.setAttribute("aria-pressed", String(homepageEditMode));
      if (!homepageEditMode && closeInlineContextEditor) {
        closeInlineContextEditor();
        closeInlineContextEditor = null;
      }
      const previewDocument = adminHomepagePreview.contentDocument;
      if (previewDocument?.body) {
        previewDocument.body.classList.toggle("admin-preview-edit-mode", homepageEditMode);
        previewDocument.defaultView.renderNewsCards?.();
        adminHomepagePreview._updatePreviewHeight?.();
        homepageEditTargets.forEach((target) => {
          target.classList.remove("admin-preview-selected");
          target.classList.toggle("admin-preview-editable", homepageEditMode);
          if (homepageEditMode) target.tabIndex = 0;
          else target.removeAttribute("tabindex");
        });
      }
    });

    const initializeHomepagePreview = () => {
      let previewDocument;
      try { previewDocument = adminHomepagePreview.contentDocument; } catch (error) { return; }
      if (!previewDocument || !previewDocument.body) return;
      previewDocument.body.dataset.adminEditPage = decodeURIComponent(previewDocument.location.pathname.split("/").pop() || "index.html");
      previewDocument.querySelector(".topbar")?.setAttribute("hidden", "hidden");
      previewDocument.querySelector(".floating-chat")?.setAttribute("hidden", "hidden");
      if (!previewDocument.getElementById("adminPreviewEditStyles")) {
        const style = previewDocument.createElement("style");
        style.id = "adminPreviewEditStyles";
        style.textContent = `
          body.admin-preview-edit-mode .admin-preview-editable { position: relative !important; cursor: pointer !important; }
          body.admin-preview-edit-mode .admin-preview-editable.admin-preview-selected { outline: 2px dashed #8b1e24 !important; outline-offset: -3px; }
          body.admin-preview-edit-mode [contenteditable="true"] { min-width: 2em; outline: 2px solid #d5a321 !important; outline-offset: 2px; cursor: text !important; background: rgba(255,250,220,.14); }
          body.admin-preview-edit-mode { min-height: 100vh; display: flex; flex-direction: column; }
          body.admin-preview-edit-mode > main, body.admin-preview-edit-mode > .page-main { flex: 1 0 auto; }
          body.admin-preview-edit-mode > footer.site-footer { margin-top: auto; }
          .admin-inline-editor { position: fixed; z-index: 2147483000; width: 320px; max-width: calc(100vw - 24px); padding: 16px; border: 1px solid rgba(107,17,24,.2); border-top: 4px solid #6b1118; border-radius: 12px; color: #3d0c0c; background: #fff; box-shadow: 0 12px 36px rgba(31,12,12,.24); font: 500 14px Anuphan, sans-serif; }
          .admin-inline-editor h3 { margin: 0 0 10px; color: #3d0c0c; font: 700 16px Anuphan, sans-serif; }
          .admin-inline-editor textarea, .admin-inline-editor input[type=url] { box-sizing: border-box; width: 100%; margin: 0 0 10px; padding: 9px 10px; border: 1px solid #d6c7c5; border-radius: 8px; color: #3d0c0c; background: #fff; font: 500 14px Anuphan, sans-serif; }
          .admin-inline-editor textarea { min-height: 90px; resize: vertical; }
          .admin-inline-editor-actions { display:flex; justify-content:flex-end; gap:8px; margin-top:8px; }
          .admin-inline-editor button { min-height:36px; padding:7px 12px; border:1px solid #6b1118; border-radius:8px; color:#fff; background:#6b1118; font:700 13px Anuphan,sans-serif; cursor:pointer; }
          .admin-inline-editor button.secondary { color:#6b1118; background:#fff; }
          .admin-inline-editor .image-row { display:flex; gap:8px; align-items:center; margin-bottom:8px; }
          .admin-inline-editor .image-row button { flex:0 0 auto; }
          .topbar[hidden], .floating-chat[hidden] { display: none !important; }
        `;
        previewDocument.head.appendChild(style);
      }
      previewDocument.body.classList.toggle("admin-preview-edit-mode", homepageEditMode);
      previewDocument.defaultView.renderNewsCards?.();
      if (!previewDocument._adminNewsActionsBound) {
        previewDocument.addEventListener("click", (event) => {
          const button = event.target.closest("[data-admin-news-action]");
          if (!button) return;
          event.preventDefault();
          event.stopPropagation();
          const action = button.dataset.adminNewsAction;
          const newsIndex = Number(button.dataset.newsIndex);
          if (action === "create") {
            openNewsModal();
            return;
          }
          const items = getNewsData();
          const item = items[newsIndex];
          if (!item) return;
          if (action === "edit") {
            openNewsModal(newsIndex);
            return;
          }
          if (action === "delete" && window.confirm(`ลบข่าว “${item.title || "ข่าวนี้"}” ใช่หรือไม่`)) {
            items.splice(newsIndex, 1);
            saveNewsData(items);
            previewDocument.defaultView.renderNewsCards?.();
            adminHomepagePreview._updatePreviewHeight?.();
          }
        }, true);
        previewDocument._adminNewsActionsBound = true;
      }

      const closeContextEditor = (restore = true) => {
        const active = previewDocument._activeInlineEditor;
        if (!active) return;
        if (active.kind === "text") {
          if (restore) active.target.textContent = active.originalText;
          active.target.removeAttribute("contenteditable");
        } else if (active.kind === "link" && restore) {
          if (active.originalHref === null) active.target.removeAttribute("href");
          else active.target.setAttribute("href", active.originalHref);
        } else if (active.kind === "commanders") {
          // Commander fields are staged in the editor and only saved on explicit submit.
        } else if (restore) {
          if (active.targetStyle === null) active.target.removeAttribute("style");
          else active.target.setAttribute("style", active.targetStyle);
          if (active.originalImageSrc !== undefined) {
            if (active.originalImageSrc === null) active.target.removeAttribute("src");
            else active.target.setAttribute("src", active.originalImageSrc);
          }
          if (active.announcementImage) {
            if (active.announcementImageSrc === null) active.announcementImage.removeAttribute("src");
            else active.announcementImage.setAttribute("src", active.announcementImageSrc);
            active.announcementLink.hidden = active.announcementLinkHidden;
            active.announcementPlaceholder.hidden = active.announcementPlaceholderHidden;
          }
        }
        previewDocument.querySelectorAll(".admin-preview-selected").forEach((selected) => selected.classList.remove("admin-preview-selected"));
        active.panel.remove();
        previewDocument._activeInlineEditor = null;
        closeInlineContextEditor = null;
      };

      const placeContextEditor = (panel, target) => {
        previewDocument.body.appendChild(panel);
        const box = target.getBoundingClientRect();
        const width = panel.getBoundingClientRect().width;
        const height = panel.getBoundingClientRect().height;
        let left = box.right + 12;
        if (left + width > previewDocument.defaultView.innerWidth - 12) left = box.left - width - 12;
        left = Math.max(12, Math.min(left, previewDocument.defaultView.innerWidth - width - 12));
        const top = Math.max(12, Math.min(box.top, previewDocument.defaultView.innerHeight - height - 12));
        panel.style.left = `${left}px`;
        panel.style.top = `${top}px`;
      };

      const makeContextPanel = (title, target) => {
        if (previewDocument._activeInlineEditor) closeContextEditor(true);
        const panel = previewDocument.createElement("aside");
        panel.className = "admin-inline-editor";
        panel.setAttribute("role", "dialog");
        panel.setAttribute("aria-label", title);
        panel.innerHTML = `<h3>${title}</h3><div class="admin-inline-editor-content"></div><div class="admin-inline-editor-actions"><button type="button" class="secondary admin-inline-cancel">ยกเลิก</button><button type="button" class="admin-inline-save">บันทึก</button></div>`;
        placeContextEditor(panel, target);
        panel.querySelector(".admin-inline-cancel").addEventListener("click", () => closeContextEditor(true));
        panel.addEventListener("keydown", (event) => {
          if (event.key === "Escape") closeContextEditor(true);
          if ((event.ctrlKey || event.metaKey) && event.key === "Enter") panel.querySelector(".admin-inline-save").click();
        });
        const active = { panel, target };
        previewDocument._activeInlineEditor = active;
        closeInlineContextEditor = () => closeContextEditor(true);
        return { panel, content: panel.querySelector(".admin-inline-editor-content"), active };
      };

      const openTextEditor = (textTarget) => {
        const selector = cssSelectorFor(textTarget, previewDocument);
        if (!selector) return;
        const originalText = textTarget.innerText.trim();
        const { panel, content, active } = makeContextPanel("แก้ไขข้อความ", textTarget);
        active.kind = "text";
        active.originalText = originalText;
        active.selector = selector;
        active.target = textTarget;
        textTarget.contentEditable = "true";
        const textarea = previewDocument.createElement("textarea");
        textarea.value = originalText;
        textarea.setAttribute("aria-label", "ข้อความที่แก้ไข");
        content.appendChild(textarea);
        const save = () => {
          const value = textTarget.innerText.trim();
          textTarget.contentEditable = "false";
          if (!persistInlineEdit(selector, { type: "text", value })) {
            textTarget.contentEditable = "true";
            return;
          }
          closeContextEditor(false);
        };
        panel.querySelector(".admin-inline-save").addEventListener("click", save);
        textarea.addEventListener("input", () => { textTarget.textContent = textarea.value; });
        textTarget.addEventListener("input", () => { textarea.value = textTarget.innerText; });
        textarea.focus();
        textarea.select();
      };

      const openCommandersEditor = (target) => {
        const initialCommanders = getCommanderData().map((person) => ({ ...person }));
        const { panel, content, active } = makeContextPanel("แก้ไขทำเนียบผู้บังคับบัญชา", target);
        active.kind = "commanders";
        active.target = target;
        panel.style.width = "min(440px, calc(100vw - 24px))";
        const fallbackImage = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80";

        const makeRow = (person = {}, originalIndex = -1) => `
          <div class="commander-inline-row" data-original-index="${originalIndex}" style="display:grid;gap:8px;padding:12px;margin-bottom:10px;border:1px solid #eadcda;border-radius:10px;background:#fbf8f7;">
            <div style="display:flex;align-items:center;gap:10px;">
              <img data-field="image-preview" src="${escapeHtml(person.image || fallbackImage)}" alt="ตัวอย่างรูปผู้บังคับบัญชา" style="width:58px;height:58px;object-fit:cover;border-radius:50%;border:2px solid #8b1e24;background:#fff;" />
              <div style="display:grid;gap:6px;flex:1;min-width:0;">
                <input type="url" data-field="image" value="${escapeHtml(person.image || "")}" placeholder="วาง URL รูปภาพ" aria-label="URL รูปผู้บังคับบัญชา" />
                <input type="file" data-field="image-file" accept="image/*" aria-label="เลือกรูปจากเครื่อง" />
              </div>
            </div>
            <label style="display:grid;gap:4px;"><span style="font-size:12px;font-weight:700;">ชื่อ</span><input type="text" data-field="name" value="${escapeHtml(person.name || "")}" placeholder="ระบุชื่อและยศ" /></label>
            <label style="display:grid;gap:4px;"><span style="font-size:12px;font-weight:700;">ชื่อภาษาอังกฤษ</span><input type="text" data-field="nameEn" value="${escapeHtml(person.nameEn || "")}" placeholder="English name" /></label>
            <label style="display:grid;gap:4px;"><span style="font-size:12px;font-weight:700;">ตำแหน่ง</span><input type="text" data-field="position" value="${escapeHtml(person.position || "")}" placeholder="ระบุตำแหน่ง" /></label>
            <label style="display:grid;gap:4px;"><span style="font-size:12px;font-weight:700;">ตำแหน่งภาษาอังกฤษ</span><input type="text" data-field="positionEn" value="${escapeHtml(person.positionEn || "")}" placeholder="English position" /></label>
            <label style="display:grid;gap:4px;"><span style="font-size:12px;font-weight:700;">สถานะ (ถ้ามี)</span><input type="text" data-field="status" value="${escapeHtml(person.status || "")}" placeholder="เช่น หัวหน้าสถานี" /></label>
            <label style="display:grid;gap:4px;"><span style="font-size:12px;font-weight:700;">เบอร์โทรศัพท์ (ถ้ามี)</span><input type="tel" data-field="phone" value="${escapeHtml(person.phone || "")}" placeholder="08-8059-8880" /></label>
            <button type="button" class="secondary commander-inline-remove" style="justify-self:end;">ลบรายชื่อ</button>
          </div>`;

        content.innerHTML = `
          <p style="margin:0 0 10px;color:#64748b;">แก้ชื่อและตำแหน่ง หรือเพิ่มรายชื่อใหม่ แล้วกดบันทึก</p>
          <div class="commander-inline-list">${initialCommanders.map((person, index) => makeRow(person, index)).join("")}</div>
          <button type="button" class="secondary commander-inline-add">+ เพิ่มรายชื่อ</button>`;
        content.style.maxHeight = "58vh";
        content.style.overflowY = "auto";
        content.querySelectorAll("input").forEach((input) => {
          input.style.boxSizing = "border-box";
          input.style.width = "100%";
          input.style.padding = "8px 9px";
          input.style.border = "1px solid #d6c7c5";
          input.style.borderRadius = "7px";
        });
        content.addEventListener("input", (event) => {
          if (event.target.matches('[data-field="image"]')) {
            const row = event.target.closest(".commander-inline-row");
            const image = row?.querySelector('[data-field="image-preview"]');
            if (image && event.target.value.trim()) image.src = event.target.value.trim();
          }
        });
        content.addEventListener("change", async (event) => {
          const fileInput = event.target.closest('[data-field="image-file"]');
          const file = fileInput?.files?.[0];
          if (!file) return;
          const compressedImage = await compressImageFile(file, 480, 480, 0.84);
          if (!compressedImage) return;
          const row = fileInput.closest(".commander-inline-row");
          const imageInput = row?.querySelector('[data-field="image"]');
          const imagePreview = row?.querySelector('[data-field="image-preview"]');
          if (imageInput) imageInput.value = compressedImage;
          if (imagePreview) imagePreview.src = compressedImage;
        });
        content.addEventListener("click", (event) => {
          if (event.target.closest(".commander-inline-add")) {
            content.querySelector(".commander-inline-list").insertAdjacentHTML("beforeend", makeRow());
            content.querySelector(".commander-inline-list .commander-inline-row:last-child input")?.focus();
          }
          if (event.target.closest(".commander-inline-remove")) event.target.closest(".commander-inline-row")?.remove();
        });
        panel.querySelector(".admin-inline-save").addEventListener("click", () => {
          const nextCommanders = Array.from(content.querySelectorAll(".commander-inline-row")).map((row) => {
            const originalIndex = Number(row.dataset.originalIndex);
            const original = originalIndex >= 0 ? initialCommanders[originalIndex] || {} : {};
            return {
              ...original,
              image: row.querySelector('[data-field="image"]').value.trim(),
              name: row.querySelector('[data-field="name"]').value.trim(),
              nameEn: row.querySelector('[data-field="nameEn"]').value.trim(),
              position: row.querySelector('[data-field="position"]').value.trim(),
              positionEn: row.querySelector('[data-field="positionEn"]').value.trim(),
              phone: row.querySelector('[data-field="phone"]').value.trim(),
              status: row.querySelector('[data-field="status"]').value.trim()
            };
          }).filter((person) => person.name || person.nameEn || person.position || person.positionEn || person.image || person.phone || person.status);
          saveCommanderData(nextCommanders);
          renderCommanderEditorList();
          previewDocument.defaultView.renderCommanderCards?.();
          closeContextEditor(false);
        });
        placeContextEditor(panel, target);
      };

      const openLinkEditor = (linkTarget) => {
        const selector = cssSelectorFor(linkTarget, previewDocument);
        if (!selector) return;
        const isItaDownload = linkTarget.matches(".ita-download-link");
        const { panel, content, active } = makeContextPanel(isItaDownload ? "เพิ่มลิงก์เอกสาร PDF" : "แก้ไขลิงก์ Facebook", linkTarget);
        active.kind = "link";
        active.selector = selector;
        active.target = linkTarget;
        active.originalHref = linkTarget.getAttribute("href");
        const url = previewDocument.createElement("input");
        url.type = "text";
        url.value = active.originalHref || "";
        url.placeholder = isItaDownload ? "วางลิงก์ไฟล์ PDF" : "https://www.facebook.com/ชื่อเพจ";
        url.setAttribute("aria-label", isItaDownload ? "ลิงก์เอกสาร PDF" : "ลิงก์เพจ Facebook");
        content.appendChild(url);
        panel.querySelector(".admin-inline-save").addEventListener("click", () => {
          const value = url.value.trim();
          let parsedUrl;
          try { parsedUrl = new URL(value, previewDocument.location.href); } catch (error) { parsedUrl = null; }
          if (!value || !parsedUrl || !["http:", "https:"].includes(parsedUrl.protocol)) {
            url.setCustomValidity("ใส่ URL ของไฟล์ PDF หรือที่อยู่ไฟล์ที่ถูกต้อง");
            url.reportValidity();
            return;
          }
          url.setCustomValidity("");
          linkTarget.href = value;
          if (!persistInlineEdit(selector, { type: "link", value })) {
            linkTarget.setAttribute("href", active.originalHref || "");
            return;
          }
          closeContextEditor(false);
        });
        url.focus();
        url.select();
      };

      const openImageEditor = (imageTarget) => {
        const selector = cssSelectorFor(imageTarget, previewDocument);
        if (!selector) return;
        const { panel, content, active } = makeContextPanel("เปลี่ยนภาพ", imageTarget);
        active.kind = "image";
        active.selector = selector;
        active.target = imageTarget;
        active.targetStyle = imageTarget.getAttribute("style");
        if (imageTarget instanceof previewDocument.defaultView.HTMLImageElement) {
          active.originalImageSrc = imageTarget.getAttribute("src");
        }
        if (imageTarget.id === "homeAnnouncement") {
          active.announcementImage = imageTarget.querySelector("#homeAnnouncementImage");
          active.announcementLink = imageTarget.querySelector("#homeAnnouncementLink");
          active.announcementPlaceholder = imageTarget.querySelector("#homeAnnouncementPlaceholder");
          active.announcementImageSrc = active.announcementImage?.getAttribute("src") ?? null;
          active.announcementLinkHidden = active.announcementLink?.hidden ?? true;
          active.announcementPlaceholderHidden = active.announcementPlaceholder?.hidden ?? false;
        }
        const file = previewDocument.createElement("input");
        file.type = "file";
        file.accept = "image/*";
        file.hidden = true;
        const url = previewDocument.createElement("input");
        url.type = "url";
        url.placeholder = "วาง URL ภาพ";
        const pickRow = previewDocument.createElement("div");
        pickRow.className = "image-row";
        const pick = previewDocument.createElement("button");
        pick.type = "button";
        pick.textContent = "เลือกรูปจากเครื่อง";
        pick.addEventListener("click", () => file.click());
        pickRow.append(pick, file);
        const applyUrl = previewDocument.createElement("button");
        applyUrl.type = "button";
        applyUrl.className = "secondary";
        applyUrl.textContent = "แสดงตัวอย่าง URL";
        const contentApply = (imageUrl) => {
          if (imageTarget instanceof previewDocument.defaultView.HTMLImageElement) imageTarget.src = imageUrl;
          else if (imageTarget.matches(".hero, .page-banner, .news-image")) imageTarget.style.backgroundImage = `url("${imageUrl.replaceAll('"', "%22")}")`;
          if (imageTarget.id === "homeAnnouncement") {
            if (active.announcementImage && active.announcementLink && active.announcementPlaceholder) {
              active.announcementImage.src = imageUrl;
              active.announcementLink.hidden = false;
              active.announcementPlaceholder.hidden = true;
            }
          }
          active.imageValue = imageUrl;
        };
        file.addEventListener("change", async () => {
          const selectedFile = file.files?.[0];
          if (!selectedFile) return;
          const imageData = await compressImageFile(selectedFile, 1600, 900, 0.85);
          contentApply(imageData);
        });
        applyUrl.addEventListener("click", () => { if (url.value.trim()) contentApply(url.value.trim()); });
        content.append(pickRow, url, applyUrl);
        panel.querySelector(".admin-inline-save").addEventListener("click", () => {
          if (!active.imageValue) return;
          if (!persistInlineEdit(selector, { type: "image", value: active.imageValue })) return;
          closeContextEditor(false);
        });
        url.focus();
      };

      const editTargets = [
        ".site-header", ".hero", ".page-banner", "#homeAnnouncement", ".info-strip", ".main-sections", ".service-grid",
        ".public-report-section", ".news-section", ".about-section", ".contact-section", ".ita-hero", "main.page-main", ".content-box", ".site-footer"
      ];
      homepageEditTargets = [];
      const bindPreviewEditTargets = () => editTargets.forEach((selector) => {
        previewDocument.querySelectorAll(selector).forEach((target) => {
          if (target.dataset.adminEditBound) return;
          target.dataset.adminEditBound = "true";
          target.classList.toggle("admin-preview-editable", homepageEditMode);
          if (homepageEditMode) target.tabIndex = 0;
          homepageEditTargets.push(target);
          target.addEventListener("click", (event) => {
            if (!homepageEditMode) return;
            if (event.target.closest('[contenteditable="true"]')) return;
            event.preventDefault();
            event.stopPropagation();
            if (target.matches(".public-report-section")) {
              document.getElementById("editReportData")?.click();
              return;
            }
            if (target.matches(".content-box") && target.querySelector("#commandersList")) {
              previewDocument.querySelectorAll(".admin-preview-selected").forEach((selected) => selected.classList.remove("admin-preview-selected"));
              target.classList.add("admin-preview-selected");
              openCommandersEditor(target);
              return;
            }
            previewDocument.querySelectorAll(".admin-preview-selected").forEach((selected) => selected.classList.remove("admin-preview-selected"));
            target.classList.add("admin-preview-selected");
            const navigationLink = event.target.closest(".main-nav a, .site-header a");
            const navigationHref = navigationLink?.getAttribute("href")?.trim();
            if (navigationLink && navigationHref) {
              if (navigationHref === "#" || navigationHref.startsWith("#")) return;
              if (!/^(?:https?:|mailto:|tel:)/i.test(navigationHref) && /\.html(?:[?#]|$)/i.test(navigationHref)) {
                const nextPageUrl = new URL(navigationHref, previewDocument.location.href);
                if (nextPageUrl.origin !== previewDocument.location.origin) return;
                if (closeInlineContextEditor) {
                  closeInlineContextEditor();
                  closeInlineContextEditor = null;
                }
                nextPageUrl.searchParams.set("adminPreview", "1");
                adminHomepagePreview.src = nextPageUrl.href;
                return;
              }
            }
            const linkTarget = event.target.closest("a.footer-fb-btn, a.ita-download-link");
            if (linkTarget && (target.matches(".site-footer") || target.matches(".ita-hero"))) {
              openLinkEditor(linkTarget);
              return;
            }
            const textTarget = event.target.closest(editableTextSelector);
            if (textTarget && target.contains(textTarget) && !textTarget.closest(".home-announcement-placeholder")) {
              openTextEditor(textTarget);
              return;
            }
            const imageTarget = event.target.closest("img, .news-image") || (target.matches(".hero, .page-banner, #homeAnnouncement") ? target : null);
            if (imageTarget) {
              openImageEditor(imageTarget);
            }
          });
          target.addEventListener("keydown", (event) => {
            if ((event.key === "Enter" || event.key === " ") && event.target === target) {
              event.preventDefault();
              target.click();
            }
          });
        });
      });
      bindPreviewEditTargets();
      const editTargetObserver = new previewDocument.defaultView.MutationObserver(bindPreviewEditTargets);
      editTargetObserver.observe(previewDocument.body, { childList: true, subtree: true });
      adminHomepagePreview._adminEditTargetObserver?.disconnect();
      adminHomepagePreview._adminEditTargetObserver = editTargetObserver;
      const updatePreviewHeight = () => {
        if (homepageEditMode) previewDocument.body.style.minHeight = `${window.innerHeight}px`;
        else previewDocument.body.style.removeProperty("min-height");
        const pageHeight = Math.max(previewDocument.documentElement.scrollHeight, previewDocument.body.scrollHeight);
        adminHomepagePreview.style.height = `${pageHeight}px`;
      };
      adminHomepagePreview._updatePreviewHeight = updatePreviewHeight;
      updatePreviewHeight();
      if (previewDocument.defaultView.ResizeObserver) {
        const previewResizeObserver = new previewDocument.defaultView.ResizeObserver(updatePreviewHeight);
        previewResizeObserver.observe(previewDocument.documentElement);
        adminHomepagePreview._contentResizeObserver = previewResizeObserver;
      }
      previewDocument.defaultView.addEventListener("resize", updatePreviewHeight);
      if (!adminHomepagePreview._adminOuterResizeBound) {
        window.addEventListener("resize", () => adminHomepagePreview._updatePreviewHeight?.());
        adminHomepagePreview._adminOuterResizeBound = true;
      }
      if (previewDocument.fonts?.ready) previewDocument.fonts.ready.then(updatePreviewHeight);
      previewDocument.querySelectorAll("img").forEach((image) => image.addEventListener("load", updatePreviewHeight, { once: true }));
    };

    adminHomepagePreview.addEventListener("load", initializeHomepagePreview);
    if (adminHomepagePreview.contentDocument?.readyState === "complete") initializeHomepagePreview();
  }

  const homeInfoStrip = document.querySelector("main > .info-strip");
  const homeNews = document.querySelector("main > #news.news-section");
  if (homeInfoStrip && homeNews) homeInfoStrip.insertAdjacentElement("afterend", homeNews);

  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = new Date().getFullYear();



  renderMainNavigation();
  renderCommanderEditorList();

  const addCommanderButton = document.getElementById("addCommanderButton");
  const saveCommandersButton = document.getElementById("saveCommandersButton");

  if (addCommanderButton) {
    addCommanderButton.addEventListener("click", () => {
      const current = getCommanderData();
      current.push({ name: "", position: "", image: "", status: "" });
      saveCommanderData(current);
      renderCommanderEditorList();
    });
  }

  if (saveCommandersButton) {
    saveCommandersButton.addEventListener("click", () => {
      const rows = document.querySelectorAll(".commanders-editor-row");
      const nextCommanders = Array.from(rows).map((row) => {
        const fields = row.querySelectorAll("[data-field]");
        const values = {};

        fields.forEach((field) => {
          values[field.dataset.field] = String(field.value || "").trim();
        });

        return {
          name: values.name || "",
          nameEn: values.nameEn || "",
          position: values.position || "",
          positionEn: values.positionEn || "",
          phone: values.phone || "",
          image: values.image || "",
          status: values.status || ""
        };
      });

      saveCommanderData(nextCommanders);
      renderCommanderCards();
      renderCommanderEditorList();
      window.alert("บันทึกข้อมูลทำเนียบผู้บังคับบัญชาเรียบร้อยแล้ว");
    });
  }



  const stationData = getStationData();

  const documentData = getDocumentData();



  const emergencyNumber = document.getElementById("emergencyNumber");

  if (emergencyNumber) {

    emergencyNumber.textContent = `เหตุด่วนเหตุร้าย ${documentData.emergency || stationData.hotline || "191"}`;

  }



  const stationPhone = document.getElementById("stationPhone");

  if (stationPhone) {

    stationPhone.textContent = `โทร: ${documentData.stationPhone || stationData.phone || "0XX-XXX-XXXX"}`;

  }




  const stationNameTitle = document.getElementById("stationNameTitle");

  if (stationNameTitle) {

    stationNameTitle.textContent = stationData.stationName || "สถานีตำรวจภูธรกระสัง";

  }



  const stationNameEn = document.getElementById("stationNameEn");

  if (stationNameEn) {

    stationNameEn.textContent = stationData.stationNameEn || "KRASANG POLICE STATION";

  }



  const heroTitle = document.getElementById("heroTitle");

  if (heroTitle) {

    const heroText = String(documentData.heroText || stationData.heroText || "กระสังเมืองปลอดภัย");

    const [primary, secondary] = heroText.split(/\s*-\s*/);

    heroTitle.textContent = (primary || "กระสังเมืองปลอดภัย").trim();

    if (secondary) {

      const heroSubtitle = document.getElementById("heroSubtitle");

      if (heroSubtitle) heroSubtitle.textContent = secondary.trim();

    }

  }



  const heroDescription = document.getElementById("heroDescription");

  if (heroDescription) {

    heroDescription.textContent = documentData.mission || stationData.mission || "";

  }



  renderReportCards();

  renderAdminDashboardStats();

  renderServices();
  renderCommanderCards();

  renderMainNavigation();

  applyPageContentOverrides();

  populateReportForm();

  renderFooterData();
  initFooterManager();



  const refreshPublicContent = () => {

    renderReportCards();

    renderAdminDashboardStats();

    renderServices();
    renderCommanderCards();
    renderMainNavigation();

    const stationDataFresh = getStationData();

    const documentDataFresh = getDocumentData();



    const emergencyNumber = document.getElementById("emergencyNumber");

    if (emergencyNumber) {

      emergencyNumber.textContent = `เหตุด่วนเหตุร้าย ${documentDataFresh.emergency || stationDataFresh.hotline || "191"}`;

    }



    const stationPhone = document.getElementById("stationPhone");

    if (stationPhone) {

      stationPhone.textContent = `โทร: ${documentDataFresh.stationPhone || stationDataFresh.phone || "0XX-XXX-XXXX"}`;

    }




    const stationNameTitle = document.getElementById("stationNameTitle");

    if (stationNameTitle) {

      stationNameTitle.textContent = stationDataFresh.stationName || "สถานีตำรวจภูธรกระสัง";

    }



    const stationNameEn = document.getElementById("stationNameEn");

    if (stationNameEn) {

      stationNameEn.textContent = stationDataFresh.stationNameEn || "KRASANG POLICE STATION";

    }



    const heroTitle = document.getElementById("heroTitle");

    if (heroTitle) {

      const heroText = String(documentDataFresh.heroText || stationDataFresh.heroText || "กระสังเมืองปลอดภัย");

      const [primary, secondary] = heroText.split(/\s*-\s*/);

      heroTitle.textContent = (primary || "กระสังเมืองปลอดภัย").trim();

      const heroSubtitle = document.getElementById("heroSubtitle");

      if (secondary && heroSubtitle) {

        heroSubtitle.textContent = secondary.trim();

      }

    }



    const heroDescription = document.getElementById("heroDescription");

    if (heroDescription) {

      heroDescription.textContent = documentDataFresh.mission || stationDataFresh.mission || "";

    }



    applyPageContentOverrides();

  };



  window.addEventListener("storage", (event) => {

    if (event.key && [NEWS_STORAGE_KEY, SERVICES_STORAGE_KEY, STATION_STORAGE_KEY, DOCUMENT_STORAGE_KEY, REPORT_STORAGE_KEY, PAGE_CONTENT_STORAGE_KEY].includes(event.key)) {

      refreshPublicContent();

      applyPageContentOverrides();

      if (document.getElementById("documentMenuModalForm")) {

        syncDocumentForm?.(getDocumentData());

      }

    }

  });



  const openReportModal = () => {

    const data = getReportData();

    const rows = [];

    data.forEach((cat) => {

      (cat.entries || []).forEach((entry) => {

        rows.push({

          key: cat.key,

          title: entry.title || "",

          place: entry.place && entry.place !== "-" ? entry.place : "",

          date: entry.date && entry.date !== "-" ? entry.date : "",

          time: entry.time && entry.time !== "-" ? entry.time : "",

          status: entry.status || "รออนุมัติ",
          image: entry.image || ""

        });

      });

    });

    renderReportRows(rows.length ? rows : [createEmptyReportRow()]);

  };



  const editReportButton = document.getElementById("editReportData");

  if (editReportButton) {

    editReportButton.addEventListener("click", openReportModal);

  }



  const stationForm = document.getElementById("stationForm");

  const stationFields = stationForm ? stationForm.querySelectorAll("input, textarea") : [];



  const setFormReadOnlyState = (form, isLocked) => {

    if (!form) return;

    form.querySelectorAll("input, textarea, button").forEach((control) => {

      control.disabled = isLocked;

    });

  };



  if (stationForm) {

    stationFields.forEach((field) => {

      const name = field.name || field.previousElementSibling?.textContent;

      if (field.type === "text" || field.tagName === "TEXTAREA") {

        const value = stationData[field.name || "stationName"] || stationData.stationName || "";

        if (field.name === "stationName") field.value = stationData.stationName;

        if (field.name === "stationNameEn") field.value = stationData.stationNameEn;

        if (field.name === "phone") field.value = stationData.phone;

        if (field.name === "hotline") field.value = stationData.hotline;

        if (field.name === "heroText") field.value = stationData.heroText;

        if (field.name === "mission") field.value = stationData.mission;

      }

    });

    setFormReadOnlyState(stationForm, true);

  }



  const stationSaveButton = document.getElementById("saveStationData");

  const editStationButton = document.getElementById("editStationData");

  const stationModal = document.getElementById("stationModalBackdrop");

  const stationModalForm = document.getElementById("stationModalForm");



  if (stationSaveButton) stationSaveButton.disabled = true;

  if (stationModalForm) setFormReadOnlyState(stationModalForm, true);



  const syncStationForm = (source = stationData) => {

    if (stationForm) {

      stationForm.querySelectorAll("input, textarea").forEach((field) => {

        if (field.name === "stationName") field.value = source.stationName || "";

        if (field.name === "stationNameEn") field.value = source.stationNameEn || "";

        if (field.name === "phone") field.value = source.phone || "";

        if (field.name === "hotline") field.value = source.hotline || "";

        if (field.name === "heroText") field.value = source.heroText || "";

        if (field.name === "mission") field.value = source.mission || "";

        if (field.name === "logoUrl") field.value = source.logoUrl || "";

        if (field.name === "stationImageUrl") field.value = source.stationImageUrl || "";
        if (field.name === "announcementImageUrl") field.value = source.announcementImageUrl || "";
        if (field.name === "announcementLink") field.value = source.announcementLink || "";

      });

    }



    if (stationModalForm) {

      stationModalForm.querySelectorAll("input, textarea").forEach((field) => {

        if (field.name === "stationName") field.value = source.stationName || "";

        if (field.name === "stationNameEn") field.value = source.stationNameEn || "";

        if (field.name === "phone") field.value = source.phone || "";

        if (field.name === "hotline") field.value = source.hotline || "";

        if (field.name === "heroText") field.value = source.heroText || "";

        if (field.name === "mission") field.value = source.mission || "";

        if (field.name === "logoUrl") field.value = source.logoUrl || "";

        if (field.name === "stationImageUrl") field.value = source.stationImageUrl || "";
        if (field.name === "announcementImageUrl") field.value = source.announcementImageUrl || "";
        if (field.name === "announcementLink") field.value = source.announcementLink || "";

      });

    }



    updateStationPreviews(source);

    applyStationBranding(source);

  };



  if (editStationButton) {

    editStationButton.addEventListener("click", () => {

      syncStationForm(getStationData());

      if (stationForm) setFormReadOnlyState(stationForm, true);

      if (stationSaveButton) stationSaveButton.disabled = true;

      if (stationModalForm) setFormReadOnlyState(stationModalForm, false);

      if (stationModal) stationModal.hidden = false;

    });

  }



  if (stationForm) {

    stationForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const formData = new FormData(stationForm);

      const currentStation = getStationData();

      const payload = {

        ...currentStation,

        stationName: String(formData.get("stationName") || stationData.stationName),

        stationNameEn: String(formData.get("stationNameEn") || stationData.stationNameEn),

        phone: String(formData.get("phone") || stationData.phone),

        hotline: String(formData.get("hotline") || stationData.hotline),

        heroText: String(formData.get("heroText") || stationData.heroText),

        mission: String(formData.get("mission") || stationData.mission),

        logoUrl: String(formData.get("logoUrl") !== null ? formData.get("logoUrl") : currentStation.logoUrl || "").trim(),

        stationImageUrl: String(formData.get("stationImageUrl") !== null ? formData.get("stationImageUrl") : currentStation.stationImageUrl || "").trim(),
        announcementImageUrl: String(formData.get("announcementImageUrl") !== null ? formData.get("announcementImageUrl") : currentStation.announcementImageUrl || "").trim(),
        announcementLink: String(formData.get("announcementLink") !== null ? formData.get("announcementLink") : currentStation.announcementLink || "").trim()

      };

      saveStationData(payload);

      syncStationForm(payload);

      window.alert("บันทึกข้อมูลสถานีเรียบร้อยแล้ว");

    });

  }



  if (stationSaveButton) {

    stationSaveButton.addEventListener("click", () => {

      stationForm?.requestSubmit();

    });

  }



  if (stationModalForm) {

    stationModalForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const formData = new FormData(stationModalForm);

      const currentStation = getStationData();

      const payload = {

        ...currentStation,

        stationName: String(formData.get("stationName") || stationData.stationName),

        stationNameEn: String(formData.get("stationNameEn") || stationData.stationNameEn),

        phone: String(formData.get("phone") || stationData.phone),

        hotline: String(formData.get("hotline") || stationData.hotline),

        heroText: String(formData.get("heroText") || stationData.heroText),

        mission: String(formData.get("mission") || stationData.mission),

        logoUrl: String(formData.get("logoUrl") !== null ? formData.get("logoUrl") : currentStation.logoUrl || "").trim(),

        stationImageUrl: String(formData.get("stationImageUrl") !== null ? formData.get("stationImageUrl") : currentStation.stationImageUrl || "").trim(),
        announcementImageUrl: String(formData.get("announcementImageUrl") !== null ? formData.get("announcementImageUrl") : currentStation.announcementImageUrl || "").trim(),
        announcementLink: String(formData.get("announcementLink") !== null ? formData.get("announcementLink") : currentStation.announcementLink || "").trim()

      };

      saveStationData(payload);

      syncStationForm(payload);

      if (stationModal) stationModal.hidden = true;

      if (stationForm) setFormReadOnlyState(stationForm, true);

      if (stationModalForm) setFormReadOnlyState(stationModalForm, true);

      if (stationSaveButton) stationSaveButton.disabled = true;

      window.alert("บันทึกข้อมูลสถานีเรียบร้อยแล้ว");

    });

  }



  const documentForm = document.getElementById("documentReportForm");

  const documentMenuForm = document.getElementById("documentMenuForm");

  const editDocumentButton = document.getElementById("editDocumentData");

  const editDocumentMenuButton = document.getElementById("editDocumentMenuData");

  const documentModal = document.getElementById("documentModalBackdrop");

  const documentMenuModal = document.getElementById("documentMenuModalBackdrop");

  const documentModalForm = document.getElementById("documentModalForm");

  const documentMenuModalForm = document.getElementById("documentMenuModalForm");

  const documentMenuSelector = document.getElementById("documentMenuSelector");

  const documentMenuItemsList = document.getElementById("documentMenuItemsList");

  const addDocumentMenuItemButton = document.getElementById("addDocumentMenuItemButton");



  const menuItemsMap = {

    about: "เกี่ยวกับ สภ.",

    services: "บริการประชาชน",

    organization: "ข้อมูลหน่วยงาน",

    news: "ข่าวสาร",

    results: "ผลการปฏิบัติ",

    contact: "ติดต่อเรา"

  };



  const parseMainMenuMap = (sourceText = "") => {

    const result = {};

    String(sourceText)

      .split(/\n+/)

      .filter(Boolean)

      .forEach((line) => {

        const separatorIndex = line.indexOf(":");

        if (separatorIndex === -1) return;

        const label = line.slice(0, separatorIndex).trim();

        const values = line.slice(separatorIndex + 1).trim();

        result[label] = values;

      });

    return result;

  };



  const getMenuValue = (menuKey, source) => {

    const menuText = source.mainMenu || "";

    const parsed = parseMainMenuMap(menuText);

    const label = menuItemsMap[menuKey] || "";

    return parsed[label] || "";

  };



  const buildMainMenuText = (menuMap) => {

    return Object.entries(menuMap)

      .filter(([, value]) => typeof value === "string" && value.trim())

      .map(([label, value]) => `${label}: ${value}`)

      .join("\n");

  };



  const renderDocumentMenuItemsList = (items = []) => {

    if (!documentMenuItemsList) return;



    const normalizedItems = Array.isArray(items) ? items.map((item) => String(item).trim()).filter(Boolean) : [];

    const rows = normalizedItems.length ? normalizedItems : [""];



    documentMenuItemsList.innerHTML = rows.map((item, index) => `

      <div class="menu-item-row" style="display:flex; align-items:center; gap:8px;">

        <input

          type="text"

          data-submenu-item-input="${index}"

          value="${escapeHtml(item)}"

          placeholder="ชื่อเมนูย่อย"

          style="flex:1;"

        />

        <button type="button" class="btn btn-light small" data-remove-submenu-item="${index}" style="min-width:48px;">ลบ</button>

      </div>

    `).join("");

  };



  const syncDocumentForm = (source = getDocumentData()) => {

    if (documentForm) {

      documentForm.querySelectorAll("input, textarea").forEach((field) => {

        if (field.name === "emergency") field.value = source.emergency;

        if (field.name === "stationPhone") field.value = source.stationPhone;

        if (field.name === "stationName") field.value = source.stationName;

        if (field.name === "heroText") field.value = source.heroText;

        if (field.name === "mission") field.value = source.mission;

      });

    }



    if (documentMenuModalForm) {

      const menuText = source.mainMenu || "";

      const parsed = parseMainMenuMap(menuText);

      const selectedButton = documentMenuSelector?.querySelector(".is-active") || documentMenuSelector?.querySelector("[data-menu-key]");

      const selectedKey = selectedButton ? selectedButton.dataset.menuKey : "about";

      const currentLabel = menuItemsMap[selectedKey] || "เกี่ยวกับ สภ.";

      const selectedItems = String(parsed[currentLabel] || defaultMenuFallbacks[currentLabel]?.join(", ") || "")

        .split(",")

        .map((item) => item.trim())

        .filter(Boolean);



      renderDocumentMenuItemsList(selectedItems);

    }

  };



  const pageContentSelect = document.getElementById("pageContentSelect");

  const pageContentTitleInput = document.getElementById("pageContentTitleInput");

  const pageContentDescriptionInput = document.getElementById("pageContentDescriptionInput");

  const pageContentSectionList = document.getElementById("pageContentSectionList");

  const savePageContentButton = document.getElementById("savePageContentButton");



  function execWysiwygCommand(editor, command, value = null) {

    if (!editor) return;

    editor.focus();

    if (command === "createLink") {

      const url = window.prompt("กรอก URL เว็บไซต์ หรือเบอร์โทรศัพท์ (เช่น tel:044691111 หรือ https://...):", "https://");

      if (url) {

        document.execCommand("createLink", false, url);

      }

    } else {

      document.execCommand(command, false, value);

    }

  }



  function insertWysiwygSnippet(editor, snippetType) {

    if (!editor) return;

    editor.focus();

    let snippet = "";

    if (snippetType === "phone") {

      snippet = '<div><strong>📞 เบอร์โทรศัพท์:</strong> 0XX-XXX-XXXX</div>';

    } else if (snippetType === "location") {

      snippet = '<div><strong>📍 ที่ตั้ง:</strong> เลขที่ 99 หมู่ 1 ตำบลกระสัง อำเภอกระสัง จังหวัดบุรีรัมย์ 31160</div>';

    } else if (snippetType === "emergency") {

      snippet = '<div><strong>⚑ แจ้งเหตุด่วนเหตุร้าย:</strong> <a href="tel:191" style="color:#d91f26;font-weight:800;font-size:1.2rem;">191</a> (ตลอด 24 ชั่วโมง)</div>';

    } else if (snippetType === "email") {

      snippet = '<div><strong>✉ อีเมล:</strong> <a href="mailto:krasang.police@gmail.com">krasang.police@gmail.com</a></div>';

    } else if (snippetType === "hours") {

      snippet = '<div><strong>🕒 เวลาทำการ:</strong> เปิดบริการตลอด 24 ชั่วโมง (ไม่มีวันหยุด)</div>';

    }

    if (snippet) {

      document.execCommand("insertHTML", false, snippet);

    }

  }



  function toggleWysiwygMode(wrapper, targetMode) {

    const visualEditor = wrapper.querySelector(".wysiwyg-visual-editor");

    const codeEditor = wrapper.querySelector(".wysiwyg-code-editor");

    const toolbar = wrapper.querySelector(".wysiwyg-toolbar");

    const modeButtons = wrapper.querySelectorAll(".btn-wysiwyg-mode");



    modeButtons.forEach((btn) => {

      btn.classList.toggle("is-active", btn.dataset.mode === targetMode);

    });



    if (targetMode === "code") {

      codeEditor.value = visualEditor.innerHTML.trim();

      visualEditor.style.display = "none";

      codeEditor.style.display = "block";

      if (toolbar) toolbar.style.opacity = "0.45";

      if (toolbar) toolbar.style.pointerEvents = "none";

    } else {

      visualEditor.innerHTML = codeEditor.value.trim() || "<p>คลิกเพื่อพิมพ์ข้อความ...</p>";

      codeEditor.style.display = "none";

      visualEditor.style.display = "block";

      if (toolbar) toolbar.style.opacity = "1";

      if (toolbar) toolbar.style.pointerEvents = "auto";

    }

  }



  function initWysiwygEditors(container) {

    if (!container) return;

    container.querySelectorAll(".wysiwyg-wrapper").forEach((wrapper) => {

      const visualEditor = wrapper.querySelector(".wysiwyg-visual-editor");

      const codeEditor = wrapper.querySelector(".wysiwyg-code-editor");



      if (visualEditor && codeEditor) {

        visualEditor.addEventListener("input", () => {

          codeEditor.value = visualEditor.innerHTML;

        });



        codeEditor.addEventListener("input", () => {

          visualEditor.innerHTML = codeEditor.value;

        });



        visualEditor.addEventListener("click", (e) => {

          if (e.target.tagName === "A") {

            e.preventDefault();

          }

        });

      }



      wrapper.querySelectorAll(".btn-wysiwyg-mode").forEach((btn) => {

        btn.addEventListener("click", (e) => {

          e.preventDefault();

          toggleWysiwygMode(wrapper, btn.dataset.mode);

        });

      });



      wrapper.querySelectorAll(".toolbar-btn[data-command]").forEach((btn) => {

        btn.addEventListener("click", (e) => {

          e.preventDefault();

          execWysiwygCommand(visualEditor, btn.dataset.command);

          if (codeEditor && visualEditor) {

            codeEditor.value = visualEditor.innerHTML;

          }

        });

      });



      wrapper.querySelectorAll(".btn-quick-insert").forEach((btn) => {

        btn.addEventListener("click", (e) => {

          e.preventDefault();

          insertWysiwygSnippet(visualEditor, btn.dataset.snippet);

          if (codeEditor && visualEditor) {

            codeEditor.value = visualEditor.innerHTML;

          }

        });

      });

    });

  }



  async function loadPageContentEditor(pageKey) {

    if (!pageContentTitleInput || !pageContentDescriptionInput || !pageContentSectionList) return;



    const saved = getPageContentData()[pageKey] || {};

    const template = Object.keys(saved).length ? saved : await fetchPageContentTemplate(pageKey);

    const sections = template.sections || {};



    pageContentTitleInput.value = template.pageTitle || "";

    pageContentDescriptionInput.value = template.pageDescription || "";



    const meta = pageContentMetadata[pageKey];

    if (!meta) return;



    pageContentSectionList.innerHTML = meta.sections

      .map(({ id, label }) => {

        const sectionData = normalizeSectionOverride(sections[id]);

        const bodyContent = sectionData.body || "";

        return `

          <div class="page-content-section-item" data-section-id="${id}">

            <div class="section-item-header">

              <label class="section-title-label">

                <span>📌 หัวข้อย่อย: <strong>${escapeHtml(label)}</strong></span>

                <input type="text" name="section-title-${id}" value="${escapeHtml(sectionData.title || label)}" placeholder="กรอกหัวข้อย่อย" class="section-title-input" />

              </label>

            </div>



            <div class="wysiwyg-wrapper" data-section-id="${id}">

              <div class="wysiwyg-header">

                <div class="wysiwyg-label-wrap">

                  <span class="wysiwyg-label">เนื้อหาย่อย</span>

                  <span class="wysiwyg-sublabel">✏️ แก้ไขข้อความหรือตัวเลขได้โดยตรง ไม่ต้องเขียนโค้ด</span>

                </div>

                <div class="wysiwyg-mode-toggle">

                  <button type="button" class="btn-wysiwyg-mode is-active" data-mode="visual" title="โหมดพิมพ์ข้อความตามที่เห็น ไม่ต้องใช้โค้ด">✏️ พิมพ์ข้อความง่าย</button>

                  <button type="button" class="btn-wysiwyg-mode" data-mode="code" title="โหมดโค้ด HTML (สำหรับผู้เชี่ยวชาญ)">⚙️ โค้ด HTML</button>

                </div>

              </div>



              <!-- Toolbar -->

              <div class="wysiwyg-toolbar">

                <div class="toolbar-group">

                  <button type="button" class="toolbar-btn" data-command="bold" title="ตัวหนา (Ctrl+B)"><b>B</b></button>

                  <button type="button" class="toolbar-btn" data-command="italic" title="ตัวเอียง (Ctrl+I)"><i>I</i></button>

                  <button type="button" class="toolbar-btn" data-command="underline" title="ขีดเส้นใต้ (Ctrl+U)"><u>U</u></button>

                </div>

                <div class="toolbar-divider"></div>

                <div class="toolbar-group">

                  <button type="button" class="toolbar-btn" data-command="insertUnorderedList" title="รายการหัวข้อย่อย (Bullet)">• รายการ</button>

                  <button type="button" class="toolbar-btn" data-command="insertOrderedList" title="ลำดับเลข 1, 2, 3">1. ลำดับ</button>

                </div>

                <div class="toolbar-divider"></div>

                <div class="toolbar-group">

                  <button type="button" class="toolbar-btn" data-command="createLink" title="ใส่ลิงก์ / เบอร์โทรศัพท์">🔗 ลิงก์</button>

                  <button type="button" class="toolbar-btn" data-command="removeFormat" title="ล้างการจัดรูปแบบ">🧹 ล้างรูปแบบ</button>

                </div>

                <div class="toolbar-divider"></div>

                <div class="toolbar-group quick-insert-group">

                  <span class="quick-insert-label">แทรกด่วน:</span>

                  <button type="button" class="toolbar-btn btn-quick-insert" data-snippet="phone" title="แทรกบรรทัดเบอร์โทรศัพท์">+ 📞 เบอร์โทร</button>

                  <button type="button" class="toolbar-btn btn-quick-insert" data-snippet="location" title="แทรกบรรทัดที่ตั้ง">+ 📍 ที่ตั้ง</button>

                  <button type="button" class="toolbar-btn btn-quick-insert" data-snippet="emergency" title="แทรกเบอร์ฉุกเฉิน 191">+ ⚑ 191</button>

                  <button type="button" class="toolbar-btn btn-quick-insert" data-snippet="email" title="แทรกบรรทัดอีเมล">+ ✉ อีเมล</button>

                  <button type="button" class="toolbar-btn btn-quick-insert" data-snippet="hours" title="แทรกเวลาทำการ">+ 🕒 เวลาทำการ</button>

                </div>

              </div>



              <!-- Visual Contenteditable Editor -->

              <div class="wysiwyg-visual-editor" contenteditable="true" spellcheck="false">

                ${bodyContent || "<p>คลิกที่นี่เพื่อเริ่มพิมพ์ข้อความ...</p>"}

              </div>



              <!-- Raw Code Textarea (hidden by default) -->

              <textarea rows="8" name="section-body-${id}" class="wysiwyg-code-editor" style="display:none;" placeholder="แก้ไขโค้ด HTML">${escapeHtml(bodyContent)}</textarea>

            </div>

          </div>

        `;

      })

      .join("");



    initWysiwygEditors(pageContentSectionList);

  }



  async function loadPageContentEditor(pageKey = pageContentSelect?.value || "about") {
    if (!pageContentTitleInput || !pageContentDescriptionInput || !pageContentSectionList) return;
    const saved = getPageContentData()[pageKey] || {};
    const baseTemplate = await fetchPageContentTemplate(pageKey);
    const hasSavedContent = Object.keys(saved).length > 0;
    const template = hasSavedContent ? saved : baseTemplate;
    const sections = { ...(template.sections || {}) };
    const meta = pageContentMetadata[pageKey];
    if (!meta) return;

    if (hasSavedContent && baseTemplate.sections) {
      meta.sections.forEach(({ id }) => {
        if (id === "crime-stats" || !baseTemplate.sections[id] || !sections[id]) return;
        const baseSection = normalizeSectionOverride(baseTemplate.sections[id]);
        const savedSection = normalizeSectionOverride(sections[id]);
        if (baseSection.body && savedSection.body) {
          sections[id] = { ...savedSection, body: restoreLostMarkup(baseSection.body, savedSection.body) };
        }
      });
    }

    pageContentTitleInput.value = template.pageTitle || "";
    pageContentDescriptionInput.value = template.pageDescription || "";
    document.getElementById("pageContentTitlePreview").textContent = template.pageTitle || "หัวข้อหน้า";
    document.getElementById("pageContentDescriptionPreview").textContent = template.pageDescription || "ยังไม่มีรายละเอียดสรุป";
    pageContentSectionList.innerHTML = meta.sections.map(({ id, label }) => {
      const section = normalizeSectionOverride(sections[id]);
      const rawBody = section.body || "";
      const plainBody = (() => {
        const node = document.createElement("div");
        node.innerHTML = rawBody;
        if (id === "crime-stats") {
          const cards = Array.from(node.querySelectorAll(".crime-stat-card"));
          if (cards.length) {
            return cards.map((card) => [
              card.querySelector(":scope > span")?.textContent.trim(),
              card.querySelector(":scope > strong")?.textContent.trim(),
              card.querySelector(":scope > em")?.textContent.trim()
            ].filter(Boolean).join("\n")).join("\n\n");
          }
          const flat = (node.textContent || "").replace(/\s+/g, " ").trim();
          const markers = [...flat.matchAll(/คดีอุกฉกรรจ์และสะเทือนขวัญ|คดีเกี่ยวกับทรัพย์|คดียาเสพติด|อุบัติเหตุจราจร/g)];
          if (markers.length > 1) return markers.map((match, index) => {
            const end = markers[index + 1]?.index ?? flat.length;
            const detail = flat.slice(match.index + match[0].length, end).trim();
            const value = detail.match(/^\d[\d,]*\s*(?:คดี|ครั้ง)/)?.[0] || "";
            return [match[0], value, detail.slice(value.length).trim()].filter(Boolean).join("\n");
          }).join("\n\n");
        }
        const blocks = Array.from(node.children).flatMap((child) => {
          if (/^(UL|OL)$/.test(child.tagName)) return Array.from(child.children).map((item) => item.textContent.trim());
          return [(child.innerText || child.textContent || "").trim()];
        }).filter(Boolean);
        return (blocks.length ? blocks.join("\n\n") : node.textContent || "").trim();
      })();
      return `
        <div class="page-content-section-item page-content-summary-card" data-section-id="${id}">
          <div class="page-content-summary-copy">
            <strong>${escapeHtml(section.title || label)}</strong>
            <p>${escapeHtml(plainBody || "ยังไม่มีเนื้อหา")}</p>
          </div>
          <button type="button" class="btn btn-light small" data-edit-page-section="${id}">✏️ แก้ไข</button>
          <input type="hidden" name="section-title-${id}" value="${escapeHtml(section.title || label)}" />
          <textarea hidden name="section-body-${id}">${escapeHtml(rawBody)}</textarea>
          ${id === "crime-stats" ? `<input type="hidden" name="section-stats-${id}" value="${escapeHtml(JSON.stringify(normalizeCrimeStats(section.stats, rawBody)))}" />` : ""}
        </div>`;
    }).join("");
  }

  const pageContentEditModal = document.getElementById("pageContentEditModal");
  const pageContentEditForm = document.getElementById("pageContentEditForm");
  let pageContentEditTarget = null;

  document.getElementById("editPageDetailsButton")?.addEventListener("click", () => {
    pageContentEditTarget = { type: "page" };
    document.getElementById("pageContentEditTitle").textContent = "แก้ไขหัวข้อและรายละเอียดหน้า";
    document.getElementById("pageContentEditHeadingField").hidden = false;
    document.getElementById("pageContentEditDescriptionField").hidden = false;
    document.getElementById("crimeStatsEditor").hidden = true;
    document.getElementById("aboutFactsEditor").hidden = true;
    document.getElementById("pageContentEditBodyField").hidden = true;
    document.getElementById("pageContentEditHeading").value = pageContentTitleInput.value;
    document.getElementById("pageContentEditDescription").value = pageContentDescriptionInput.value;
    pageContentEditModal.hidden = false;
  });

  pageContentSectionList?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit-page-section]");
    if (!button) return;
    const id = button.dataset.editPageSection;
    const card = button.closest("[data-section-id]");
    const bodyPreview = card.querySelector(".page-content-summary-copy p").textContent === "ยังไม่มีเนื้อหา"
      ? ""
      : card.querySelector(".page-content-summary-copy p").textContent;
    const bodyInput = card.querySelector(`textarea[name="section-body-${id}"]`);
    pageContentEditTarget = { type: "section", id, card, originalBody: bodyPreview, originalHtml: bodyInput?.value || "" };
    document.getElementById("pageContentEditTitle").textContent = `แก้ไขเนื้อหา: ${card.querySelector(".page-content-summary-copy strong").textContent}`;
    document.getElementById("pageContentEditHeadingField").hidden = false;
    document.getElementById("pageContentEditDescriptionField").hidden = true;
    const isCrimeStats = id === "crime-stats";
    const isAboutHistory = id === "history";
    document.getElementById("crimeStatsEditor").hidden = !isCrimeStats;
    document.getElementById("aboutFactsEditor").hidden = !isAboutHistory;
    document.getElementById("pageContentEditBodyField").hidden = isCrimeStats;
    document.getElementById("pageContentEditHeading").value = card.querySelector(`input[name="section-title-${id}"]`).value;
    document.getElementById("pageContentEditBody").value = bodyPreview;
    if (isAboutHistory) {
      const holder = document.createElement("div");
      holder.innerHTML = bodyInput?.value || "";
      const factCards = [...holder.querySelectorAll('div[style*="background:#f8fbff"]')].slice(0, 3);
      factCards.forEach((factCard, index) => {
        document.getElementById(`aboutFactLabel${index + 1}`).value = factCard.querySelector("span")?.textContent.trim() || "";
        document.getElementById(`aboutFactValue${index + 1}`).value = factCard.querySelector("strong")?.textContent.trim() || "";
      });
    }
    if (isCrimeStats) {
      const statsField = card.querySelector(`input[name="section-stats-${id}"]`);
      let stats = {};
      try { stats = JSON.parse(statsField.value); } catch (error) { stats = readCrimeStats(card.querySelector(`textarea[name="section-body-${id}"]`).value); }
      const normalized = normalizeCrimeStats(stats, card.querySelector(`textarea[name="section-body-${id}"]`).value);
      document.getElementById("crimeStatViolent").value = normalized.violent;
      document.getElementById("crimeStatPropertyTotal").value = normalized.propertyTotal;
      document.getElementById("crimeStatPropertyArrested").value = normalized.propertyArrested;
      document.getElementById("crimeStatDrugTotal").value = normalized.drugTotal;
      document.getElementById("crimeStatDrugProsecuted").value = normalized.drugProsecuted;
      document.getElementById("crimeStatTrafficCurrent").value = normalized.trafficCurrent;
      document.getElementById("crimeStatTrafficPrevious").value = normalized.trafficPrevious ?? "";
    }
    pageContentEditModal.hidden = false;
  });

  pageContentEditForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!pageContentEditTarget) return;
    const heading = document.getElementById("pageContentEditHeading").value.trim();
    if (pageContentEditTarget.type === "page") {
      pageContentTitleInput.value = heading;
      pageContentDescriptionInput.value = document.getElementById("pageContentEditDescription").value.trim();
      document.getElementById("pageContentTitlePreview").textContent = heading || "หัวข้อหน้า";
      document.getElementById("pageContentDescriptionPreview").textContent = pageContentDescriptionInput.value || "ยังไม่มีรายละเอียดสรุป";
    } else {
      const { id, card } = pageContentEditTarget;
      const text = document.getElementById("pageContentEditBody").value.trim();
      card.querySelector(`input[name="section-title-${id}"]`).value = heading;
      if (id === "crime-stats") {
        const readValue = (inputId, allowBlank = false) => {
          const raw = document.getElementById(inputId).value.trim();
          if (allowBlank && raw === "") return null;
          const value = Number(raw);
          return Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
        };
        if (readValue("crimeStatPropertyArrested") > readValue("crimeStatPropertyTotal") ||
            readValue("crimeStatDrugProsecuted") > readValue("crimeStatDrugTotal")) {
          window.alert("จำนวนที่จับกุมหรือดำเนินคดีแล้ว ต้องไม่มากกว่าจำนวนคดีทั้งหมด");
          return;
        }
        const stats = normalizeCrimeStats({
          violent: readValue("crimeStatViolent"),
          propertyTotal: readValue("crimeStatPropertyTotal"),
          propertyArrested: readValue("crimeStatPropertyArrested"),
          drugTotal: readValue("crimeStatDrugTotal"),
          drugProsecuted: readValue("crimeStatDrugProsecuted"),
          trafficCurrent: readValue("crimeStatTrafficCurrent"),
          trafficPrevious: readValue("crimeStatTrafficPrevious", true)
        });
        card.querySelector(`input[name="section-stats-${id}"]`).value = JSON.stringify(stats);
        const preview = `คดีอุกฉกรรจ์ ${stats.violent} · คดีทรัพย์ ${stats.propertyArrested}/${stats.propertyTotal} จับกุม · ยาเสพติด ${stats.drugProsecuted}/${stats.drugTotal} ดำเนินคดี · อุบัติเหตุ ${stats.trafficCurrent} ครั้ง${stats.trafficPrevious === null ? "" : ` (ปีก่อน ${stats.trafficPrevious} ครั้ง)`}`;
        card.querySelector(".page-content-summary-copy p").textContent = preview;
      } else if (id === "history") {
        const bodyField = card.querySelector(`textarea[name="section-body-${id}"]`);
        let updatedHtml = pageContentEditTarget.originalHtml;
        if (text !== pageContentEditTarget.originalBody) {
          updatedHtml = mergeEditedTextIntoMarkup(updatedHtml, pageContentEditTarget.originalBody, text);
        }
        const holder = document.createElement("div");
        holder.innerHTML = updatedHtml;
        const factCards = [...holder.querySelectorAll('div[style*="background:#f8fbff"]')].slice(0, 3);
        factCards.forEach((factCard, index) => {
          const label = document.getElementById(`aboutFactLabel${index + 1}`).value.trim();
          const value = document.getElementById(`aboutFactValue${index + 1}`).value.trim();
          const labelNode = factCard.querySelector("span");
          const valueNode = factCard.querySelector("strong");
          if (labelNode) labelNode.textContent = label;
          if (valueNode) valueNode.textContent = value;
        });
        bodyField.value = holder.innerHTML;
        card.querySelector(".page-content-summary-copy p").textContent = getMarkupTextLines(holder.innerHTML).join(" ") || "ยังไม่มีเนื้อหา";
      } else if (text !== pageContentEditTarget.originalBody) {
        card.querySelector(`textarea[name="section-body-${id}"]`).value = mergeEditedTextIntoMarkup(
          pageContentEditTarget.originalHtml,
          pageContentEditTarget.originalBody,
          text
        );
        card.querySelector(".page-content-summary-copy p").textContent = text || "ยังไม่มีเนื้อหา";
      }
      card.querySelector(".page-content-summary-copy strong").textContent = heading;
    }
    pageContentEditModal.hidden = true;
    pageContentEditTarget = null;
  });

  if (pageContentSelect) {

    pageContentSelect.addEventListener("change", () => {

      loadPageContentEditor(pageContentSelect.value);

    });

  }



  if (savePageContentButton) {

    savePageContentButton.addEventListener("click", () => {

      const selectedPage = pageContentSelect?.value || "about";

      const currentData = getPageContentData();

      const sections = {};



      pageContentSectionList?.querySelectorAll("[data-section-id]").forEach((sectionNode) => {

        const sectionId = sectionNode.dataset.sectionId;

        const titleInput = sectionNode.querySelector(`input[name="section-title-${sectionId}"]`);

        const visualEditor = sectionNode.querySelector(".wysiwyg-visual-editor");

        const bodyInput = sectionNode.querySelector(`textarea[name="section-body-${sectionId}"]`);

        const statsInput = sectionNode.querySelector(`input[name="section-stats-${sectionId}"]`);



        const finalBody = (visualEditor && visualEditor.style.display !== "none")

          ? visualEditor.innerHTML.trim()

          : (bodyInput ? bodyInput.value.trim() : "");



        const sectionData = {
          title: titleInput ? titleInput.value.trim() : "",
          body: finalBody
        };

        if (statsInput) {
          try {
            sectionData.stats = normalizeCrimeStats(JSON.parse(statsInput.value), finalBody);
          } catch (error) {
            sectionData.stats = readCrimeStats(finalBody);
          }
        }

        sections[sectionId] = sectionData;

      });



      currentData[selectedPage] = {

        pageTitle: pageContentTitleInput?.value?.trim() || "",

        pageDescription: pageContentDescriptionInput?.value?.trim() || "",

        sections

      };



      savePageContentData(currentData);

      applyPageContentOverrides();

      window.alert(`บันทึกเนื้อหาหน้าสำหรับ ${pageContentMetadata[selectedPage]?.label || selectedPage} แล้ว`);

    });

  }



  if (pageContentSelect) {

    loadPageContentEditor(pageContentSelect.value);

  }



  if (documentMenuSelector) {

    documentMenuSelector.querySelectorAll("button[data-menu-key]").forEach((button) => {

      button.addEventListener("click", () => {

        documentMenuSelector.querySelectorAll("button[data-menu-key]").forEach((item) => item.classList.remove("is-active"));

        button.classList.add("is-active");



        const source = getDocumentData();

        const label = menuItemsMap[button.dataset.menuKey] || "เกี่ยวกับ สภ.";

        const parsed = parseMainMenuMap(source.mainMenu || "");

        const selectedItems = String(parsed[label] || defaultMenuFallbacks[label]?.join(", ") || "")

          .split(",")

          .map((item) => item.trim())

          .filter(Boolean);



        renderDocumentMenuItemsList(selectedItems);

      });

    });

  }



  if (editDocumentButton) {

    editDocumentButton.addEventListener("click", () => {

      syncDocumentForm(getDocumentData());

      if (documentModal) documentModal.hidden = false;

      if (documentModalForm) setFormReadOnlyState(documentModalForm, false);

    });

  }



  if (editDocumentMenuButton) {

    editDocumentMenuButton.addEventListener("click", () => {

      syncDocumentForm(getDocumentData());

      if (documentMenuModal) documentMenuModal.hidden = false;

      if (documentMenuModalForm) setFormReadOnlyState(documentMenuModalForm, false);

    });

  }



  if (addDocumentMenuItemButton && documentMenuItemsList) {

    addDocumentMenuItemButton.addEventListener("click", () => {

      const currentRows = documentMenuItemsList.querySelectorAll(".menu-item-row").length;

      const row = document.createElement("div");

      row.className = "menu-item-row";

      row.style.display = "flex";

      row.style.alignItems = "center";

      row.style.gap = "8px";

      row.innerHTML = `

        <input type="text" data-submenu-item-input="${currentRows}" value="" placeholder="ชื่อเมนูย่อย" style="flex:1;" />

        <button type="button" class="btn btn-light small" data-remove-submenu-item="${currentRows}" style="min-width:48px;">ลบ</button>

      `;

      documentMenuItemsList.appendChild(row);

    });

  }



  documentMenuItemsList?.addEventListener("click", (event) => {

    const target = event.target;

    if (!(target instanceof HTMLElement)) return;



    const removeIndex = target.dataset.removeSubmenuItem;

    if (removeIndex === undefined) return;



    const row = target.closest(".menu-item-row");

    if (!row) return;



    row.remove();

    documentMenuItemsList.querySelectorAll("[data-submenu-item-input]").forEach((input, index) => {

      input.dataset.submenuItemInput = String(index);

      input.closest(".menu-item-row")?.querySelector("[data-remove-submenu-item]")?.setAttribute("data-remove-submenu-item", String(index));

    });

  });



  if (documentModalForm) {

    documentModalForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const formData = new FormData(documentModalForm);

      const current = getDocumentData();

      const payload = {

        ...current,

        emergency: String(formData.get("emergency") || "191"),

        stationPhone: String(formData.get("stationPhone") || "0XX-XXX-XXXX"),

        stationName: String(formData.get("stationName") || "สถานีตำรวจภูธรกระสัง"),

        heroText: String(formData.get("heroText") || ""),

        mission: String(formData.get("mission") || "")

      };

      saveDocumentData(payload);

      syncDocumentForm(payload);

      if (documentModal) documentModal.hidden = true;

      if (documentModalForm) setFormReadOnlyState(documentModalForm, true);

      window.alert("บันทึกข้อมูลหลักเรียบร้อยแล้ว");

    });

  }



  if (documentMenuModalForm) {

    documentMenuModalForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const source = getDocumentData();

      const menuMap = parseMainMenuMap(source.mainMenu || "");

      const selected = documentMenuSelector?.querySelector(".is-active")?.dataset.menuKey || "about";

      const label = menuItemsMap[selected] || "เกี่ยวกับ สภ.";

      const values = Array.from(documentMenuItemsList?.querySelectorAll("input[data-submenu-item-input]") || [])

        .map((input) => String(input.value || "").trim())

        .filter(Boolean);



      menuMap[label] = values.join(", ");



      const payload = {

        ...source,

        mainMenu: buildMainMenuText(menuMap)

      };

      saveDocumentData(payload);

      syncDocumentForm(payload);

      if (documentMenuModal) documentMenuModal.hidden = true;

      if (documentMenuModalForm) setFormReadOnlyState(documentMenuModalForm, true);

      window.alert("บันทึกข้อมูลย่อยเรียบร้อยแล้ว");

    });

  }



  if (documentForm) setFormReadOnlyState(documentForm, true);

  if (documentMenuForm) setFormReadOnlyState(documentMenuForm, true);

  if (documentModalForm) setFormReadOnlyState(documentModalForm, true);

  if (documentMenuModalForm) setFormReadOnlyState(documentMenuModalForm, true);



  syncDocumentForm(getDocumentData());



  const menuToggle = document.querySelector(".menu-toggle");

  const nav = document.querySelector(".main-nav");



  if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {

      const isOpen = nav.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

  }



  document.querySelectorAll(".nav-item.has-menu").forEach((item) => {

    item.addEventListener("click", (event) => {

      if (window.innerWidth <= 980) {

        const dropdown = item.querySelector(".dropdown");

        if (dropdown) {

          const isOpen = item.classList.toggle("open");

          dropdown.style.display = isOpen ? "block" : "none";

        }

      }

    });

  });



  const loginForm = document.getElementById("loginForm");

  if (loginForm) {

    const emailLabel = loginForm.querySelector("#username")?.parentElement.querySelector("span");
    if (emailLabel) emailLabel.textContent = "อีเมลผู้ดูแล";

    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
      const message = document.getElementById("loginMessage");
      message.textContent = "";
      message.classList.remove("error");
      try {
        await window.KrasangBackend?.ready;
        const { data } = await window.KrasangBackend.signIn(email, password);
        sessionStorage.setItem("krasang_staff_user", data.user.email || email);
        window.location.href = "staff.html";
      } catch (error) {
        const errorMessages = {
          "auth/invalid-credential": "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
          "auth/user-not-found": "ไม่พบชื่อผู้ใช้งานนี้",
          "auth/wrong-password": "รหัสผ่านไม่ถูกต้อง",
          "auth/invalid-email": "รูปแบบอีเมลไม่ถูกต้อง",
          "auth/too-many-requests": "พยายามเข้าสู่ระบบบ่อยเกินไป กรุณารอสักครู่",
          "auth/network-request-failed": "ไม่สามารถเชื่อมต่อระบบได้ กรุณาตรวจสอบอินเทอร์เน็ต",
          "auth/user-disabled": "บัญชีผู้ใช้นี้ถูกปิดใช้งาน"
        };
        message.textContent = errorMessages[error.code] || error.message || "ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง";
        message.classList.add("error");
      }
    });

  }



  const logoutButton = document.getElementById("logoutBtn");

  if (logoutButton) {

    logoutButton.addEventListener("click", async () => {
      sessionStorage.removeItem("krasang_staff_user");
      await window.KrasangBackend?.signOut();
      window.location.href = "login.html";
    });

  }



  renderNewsCards();

  renderNewsArticle();
  initHomeNewsFilter();



  const publishNewsButton = document.getElementById("publishNewsButton");

  const newsModal = document.getElementById("newsModalBackdrop");

  const newsForm = document.getElementById("newsForm");
  const newsModalTitle = document.getElementById("newsModalTitle");
  const newsImagePreview = document.getElementById("newsImagePreview");



  const openNewsModal = (newsIndex = null) => {

    if (newsModal) {

      newsModal.hidden = false;

    }

    if (!newsForm) return;
    newsForm.reset();
    delete newsForm.dataset.editIndex;
    delete newsForm.dataset.existingImage;
    if (newsImagePreview) {
      newsImagePreview.hidden = true;
      newsImagePreview.style.backgroundImage = "";
    }
    if (newsIndex === null || newsIndex === undefined) {
      if (newsModalTitle) newsModalTitle.textContent = "เขียนโพสต์ข่าว";
      return;
    }
    const item = getNewsData()[Number(newsIndex)];
    if (!item) return;
    newsForm.dataset.editIndex = String(newsIndex);
    newsForm.dataset.existingImage = item.image || "";
    if (newsImagePreview && item.image) {
      newsImagePreview.hidden = false;
      newsImagePreview.style.backgroundImage = `url("${item.image.replaceAll('"', "%22")}")`;
    }
    newsForm.elements.namedItem("tag").value = item.tag || "ข่าวป้องกันปราบปราม";
    newsForm.elements.namedItem("title").value = item.title || "";
    newsForm.elements.namedItem("description").value = item.description || "";
    newsForm.elements.namedItem("content").value = item.content || item.description || "";
    newsForm.elements.namedItem("author").value = item.author || "Admin";
    if (newsModalTitle) newsModalTitle.textContent = "แก้ไขโพสต์ข่าว";

  };



  const closeNewsModal = () => {

    if (newsModal) {

      newsModal.hidden = true;

    }

    if (newsForm) {

      newsForm.reset();
      delete newsForm.dataset.editIndex;
      delete newsForm.dataset.existingImage;

    }
    if (newsImagePreview) {
      newsImagePreview.hidden = true;
      newsImagePreview.style.backgroundImage = "";
    }
    if (newsModalTitle) newsModalTitle.textContent = "เขียนโพสต์ข่าว";

  };



  if (publishNewsButton) {

    publishNewsButton.addEventListener("click", openNewsModal);

  }

  document.querySelectorAll(".news-stack").forEach((stack) => {
    stack.addEventListener("click", (event) => {
      const editButton = event.target.closest("[data-edit-news-index]");
      if (editButton) openNewsModal(Number(editButton.dataset.editNewsIndex));
      const deleteButton = event.target.closest("[data-delete-news-index]");
      if (!deleteButton) return;
      const newsIndex = Number(deleteButton.dataset.deleteNewsIndex);
      const items = getNewsData();
      const item = items[newsIndex];
      if (!item || !window.confirm(`ลบข่าว “${item.title || "ข่าวนี้"}” ใช่หรือไม่`)) return;
      items.splice(newsIndex, 1);
      saveNewsData(items);
      renderNewsCards();
    });
  });

  newsForm?.elements.namedItem("image")?.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file || !newsImagePreview) return;
    const preview = await compressImageFile(file, 900, 600, 0.82);
    newsImagePreview.style.backgroundImage = `url("${preview.replaceAll('"', "%22")}")`;
    newsImagePreview.hidden = false;
  });



  document.querySelectorAll("[data-close-news-modal]").forEach((button) => {

    button.addEventListener("click", closeNewsModal);

  });



  document.querySelectorAll("[data-close-modal]").forEach((button) => {

    button.addEventListener("click", () => {

      const target = button.dataset.closeModal;

      const modal = target ? document.getElementById(target) : null;

      if (modal) modal.hidden = true;

      const modalForm = modal ? modal.querySelector("form") : null;

      if (modalForm && target !== "pageContentEditModal") setFormReadOnlyState(modalForm, true);

    });

  });



  document.querySelectorAll("[data-open-modal]").forEach((button) => {

    button.addEventListener("click", () => {

      const target = button.dataset.openModal;

      const modal = target ? document.getElementById(target) : null;

      if (modal) modal.hidden = false;

      const modalForm = modal ? modal.querySelector("form") : null;

      if (modalForm) setFormReadOnlyState(modalForm, false);

    });

  });



  if (newsForm) {

    newsForm.addEventListener("submit", async (event) => {

      event.preventDefault();



      const formData = new FormData(newsForm);

      const tag = String(formData.get("tag") || "ประชาสัมพันธ์").trim();

      const title = String(formData.get("title") || "").trim();

      const description = String(formData.get("description") || "").trim();

      const content = String(formData.get("content") || "").trim();

      const author = String(formData.get("author") || "Admin").trim() || "Admin";

      const imageFile = formData.get("image");



      if (!title || !content) {

        return;

      }



      let imageData = newsForm.dataset.existingImage || "";

      if (imageFile && typeof imageFile !== "string" && imageFile.size > 0) {

        imageData = await compressImageFile(imageFile, 1600, 1100, 0.86);

      }



      const items = getNewsData();

      const editedIndex = Number(newsForm.dataset.editIndex);
      const previous = Number.isInteger(editedIndex) ? items[editedIndex] : null;
      const post = {
        tag,
        title,
        description: description || content.split(/\s+/).slice(0, 32).join(" "),
        content,
        author,
        date: previous?.date || new Date().toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" }),
        image: imageData || "",
        imageClass: previous?.imageClass || ["news-1", "news-2", "news-3"][items.length % 3]
      };
      if (previous) items[editedIndex] = post;
      else items.unshift(post);



      saveNewsData(items.slice(0, 9));

      renderNewsCards();
      adminHomepagePreview?.contentWindow?.renderNewsCards?.();
      adminHomepagePreview?._updatePreviewHeight?.();

      closeNewsModal();

    });

  }



  const addQuickItemButton = document.getElementById("addQuickItem");

  const quickAddModal = document.getElementById("quickAddModal");

  const quickAddForm = document.getElementById("quickAddForm");



  if (addQuickItemButton) {

    addQuickItemButton.addEventListener("click", () => {

      if (quickAddModal) quickAddModal.hidden = false;

    });

  }



  if (quickAddForm) {

    quickAddForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const formData = new FormData(quickAddForm);

      const title = String(formData.get("title") || "").trim();

      const detail = String(formData.get("detail") || "").trim();

      const status = String(formData.get("status") || "เปิด").trim();

      if (!title) return;



      const services = getServiceData();

      services.unshift({ title, detail: detail || "เพิ่มจากเมนูหลัก", status });

      saveServiceData(services.slice(0, 8));

      renderServices();

      quickAddForm.reset();

      if (quickAddModal) quickAddModal.hidden = true;

    });

  }



  const addServiceItemButton = document.getElementById("addServiceItem");

  const serviceModal = document.getElementById("serviceModalBackdrop");

  const serviceModalForm = document.getElementById("serviceModalForm");



  if (addServiceItemButton) {

    addServiceItemButton.addEventListener("click", () => {

      if (serviceModal) serviceModal.hidden = false;

    });

  }



  if (serviceModalForm) {

    serviceModalForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const formData = new FormData(serviceModalForm);

      const title = String(formData.get("title") || "").trim();

      const detail = String(formData.get("detail") || "").trim();

      const status = String(formData.get("status") || "เปิด").trim();

      if (!title || !detail) return;



      const services = getServiceData();

      services.unshift({ title, detail, status });

      saveServiceData(services.slice(0, 8));

      renderServices();

      serviceModalForm.reset();

      if (serviceModal) serviceModal.hidden = true;

    });

  }



  const addReportEntryButton = document.getElementById("addReportEntry");

  if (addReportEntryButton) {

    addReportEntryButton.addEventListener("click", () => {

      const rows = readReportRows();

      const currentKey = rows.length ? rows[rows.length - 1].key : "sound";

      rows.push(createEmptyReportRow(currentKey));

      renderReportRows(rows);

    });

  }



  const reportEntriesContainer = document.getElementById("reportEntriesContainer");

  if (reportEntriesContainer) {

    reportEntriesContainer.addEventListener("click", (event) => {

      const button = event.target.closest(".remove-report-btn");

      if (!button) return;



      const index = Number(button.dataset.removeIndex);

      const rows = readReportRows();

      rows.splice(index, 1);

      renderReportRows(rows);

    });

  }



  const reportForm = document.getElementById("reportForm");

  if (reportForm) {

    reportForm.addEventListener("submit", (event) => {

      event.preventDefault();



      const rows = readReportRows();

      const updated = defaultReportData.map((item) => {

        const itemRows = rows.filter((row) => row.key === item.key && (row.title || row.place || row.date || row.time));

        if (itemRows.length) {

          return {

            ...item,

            entries: itemRows.map((row) => ({

              title: row.title || item.label,

              place: row.place || "-",

              date: row.date || "-",

              time: row.time || "-",

              status: row.status || "รออนุมัติ",

              image: row.image || ""

            }))

          };

        }

        return item;

      });



      saveReportData(updated);

      renderReportCards();



      const status = document.getElementById("reportFormStatus");

      if (status) {

        status.textContent = "บันทึกข้อมูลเรียบร้อยแล้ว";

        status.classList.add("success");

      }

    });

  }



    // Handle public complaint form in services.html

  const publicComplaintForm = document.getElementById("publicComplaintForm");

  const complaintFormStatus = document.getElementById("complaintFormStatus");

  if (publicComplaintForm) {

    publicComplaintForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const randomId = Math.floor(1000 + Math.random() * 9000);

      const trackingCode = `KS-2568-${randomId}`;



      if (complaintFormStatus) {

        complaintFormStatus.innerHTML = `

          <div style="background:#eafaf0;border:1px solid #a7f3d0;padding:16px 20px;border-radius:14px;color:#047857;margin-top:14px;">

            <strong style="display:block;font-size:1.05rem;">✓ ได้รับเรื่องร้องเรียนเรียบร้อยแล้ว</strong>

            <p style="margin:6px 0 0;font-size:0.9rem;">หมายเลขติดตามเรื่อง: <strong>${trackingCode}</strong> ทางเจ้าหน้าที่ สภ.กระสัง จะดำเนินการตรวจสอบและติดต่อกลับโดยเร็ว</p>

          </div>

        `;

      }

      publicComplaintForm.reset();

    });

  }



  // Interactive search button on all pages

  const searchButtons = document.querySelectorAll(".search-btn");

  searchButtons.forEach((btn) => {

    btn.addEventListener("click", (e) => {

      if (btn.tagName === "BUTTON") {

        e.preventDefault();

        window.location.href = "services.html";

      }

    });

  });
  // Wire up logo & station image inputs in modal

  const modalLogoFile = document.getElementById("modalLogoFileInput");

  const modalLogoUrl = document.getElementById("modalLogoUrlInput");

  const modalResetLogo = document.getElementById("modalResetLogoBtn");



  if (modalLogoFile) {

    modalLogoFile.addEventListener("change", async (e) => {

      const file = e.target.files && e.target.files[0];

      if (file) {

        const compressed = await compressImageFile(file, 300, 300, 0.9);

        if (modalLogoUrl) modalLogoUrl.value = compressed;

        updateStationPreviews({ ...getStationData(), logoUrl: compressed });

      }

    });

  }



  if (modalLogoUrl) {

    modalLogoUrl.addEventListener("input", (e) => {

      updateStationPreviews({ ...getStationData(), logoUrl: e.target.value.trim() });

    });

  }



  if (modalResetLogo) {

    modalResetLogo.addEventListener("click", () => {

      if (modalLogoUrl) modalLogoUrl.value = "";

      if (modalLogoFile) modalLogoFile.value = "";

      updateStationPreviews({ ...getStationData(), logoUrl: "" });

    });

  }



  const modalImageFile = document.getElementById("modalImageFileInput");

  const modalImageUrl = document.getElementById("modalStationImageUrlInput");

  const modalResetImage = document.getElementById("modalResetImageBtn");



  if (modalImageFile) {

    modalImageFile.addEventListener("change", async (e) => {

      const file = e.target.files && e.target.files[0];

      if (file) {

        const compressed = await compressImageFile(file, 1600, 900, 0.85);

        if (modalImageUrl) modalImageUrl.value = compressed;

        updateStationPreviews({ ...getStationData(), stationImageUrl: compressed });

      }

    });

  }



  if (modalImageUrl) {

    modalImageUrl.addEventListener("input", (e) => {

      updateStationPreviews({ ...getStationData(), stationImageUrl: e.target.value.trim() });

    });

  }



  if (modalResetImage) {

    modalResetImage.addEventListener("click", () => {

      if (modalImageUrl) modalImageUrl.value = "";

      if (modalImageFile) modalImageFile.value = "";

      updateStationPreviews({ ...getStationData(), stationImageUrl: "" });

    });

  }

  const modalAnnouncementFile = document.getElementById("modalAnnouncementFileInput");
  const modalAnnouncementUrl = document.getElementById("modalAnnouncementUrlInput");
  const modalAnnouncementLink = document.getElementById("modalAnnouncementLinkInput");
  const modalResetAnnouncement = document.getElementById("modalResetAnnouncementBtn");
  if (modalAnnouncementFile) {
    modalAnnouncementFile.addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const compressed = await compressImageFile(file, 1600, 900, 0.85);
      if (modalAnnouncementUrl) modalAnnouncementUrl.value = compressed;
      updateStationPreviews({ ...getStationData(), announcementImageUrl: compressed });
    });
  }
  if (modalAnnouncementUrl) {
    modalAnnouncementUrl.addEventListener("input", (event) => updateStationPreviews({ ...getStationData(), announcementImageUrl: event.target.value.trim() }));
  }
  if (modalAnnouncementLink) {
    modalAnnouncementLink.addEventListener("input", (event) => updateStationPreviews({ ...getStationData(), announcementLink: event.target.value.trim() }));
  }
  if (modalResetAnnouncement) {
    modalResetAnnouncement.addEventListener("click", () => {
      if (modalAnnouncementUrl) modalAnnouncementUrl.value = "";
      if (modalAnnouncementLink) modalAnnouncementLink.value = "";
      if (modalAnnouncementFile) modalAnnouncementFile.value = "";
      updateStationPreviews({ ...getStationData(), announcementImageUrl: "", announcementLink: "" });
    });
  }



  // Initial branding apply

  applyStationBranding();



});

