(function () {
  "use strict";
  window.UI = {
    escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, char => ({
        "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
      })[char]);
    },
    toast(message) {
      const el = document.getElementById("toast");
      el.textContent = message;
      el.classList.add("show");
      clearTimeout(el._timer);
      el._timer = setTimeout(() => el.classList.remove("show"), 2200);
    },
    rabbit(profileId, mood) {
      const isAntonia = profileId === "antonia";
      if (!isAntonia && mood === "happy") {
        return "assets/illustrations/rabbit-johannes-happy.svg";
      }
      return isAntonia
        ? "assets/illustrations/rabbit-antonia.svg"
        : "assets/illustrations/rabbit-johannes.svg";
    }
  };
})();
