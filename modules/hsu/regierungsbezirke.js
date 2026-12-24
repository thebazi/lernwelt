(function () {
  "use strict";

  class RegierungsbezirkeModule {
    constructor(app) {
      this.app = app;
      this.quiz = null;
    }

    renderOverview() {
      if (this.app.isLocked("hsu")) {
        this.app.root.innerHTML = `<div class="container"><div class="locked-module"><div class="locked-lock">🔒</div><h1>Heimat- und Sachunterricht ist gesperrt</h1><p>Bitte eine der Eltern um Freigabe.</p><button class="back-button" type="button" data-action="subjects">← Fächer</button></div></div>`;
        return;
      }
      const bayernLocked = this.app.isLocked("hsu-bayern");
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head">
            <button class="back-button" type="button" data-action="subjects">← Fächer</button>
            <h1>Heimat- und Sachunterricht</h1><div></div>
          </div>
          <div class="learning-grid">
            <button class="learning-card ${this.app.isLocked("hsu-laho") ? "disabled" : ""}" type="button" ${this.app.isLocked("hsu-laho") ? "disabled" : 'data-action="laho-overview"'}>
              <h3>Die Landshuter Hochzeit – 1475</h3>
              <p>Reise mit Antonia und Johannes ins Mittelalter.</p>
            </button>
            <button class="learning-card ${bayernLocked ? "disabled" : ""}" type="button" ${bayernLocked ? 'disabled' : 'data-action="hsu-explore"'}>
              <h3>Die sieben Bezirke entdecken</h3>
              <p>Klicke auf die Bayernkarte und erfahre, wo sie liegen.</p>
            </button>
            <button class="learning-card ${bayernLocked ? "disabled" : ""}" type="button" ${bayernLocked ? 'disabled' : 'data-action="hsu-quiz"'}>
              <h3>Hauptstädte zuordnen</h3>
              <p>Teste dein Wissen in einem kurzen Bayern-Quiz.</p>
            </button>
            <article class="learning-card">
              <h3>Unser Bayern</h3>
              <p>Bayern hat sieben Regierungsbezirke. Alle sieben haben eine eigene Hauptstadt.</p>
            </article>
          </div>
        </div>`;
    }

    mapMarkup(activeId) {
      const regions = window.BAYERN_REGIERUNGSBEZIRKE;
      const active = region => region.id === activeId ? " active" : "";
      return `
        <svg class="bayern-map" viewBox="0 0 600 600" role="img" aria-label="Karte der sieben Regierungsbezirke Bayerns">
          <defs>
            <filter id="mapShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="5" flood-opacity=".14"/>
            </filter>
          </defs>
          <path class="bayern-region${active(regions[0])}" data-action="hsu-map-region" data-region="unterfranken" d="M55 112 L210 118 L235 245 L184 339 L70 318 L25 220 Z" fill="${regions[0].color}" aria-label="Unterfranken"/>
          <path class="bayern-region${active(regions[1])}" data-action="hsu-map-region" data-region="oberfranken" d="M210 118 L398 74 L448 177 L365 254 L235 245 Z" fill="${regions[1].color}" aria-label="Oberfranken"/>
          <path class="bayern-region${active(regions[2])}" data-action="hsu-map-region" data-region="mittelfranken" d="M235 245 L365 254 L395 372 L278 420 L184 339 Z" fill="${regions[2].color}" aria-label="Mittelfranken"/>
          <path class="bayern-region${active(regions[3])}" data-action="hsu-map-region" data-region="oberpfalz" d="M398 74 L544 130 L572 278 L465 338 L395 372 L365 254 L448 177 Z" fill="${regions[3].color}" aria-label="Oberpfalz"/>
          <path class="bayern-region${active(regions[4])}" data-action="hsu-map-region" data-region="niederbayern" d="M465 338 L572 278 L555 440 L455 473 L395 372 Z" fill="${regions[4].color}" aria-label="Niederbayern"/>
          <path class="bayern-region${active(regions[5])}" data-action="hsu-map-region" data-region="oberbayern" d="M395 372 L455 473 L555 440 L520 555 L306 548 L278 420 Z" fill="${regions[5].color}" aria-label="Oberbayern"/>
          <path class="bayern-region${active(regions[6])}" data-action="hsu-map-region" data-region="schwaben" d="M184 339 L278 420 L306 548 L104 555 L56 440 Z" fill="${regions[6].color}" aria-label="Schwaben"/>
          ${regions.map(region => `
            <text class="map-label" x="${region.x}" y="${region.y}" text-anchor="middle">${region.short}</text>
          `).join("")}
        </svg>`;
    }

    renderExplore() {
      const first = window.BAYERN_REGIERUNGSBEZIRKE[0];
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head">
            <button class="back-button" type="button" data-action="hsu">← HSU</button>
            <h1>Die sieben Regierungsbezirke</h1><div></div>
          </div>
          <div class="bayern-layout">
            ${this.mapMarkup(first.id)}
            <aside class="region-card" id="region-card">
              ${this.regionCard(first)}
            </aside>
          </div>
        </div>`;
    }

    regionCard(region) {
      return `
        <span class="region-color" style="background:${region.color}">${region.short}</span>
        <h2>${region.name}</h2>
        <p><strong>Hauptstadt:</strong> ${region.capital}</p>
        <p>${region.fact}</p>
        <div class="region-buttons">
          ${window.BAYERN_REGIERUNGSBEZIRKE.map(item =>
            `<button type="button" class="${item.id === region.id ? "active" : ""}" data-action="hsu-map-region" data-region="${item.id}">${item.name}</button>`
          ).join("")}
        </div>`;
    }

    showRegion(id) {
      const region = window.BAYERN_REGIERUNGSBEZIRKE.find(item => item.id === id);
      if (!region) return;
      document.querySelectorAll(".bayern-region").forEach(path => path.classList.toggle("active", path.dataset.region === id));
      const card = document.getElementById("region-card");
      if (card) card.innerHTML = this.regionCard(region);
      UI.toast(`${region.name} – Hauptstadt: ${region.capital}`);
    }

    startQuiz() {
      this.quiz = {
        questions: this.app.shuffle(window.BAYERN_REGIERUNGSBEZIRKE.slice()),
        index:0,
        correct:0,
        answered:false
      };
      this.renderQuiz();
    }

    renderQuiz() {
      if (!this.quiz || this.quiz.index >= this.quiz.questions.length) {
        this.renderQuizResult();
        return;
      }
      const region = this.quiz.questions[this.quiz.index];
      const capitals = this.app.shuffle(window.BAYERN_REGIERUNGSBEZIRKE.map(item => item.capital));
      const options = this.app.shuffle([
        region.capital,
        ...capitals.filter(value => value !== region.capital).slice(0,3)
      ]);
      this.quiz.answered = false;
      this.app.root.innerHTML = `
        <div class="container">
          <div class="section-head">
            <button class="back-button" type="button" data-action="hsu">← HSU</button>
            <h1>Hauptstadt-Quiz</h1>
            <strong>${this.quiz.index + 1}/7</strong>
          </div>
          <div class="quiz-card">
            <div class="quiz-progress"><span style="width:${(this.quiz.index / 7) * 100}%"></span></div>
            <div class="quiz-region" style="--region-color:${region.color}">${region.short}</div>
            <h2>Wie heißt die Hauptstadt von ${region.name}?</h2>
            <div class="quiz-options">
              ${options.map(option => `<button type="button" data-action="hsu-answer" data-answer="${UI.escapeHtml(option)}">${UI.escapeHtml(option)}</button>`).join("")}
            </div>
            <div id="hsu-feedback" class="hsu-feedback" hidden></div>
          </div>
        </div>`;
    }

    answer(answer) {
      if (!this.quiz || this.quiz.answered) return;
      const region = this.quiz.questions[this.quiz.index];
      const correct = answer === region.capital;
      this.quiz.answered = true;
      if (correct) this.quiz.correct += 1;
      const feedback = document.getElementById("hsu-feedback");
      feedback.hidden = false;
      feedback.className = `hsu-feedback ${correct ? "correct" : "wrong"}`;
      feedback.innerHTML = correct
        ? `<strong>Richtig!</strong> ${region.name} hat die Hauptstadt ${region.capital}.`
        : `<strong>Nicht ganz.</strong> ${region.name} hat die Hauptstadt <strong>${region.capital}</strong>.`;

      document.querySelectorAll("[data-action=\"hsu-answer\"]").forEach(button => {
        button.disabled = true;
        if (button.dataset.answer === region.capital) button.classList.add("correct");
        if (button.dataset.answer === answer && !correct) button.classList.add("wrong");
      });
      const state = this.app.profileState();
      state.areaProgress = state.areaProgress || {};
      state.areaProgress["hsu-bayern"] = state.areaProgress["hsu-bayern"] || { attempted:0, solved:0, firstTry:0, stars:0, carrots:0 };
      const area = state.areaProgress["hsu-bayern"];
      area.attempted += 1;
      if (correct) {
        area.solved += 1;
        area.firstTry += 1;
        area.stars += 1;
        area.carrots += 1;
      }
      state.topicProgress = state.topicProgress || {};
      state.topicProgress["Bayernkarte"] = (state.topicProgress["Bayernkarte"] || 0) + (correct ? 1 : 0);
      state.attempted = (state.attempted || 0) + 1;
      if (correct) {
        state.solved = (state.solved || 0) + 1;
        state.firstTry = (state.firstTry || 0) + 1;
        state.stars = (state.stars || 0) + 1;
        state.carrots = (state.carrots || 0) + 1;
      }
      state.lastDate = new Date().toISOString().slice(0,10);
      this.app.save();
      this.app.updateHeader();
      feedback.insertAdjacentHTML("beforeend", `<button class="primary-button hsu-next" type="button" data-action="hsu-next">${this.quiz.index === 6 ? "Auswertung" : "Nächste Frage"} →</button>`);
    }

    next() {
      if (!this.quiz) return;
      this.quiz.index += 1;
      this.renderQuiz();
    }

    renderQuizResult() {
      const percent = Math.round((this.quiz.correct / 7) * 100);
      this.app.root.innerHTML = `
        <div class="container">
          <div class="round-panel">
            <div class="section-head">
              <button class="back-button" type="button" data-action="hsu">← HSU</button>
              <h1>Bayern-Quiz geschafft!</h1><div></div>
            </div>
            <div class="stat-cards">
              <div class="stat-card"><strong>${this.quiz.correct}/7</strong>richtig</div>
              <div class="stat-card"><strong>${percent}%</strong>Erfolg</div>
              <div class="stat-card"><strong>7</strong>Bezirke gelernt</div>
              <div class="stat-card"><strong>${this.app.profileState().stars}</strong>Sterne gesammelt</div>
            </div>
            <div class="result-list">
              ${window.BAYERN_REGIERUNGSBEZIRKE.map(region => `<div class="result-row"><span>${region.name}</span><strong>${region.capital}</strong></div>`).join("")}
            </div>
          </div>
        </div>`;
    }
  }

  window.RegierungsbezirkeModule = RegierungsbezirkeModule;
})();
