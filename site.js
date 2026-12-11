(() => {
  const destinations = window.PADARIA_LINKS || {};

  document.querySelectorAll("[data-destination]").forEach((button) => {
    const url = destinations[button.dataset.destination];
    if (typeof url === "string" && /^(https?:\/\/|mailto:)/i.test(url.trim())) {
      button.href = url.trim();
      if (/^https?:\/\//i.test(url.trim())) {
        button.target = "_blank";
        button.rel = "noopener noreferrer";
      }
      button.removeAttribute("aria-disabled");
    } else {
      button.setAttribute("aria-disabled", "true");
      button.title = "Destino não encontrado no backup";
      button.addEventListener("click", (event) => event.preventDefault());
    }
  });
})();
