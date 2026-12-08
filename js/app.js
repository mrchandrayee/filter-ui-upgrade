(() => {
  const $ = id => document.getElementById(id);
  const premium = {
    search: $("premium-search"),
    category: $("premium-category"),
    status: $("premium-status"),
    date: $("date-label")
  };
  const dateMenu = $("date-menu");
  const dateTrigger = $("date-trigger");
  const customDates = $("custom-dates");
  const chips = $("chips");
  const count = $("active-count");
  const result = $("premium-result");
  const extra = {priority: "High"};

  function activeFilters() {
    let values = [];
    if (premium.search.value.trim()) values.push(["search", "Search : " + premium.search.value.trim()]);
    if (premium.category.value) values.push(["category", "Category : " + premium.category.value]);
    if (premium.status.value) values.push(["status", "Status : " + premium.status.value]);
    if (premium.date.textContent && premium.date.textContent !== "Any Time") values.push(["date", "Date : " + premium.date.textContent]);
    if (extra.priority) values.push(["priority", "Priority : " + extra.priority]);
    return values;
  }

  function renderChips() {
    chips.replaceChildren();
    activeFilters().forEach(([key, text]) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip " + key + "-chip";
      chip.dataset.chip = key;
      const label = document.createElement("span");
      label.textContent = text;
      const x = document.createElement("b");
      x.textContent = "×";
      chip.append(label, x);
      chip.addEventListener("click", () => clearFilter(key));
      chips.append(chip);
    });
    count.textContent = `${activeFilters().length} Active`;
  }

  function clearFilter(key) {
    if (key === "search") premium.search.value = "";
    if (key === "category") premium.category.value = "";
    if (key === "status") premium.status.value = "";
    if (key === "date") {
      premium.date.textContent = "Any Time";
      dateMenu.querySelectorAll("[data-range]").forEach(b => b.classList.remove("selected"));
      customDates.hidden = true;
    }
    if (key === "priority") extra.priority = "";
    renderChips();
  }

  $("clear-all").addEventListener("click", () => {
    premium.search.value = "";
    premium.category.value = "";
    premium.status.value = "";
    premium.date.textContent = "Any Time";
    extra.priority = "";
    customDates.hidden = true;
    dateMenu.querySelectorAll("[data-range]").forEach(b => b.classList.remove("selected"));
    renderChips();
    result.textContent = "All filters cleared.";
  });

  $("apply-filters").addEventListener("click", () => {
    const selected = activeFilters().map(([, value]) => value);
    result.textContent = selected.length ? `Applied ${selected.length} filters: ${selected.join(" · ")}` : "No filters applied.";
  });

  $("clear-search").addEventListener("click", () => {
    premium.search.value = "";
    renderChips();
    premium.search.focus();
  });
  [premium.search, premium.category, premium.status].forEach(control => {
    control.addEventListener("input", renderChips);
    control.addEventListener("change", renderChips);
  });

  dateTrigger.addEventListener("click", () => {
    const opening = dateMenu.hidden;
    dateMenu.hidden = !opening;
    dateTrigger.setAttribute("aria-expanded", String(opening));
  });
  dateMenu.querySelectorAll("[data-range]").forEach(button => {
    button.addEventListener("click", () => {
      dateMenu.querySelectorAll("[data-range]").forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");
      const range = button.dataset.range;
      premium.date.textContent = range;
      customDates.hidden = range !== "Custom";
      dateMenu.hidden = true;
      dateTrigger.setAttribute("aria-expanded", "false");
      renderChips();
    });
  });
  ["date-from", "date-to"].forEach(id => $(id).addEventListener("change", () => {
    const from = $("date-from").value;
    const to = $("date-to").value;
    if (from && to) {
      premium.date.textContent = `${from} – ${to}`;
      renderChips();
    }
  }));

  document.addEventListener("click", event => {
    if (!event.target.closest(".date-picker-field")) {
      dateMenu.hidden = true;
      dateTrigger.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      dateMenu.hidden = true;
      dateTrigger.setAttribute("aria-expanded", "false");
    }
  });

  $("basic-form").addEventListener("submit", event => {
    event.preventDefault();
    const values = [
      $("basic-search").value.trim() && `Search: ${$("basic-search").value.trim()}`,
      $("basic-category").value && `Category: ${$("basic-category").value}`,
      $("basic-status").value && `Status: ${$("basic-status").value}`,
      $("basic-date").value && `Date: ${$("basic-date").value}`
    ].filter(Boolean);
    $("basic-result").textContent = values.length ? `Search filters applied — ${values.join(" · ")}` : "No basic filters selected.";
  });

  renderChips();
})();
