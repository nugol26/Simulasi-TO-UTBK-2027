(function (global) {
    'use strict';

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function normalizeOperatorsEscaped(str) {
        return String(str == null ? '' : str)
            .replace(/&lt;=/g, '≤')
            .replace(/&gt;=/g, '≥')
            .replace(/!=/g, '≠')
            .replace(/->/g, '→');
    }

    function formatMathHtml(str, allowSvg) {
        var raw = String(str == null ? '' : str);
        var svgBlocks = [];

        if (allowSvg) raw = raw.replace(/<div\b[^>]*>\s*<svg\b[\s\S]*?<\/svg>\s*<\/div>/gi, function (match) {
            var token = '@@SVGBLOCK' + svgBlocks.length + '@@';
            svgBlocks.push(match);
            return token;
        });

        var s = normalizeOperatorsEscaped(escapeHtml(raw));
        s = s.replace(/\^(\{[^}]+\}|[0-9a-zA-Z+-]+)/g, function (_, exp) {
            return '<sup>' + exp.replace(/[{}]/g, '') + '</sup>';
        });
        s = s.replace(/_(\{[^}]+\}|[0-9a-zA-Z+-]+)/g, function (_, sub) {
            return '<sub>' + sub.replace(/[{}]/g, '') + '</sub>';
        });
        s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');

        svgBlocks.forEach(function (blk, idx) {
            s = s.replace('@@SVGBLOCK' + idx + '@@', function () { return blk; });
        });
        return s;
    }

    function formatMarkdownLite(str) {
        var lines = String(str == null ? '' : str).split(/\r?\n/);
        var out = [];
        var inList = false;

        lines.forEach(function (raw) {
            var line = raw.trim();
            if (!line) {
                if (inList) { out.push('</ul>'); inList = false; }
                return;
            }
            if (/^#{1,4}\s+/.test(line)) {
                if (inList) { out.push('</ul>'); inList = false; }
                var title = line.replace(/^#{1,4}\s+/, '');
                out.push('<h4 class="font-extrabold text-sm mt-3 mb-1">' + formatMathHtml(title, false) + '</h4>');
            } else if (/^[-*•]\s+/.test(line)) {
                if (!inList) { out.push('<ul class="list-disc pl-5 space-y-1">'); inList = true; }
                out.push('<li>' + formatMathHtml(line.replace(/^[-*•]\s+/, ''), false) + '</li>');
            } else if (/^\d+\.\s+/.test(line)) {
                if (inList) { out.push('</ul>'); inList = false; }
                out.push('<p class="pl-1">' + formatMathHtml(line, false) + '</p>');
            } else {
                if (inList) { out.push('</ul>'); inList = false; }
                out.push('<p>' + formatMathHtml(line, false) + '</p>');
            }
        });
        if (inList) out.push('</ul>');
        return out.join('\n');
    }

    global.escapeHtml = escapeHtml;
    global.formatMathHtml = formatMathHtml;
    global.formatMarkdownLite = formatMarkdownLite;
})(window);
