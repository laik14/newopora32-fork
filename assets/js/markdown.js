/* Простой Markdown-рендерер для блога ОПОРА (без внешних зависимостей) */
(function (global) {
    'use strict';

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderInline(text) {
        var s = escapeHtml(text);
        s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
        s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
        s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
        return s;
    }

    function render(markdown) {
        var source = String(markdown == null ? '' : markdown).replace(/\r\n?/g, '\n');
        var lines = source.split('\n');
        var html = [];
        var paragraph = [];
        var listType = null;
        var inCode = false;
        var codeLines = [];

        function flushParagraph() {
            if (paragraph.length) {
                html.push('<p>' + paragraph.map(renderInline).join('<br>') + '</p>');
                paragraph = [];
            }
        }

        function closeList() {
            if (listType) {
                html.push(listType === 'ul' ? '</ul>' : '</ol>');
                listType = null;
            }
        }

        for (var i = 0; i < lines.length; i++) {
            var line = lines[i];
            var trimmed = line.trim();

            if (/^```/.test(trimmed)) {
                flushParagraph();
                closeList();
                if (inCode) {
                    html.push('<pre><code>' + escapeHtml(codeLines.join('\n')) + '</code></pre>');
                    codeLines = [];
                    inCode = false;
                } else {
                    inCode = true;
                }
                continue;
            }

            if (inCode) {
                codeLines.push(line);
                continue;
            }

            if (!trimmed) {
                flushParagraph();
                closeList();
                continue;
            }

            if (/^---+$/.test(trimmed)) {
                flushParagraph();
                closeList();
                html.push('<hr>');
                continue;
            }

            var heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
            if (heading) {
                flushParagraph();
                closeList();
                var level = heading[1].length;
                html.push('<h' + level + '>' + renderInline(heading[2]) + '</h' + level + '>');
                continue;
            }

            if (/^>\s?/.test(trimmed)) {
                flushParagraph();
                closeList();
                html.push('<blockquote>' + renderInline(trimmed.replace(/^>\s?/, '')) + '</blockquote>');
                continue;
            }

            var ul = trimmed.match(/^[-*]\s+(.+)$/);
            var ol = trimmed.match(/^\d+\.\s+(.+)$/);
            if (ul || ol) {
                flushParagraph();
                var type = ul ? 'ul' : 'ol';
                if (listType !== type) {
                    closeList();
                    listType = type;
                    html.push(type === 'ul' ? '<ul>' : '<ol>');
                }
                html.push('<li>' + renderInline((ul || ol)[1]) + '</li>');
                continue;
            }

            paragraph.push(line.trim());
        }

        flushParagraph();
        closeList();
        if (inCode) {
            html.push('<pre><code>' + escapeHtml(codeLines.join('\n')) + '</code></pre>');
        }
        return html.join('\n');
    }

    global.OporaMarkdown = { render: render, escapeHtml: escapeHtml };
})(window);
