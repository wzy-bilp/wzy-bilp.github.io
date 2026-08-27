(function () {
  const yearBlocks = Array.from(document.querySelectorAll(".year-block"));
  const cards = Array.from(document.querySelectorAll(".publication-card"));
  const chips = Array.from(document.querySelectorAll(".chip"));
  const searchInput = document.getElementById("searchInput");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  let selectedYear = "all";

  function normalize(value) {
    return value.toLowerCase().replace(/\s+/g, "");
  }

  function update() {
    const term = normalize(searchInput.value.trim());
    let count = 0;

    cards.forEach((card) => {
      const block = card.closest(".year-block");
      const matchesYear = selectedYear === "all" || block?.dataset.year === selectedYear;
      const matchesTerm = !term || normalize(card.textContent).includes(term);
      const shouldShow = matchesYear && matchesTerm;
      card.hidden = !shouldShow;
      if (shouldShow) count += 1;
    });

    yearBlocks.forEach((block) => {
      const visible = Array.from(block.querySelectorAll(".publication-card")).some(
        (card) => !card.hidden
      );
      block.hidden = !visible;
    });

    resultCount.textContent = `Showing ${count} ${count === 1 ? "publication" : "publications"}`;
    emptyState.hidden = count !== 0;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((item) => item.classList.remove("active"));
      chip.classList.add("active");
      selectedYear = chip.dataset.year || "all";
      update();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", update);
  }
})();
