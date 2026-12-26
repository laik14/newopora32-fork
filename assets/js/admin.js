/* Админка блога ОПОРА: локальное редактирование + публикация в GitHub через Contents API */
(function () {
    'use strict';

    var STORAGE_SETTINGS = 'oporaAdminSettings';
    var STORAGE_DRAFT = 'oporaAdminPostsDraft';
    var STORAGE_TOKEN = 'oporaAdminToken';

    var state = {
        posts: [],
        currentId: null,
        remoteSha: null,
        settings: {
            repo: 'laik14/newopora32-fork',
            branch: 'main',
            path: 'blog/posts.js'
        }
    };

    var $ = function (id) { return document.getElementById(id); };

    var els = {
        repo: $('repo'), branch: $('branch'), path: $('path'), token: $('token'),
        loadGithub: $('loadGithub'), loadLocal: $('loadLocal'), publish: $('publish'),
        newPost: $('newPost'), download: $('download'), deletePost: $('deletePost'),
        postList: $('postList'), editorEmpty: $('editorEmpty'), editor: $('editor'),
        title: $('postTitle'), slug: $('postSlug'), date: $('postDate'),
        excerpt: $('postExcerpt'), content: $('postContent'), published: $('postPublished'),
        author: $('postAuthor'), preview: $('preview'), status: $('status'), fileName: $('fileName')
    };

    function setStatus(message, kind) {
        els.status.textContent = message || '';
        els.status.className = 'status' + (kind ? ' status-' + kind : '');
    }

    function loadSettings() {
        try {
            var saved = JSON.parse(localStorage.getItem(STORAGE_SETTINGS) || '{}');
            if (saved.repo) state.settings.repo = saved.repo;
            if (saved.branch) state.settings.branch = saved.branch;
            if (saved.path) state.settings.path = saved.path;
        } catch (e) { /* ignore */ }
        els.repo.value = state.settings.repo;
        els.branch.value = state.settings.branch;
        els.path.value = state.settings.path;
        var token = sessionStorage.getItem(STORAGE_TOKEN) || localStorage.getItem(STORAGE_TOKEN) || '';
        els.token.value = token;
        els.fileName.textContent = state.settings.path;
    }

    function saveSettings() {
        var nextRepo = els.repo.value.trim();
        var nextBranch = els.branch.value.trim() || 'main';
        var nextPath = els.path.value.trim() || 'blog/posts.js';
        if (nextRepo !== state.settings.repo || nextBranch !== state.settings.branch || nextPath !== state.settings.path) {
            state.remoteSha = null;
        }
        state.settings.repo = nextRepo;
        state.settings.branch = nextBranch;
        state.settings.path = nextPath;
        localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(state.settings));
        if (els.token.value.trim()) {
            sessionStorage.setItem(STORAGE_TOKEN, els.token.value.trim());
        } else {
            sessionStorage.removeItem(STORAGE_TOKEN);
        }
        els.fileName.textContent = state.settings.path;
    }

    function slugify(value) {
        var map = {
            'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'e','ж':'zh','з':'z','и':'i','й':'y',
            'к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f',
            'х':'h','ц':'c','ч':'ch','ш':'sh','щ':'sch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'
        };
        return String(value || '').toLowerCase().replace(/[а-яё]/g, function (ch) { return map[ch] || ch; })
            .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
    }

    function makeId() {
        return 'post-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
    }

    function saveDraftLocal() {
        localStorage.setItem(STORAGE_DRAFT, JSON.stringify(state.posts));
    }

    function renderList() {
        els.postList.innerHTML = '';
        if (!state.posts.length) {
            var empty = document.createElement('p');
            empty.className = 'hint';
            empty.textContent = 'Записей нет. Нажмите «Новый пост».';
            els.postList.appendChild(empty);
            return;
        }
        var sorted = state.posts.slice().sort(function (a, b) {
            return String(b.date || '').localeCompare(String(a.date || ''));
        });
        sorted.forEach(function (post) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'post-item' + (post.id === state.currentId ? ' active' : '');
            var status = post.published === false ? 'черновик' : 'опубликовано';
            btn.innerHTML = '<span class="post-item-title"></span><span class="post-item-meta"></span>';
            btn.querySelector('.post-item-title').textContent = post.title || 'Без названия';
            btn.querySelector('.post-item-meta').textContent = (post.date || '') + ' · ' + status;
            btn.addEventListener('click', function () { selectPost(post.id); });
            els.postList.appendChild(btn);
        });
    }

    function renderPreview() {
        var html = window.OporaMarkdown ? window.OporaMarkdown.render(els.content.value) : '';
        els.preview.innerHTML = html || '<p class="hint">Здесь появится предпросмотр статьи.</p>';
    }

    function selectPost(id) {
        var post = state.posts.find(function (p) { return p.id === id; });
        if (!post) return;
        state.currentId = id;
        els.editorEmpty.style.display = 'none';
        els.editor.style.display = 'block';
        els.title.value = post.title || '';
        els.slug.value = post.slug || '';
        els.date.value = post.date || '';
        els.author.value = post.author || '';
        els.excerpt.value = post.excerpt || '';
        els.content.value = post.content || '';
        els.published.checked = post.published !== false;
        renderPreview();
        renderList();
    }

    function collectEditor() {
        var post = state.posts.find(function (p) { return p.id === state.currentId; });
        if (!post) return;
        post.title = els.title.value.trim();
        if (!els.slug.value.trim() && post.title) els.slug.value = slugify(post.title);
        post.slug = els.slug.value.trim() || slugify(post.title) || post.id;
        post.date = els.date.value;
        post.author = els.author.value.trim();
        post.excerpt = els.excerpt.value.trim();
        post.content = els.content.value;
        post.published = els.published.checked;
        saveDraftLocal();
        renderList();
    }

    function newPost() {
        var post = {
            id: makeId(),
            title: '',
            slug: '',
            date: new Date().toISOString().slice(0, 10),
            author: '',
            excerpt: '',
            content: '',
            published: true
        };
        state.posts.push(post);
        saveDraftLocal();
        selectPost(post.id);
        els.title.focus();
        setStatus('Создан новый пост. Заполните поля и сохраните.', 'info');
    }

    function deleteCurrent() {
        if (!state.currentId) return;
        var post = state.posts.find(function (p) { return p.id === state.currentId; });
        if (!post) return;
        if (!window.confirm('Удалить пост «' + (post.title || 'Без названия') + '»?')) return;
        state.posts = state.posts.filter(function (p) { return p.id !== state.currentId; });
        state.currentId = null;
        els.editor.style.display = 'none';
        els.editorEmpty.style.display = 'block';
        saveDraftLocal();
        renderList();
        setStatus('Пост удалён из локального списка. Не забудьте опубликовать изменения.', 'info');
    }

    function parsePostsFile(text) {
        var trimmed = String(text || '').trim();
        var jsonText = trimmed
            .replace(/^window\.OPORA_BLOG_POSTS\s*=\s*/, '')
            .replace(/;\s*$/, '');
        var parsed = JSON.parse(jsonText || '[]');
        if (!Array.isArray(parsed)) throw new Error('Ожидался массив постов');
        return parsed.map(function (p) {
            return {
                id: p.id || makeId(),
                title: p.title || '',
                slug: p.slug || slugify(p.title || '') || makeId(),
                date: p.date || '',
                author: p.author || '',
                excerpt: p.excerpt || '',
                content: p.content || '',
                published: p.published !== false
            };
        });
    }

    function serializePostsFile(posts) {
        return 'window.OPORA_BLOG_POSTS = ' + JSON.stringify(posts, null, 2) + ';\n';
    }

    function utf8ToBase64(text) {
        var bytes = new TextEncoder().encode(text);
        var binary = '';
        for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
        return btoa(binary);
    }

    function base64ToUtf8(b64) {
        var binary = atob(String(b64 || '').replace(/\s/g, ''));
        var bytes = new Uint8Array(binary.length);
        for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return new TextDecoder('utf-8').decode(bytes);
    }

    function applyLoadedPosts(posts, message) {
        state.posts = posts;
        state.currentId = null;
        els.editor.style.display = 'none';
        els.editorEmpty.style.display = 'block';
        renderList();
        setStatus(message, 'ok');
    }

    function loadLocalPosts() {
        var source = Array.isArray(window.OPORA_BLOG_POSTS) ? window.OPORA_BLOG_POSTS : [];
        var savedDraft = null;
        try { savedDraft = JSON.parse(localStorage.getItem(STORAGE_DRAFT) || 'null'); } catch (e) { /* ignore */ }
        if (Array.isArray(savedDraft) && savedDraft.length && savedDraft.length !== source.length) {
            if (window.confirm('Найдены локальные черновики (' + savedDraft.length + ' шт.). Загрузить их вместо файла?')) {
                source = savedDraft;
            }
        }
        applyLoadedPosts(source.map(function (p) {
            return {
                id: p.id || makeId(), title: p.title || '', slug: p.slug || '',
                date: p.date || '', author: p.author || '', excerpt: p.excerpt || '',
                content: p.content || '', published: p.published !== false
            };
        }), 'Загружены посты со страницы (' + source.length + ').');
    }

    function githubUrl() {
        var s = state.settings;
        return 'https://api.github.com/repos/' + encodeURIComponent(s.repo.split('/')[0]) + '/' +
            encodeURIComponent(s.repo.split('/')[1] || '') + '/contents/' +
            s.path.split('/').map(encodeURIComponent).join('/');
    }

    function githubHeaders() {
        var token = els.token.value.trim();
        if (!token) throw new Error('Укажите GitHub token (fine-grained, с правом Contents: Read and write).');
        return {
            'Authorization': 'Bearer ' + token,
            'Accept': 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'Content-Type': 'application/json'
        };
    }

    async function githubGetFile() {
        saveSettings();
        var url = githubUrl() + '?ref=' + encodeURIComponent(state.settings.branch);
        var res = await fetch(url, { headers: githubHeaders(), cache: 'no-store' });
        if (res.status === 404) {
            state.remoteSha = null;
            return null;
        }
        if (!res.ok) {
            var errText = await res.text();
            throw new Error('GitHub GET ' + res.status + ': ' + errText.slice(0, 300));
        }
        var data = await res.json();
        state.remoteSha = data.sha;
        return { text: base64ToUtf8(data.content), sha: data.sha };
    }

    async function loadFromGithub() {
        try {
            setStatus('Загружаю файл из GitHub…', 'info');
            var file = await githubGetFile();
            if (!file) {
                applyLoadedPosts([], 'Файл ' + state.settings.path + ' ещё не создан в репозитории. Будет создан при публикации.');
                return;
            }
            applyLoadedPosts(parsePostsFile(file.text), 'Загружено из GitHub: ' + state.posts.length + ' пост(ов).');
        } catch (err) {
            setStatus('Ошибка загрузки из GitHub: ' + err.message, 'error');
        }
    }

    async function publishToGithub() {
        try {
            collectEditor();
            saveSettings();
            setStatus('Публикую в GitHub…', 'info');
            // гарантируем актуальный sha перед коммитом
            if (!state.remoteSha) {
                await githubGetFile();
            }
            var content = serializePostsFile(state.posts);
            var body = {
                message: 'Блог: обновление записей через админку',
                content: utf8ToBase64(content),
                branch: state.settings.branch
            };
            if (state.remoteSha) body.sha = state.remoteSha;
            var res = await fetch(githubUrl(), {
                method: 'PUT',
                headers: githubHeaders(),
                body: JSON.stringify(body)
            });
            if (!res.ok) {
                var errText = await res.text();
                throw new Error('GitHub PUT ' + res.status + ': ' + errText.slice(0, 300));
            }
            var data = await res.json();
            state.remoteSha = data.content && data.content.sha;
            localStorage.removeItem(STORAGE_DRAFT);
            setStatus('Опубликовано в GitHub (' + state.settings.repo + ', ' + state.settings.branch + '). Коммит: ' + (data.commit && data.commit.sha ? data.commit.sha.slice(0, 7) : 'ok'), 'ok');
        } catch (err) {
            setStatus('Ошибка публикации: ' + err.message, 'error');
        }
    }

    function downloadFile() {
        collectEditor();
        var blob = new Blob([serializePostsFile(state.posts)], { type: 'text/javascript;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'posts.js';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
        setStatus('Файл posts.js скачан. Его можно положить в папку blog/ и закоммитить вручную.', 'ok');
    }

    function bindEvents() {
        els.newPost.addEventListener('click', newPost);
        els.deletePost.addEventListener('click', deleteCurrent);
        els.loadLocal.addEventListener('click', loadLocalPosts);
        els.loadGithub.addEventListener('click', loadFromGithub);
        els.publish.addEventListener('click', publishToGithub);
        els.download.addEventListener('click', downloadFile);

        [els.title, els.slug, els.date, els.author, els.excerpt, els.content, els.published].forEach(function (el) {
            el.addEventListener('input', function () { collectEditor(); renderPreview(); });
            el.addEventListener('change', function () { collectEditor(); renderPreview(); });
        });

        els.title.addEventListener('blur', function () {
            if (!els.slug.value.trim() && els.title.value.trim()) {
                els.slug.value = slugify(els.title.value);
                collectEditor();
            }
        });

        [els.repo, els.branch, els.path].forEach(function (el) { el.addEventListener('change', saveSettings); });
    }

    loadSettings();
    bindEvents();
    renderList();
    loadLocalPosts();
})();
