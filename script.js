/* ===== Cafe Kafka — Editorial Menu Data ===== */

const sections = [
  {
    id: "espresso",
    num: "01",
    title: "بار اسپرسو",
    en: "Espresso Bar",
    items: [
      { name: "اسپرسو", price: "180T", desc: "دبل شات، ۴۰ میلی‌لیتر، با کریما طلایی" },
      { name: "ریستریتو", price: "200T", desc: "کوتاه، غلیظ، پرانرژی" },
      { name: "آمریکانو", price: "220T", desc: "اسپرسو با آب گرم تصفیه‌شده" },
      { name: "کاپوچینو", price: "260T", desc: "فوم شیر مخملی، پودر کاکائو", marker: true },
      { name: "لاته", price: "280T", desc: "شیر بخارپز و آرت لاته" },
      { name: "فلت وایت", price: "300T", desc: "نسبت بیشتر قهوه به شیر" },
      { name: "کورتادو", price: "270T", desc: "تعادل کامل، ریشه اسپانیایی" },
      { name: "موکا", price: "320T", desc: "شکلات تلخ ۷۰٪ و اسپرسو" }
    ]
  },
  {
    id: "cold",
    num: "02",
    title: "قهوه سرد",
    en: "Cold Coffee",
    items: [
      { name: "آیس آمریکانو", price: "240T", desc: "اسپرسو، یخ، آب سرد" },
      { name: "آیس لاته", price: "290T", desc: "شیر سرد، شات اسپرسو" },
      { name: "کلد برو", price: "320T", desc: "دم‌آوری ۱۸ ساعته در دمای اتاق", marker: true },
      { name: "نایترو کلد برو", price: "380T", desc: "گاز نیتروژن، بافت کرمی" },
      { name: "آیس موکا", price: "330T", desc: "قهوه سرد، شکلات، خامه" },
      { name: "اسپرسو تونیک", price: "300T", desc: "اسپرسو و تونیک تلخ" }
    ]
  },
  {
    id: "tea",
    num: "03",
    title: "چای و دمنوش",
    en: "Tea & Brews",
    items: [
      { name: "چای سیاه ایرانی", price: "150T", desc: "با هل و نبات، قوری سنتی" },
      { name: "چای سبز", price: "150T", desc: "سبک و گوارا" },
      { name: "ارل گری", price: "180T", desc: "عطر برگاموت، لطیف" },
      { name: "چای ماسالا", price: "260T", desc: "شیر، ادویه‌های گرم هندی", marker: true },
      { name: "دمنوش به‌لیمو", price: "180T", desc: "آرام‌بخش، بدون کافئین" },
      { name: "بابونه و عسل", price: "190T", desc: "برای شب‌های آرام" }
    ]
  },
  {
    id: "sweet",
    num: "04",
    title: "شیرینی",
    en: "Sweets & Bakery",
    items: [
      { name: "چیزکیک نیویورکی", price: "420T", desc: "با سس تمشک تازه", marker: true },
      { name: "براونی شکلاتی", price: "340T", desc: "شکلات تلخ، مغز گردو" },
      { name: "تیرامیسو", price: "450T", desc: "قهوه، ماسکارپونه، کاکائو" },
      { name: "کروسان کره‌ای", price: "220T", desc: "لایه‌لایه، تازه پخت روز" },
      { name: "رول دارچین", price: "260T", desc: "با فراستینگ پنیر خامه‌ای" },
      { name: "رد ولوت", price: "400T", desc: "کیک مخملی قرمز" },
      { name: "ماکارون (۲ عدد)", price: "180T", desc: "طعم‌های فرانسوی متنوع" },
      { name: "کیک پسته", price: "430T", desc: "خامه پسته، بافت اسفنجی" }
    ]
  },
  {
    id: "breakfast",
    num: "05",
    title: "صبحانه",
    en: "Breakfast",
    items: [
      { name: "املت کافکا", price: "380T", desc: "تخم‌مرغ، پنیر، سبزیجات تازه" },
      { name: "نان آووکادو", price: "450T", desc: "آووکادو، تخم‌مرغ آب‌پز، فلفل", marker: true },
      { name: "پنکیک", price: "400T", desc: "با شربت افرا و کره" },
      { name: "کاسه گرانولا", price: "360T", desc: "ماست، گرانولا، میوه فصل" },
      { name: "ساندویچ حلوم", price: "440T", desc: "پنیر حلوم کبابی، نان تست" },
      { name: "شکشوکا", price: "420T", desc: "تخم‌مرغ در سس گوجه، ادویه" }
    ]
  },
  {
    id: "signature",
    num: "06",
    title: "امضای کافکا",
    en: "Signature Drinks",
    items: [
      { name: "لاته زعفران", price: "480T", desc: "زعفران خالص، شیر، اسپرسو", marker: true },
      { name: "ماچا لاته", price: "450T", desc: "چای سبز ژاپنی درجه یک" },
      { name: "شکلات داغ بلژیکی", price: "420T", desc: "شکلات تلخ، خامه فرم" },
      { name: "لیموناد نعناع", price: "280T", desc: "لیموی تازه، نعناع، سودا" },
      { name: "آیس تی هلو", price: "300T", desc: "چای سرد، هلو، عسل" },
      { name: "موهیتو کافکا", price: "320T", desc: "نعناع، لیمو، یخ خردشده" }
    ]
  }
];

/* ===== Render Menu Sections ===== */

const menuMain = document.getElementById('menuMain');

const html = sections.map(section => `
  <section class="menu-section" data-section="${section.id}">
    <div class="chapter-head">
      <span class="chapter-num">${section.num}</span>
      <h2 class="chapter-title">${section.title}</h2>
      <span class="chapter-en">${section.en}</span>
    </div>
    <div class="items-grid">
      ${section.items.map(item => `
        <div class="item-row ${item.marker ? 'is-signature' : ''}">
          <div class="item-info">
            <span class="item-name">
              ${item.marker ? '<span class="marker"></span>' : ''}
              ${item.name}
            </span>
            <span class="item-desc">${item.desc}</span>
          </div>
          <span class="item-leader"></span>
          <span class="item-price" dir="ltr">${item.price}</span>
        </div>
      `).join('')}
    </div>
  </section>
`).join('');

menuMain.innerHTML = html;

/* ===== Filter Tabs ===== */

const tabs = document.querySelectorAll('.tab');
const sectionEls = document.querySelectorAll('.menu-section');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');

    const filter = tab.dataset.filter;

    sectionEls.forEach(sec => {
      const id = sec.dataset.section;
      if (filter === 'all' || id === filter) {
        sec.hidden = false;
      } else {
        sec.hidden = true;
      }
    });
  });
});

/* ===== Live Clock & Bilingual Date ===== */

const elClock     = document.getElementById('liveClock');
const elJalali    = document.getElementById('jalaliDate');
const elWeekday   = document.getElementById('weekday');
const elGregorian = document.getElementById('gregorianDate');

const jalaliFormatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

const weekdayFormatter = new Intl.DateTimeFormat('fa-IR', {
  weekday: 'long'
});

const gregorianFormatter = new Intl.DateTimeFormat('en-GB', {
  year: 'numeric',
  month: 'short',
  day: '2-digit'
});

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateClock() {
  const now = new Date();

  elClock.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  elJalali.textContent = jalaliFormatter.format(now);
  elWeekday.textContent = weekdayFormatter.format(now);
  elGregorian.textContent = gregorianFormatter.format(now);
}

updateClock();
setInterval(updateClock, 1000);