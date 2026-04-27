---
name: branding-site
description: בניית אתרי תדמית מקצועיים ב-HTML/CSS/JS טהור. השתמש בסקיל הזה בכל פעם שהמשתמש מבקש לבנות אתר תדמית, דף נחיתה, אתר עסקי, פורטפוליו, או כל אתר ייצוגי אחר — גם אם לא ציין במפורש "אתר תדמית". טריגרים: "בנה לי אתר", "צור דף נחיתה", "אתר לעסק שלי", "אתר פורטפוליו", "אתר ל...", "landing page", "אתר עבור".
---

# Branding Site Skill

אתרי תדמית מקצועיים ב-HTML/CSS/JS טהור — סגנון מודרני ואמיץ עם אנימציות GSAP ואייקוני Iconoir.

---

## תהליך עבודה — חובה לפעול בסדר הזה

### שלב 1 — קרא את קבצי התוכן

**`context.txt`** — קרא תמיד אם קיים. זהו הבסיס לכל המסרים השיווקיים והתוכן:
```bash
cat /mnt/user-data/uploads/context.txt 2>/dev/null || echo "לא קיים"
```
מתוכו תחלץ: שם העסק, תחום, קהל יעד, ערכי מותג, מסרים מרכזיים, USP, טון הדיבור.
**כל הכותרות, הסלוגנים והטקסטים באתר יתבססו על context.txt.**

**`website_content.txt`** — קרא אם קיים. מכיל תכנים שחולצו מצילום מסך של אתר קיים:
```bash
cat /mnt/user-data/uploads/website_content.txt 2>/dev/null || echo "לא קיים"
```
מתוכו תחלץ: מבנה המקטעים הקיים, טקסטים, רשימות שירותים, testimonials, פרטי קשר.
**השתמש בתוכן הזה כבסיס — אפשר לשפר ניסוח אך אל תמציא נתונים חדשים.**

> סדר עדיפויות לתוכן: `website_content.txt` (עובדות) ← `context.txt` (מסרים) ← יצירה חופשית (רק אם חסר)

### שלב 2 — סרוק את `/mnt/user-data/uploads/`
```bash
ls /mnt/user-data/uploads/
```
- `logo.*` → חלץ פלטת צבעים (צבע ראשי + משני)
- תמונות (`*.jpg`, `*.png`, `*.webp`) → רשום ושייך לסקשנים
- שאר הקבצים → התעלם (כבר נקראו בשלב 1)

### שלב 3 — קבע פלטת צבעים מהלוגו
- `--color-primary` — הצבע הראשי (מהלוגו)
- `--color-secondary` — הצבע המשני (מהלוגו)
- `--color-bg`, `--color-text`, `--color-muted` — על בסיס הפלטה

### שלב 4 — תכנן את המבנה
קבע אילו סקשנים נדרשים לפי `website_content.txt` / `context.txt` / הצורך.

### שלב 5 — כתוב שלושה קבצים נפרדים
`index.html`, `style.css`, `main.js` — ראה תבניות בסיס למטה.

### שלב 6 — בדוק את התוצר לפני סיום
```bash
cd /mnt/user-data/outputs && python3 -m http.server 8080 &
sleep 2
curl -s http://localhost:8080/index.html | grep -c "<section"
kill %1
```

### שלב 7 — הגש את הקבצים
שמור ב-`/mnt/user-data/outputs/` והשתמש ב-`present_files` על שלושת הקבצים יחד.

---

## ספריות חובה

### GSAP — אנימציות גלילה וסליידרים
טען לפני סגירת `</body>`:
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
<script>
  gsap.registerPlugin(ScrollTrigger);
