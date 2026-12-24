(function () {
  "use strict";

  class LandshuterHochzeitModule {
    constructor(app) {
      this.app = app;
      this.mode = "practice";
      this.questions = [];
      this.index = 0;
      this.correct = 0;
      this.answered = false;
      this.sortSelection = [];
    }

    renderOverview() {
      if (this.app.isLocked("hsu-laho")) {
        this.app.root.innerHTML = `<div class="container"><div class="locked-module"><div class="locked-lock">🔒</div><h1>Dieses Kapitel ist gesperrt</h1><button class="back-button" type="button" data-action="hsu">← HSU</button></div></div>`;
        return;
      }
      const profile = this.app.profile();
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head">
            <button class="back-button" type="button" data-action="hsu">← HSU</button>
            <h1>Die Landshuter Hochzeit – 1475</h1><div></div>
          </div>
          <div class="time-banner">
            <div><strong>Zeitreise für ${profile.name}</strong><p>Schwierigkeitsstufe: ${profile.klasse}. Klasse${profile.id === "johannes" ? " mit vertiefenden Fragen" : ""}</p></div>
            <div class="time-year">1475</div>
          </div>
          <p class="story-note"><strong>Wichtig:</strong> Die Zeitreise mit Antonia, Johannes, Lena und Sebastian ist erfunden. Die geschichtlichen Informationen sind historisch geprüft.</p>
          <div class="laho-unit-grid">
            ${window.LANDSHUTER_HOCHZEIT.units.map(unit => `
              <button class="laho-unit-card" type="button" data-action="laho-unit" data-unit="${unit.id}">
                <span class="laho-unit-icon">${unit.icon}</span>
                <span><small>Lerneinheit ${unit.id}</small><strong>${unit.title}</strong></span>
              </button>`).join("")}
          </div>
          <div class="learning-grid laho-actions">
            <button class="learning-card" type="button" data-action="laho-exercise"><h3>Übungen starten</h3><p>Gemischte Aufgaben für deine Stufe.</p></button>
            <button class="learning-card" type="button" data-action="laho-exam"><h3>Abschlussprüfung</h3><p>20 zufällig ausgewählte Fragen.</p></button>
          </div>
          <details class="source-panel"><summary>Quellen</summary><p>Diese Angaben wurden anhand folgender offizieller Seiten geprüft:</p><ul>${window.LANDSHUTER_HOCHZEIT.sources.map(source => `<li>${source}</li>`).join("")}</ul></details>
        </div>`;
    }

    renderUnit(id) {
      const unit = window.LANDSHUTER_HOCHZEIT.units.find(item => item.id === id);
      if (!unit) return;
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head">
            <button class="back-button" type="button" data-action="laho-overview">← Kapitel</button>
            <h1>${unit.title}</h1><div></div>
          </div>
          <article class="laho-story">
            <div class="laho-story-icon">${unit.icon}</div>
            <p class="story-label">Fiktive Zeitreise</p>
            <h2>${unit.text}</h2>
            <div class="fact-grid">
              <div><strong>Interessantes Fakt</strong><p>${unit.fact}</p></div>
              <div><strong>${this.app.profile().klasse}. Klasse</strong><p>${unit.age}</p></div>
            </div>
          </article>
          <button class="primary-button" type="button" data-action="laho-exercise">Jetzt üben →</button>
        </div>`;
    }

    startExercise() {
      const level = this.app.profile().klasse;
      const pool = window.LANDSHUTER_HOCHZEIT.questions.filter(q => q.level <= level);
      this.mode = "practice";
      this.questions = this.app.shuffle(pool).slice(0, Math.min(12, pool.length));
      this.index = 0;
      this.correct = 0;
      this.renderQuestion();
    }

    startExam() {
      const level = this.app.profile().klasse;
      const pool = window.LANDSHUTER_HOCHZEIT.questions.filter(q => q.level <= level);
      this.mode = "exam";
      this.questions = this.app.shuffle(pool).slice(0, 20);
      this.index = 0;
      this.correct = 0;
      this.renderQuestion();
    }

    renderQuestion() {
      if (!this.questions.length) return;
      if (this.index >= this.questions.length) {
        this.renderResult();
        return;
      }
      const q = this.questions[this.index];
      this.answered = false;
      this.sortSelection = [];
      const total = this.questions.length;
      const isSort = q.category === "Chronologie";
      let controls = "";
      if (isSort) {
        controls = `
          <div class="sort-answer" id="sort-answer" aria-label="Deine Reihenfolge"></div>
          <div class="sort-options">${this.app.shuffle(q.answer.split(" – ")).map(value => `<button type="button" data-action="laho-sort" data-answer="${UI.escapeHtml(value)}">${UI.escapeHtml(value)}</button>`).join("")}</div>
          <button class="secondary-button" type="button" data-action="laho-sort-reset">Zurücksetzen</button>
          <button class="primary-button" type="button" data-action="laho-answer" data-answer="">Antwort prüfen</button>`;
      } else {
        controls = `<div class="laho-options">${this.app.shuffle(q.options).map(value => `<button type="button" data-action="laho-answer" data-answer="${UI.escapeHtml(value)}">${UI.escapeHtml(value)}</button>`).join("")}</div>`;
      }
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head">
            <button class="back-button" type="button" data-action="laho-overview">← Kapitel</button>
            <h1>${this.mode === "exam" ? "Abschlussprüfung" : "Zeitreise-Übung"}</h1>
            <strong>${this.index + 1}/${total}</strong>
          </div>
          <div class="laho-progress"><span style="width:${(this.index / total) * 100}%"></span></div>
          <div class="laho-question">
            <span class="task-category">${q.category} · ${q.level}. Klasse</span>
            <h2>${q.prompt}</h2>
            ${controls}
            <div id="laho-feedback" class="laho-feedback" hidden></div>
          </div>
        </div>`;
    }

    selectSort(value) {
      if (this.answered) return;
      if (this.sortSelection.includes(value)) return;
      this.sortSelection.push(value);
      const answer = document.getElementById("sort-answer");
      answer.textContent = this.sortSelection.join(" – ");
    }

    resetSort() {
      this.sortSelection = [];
      const answer = document.getElementById("sort-answer");
      if (answer) answer.textContent = "";
    }

    answer(answer) {
      if (this.answered) return;
      const q = this.questions[this.index];
      if (q.category === "Chronologie") answer = this.sortSelection.join(" – ");
      if (!answer) return;
      this.answered = true;
      const correct = answer === q.answer;
      if (correct) this.correct += 1;
      const feedback = document.getElementById("laho-feedback");
      feedback.hidden = false;
      feedback.className = `laho-feedback ${correct ? "correct" : "wrong"}`;
      feedback.innerHTML = `<img src="${UI.rabbit(this.app.profileId, correct ? "happy" : "neutral")}" alt=""><div><strong>${correct ? "Gut gemacht!" : "Nicht ganz."}</strong><p>${correct ? "Das stimmt." : `Richtig ist: ${UI.escapeHtml(q.answer)}.`}</p><p>${q.explanation}</p><button class="primary-button" type="button" data-action="laho-next">${this.index === this.questions.length - 1 ? "Auswertung" : "Weiter"} →</button></div>`;
      document.querySelectorAll("[data-action=\"laho-answer\"], [data-action=\"laho-sort\"]").forEach(button => button.disabled = true);
      this.recordResult(correct);
    }

    recordResult(correct) {
      const state = this.app.profileState();
      state.areaProgress = state.areaProgress || {};
      state.areaProgress["hsu-laho"] = state.areaProgress["hsu-laho"] || { attempted:0, solved:0, firstTry:0, stars:0, carrots:0 };
      const area = state.areaProgress["hsu-laho"];
      area.attempted += 1;
      if (correct) {
        area.solved += 1;
        area.firstTry += 1;
        area.stars += 1;
        area.carrots += 1;
      }
      state.attempted = (state.attempted || 0) + 1;
      if (correct) {
        state.solved = (state.solved || 0) + 1;
        state.firstTry = (state.firstTry || 0) + 1;
        state.stars = (state.stars || 0) + 1;
        state.carrots = (state.carrots || 0) + 1;
      }
      state.topicProgress = state.topicProgress || {};
      state.topicProgress["Landshuter Hochzeit"] = (state.topicProgress["Landshuter Hochzeit"] || 0) + (correct ? 1 : 0);
      state.lastDate = new Date().toISOString().slice(0,10);
      this.app.save();
      this.app.updateHeader();
    }

    next() {
      this.index += 1;
      this.renderQuestion();
    }

    renderResult() {
      const percent = this.questions.length ? Math.round(this.correct / this.questions.length * 100) : 0;
      const passed = this.mode === "exam" && percent >= 90;
      if (passed) {
        const state = this.app.profileState();
        state.awards = state.awards || [];
        const title = this.app.profileId === "antonia" ? "Echte Landshuter Hochzeitsexpertin" : "Echter Landshuter Hochzeitsexperte";
        if (!state.awards.includes(title)) state.awards.push(title);
        this.app.save();
      }
      this.app.root.innerHTML = `
        <div class="container">
          <div class="laho-result">
            <button class="back-button" type="button" data-action="laho-overview">← Kapitel</button>
            <h1>${passed ? "Urkunde geschafft!" : "Zeitreise geschafft!"}</h1>
            <div class="stat-cards">
              <div class="stat-card"><strong>${this.correct}/${this.questions.length}</strong>richtig</div>
              <div class="stat-card"><strong>${percent}%</strong>Erfolg</div>
              <div class="stat-card"><strong>${this.app.profileState().stars}</strong>Sterne</div>
            </div>
            ${passed ? `<button class="primary-button" type="button" data-action="laho-certificate">Urkunde drucken</button>` : "<p>Übe noch ein wenig – ab 90 Prozent gibt es die persönliche Urkunde.</p>"}
            <button class="secondary-button" type="button" data-action="laho-exam">Noch einmal prüfen</button>
          </div>
        </div>`;
    }

    printCertificate() {
      const percent = this.questions.length ? Math.round(this.correct / this.questions.length * 100) : 0;
      if (percent < 90) return;
      const name = this.app.profile().name;
      const title = this.app.profileId === "antonia" ? "Echte Landshuter Hochzeitsexpertin" : "Echter Landshuter Hochzeitsexperte";
      const date = new Date().toLocaleDateString("de-DE");
      const win = window.open("", "_blank");
      if (!win) return;
      win.document.write(`<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Urkunde – ${title}</title><style>@page{size:A4 landscape;margin:15mm}body{font-family:Georgia,serif;color:#304052;text-align:center;padding:12mm;border:12px double #efb85a}.name{font-size:34px;color:#4c9565;margin:20px}.title{font-size:42px;margin:20px}.date{margin-top:30px}@media print{body{-webkit-print-color-adjust:exact}}</style></head><body><h1>Lernwelt</h1><p>Urkunde für</p><div class="name">${UI.escapeHtml(name)}</div><div class="title">${title}</div><p>Mit ${percent} Prozent richtig beantworteten Fragen der Abschlussprüfung.</p><p>Die Landshuter Hochzeit – 1475</p><div class="date">Landshut, ${date}</div></body></html>`);
      win.document.close();
      win.focus();
      win.print();
    }
  }

  window.LandshuterHochzeitModule = LandshuterHochzeitModule;
})();
