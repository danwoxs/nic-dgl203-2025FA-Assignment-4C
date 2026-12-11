const contactDialog = document.getElementById("contact-modal");

if (!(contactDialog instanceof HTMLDialogElement)) {
  throw new Error("The contact dialog is missing from the page.");
}

document.querySelectorAll("[data-open-contact]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!contactDialog.open) {
      contactDialog.showModal();
    }
  });
});

contactDialog.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => contactDialog.close());
});

contactDialog.addEventListener("click", (event) => {
  if (event.target === contactDialog) {
    contactDialog.close();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && contactDialog.open) {
    contactDialog.close();
  }
});