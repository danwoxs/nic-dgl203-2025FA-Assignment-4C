document.querySelectorAll("[data-flip-card]").forEach((card) => {
  const front = card.querySelector("[data-card-front]");
  const back = card.querySelector("[data-card-back]");
  const toggle = card.querySelector("[data-card-flip]");

  if (
    !(front instanceof HTMLElement) ||
    !(back instanceof HTMLElement) ||
    !(toggle instanceof HTMLButtonElement)
  ) {
    throw new Error("A project flip card is missing required markup.");
  }

  let pinned = false;
  let hovered = false;
  let focused = false;

  function updateCard() {
    const flipped = pinned || hovered || focused;
    card.classList.toggle("is-flipped", flipped);
    front.inert = flipped;
    back.inert = !flipped;
    front.setAttribute("aria-hidden", String(flipped));
    back.setAttribute("aria-hidden", String(!flipped));
    toggle.textContent = flipped ? "Show image" : "Inspect details";
  }

  card.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") {
      hovered = true;
      updateCard();
    }
  });

  card.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "touch") {
      hovered = false;
      updateCard();
    }
  });

  toggle.addEventListener("focus", () => {
    focused = true;
    updateCard();
  });

  toggle.addEventListener("blur", () => {
    focused = false;
    updateCard();
  });

  toggle.addEventListener("click", () => {
    pinned = !pinned;
    focused = false;
    updateCard();
  });
});
