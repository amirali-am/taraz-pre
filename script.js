
// برای هر عکس، فقط ؟؟؟ را با مسیر فایل مثل images/yoga.jpg جایگزین کنید.
const photos = {
  club: ["؟؟؟","سالن تاراز"],
  coach1: ["؟؟؟","یاسمن چنانه، مربی بدنسازی"],
  coach2: ["؟؟؟","شادی علیدادی، مربی بدنسازی"],
  coach3: ["؟؟؟","ملیکا ملکی، مربی بدنسازی"],
  coach4: ["؟؟؟","طلعت آقاجری، مربی بدنسازی"],
  coach5: ["؟؟؟","هاجر محمدی، مربی پیلاتس"],
  coach6: ["؟؟؟","ملینا عالمی، مربی یوگا"],
  coach7: ["؟؟؟","نرگس خلیلی، مربی فیتنس"],
  coach8: ["؟؟؟","فاطمه حسینی، مربی ژیمناستیک"],
  coach9: ["؟؟؟","لیلا نقدی، مربی تکواندو"],
  coach10: ["؟؟؟","فهیمه رحیم‌زاده، مربی کیک بوکسینگ"],
  coach11: ["؟؟؟","بهار شهریسوند، مربی ایساتیس"],
  coach12: ["؟؟؟","شادی علیدادی، مربی فیتنس"],
  winner1: ["؟؟؟","قهرمان اول"],
  winner2: ["؟؟؟","قهرمان دوم"],
  winner3: ["؟؟؟","قهرمان سوم"],
  winner4: ["؟؟؟","یاسمن زارع"],
  winner5: ["؟؟؟","شبنم جعفری"],
  cafe: ["؟؟؟","بوفه تاراز"],
  cover: ["؟؟؟", "باشگاه ورزشی بانوان تاراز"],
  strength: ["؟؟؟", "تمرین بدنسازی بانوان"],
  pilates: ["؟؟؟", "کلاس پیلاتس"],
  yoga: ["؟؟؟", "کلاس یوگا"],
  fitness: ["؟؟؟","کلاس فیتنس"],
  gymnastics: ["؟؟؟","کلاس ژیمناستیک"],
  taekwondo: ["؟؟؟","کلاس تکواندو"],
  kickboxing: ["؟؟؟","کلاس کیک بوکسینگ"],
  isatis: ["؟؟؟","کلاس ایساتیس"],
};
for (const [id, [src, alt]] of Object.entries(photos)) {
  const box = document.getElementById(id);
  box.innerHTML =
    '<svg viewBox="0 0 24 24" role="img" aria-label="جای عکس ' +
    alt +
    '"><rect x="2" y="3" width="20" height="18" rx="3"/><circle cx="8" cy="9" r="2"/><path d="M3 19l5-5 3 3 5-6 6 6"/></svg>';
  if (src === "؟؟؟") continue;
  const img = new Image();
  img.alt = alt;
  img.decoding = "async";
  if (id === "cover") img.fetchPriority = "high";
  else img.loading = "lazy";
  img.onload = () => box.querySelector("svg")?.remove();
  img.onerror = () => img.remove();
  img.src = src;
  box.append(img);
}
const days = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];
// روزهای هر کلاس در HTML از شنبه (۰) تا جمعه (۶) شماره‌گذاری شده‌اند.
const tabs = document.querySelector(".tabs");
const timetable = document.getElementById("times");
const sessions = [...timetable.querySelectorAll("[data-days]")];
days.forEach((day, i) => {
  const button = document.createElement("button");
  button.textContent = day;
  button.setAttribute("aria-controls", "times");
  button.onclick = () => {
    for (const item of tabs.children)
      item.setAttribute("aria-pressed", String(item === button));
    for (const row of sessions)
      row.hidden = !row.dataset.days.split(" ").includes(String(i));
    timetable.querySelector("p").hidden = sessions.some(row => !row.hidden);
  };
  tabs.append(button);
});
tabs.firstElementChild.click();
timetable.classList.add("filtered");

