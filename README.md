# CM Kamal Yojna Portal & Blog

![Logo](assets/logo.png)

A public information and blog portal for the **CM Kamal Yojna** (Uttar Pradesh). Citizens can read about eligibility, required documents, the application process, and the latest updates. Includes an admin panel to add/edit/delete blog posts.

## Screenshots

### Home Page
![Home](screenshots/home.png)

### Blog Reading Page
![Blog](screenshots/blog.png)

### Demo (GIF)
![Demo](screenshots/demo.gif)

## Features

- Responsive Hindi/English blog portal
- Live search and category filter
- Single blog reading page with font size control and WhatsApp share
- Admin dashboard (login: `raj gautam` / `1234`) to manage posts
- SEO: sitemap.xml, robots.txt, rss.xml
- Works offline (file://) via embedded `data/blogs.js`

## Run locally

Open `index.html` in your browser. No server needed.

Or regenerate the whole project:
```
python generate_project.py
```

## Folder structure

```
cm-kamal-yojna/
├── index.html
├── blog.html
├── admin.html
├── css/style.css
├── js/app.js, blog-detail.js, admin.js
├── data/blogs.json, blogs.js
├── assets/ (logo.png, favicon.png, user images)
└── screenshots/
```

## License

For public welfare information. Free to use.