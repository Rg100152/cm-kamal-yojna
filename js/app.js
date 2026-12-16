// CM Kamal Yojna - Home page logic
const BLOGS_URL = 'data/blogs.json';
let allBlogs = [];
let activeCat = 'सभी';
let searchTerm = '';

const grid = document.getElementById('blogGrid');
const searchInput = document.getElementById('searchInput');
const tabs = document.querySelectorAll('.tab');

function formatDate(d) {
  try {
    const dt = new Date(d);
    return dt.toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch (e) { return d; }
}

function renderBlogs() {
  const filtered = allBlogs.filter(b => {
    const catOk = activeCat === 'सभी' || b.category === activeCat;
    const q = searchTerm.trim().toLowerCase();
    const searchOk = !q || (b.title + ' ' + b.summary + ' ' + b.content).toLowerCase().includes(q);
    return catOk && searchOk;
  });

  if (!filtered.length) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#64748B;padding:30px;">कोई ब्लॉग नहीं मिला।</p>';
    return;
  }

  grid.innerHTML = filtered.map(b => `
    <article class="blog-card">
      <div class="card-img" style="${b.image ? 'background-image:url(\''+b.image+'\');background-size:cover;background-position:center;' : ''}"></div>
      <div class="card-body">
        <span class="badge">${b.category}</span>
        <h3 class="card-title">${b.title}</h3>
        <p class="card-summary">${b.summary}</p>
        <div class="card-meta">
          <span>📅 ${formatDate(b.date)}</span>
          <span>⏱ ${b.readTime}</span>
        </div>
        <button class="read-btn" onclick="openBlog('${b.id}')">पूरा पढ़ें →</button>
      </div>
    </article>
  `).join('');
}

function openBlog(id) {
  window.location.href = 'blog.html?id=' + encodeURIComponent(id);
}

// LocalStorage sync for admin-added blogs
function loadBlogs() {
  const base = (window.BLOGS && window.BLOGS.length) ? window.BLOGS : null;
  const apply = (data) => {
    allBlogs = data || [];
    const adminBlogs = JSON.parse(localStorage.getItem('cmk_admin_blogs') || '[]');
    const ids = new Set(allBlogs.map(b => b.id));
    adminBlogs.forEach(b => { if (!ids.has(b.id)) allBlogs.unshift(b); });
    renderBlogs();
  };
  if (base) { apply(base); return; }
  fetch(BLOGS_URL)
    .then(r => r.json())
    .then(apply)
    .catch(err => {
      console.error('Blog load error', err);
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#DC2626;padding:30px;">ब्लॉग लोड नहीं हो सके।</p>';
    });
}

tabs.forEach(t => {
  t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    activeCat = t.dataset.cat;
    renderBlogs();
  });
});

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderBlogs();
  });
}

loadBlogs();