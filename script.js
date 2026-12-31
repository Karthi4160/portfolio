const copyBtn = document.getElementById("copy-email-btn");
const toast = document.getElementById("toast");
const progressBar = document.getElementById("scroll-progress");

let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "karthi14700@gmail.com";
    const originalHTML = copyBtn.innerHTML;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied!";
      showToast("Email copied to clipboard");
      setTimeout(() => {
        copyBtn.innerHTML = originalHTML;
      }, 1800);
    } catch {
      showToast(email);
    }
  });
}

// Scroll progress bar
function updateScrollProgress() {
  if (!progressBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// Scroll reveal observer with subtle stagger
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el, idx) => {
    el.style.transitionDelay = `${(idx % 4) * 60}ms`;
    observer.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

// Animated counter for 150+ LeetCode/Codewars problems
const counterEl = document.getElementById("cp-counter");
if (counterEl && "IntersectionObserver" in window) {
  let animated = false;
  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          const target = Number(counterEl.dataset.target || 150);
          const duration = 1100;
          const startTime = performance.now();

          function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counterEl.textContent = `${Math.floor(eased * target)}+`;
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              counterEl.textContent = `${target}+`;
            }
          }

          requestAnimationFrame(tick);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counterObserver.observe(counterEl);
}
