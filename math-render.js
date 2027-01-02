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

    // Merender satu ekspresi LaTeX (tanpa tanda $) dengan KaTeX.
    // Jika KaTeX gagal dimuat atau ekspresinya salah, tampilkan teks mentah agar soal tetap terbaca.
    function renderTex(tex) {
        if (global.katex && typeof global.katex.renderToString === 'function') {
            try {
                return global.katex.renderToString('\\displaystyle ' + tex, { throwOnError: false, strict: 'ignore' });
            } catch (e) { /* jatuh ke teks mentah */ }
        }
        return '<code>' + escapeHtml(tex) + '</code>';
    }

    // Garis dan tulisan di gambar soal berwarna hijau tua, sama dengan warna kartu di tema gelap. Di tema gelap gambarnya diberi alas terang.
    if (typeof document !== 'undefined' && document.head) {
        var gayaGambar = document.createElement('style');
        gayaGambar.textContent = '.dark svg[data-gambar-soal]{background:#FAF6F0;border-radius:10px;padding:8px;box-sizing:border-box}';
        document.head.appendChild(gayaGambar);
    }

    // Rumus ditulis dalam LaTeX di antara tanda $...$ (satu baris).
    // Teks di luar tanda $ diperlakukan sebagai teks biasa.
    function formatMathHtml(str, allowSvg) {
        var raw = String(str == null ? '' : str);
        var svgBlocks = [];
        var mathBlocks = [];

        if (allowSvg) raw = raw.replace(/<div\b[^>]*>\s*<svg\b[\s\S]*?<\/svg>\s*<\/div>/gi, function (match) {
            var token = '@@SVGBLOCK' + svgBlocks.length + '@@';
            svgBlocks.push(match.replace(/<svg\b/i, '<svg data-gambar-soal'));
            return token;
        });

        raw = raw.replace(/\$([^$\n]+?)\$/g, function (_, tex) {
            var token = '@@MATHBLOCK' + mathBlocks.length + '@@';
            mathBlocks.push(renderTex(tex));
            return token;
        });

        var s = normalizeOperatorsEscaped(escapeHtml(raw));
        s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');

        mathBlocks.forEach(function (html, idx) {
            s = s.replace('@@MATHBLOCK' + idx + '@@', function () { return html; });
        });
        svgBlocks.forEach(function (blk, idx) {
            s = s.replace('@@SVGBLOCK' + idx + '@@', function () { return blk; });
        });
        return s;
    }

    function formatMarkdownLite(str) {
        var lines = String(str == null ? '' : str).split(/\r?\n/);
        var out = [];
        var inList = false;

        // Tabel Markdown: baris berturut-turut yang diawali dan diakhiri "|". Dibungkus .geser supaya bisa digeser di layar sempit.
        var tabel = [];
        function tutupTabel() {
            if (!tabel.length) return;
            var baris = tabel.map(function (l) { return l.replace(/^\||\|$/g, '').split('|').map(function (s) { return s.trim(); }); })
                .filter(function (b) { return !b.every(function (s) { return /^:?-{2,}:?$/.test(s); }); });
            tabel = [];
            if (!baris.length) return;
            out.push('<div class="geser" tabindex="0" role="region" aria-label="Tabel, bisa digeser ke samping"><table class="tabel-hasil">' + baris.map(function (b, i) {
                var k = i === 0 ? 'th' : 'td';
                return '<tr>' + b.map(function (s) { return '<' + k + '>' + formatMathHtml(s, false) + '</' + k + '>'; }).join('') + '</tr>';
            }).join('') + '</table></div>');
        }
        lines.forEach(function (raw) {
            var line = raw.trim();
            if (/^\|.*\|$/.test(line)) { if (inList) { out.push('</ul>'); inList = false; } tabel.push(line); return; }
            tutupTabel();
            if (/^(-{3,}|\*{3,})$/.test(line)) return;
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
                out.push('<p class="pl-1 nomor"><b>' + line.match(/^\d+\./)[0] + '</b><span>' + formatMathHtml(line.replace(/^\d+\.\s+/, ''), false) + '</span></p>');
            } else {
                if (inList) { out.push('</ul>'); inList = false; }
                out.push('<p>' + formatMathHtml(line, false) + '</p>');
            }
        });
        tutupTabel();
        if (inList) out.push('</ul>');
        return out.join('\n');
    }

    global.escapeHtml = escapeHtml;
    global.formatMathHtml = formatMathHtml;
    global.formatMarkdownLite = formatMarkdownLite;
})(window);
