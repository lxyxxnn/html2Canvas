(function () {
  'use strict';

  const app = document.getElementById('app');
  const posts = (window.POSTS || []).slice().sort((a, b) => b.date.localeCompare(a.date));

  /* ========== Theme ========== */
  const THEME_KEY = 'blog-theme';
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ========== Helpers ========== */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // Minimal Markdown renderer (subset: headings, bold, italic, code, lists, blockquote, hr, links, paragraphs)
  function renderMarkdown(md) {
    const lines = md.split('\n');
    const html = [];
    let inCode = false;
    let codeLang = '';
    let codeBuf = [];
    let inList = false;
    let listType = null;

    function closeList() {
      if (inList) { html.push(listType === 'ol' ? '</ol>' : '</ul>'); inList = false; listType = null; }
    }

    function inline(text) {
      let s = escapeHtml(text);
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
      return s;
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith('```')) {
        if (!inCode) {
          inCode = true;
          codeLang = line.slice(3).trim();
          codeBuf = [];
        } else {
          closeList();
          html.push(`<pre><code class="lang-${escapeHtml(codeLang)}">${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
          inCode = false;
        }
        continue;
      }
      if (inCode) { codeBuf.push(line); continue; }

      if (/^\s*$/.test(line)) { closeList(); continue; }

      const h = line.match(/^(#{1,6})\s+(.*)$/);
      if (h) {
        closeList();
        const level = h[1].length;
        html.push(`<h${level}>${inline(h[2])}</h${level}>`);
        continue;
      }

      if (/^---+$/.test(line.trim())) { closeList(); html.push('<hr />'); continue; }

      if (/^>\s?/.test(line)) {
        closeList();
        html.push(`<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`);
        continue;
      }

      const ol = line.match(/^\s*\d+\.\s+(.*)$/);
      const ul = line.match(/^\s*[-*]\s+(.*)$/);
      if (ol || ul) {
        const type = ol ? 'ol' : 'ul';
        if (!inList || listType !== type) {
          closeList();
          html.push(type === 'ol' ? '<ol>' : '<ul>');
          inList = true; listType = type;
        }
        html.push(`<li>${inline((ol || ul)[1])}</li>`);
        continue;
      }

      closeList();
      html.push(`<p>${inline(line)}</p>`);
    }
    closeList();
    if (inCode) html.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
    return html.join('\n');
  }

  function readTime(content) {
    const words = content.replace(/\s+/g, '').length;
    const mins = Math.max(1, Math.round(words / 400));
    return `${mins} 分钟阅读`;
  }

  function cloneTemplate(id) {
    const tpl = document.getElementById(id);
    return tpl.content.cloneNode(true);
  }

  function renderPostCard(post) {
    const tagsHtml = post.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('');
    return `
      <a class="post-card" href="#/post/${encodeURIComponent(post.slug)}">
        <h3>${escapeHtml(post.title)}</h3>
        <div class="post-meta">${post.date} · ${readTime(post.content)}</div>
        <p>${escapeHtml(post.excerpt)}</p>
        <div class="tags">${tagsHtml}</div>
      </a>`;
  }

  function setActiveNav(key) {
    document.querySelectorAll('.nav a').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === key);
    });
  }

  /* ========== Views ========== */
  function viewHome() {
    setActiveNav('home');
    const frag = cloneTemplate('tpl-home');
    app.innerHTML = '';
    app.appendChild(frag);
    const latest = document.getElementById('latest-list');
    latest.innerHTML = posts.slice(0, 3).map(renderPostCard).join('');
  }

  function viewArchive() {
    setActiveNav('archive');
    const frag = cloneTemplate('tpl-archive');
    app.innerHTML = '';
    app.appendChild(frag);

    const list = document.getElementById('archive-list');
    const input = document.getElementById('search-input');
    const emptyHint = document.getElementById('empty-hint');

    function update(query) {
      const q = (query || '').trim().toLowerCase();
      const filtered = q
        ? posts.filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.excerpt.toLowerCase().includes(q) ||
            p.content.toLowerCase().includes(q) ||
            p.tags.some(t => t.toLowerCase().includes(q))
          )
        : posts;

      list.innerHTML = filtered.map(renderPostCard).join('');
      emptyHint.hidden = filtered.length !== 0;
    }

    input.addEventListener('input', (e) => update(e.target.value));
    update('');
  }

  function viewTags() {
    setActiveNav('tags');
    const frag = cloneTemplate('tpl-tags');
    app.innerHTML = '';
    app.appendChild(frag);

    const cloud = document.getElementById('tag-cloud');
    const taggedList = document.getElementById('tagged-posts');

    const tagCount = {};
    posts.forEach(p => p.tags.forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; }));
    const tags = Object.keys(tagCount).sort((a, b) => tagCount[b] - tagCount[a]);

    const hash = location.hash;
    const match = hash.match(/^#\/tags\/(.+)$/);
    const activeTag = match ? decodeURIComponent(match[1]) : null;

    cloud.innerHTML = tags.map(t => {
      const active = t === activeTag ? 'active' : '';
      return `<button class="tag-btn ${active}" data-tag="${escapeHtml(t)}">${escapeHtml(t)} · ${tagCount[t]}</button>`;
    }).join('');

    cloud.querySelectorAll('.tag-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.tag;
        location.hash = `#/tags/${encodeURIComponent(tag)}`;
      });
    });

    const shown = activeTag ? posts.filter(p => p.tags.includes(activeTag)) : posts;
    taggedList.innerHTML = shown.map(renderPostCard).join('');
  }

  function viewAbout() {
    setActiveNav('about');
    app.innerHTML = '';
    app.appendChild(cloneTemplate('tpl-about'));
  }

  function viewPost(slug) {
    setActiveNav(null);
    const idx = posts.findIndex(p => p.slug === slug);
    if (idx === -1) return viewNotFound();

    const post = posts[idx];
    app.innerHTML = '';
    app.appendChild(cloneTemplate('tpl-post'));

    document.querySelector('[data-post="title"]').textContent = post.title;
    document.querySelector('[data-post="date"]').textContent = post.date;
    document.querySelector('[data-post="readtime"]').textContent = readTime(post.content);
    const tagsEl = document.querySelector('[data-post="tags"]');
    tagsEl.innerHTML = post.tags.map(t =>
      `<a class="tag" href="#/tags/${encodeURIComponent(t)}">${escapeHtml(t)}</a>`
    ).join(' ');

    document.querySelector('[data-post="content"]').innerHTML = renderMarkdown(post.content);

    const prev = posts[idx + 1];
    const next = posts[idx - 1];
    const prevLink = document.getElementById('prev-link');
    const nextLink = document.getElementById('next-link');
    if (prev) {
      prevLink.href = `#/post/${encodeURIComponent(prev.slug)}`;
      prevLink.innerHTML = `← 上一篇<br /><strong>${escapeHtml(prev.title)}</strong>`;
    } else {
      prevLink.innerHTML = '已是最早的文章';
      prevLink.setAttribute('aria-disabled', 'true');
    }
    if (next) {
      nextLink.href = `#/post/${encodeURIComponent(next.slug)}`;
      nextLink.innerHTML = `下一篇 →<br /><strong>${escapeHtml(next.title)}</strong>`;
    } else {
      nextLink.innerHTML = '已是最新的文章';
      nextLink.setAttribute('aria-disabled', 'true');
    }

    document.title = `${post.title} · My Blog`;
  }

  function viewNotFound() {
    setActiveNav(null);
    app.innerHTML = '';
    app.appendChild(cloneTemplate('tpl-notfound'));
  }

  /* ========== Router ========== */
  function route() {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    const hash = location.hash || '#/';
    document.title = 'My Blog · 个人博客';

    if (hash === '#/' || hash === '') return viewHome();
    if (hash === '#/archive') return viewArchive();
    if (hash === '#/about') return viewAbout();
    if (hash.startsWith('#/tags')) return viewTags();

    const postMatch = hash.match(/^#\/post\/(.+)$/);
    if (postMatch) return viewPost(decodeURIComponent(postMatch[1]));

    return viewNotFound();
  }

  window.addEventListener('hashchange', route);
  route();
})();