</script>
```

**מתי להשתמש ב-GSAP — רק במקרים הבאים:**
- סליידרים (ראה קטע נפרד למטה)
- Parallax scrub מורכב הקשור ישירות לגלילה (`scrub: true`)
- Pin section בזמן גלילה
- אנימציות timeline מורכבות עם תזמון מדויק בין אלמנטים

**מה לא לעשות עם GSAP:**
- reveal פשוט של מקטעים בכניסה לתצוגה — CSS בלבד
- stagger כניסה של כרטיסיות — CSS בלבד
- counter animation — JS ванильה בלבד
- כל אנימציה שאפשר לבצע ב-CSS transition/animation

**אנימציות כלליות — CSS + JS נקי:**
```css
/* Reveal בכניסה לתצוגה */
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger על כרטיסיות — delay דינמי */
.card:nth-child(1) { transition-delay: 0s; }
.card:nth-child(2) { transition-delay: 0.1s; }
.card:nth-child(3) { transition-delay: 0.2s; }
.card:nth-child(4) { transition-delay: 0.3s; }
```

```js
// IntersectionObserver — קל ויעיל
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add("visible");
      observer.unobserve(el.target); // מפסיק לאחר הפעלה ראשונה
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Counter animation — JS בלבד
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1500;
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(progress * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterObserver.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll(".stat-num").forEach(el => counterObserver.observe(el));
```

**GSAP — רק לפעולות מורכבות:**
```js
// Parallax scrub — מצדיק GSAP
gsap.to(".hero-bg", {
  scrollTrigger: { trigger: ".hero", scrub: 1.5 },
  y: "30%"
});

// Pin section — מצדיק GSAP
gsap.to(".sticky-panel", {
  scrollTrigger: { trigger: ".sticky-wrap", pin: true, scrub: 1, start: "top top", end: "+=600" },
  x: "-100%"
});
```

**סליידר עם GSAP + האטה בהover:**
```js
let current = 0;
let autoplayTimer;
const slides = gsap.utils.toArray(".slide");
const SPEED_NORMAL = 4000;
const SPEED_HOVER  = 12000; // מאט פי 3 בהover

function goTo(index) {
  gsap.to(slides[current], { opacity: 0, x: -60, duration: 0.5, ease: "power2.in" });
  current = (index + slides.length) % slides.length;
  gsap.fromTo(slides[current],
    { opacity: 0, x: 60 },
    { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
  );
}

function startAutoplay(interval = SPEED_NORMAL) {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(() => goTo(current + 1), interval);
}

const sliderWrap = document.querySelector(".slider-wrap");
sliderWrap.addEventListener("mouseenter", () => startAutoplay(SPEED_HOVER));
sliderWrap.addEventListener("mouseleave", () => startAutoplay(SPEED_NORMAL));
startAutoplay();

// כפתורי ניווט
document.querySelector(".slider-prev")?.addEventListener("click", () => goTo(current - 1));
document.querySelector(".slider-next")?.addEventListener("click", () => goTo(current + 1));
```

### Iconoir — ספריית אייקונים
טען ב-`<head>`:
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/iconoir-icons/iconoir@main/css/iconoir.css" />
```

שימוש — class תמיד מתחיל ב-`iconoir-`:
```html
<i class="iconoir-phone"></i>
<i class="iconoir-mail"></i>
<i class="iconoir-arrow-right"></i>
<i class="iconoir-star"></i>
<i class="iconoir-check-circle"></i>
<i class="iconoir-instagram"></i>
<i class="iconoir-linkedin"></i>
```

גודל ב-CSS: `font-size: 24px; color: var(--color-primary);`

אייקונים נפוצים לאתרי תדמית:
- ניווט: `iconoir-menu`, `iconoir-xmark`
- שירותים: `iconoir-sparks`, `iconoir-medal-1st`, `iconoir-rocket`
- קשר: `iconoir-phone`, `iconoir-mail`, `iconoir-map-pin`
- רשתות: `iconoir-instagram`, `iconoir-facebook`, `iconoir-linkedin`
- חצים: `iconoir-arrow-right`, `iconoir-chevron-down`

---

## עקרונות עיצוב מרכזיים

### סגנון
- **מודרני ואמיץ** — לא גנרי, לא שגרתי. כל אתר חייב להיות בלתי נשכח.
- **אנימציות GSAP** — scroll reveal, parallax, stagger, sliders — תמיד עם GSAP.
- **טיפוגרפיה דרמטית** — כותרות גדולות ואמיצות, ניגוד בין weights.
- **מבנה גמיש** — בנה סקשנים לפי הצורך של הלקוח, לא תבנית קבועה.

### פלטת צבעים — חובה מהלוגו
```css
:root {
  --color-primary:   /* צבע ראשי מהלוגו */;
  --color-secondary: /* צבע משני מהלוגו */;
  --color-bg:        /* רקע — לבן / כהה בהתאם לסגנון */;
  --color-text:      /* טקסט ראשי */;
  --color-muted:     /* טקסט משני/מעומעם */;
  --color-surface:   /* משטח כרטיסיות */;

  --font-display: /* גופן כותרות */;
  --font-body:    /* גופן גוף */;
  --container:    1200px;
  --gap:          clamp(1.5rem, 4vw, 3rem);
}
```

### גופנים (Google Fonts)
בחר שילוב מעניין המתאים לאופי העסק:
- display: `Playfair Display`, `Syne`, `Bebas Neue`, `DM Serif Display`
- body: `DM Sans`, `Outfit`, `Plus Jakarta Sans`

---

## Container קבוע — חובה

**כל תוכן** עטוף ב-container. גם סקשנים ברוחב מלא (full-bleed) שומרים על שוליים עקביים:

```css
.container {
  width: 100%;
  max-width: var(--container);
  margin-inline: auto;
  padding-inline: clamp(1rem, 5vw, 3rem);
}

/* full-bleed רקע + container לתוכן */
.section-wide {
  background: var(--color-primary);  /* רקע רחב */
}
.section-wide .container {
  /* תוכן מוגבל ובמרכז */
}
```

**שילובי רוחב:**
```html
<!-- סקשן רחב מלא -->
<section class="hero section-wide">
  <div class="container"> <!-- תוכן בגבולות --> </div>
</section>

<!-- סקשן רגיל -->
<section class="about">
  <div class="container"> ... </div>
</section>

<!-- גריד שבורק את הcontainer (אבל עם padding) -->
<section class="gallery">
  <div class="container container--wide"> <!-- max-width גדול יותר --> </div>
</section>
```

---

## שימוש בתמונות מ-uploads

```js
// לאחר סריקת uploads — השתמש בתמונות לפי הקשר:
// hero → תמונה ראשית/רקע (landscape גדול)
// about → תמונת צוות/מוצר
// gallery/portfolio → כל שאר התמונות
// logo → לוגו בנאב ובפוטר
```

```html
<!-- תמונה מlocal uploads -->
<img src="/mnt/user-data/uploads/hero-image.jpg" alt="..." loading="lazy">

<!-- לוגו -->
<img src="/mnt/user-data/uploads/logo.png" alt="לוגו" class="nav-logo">
```

---

## מבנה קבצים

```
outputs/
├── index.html   ← מבנה בלבד, ללא style או script inline
├── style.css    ← כל ה-CSS כולל :root variables
└── main.js      ← כל ה-JS כולל GSAP
```

### index.html — תבנית בסיס
```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="[תיאור העסק]">
  <title>[שם העסק]</title>
  <!-- ספריות -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/iconoir-icons/iconoir@main/css/iconoir.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
  <!-- קובץ CSS מקומי — חייב להיות אחרון -->
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- SECTIONS HERE -->

  <!-- GSAP -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
  <!-- קובץ JS מקומי — חייב להיות אחרון -->
  <script src="main.js"></script>
</body>
</html>
```

### style.css — תבנית בסיס
```css
/* === RESET & VARIABLES === */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --color-primary:   #[מהלוגו];
  --color-secondary: #[מהלוגו];
  --color-bg:        #0d0d0d;
  --color-text:      #f5f5f0;
  --color-muted:     rgba(245,245,240,0.55);
  --color-surface:   rgba(255,255,255,0.05);
  --font-display:    'Syne', sans-serif;
  --font-body:       'DM Sans', sans-serif;
  --container:       1200px;
}

html { scroll-behavior: smooth; }
body { background: var(--color-bg); color: var(--color-text); font-family: var(--font-body); line-height: 1.7; }

/* === CONTAINER === */
.container {
  width: 100%;
  max-width: var(--container);
  margin-inline: auto;
  padding-inline: clamp(1rem, 5vw, 3rem);
}

/* === HOVER — CSS בלבד === */
.btn { transition: transform 0.2s ease, box-shadow 0.2s ease; }
.btn:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,0,0,0.3); }
.card { transition: transform 0.3s ease; }
.card:hover { transform: translateY(-6px); }

nav a { position: relative; text-decoration: none; color: var(--color-muted); transition: color 0.3s; }
nav a::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: var(--color-primary); transition: width 0.3s ease; }
nav a:hover { color: var(--color-text); }
nav a:hover::after { width: 100%; }
```

### main.js — תבנית בסיס
```js
gsap.registerPlugin(ScrollTrigger);

// כל אנימציות GSAP כאן
```

---

## סקשנים נפוצים — בחר לפי הצורך

### HERO
- כותרת ראשית גדולה (`font-size: clamp(3rem, 8vw, 7rem)`)
- תמונה מ-uploads אם קיימת
- CTA button עם hover effect

### ABOUT / סיפור המותג
- תמונה מ-uploads + טקסט
- stats עם counter animation (GSAP)

### SERVICES / מוצרים
- כרטיסיות עם hover elevation + GSAP stagger בכניסה
- אייקונים מ-Iconoir

### SLIDER / TESTIMONIALS
- סליידר עם GSAP + האטה בהover
- ניווט: חצים + dots

### PORTFOLIO / גלריה
- תמונות מ-uploads ב-grid
- hover overlay

### CONTACT
- טופס עם validation ויזואלי
- אייקוני Iconoir לפרטי קשר

### FOOTER
- לוגו מ-uploads + ניווט + copyright
- כהה תמיד

---

## כללי זהב

1. **תמיד** שלושה קבצים נפרדים: `index.html`, `style.css`, `main.js` — לא לערבב CSS/JS בתוך ה-HTML.
2. **תמיד** `.container` עם `max-width` ו-`padding-inline` — בכל סקשן ללא יוצא מן הכלל.
3. **תמיד** GSAP + ScrollTrigger לאנימציות גלילה.
4. **תמיד** סליידרים עם האטה בhover (SPEED_HOVER = SPEED_NORMAL * 3).
5. **תמיד** Iconoir לאייקונים.
6. **תמיד** סרוק uploads לפני כתיבת שורת קוד — לוגו לצבעים, תמונות לסקשנים, screenshot לתוכן.
7. **תמיד** בדוק תוצר עם python3 http.server לפני סיום.
8. **אף פעם** Arial/Roboto לבד — חייב גופן display ייחודי.
9. **תמיד** `dir="rtl"` ו-`lang="he"` לאתרים בעברית.
10. **סדר scripts**: GSAP → ScrollTrigger → registerPlugin → קוד מותאם.
