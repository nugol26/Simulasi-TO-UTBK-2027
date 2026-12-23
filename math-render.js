(function () {
    'use strict';

    window.escapeHtml = function (str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    };

    // Konversi pangkat & pecahan vertikal (termasuk negatif & aljabar sederhana)
    window.formatMathHtml = function (raw) {
        var s = window.escapeHtml(raw);

        // Pecahan vertikal: contoh 1/9, -1/27, (x+1)/2, a/b
        s = s.replace(/(^|[\s(=])(\-?\([A-Za-z0-9+\-\s]+\)|\-?[A-Za-z0-9]+)\/(\([A-Za-z0-9+\-\s]+\)|[A-Za-z0-9]+)(?=[\s).,;!?]|$)/g, function (_, lead, num, den) {
            var cleanNum = num.replace(/^\((.*)\)$/, '$1');
            var cleanDen = den.replace(/^\((.*)\)$/, '$1');
            return lead + '<span class="inline-flex flex-col items-center align-middle leading-none mx-0.5 text-[0.82em] font-semibold"><span class="border-b border-current px-1 pb-[1px]">' + cleanNum + '</span><span class="px-1 pt-[1px]">' + cleanDen + '</span></span>';
        });

        // Pangkat dengan kurung: x^(n+1), 2^(-3)
        s = s.replace(/([A-Za-z0-9\)\]])\^\(([^)]+)\)/g, '$1<sup class="text-[0.72em] leading-none ml-[1px]">$2</sup>');

        // Pangkat tanpa kurung: x^2, 2^x, f^-1
        s = s.replace(/([A-Za-z0-9\)\]])\^([A-Za-z0-9+\-]+)/g, '$1<sup class="text-[0.72em] leading-none ml-[1px]">$2</sup>');

        // Simbol matematika rapi
        s = s.replace(/\s*\*\s*/g, ' &times; ');
        s = s.replace(/\s*⇒\s*/g, ' &rArr; ');
        s = s.replace(/\s*→\s*/g, ' &rarr; ');
        return s;
    };

    window.formatMarkdownLite = function (raw) {
        var lines = String(raw || '').replace(/\r\n/g, '\n').split('\n');
        var html = [];
        var inList = false;

        function closeList() {
            if (inList) { html.push('</ul>'); inList = false; }
        }
        function inlineFmt(text) {
            var t = window.formatMathHtml(text);
            t = t.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-[#1F3D2B] dark:text-[#F4ECE1]">$1</strong>');
            t = t.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');
            t = t.replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-[#E2D5C3]/70 dark:bg-[#2F523C] text-[0.88em] font-mono">$1</code>');
            return t;
        }

        for (var i = 0; i < lines.length; i++) {
            var line = lines[i].trim();
            if (!line) { closeList(); continue; }
            if (/^-{3,}$/.test(line)) { closeList(); html.push('<hr class="border-[#E2D5C3] dark:border-[#2F523C] my-3">'); continue; }
            var hMatch = line.match(/^#{1,4}\s+(.*)$/);
            if (hMatch) { closeList(); html.push('<h5 class="text-sm font-extrabold text-[#1F3D2B] dark:text-[#C8A27A] mt-2 mb-1">' + inlineFmt(hMatch[1]) + '</h5>'); continue; }
            var bMatch = line.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
            if (bMatch) {
                if (!inList) { html.push('<ul class="list-disc pl-5 space-y-1 text-sm leading-relaxed">'); inList = true; }
                html.push('<li>' + inlineFmt(bMatch[1]) + '</li>');
                continue;
            }
            closeList();
            html.push('<p class="text-sm leading-relaxed">' + inlineFmt(line) + '</p>');
        }
        closeList();
        return html.join('');
    };
})();
