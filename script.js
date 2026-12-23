const copyBtn = document.getElementById("copy-email-btn");
const emailText = document.getElementById("email-text");
const toast = document.getElementById("toast");

let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

if (copyBtn && emailText) {
  copyBtn.addEventListener("click", async () => {
    const email = emailText.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied";
      showToast("Email copied to clipboard");
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1800);
    } catch {
      showToast(email);
    }
  });
}
