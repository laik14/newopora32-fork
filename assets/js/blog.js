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

    function upsertMeta(attr, key, content) {
        var selector = attr === 'property' ? 'meta[property="' + key + '"]' : 'meta[name="' + key + '"]';
        var el = document.querySelector(selector);
        if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attr, key);
            document.head.appendChild(el);
        }
        el.setAttribute('content', content || '');
    }

    function setCanonical(url) {
        var link = document.querySelector('link[rel="canonical"]');
        if (!link) {
            link = document.createElement('link');
            link.setAttribute('rel', 'canonical');
            document.head.appendChild(link);
        }
        link.setAttribute('href', url);
    }

    function setArticleSchema(post, url) {
        var script = document.getElementById('articleSchema');
        if (!script) {
            script = document.createElement('script');
            script.type = 'application/ld+json';
            script.id = 'articleSchema';
            document.head.appendChild(script);
        }
        var schema = {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            'headline': post.title || 'Без названия',
            'description': post.excerpt || '',
            'datePublished': post.date || '',
            'dateModified': post.date || '',
            'author': { '@type': 'Organization', 'name': post.author || 'ОПОРА' },
            'publisher': { '@type': 'Organization', 'name': 'ОПОРА', 'url': 'https://narcolog-vozrogdenie.ru/' },
            'mainEntityOfPage': { '@type': 'WebPage', '@id': url },
            'url': url,
            'inLanguage': 'ru-RU'
        };
        script.textContent = JSON.stringify(schema);
    }

    var params = new URLSearchParams(window.location.search);
    var slug = params.get('post');
    var blogBaseUrl = 'https://narcolog-vozrogdenie.ru/blog.html';

    if (!slug) {
        setCanonical(blogBaseUrl);
    }

    if (slug) {
        var post = posts.find(function (p) { return (p.slug || p.id) === slug; });
        if (!post) {
            upsertMeta('name', 'robots', 'noindex, follow');
            root.innerHTML = '<div class="blog-empty"><h1>Статья не найдена</h1><p>Возможно, запись снята с публикации или ссылка устарела.</p><p><a class="blog-back" href="blog.html">← Все статьи блога</a></p></div>';
            return;
        }
        var articleUrl = blogBaseUrl + '?post=' + encodeURIComponent(post.slug || post.id || '');
        var articleTitle = (post.title || 'Блог') + ' — ОПОРА';
        document.title = articleTitle;
        setCanonical(articleUrl);
        upsertMeta('name', 'description', post.excerpt || '');
        upsertMeta('property', 'og:type', 'article');
        upsertMeta('property', 'og:title', articleTitle);
        upsertMeta('property', 'og:description', post.excerpt || '');
        upsertMeta('property', 'og:url', articleUrl);
        upsertMeta('name', 'twitter:title', articleTitle);
        upsertMeta('name', 'twitter:description', post.excerpt || '');
        setArticleSchema(post, articleUrl);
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
