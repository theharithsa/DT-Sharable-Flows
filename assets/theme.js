(() => {
  const themeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeSelect = document.getElementById("theme");
  const preference = "dt-gitlab-guide-theme";
  function setAppearance(choice) {
    themeSelect.value =
      choice === "dark" || choice === "light" ? choice : "system";
    themeMeta.content =
      themeSelect.value === "system" ? "light dark" : themeSelect.value;
    themeSelect.options[0].text =
      "Auto · " +
      (matchMedia("(prefers-color-scheme: dark)").matches ? "Dark" : "Light");
  }
  setAppearance(themeMeta.content);
  themeSelect.onchange = () => {
    setAppearance(themeSelect.value);
    try {
      if (themeSelect.value === "system") localStorage.removeItem(preference);
      else localStorage.setItem(preference, themeSelect.value);
    } catch {
      themeSelect.title = "Preference applies to this tab only.";
    }
  };
  window.addEventListener("storage", (e) => {
    if (e.key === preference || e.key === null) setAppearance(e.newValue);
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () =>
    setAppearance(themeSelect.value),
  );
})();
