// Bilimlab - faqat JS'siz qilib bo'lmaydigan qismlar

// 1. Narx filtri (kurs3.html)
(function () {
  const fill = document.querySelector(".price-slider");
  if (!fill) return;

  const [minRange, maxRange] = document.querySelectorAll(".range-input input");
  const [minInput, maxInput] = document.querySelectorAll(".price-input input");
  const GAP = 100;
  const LIMIT = Number(maxRange.max);

  function draw() {
    fill.style.left = (minRange.value / LIMIT) * 100 + "%";
    fill.style.right = 100 - (maxRange.value / LIMIT) * 100 + "%";
  }

  function set(min, max) {
    minRange.value = minInput.value = min;
    maxRange.value = maxInput.value = max;
    draw();
  }

  minRange.addEventListener("input", () => {
    const max = Number(maxRange.value);
    set(Math.min(Number(minRange.value), max - GAP), max);
  });

  maxRange.addEventListener("input", () => {
    const min = Number(minRange.value);
    set(min, Math.max(Number(maxRange.value), min + GAP));
  });

  // "change" - yozib bo'lgandan keyin tekshiriladi, yozayotganda xalaqit bermaydi
  minInput.addEventListener("change", () => {
    const max = Number(maxRange.value);
    set(Math.max(0, Math.min(Number(minInput.value) || 0, max - GAP)), max);
  });

  maxInput.addEventListener("change", () => {
    const min = Number(minRange.value);
    set(
      min,
      Math.min(LIMIT, Math.max(Number(maxInput.value) || LIMIT, min + GAP)),
    );
  });

  // "Tozalash" bosilganda
  minRange.form.addEventListener("reset", () => setTimeout(draw));
  draw();
})();

// 2. Konsultatsiya formasi (form.html, kurs.html)
(function () {
  const form = document.getElementById("leadForm");
  if (!form) return;

  const field = document.getElementById("phoneField");
  const phone = document.getElementById("phone");
  const button = document.getElementById("submitBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const digits = phone.value.replace(/\D/g, "");
    if (digits.length !== 12 || !digits.startsWith("998")) {
      field.classList.add("error");
      phone.focus();
      return;
    }

    // Eslatma: hozircha ma'lumot hech qayerga yuborilmaydi (server kerak)
    button.disabled = true;
    button.classList.add("success");
    button.textContent = "✓ Yuborildi";

    setTimeout(() => {
      button.disabled = false;
      button.classList.remove("success");
      button.textContent = "Yuborish";
      form.reset();
    }, 2500);
  });

  phone.addEventListener("input", () => field.classList.remove("error"));
})();

// 3. Ovozli AI oyna (index.html)
(function () {
  const overlay = document.getElementById("aiOverlay");
  if (!overlay) return;

  const text = document.getElementById("aiText");
  let audio = null;

  function close() {
    if (audio) audio.pause();
    overlay.style.opacity = "0";
    setTimeout(() => (overlay.hidden = true), 500);
  }

  setTimeout(() => (overlay.hidden = false), 1200);

  overlay.addEventListener("click", () => {
    if (audio) return close(); // ikkinchi bosishda yopiladi

    text.textContent = "AI gapirmoqda... (yopish uchun bosing)";
    audio = new Audio("au.mp3");
    audio.addEventListener("ended", close);
    audio.play().catch(close); // fayl topilmasa, oyna qotib qolmaydi
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
})();
