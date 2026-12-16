// CM Kamal Yojna - Single blog view
const params = new URLSearchParams(window.location.search);
const blogId = params.get('id');
const container = document.getElementById('blogDetail');
let fontSize = 17;

function formatDate(d) {
  try { return new Date(d).toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' }); }
  catch (e) { return d; }
}

function changeFont(delta) {
  fontSize = Math.min(24, Math.max(14, fontSize + delta));
  const el = document.querySelector('.article-content');
  if (el) el.style.fontSize = fontSize + 'px';
}

function shareWhatsApp(title, url) {
  const text = encodeURIComponent(title + ' - ' + url);
  window.open('https://wa.me/?text=' + text, '_blank');
}

function copyLink(url) {
  navigator.clipboard.writeText(url).then(() => alert('लिंक कॉपी हो गया!'));
}

function renderBlog(b) {
  document.title = b.title + ' - CM Kamal Yojna';
  const url = window.location.href;
  container.innerHTML = `
    <img class="hero-img" src="${b.image || ''}" alt="${b.title}" onerror="this.style.background='linear-gradient(135deg,#FF6B00,#0F2942)';this.removeAttribute('src');">
    <h1>${b.title}</h1>
    <div class="blog-meta">
      <span class="badge">${b.category}</span>
      &nbsp;📅 ${formatDate(b.date)} &nbsp;•&nbsp; ⏱ ${b.readTime} पढ़ने का समय
    </div>
    <div class="font-controls">
      <button onclick="changeFont(-1)">A-</button>
      <button onclick="changeFont(1)">A+</button>
    </div>
    <div class="article-content" style="font-size:${fontSize}px;">${b.content}</div>
    <div class="share-row">
      <button class="share-btn share-wa" onclick="shareWhatsApp('${b.title.replace(/'/g,"\\'")}', '${url}')">WhatsApp पर शेयर करें</button>
      <button class="share-btn share-copy" onclick="copyLink('${url}')">लिंक कॉपी करें</button>
    </div>
  `;
}

function loadBlog() {
  const dataPromise = (window.BLOGS && window.BLOGS.length)
    ? Promise.resolve(window.BLOGS)
    : fetch('data/blogs.json').then(r => r.json());
  dataPromise
    .then(data => {
      const list = data || [];
      // अगर URL में id नहीं है, तो पहला ब्लॉग दिखाएं
      const targetId = blogId || (list.length ? list[0].id : null);
      let b = targetId ? list.find(x => x.id === targetId) : null;
      if (!b) {
        const adminBlogs = JSON.parse(localStorage.getItem('cmk_admin_blogs') || '[]');
        b = adminBlogs.find(x => x.id === blogId);
      }
      if (!b) {
        container.innerHTML = '<p style="text-align:center;color:#DC2626;padding:40px;">ब्लॉग नहीं मिला। <a href="index.html">होम पर जाएं</a></p>';
        return;
      }
      // increment views
      try {
        const views = JSON.parse(localStorage.getItem('cmk_views') || '{}');
        views[b.id] = (views[b.id] || 0) + 1;
        localStorage.setItem('cmk_views', JSON.stringify(views));
      } catch(e){}
      renderBlog(b);
    })
    .catch(err => {
      container.innerHTML = '<p style="text-align:center;color:#DC2626;padding:40px;">लेख लोड नहीं हो सका।</p>';
    });
}

loadBlog();