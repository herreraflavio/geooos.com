document.getElementById("year").textContent = new Date().getFullYear();

for (const trigger of document.querySelectorAll("[data-dialog]")) {
  const dialog = document.getElementById(trigger.dataset.dialog);
  trigger.addEventListener("click", (event) => {
    if (trigger.href && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    dialog.showModal();
  });
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right ||
        event.clientY < top || event.clientY > bottom) dialog.close();
  });
}

const email = document.querySelector(".email a");
const copyStatus = document.getElementById("copy-status");
let statusTimer;

document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email.textContent);
    copyStatus.textContent = "Email copied";
  } catch {
    window.getSelection().selectAllChildren(email);
    copyStatus.textContent = "Select Copy to copy the address";
  }
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { copyStatus.textContent = ""; }, 2500);
});