const sports = document.getElementById("sports");
const previous = document.getElementById("prevSport");
const next = document.getElementById("nextSport");
const range = document.getElementById("sportRange");
const icons = {
  strength:"M1 12h22M4 8v8m3-11v14M17 5v14m3-11v8",
  pilates:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M3 9q9 6 18 0M3 14q9 6 18 0",
  yoga:"M12 21Q3 14 12 3q9 11 0 18ZM8 10 2 8q0 12 10 13Q22 20 22 8l-6 2",
  fitness:"M2 12h5l3-9 4 18 3-9h5",
  gymnastics:"M7 2v10m10-10v10M11 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0m10 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  taekwondo:"M10 3a2 2 0 1 1-4 0 2 2 0 1 1 4 0M3 11l5-4 5 6 8-8M13 13l-6 9M8 7l7 1",
  kickboxing:"M7 18Q2 14 3 9q1-3 4 0V6q0-4 6-4t7 5q1 7-3 11ZM7 18v4h10v-4M7 9v3",
  isatis:"M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"
};
for (const [id,path] of Object.entries(icons)) {
  document.getElementById(id).parentElement.insertAdjacentHTML("afterbegin",
    '<svg class="sport-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>');
}
const fa = n => n.toLocaleString("fa-IR");
let stride, visible, first;
function updateRange() {
  const total = sports.children.length;
  first = Math.min(total-visible, Math.round(Math.abs(sports.scrollLeft)/stride));
  previous.disabled = first === 0;
  next.disabled = first + visible >= total;
  const label = fa(first+1) + (visible > 1 ? " تا " + fa(first+visible) : "") + " از " + fa(total);
  if (range.value !== label) range.value = label;
}
function measureSports() {
  const gap = parseFloat(getComputedStyle(sports).columnGap);
  stride = sports.firstElementChild.getBoundingClientRect().width + gap;
  visible = Math.round((sports.clientWidth+gap)/stride);
  updateRange();
}
previous.onclick = () => sports.scrollTo({left:-(first-1)*stride});
next.onclick = () => sports.scrollTo({left:-(first+1)*stride});
sports.addEventListener("scroll",updateRange,{passive:true});
window.addEventListener("resize",measureSports);
measureSports();

const roster = document.getElementById("coachList");
const searchCoach = document.getElementById("coachSearch");
const sportFilter = document.getElementById("coachSport");
const backCoach = document.getElementById("coachPrev");
const forwardCoach = document.getElementById("coachNext");
const coachStatus = document.getElementById("coachCount");
const normalizeName = text => text.replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/[\s\u200c]/g,"");
const coaches = Array.from(roster.children, card => ({
  card,
  name: normalizeName(card.querySelector("summary").firstChild.textContent),
  sport: card.querySelector("sub").textContent.replace(/^مربی /,"")
}));
for (const sport of new Set(coaches.map(item => item.sport))) {
  sportFilter.add(new Option(sport, sport));
}
let matches = coaches;
function measureCoaches() {
  const total = matches.length;
  const style = getComputedStyle(roster);
  const columns = Number(style.getPropertyValue("--columns"));
  const step = (roster.clientWidth + parseFloat(style.columnGap)) / columns;
  const start = Math.round(Math.abs(roster.scrollLeft) / step);
  const end = Math.min(start + columns, total);
  backCoach.disabled = !start;
  forwardCoach.disabled = end >= total;
  const label = !total ? "پیدا نشد" : total <= columns ? fa(total)+" مربی" :
    fa(start+1)+" تا "+fa(end)+" از "+fa(total);
  if (coachStatus.value !== label) coachStatus.value = label;
}
function filterCoaches() {
  const query = normalizeName(searchCoach.value);
  matches = coaches.filter(({card,name,sport}) => {
    card.hidden = !name.includes(query) || !!sportFilter.value && sportFilter.value !== sport;
    card.querySelector("details").open = false;
    return !card.hidden;
  });
  roster.scrollTo({left:0,behavior:"instant"});
  measureCoaches();
}
function moveCoaches(direction) {
  const gap = parseFloat(getComputedStyle(roster).columnGap);
  roster.scrollBy({left:direction*(roster.clientWidth+gap)});
}
backCoach.onclick = () => moveCoaches(1);
forwardCoach.onclick = () => moveCoaches(-1);
searchCoach.oninput = sportFilter.onchange = filterCoaches;
roster.addEventListener("scroll",measureCoaches,{passive:true});
window.addEventListener("resize",measureCoaches);
filterCoaches();
    
const menu = document.getElementById("menu");
const nav = document.getElementById("links");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
nav.onclick = () => toggleMenu(false);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") toggleMenu(false);
});

// Content stays visible if animation or observation is unavailable.
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("arrived");
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.06 });

  document.querySelectorAll(".stats, main section").forEach(section => {
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      reveal.observe(section);
    }
  });
}
