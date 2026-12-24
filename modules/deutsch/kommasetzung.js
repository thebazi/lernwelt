(function () {
  "use strict";

  class KommasetzungModule {
    constructor(app) {
      this.app = app;
      this.round = null;
    }

    renderOverview() {
      const areas = ["Kommasetzung","Rechtschreibung","Grammatik","Wortarten","Satzglieder","Zeitformen","Leseverständnis","Aufsätze","Diktate"];
      const ids = ["kommasetzung","rechtschreibung","grammatik","wortarten","satzglieder","zeitformen","leseverstaendnis","aufsaetze","diktate"];
      if (this.app.isLocked("deutsch")) {
        this.app.root.innerHTML = `
          <div class="container"><div class="locked-module"><div class="locked-lock" aria-hidden="true">🔒</div><h1>Dieser Bereich ist gesperrt</h1><p>Bitte eine der Eltern um Freigabe.</p><button class="back-button" type="button" data-action="subjects">← Fächer</button></div></div>`;
        return;
      }
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head">
            <div><button class="back-button" type="button" data-action="subjects">← Fächer</button></div>
            <h1>Deutsch</h1><div></div>
          </div>
          <div class="learning-grid">
            ${areas.map((area,index) => `
              <button class="learning-card ${index || this.app.isLocked(`deutsch-${ids[index]}`) ? "disabled" : ""}" type="button" ${index === 0 && !this.app.isLocked("deutsch-kommasetzung") ? 'data-action="comma-overview"' : 'disabled'}>
                <h3>${area}</h3>
                <p>${index === 0 ? "Kommas entdecken und sicher setzen" : "Demnächst verfügbar"}</p>
              </button>`).join("")}
          </div>
        </div>`;
    }

    renderMenu() {
      const profile = this.app.profile();
      if (this.app.isLocked("deutsch-kommasetzung")) {
        this.app.root.innerHTML = `<div class="container"><div class="locked-module"><div class="locked-lock">🔒</div><h1>Kommasetzung ist gesperrt</h1><p>Bitte eine der Eltern um Freigabe.</p><button class="back-button" type="button" data-action="deutsch">← Deutsch</button></div></div>`;
        return;
      }
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head">
            <button class="back-button" type="button" data-action="deutsch">← Deutsch</button>
            <h1>Kommasetzung</h1><div></div>
          </div>
          <div class="learning-grid">
            <button class="learning-card" type="button" data-action="comma-rules"><h3>A. Regeln entdecken</h3><p>Schau dir die wichtigen Kommaregeln an.</p></button>
            <button class="learning-card" type="button" data-action="round-choice" data-mode="guided"><h3>B. Gemeinsam üben</h3><p>Mit Tipps und ausführlicher Erklärung.</p></button>
            <button class="learning-card" type="button" data-action="round-choice" data-mode="independent"><h3>C. Selbstständig üben</h3><p>Wähle deine Rundenlänge selbst.</p></button>
            <button class="learning-card" type="button" data-action="start-probe"><h3>D. Kleine Lernprobe</h3><p>15 Aufgaben, Auswertung erst am Ende.</p></button>
            <button class="learning-card" type="button" data-action="start-errors"><h3>E. Meine Fehler wiederholen</h3><p>Wiederhole Aufgaben, die noch schwierig sind.</p></button>
          </div>
          <p style="text-align:center;color:#758174;margin-top:22px">Deine empfohlene Stufe: ${profile.klasse}. Klasse. Andere Stufen darfst du jederzeit wählen.</p>
        </div>`;
    }

    renderRules() {
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head"><button class="back-button" type="button" data-action="comma-overview">← Zurück</button><h1>Regeln entdecken</h1><div></div></div>
          <div class="rules-grid">
            <article class="rule-card"><h3>Aufzählung</h3><p>Mehrere gleichartige Dinge werden durch Kommas getrennt.</p><div class="rule-example">Antonia kauft Äpfel, Birnen und Erdbeeren.</div></article>
            <article class="rule-card"><h3>Aber und sondern</h3><p>Vor aber oder sondern steht bei einem Gegensatz ein Komma.</p><div class="rule-example">Mama Marianne möchte gehen, aber Papa Michael ist müde.</div></article>
            <article class="rule-card"><h3>Ein Nebensatz</h3><p>Vor weil, dass oder wenn kann ein Nebensatz abgetrennt werden.</p><div class="rule-example">Antonia freut sich, weil die Sonne scheint.</div></article>
            <article class="rule-card"><h3>Nebensatz am Anfang</h3><p>Kommt der Nebensatz zuerst, steht das Komma direkt dahinter.</p><div class="rule-example">Wenn Johannes fertig ist, darf er spielen.</div></article>
            <article class="rule-card"><h3>Mehrere Kommas</h3><p>Ein Satz kann eine Aufzählung und einen Nebensatz enthalten.</p><div class="rule-example">Wenn es regnet, packen wir Jacken, Brote und Wasser ein.</div></article>
            <article class="rule-card"><h3>Kein Komma nötig</h3><p>Bei einer einfachen Verbindung mit und braucht es meist kein Komma.</p><div class="rule-example">Die beiden Hasen sitzen im Garten und knabbern Gras.</div></article>
          </div>
        </div>`;
    }

    renderRoundChoice(mode) {
      const choices = [
        { size:5,label:"Schnelle Runde" },
        { size:10,label:"Normale Runde" },
        { size:20,label:"Große Runde" },
        { size:15,label:"Lernprobe",probe:true }
      ];
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head"><button class="back-button" type="button" data-action="comma-overview">← Zurück</button><h1>Rundengröße wählen</h1><div></div></div>
          <div class="round-choice-grid">
            ${choices.map(choice => `
              <button class="round-choice" type="button" data-action="start-round" data-size="${choice.size}" data-mode="${choice.probe ? "probe" : mode}" ${choice.probe ? 'data-probe="true"' : ""}>
                <strong>${choice.size}</strong><small>${choice.label}</small>
              </button>`).join("")}
          </div>
          <div style="text-align:center;margin-top:18px">
            <button class="secondary-button" type="button" data-action="level-filter" data-level="leicht">Leichte Aufgaben</button>
            <button class="secondary-button" type="button" data-action="level-filter" data-level="mittel">Mittlere Aufgaben</button>
            <button class="secondary-button" type="button" data-action="level-filter" data-level="schwer">Schwere Aufgaben</button>
          </div>
        </div>`;
      this.selectedLevel = null;
    }

    startRound(size, mode, probe, level, errorsOnly) {
      let pool = Array.from(window.KOMMASETZUNG_DATA.tasks);
      if (level) pool = pool.filter(task => task.level === level);
      if (errorsOnly) {
        const errors = this.app.profileState().errors || [];
        pool = pool.filter(task => errors.includes(task.id));
      }
      if (!pool.length) pool = Array.from(window.KOMMASETZUNG_DATA.tasks);

      const profileLevel = this.app.profile().klasse === 3 ? "leicht" : "mittel";
      const preferred = pool.filter(task => task.recommendedClass.includes(this.app.profile().klasse));
      if (!level && preferred.length >= size) pool = preferred;

      pool = this.app.shuffle(pool).slice(0, size);
      this.round = {
        tasks: pool,
        index:0,
        mode:mode || "independent",
        probe:!!probe,
        answers:{},
        mistakeCount:0
      };
      this.renderTask();
    }

    renderTask() {
      if (!this.round || this.round.index >= this.round.tasks.length) {
        this.renderResult();
        return;
      }
      const task = this.round.tasks[this.round.index];
      const answerKey = `task-${task.id}`;
      if (!this.round.answers[answerKey]) this.round.answers[answerKey] = { selected:new Set(), attempt:0, solved:false };
      const answer = this.round.answers[answerKey];
      const words = task.plainSentence.split(/\s+/);
      const rabbit = UI.rabbit(this.app.profileId, "neutral");

      this.app.root.innerHTML = `
        <div class="container">
          <div class="round-panel">
            <div class="progress-wrap">
              <button class="back-button" type="button" data-action="comma-overview">×</button>
              <div class="progress-bar" aria-label="Rundenfortschritt"><span style="width:${((this.round.index)/(this.round.tasks.length))*100}%"></span></div>
              <strong>${this.round.index + 1}/${this.round.tasks.length}</strong>
            </div>
            <section class="task-card">
              <div class="task-category">${UI.escapeHtml(task.category)}${task.optional ? '<span class="optional">Freiwillige Zusatzaufgabe</span>' : ""}</div>
              <div class="sentence" aria-label="Satz ohne Kommas">
                ${words.map((word,i) => `<span class="word-wrap">${UI.escapeHtml(word)}</span>${i < words.length-1 ? `<button class="comma-gap ${answer.selected.has(i+1) ? "selected" : ""}" type="button" data-gap="${i+1}" aria-label="Komma nach Wort ${i+1}" aria-pressed="${answer.selected.has(i+1)}">,</button>` : ""}`).join(" ")}
              </div>
              <div class="feedback" id="task-feedback" hidden></div>
              <div class="sentence-actions">
                <button class="primary-button" type="button" data-action="check-answer">Überprüfen</button>
                <button class="secondary-button" type="button" data-action="show-tip">Tipp anzeigen</button>
                <button class="secondary-button" type="button" data-action="reset-answer">Zurücksetzen</button>
                <button class="icon-button" type="button" data-action="next-task" ${answer.solved ? "" : "disabled"}>Nächste Aufgabe →</button>
              </div>
            </section>
          </div>
        </div>`;
      if (this.round.probe) {
        const feedback = document.getElementById("task-feedback");
        feedback.hidden = true;
      }
    }

    toggleGap(gap) {
      const task = this.round.tasks[this.round.index];
      const answer = this.round.answers[`task-${task.id}`];
      if (answer.solved) return;
      if (answer.selected.has(gap)) answer.selected.delete(gap);
      else answer.selected.add(gap);
      const button = document.querySelector(`[data-gap="${gap}"]`);
      button.classList.toggle("selected", answer.selected.has(gap));
      button.setAttribute("aria-pressed", answer.selected.has(gap));
    }

    resetAnswer() {
      const task = this.round.tasks[this.round.index];
      const answer = this.round.answers[`task-${task.id}`];
      if (answer.solved) return;
      answer.selected.clear();
      answer.attempt = 0;
      document.querySelectorAll(".comma-gap").forEach(button => {
        button.classList.remove("selected");
        button.setAttribute("aria-pressed","false");
      });
      const feedback = document.getElementById("task-feedback");
      feedback.hidden = true;
    }

    showTip() {
      const task = this.round.tasks[this.round.index];
      const feedback = document.getElementById("task-feedback");
      feedback.hidden = false;
      feedback.className = "feedback";
      feedback.innerHTML = `<img src="${UI.rabbit(this.app.profileId,"neutral")}" alt=""><div><strong>Ein kleiner Tipp</strong>${UI.escapeHtml(task.tip)}</div>`;
    }

    checkAnswer() {
      if (!this.round) return;
      const task = this.round.tasks[this.round.index];
      const answer = this.round.answers[`task-${task.id}`];
      const selected = Array.from(answer.selected).sort((a,b)=>a-b);
      const correct = selected.length === task.correctCommas.length && selected.every((gap,i)=>gap === task.correctCommas[i]);

      if (this.round.probe) {
        answer.solved = correct;
        answer.attempt = 1;
        this.recordAnswer(task, correct, true);
        this.nextTask();
        return;
      }

      const feedback = document.getElementById("task-feedback");
      feedback.hidden = false;
      if (correct) {
        answer.solved = true;
        answer.attempt += 1;
        const firstTry = answer.attempt === 1;
        this.recordAnswer(task, true, firstTry);
        feedback.className = "feedback correct";
        feedback.innerHTML = `<img src="${UI.rabbit(this.app.profileId,"happy")}" alt=""><div><strong>Ganz genau!</strong>${UI.escapeHtml(task.explanation)}<br><small>Richtiger Satz: ${UI.escapeHtml(task.solution)}</small></div>`;
        document.querySelector('[data-action="next-task"]').disabled = false;
        UI.toast(firstTry ? "Erster Versuch geschafft – 2 Sterne!" : "Geschafft – 1 Stern!");
        return;
      }

      answer.attempt += 1;
      if (answer.attempt === 1) {
        feedback.className = "feedback wrong";
        feedback.innerHTML = `<img src="${UI.rabbit(this.app.profileId,"think")}" alt=""><div><strong>Guter Versuch! Noch einmal.</strong>Schau genau hin: ${UI.escapeHtml(task.tip)}</div>`;
        return;
      }

      answer.solved = true;
      this.recordAnswer(task, false, false);
      const missing = task.correctCommas.filter(gap => !answer.selected.has(gap));
      const extra = selected.filter(gap => !task.correctCommas.includes(gap));
      const words = task.plainSentence.split(/\s+/);
      const missingText = missing.length ? `Fehlende Kommas: ${missing.map(gap=>`nach „${UI.escapeHtml(words[gap-1])}“`).join(", ")}. ` : "";
      const extraText = extra.length ? `Überflüssige Kommas: ${extra.map(gap=>`nach „${UI.escapeHtml(words[gap-1])}“`).join(", ")}. ` : "";
      feedback.className = "feedback wrong";
      feedback.innerHTML = `<img src="${UI.rabbit(this.app.profileId,"think")}" alt=""><div><strong>Jetzt schauen wir gemeinsam hin.</strong>${missingText}${extraText}${UI.escapeHtml(task.explanation)}<br><small>Richtiger Satz: ${UI.escapeHtml(task.solution)}</small></div>`;
      document.querySelector('[data-action="next-task"]').disabled = false;
      this.round.mistakeCount += 1;
    }

    recordAnswer(task, correct, firstTry) {
      const state = this.app.profileState();
      state.areaProgress = state.areaProgress || {};
      state.areaProgress["deutsch-kommasetzung"] = state.areaProgress["deutsch-kommasetzung"] || { attempted:0, solved:0, firstTry:0, stars:0, carrots:0 };
      const area = state.areaProgress["deutsch-kommasetzung"];
      area.attempted += 1;
      if (correct) {
        area.solved += 1;
        if (firstTry) area.firstTry += 1;
        const gained = firstTry ? 2 : 1;
        area.stars += gained;
        area.carrots += gained;
      }
      state.attempted = (state.attempted || 0) + 1;
      state.lastDate = new Date().toISOString().slice(0,10);
      if (correct) {
        state.solved = (state.solved || 0) + 1;
        if (firstTry) state.firstTry = (state.firstTry || 0) + 1;
        state.stars = (state.stars || 0) + (firstTry ? 2 : 1);
        state.carrots = (state.carrots || 0) + (firstTry ? 2 : 1);
      }
      state.topicProgress = state.topicProgress || {};
      state.topicProgress[task.category] = (state.topicProgress[task.category] || 0) + (correct ? 1 : 0);
      state.errors = state.errors || [];
      if (correct) state.errors = state.errors.filter(id => id !== task.id);
      else if (!state.errors.includes(task.id)) state.errors.push(task.id);
      state.awards = state.awards || [];
      const awards = [];
      if (state.solved >= 1) awards.push("Komma-Entdecker");
      if (state.topicProgress["Aufzählung"] >= 10 || state.topicProgress["Aufzählung und weil"] >= 10) awards.push("Aufzählungs-Profi");
      if (state.carrots >= 20) awards.push("Hasen-Champion");
      if (state.solved >= 50) awards.push("50 Aufgaben geschafft");
      if (state.solved >= 100) awards.push("100 Aufgaben geschafft");
      if (state.solved >= 30) awards.push("Komma-Meister");
      awards.forEach(name => {
        if (!state.awards.includes(name)) state.awards.push(name);
      });
      this.app.save();
      this.app.updateHeader();
    }

    nextTask() {
      if (!this.round) return;
      const task = this.round.tasks[this.round.index];
      const answer = this.round.answers[`task-${task.id}`];
      if (this.round.probe) {
        if (!answer.solved) this.round.mistakeCount += 1;
      } else if (!answer.solved) return;
      this.round.index += 1;
      this.renderTask();
    }

    renderResult() {
      let correct = 0;
      let firstTry = 0;
      this.round.tasks.forEach(task => {
        const answer = this.round.answers[`task-${task.id}`];
        if (answer && answer.solved) correct += 1;
        if (answer && answer.attempt === 1) firstTry += 1;
      });
      const percent = Math.round((correct / this.round.tasks.length) * 100);
      this.app.root.innerHTML = `
        <div class="container">
          <div class="round-panel">
            <div class="section-head"><button class="back-button" type="button" data-action="comma-overview">← Kommasetzung</button><h1>Rundenauswertung</h1><div></div></div>
            <div class="stat-cards">
              <div class="stat-card"><strong>${correct}/${this.round.tasks.length}</strong>richtig</div>
              <div class="stat-card"><strong>${percent}%</strong>Erfolg</div>
              <div class="stat-card"><strong>${firstTry}</strong>im 1. Versuch</div>
              <div class="stat-card"><strong>${this.app.profileState().stars}</strong>Sterne gesammelt</div>
            </div>
            <div class="result-list">
              ${this.round.tasks.map(task => {
                const answer = this.round.answers[`task-${task.id}`];
                return `<div class="result-row"><span>${UI.escapeHtml(task.solution)}</span><strong>${answer && answer.solved ? "✓" : "↻"}</strong></div>`;
              }).join("")}
            </div>
          </div>
        </div>`;
    }
  }

  window.KommasetzungModule = KommasetzungModule;
})();
