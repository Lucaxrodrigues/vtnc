// Quando o checkout estiver pronto, insira a URL entre as aspas abaixo.
const checkoutUrl = "";
if (checkoutUrl) {
  for (const link of document.querySelectorAll(".cta")) {
    link.href = checkoutUrl;
    link.removeAttribute("aria-disabled");
  }
}

// O print mostra 8 minutos e 56 segundos. Mantenha o prazo ao recarregar a aba.
const duration = (8 * 60 + 56) * 1000;
const storageKey = "facelove.fimDaOferta";
let deadline = Date.now() + duration;
try {
  const saved = Number(sessionStorage.getItem(storageKey));
  if (Number.isFinite(saved) && saved > 0) {
    deadline = saved;
  } else {
    sessionStorage.setItem(storageKey, String(deadline));
  }
} catch {
  // O contador também funciona quando o navegador bloqueia o armazenamento.
}
const timer = document.querySelector(".timer");
function updateTimer() {
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");
  timer.textContent = `0:${minutes}:${seconds}`;
  if (remaining > 0) window.setTimeout(updateTimer, 1000);
}
updateTimer();
