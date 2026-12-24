(function () {
  "use strict";

  class LernweltApp {
    constructor() {
      this.root = document.getElementById("app");
      this.storageKey = "lernwelt-state-v1";
      this.storageAvailable = true;
      this.authorizedProfiles = new Set();
      this.authorizedParents = false;
      try {
        const savedProfiles = JSON.parse(sessionStorage.getItem("lernwelt-authorized-profiles") || "[]");
        this.authorizedProfiles = new Set(savedProfiles);
        this.authorizedParents = sessionStorage.getItem("lernwelt-authorized-parents") === "true";
      } catch (error) {
        this.authorizedProfiles = new Set();
      }
      this.currentProfileId = "antonia";
      this.state = this.loadState();
      this.commaModule = new window.KommasetzungModule(this);
      this.hsuModule = new window.RegierungsbezirkeModule(this);
      this.lahoModule = new window.LandshuterHochzeitModule(this);
      this.bindEvents();
      this.updateHeader();
      this.renderHome();
    }

    defaultProfileState() {
      return {
        attempted:0, solved:0, firstTry:0, stars:0, carrots:0,
        awards:[], errors:[], topicProgress:{}, areaProgress:{}, lockedAreas:[], lastDate:null
      };
    }

    loadState() {
      let persisted = null;
      try {
        const raw = localStorage.getItem(this.storageKey);
        if (raw) persisted = JSON.parse(raw);
      } catch (error) {
        this.storageAvailable = false;
      }
      const state = persisted || { version:1, profiles:{ antonia:this.defaultProfileState(), johannes:this.defaultProfileState() }, activeProfile:"antonia" };
      state.profiles = state.profiles || {};
      state.profiles.antonia = Object.assign(this.defaultProfileState(), state.profiles.antonia || {});
      state.profiles.johannes = Object.assign(this.defaultProfileState(), state.profiles.johannes || {});
      this.currentProfileId = state.activeProfile === "johannes" ? "johannes" : "antonia";
      if (!this.storageAvailable) {
        const warning = document.getElementById("storage-warning");
        warning.hidden = false;
        warning.textContent = "Dauerhafte Speicherung ist nicht verfügbar. Diese Sitzung funktioniert trotzdem, Fortschritte können aber beim Schließen verloren gehen.";
      }
      return state;
    }

    save() {
      this.state.activeProfile = this.currentProfileId;
      if (!this.storageAvailable) return;
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.state));
      } catch (error) {
        this.storageAvailable = false;
        const warning = document.getElementById("storage-warning");
        warning.hidden = false;
        warning.textContent = "Der Fortschritt konnte nicht dauerhaft gespeichert werden. Exportiere ihn unter „Für die Eltern“.";
      }
    }

    profile() {
      return window.FAMILIE.kinder.find(item => item.id === this.currentProfileId);
    }

    get profileId() {
      return this.currentProfileId;
    }

    profileState() {
      return this.state.profiles[this.currentProfileId];
    }

    isLocked(areaId) {
      return (this.profileState().lockedAreas || []).includes(areaId);
    }

    toggleLock(profileId, areaId) {
      const state = this.state.profiles[profileId];
      state.lockedAreas = state.lockedAreas || [];
      if (state.lockedAreas.includes(areaId)) {
        state.lockedAreas = state.lockedAreas.filter(id => id !== areaId);
        UI.toast("Bereich wieder freigegeben.");
      } else {
        state.lockedAreas.push(areaId);
        UI.toast("Bereich gesperrt.");
      }
      this.save();
      this.renderParents();
    }

    resetArea(profileId, areaId) {
      const child = window.FAMILIE.kinder.find(item => item.id === profileId);
      const areaNames = {
        "deutsch": "das gesamte Fach Deutsch",
        "deutsch-kommasetzung": "die Kommasetzung",
        "hsu": "das gesamte Fach HSU",
        "hsu-bayern": "die Bayernkarte",
        "hsu-laho": "Die Landshuter Hochzeit 1475"
      };
      const areaName = areaNames[areaId] || "diesen Bereich";
      if (!child || !window.confirm(`Soll ${areaName} für ${child.name} wirklich zurückgesetzt werden?`)) return;

      const state = this.state.profiles[profileId];
      state.topicProgress = state.topicProgress || {};
      state.areaProgress = state.areaProgress || {};
      state.awards = state.awards || [];
      state.errors = state.errors || [];

      const subtractArea = key => {
        const area = state.areaProgress[key];
        if (area) {
          ["attempted","solved","firstTry","stars","carrots"].forEach(field => {
            state[field] = Math.max(0, (state[field] || 0) - (area[field] || 0));
          });
        }
        delete state.areaProgress[key];
      };

      const subtractLegacyProgress = (key, topicKeys) => {
        if (state.areaProgress[key]) return;
        const solved = topicKeys.reduce((sum, topic) => sum + (state.topicProgress[topic] || 0), 0);
        if (!solved) return;
        state.attempted = Math.max(0, (state.attempted || 0) - solved);
        state.solved = Math.max(0, (state.solved || 0) - solved);
        state.firstTry = Math.max(0, (state.firstTry || 0) - solved);
      };

      if (areaId === "deutsch" || areaId === "deutsch-kommasetzung") {
        const legacyCategories = window.KOMMASETZUNG_DATA
          ? Array.from(new Set(window.KOMMASETZUNG_DATA.tasks.map(task => task.category)))
          : ["Aufzählung","Aufzählung und weil"];
        subtractLegacyProgress("deutsch-kommasetzung", legacyCategories);
        subtractArea("deutsch-kommasetzung");
        const taskCategories = window.KOMMASETZUNG_DATA
          ? Array.from(new Set(window.KOMMASETZUNG_DATA.tasks.map(task => task.category)))
          : [];
        taskCategories.forEach(category => delete state.topicProgress[category]);
        if (!state.areaProgress["deutsch-kommasetzung"] && !taskCategories.length) {
          delete state.topicProgress["Aufzählung"];
          delete state.topicProgress["Aufzählung und weil"];
        }
        if (window.KOMMASETZUNG_DATA) {
          const commaIds = new Set(window.KOMMASETZUNG_DATA.tasks.map(task => task.id));
          state.errors = state.errors.filter(id => !commaIds.has(id));
        }
        ["Komma-Entdecker","Aufzählungs-Profi","Komma-Meister","30 Aufgaben geschafft","50 Aufgaben geschafft","100 Aufgaben geschafft","Hasen-Champion"]
          .forEach(name => state.awards = state.awards.filter(award => award !== name));
      }
      if (areaId === "hsu" || areaId === "hsu-bayern") {
        subtractLegacyProgress("hsu-bayern", ["Bayernkarte"]);
        subtractArea("hsu-bayern");
        delete state.topicProgress["Bayernkarte"];
      }
      if (areaId === "hsu" || areaId === "hsu-laho") {
        subtractLegacyProgress("hsu-laho", ["Landshuter Hochzeit"]);
        subtractArea("hsu-laho");
        delete state.topicProgress["Landshuter Hochzeit"];
        ["Echte Landshuter Hochzeitsexpertin","Echter Landshuter Hochzeitsexperte"]
          .forEach(name => state.awards = state.awards.filter(award => award !== name));
      }

      state.lastDate = null;
      this.save();
      this.updateHeader();
      this.renderParents();
      UI.toast(`${areaName} wurde für ${child.name} zurückgesetzt.`);
    }

    shuffle(items) {
      const copy = items.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    updateHeader() {
      const profile = this.profile();
      const state = this.profileState();
      const switcher = document.getElementById("profile-switcher");
      switcher.textContent = `${profile.name} · ${profile.klasse}. Kl.`;
      switcher.style.background = profile.farbe;
      document.getElementById("header-stars").textContent = state.stars || 0;
    }

    bindEvents() {
      document.getElementById("home-button").addEventListener("click", () => this.renderHome());
      document.getElementById("profile-switcher").addEventListener("click", () => this.renderProfileSwitch());
      document.querySelectorAll("[data-nav]").forEach(button => {
        button.addEventListener("click", () => {
          const nav = button.dataset.nav;
          document.querySelectorAll("[data-nav]").forEach(item => item.classList.toggle("active", item === button));
          if (nav === "home") this.renderHome();
          if (nav === "subjects") this.renderSubjects();
          if (nav === "garden") this.renderGarden();
          if (nav === "parents") this.requestParentsLogin();
        });
      });
      this.root.addEventListener("click", event => {
        const actionElement = event.target.closest("[data-action]");
        const gapElement = event.target.closest("[data-gap]");
        if (gapElement) this.commaModule.toggleGap(Number(gapElement.dataset.gap));
        if (!actionElement) return;
        const action = actionElement.dataset.action;
        if (action === "subjects") this.renderSubjects();
        if (action === "deutsch") this.commaModule.renderOverview();
        if (action === "hsu") this.hsuModule.renderOverview();
        if (action === "hsu-explore") {
          if (!this.isLocked("hsu-bayern")) this.hsuModule.renderExplore();
        }
        if (action === "hsu-quiz") {
          if (!this.isLocked("hsu-bayern")) this.hsuModule.startQuiz();
        }
        if (action === "hsu-map-region") this.hsuModule.showRegion(actionElement.dataset.region);
        if (action === "hsu-answer") this.hsuModule.answer(actionElement.dataset.answer);
        if (action === "hsu-next") this.hsuModule.next();
        if (action === "laho-overview") this.lahoModule.renderOverview();
        if (action === "laho-unit") this.lahoModule.renderUnit(Number(actionElement.dataset.unit));
        if (action === "laho-exercise") this.lahoModule.startExercise();
        if (action === "laho-answer") this.lahoModule.answer(actionElement.dataset.answer);
        if (action === "laho-sort") this.lahoModule.selectSort(actionElement.dataset.answer);
        if (action === "laho-sort-reset") this.lahoModule.resetSort();
        if (action === "laho-next") this.lahoModule.next();
        if (action === "laho-exam") this.lahoModule.startExam();
        if (action === "laho-certificate") this.lahoModule.printCertificate();
        if (action === "comma-overview") this.commaModule.renderMenu();
        if (action === "comma-rules") this.commaModule.renderRules();
        if (action === "round-choice") this.commaModule.renderRoundChoice(actionElement.dataset.mode);
        if (action === "level-filter") {
          this.commaModule.selectedLevel = actionElement.dataset.level;
          UI.toast(`Stufe gewählt: ${actionElement.dataset.level}`);
        }
        if (action === "start-round") this.commaModule.startRound(
          Number(actionElement.dataset.size),
          actionElement.dataset.mode,
          actionElement.dataset.probe === "true",
          this.commaModule.selectedLevel,
          false
        );
        if (action === "start-probe") this.commaModule.startRound(15,"probe",true,null,false);
        if (action === "start-errors") this.commaModule.startRound(10,"independent",false,null,true);
        if (action === "check-answer") this.commaModule.checkAnswer();
        if (action === "show-tip") this.commaModule.showTip();
        if (action === "reset-answer") this.commaModule.resetAnswer();
        if (action === "next-task") this.commaModule.nextTask();
        if (action === "switch-profile") this.switchProfile(actionElement.dataset.profile);
        if (action === "export") this.exportProgress();
        if (action === "import") document.getElementById("import-file").click();
        if (action === "placeholder") this.renderPlaceholder(actionElement.dataset.subject);
        if (action === "toggle-lock") this.toggleLock(actionElement.dataset.profile, actionElement.dataset.area);
        if (action === "reset-area") this.resetArea(actionElement.dataset.profile, actionElement.dataset.area);
        if (action === "login-parents") this.requestParentsLogin();
      });
      document.addEventListener("submit", event => {
        if (!event.target.matches("[data-login-form]")) return;
        event.preventDefault();
      });
    }

    renderHome() {
      this.setActiveNav("home");
      this.root.innerHTML = `
        <div class="container">
          <section class="hero">
            <h1>Willkommen in der Lernwelt!</h1>
            <p>Wähle dein Profil und starte ein neues Lernabenteuer.</p>
          </section>
          <div class="profile-grid">
            ${window.FAMILIE.kinder.map(child => this.profileCard(child)).join("")}
            <button class="profile-card parent-card" type="button" data-action="login-parents" style="--profile-color:#89a98d">
              <span class="profile-avatar parent-avatar" aria-hidden="true">M<br>M</span>
              <span>
                <h2>Für die Eltern</h2>
                <p>Michael & Marianne</p>
              </span>
            </button>
          </div>
          <div class="landscape"><img src="assets/illustrations/landscape.svg" alt="Landshut mit der Isar und der Burg Trausnitz"></div>
        </div>`;
    }

    profileCard(child) {
      const state = this.state.profiles[child.id];
      const progress = Math.min(100, Math.round((state.solved || 0) / 120 * 100));
      return `
        <button class="profile-card ${child.id === this.currentProfileId ? "active" : ""}" type="button" data-action="switch-profile" data-profile="${child.id}" style="--profile-color:${child.farbe}">
          <span class="profile-avatar"><img src="${child.id === "antonia" ? "assets/illustrations/rabbit-antonia.svg" : "assets/illustrations/rabbit-johannes.svg"}" alt=""></span>
          <span>
            <h2>${child.name}</h2>
            <p>${child.klasse}. Klasse · ${state.stars || 0} Sterne</p>
            <div class="mini-progress" aria-label="${progress}% Lernfortschritt"><span style="width:${progress}%"></span></div>
          </span>
        </button>`;
    }

    renderProfileSwitch() {
      this.renderHome();
      UI.toast("Wähle dein Profil");
    }

    switchProfile(id) {
      if (!this.state.profiles[id]) return;
      if (!this.authorizedProfiles.has(id)) {
        const child = window.FAMILIE.kinder.find(item => item.id === id);
        this.showLogin({
          title:`${child.name} auswählen`,
          label:"PIN eingeben",
          pin:String(child.geburtsjahr),
          onSuccess:() => this.completeProfileSwitch(id)
        });
        return;
      }
      this.completeProfileSwitch(id);
    }

    completeProfileSwitch(id) {
      this.authorizedProfiles.add(id);
      try {
        sessionStorage.setItem("lernwelt-authorized-profiles",JSON.stringify(Array.from(this.authorizedProfiles)));
      } catch (error) {}
      this.currentProfileId = id;
      this.save();
      this.updateHeader();
      this.renderHome();
      UI.toast(`Hallo ${this.profile().name}!`);
    }

    requestParentsLogin() {
      if (this.authorizedParents) {
        this.renderParents();
        return;
      }
      this.showLogin({
        title:"Elternbereich",
        label:"PIN eingeben",
        pin:"2014",
        onSuccess:() => {
          this.authorizedParents = true;
          try {
            sessionStorage.setItem("lernwelt-authorized-parents","true");
          } catch (error) {}
          this.renderParents();
        }
      });
    }

    showLogin({title,label,pin,onSuccess}) {
      const modal = document.getElementById("login-modal");
      modal.hidden = false;
      modal.innerHTML = `
        <div class="login-dialog" role="dialog" aria-modal="true" aria-labelledby="login-title">
          <button class="login-close" type="button" data-login-close aria-label="Schließen">×</button>
          <h2 id="login-title">${title}</h2>
          <form data-login-form autocomplete="off">
            <label for="login-pin">${label}</label>
            <input id="login-pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" minlength="4" aria-describedby="login-error" required>
            <p id="login-error" class="login-error" aria-live="polite"></p>
            <div class="login-actions">
              <button class="secondary-button" type="button" data-login-close>Abbrechen</button>
              <button class="primary-button" type="submit">Anmelden</button>
            </div>
          </form>
        </div>`;
      const input = document.getElementById("login-pin");
      input.focus();

      modal.querySelectorAll("[data-login-close]").forEach(button => {
        button.addEventListener("click", () => {
          modal.hidden = true;
          modal.innerHTML = "";
        });
      });

      modal.querySelector("[data-login-form]").addEventListener("submit", event => {
        event.preventDefault();
        if (input.value === pin) {
          modal.hidden = true;
          modal.innerHTML = "";
          onSuccess();
        } else {
          const error = document.getElementById("login-error");
          error.textContent = "Die PIN stimmt nicht. Versuch es noch einmal.";
          input.select();
        }
      });
    }

    renderSubjects() {
      this.setActiveNav("subjects");
      this.root.innerHTML = `
        <div class="container">
          <div class="section-head"><div></div><h1>Fächer</h1><div></div></div>
          <div class="subject-grid">
            ${window.FAECHER.map(subject => `
              ${this.isLocked(subject.id) ? `
              <div class="subject-card subject-card--locked" aria-label="${subject.name} ist für dieses Profil gesperrt" hidden>
                <span class="subject-icon">${subject.icon}</span><strong>${subject.name}</strong>
              </div>` : `
              <button class="subject-card ${subject.aktiv ? "" : "subject-card--inactive"}" type="button" ${subject.id === "deutsch" ? 'data-action="deutsch"' : subject.id === "hsu" ? 'data-action="hsu"' : subject.aktiv ? 'data-action="deutsch"' : 'data-action="placeholder"'} data-subject="${subject.name}" style="--subject-color:${subject.color}">
                <span class="subject-icon">${subject.icon}</span><strong>${subject.name}</strong>
              </button>`}`).join("")}
          </div>
        </div>`;
    }

    renderPlaceholder(subjectName) {
      const subject = window.FAECHER.find(item => item.name === subjectName);
      this.root.innerHTML = `
        <div class="container">
          <button class="back-button" type="button" data-action="subjects">← Fächer</button>
          <div class="placeholder">
            <div class="big-icon" style="--subject-color:${subject ? subject.color : "#78a9dc"}">${subject ? subject.icon : "★"}</div>
            <h1>${subjectName}</h1>
            <p>Hier entsteht bald ein neues Lernabenteuer!</p>
            <img src="${UI.rabbit(this.profileId,"neutral")}" alt="" width="120" height="120">
          </div>
        </div>`;
    }

    renderGarden() {
      this.setActiveNav("garden");
      const state = this.profileState();
      const awards = state.awards || [];
      const decorations = [
        { name:"Gelber Blumenkorb", cost:10, emoji:"✿" },
        { name:"Holztunnel", cost:20, emoji:"◠" },
        { name:"Karottenbeet", cost:30, emoji:"♨" },
        { name:"Wasserfontäne", cost:50, emoji:"◊" }
      ];
      this.root.innerHTML = `
        <div class="container garden">
          <div class="section-head"><div></div><h1>Mein Hasengarten</h1><div></div></div>
          <div class="garden-layout">
            <div class="garden-yard"><div class="yard-rabbits">
              <img src="assets/illustrations/rabbit-antonia.svg" alt="Lena">
              <img src="assets/illustrations/rabbit-johannes.svg" alt="Sebastian">
            </div></div>
            <aside class="garden-panel">
              <h2>Meine Belohnungen</h2>
              <p>★ ${state.stars || 0} Sterne · 🥕 ${state.carrots || 0} Karotten</p>
              <div class="reward-grid">
                ${decorations.map(item => `<div class="reward ${(state.carrots || 0) >= item.cost ? "" : "locked"}"><strong>${item.emoji}</strong><br>${item.name}<br><small>${item.cost} Karotten</small></div>`).join("")}
              </div>
              <h3>Auszeichnungen</h3>
              ${awards.length ? awards.map(name => `<span class="optional">${UI.escapeHtml(name)}</span>`).join(" ") : "<p>Noch keine Auszeichnung – los geht’s!</p>"}
            </aside>
          </div>
        </div>`;
    }

    renderParents() {
      this.setActiveNav("parents");
      const lockOptions = [
        { id:"deutsch", name:"Ganzes Fach Deutsch" },
        { id:"deutsch-kommasetzung", name:"Deutsch – Kommasetzung" },
        { id:"hsu", name:"Ganzes Fach HSU" },
        { id:"hsu-bayern", name:"HSU – Bayernkarte" },
        { id:"hsu-laho", name:"HSU – Die Landshuter Hochzeit 1475" }
      ];
      this.root.innerHTML = `
        <div class="container">
          <div class="section-head"><div></div><h1>Für die Eltern</h1><div></div></div>
          <table class="stats-table">
            <thead><tr><th>Kind</th><th>Bearbeitet</th><th>Erster Versuch</th><th>Sterne</th><th>Erfolg</th><th>Letzte Übung</th></tr></thead>
            <tbody>
              ${window.FAMILIE.kinder.map(child => {
                const state = this.state.profiles[child.id];
                const success = state.attempted ? Math.round(state.solved / state.attempted * 100) : 0;
                return `<tr><td>${child.name} · ${child.klasse}. Kl.</td><td>${state.attempted}</td><td>${state.firstTry}</td><td>${state.stars}</td><td>${success}%</td><td>${state.lastDate || "Noch keine"}</td></tr>`;
              }).join("")}
            </tbody>
          </table>
          <section class="lock-panel">
            <h2>Lernbereiche sperren</h2>
            <p>Gesperrte Bereiche sind für das jeweilige Kind unsichtbar und nicht aufrufbar.</p>
            ${window.FAMILIE.kinder.map(child => `
              <div class="lock-profile">
                <h3>${child.name}</h3>
                <div class="lock-options">
                  ${lockOptions.map(option => {
                    const locked = (this.state.profiles[child.id].lockedAreas || []).includes(option.id);
                    return `<button type="button" class="lock-option ${locked ? "locked" : ""}" data-action="toggle-lock" data-profile="${child.id}" data-area="${option.id}" aria-pressed="${locked}">
                      <span aria-hidden="true">${locked ? "🔒" : "✓"}</span>
                      <span>${option.name}</span>
                      <small>${locked ? "gesperrt" : "freigegeben"}</small>
                    </button>`;
                  }).join("")}
                </div>
              </div>`).join("")}
          </section>
          <section class="reset-panel">
            <h2>Lernfortschritt zurücksetzen</h2>
            <p>Nur die gewählten Bereiche werden zurückgesetzt. Gesperrte Bereiche und Fortschritte anderer Module bleiben erhalten.</p>
            ${window.FAMILIE.kinder.map(child => `
              <div class="reset-profile">
                <h3>${child.name}</h3>
                <div class="reset-options">
                  ${[
                    {id:"deutsch-kommasetzung",name:"Deutsch – Kommasetzung"},
                    {id:"deutsch",name:"Ganzes Fach Deutsch"},
                    {id:"hsu-bayern",name:"HSU – Bayernkarte"},
                    {id:"hsu-laho",name:"HSU – Landshuter Hochzeit"},
                    {id:"hsu",name:"Ganzes Fach HSU"}
                  ].map(option => `<button type="button" class="reset-option" data-action="reset-area" data-profile="${child.id}" data-area="${option.id}"><span aria-hidden="true">↺</span><span>${option.name}</span></button>`).join("")}
                </div>
              </div>`).join("")}
          </section>
          <div class="learning-grid" style="margin-top:18px">
            <button class="learning-card" type="button" data-action="export"><h3>Fortschritt exportieren</h3><p>Als JSON-Datei sichern oder weitergeben.</p></button>
            <button class="learning-card" type="button" data-action="import"><h3>Fortschritt importieren</h3><p>Eine gespeicherte JSON-Datei wieder laden.</p></button>
          </div>
          <input id="import-file" type="file" accept="application/json,.json" hidden>
        </div>`;
      document.getElementById("import-file").addEventListener("change", event => this.importProgress(event));
    }

    exportProgress() {
      const blob = new Blob([JSON.stringify(this.state,null,2)], { type:"application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "lernwelt-fortschritt.json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      UI.toast("Fortschritt wurde als Datei exportiert.");
    }

    importProgress(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (!imported.profiles || !imported.profiles.antonia || !imported.profiles.johannes) throw new Error("Ungültiges Format");
          this.state = imported;
          this.state.profiles.antonia = Object.assign(this.defaultProfileState(), imported.profiles.antonia);
          this.state.profiles.johannes = Object.assign(this.defaultProfileState(), imported.profiles.johannes);
          this.currentProfileId = imported.activeProfile === "johannes" ? "johannes" : "antonia";
          this.save();
          this.updateHeader();
          this.renderParents();
          UI.toast("Fortschritt erfolgreich importiert.");
        } catch (error) {
          UI.toast("Diese Datei enthält keinen gültigen Lernwelt-Fortschritt.");
        }
      };
      reader.readAsText(file);
    }

    setActiveNav(name) {
      document.querySelectorAll("[data-nav]").forEach(button => button.classList.toggle("active", button.dataset.nav === name));
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    window.app = new LernweltApp();
  });
})();
