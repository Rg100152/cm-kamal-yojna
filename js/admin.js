// CM Kamal Yojna - Admin panel logic
const ADMIN_USER = 'raj gautam';
const ADMIN_PASS = '1234';

function doLogin() {
  const u = document.getElementById('admUser').value.trim();
  const p = document.getElementById('admPass').value;
  if (u === ADMIN_USER && p === ADMIN_PASS) {
    sessionStorage.setItem('cmk_admin_auth', '1');
    showAdmin();
  } else {
    document.getElementById('loginErr').textContent = 'गलत username या password।';
  }
}

function showAdmin() {
  document.getElementById('loginSection').style.display = 'none';
  document.getElementById('adminSection').style.display = 'block';
  renderAdminList();
}

function getAdminBlogs() {
  return JSON.parse(localStorage.getItem('cmk_admin_blogs') || '[]');
}
function setAdminBlogs(arr) {
  localStorage.setItem('cmk_admin_blogs', JSON.stringify(arr));
}

function slugify(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('blog-' + Date.now());
}

function saveBlog() {
  const editId = document.getElementById('editId').value;
  const title = document.getElementById('fTitle').value.trim();
  const category = document.getElementById('fCat').value;
  const image = document.getElementById('fImg').value.trim();
  const summary = document.getElementById('fSummary').value.trim();
  const readTime = document.getElementById('fRead').value.trim() || '4 मिनट';
  const content = document.getElementById('fContent').value.trim();
  if (!title || !content) { alert('शीर्षक और कंटेंट ज़रूरी हैं।'); return; }

  const blogs = getAdminBlogs();
  if (editId) {
    const idx = blogs.findIndex(b => b.id === editId);
    if (idx >= 0) {
      blogs[idx] = { ...blogs[idx], title, category, image, summary, readTime, content };
    }
  } else {
    const id = slugify(title) + '-' + Date.now();
    blogs.unshift({ id, title, category, image, summary, readTime, content, date: new Date().toISOString().slice(0,10) });
  }
  setAdminBlogs(blogs);
  resetForm();
  renderAdminList();
  alert('ब्लॉग सेव हो गया!');
}

function resetForm() {
  document.getElementById('editId').value = '';
  document.getElementById('fTitle').value = '';
  document.getElementById('fImg').value = '';
  document.getElementById('fSummary').value = '';
  document.getElementById('fContent').value = '';
  document.getElementById('formTitle').textContent = 'नया ब्लॉग जोड़ें';
}

function editBlog(id) {
  const b = getAdminBlogs().find(x => x.id === id);
  if (!b) return;
  document.getElementById('editId').value = b.id;
  document.getElementById('fTitle').value = b.title;
  document.getElementById('fCat').value = b.category;
  document.getElementById('fImg').value = b.image || '';
  document.getElementById('fSummary').value = b.summary || '';
  document.getElementById('fRead').value = b.readTime || '4 मिनट';
  document.getElementById('fContent').value = b.content;
  document.getElementById('formTitle').textContent = 'ब्लॉग एडिट करें';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteBlog(id) {
  if (!confirm('क्या आप इस ब्लॉग को डिलीट करना चाहते हैं?')) return;
  const blogs = getAdminBlogs().filter(b => b.id !== id);
  setAdminBlogs(blogs);
  renderAdminList();
}

function renderAdminList() {
  const list = document.getElementById('adminList');
  const blogs = getAdminBlogs();
  if (!blogs.length) { list.innerHTML = '<li>कोई ब्लॉग नहीं।</li>'; return; }
  list.innerHTML = blogs.map(b => `
    <li>
      <span>${b.title}</span>
      <span>
        <button class="btn-edit" onclick="editBlog('${b.id}')">Edit</button>
        <button class="btn-del" onclick="deleteBlog('${b.id}')">Delete</button>
      </span>
    </li>
  `).join('');
}

function downloadJSON() {
  fetch('data/blogs.json')
    .then(r => r.json())
    .then(base => {
      const merged = [...getAdminBlogs(), ...base];
      const blob = new Blob([JSON.stringify(merged, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'blogs.json';
      a.click();
    })
    .catch(() => {
      const blob = new Blob([JSON.stringify(getAdminBlogs(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'blogs.json';
      a.click();
    });
}

// Auto-login if session exists
if (sessionStorage.getItem('cmk_admin_auth') === '1') showAdmin();