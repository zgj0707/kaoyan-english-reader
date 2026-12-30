(function () {
  'use strict';

  var STORAGE_KEY = 'kaoyan_english1_reader_v1';
  var DEFAULT_STATE = {
    year: 2010,
    passageIndex: 0,
    mode: 'blind',
    longOnly: false,
    overviewOpen: true,
    completed: {},
    savedVocab: {},
    vocabFilter: 'all',
    maskMeaning: false
  };

  var state = loadState();
  var expandedSentences = {};
  var expandAllActive = false;
  var toastTimer = null;

  var manifest = window.KAOYAN_MANIFEST || { years: [], totalPlannedPassages: 68 };
  var loadingYear = null;
  var loadErrorYear = null;
  var loadingPromises = {};

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return cloneDefaults();
      }
      var parsed = JSON.parse(raw);
      return {
        year: typeof parsed.year === 'number' ? parsed.year : DEFAULT_STATE.year,
        passageIndex: typeof parsed.passageIndex === 'number' ? parsed.passageIndex : 0,
        mode: ['blind', 'skeleton', 'full'].indexOf(parsed.mode) >= 0 ? parsed.mode : 'blind',
        longOnly: Boolean(parsed.longOnly),
        overviewOpen: typeof parsed.overviewOpen === 'boolean' ? parsed.overviewOpen : true,
        completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
        savedVocab: parsed.savedVocab && typeof parsed.savedVocab === 'object' ? parsed.savedVocab : {},
        vocabFilter: ['all', 'learning', 'mastered'].indexOf(parsed.vocabFilter) >= 0 ? parsed.vocabFilter : 'all',
        maskMeaning: Boolean(parsed.maskMeaning)
      };
    } catch (err) {
      return cloneDefaults();
    }
  }

  function cloneDefaults() {
    return {
      year: DEFAULT_STATE.year,
      passageIndex: DEFAULT_STATE.passageIndex,
      mode: DEFAULT_STATE.mode,
      longOnly: DEFAULT_STATE.longOnly,
      overviewOpen: DEFAULT_STATE.overviewOpen,
      completed: {},
      savedVocab: {},
      vocabFilter: DEFAULT_STATE.vocabFilter,
      maskMeaning: DEFAULT_STATE.maskMeaning
    };
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage quota or private mode failures gracefully.
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text === 'string') {
      node.textContent = text;
    }
    return node;
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 2200);
  }

  function getYearManifestItem(year) {
    if (!Array.isArray(manifest.years)) {
      return null;
    }
    for (var i = 0; i < manifest.years.length; i += 1) {
      if (manifest.years[i].year === year) {
        return manifest.years[i];
      }
    }
    return null;
  }

  function getYearData(year) {
    var store = window.KAOYAN_DATA || {};
    var entry = store[year];
    if (entry && Array.isArray(entry.passages) && entry.passages.length > 0) {
      return entry;
    }
    return null;
  }

  function ensureYearLoaded(year) {
    if (getYearData(year)) {
      loadingYear = null;
      loadErrorYear = null;
      return Promise.resolve(true);
    }
    var item = getYearManifestItem(year);
    if (!item || !item.ready || !item.script) {
      loadingYear = null;
      loadErrorYear = null;
      return Promise.resolve(false);
    }
    if (loadingPromises[year]) {
      return loadingPromises[year];
    }

    loadingYear = year;
    loadErrorYear = null;
    renderArticle();

    loadingPromises[year] = new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = item.script;
      script.async = true;
      script.onload = function () {
        delete loadingPromises[year];
        if (loadingYear === year) {
          loadingYear = null;
        }
        loadErrorYear = null;
        if (state.year === year) {
          renderAll();
        }
        resolve(true);
      };
      script.onerror = function () {
        delete loadingPromises[year];
        if (loadingYear === year) {
          loadingYear = null;
        }
        loadErrorYear = year;
        if (state.year === year) {
          renderAll();
        }
        resolve(false);
      };
      document.body.appendChild(script);
    });

    return loadingPromises[year];
  }

  function getCurrentPassage() {
    var yd = getYearData(state.year);
    if (!yd) {
      return null;
    }
    if (state.passageIndex < 0 || state.passageIndex >= yd.passages.length) {
      state.passageIndex = 0;
    }
    return yd.passages[state.passageIndex];
  }

  function countVocab() {
    return Object.keys(state.savedVocab).length;
  }

  function countCompletedTotal() {
    return Object.keys(state.completed).filter(function (k) {
      return Boolean(state.completed[k]);
    }).length;
  }

  function countCompletedInYear(year) {
    var yd = getYearData(year);
    if (yd) {
      var count = 0;
      yd.passages.forEach(function (p) {
        if (state.completed[p.id]) {
          count += 1;
        }
      });
      return count;
    }
    var prefix = year + '-text-';
    return Object.keys(state.completed).filter(function (k) {
      return k.indexOf(prefix) === 0 && Boolean(state.completed[k]);
    }).length;
  }

  function updateVocabCounters() {
    var count = String(countVocab());
    var desktopCount = document.getElementById('desktopVocabCount');
    var mobileCount = document.getElementById('mobileVocabCount');
    if (desktopCount) {
      desktopCount.textContent = count;
    }
    if (mobileCount) {
      mobileCount.textContent = count;
    }
  }

  function renderProgress() {
    var yd = getYearData(state.year);
    var yearDone = countCompletedInYear(state.year);
    var yearTotal = yd ? yd.passages.length : 4;
    var totalDone = countCompletedTotal();
    var totalPlanned = manifest.totalPlannedPassages || 68;

    var yearText = document.getElementById('yearProgressText');
    var yearBar = document.getElementById('yearProgressBar');
    var totalText = document.getElementById('totalProgressText');

    if (yearText) {
      yearText.textContent = yearDone + '/' + yearTotal + '篇';
    }
    if (yearBar) {
      var pct = yearTotal > 0 ? Math.round((yearDone / yearTotal) * 100) : 0;
      yearBar.style.width = pct + '%';
    }
    if (totalText) {
      totalText.textContent = totalDone + '/' + totalPlanned + '篇';
    }
  }

  function buildYearList(container, onSelect) {
    container.innerHTML = '';
    manifest.years.forEach(function (item) {
      var group = el('div', 'year-group');
      var isActiveYear = item.year === state.year;
      var btn = el('button', 'year-btn');
      btn.type = 'button';
      if (isActiveYear) {
        btn.classList.add('is-active');
      }
      if (!item.ready) {
        btn.classList.add('is-planned');
      }
      var left = el('span', '', item.year + '年');
      var rightText = item.ready ? ('已完成' + countCompletedInYear(item.year) + '/' + item.passageCount + '篇') : '待录入';
      var right = el('span', 'year-status', rightText);
      btn.appendChild(left);
      btn.appendChild(right);
      btn.addEventListener('click', function () {
        state.year = item.year;
        state.passageIndex = 0;
        expandedSentences = {};
        expandAllActive = false;
        saveState();
        renderAll();
        if (item.ready && !getYearData(item.year)) {
          ensureYearLoaded(item.year);
        } else if (onSelect && !item.ready) {
          onSelect();
        }
      });
      group.appendChild(btn);

      if (isActiveYear && item.ready) {
        var yd = getYearData(item.year);
        if (yd) {
          var subList = el('div', 'sidebar-passages');
          yd.passages.forEach(function (p, idx) {
            var pBtn = el('button', 'sidebar-passage-btn');
            pBtn.type = 'button';
            if (idx === state.passageIndex) {
              pBtn.classList.add('is-active');
            }
            var label = el('span', 'sidebar-passage-label', p.indexLabel + ' ' + p.title);
            pBtn.appendChild(label);
            if (state.completed[p.id]) {
              pBtn.appendChild(el('span', 'sidebar-passage-mark', '已完成'));
            }
            pBtn.addEventListener('click', function () {
              state.passageIndex = idx;
              expandedSentences = {};
              expandAllActive = false;
              saveState();
              renderAll();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              if (onSelect) {
                onSelect();
              }
            });
            subList.appendChild(pBtn);
          });
          group.appendChild(subList);
        }
      }

      container.appendChild(group);
    });
  }

  function renderHeaderAndControls() {
    var crumb = document.getElementById('topbarBreadcrumb');
    var meta = document.getElementById('topbarMeta');
    var passage = getCurrentPassage();
    var yd = getYearData(state.year);

    if (crumb) {
      crumb.textContent = state.year + '年考研英语一' + (passage ? (' ' + passage.indexLabel) : '');
    }
    if (meta) {
      if (yd && passage) {
        var modeLabel = state.mode === 'blind' ? '盲读自测模式' : (state.mode === 'skeleton' ? '主干透视模式' : '全览精读模式');
        meta.textContent = passage.topicTag + ' / ' + modeLabel + (state.longOnly ? ' / 仅看长难句' : '');
      } else if (loadingYear === state.year) {
        meta.textContent = '正在加载精读内容...';
      } else if (loadErrorYear === state.year) {
        meta.textContent = '加载失败，请点击重试';
      } else {
        meta.textContent = '规划年份，待录入精读内容';
      }
    }

    var segButtons = document.querySelectorAll('.seg-btn');
    segButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-mode') === state.mode);
    });

    var mobileModeButtons = document.querySelectorAll('[data-mobile-mode]');
    mobileModeButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-mobile-mode') === state.mode);
    });

    var desktopLong = document.getElementById('desktopLongOnlyBtn');
    if (desktopLong) {
      desktopLong.classList.toggle('is-active', state.longOnly);
      desktopLong.setAttribute('aria-pressed', String(state.longOnly));
    }

    var mobileLong = document.getElementById('mobileLongOnlyBtn');
    if (mobileLong) {
      mobileLong.classList.toggle('is-active', state.longOnly);
      mobileLong.setAttribute('aria-pressed', String(state.longOnly));
      mobileLong.textContent = state.longOnly ? '显示全部句子' : '切换为仅看长难句';
    }

    var expandBtn = document.getElementById('expandAllBtn');
    if (expandBtn) {
      if (state.mode === 'full' || state.longOnly) {
        expandBtn.hidden = true;
      } else {
        expandBtn.hidden = false;
        expandBtn.textContent = expandAllActive ? '收起全文译文' : '展开全文译文';
      }
    }
  }

  function renderPassageTabs() {
    var tabs = document.getElementById('passageTabs');
    if (!tabs) {
      return;
    }
    tabs.innerHTML = '';
    var yd = getYearData(state.year);
    if (!yd) {
      tabs.hidden = true;
      return;
    }
    tabs.hidden = false;
    yd.passages.forEach(function (p, idx) {
      var btn = el('button', 'passage-tab');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === state.passageIndex));
      if (idx === state.passageIndex) {
        btn.classList.add('is-active');
      }
      btn.appendChild(el('span', '', p.indexLabel + ' ' + p.title));
      if (state.completed[p.id]) {
        btn.appendChild(el('span', 'tab-done-dot', '已读'));
      }
      btn.addEventListener('click', function () {
        state.passageIndex = idx;
        expandedSentences = {};
        expandAllActive = false;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      tabs.appendChild(btn);
    });
  }

  function renderSegments(container, sentence, highlightSkeleton) {
    if (!highlightSkeleton || !Array.isArray(sentence.segments) || sentence.segments.length === 0) {
      container.textContent = sentence.en;
      return;
    }
    sentence.segments.forEach(function (seg) {
      var role = seg.role || 'normal';
      if (role === 'normal') {
        container.appendChild(document.createTextNode(seg.text));
      } else {
        var span = el('span', 'seg-' + role, seg.text);
        container.appendChild(span);
      }
    });
  }

  function buildAnalysisBlock(sentence) {
    var a = sentence.analysis;
    if (!a) {
      return null;
    }
    var wrap = el('div', 'analysis-block');
    wrap.appendChild(el('p', 'analysis-pattern', '句型拆解：' + a.patternName));

    var backboneLine = el('p', 'analysis-line');
    backboneLine.appendChild(el('span', 'analysis-key', '主干提取：'));
    backboneLine.appendChild(el('span', 'analysis-backbone-en', a.backboneEn));
    wrap.appendChild(backboneLine);

    var backboneZhLine = el('p', 'analysis-line');
    backboneZhLine.appendChild(el('span', 'analysis-key', '主干直译：'));
    backboneZhLine.appendChild(document.createTextNode(a.backboneZh));
    wrap.appendChild(backboneZhLine);

    if (Array.isArray(a.breakdown) && a.breakdown.length > 0) {
      var list = el('ul', 'breakdown-list');
      a.breakdown.forEach(function (b) {
        var li = el('li', 'breakdown-item');
        li.appendChild(el('span', 'breakdown-role', b.roleLabel));
        li.appendChild(el('span', 'breakdown-chunk', b.chunk));
        li.appendChild(el('span', 'breakdown-exp', b.explanation));
        list.appendChild(li);
      });
      wrap.appendChild(list);
    }

    var tipLine = el('p', 'analysis-line');
    tipLine.appendChild(el('span', 'analysis-key', '翻译心法：'));
    tipLine.appendChild(document.createTextNode(a.translationTip));
    wrap.appendChild(tipLine);

    var examLine = el('p', 'analysis-line');
    examLine.appendChild(el('span', 'analysis-caution', '命题与考点提示：'));
    examLine.appendChild(document.createTextNode(a.examPoint));
    wrap.appendChild(examLine);

    return wrap;
  }

  function buildSentenceDetail(sentence, showCloseBtn, sentenceNumber) {
    var box = el('div', 'sentence-row');
    if (showCloseBtn) {
      var head = el('div', 'inline-note-head');
      var labelWrap = el('div', 'sentence-row-head');
      labelWrap.style.marginBottom = '0';
      labelWrap.appendChild(el('span', 'sentence-index', '第' + sentenceNumber + '句解析'));
      if (sentence.isLongSentence) {
        labelWrap.appendChild(el('span', 'long-tag', '核心长难句'));
      }
      head.appendChild(labelWrap);
      var closeBtn = el('button', 'para-toggle-btn', '收起');
      closeBtn.type = 'button';
      closeBtn.addEventListener('click', function () {
        delete expandedSentences[sentence.id];
        renderArticle();
      });
      head.appendChild(closeBtn);
      box.appendChild(head);
    }

    box.appendChild(el('p', 'sentence-zh', sentence.zh));
    if (sentence.note) {
      var noteP = el('p', 'sentence-note');
      noteP.appendChild(el('span', 'analysis-key', '点拨：'));
      noteP.appendChild(document.createTextNode(sentence.note));
      box.appendChild(noteP);
    }

    if (sentence.isLongSentence && sentence.analysis) {
      var analysisEl = buildAnalysisBlock(sentence);
      if (analysisEl) {
        box.appendChild(analysisEl);
      }
    }
    return box;
  }

  function buildOverviewSection(passage) {
    var sec = el('section', 'overview-section');
    var toggle = el('button', 'overview-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', String(state.overviewOpen));
    toggle.appendChild(el('span', '', '篇首导读与行文脉络'));
    toggle.appendChild(el('span', 'overview-toggle-hint', state.overviewOpen ? '收起' : '展开'));
    toggle.addEventListener('click', function () {
      state.overviewOpen = !state.overviewOpen;
      saveState();
      renderArticle();
    });
    sec.appendChild(toggle);

    if (state.overviewOpen) {
      var body = el('div', 'overview-body');
      var grid = el('div', 'overview-grid');

      var mItem = el('div');
      mItem.appendChild(el('div', 'overview-item-label', '核心主旨'));
      mItem.appendChild(el('p', 'overview-item-text', passage.overview.mainIdea));
      grid.appendChild(mItem);

      var aItem = el('div');
      aItem.appendChild(el('div', 'overview-item-label', '作者态度'));
      aItem.appendChild(el('p', 'overview-item-text', passage.overview.authorAttitude));
      grid.appendChild(aItem);

      var eItem = el('div');
      eItem.appendChild(el('div', 'overview-item-label', '命题规律与避坑提示'));
      eItem.appendChild(el('p', 'overview-item-text', passage.overview.examTips));
      grid.appendChild(eItem);

      body.appendChild(grid);

      if (Array.isArray(passage.overview.structureFlow) && passage.overview.structureFlow.length > 0) {
        var list = el('ul', 'flow-list');
        passage.overview.structureFlow.forEach(function (f) {
          var li = el('li', 'flow-item');
          li.appendChild(el('span', 'flow-para', f.para));
          var content = el('div', 'flow-content');
          content.appendChild(el('span', 'flow-label', f.label));
          content.appendChild(document.createTextNode(f.detail));
          li.appendChild(content);
          list.appendChild(li);
        });
        body.appendChild(list);
      }

      sec.appendChild(body);
    }

    return sec;
  }

  function buildLegendBar() {
    var bar = el('div', 'legend-bar');
    var items = [
      { cls: 'swatch-main', label: '主谓宾主干' },
      { cls: 'swatch-connector', label: '逻辑连接词' },
      { cls: 'swatch-modifier', label: '从句与修饰成分' },
      { cls: 'swatch-long', label: '虚线标记为核心长难句' }
    ];
    items.forEach(function (it) {
      var wrap = el('span', 'legend-item');
      wrap.appendChild(el('span', 'legend-swatch ' + it.cls));
      wrap.appendChild(document.createTextNode(it.label));
      bar.appendChild(wrap);
    });
    return bar;
  }

  function toggleSaveVocab(item, passage) {
    if (state.savedVocab[item.id]) {
      delete state.savedVocab[item.id];
      showToast('已从生词本移除：' + item.word);
    } else {
      state.savedVocab[item.id] = {
        id: item.id,
        word: item.word,
        ipa: item.ipa || '',
        pos: item.pos || '',
        meaning: item.meaning || '',
        contextNote: item.contextNote || '',
        collocation: item.collocation || '',
        source: state.year + '年' + passage.indexLabel,
        mastered: false
      };
      showToast('已加入生词本：' + item.word);
    }
    saveState();
    updateVocabCounters();
    renderArticle();
    renderVocabDrawer();
  }

  function buildVocabSection(passage) {
    var sec = el('section', 'vocab-section');
    sec.appendChild(el('h2', 'section-title', '本篇高频考点词汇'));
    sec.appendChild(el('p', 'section-subtitle', '精选' + passage.vocab.length + '个真题高频与熟词僻义词条，点击右侧按钮收藏至个人生词本'));

    var list = el('div', 'vocab-list');
    passage.vocab.forEach(function (item) {
      var row = el('div', 'vocab-row');
      var main = el('div', 'vocab-main');

      var line = el('div', 'vocab-word-line');
      line.appendChild(el('span', 'vocab-word', item.word));
      if (item.ipa) {
        line.appendChild(el('span', 'vocab-ipa', item.ipa));
      }
      if (item.pos) {
        line.appendChild(el('span', 'vocab-pos', item.pos));
      }
      main.appendChild(line);
      main.appendChild(el('p', 'vocab-meaning', item.meaning));
      if (item.contextNote) {
        main.appendChild(el('p', 'vocab-context', item.contextNote));
      }
      if (item.collocation) {
        main.appendChild(el('p', 'vocab-collocation', '常用搭配：' + item.collocation));
      }

      var saved = Boolean(state.savedVocab[item.id]);
      var saveBtn = el('button', 'vocab-save-btn' + (saved ? ' is-saved' : ''), saved ? '已收藏' : '加入生词本');
      saveBtn.type = 'button';
      saveBtn.addEventListener('click', function () {
        toggleSaveVocab(item, passage);
      });

      row.appendChild(main);
      row.appendChild(saveBtn);
      list.appendChild(row);
    });

    sec.appendChild(list);
    return sec;
  }

  function buildPassageFooter(passage) {
    var yd = getYearData(state.year);
    var footer = el('footer', 'passage-footer');
    var isDone = Boolean(state.completed[passage.id]);

    var doneBtn = el('button', 'btn-primary' + (isDone ? ' is-done' : ''), isDone ? '已完成精读（点击取消）' : '标记本篇已精读');
    doneBtn.type = 'button';
    doneBtn.addEventListener('click', function () {
      if (state.completed[passage.id]) {
        delete state.completed[passage.id];
        showToast('已取消本篇完成标记');
      } else {
        state.completed[passage.id] = true;
        showToast('已记录' + state.year + '年' + passage.indexLabel + '精读完成');
      }
      saveState();
      renderAll();
    });
    footer.appendChild(doneBtn);

    var navGroup = el('div', 'passage-nav-group');
    var prevBtn = el('button', 'passage-nav-btn', '上一篇');
    prevBtn.type = 'button';
    prevBtn.disabled = state.passageIndex <= 0;
    prevBtn.addEventListener('click', function () {
      if (state.passageIndex > 0) {
        state.passageIndex -= 1;
        expandedSentences = {};
        expandAllActive = false;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    var nextBtn = el('button', 'passage-nav-btn', '下一篇');
    nextBtn.type = 'button';
    nextBtn.disabled = !yd || state.passageIndex >= yd.passages.length - 1;
    nextBtn.addEventListener('click', function () {
      if (yd && state.passageIndex < yd.passages.length - 1) {
        state.passageIndex += 1;
        expandedSentences = {};
        expandAllActive = false;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    navGroup.appendChild(prevBtn);
    navGroup.appendChild(nextBtn);
    footer.appendChild(navGroup);

    return footer;
  }

  function renderArticle() {
    var container = document.getElementById('articleContainer');
    if (!container) {
      return;
    }
    container.innerHTML = '';

    var passage = getCurrentPassage();
    if (!passage) {
      if (loadingYear === state.year) {
        var loadingBox = el('div', 'empty-state');
        loadingBox.appendChild(el('h2', 'empty-title', '正在加载' + state.year + '年精读内容...'));
        loadingBox.appendChild(el('p', 'empty-desc', '首次切换该年份需按需拉取对应精读文件，加载完成后将直接呈现全部译文、长难句拆解与高频词汇。'));
        container.appendChild(loadingBox);
        return;
      }
      if (loadErrorYear === state.year) {
        var errorBox = el('div', 'empty-state');
        errorBox.appendChild(el('h2', 'empty-title', state.year + '年精读内容加载失败'));
        errorBox.appendChild(el('p', 'empty-desc', '网络波动或本地文件缺失，请稍后重试。'));
        var retryBtn = el('button', 'btn-primary', '重新加载');
        retryBtn.type = 'button';
        retryBtn.addEventListener('click', function () {
          ensureYearLoaded(state.year);
        });
        errorBox.appendChild(retryBtn);
        container.appendChild(errorBox);
        return;
      }
      var empty = el('div', 'empty-state');
      empty.appendChild(el('h2', 'empty-title', state.year + '年考研英语一阅读内容待录入'));
      empty.appendChild(el('p', 'empty-desc', '该年份已在2010年至2026年精读路线中预留接口。后续按项目说明新增对应年份数据文件，即可直接点亮阅读与长难句解析功能。'));
      var backBtn = el('button', 'btn-primary', '返回2010年精读');
      backBtn.type = 'button';
      backBtn.addEventListener('click', function () {
        state.year = 2010;
        state.passageIndex = 0;
        saveState();
        renderAll();
      });
      empty.appendChild(backBtn);
      container.appendChild(empty);
      return;
    }

    // Article Header
    var header = el('header', 'article-header');
    var kicker = el('div', 'article-kicker');
    kicker.appendChild(el('span', '', state.year + '年考研英语一' + passage.indexLabel));
    kicker.appendChild(el('span', 'kicker-divider'));
    kicker.appendChild(el('span', 'kicker-topic', passage.topicTag));
    header.appendChild(kicker);
    header.appendChild(el('h1', 'article-title', passage.title));
    header.appendChild(el('p', 'article-source', passage.sourceInfo));
    container.appendChild(header);

    // Overview
    container.appendChild(buildOverviewSection(passage));

    // Mode Legend / Tip
    if (state.mode === 'skeleton' || state.longOnly) {
      container.appendChild(buildLegendBar());
    }
    if (!state.longOnly && state.mode !== 'full') {
      container.appendChild(el('p', 'reading-tip', '阅读提示：点击文中任意句子，即可在段落下方展开中文译文、点拨与长难句拆解；带虚线下划线的句子为核心长难句。'));
    }

    // Content: Long Sentences Only Filter
    if (state.longOnly) {
      var longCount = 0;
      passage.paragraphs.forEach(function (para) {
        para.sentences.forEach(function (s, sIdx) {
          if (!s.isLongSentence) {
            return;
          }
          longCount += 1;
          var block = el('section', 'paragraph-block');
          var head = el('div', 'sentence-row-head');
          head.appendChild(el('span', 'paragraph-label', para.label));
          head.appendChild(el('span', 'sentence-index', '第' + (sIdx + 1) + '句'));
          head.appendChild(el('span', 'long-tag', '核心长难句'));
          block.appendChild(head);

          var enP = el('p', 'sentence-row-en');
          renderSegments(enP, s, true);
          block.appendChild(enP);
          block.appendChild(el('p', 'sentence-zh', s.zh));
          if (s.note) {
            var noteP = el('p', 'sentence-note');
            noteP.appendChild(el('span', 'analysis-key', '点拨：'));
            noteP.appendChild(document.createTextNode(s.note));
            block.appendChild(noteP);
          }
          var analysisEl = buildAnalysisBlock(s);
          if (analysisEl) {
            block.appendChild(analysisEl);
          }
          container.appendChild(block);
        });
      });

      if (longCount === 0) {
        container.appendChild(el('p', 'reading-tip', '本篇暂未标记核心长难句。'));
      }
    } else {
      passage.paragraphs.forEach(function (para) {
        var block = el('section', 'paragraph-block');
        var pHead = el('div', 'paragraph-head');
        var labelWrap = el('div', 'paragraph-label-wrap');
        labelWrap.appendChild(el('span', 'paragraph-label', para.label));
        labelWrap.appendChild(el('span', 'paragraph-summary', para.summary));
        pHead.appendChild(labelWrap);

        if (state.mode !== 'full') {
          var allExpandedInPara = para.sentences.every(function (s) {
            return Boolean(expandedSentences[s.id]);
          });
          var pToggle = el('button', 'para-toggle-btn', allExpandedInPara ? '收起本段译文' : '展开本段译文');
          pToggle.type = 'button';
          pToggle.addEventListener('click', function () {
            para.sentences.forEach(function (s) {
              if (allExpandedInPara) {
                delete expandedSentences[s.id];
              } else {
                expandedSentences[s.id] = true;
              }
            });
            renderArticle();
          });
          pHead.appendChild(pToggle);
        }
        block.appendChild(pHead);

        if (state.mode === 'full') {
          para.sentences.forEach(function (s, sIdx) {
            var row = el('div', 'sentence-row');
            var sHead = el('div', 'sentence-row-head');
            sHead.appendChild(el('span', 'sentence-index', '第' + (sIdx + 1) + '句'));
            if (s.isLongSentence) {
              sHead.appendChild(el('span', 'long-tag', '核心长难句'));
            }
            row.appendChild(sHead);

            var enP = el('p', 'sentence-row-en');
            renderSegments(enP, s, true);
            row.appendChild(enP);
            row.appendChild(el('p', 'sentence-zh', s.zh));
            if (s.note) {
              var noteP = el('p', 'sentence-note');
              noteP.appendChild(el('span', 'analysis-key', '点拨：'));
              noteP.appendChild(document.createTextNode(s.note));
              row.appendChild(noteP);
            }
            if (s.isLongSentence && s.analysis) {
              var aEl = buildAnalysisBlock(s);
              if (aEl) {
                row.appendChild(aEl);
              }
            }
            block.appendChild(row);
          });
        } else {
          var prose = el('p', 'para-prose');
          para.sentences.forEach(function (s, sIdx) {
            var span = el('span', 'sentence-inline');
            span.setAttribute('role', 'button');
            span.setAttribute('tabindex', '0');
            span.setAttribute('aria-expanded', String(Boolean(expandedSentences[s.id])));
            if (expandedSentences[s.id]) {
              span.classList.add('is-expanded');
            }
            if (s.isLongSentence) {
              span.classList.add('is-long-marked');
            }
            renderSegments(span, s, state.mode === 'skeleton');

            var toggleSentence = function () {
              if (expandedSentences[s.id]) {
                delete expandedSentences[s.id];
              } else {
                expandedSentences[s.id] = true;
              }
              renderArticle();
            };

            span.addEventListener('click', toggleSentence);
            span.addEventListener('keydown', function (ev) {
              if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                toggleSentence();
              }
            });

            prose.appendChild(span);
            if (sIdx < para.sentences.length - 1) {
              prose.appendChild(document.createTextNode(' '));
            }
          });
          block.appendChild(prose);

          var expandedInPara = [];
          para.sentences.forEach(function (s, sIdx) {
            if (expandedSentences[s.id]) {
              expandedInPara.push({ sentence: s, num: sIdx + 1 });
            }
          });

          if (expandedInPara.length > 0) {
            var notesWrap = el('div', 'inline-notes');
            expandedInPara.forEach(function (entry) {
              notesWrap.appendChild(buildSentenceDetail(entry.sentence, true, entry.num));
            });
            block.appendChild(notesWrap);
          }
        }

        container.appendChild(block);
      });
    }

    container.appendChild(buildVocabSection(passage));
    container.appendChild(buildPassageFooter(passage));
  }

  function renderVocabDrawer() {
    var body = document.getElementById('vocabDrawerBody');
    if (!body) {
      return;
    }
    body.innerHTML = '';

    var filterBtns = document.querySelectorAll('.filter-tab');
    filterBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-vocab-filter') === state.vocabFilter);
    });

    var maskBtn = document.getElementById('maskMeaningBtn');
    if (maskBtn) {
      maskBtn.classList.toggle('is-active', state.maskMeaning);
      maskBtn.setAttribute('aria-pressed', String(state.maskMeaning));
      maskBtn.textContent = state.maskMeaning ? '显示全部释义' : '遮盖释义自测';
    }

    var allItems = Object.keys(state.savedVocab).map(function (k) {
      return state.savedVocab[k];
    });

    var filtered = allItems.filter(function (it) {
      if (state.vocabFilter === 'learning') {
        return !it.mastered;
      }
      if (state.vocabFilter === 'mastered') {
        return Boolean(it.mastered);
      }
      return true;
    });

    if (filtered.length === 0) {
      var empty = el('p', 'reading-tip');
      empty.textContent = allItems.length === 0 ? '生词本暂无内容，可在阅读文章下方点击加入生词本。' : '当前筛选分类下暂无生词。';
      body.appendChild(empty);
      return;
    }

    filtered.forEach(function (item) {
      var row = el('div', 'vocab-row');
      var main = el('div', 'vocab-main');

      var line = el('div', 'vocab-word-line');
      line.appendChild(el('span', 'vocab-word', item.word));
      if (item.pos) {
        line.appendChild(el('span', 'vocab-pos', item.pos));
      }
      if (item.source) {
        line.appendChild(el('span', 'vocab-ipa', item.source));
      }
      main.appendChild(line);

      var meaningP = el('p', 'vocab-meaning' + (state.maskMeaning ? ' is-masked' : ''), item.meaning);
      meaningP.addEventListener('click', function () {
        if (state.maskMeaning) {
          meaningP.classList.toggle('is-masked');
        }
      });
      main.appendChild(meaningP);

      if (item.collocation) {
        main.appendChild(el('p', 'vocab-collocation', item.collocation));
      }

      var actions = el('div', 'drawer-vocab-actions');
      var toggleBtn = el('button', 'vocab-save-btn' + (item.mastered ? ' is-saved' : ''), item.mastered ? '已掌握' : '标记掌握');
      toggleBtn.type = 'button';
      toggleBtn.addEventListener('click', function () {
        item.mastered = !item.mastered;
        state.savedVocab[item.id] = item;
        saveState();
        renderVocabDrawer();
      });

      var removeBtn = el('button', 'vocab-save-btn', '移除');
      removeBtn.type = 'button';
      removeBtn.addEventListener('click', function () {
        delete state.savedVocab[item.id];
        saveState();
        updateVocabCounters();
        renderVocabDrawer();
        renderArticle();
      });

      actions.appendChild(toggleBtn);
      actions.appendChild(removeBtn);

      row.appendChild(main);
      row.appendChild(actions);
      body.appendChild(row);
    });
  }

  function exportVocabMarkdown() {
    var items = Object.keys(state.savedVocab).map(function (k) {
      return state.savedVocab[k];
    });
    if (items.length === 0) {
      showToast('生词本为空，暂无可导出内容');
      return;
    }

    var lines = ['# 考研英语一生词本笔记', ''];
    items.forEach(function (it, idx) {
      var status = it.mastered ? '已掌握' : '待巩固';
      lines.push((idx + 1) + '. **' + it.word + '** ' + (it.ipa || '') + '（' + (it.pos || '') + '）[' + status + ']');
      lines.push('   - 释义：' + it.meaning);
      if (it.collocation) {
        lines.push('   - 搭配：' + it.collocation);
      }
      if (it.source) {
        lines.push('   - 来源：' + it.source);
      }
      lines.push('');
    });

    try {
      var blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = '考研英语一生词本.md';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('已导出生词本笔记');
    } catch (err) {
      showToast('当前环境不支持直接下载文件');
    }
  }

  function openDrawer(id) {
    var backdrop = document.getElementById('drawerBackdrop');
    var drawer = document.getElementById(id);
    if (!backdrop || !drawer) {
      return;
    }
    closeAllDrawers();
    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllDrawers() {
    var backdrop = document.getElementById('drawerBackdrop');
    var drawers = document.querySelectorAll('.drawer');
    drawers.forEach(function (d) {
      d.hidden = true;
    });
    if (backdrop) {
      backdrop.hidden = true;
    }
    document.body.style.overflow = '';
  }

  function setMode(mode) {
    state.mode = mode;
    if (state.longOnly) {
      state.longOnly = false;
    }
    saveState();
    renderAll();
  }

  function toggleLongOnly() {
    state.longOnly = !state.longOnly;
    saveState();
    renderAll();
    showToast(state.longOnly ? '已切换至仅看核心长难句' : '已恢复全文阅读');
  }

  function handleResetProgress() {
    var ok = window.confirm('确定清空所有已读标记和个人生词本吗？此操作无法撤销。');
    if (!ok) {
      return;
    }
    state = cloneDefaults();
    expandedSentences = {};
    expandAllActive = false;
    saveState();
    renderAll();
    closeAllDrawers();
    showToast('学习进度已重置');
  }

  function renderAll() {
    var nav = document.getElementById('yearNav');
    if (nav) {
      buildYearList(nav);
    }
    var drawerBody = document.getElementById('catalogDrawerBody');
    if (drawerBody) {
      buildYearList(drawerBody, closeAllDrawers);
    }
    renderProgress();
    updateVocabCounters();
    renderHeaderAndControls();
    renderPassageTabs();
    renderArticle();
    renderVocabDrawer();
  }

  function bindEvents() {
    document.querySelectorAll('.seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMode(btn.getAttribute('data-mode'));
      });
    });

    document.querySelectorAll('[data-mobile-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMode(btn.getAttribute('data-mobile-mode'));
      });
    });

    var expandAllBtn = document.getElementById('expandAllBtn');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', function () {
        var passage = getCurrentPassage();
        if (!passage) {
          return;
        }
        expandAllActive = !expandAllActive;
        if (expandAllActive) {
          passage.paragraphs.forEach(function (p) {
            p.sentences.forEach(function (s) {
              expandedSentences[s.id] = true;
            });
          });
        } else {
          expandedSentences = {};
        }
        renderHeaderAndControls();
        renderArticle();
      });
    }

    var desktopLong = document.getElementById('desktopLongOnlyBtn');
    if (desktopLong) {
      desktopLong.addEventListener('click', toggleLongOnly);
    }

    var mobileLong = document.getElementById('mobileLongOnlyBtn');
    if (mobileLong) {
      mobileLong.addEventListener('click', function () {
        toggleLongOnly();
        closeAllDrawers();
      });
    }

    var desktopVocab = document.getElementById('desktopVocabBtn');
    if (desktopVocab) {
      desktopVocab.addEventListener('click', function () {
        renderVocabDrawer();
        openDrawer('vocabDrawer');
      });
    }

    var mobileVocab = document.getElementById('mobileVocabBtn');
    if (mobileVocab) {
      mobileVocab.addEventListener('click', function () {
        renderVocabDrawer();
        openDrawer('vocabDrawer');
      });
    }

    var mobileCatalog = document.getElementById('mobileCatalogBtn');
    if (mobileCatalog) {
      mobileCatalog.addEventListener('click', function () {
        var drawerBody = document.getElementById('catalogDrawerBody');
        if (drawerBody) {
          buildYearList(drawerBody, closeAllDrawers);
        }
        openDrawer('catalogDrawer');
      });
    }

    var backdrop = document.getElementById('drawerBackdrop');
    if (backdrop) {
      backdrop.addEventListener('click', closeAllDrawers);
    }

    document.querySelectorAll('[data-close-drawer]').forEach(function (btn) {
      btn.addEventListener('click', closeAllDrawers);
    });

    document.querySelectorAll('.filter-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.vocabFilter = btn.getAttribute('data-vocab-filter');
        saveState();
        renderVocabDrawer();
      });
    });

    var maskBtn = document.getElementById('maskMeaningBtn');
    if (maskBtn) {
      maskBtn.addEventListener('click', function () {
        state.maskMeaning = !state.maskMeaning;
        saveState();
        renderVocabDrawer();
      });
    }

    var exportBtn = document.getElementById('exportVocabBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', exportVocabMarkdown);
    }

    var desktopReset = document.getElementById('desktopResetBtn');
    if (desktopReset) {
      desktopReset.addEventListener('click', handleResetProgress);
    }

    var mobileReset = document.getElementById('mobileResetBtn');
    if (mobileReset) {
      mobileReset.addEventListener('click', handleResetProgress);
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        closeAllDrawers();
      }
    });
  }

  bindEvents();
  renderAll();
  if (!getYearData(state.year)) {
    ensureYearLoaded(state.year);
  }
})();
