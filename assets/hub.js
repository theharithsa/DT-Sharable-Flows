"use strict";
(() => {
  const input = document.querySelector("#search");
  const picker = document.querySelector("#choose");
  const clear = document.querySelector("#clear");
  const links = Array.from(document.querySelectorAll(".topics a"));
  const topics = Array.from(document.querySelectorAll("[data-topic]")).map(
    (section) => ({
      section,
      cards: Array.from(section.querySelectorAll(".card")).map((card) => ({
        card,
        text: [
          section.querySelector("h2")?.textContent,
          card.dataset.keywords,
          card.textContent,
        ]
          .join(" ")
          .toLowerCase(),
      })),
    }),
  );
  function filter() {
    const words = input.value.trim().toLowerCase().split(/\s+/);
    let total = 0,
      visible = 0;
    for (const { section, cards } of topics) {
      let matches = 0;
      const inScope =
        picker.value === "all" || picker.value === section.dataset.topic;
      for (const { card, text } of cards) {
        card.hidden = !inScope || !words.every((term) => text.includes(term));
        if (!card.hidden) matches++;
      }
      section.hidden = matches === 0;
      section.querySelector("small").textContent = String(matches);
      total += matches;
      if (matches) visible++;
    }
    const scope =
      picker.value === "all"
        ? " across " + visible + (visible === 1 ? " topic" : " topics")
        : " in " + picker.selectedOptions[0].text.split(" (")[0];
    document.querySelector("#count").textContent =
      total + (total === 1 ? " resource" : " resources") + (total ? scope : "");
    document.querySelector(".empty").hidden = total !== 0;
    clear.hidden = picker.value === "all" && !input.value;
  }
  function selectTopic() {
    const chosen =
      links.find((link) => link.hash === location.hash) ?? links[0];
    picker.value = chosen.hash.slice(1);
    for (const link of links) {
      if (link === chosen) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    filter();
    if (location.hash !== "#search") window.scrollTo(0, 0);
  }
  input.addEventListener("input", filter);
  picker.onchange = () => {
    location.hash = picker.value;
  };
  clear.onclick = () => {
    input.value = "";
    location.hash = "all";
    selectTopic();
    input.focus();
  };
  document.querySelectorAll(".topics a,.brand").forEach((link) =>
    link.addEventListener("click", () => {
      if (link.hash === location.hash) selectTopic();
    }),
  );
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "/" &&
      !event.altKey &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.isComposing &&
      !(
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLSelectElement
      )
    ) {
      event.preventDefault();
      input.focus();
    }
  });
  window.addEventListener("hashchange", selectTopic);
  window.addEventListener("pageshow", selectTopic);
  selectTopic();
})();
