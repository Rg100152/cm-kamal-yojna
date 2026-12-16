# 🌸 CM Kamal Yojna Portal & Blog

> 🌐 **Live Site:** https://rg100152.github.io/cm-kamal-yojna/

<p align="center">
  <img src="assets/logo.png" alt="CM Kamal Yojna Logo" width="220"/>
</p>

<p align="center">
  <b>जन-कल्याण सूचना एवं ब्लॉग पोर्टल</b><br/>
  A public information &amp; blog portal for the CM Kamal Yojna (Uttar Pradesh)
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JS"/>
  <img src="https://img.shields.io/badge/Responsive-Mobile%20First-success" alt="Responsive"/>
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License"/>
</p>

---

## ✨ Highlights

- 📰 **8 ready Hindi blog articles** — eligibility, documents, step-by-step application, FAQ
- 🔍 **Live search + category filter** (All, Eligibility, Documents, How to Apply, Updates, FAQ)
- 📱 **Mobile-first responsive** design with large readable Hindi fonts
- ✍️ **Admin dashboard** to add / edit / delete posts (login: `raj gautam` / `1234`)
- 💬 **WhatsApp share + copy link** on every article
- 🔤 **A+ / A- font size** control for readers
- 🧾 **SEO ready** — meta tags, `sitemap.xml`, `robots.txt`, `rss.xml`
- ⚡ **Works offline** (open `index.html` directly — no server needed)
- 🐍 **One-command generator** — `python generate_project.py` rebuilds the whole folder

---

## 🖼️ Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Blog Reading Page
![Blog Page](screenshots/blog.png)

### Quick Demo
![Demo](screenshots/demo.gif)

---

## 🎨 Theme

| Token | Value | Use |
|---|---|---|
| Saffron | `#FF6B00` | Accents, buttons, highlights |
| Navy Blue | `#0F2942` | Header, headings, text |
| Clean White | `#F8FAFC` | Background |
| Font | Noto Sans Devanagari + Inter | Hindi + English |

---

## 📁 Folder Structure

```
cm-kamal-yojna/
├── index.html              # Home (Hero, Search, Filter, Blog Grid)
├── blog.html               # Single blog reading page
├── admin.html              # Admin dashboard
├── README.md
├── robots.txt / sitemap.xml / rss.xml
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── blog-detail.js
│   └── admin.js
├── data/
│   ├── blogs.json          # Blog database
│   └── blogs.js            # Embedded data (offline support)
├── assets/
│   ├── logo.png / logo.svg / favicon.png
│   └── user images
└── screenshots/
    ├── home.png / blog.png / demo.gif
```

---

## 🚀 Run Locally

1. Download or clone the repo.
2. Open `index.html` in any browser.
3. (Optional) Admin panel → open `admin.html` → login `raj gautam` / `1234`.

### Regenerate the project

```bash
python generate_project.py
```

---

## 🔗 Links

- 🌐 Live repo: https://github.com/Rg100152/cm-kamal-yojna
- 📄 Sitemap: `sitemap.xml`
- 📡 RSS: `rss.xml`

---

## 📝 License

Free to use for public welfare information. Made with ❤️ for the citizens of Uttar Pradesh.