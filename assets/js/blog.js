/* Блог ОПОРА — рендер списка и статей из window.OPORA_BLOG_POSTS */
(function () {
    'use strict';

    var root = document.getElementById('blogApp');
    if (!root) return;

    // Sticky navbar: translucent background while scrolling
    var siteHeader = document.querySelector('header');
    if (siteHeader) {
        var updateHeaderState = function () {
            siteHeader.classList.toggle('is-scrolled', window.scrollY > 4);
        };
        window.addEventListener('scroll', updateHeaderState, { passive: true });
        updateHeaderState();
    }

    var allPosts = Array.isArray(window.OPORA_BLOG_POSTS) ? window.OPORA_BLOG_POSTS : [];
    var posts = allPosts
        .filter(function (post) { return post && post.published !== false; })
        .slice()
        .sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });

    function formatDate(value) {
        if (!value) return '';
        var d = new Date(value);
        if (isNaN(d.getTime())) return String(value);
        return d.toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' });
    }

    function postUrl(post) {
        return 'blog.html?post=' + encodeURIComponent(post.slug || post.id || '');
    }

    var params = new URLSearchParams(window.location.search);
    var slug = params.get('post');

    if (slug) {
        var post = posts.find(function (p) { return (p.slug || p.id) === slug; });
        if (!post) {
            root.innerHTML = '<div class="blog-empty"><h1>Статья не найдена</h1><p>Возможно, запись снята с публикации или ссылка устарела.</p><p><a class="blog-back" href="blog.html">← Все статьи блога</a></p></div>';
            return;
        }
        document.title = (post.title || 'Блог') + ' — ОПОРА';
        var article = document.createElement('article');
        article.className = 'blog-article';
        var meta = formatDate(post.date) + (post.author ? ' · ' + post.author : '');
        var bodyHtml = window.OporaMarkdown ? window.OporaMarkdown.render(post.content || '') : '';
        article.innerHTML =
            '<a class="blog-back" href="blog.html">← Все статьи блога</a>' +
            '<h1>' + (window.OporaMarkdown ? window.OporaMarkdown.escapeHtml(post.title || 'Без названия') : (post.title || '')) + '</h1>' +
            '<div class="blog-meta">' + (window.OporaMarkdown ? window.OporaMarkdown.escapeHtml(meta) : '') + '</div>' +
            (post.excerpt ? '<p class="blog-lead">' + (window.OporaMarkdown ? window.OporaMarkdown.escapeHtml(post.excerpt) : '') + '</p>' : '') +
            '<div class="blog-content">' + bodyHtml + '</div>';
        root.innerHTML = '';
        root.appendChild(article);
        return;
    }

    if (!posts.length) {
        root.innerHTML = '<div class="blog-empty"><h1>Блог</h1><p>Записей пока нет. Первая статья появится здесь после публикации из админки.</p></div>';
        return;
    }

    var list = document.createElement('div');
    list.className = 'blog-list';
    posts.forEach(function (post) {
        var card = document.createElement('article');
        card.className = 'blog-card';
        var title = window.OporaMarkdown ? window.OporaMarkdown.escapeHtml(post.title || 'Без названия') : (post.title || '');
        var excerpt = window.OporaMarkdown ? window.OporaMarkdown.escapeHtml(post.excerpt || '') : (post.excerpt || '');
        card.innerHTML =
            '<div class="blog-meta">' + (window.OporaMarkdown ? window.OporaMarkdown.escapeHtml(formatDate(post.date)) : '') + '</div>' +
            '<h2><a href="' + postUrl(post) + '">' + title + '</a></h2>' +
            (excerpt ? '<p>' + excerpt + '</p>' : '') +
            '<a class="blog-read-more" href="' + postUrl(post) + '">Читать далее →</a>';
        list.appendChild(card);
    });
    root.innerHTML = '';
    root.appendChild(list);
})();
