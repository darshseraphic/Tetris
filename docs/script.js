(() => {
  "use strict";
  const copyButton = document.getElementById("copyCloneCommand");
  const cloneCommand = document.getElementById("cloneCommand");
  const toast = document.getElementById("toast");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2400);
  }

  copyButton?.addEventListener("click", async () => {
    const command = cloneCommand?.textContent?.trim() || "git clone https://github.com/darshseraphic/Titris.git";
    try {
      await navigator.clipboard.writeText(command);
      copyButton.textContent = "Copied";
      showToast("Clone command copied.");
    } catch (_error) {
      const range = document.createRange();
      if (cloneCommand) {
        range.selectNodeContents(cloneCommand);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      copyButton.textContent = "Select to copy";
      showToast("Select the command and copy it.");
    }
    window.setTimeout(() => { copyButton.textContent = "Copy"; }, 2200);
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const announcement = document.getElementById("game-announcement");
  const gameStatus = document.getElementById("game-status");
  if (announcement && gameStatus && "MutationObserver" in window) {
    const statusObserver = new MutationObserver(() => {
      const message = announcement.textContent.toLowerCase();
      let label = "READY";
      if (message.includes("paused")) label = "PAUSED";
      else if (message.includes("game over")) label = "GAME OVER";
      else if (message.includes("started") || message.includes("resumed") || message.includes("line") || message.includes("lines")) label = "PLAYING";
      gameStatus.lastChild.textContent = ` ${label}`;
    });
    statusObserver.observe(announcement, { childList: true, characterData: true, subtree: true });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  document.querySelectorAll('.top-nav a, .footer-links a').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.top-nav a').forEach((item) => item.removeAttribute('aria-current'));
      if (link.closest('.top-nav')) link.setAttribute('aria-current', 'location');
    });
  });
})();
