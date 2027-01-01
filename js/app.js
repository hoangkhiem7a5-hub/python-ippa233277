(function () {
  "use strict";

  const STORAGE_KEY = "py_prep_ippa233277_v1";
  const LETTERS = ["A", "B", "C", "D"];

  const VIEW_TITLES = {
    dashboard: "Tổng quan ôn tập",
    theory: "Thư viện Lý thuyết đầy đủ",
    practice: "Luyện tập Trắc nghiệm & Giải thích",
    exam: "Phòng Thi thử bấm giờ",
    coding: "Bài tập Thực hành Code & Slide",
  };

  // Data collections loaded from theory-data.js & quiz-data.js
  const THEORY = Array.isArray(window.THEORY_MODULES) ? window.THEORY_MODULES : [];
  const QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];
  const EXERCISES = Array.isArray(window.CODE_EXERCISES) ? window.CODE_EXERCISES : [];

  const CHAPTER_MAP = new Map(THEORY.map((ch) => [ch.id, ch]));

  // App State
  let state = loadState();
  let currentView = "dashboard";

  // Theory state
  let activeTheoryChapterId = THEORY[0] ? THEORY[0].id : "";
  let theorySectionQuery = "";

  // Practice state
  let practicePool = [];
  let practiceIndex = 0;
  let practiceShuffledIds = null;

  // Exam state
  let examPreset = { count: 30, minutes: 30 };
  let examSession = null; // { questions, answers: {}, flags: {}, index, remainingSec, totalSec, timerId }

  function defaultState() {
    return {
      masteredChapters: {},
      answers: {}, // questionId -> chosen option index
      wrongIds: {}, // questionId -> true
      starredIds: {}, // questionId -> true
      completedExercises: {}, // exerciseId -> true
      draftCode: {}, // exerciseId -> string
      examHistory: [], // { date, score10, correct, total, usedSec }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota errors
    }
    refreshGlobalCounters();
  }

  // Utilities
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripHtml(html) {
    return String(html ?? "").replace(/<[^>]*>/g, " ");
  }

  // Single-pass Python syntax highlighter (safe against nested tag corruption)
  function highlightPython(code) {
    const src = String(code ?? "");
    const tokenRegex =
      /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*'|#[^\r\n]*|\b(?:def|return|if|elif|else|for|in|while|try|except|finally|raise|pass|import|from|as|lambda|global|nonlocal|del|class|with|yield|break|continue|True|False|None|and|or|not|is)\b|\b(?:print|len|range|input|float|int|str|list|tuple|set|dict|round|eval|open|exit|sorted|sum|min|max|abs|type)\b|\b\d+(?:\.\d+)?\b)/g;

    let result = "";
    let lastIdx = 0;
    let match;

    while ((match = tokenRegex.exec(src)) !== null) {
      if (match.index > lastIdx) {
        result += escapeHtml(src.slice(lastIdx, match.index));
      }
      const tok = match[0];
      const safe = escapeHtml(tok);
      if (tok.startsWith("#")) {
        result += `<span class="tok-com">${safe}</span>`;
      } else if (tok.startsWith("'") || tok.startsWith('"')) {
        result += `<span class="tok-str">${safe}</span>`;
      } else if (/^\d/.test(tok)) {
        result += `<span class="tok-num">${safe}</span>`;
      } else if (
        /^(def|return|if|elif|else|for|in|while|try|except|finally|raise|pass|import|from|as|lambda|global|nonlocal|del|class|with|yield|break|continue|True|False|None|and|or|not|is)$/.test(
          tok
        )
      ) {
        result += `<span class="tok-kw">${safe}</span>`;
      } else {
        result += `<span class="tok-fn">${safe}</span>`;
      }
      lastIdx = tokenRegex.lastIndex;
    }

    if (lastIdx < src.length) {
      result += escapeHtml(src.slice(lastIdx));
    }
    return result;
  }

  function renderCodeBlock(code, label = "Python") {
    if (!code) return "";
    const encoded = encodeURIComponent(code);
    return `
      <div class="code-block-wrap">
        <div class="code-block-bar">
          <span>${escapeHtml(label)}</span>
          <button type="button" class="btn btn-ghost btn-xs copy-code-btn" data-code="${encoded}">Sao chép</button>
        </div>
        <pre class="code-pre"><code>${highlightPython(code)}</code></pre>
      </div>
    `;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  let pendingConfirmCallback = null;
  function showAppDialog({ title, message, okText = "Đồng ý", cancelText = "Quay lại", singleButton = false, onConfirm = null }) {
    const dlg = document.getElementById("actionConfirmDialog");
    if (!dlg) {
      if (onConfirm) onConfirm();
      return;
    }
    document.getElementById("actionDialogTitle").textContent = title;
    document.getElementById("actionDialogMessage").textContent = message;
    const okBtn = document.getElementById("actionDialogOkBtn");
    const cancelBtn = document.getElementById("actionDialogCancelBtn");
    okBtn.textContent = okText;
    cancelBtn.textContent = cancelText;
    cancelBtn.classList.toggle("hidden", singleButton);
    pendingConfirmCallback = onConfirm;
    dlg.showModal();
  }

  // Navigation & Global Counters
  function switchView(viewName) {
    if (!VIEW_TITLES[viewName]) return;
    currentView = viewName;

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    document.getElementById("pageHeading").textContent = VIEW_TITLES[viewName];
    document.getElementById("sidebar").classList.remove("open");
    closeSearchOverlay();

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "theory") renderTheoryView();
    if (viewName === "practice") renderPracticeView();
    if (viewName === "exam" && !examSession) renderExamSetup();
    if (viewName === "coding") renderCodingView();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshGlobalCounters() {
    const masteredCount = THEORY.filter((c) => state.masteredChapters[c.id]).length;
    const totalQ = QUESTIONS.length;
    let answeredCount = 0;
    let correctCount = 0;

    QUESTIONS.forEach((q) => {
      if (state.answers[q.id] !== undefined) {
        answeredCount++;
        if (state.answers[q.id] === q.correctIndex) correctCount++;
      }
    });

    const wrongCount = Object.keys(state.wrongIds).filter((id) => state.wrongIds[id]).length;
    const starCount = Object.keys(state.starredIds).filter((id) => state.starredIds[id]).length;
    const codeDoneCount = EXERCISES.filter((ex) => state.completedExercises[ex.id]).length;

    // Readiness score: 35% theory mastered + 50% correct quiz ratio + 15% code exercises
    const theoryRatio = THEORY.length ? masteredCount / THEORY.length : 0;
    const quizRatio = totalQ ? correctCount / totalQ : 0;
    const codeRatio = EXERCISES.length ? codeDoneCount / EXERCISES.length : 0;
    const readiness = Math.min(100, Math.round(theoryRatio * 35 + quizRatio * 50 + codeRatio * 15));

    document.getElementById("navTheoryBadge").textContent = `${masteredCount}/${THEORY.length}`;
    document.getElementById("navPracticeBadge").textContent = `${answeredCount}/${totalQ}`;
    document.getElementById("navCodingBadge").textContent = `${codeDoneCount}/${EXERCISES.length}`;
    document.getElementById("wrongCountTop").textContent = wrongCount;
    document.getElementById("starCountTop").textContent = starCount;
    document.getElementById("readinessPct").textContent = `${readiness}%`;
    document.getElementById("readinessBar").style.width = `${readiness}%`;

    renderSidebarChapters();
  }

  function renderSidebarChapters() {
    const container = document.getElementById("sidebarChapterList");
    if (!container) return;
    container.innerHTML = THEORY.map((ch) => {
      const done = Boolean(state.masteredChapters[ch.id]);
      return `
        <button type="button" class="chapter-mini-btn ${done ? "done" : ""}" data-jump-theory="${ch.id}" title="${escapeHtml(ch.title)}">
          <span class="chapter-mini-num">${done ? "✓" : ch.number}</span>
          <span class="chapter-mini-title">${escapeHtml(ch.title)}</span>
        </button>
      `;
    }).join("");
  }

  // ==========================================
  // VIEW 1: DASHBOARD
  // ==========================================
  function renderDashboard() {
    const masteredCount = THEORY.filter((c) => state.masteredChapters[c.id]).length;
    const totalQ = QUESTIONS.length;
    let answeredCount = 0;
    let correctCount = 0;

    QUESTIONS.forEach((q) => {
      if (state.answers[q.id] !== undefined) {
        answeredCount++;
        if (state.answers[q.id] === q.correctIndex) correctCount++;
      }
    });

    const wrongCount = Object.keys(state.wrongIds).filter((id) => state.wrongIds[id]).length;
    const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
    const codeDone = EXERCISES.filter((e) => state.completedExercises[e.id]).length;

    document.getElementById("statTheoryDone").textContent = masteredCount;
    document.getElementById("statQuizAnswered").textContent = answeredCount;
    document.getElementById("statQuizTotal").textContent = `/${totalQ}`;
    document.getElementById("statAccuracy").textContent = `${accuracy}%`;
    document.getElementById("statCorrectDetail").textContent = `${correctCount} câu đúng • ${wrongCount} câu cần ôn lại`;
    document.getElementById("statCodeDone").textContent = `${codeDone}/${EXERCISES.length}`;
    document.getElementById("statExamCount").textContent = ` • ${state.examHistory.length} đề`;

    if (state.examHistory.length > 0) {
      const best = Math.max(...state.examHistory.map((h) => Number(h.score10)));
      document.getElementById("statBestExam").textContent = `Điểm thi thử cao nhất: ${best.toFixed(2)} / 10`;
    } else {
      document.getElementById("statBestExam").textContent = "Điểm thi thử cao nhất: Chưa thi";
    }

    const grid = document.getElementById("dashboardChaptersGrid");
    grid.innerHTML = THEORY.map((ch) => {
      const chQuestions = QUESTIONS.filter((q) => q.chapterId === ch.id);
      const chAnswered = chQuestions.filter((q) => state.answers[q.id] !== undefined).length;
      const chCorrect = chQuestions.filter((q) => state.answers[q.id] === q.correctIndex).length;
      const pct = chQuestions.length ? Math.round((chCorrect / chQuestions.length) * 100) : 0;
      const isMastered = Boolean(state.masteredChapters[ch.id]);

      return `
        <div class="chapter-card">
          <div>
            <div class="chapter-card-top">
              <span class="chapter-tag">Chuyên đề ${ch.number}</span>
              <span class="chapter-status-pill ${isMastered ? "mastered" : ""}">
                ${isMastered ? "✓ Đã nắm vững" : escapeHtml(ch.badge || "")}
              </span>
            </div>
            <h4>${escapeHtml(ch.title)}</h4>
            <p>${escapeHtml(ch.subtitle || "")}</p>
          </div>

          <div>
            <div class="chapter-metrics">
              <span>${ch.sections ? ch.sections.length : 0} mục lý thuyết</span>
              <span>Đúng ${chCorrect}/${chQuestions.length} câu (${chAnswered} đã làm)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>

          <div class="chapter-card-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-jump-theory="${ch.id}">
              📖 Học lý thuyết
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-jump-practice="${ch.id}">
              ⚡ Luyện bài tập
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  // ==========================================
  // VIEW 2: THEORY READER
  // ==========================================
  function renderTheoryView() {
    if (!activeTheoryChapterId && THEORY.length > 0) {
      activeTheoryChapterId = THEORY[0].id;
    }
    const tabsEl = document.getElementById("theoryChapterTabs");
    tabsEl.innerHTML = THEORY.map((ch) => {
      const active = ch.id === activeTheoryChapterId;
      const done = Boolean(state.masteredChapters[ch.id]);
      return `
        <button type="button" class="theory-tab-btn ${active ? "active" : ""}" data-select-theory="${ch.id}">
          <span>${ch.number}. ${escapeHtml(ch.title)}</span>
          <span>${done ? "✓" : ""}</span>
        </button>
      `;
    }).join("");

    renderActiveTheoryArticle();
  }

  function renderActiveTheoryArticle() {
    const chIndex = THEORY.findIndex((c) => c.id === activeTheoryChapterId);
    const ch = chIndex >= 0 ? THEORY[chIndex] : THEORY[0];
    const reader = document.getElementById("theoryReaderPane");
    const anchorsEl = document.getElementById("theorySectionAnchors");

    if (!ch) {
      reader.innerHTML = `<div class="empty-state">Không tìm thấy dữ liệu lý thuyết.</div>`;
      return;
    }

    const q = theorySectionQuery.trim().toLowerCase();
    const filteredSections = (ch.sections || []).filter((sec) => {
      if (!q) return true;
      const hay = [
        sec.heading,
        stripHtml(sec.content),
        sec.code || "",
        sec.output || "",
        sec.note || "",
        sec.table ? JSON.stringify(sec.table) : "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    anchorsEl.innerHTML = filteredSections
      .map(
        (sec, idx) =>
          `<a class="anchor-link" href="#theory-sec-${idx}">${escapeHtml(sec.heading)}</a>`
      )
      .join("");

    const isMastered = Boolean(state.masteredChapters[ch.id]);
    const prevCh = chIndex > 0 ? THEORY[chIndex - 1] : null;
    const nextCh = chIndex < THEORY.length - 1 ? THEORY[chIndex + 1] : null;

    const keyPointsHtml =
      Array.isArray(ch.keyPoints) && ch.keyPoints.length
        ? `
      <div class="keypoints-box">
        <div class="keypoints-title">📌 Trọng tâm cần nhớ khi đi thi</div>
        <ul>
          ${ch.keyPoints.map((kp) => `<li>${escapeHtml(kp)}</li>`).join("")}
        </ul>
      </div>
    `
        : "";

    const sectionsHtml =
      filteredSections.length === 0
        ? `<div class="empty-state">Không có mục nào khớp từ khóa "${escapeHtml(theorySectionQuery)}".</div>`
        : filteredSections
            .map((sec, idx) => {
              let tableHtml = "";
              if (sec.table && Array.isArray(sec.table.headers)) {
                tableHtml = `
                  <div class="table-scroll">
                    <table class="data-table">
                      <thead>
                        <tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
                      </thead>
                      <tbody>
                        ${(sec.table.rows || [])
                          .map(
                            (row) =>
                              `<tr>${row
                                .map((cell, cIdx) =>
                                  cIdx === 0
                                    ? `<td><code class="inline-code">${escapeHtml(cell)}</code></td>`
                                    : `<td>${escapeHtml(cell)}</td>`
                                )
                                .join("")}</tr>`
                          )
                          .join("")}
                      </tbody>
                    </table>
                  </div>
                `;
              }

              const codeHtml = sec.code ? renderCodeBlock(sec.code, "Ví dụ Python") : "";
              const outputHtml = sec.output
                ? `<div class="output-box"><span class="output-label">Kết quả xuất (Output)</span>${escapeHtml(sec.output)}</div>`
                : "";
              const noteHtml = sec.note
                ? `<div class="exam-trap-note"><strong>⚠️ Lưu ý &amp; Bẫy đề thi:</strong> ${escapeHtml(sec.note)}</div>`
                : "";

              return `
                <section class="theory-section-card" id="theory-sec-${idx}">
                  <h3>${escapeHtml(sec.heading)}</h3>
                  <div class="theory-prose">${sec.content || ""}</div>
                  ${tableHtml}
                  ${codeHtml}
                  ${outputHtml}
                  ${noteHtml}
                </section>
              `;
            })
            .join("");

    reader.innerHTML = `
      <header class="theory-header">
        <div class="theory-header-top">
          <span class="chapter-tag">Chuyên đề ${ch.number} • ${escapeHtml(ch.badge || "")}</span>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn ${isMastered ? "btn-success" : "btn-secondary"} btn-sm" id="toggleMasteredBtn" data-ch="${ch.id}">
              ${isMastered ? "✓ Đã nắm vững chuyên đề này" : "○ Đánh dấu đã nắm vững"}
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-jump-practice="${ch.id}">
              ⚡ Làm trắc nghiệm chương này
            </button>
          </div>
        </div>
        <h2>${escapeHtml(ch.title)}</h2>
        <p class="muted-text" style="margin:0">${escapeHtml(ch.subtitle || "")}</p>
      </header>

      ${keyPointsHtml}
      ${sectionsHtml}

      <footer class="theory-footer-nav">
        <div>
          ${
            prevCh
              ? `<button type="button" class="btn btn-secondary btn-sm" data-select-theory="${prevCh.id}">← Chương ${prevCh.number}</button>`
              : ""
          }
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-accent btn-sm" data-jump-practice="${ch.id}">
            ⚡ Kiểm tra kiến thức Chương ${ch.number}
          </button>
          ${
            nextCh
              ? `<button type="button" class="btn btn-primary btn-sm" data-select-theory="${nextCh.id}">Chương ${nextCh.number}: ${escapeHtml(nextCh.title)} →</button>`
              : ""
          }
        </div>
      </footer>
    `;
  }

  // ==========================================
  // VIEW 3: PRACTICE QUIZ MODE
  // ==========================================
  function populateChapterDropdowns() {
    const practiceSel = document.getElementById("practiceChapterSelect");
    const codingSel = document.getElementById("codingChapterSelect");
    const optionsHtml = THEORY.map(
      (ch) => `<option value="${ch.id}">Chương ${ch.number}: ${escapeHtml(ch.title)}</option>`
    ).join("");

    practiceSel.innerHTML = `<option value="all">Tất cả 7 chuyên đề (${QUESTIONS.length} câu)</option>` + optionsHtml;
    codingSel.innerHTML = `<option value="all">Tất cả bài tập thực hành (${EXERCISES.length} bài)</option>` + optionsHtml;
  }

  function computePracticePool() {
    const chFilter = document.getElementById("practiceChapterSelect").value;
    const diffFilter = document.getElementById("practiceDifficultySelect").value;
    const statusFilter = document.getElementById("practiceStatusSelect").value;

    let list = QUESTIONS.filter((q) => {
      if (chFilter !== "all" && q.chapterId !== chFilter) return false;
      if (diffFilter !== "all" && q.difficulty !== diffFilter) return false;
      if (statusFilter === "unanswered" && state.answers[q.id] !== undefined) return false;
      if (statusFilter === "wrong" && !state.wrongIds[q.id]) return false;
      if (statusFilter === "starred" && !state.starredIds[q.id]) return false;
      return true;
    });

    if (practiceShuffledIds) {
      const orderMap = new Map(practiceShuffledIds.map((id, idx) => [id, idx]));
      list = list.slice().sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
    }

    return list;
  }

  function renderPracticeView(keepQuestionId = null) {
    practicePool = computePracticePool();
    if (keepQuestionId) {
      const foundIdx = practicePool.findIndex((q) => q.id === keepQuestionId);
      if (foundIdx >= 0) practiceIndex = foundIdx;
    }
    if (practiceIndex >= practicePool.length) practiceIndex = 0;

    const workspace = document.getElementById("practiceWorkspace");
    if (practicePool.length === 0) {
      workspace.innerHTML = `
        <div class="empty-state">
          <h3 style="margin-top:0;color:var(--text-primary)">Không có câu hỏi nào khớp bộ lọc hiện tại</h3>
          <p>Bạn có thể chuyển bộ lọc trạng thái về "Tất cả câu hỏi" hoặc chọn chuyên đề khác để tiếp tục luyện tập.</p>
          <button type="button" class="btn btn-primary btn-sm" id="clearPracticeFilterBtn">Xem tất cả câu hỏi</button>
        </div>
      `;
      return;
    }

    const q = practicePool[practiceIndex];
    const ch = CHAPTER_MAP.get(q.chapterId);
    const chosen = state.answers[q.id];
    const isAnswered = chosen !== undefined;
    const isCorrect = isAnswered && chosen === q.correctIndex;
    const isStarred = Boolean(state.starredIds[q.id]);

    const diffClass =
      q.difficulty === "Bẫy đề thi"
        ? "pill-trap"
        : q.difficulty === "Vận dụng"
        ? "pill-medium"
        : "pill-basic";

    const optionsHtml = q.options
      .map((optText, idx) => {
        let cls = "";
        if (isAnswered) {
          if (idx === q.correctIndex) cls = "correct";
          else if (idx === chosen) cls = "wrong";
        }
        return `
          <button
            type="button"
            class="option-btn ${cls}"
            data-practice-pick="${idx}"
            data-qid="${q.id}"
            ${isAnswered ? "disabled" : ""}
          >
            <span class="option-letter">${LETTERS[idx]}</span>
            <span>${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    const explanationHtml = isAnswered
      ? `
        <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
          <div class="explanation-header">
            <span class="explanation-verdict ${isCorrect ? "ok" : "err"}">
              ${
                isCorrect
                  ? "✓ Chính xác! Bạn đã nắm chắc kiến thức này."
                  : `✕ Chưa chính xác — Đáp án đúng là ${LETTERS[q.correctIndex]}`
              }
            </span>
            <span class="explanation-ref">${escapeHtml(q.slideRef || "")}</span>
          </div>
          <p class="explanation-text">${escapeHtml(q.explanation)}</p>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-xs" data-jump-theory="${q.chapterId}">
              📖 Xem lại lý thuyết ${ch ? `Chương ${ch.number}` : ""}
            </button>
            <button type="button" class="btn btn-ghost btn-xs" data-retry-question="${q.id}">
              ↺ Làm lại câu này
            </button>
          </div>
        </div>
      `
      : "";

    const paletteDots = practicePool
      .map((item, idx) => {
        const ans = state.answers[item.id];
        let cls = "";
        if (ans !== undefined) {
          cls = ans === item.correctIndex ? "ok" : "err";
        }
        if (idx === practiceIndex) cls += " current";
        if (state.starredIds[item.id]) cls += " flagged";
        return `<button type="button" class="palette-dot ${cls}" data-practice-goto="${idx}">${idx + 1}</button>`;
      })
      .join("");

    workspace.innerHTML = `
      <div class="practice-grid">
        <div class="quiz-card">
          <div class="quiz-meta-row">
            <div class="quiz-badges">
              <span class="pill">Câu ${practiceIndex + 1} / ${practicePool.length}</span>
              <span class="pill">${ch ? `Chương ${ch.number}: ${escapeHtml(ch.title)}` : ""}</span>
              <span class="pill ${diffClass}">${escapeHtml(q.difficulty || "Cơ bản")}</span>
            </div>
            <button type="button" class="star-btn ${isStarred ? "starred" : ""}" data-toggle-star="${q.id}">
              ${isStarred ? "★ Đã lưu ôn kỹ" : "☆ Lưu câu này"}
            </button>
          </div>

          <h3 class="quiz-question-text">${escapeHtml(q.question)}</h3>
          ${q.code ? renderCodeBlock(q.code, "Đoạn lệnh Python") : ""}

          <div class="options-list">
            ${optionsHtml}
          </div>

          ${explanationHtml}

          <div class="quiz-nav-bar">
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              id="prevPracticeBtn"
              ${practiceIndex === 0 ? "disabled" : ""}
            >
              ← Câu trước
            </button>
            <span class="muted-text text-sm">Phím tắt: A-D / 1-4 chọn đáp án • ← → chuyển câu • S gắn sao</span>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              id="nextPracticeBtn"
              ${practiceIndex >= practicePool.length - 1 ? "disabled" : ""}
            >
              Câu tiếp theo →
            </button>
          </div>
        </div>

        <aside class="palette-card">
          <div class="pane-title">Bảng câu hỏi (${practicePool.length})</div>
          <div class="palette-grid">${paletteDots}</div>
          <div class="shortcut-hint">
            <span style="color:#34d399">■</span> Đúng &nbsp;
            <span style="color:#f87171">■</span> Sai &nbsp;
            <span style="color:#fbbf24">□</span> Gắn sao
          </div>
        </aside>
      </div>
    `;
  }

  function handlePracticeAnswer(questionId, pickedIndex) {
    const q = QUESTIONS.find((item) => item.id === questionId);
    if (!q) return;
    state.answers[questionId] = pickedIndex;
    if (pickedIndex !== q.correctIndex) {
      state.wrongIds[questionId] = true;
    } else {
      delete state.wrongIds[questionId];
    }
    saveState();
    renderPracticeView(questionId);
  }

  // ==========================================
  // VIEW 4: TIMED EXAM SIMULATION
  // ==========================================
  function renderExamSetup() {
    if (examSession && examSession.timerId) {
      clearInterval(examSession.timerId);
    }
    examSession = null;

    document.getElementById("examSetupPane").classList.remove("hidden");
    document.getElementById("examActivePane").classList.add("hidden");
    document.getElementById("examResultPane").classList.add("hidden");

    const boxGrid = document.getElementById("examChapterCheckboxes");
    boxGrid.innerHTML = THEORY.map((ch) => {
      const count = QUESTIONS.filter((q) => q.chapterId === ch.id).length;
      return `
        <label class="chapter-check-item">
          <input type="checkbox" class="exam-ch-cb" value="${ch.id}" checked />
          <span><strong>Chương ${ch.number}:</strong> ${escapeHtml(ch.title)} <small class="muted-text">(${count} câu)</small></span>
        </label>
      `;
    }).join("");
  }

  function startTimedExam() {
    const selectedChapters = Array.from(document.querySelectorAll(".exam-ch-cb:checked")).map(
      (cb) => cb.value
    );
    if (selectedChapters.length === 0) {
      showAppDialog({
        title: "Chưa chọn chuyên đề",
        message: "Vui lòng tích chọn ít nhất 1 chuyên đề để tạo đề kiểm tra!",
        okText: "Đã hiểu",
        singleButton: true,
      });
      return;
    }

    const chapterSet = new Set(selectedChapters);
    const eligible = QUESTIONS.filter((q) => chapterSet.has(q.chapterId));
    if (eligible.length === 0) {
      showAppDialog({
        title: "Không có câu hỏi",
        message: "Không tìm thấy câu hỏi trong chuyên đề đã chọn.",
        okText: "Đã hiểu",
        singleButton: true,
      });
      return;
    }

    const shuffled = shuffleArray(eligible);
    const chosenQuestions = shuffled.slice(0, Math.min(examPreset.count, shuffled.length));
    const totalSec = examPreset.minutes * 60;

    examSession = {
      questions: chosenQuestions,
      answers: {},
      flags: {},
      index: 0,
      remainingSec: totalSec,
      totalSec,
      timerId: null,
    };

    document.getElementById("examSetupPane").classList.add("hidden");
    document.getElementById("examResultPane").classList.add("hidden");
    document.getElementById("examActivePane").classList.remove("hidden");

    examSession.timerId = setInterval(() => {
      if (!examSession) return;
      examSession.remainingSec--;
      const timerEl = document.getElementById("examTimerDisplay");
      if (timerEl) {
        timerEl.textContent = `⏱ ${formatTime(examSession.remainingSec)}`;
        timerEl.classList.toggle("urgent", examSession.remainingSec <= 120);
      }
      if (examSession.remainingSec <= 0) {
        submitTimedExam(true);
      }
    }, 1000);

    renderActiveExamQuestion();
  }

  function renderActiveExamQuestion() {
    if (!examSession) return;
    const pane = document.getElementById("examActivePane");
    const q = examSession.questions[examSession.index];
    const ch = CHAPTER_MAP.get(q.chapterId);
    const picked = examSession.answers[q.id];
    const isFlagged = Boolean(examSession.flags[q.id]);
    const answeredTotal = Object.keys(examSession.answers).length;

    const optionsHtml = q.options
      .map(
        (opt, idx) => `
        <button
          type="button"
          class="option-btn ${picked === idx ? "selected" : ""}"
          data-exam-pick="${idx}"
        >
          <span class="option-letter">${LETTERS[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `
      )
      .join("");

    const paletteHtml = examSession.questions
      .map((item, idx) => {
        let cls = "";
        if (examSession.answers[item.id] !== undefined) cls += " answered";
        if (examSession.flags[item.id]) cls += " flagged";
        if (idx === examSession.index) cls += " current";
        return `<button type="button" class="palette-dot ${cls}" data-exam-goto="${idx}">${idx + 1}</button>`;
      })
      .join("");

    pane.innerHTML = `
      <div class="toolbar-card" style="align-items:center">
        <div style="display:flex; align-items:center; gap:0.85rem; flex-wrap:wrap;">
          <div class="timer-pill ${examSession.remainingSec <= 120 ? "urgent" : ""}" id="examTimerDisplay">
            ⏱ ${formatTime(examSession.remainingSec)}
          </div>
          <span class="muted-text text-sm">
            Đã trả lời: <strong style="color:var(--text-primary)">${answeredTotal}/${examSession.questions.length}</strong> câu
          </span>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn btn-ghost btn-sm" id="cancelExamBtn">Thoát đề</button>
          <button type="button" class="btn btn-primary btn-sm" id="submitExamBtn">Nộp bài &amp; Chấm điểm</button>
        </div>
      </div>

      <div class="practice-grid">
        <div class="quiz-card">
          <div class="quiz-meta-row">
            <div class="quiz-badges">
              <span class="pill">Câu ${examSession.index + 1} / ${examSession.questions.length}</span>
              <span class="pill">${ch ? `Chương ${ch.number}: ${escapeHtml(ch.title)}` : ""}</span>
            </div>
            <button type="button" class="star-btn ${isFlagged ? "starred" : ""}" id="toggleExamFlagBtn">
              ${isFlagged ? "🚩 Đã đặt cờ xem lại" : "⚑ Đặt cờ xem lại"}
            </button>
          </div>

          <h3 class="quiz-question-text">${escapeHtml(q.question)}</h3>
          ${q.code ? renderCodeBlock(q.code, "Đoạn lệnh Python") : ""}

          <div class="options-list">${optionsHtml}</div>

          <div class="quiz-nav-bar">
            <button type="button" class="btn btn-secondary btn-sm" id="prevExamQBtn" ${
              examSession.index === 0 ? "disabled" : ""
            }>
              ← Câu trước
            </button>
            <span class="muted-text text-sm">Đáp án và lời giải chi tiết sẽ hiển thị sau khi nộp bài</span>
            <button type="button" class="btn btn-primary btn-sm" id="nextExamQBtn" ${
              examSession.index >= examSession.questions.length - 1 ? "disabled" : ""
            }>
              Câu tiếp theo →
            </button>
          </div>
        </div>

        <aside class="palette-card">
          <div class="pane-title">Danh sách câu hỏi</div>
          <div class="palette-grid">${paletteHtml}</div>
          <div class="shortcut-hint">
            <span style="color:#60a5fa">■</span> Đã chọn &nbsp;
            <span style="color:#fbbf24">□</span> Đặt cờ xem lại
          </div>
        </aside>
      </div>
    `;
  }

  function submitTimedExam(autoSubmitted = false) {
    if (!examSession) return;
    if (!autoSubmitted) {
      const unanswered = examSession.questions.length - Object.keys(examSession.answers).length;
      if (unanswered > 0) {
        showAppDialog({
          title: "Còn câu hỏi chưa chọn đáp án",
          message: `Bạn còn ${unanswered} câu chưa trả lời. Bạn vẫn muốn nộp bài và chấm điểm ngay chứ?`,
          okText: "Nộp bài ngay",
          cancelText: "Làm tiếp",
          onConfirm: () => submitTimedExam(true),
        });
        return;
      }
    }

    if (examSession.timerId) clearInterval(examSession.timerId);
    const usedSec = examSession.totalSec - Math.max(0, examSession.remainingSec);

    let correct = 0;
    const perChapter = new Map();

    examSession.questions.forEach((q) => {
      const picked = examSession.answers[q.id];
      const isOk = picked === q.correctIndex;
      if (isOk) {
        correct++;
      } else {
        // Save missed exam questions to wrongIds for targeted review!
        state.wrongIds[q.id] = true;
      }
      // Also record into global answers if not previously answered correctly
      state.answers[q.id] = picked !== undefined ? picked : state.answers[q.id];

      if (!perChapter.has(q.chapterId)) {
        perChapter.set(q.chapterId, { total: 0, correct: 0 });
      }
      const stat = perChapter.get(q.chapterId);
      stat.total++;
      if (isOk) stat.correct++;
    });

    const total = examSession.questions.length;
    const score10 = total ? Number(((correct / total) * 10).toFixed(2)) : 0;

    state.examHistory.unshift({
      date: new Date().toISOString(),
      score10,
      correct,
      total,
      usedSec,
    });
    saveState();

    renderExamResults(examSession, { correct, total, score10, usedSec, perChapter });
    examSession = null;
  }

  function renderExamResults(session, summary) {
    document.getElementById("examActivePane").classList.add("hidden");
    const resultPane = document.getElementById("examResultPane");
    resultPane.classList.remove("hidden");

    const pct = summary.total ? Math.round((summary.correct / summary.total) * 100) : 0;
    let verdict = "Cần ôn tập thêm lý thuyết các chương bị hổng!";
    if (summary.score10 >= 8.5) verdict = "Xuất sắc! Bạn đã rất vững vàng cho bài kiểm tra sắp tới.";
    else if (summary.score10 >= 7.0) verdict = "Khá tốt! Hãy xem kỹ lời giải các câu sai bên dưới để đạt điểm tối đa.";
    else if (summary.score10 >= 5.0) verdict = "Đạt yêu cầu cơ bản, nhưng cần rà soát lại các câu bẫy đề thi.";

    const breakdownHtml = Array.from(summary.perChapter.entries())
      .map(([chId, st]) => {
        const ch = CHAPTER_MAP.get(chId);
        const chPct = Math.round((st.correct / st.total) * 100);
        return `
          <div class="breakdown-item">
            <div style="display:flex; justify-content:space-between; font-size:0.84rem; margin-bottom:0.35rem;">
              <strong>${ch ? `Chương ${ch.number}` : chId}</strong>
              <span>${st.correct}/${st.total} (${chPct}%)</span>
            </div>
            <div class="progress-track" style="margin-bottom:0.45rem;">
              <div class="progress-fill" style="width:${chPct}%"></div>
            </div>
            <button type="button" class="btn btn-ghost btn-xs" data-jump-theory="${chId}">
              Xem lại lý thuyết ${ch ? escapeHtml(ch.title) : ""}
            </button>
          </div>
        `;
      })
      .join("");

    const reviewCardsHtml = session.questions
      .map((q, idx) => {
        const picked = session.answers[q.id];
        const isOk = picked === q.correctIndex;
        const ch = CHAPTER_MAP.get(q.chapterId);

        const optsHtml = q.options
          .map((opt, oIdx) => {
            let cls = "";
            if (oIdx === q.correctIndex) cls = "correct";
            else if (oIdx === picked) cls = "wrong";
            return `
              <div class="option-btn ${cls}" style="cursor:default">
                <span class="option-letter">${LETTERS[oIdx]}</span>
                <span>${escapeHtml(opt)}</span>
              </div>
            `;
          })
          .join("");

        return `
          <div class="quiz-card" style="margin-bottom:1rem;">
            <div class="quiz-meta-row">
              <div class="quiz-badges">
                <span class="pill">Câu ${idx + 1}</span>
                <span class="pill">${ch ? `Chương ${ch.number}` : ""}</span>
                <span class="pill ${isOk ? "pill-basic" : "pill-trap"}">
                  ${
                    isOk
                      ? "✓ Trả lời đúng"
                      : picked === undefined
                      ? "✕ Bỏ trống"
                      : `✕ Chọn ${LETTERS[picked]} • Đúng: ${LETTERS[q.correctIndex]}`
                  }
                </span>
              </div>
              <button type="button" class="star-btn ${state.starredIds[q.id] ? "starred" : ""}" data-toggle-star="${q.id}">
                ${state.starredIds[q.id] ? "★ Đã lưu" : "☆ Lưu câu này"}
              </button>
            </div>
            <h3 class="quiz-question-text">${escapeHtml(q.question)}</h3>
            ${q.code ? renderCodeBlock(q.code, "Đoạn lệnh Python") : ""}
            <div class="options-list">${optsHtml}</div>
            <div class="explanation-box ${isOk ? "is-correct" : "is-wrong"}">
              <div class="explanation-header">
                <span class="explanation-verdict ${isOk ? "ok" : "err"}">Giải thích chi tiết</span>
                <span class="explanation-ref">${escapeHtml(q.slideRef || "")}</span>
              </div>
              <p class="explanation-text" style="margin-bottom:0">${escapeHtml(q.explanation)}</p>
            </div>
          </div>
        `;
      })
      .join("");

    resultPane.innerHTML = `
      <div class="score-banner">
        <div>
          <div class="eyebrow">KẾT QUẢ BÀI THI THỬ</div>
          <div class="score-big">${summary.score10.toFixed(2)} <small style="font-size:1.1rem;color:var(--text-secondary)">/ 10 điểm</small></div>
          <p style="margin:0.35rem 0 0; color:var(--text-secondary)">
            Đúng <strong>${summary.correct}/${summary.total}</strong> câu (${pct}%) • Thời gian làm bài: <strong>${formatTime(summary.usedSec)}</strong>
          </p>
          <p style="margin:0.25rem 0 0; color:#93c5fd; font-size:0.9rem;">${escapeHtml(verdict)}</p>
        </div>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary" id="newExamSetupBtn">Tạo đề thi mới</button>
          <button type="button" class="btn btn-primary" id="practiceWrongFromExamBtn">Ôn lại các câu sai</button>
        </div>
      </div>

      <h3 style="margin:0 0 0.75rem">Phân tích kết quả theo chuyên đề</h3>
      <div class="breakdown-grid">${breakdownHtml}</div>

      <h3 style="margin:1.25rem 0 0.75rem">Đối chiếu đáp án &amp; Lời giải thích từng câu</h3>
      <div>${reviewCardsHtml}</div>
    `;
  }

  // ==========================================
  // VIEW 5: CODING & SLIDE EXERCISES
  // ==========================================
  function renderCodingView() {
    const chFilter = document.getElementById("codingChapterSelect").value;
    const container = document.getElementById("codingExercisesList");

    const filtered = EXERCISES.filter((ex) => chFilter === "all" || ex.chapterId === chFilter);
    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">Không có bài tập thực hành nào trong mục này.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map((ex, idx) => {
        const ch = CHAPTER_MAP.get(ex.chapterId);
        const isDone = Boolean(state.completedExercises[ex.id]);
        const draft =
          state.draftCode[ex.id] !== undefined ? state.draftCode[ex.id] : ex.starterCode || "";

        return `
          <article class="coding-card" id="coding-ex-${ex.id}">
            <div class="chapter-card-top">
              <div class="quiz-badges">
                <span class="chapter-tag">Bài thực hành ${idx + 1}</span>
                <span class="pill">${ch ? `Chương ${ch.number}: ${escapeHtml(ch.title)}` : ""}</span>
              </div>
              <button
                type="button"
                class="btn ${isDone ? "btn-success" : "btn-ghost"} btn-xs"
                data-toggle-ex-done="${ex.id}"
              >
                ${isDone ? "✓ Đã hoàn thành" : "○ Đánh dấu hoàn thành"}
              </button>
            </div>

            <h3>${escapeHtml(ex.title)}</h3>
            <div class="coding-prompt">${escapeHtml(ex.prompt)}</div>

            <textarea
              class="code-editor"
              data-ex-editor="${ex.id}"
              spellcheck="false"
              placeholder="# Tự viết code giải của bạn tại đây..."
            >${escapeHtml(draft)}</textarea>

            <div class="coding-actions">
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" data-toggle-solution="${ex.id}">
                  👁 Xem lời giải chuẩn &amp; Giải thích
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-reset-draft="${ex.id}">
                  Khôi phục code mẫu
                </button>
              </div>
              <button type="button" class="btn btn-secondary btn-xs" data-jump-theory="${ex.chapterId}">
                📖 Lý thuyết liên quan
              </button>
            </div>

            <div class="explanation-box hidden" id="sol-box-${ex.id}">
              <div class="explanation-header">
                <span class="explanation-verdict ok">Lời giải chuẩn theo giáo trình</span>
              </div>
              ${renderCodeBlock(ex.solutionCode, "Lời giải Python")}
              <p class="explanation-text" style="margin-bottom:0">${escapeHtml(ex.explanation)}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ==========================================
  // GLOBAL SEARCH
  // ==========================================
  function runGlobalSearch(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    const overlay = document.getElementById("searchOverlay");
    const listEl = document.getElementById("searchResultsContainer");
    const summaryEl = document.getElementById("searchSummaryText");

    if (!query) {
      overlay.classList.add("hidden");
      return;
    }

    overlay.classList.remove("hidden");
    const hits = [];

    // 1. Search Theory Sections
    THEORY.forEach((ch) => {
      (ch.sections || []).forEach((sec, sIdx) => {
        const plain = stripHtml(sec.content);
        const tableStr = sec.table ? JSON.stringify(sec.table.rows) : "";
        const combined = `${sec.heading} ${plain} ${sec.code || ""} ${sec.note || ""} ${tableStr}`.toLowerCase();
        if (combined.includes(query)) {
          hits.push({
            type: "theory",
            chapterId: ch.id,
            sectionIdx: sIdx,
            meta: `📖 Lý thuyết • Chương ${ch.number}: ${ch.title}`,
            title: sec.heading,
            snippet: (sec.note || plain).slice(0, 150) + "...",
          });
        }
      });
    });

    // 2. Search Quiz Questions
    QUESTIONS.forEach((q) => {
      const ch = CHAPTER_MAP.get(q.chapterId);
      const combined = `${q.question} ${q.code || ""} ${q.options.join(" ")} ${q.explanation}`.toLowerCase();
      if (combined.includes(query)) {
        hits.push({
          type: "quiz",
          questionId: q.id,
          meta: `⚡ Trắc nghiệm • ${ch ? `Chương ${ch.number}` : ""} • ${q.difficulty}`,
          title: q.question,
          snippet: q.explanation.slice(0, 150) + "...",
        });
      }
    });

    // 3. Search Coding Exercises
    EXERCISES.forEach((ex) => {
      const ch = CHAPTER_MAP.get(ex.chapterId);
      const combined = `${ex.title} ${ex.prompt} ${ex.solutionCode} ${ex.explanation}`.toLowerCase();
      if (combined.includes(query)) {
        hits.push({
          type: "coding",
          exerciseId: ex.id,
          meta: `⌨ Bài tập Code • ${ch ? `Chương ${ch.number}` : ""}`,
          title: ex.title,
          snippet: ex.prompt.slice(0, 150) + "...",
        });
      }
    });

    summaryEl.textContent = `Tìm thấy ${hits.length} kết quả cho "${rawQuery.trim()}"`;

    if (hits.length === 0) {
      listEl.innerHTML = `<div class="empty-state" style="padding:1.25rem">Không tìm thấy nội dung khớp từ khóa. Hãy thử từ khóa ngắn hơn (VD: Decimal, slicing, nonlocal, argmax, subplot, escape...).</div>`;
      return;
    }

    listEl.innerHTML = hits
      .slice(0, 35)
      .map((h, i) => {
        return `
          <button
            type="button"
            class="search-hit"
            data-hit-type="${h.type}"
            data-hit-ch="${h.chapterId || ""}"
            data-hit-sec="${h.sectionIdx ?? ""}"
            data-hit-qid="${h.questionId || ""}"
            data-hit-exid="${h.exerciseId || ""}"
            key="${i}"
          >
            <div class="search-hit-meta">${escapeHtml(h.meta)}</div>
            <div class="search-hit-title">${escapeHtml(h.title)}</div>
            <div class="search-hit-snippet">${escapeHtml(h.snippet)}</div>
          </button>
        `;
      })
      .join("");
  }

  function closeSearchOverlay() {
    document.getElementById("searchOverlay").classList.add("hidden");
  }

  // ==========================================
  // EVENT DELEGATION & SHORTCUTS
  // ==========================================
  function bindEvents() {
    // Sidebar nav buttons
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Mobile sidebar open/close
    document.getElementById("openSidebarBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
    });
    document.getElementById("closeSidebarBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.remove("open");
    });

    // Topbar quick filters (Wrong & Starred)
    document.getElementById("quickWrongBtn").addEventListener("click", () => {
      document.getElementById("practiceChapterSelect").value = "all";
      document.getElementById("practiceDifficultySelect").value = "all";
      document.getElementById("practiceStatusSelect").value = "wrong";
      practiceIndex = 0;
      switchView("practice");
    });

    document.getElementById("quickStarBtn").addEventListener("click", () => {
      document.getElementById("practiceChapterSelect").value = "all";
      document.getElementById("practiceDifficultySelect").value = "all";
      document.getElementById("practiceStatusSelect").value = "starred";
      practiceIndex = 0;
      switchView("practice");
    });

    // Global Search
    const searchInput = document.getElementById("globalSearchInput");
    searchInput.addEventListener("input", (e) => runGlobalSearch(e.target.value));
    searchInput.addEventListener("focus", (e) => {
      if (e.target.value.trim()) runGlobalSearch(e.target.value);
    });
    document.getElementById("closeSearchBtn").addEventListener("click", closeSearchOverlay);

    // Theory in-chapter filter
    document.getElementById("theoryFilterInput").addEventListener("input", (e) => {
      theorySectionQuery = e.target.value;
      renderActiveTheoryArticle();
    });

    // Practice filters
    ["practiceChapterSelect", "practiceDifficultySelect", "practiceStatusSelect"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        practiceIndex = 0;
        renderPracticeView();
      });
    });

    document.getElementById("shufflePracticeBtn").addEventListener("click", () => {
      practiceShuffledIds = shuffleArray(QUESTIONS.map((q) => q.id));
      practiceIndex = 0;
      renderPracticeView();
    });

    document.getElementById("resetCurrentFilterBtn").addEventListener("click", () => {
      const pool = computePracticePool();
      if (!pool.length) return;
      pool.forEach((q) => {
        delete state.answers[q.id];
      });
      saveState();
      practiceIndex = 0;
      renderPracticeView();
    });

    // Coding filter
    document.getElementById("codingChapterSelect").addEventListener("change", renderCodingView);

    // Exam setup controls
    document.getElementById("examPresetOptions").addEventListener("click", (e) => {
      const btn = e.target.closest(".preset-btn");
      if (!btn) return;
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      examPreset = {
        count: Number(btn.dataset.count),
        minutes: Number(btn.dataset.minutes),
      };
    });

    document.getElementById("toggleAllExamChaptersBtn").addEventListener("click", () => {
      const boxes = Array.from(document.querySelectorAll(".exam-ch-cb"));
      const allChecked = boxes.every((b) => b.checked);
      boxes.forEach((b) => {
        b.checked = !allChecked;
      });
    });

    document.getElementById("startExamBtn").addEventListener("click", startTimedExam);

    // Native <dialog> Reset Progress with light-dismiss
    const resetDialog = document.getElementById("resetConfirmDialog");
    document.getElementById("openResetDialogBtn").addEventListener("click", () => {
      resetDialog.showModal();
    });
    resetDialog.addEventListener("click", (e) => {
      if (e.target === resetDialog) resetDialog.close("cancel");
    });
    document.getElementById("confirmResetBtn").addEventListener("click", () => {
      state = defaultState();
      practiceShuffledIds = null;
      practiceIndex = 0;
      saveState();
      switchView("dashboard");
    });

    const actionDialog = document.getElementById("actionConfirmDialog");
    actionDialog.addEventListener("click", (e) => {
      if (e.target === actionDialog) {
        pendingConfirmCallback = null;
        actionDialog.close();
      }
    });
    document.getElementById("actionDialogCancelBtn").addEventListener("click", () => {
      pendingConfirmCallback = null;
      actionDialog.close();
    });
    document.getElementById("actionDialogOkBtn").addEventListener("click", () => {
      const cb = pendingConfirmCallback;
      pendingConfirmCallback = null;
      actionDialog.close();
      if (cb) cb();
    });

    // Delegated click handler across dynamic views
    document.addEventListener("click", (e) => {
      // Hero / generic view navigation
      const gotoBtn = e.target.closest("[data-goto]");
      if (gotoBtn) {
        switchView(gotoBtn.dataset.goto);
        return;
      }

      // Copy code button
      const copyBtn = e.target.closest(".copy-code-btn");
      if (copyBtn) {
        const raw = decodeURIComponent(copyBtn.dataset.code || "");
        navigator.clipboard?.writeText(raw);
        const old = copyBtn.textContent;
        copyBtn.textContent = "Đã sao chép ✓";
        setTimeout(() => {
          copyBtn.textContent = old;
        }, 1400);
        return;
      }

      // Jump to Theory Chapter
      const jumpTheory = e.target.closest("[data-jump-theory]");
      if (jumpTheory) {
        activeTheoryChapterId = jumpTheory.dataset.jumpTheory;
        theorySectionQuery = "";
        document.getElementById("theoryFilterInput").value = "";
        switchView("theory");
        return;
      }

      // Select Theory Tab inside Theory view
      const selTheory = e.target.closest("[data-select-theory]");
      if (selTheory) {
        activeTheoryChapterId = selTheory.dataset.selectTheory;
        theorySectionQuery = "";
        document.getElementById("theoryFilterInput").value = "";
        renderTheoryView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      // Toggle Chapter Mastered
      const masterBtn = e.target.closest("#toggleMasteredBtn");
      if (masterBtn) {
        const chId = masterBtn.dataset.ch;
        if (state.masteredChapters[chId]) delete state.masteredChapters[chId];
        else state.masteredChapters[chId] = true;
        saveState();
        renderTheoryView();
        return;
      }

      // Jump to Practice Chapter
      const jumpPractice = e.target.closest("[data-jump-practice]");
      if (jumpPractice) {
        document.getElementById("practiceChapterSelect").value = jumpPractice.dataset.jumpPractice;
        document.getElementById("practiceDifficultySelect").value = "all";
        document.getElementById("practiceStatusSelect").value = "all";
        practiceIndex = 0;
        switchView("practice");
        return;
      }

      // Clear Practice Filter
      if (e.target.closest("#clearPracticeFilterBtn")) {
        document.getElementById("practiceChapterSelect").value = "all";
        document.getElementById("practiceDifficultySelect").value = "all";
        document.getElementById("practiceStatusSelect").value = "all";
        practiceIndex = 0;
        renderPracticeView();
        return;
      }

      // Practice Pick Option
      const pickBtn = e.target.closest("[data-practice-pick]");
      if (pickBtn && !pickBtn.disabled) {
        handlePracticeAnswer(pickBtn.dataset.qid, Number(pickBtn.dataset.practicePick));
        return;
      }

      // Retry single question
      const retryBtn = e.target.closest("[data-retry-question]");
      if (retryBtn) {
        const qId = retryBtn.dataset.retryQuestion;
        delete state.answers[qId];
        saveState();
        renderPracticeView(qId);
        return;
      }

      // Star / Bookmark toggle
      const starBtn = e.target.closest("[data-toggle-star]");
      if (starBtn) {
        const qId = starBtn.dataset.toggleStar;
        if (state.starredIds[qId]) delete state.starredIds[qId];
        else state.starredIds[qId] = true;
        saveState();
        if (currentView === "practice") renderPracticeView(qId);
        else {
          starBtn.classList.toggle("starred", Boolean(state.starredIds[qId]));
          starBtn.textContent = state.starredIds[qId] ? "★ Đã lưu" : "☆ Lưu câu này";
        }
        return;
      }

      // Practice navigation
      if (e.target.closest("#prevPracticeBtn")) {
        if (practiceIndex > 0) {
          practiceIndex--;
          renderPracticeView();
        }
        return;
      }
      if (e.target.closest("#nextPracticeBtn")) {
        if (practiceIndex < practicePool.length - 1) {
          practiceIndex++;
          renderPracticeView();
        }
        return;
      }
      const gotoDot = e.target.closest("[data-practice-goto]");
      if (gotoDot) {
        practiceIndex = Number(gotoDot.dataset.practiceGoto);
        renderPracticeView();
        return;
      }

      // Active Exam Interactions
      const examPick = e.target.closest("[data-exam-pick]");
      if (examPick && examSession) {
        const q = examSession.questions[examSession.index];
        examSession.answers[q.id] = Number(examPick.dataset.examPick);
        renderActiveExamQuestion();
        return;
      }
      if (e.target.closest("#toggleExamFlagBtn") && examSession) {
        const q = examSession.questions[examSession.index];
        examSession.flags[q.id] = !examSession.flags[q.id];
        renderActiveExamQuestion();
        return;
      }
      if (e.target.closest("#prevExamQBtn") && examSession) {
        if (examSession.index > 0) {
          examSession.index--;
          renderActiveExamQuestion();
        }
        return;
      }
      if (e.target.closest("#nextExamQBtn") && examSession) {
        if (examSession.index < examSession.questions.length - 1) {
          examSession.index++;
          renderActiveExamQuestion();
        }
        return;
      }
      const examGoto = e.target.closest("[data-exam-goto]");
      if (examGoto && examSession) {
        examSession.index = Number(examGoto.dataset.examGoto);
        renderActiveExamQuestion();
        return;
      }
      if (e.target.closest("#submitExamBtn")) {
        submitTimedExam(false);
        return;
      }
      if (e.target.closest("#cancelExamBtn")) {
        showAppDialog({
          title: "Thoát đề thi thử?",
          message: "Tiến độ làm đề thi hiện tại sẽ bị hủy. Bạn có chắc chắn muốn thoát?",
          okText: "Thoát đề",
          cancelText: "Ở lại làm tiếp",
          onConfirm: () => renderExamSetup(),
        });
        return;
      }
      if (e.target.closest("#newExamSetupBtn")) {
        renderExamSetup();
        return;
      }
      if (e.target.closest("#practiceWrongFromExamBtn")) {
        document.getElementById("practiceChapterSelect").value = "all";
        document.getElementById("practiceDifficultySelect").value = "all";
        document.getElementById("practiceStatusSelect").value = "wrong";
        practiceIndex = 0;
        switchView("practice");
        return;
      }

      // Coding Exercise actions
      const toggleSol = e.target.closest("[data-toggle-solution]");
      if (toggleSol) {
        const exId = toggleSol.dataset.toggleSolution;
        const box = document.getElementById(`sol-box-${exId}`);
        if (box) box.classList.toggle("hidden");
        return;
      }
      const resetDraft = e.target.closest("[data-reset-draft]");
      if (resetDraft) {
        const exId = resetDraft.dataset.resetDraft;
        const ex = EXERCISES.find((item) => item.id === exId);
        if (ex) {
          state.draftCode[exId] = ex.starterCode || "";
          saveState();
          renderCodingView();
        }
        return;
      }
      const toggleExDone = e.target.closest("[data-toggle-ex-done]");
      if (toggleExDone) {
        const exId = toggleExDone.dataset.toggleExDone;
        if (state.completedExercises[exId]) delete state.completedExercises[exId];
        else state.completedExercises[exId] = true;
        saveState();
        renderCodingView();
        return;
      }

      // Search Hit click
      const hitBtn = e.target.closest(".search-hit");
      if (hitBtn) {
        const type = hitBtn.dataset.hitType;
        closeSearchOverlay();
        document.getElementById("globalSearchInput").value = "";

        if (type === "theory") {
          activeTheoryChapterId = hitBtn.dataset.hitCh;
          theorySectionQuery = "";
          document.getElementById("theoryFilterInput").value = "";
          switchView("theory");
          const secIdx = hitBtn.dataset.hitSec;
          setTimeout(() => {
            const el = document.getElementById(`theory-sec-${secIdx}`);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        } else if (type === "quiz") {
          const qId = hitBtn.dataset.hitQid;
          document.getElementById("practiceChapterSelect").value = "all";
          document.getElementById("practiceDifficultySelect").value = "all";
          document.getElementById("practiceStatusSelect").value = "all";
          switchView("practice");
          renderPracticeView(qId);
        } else if (type === "coding") {
          const exId = hitBtn.dataset.hitExid;
          document.getElementById("codingChapterSelect").value = "all";
          switchView("coding");
          setTimeout(() => {
            const el = document.getElementById(`coding-ex-${exId}`);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        }
      }
    });

    // Coding scratchpad auto-save & Tab indentation
    document.addEventListener("input", (e) => {
      if (e.target.matches("[data-ex-editor]")) {
        const exId = e.target.dataset.exEditor;
        state.draftCode[exId] = e.target.value;
        saveState();
      }
    });

    document.addEventListener("keydown", (e) => {
      // Tab inside code editor inserts 4 spaces
      if (e.target.matches("[data-ex-editor]") && e.key === "Tab") {
        e.preventDefault();
        const ta = e.target;
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        ta.value = ta.value.substring(0, start) + "    " + ta.value.substring(end);
        ta.selectionStart = ta.selectionEnd = start + 4;
        state.draftCode[ta.dataset.exEditor] = ta.value;
        saveState();
        return;
      }

      // Ctrl+K / Cmd+K focuses global search
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        document.getElementById("globalSearchInput").focus();
        return;
      }

      // Escape closes search overlay
      if (e.key === "Escape") {
        closeSearchOverlay();
      }

      // Skip quiz shortcuts if user is typing in input/textarea/select
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const k = e.key.toLowerCase();

      if (currentView === "practice" && practicePool.length > 0) {
        const q = practicePool[practiceIndex];
        if (keyMap[k] !== undefined && state.answers[q.id] === undefined) {
          handlePracticeAnswer(q.id, keyMap[k]);
        } else if (e.key === "ArrowRight" && practiceIndex < practicePool.length - 1) {
          practiceIndex++;
          renderPracticeView();
        } else if (e.key === "ArrowLeft" && practiceIndex > 0) {
          practiceIndex--;
          renderPracticeView();
        } else if (k === "s") {
          if (state.starredIds[q.id]) delete state.starredIds[q.id];
          else state.starredIds[q.id] = true;
          saveState();
          renderPracticeView(q.id);
        }
      } else if (currentView === "exam" && examSession) {
        const q = examSession.questions[examSession.index];
        if (keyMap[k] !== undefined) {
          examSession.answers[q.id] = keyMap[k];
          renderActiveExamQuestion();
        } else if (e.key === "ArrowRight" && examSession.index < examSession.questions.length - 1) {
          examSession.index++;
          renderActiveExamQuestion();
        } else if (e.key === "ArrowLeft" && examSession.index > 0) {
          examSession.index--;
          renderActiveExamQuestion();
        }
      }
    });
  }

  // Initialize App
  function init() {
    populateChapterDropdowns();
    bindEvents();
    refreshGlobalCounters();
    renderDashboard();
    renderExamSetup();
  }

  init();
})();
