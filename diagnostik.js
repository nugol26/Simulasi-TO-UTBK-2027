(function (global) {
  'use strict';

  var TOAnswer = (function () {
    var LETTER = ['A', 'B', 'C', 'D', 'E'];
    function isAnswered(q, a) {
      if (a === null || a === undefined) return false;
      if (q && q.type === 'bs') return Array.isArray(a) && a.some(function (v) { return typeof v === 'boolean'; });
      if (q && q.type === 'isian') return String(a).trim() !== '';
      return true;
    }
    function normIsian(s) {
      var t = String(s === null || s === undefined ? '' : s).trim().toLowerCase().replace(/rp/g, '').replace(/\s+/g, '');
      if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
      t = t.replace(',', '.');
      var n = Number(t);
      return t !== '' && isFinite(n) ? String(n) : t;
    }
    function isCorrect(q, a) {
      if (!q || !isAnswered(q, a)) return false;
      if (q.type === 'bs') {
        return Array.isArray(a) && (q.statements || []).every(function (st, i) { return a[i] === st.answer; });
      }
      if (q.type === 'isian') return normIsian(a) === normIsian(q.answer);
      return a === q.answer;
    }
    // Teks ringkas untuk ringkasan AI/salin. isKey=true → kunci jawaban
    function describe(q, a, isKey) {
      if (q.type === 'bs') {
        return (q.statements || []).map(function (st, i) {
          var v = isKey ? st.answer : (Array.isArray(a) ? a[i] : undefined);
          return '(' + (i + 1) + ') ' + (v === true ? 'Benar' : v === false ? 'Salah' : '-');
        }).join('; ');
      }
      if (q.type === 'isian') return (a === null || a === undefined || String(a).trim() === '') ? 'tidak dijawab' : String(a);
      if (a === null || a === undefined) return 'tidak dijawab';
      return LETTER[a] + '. ' + q.options[a];
    }
    // Skor soal 0–1. Benar/Salah: proporsi pernyataan yang cocok dengan kunci (nilai parsial).
    function score(q, a) {
      if (q && q.type === 'bs') {
        var st = q.statements || [];
        if (!st.length || !Array.isArray(a)) return 0;
        var ok = st.filter(function (x, i) { return a[i] === x.answer; }).length;
        return ok / st.length;
      }
      return isCorrect(q, a) ? 1 : 0;
    }
    return { isAnswered: isAnswered, isCorrect: isCorrect, score: score, describe: describe, normIsian: normIsian };
  })();
  global.TOAnswer = TOAnswer;

  function getTimeSignal(spentSec, idealSec) {
    var spent = Number(spentSec) || 0;
    var ideal = Number(idealSec) || 72;
    if (spent === 0) {
      return {
        label: 'Belum terukur',
        hint: 'Tidak terukur',
        cls: 'bg-[#F4ECE1] dark:bg-[#16291E] border-[#E2D5C3] dark:border-[#2F523C] text-[#1F3D2B]/70 dark:text-[#F4ECE1]/70'
      };
    }
    if (spent <= ideal) {
      return {
        label: 'Cepat',
        hint: 'Sesuai tempo',
        cls: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
      };
    }
    if (spent <= Math.round(ideal * 1.35)) {
      return {
        label: 'Sedikit lambat',
        hint: 'Percepat sedikit',
        cls: 'bg-[#C8A27A]/20 border-[#C8A27A]/60 text-[#1F3D2B] dark:text-[#C8A27A]'
      };
    }
    return {
      label: 'Terlalu lama',
      hint: 'Melewati batas ideal',
      cls: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
    };
  }

  function buildTopicGroups(questions, answers, errorTags, timeSpent, idealMap) {
    var buckets = {
      Strongest: [],
      Potential: [],
      Careless: [],
      Weakness: [],
      Audit: []
    };

    var map = {};
    (questions || []).forEach(function (q, idx) {
      var key = (q.subtes || 'TO') + '||' + (q.topic || 'Umum');
      if (!map[key]) {
        map[key] = {
          subtes: q.subtes || 'TO',
          topic: q.topic || 'Umum',
          total: 0,
          correct: 0,
          totalTime: 0,
          tags: []
        };
      }
      var item = map[key];
      item.total += 1;
      item.totalTime += Number(timeSpent && timeSpent[idx]) || 0;
      if (answers && TOAnswer.isCorrect(q, answers[idx])) {
        item.correct += 1;
      } else if (errorTags && errorTags[idx]) {
        item.tags.push(errorTags[idx]);
      } else {
        item.tags.push('Perlu Audit');
      }
    });

    Object.keys(map).forEach(function (key) {
      var m = map[key];
      var ideal = (idealMap && idealMap[m.subtes]) || 72;
      var avgTime = m.total ? Math.round(m.totalTime / m.total) : 0;
      var acc = m.total ? Math.round((m.correct / m.total) * 100) : 0;
      var wrongCount = m.total - m.correct;
      var hasAudit = m.tags.indexOf('Perlu Audit') !== -1;
      var hasConcept = m.tags.indexOf('Tidak Tahu Konsep') !== -1;
      var hasCareless = m.tags.indexOf('Salah Hitung') !== -1 || m.tags.indexOf('Kurang Teliti') !== -1;

      var entry = {
        subtes: m.subtes,
        topic: m.topic,
        total: m.total,
        correct: m.correct,
        acc: acc,
        avgTime: avgTime,
        statusNote: m.correct + '/' + m.total + ' benar (' + acc + '%)'
      };

      if (wrongCount === 0 && avgTime <= ideal) {
        buckets.Strongest.push(entry);
      } else if (wrongCount === 0) {
        entry.statusNote += ' • Tempo masih lambat';
        buckets.Potential.push(entry);
      } else if (hasAudit) {
        entry.statusNote += ' • Belum mikrocek';
        buckets.Audit.push(entry);
      } else if (hasConcept || acc < 50) {
        entry.statusNote += ' • Penguatan konsep';
        buckets.Weakness.push(entry);
      } else if (hasCareless) {
        entry.statusNote += ' • Teliti / hitung';
        buckets.Careless.push(entry);
      } else {
        entry.statusNote += ' • Manajemen waktu';
        buckets.Potential.push(entry);
      }
    });

    return buckets;
  }

  function buildDynamicPlan(groups, correctTotal, total) {
    var acc = total ? Math.round((correctTotal / total) * 100) : 0;
    var weakCount = (groups.Weakness.length || 0) + (groups.Audit.length || 0);
    var carelessCount = groups.Careless.length || 0;
    var strongCount = groups.Strongest.length || 0;

    if (acc >= 85 && weakCount === 0) {
      return {
        modeName: 'Mode Pemeliharaan',
        badgeCls: 'bg-emerald-600 text-white',
        headline: 'Performa kuat — jaga konsistensi & kecepatan',
        segments: [
          { label: 'Latihan Tempo', pct: 40, barCls: 'bg-[#1F3D2B] dark:bg-emerald-500', cardCls: 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800', detail: 'Drill soal setara UTBK dengan timer ketat.' },
          { label: 'Review Teliti', pct: 35, barCls: 'bg-[#C8A27A]', cardCls: 'bg-[#C8A27A]/15 border-[#C8A27A]/60', detail: 'Periksa kembali jebakan tanda & satuan.' },
          { label: 'Eksplorasi HOTS', pct: 25, barCls: 'bg-[#B88F63]', cardCls: 'bg-[#F4ECE1] dark:bg-[#16291E] border-[#E2D5C3] dark:border-[#2F523C]', detail: 'Coba variasi soal penalaran tingkat lanjut.' }
        ]
      };
    }

    if (weakCount > 0 && weakCount >= carelessCount) {
      return {
        modeName: 'Mode Penguatan Konsep',
        badgeCls: 'bg-rose-600 text-white',
        headline: 'Prioritaskan penutupan konsep yang masih bolong',
        segments: [
          { label: 'Konsep Dasar', pct: 55, barCls: 'bg-rose-600', cardCls: 'bg-rose-50 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800', detail: 'Pelajari ulang materi dengan tag Tidak Tahu Konsep.' },
          { label: 'Latihan Terarah', pct: 30, barCls: 'bg-[#C8A27A]', cardCls: 'bg-[#C8A27A]/15 border-[#C8A27A]/60', detail: 'Kerjakan soal bertahap dari mudah ke sedang.' },
          { label: 'Pertahankan Kuat', pct: 15, barCls: 'bg-[#1F3D2B] dark:bg-emerald-500', cardCls: 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800', detail: 'Pemanasan singkat di ' + (strongCount || 'beberapa') + ' topik kuat.' }
        ]
      };
    }

    return {
      modeName: 'Mode Akurasi & Tempo',
      badgeCls: 'bg-[#C8A27A] text-[#16291E]',
      headline: 'Konsep sudah jalan — rapikan ketelitian & waktu',
      segments: [
        { label: 'Audit Teliti', pct: 45, barCls: 'bg-[#B88F63]', cardCls: 'bg-[#C8A27A]/15 border-[#C8A27A]/60', detail: 'Biasakan cek ulang langkah terakhir sebelum memilih.' },
        { label: 'Latihan Tempo', pct: 35, barCls: 'bg-[#1F3D2B] dark:bg-emerald-500', cardCls: 'bg-[#F4ECE1] dark:bg-[#16291E] border-[#E2D5C3] dark:border-[#2F523C]', detail: 'Skip sementara soal yang macet lebih dari 90 detik.' },
        { label: 'Penguatan Tipis', pct: 20, barCls: 'bg-emerald-600', cardCls: 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800', detail: 'Tinjau ulang pembahasan soal yang sempat ragu.' }
      ]
    };
  }

  function buildImprovementSummary(questions, answers, errorTags, timeSpent, idealMap) {
    var counts = {
      'Tidak Tahu Konsep': 0,
      'Salah Hitung': 0,
      'Kurang Teliti': 0,
      'Kehabisan Waktu': 0,
      'Perlu Audit': 0
    };
    var slowCount = 0;
    var unansweredCount = 0;

    (questions || []).forEach(function (q, idx) {
      var ideal = (idealMap && idealMap[q.subtes]) || 72;
      if ((Number(timeSpent && timeSpent[idx]) || 0) > ideal) slowCount += 1;
      if (answers && !TOAnswer.isAnswered(q, answers[idx])) unansweredCount += 1;
      if (answers && !TOAnswer.isCorrect(q, answers[idx])) {
        var tag = (errorTags && errorTags[idx]) || 'Perlu Audit';
        counts[tag] = (counts[tag] || 0) + 1;
      }
    });

    var sections = [];
    if (unansweredCount > 0) {
      sections.push({
        title: 'Belum dijawab (' + unansweredCount + ' soal)',
        badgeCls: 'bg-[#B88F63] text-white',
        panelCls: 'bg-[#C8A27A]/15 border-[#C8A27A]/60',
        advice: 'Soal yang tidak dijawab tidak bisa dianalisis penyebab kesalahannya. Biasakan menjawab semua soal, meski dengan tebakan terbaik, lalu tandai penyebab kesalahannya saat mikrocek.'
      });
    }
    if (counts['Tidak Tahu Konsep'] > 0) {
      sections.push({
        title: 'Konsep (' + counts['Tidak Tahu Konsep'] + ' soal)',
        badgeCls: 'bg-rose-600 text-white',
        panelCls: 'bg-rose-50 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800',
        advice: 'Ulangi definisi inti dan buat rangkuman rumus/pola logika dari topik yang salah karena konsep, lalu kerjakan 3–5 soal sejenis tanpa timer dulu.'
      });
    }
    if (counts['Salah Hitung'] > 0 || counts['Kurang Teliti'] > 0) {
      var totalCareless = counts['Salah Hitung'] + counts['Kurang Teliti'];
      sections.push({
        title: 'Teliti & Hitung (' + totalCareless + ' soal)',
        badgeCls: 'bg-[#B88F63] text-white',
        panelCls: 'bg-[#C8A27A]/15 border-[#C8A27A]/60',
        advice: 'Tulis langkah antara secara rapi (terutama tanda negatif, pertidaksamaan, dan satuan) serta cek kembali pertanyaan akhir soal sebelum mengunci jawaban.'
      });
    }
    if (counts['Kehabisan Waktu'] > 0 || slowCount > 0) {
      sections.push({
        title: 'Tempo & Waktu',
        badgeCls: 'bg-[#1F3D2B] dark:bg-emerald-600 text-[#F4ECE1]',
        panelCls: 'bg-[#F4ECE1] dark:bg-[#16291E] border-[#E2D5C3] dark:border-[#2F523C]',
        advice: 'Terdeteksi ' + slowCount + ' soal melewati batas waktu ideal. Biasakan melewati soal buntu sementara agar poin dari soal mudah tidak hilang.'
      });
    }
    if (!sections.length) {
      sections.push({
        title: 'Stabil',
        badgeCls: 'bg-emerald-600 text-white',
        panelCls: 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800',
        advice: 'Tidak ada pola kesalahan dominan pada simulasi ini. Pertahankan akurasi dan lanjutkan latihan dengan tingkat kesulitan lebih tinggi.'
      });
    }
    return sections;
  }

  global.NugolDiagnostik = {
    getTimeSignal: getTimeSignal,
    buildTopicGroups: buildTopicGroups,
    buildDynamicPlan: buildDynamicPlan,
    buildImprovementSummary: buildImprovementSummary
  };
})(window);
