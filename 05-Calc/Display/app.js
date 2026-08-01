const box = document.getElementById("box");
const items = Array.from(box.querySelectorAll(".item"));
const hintBox = document.getElementById("hint-box");
const codeEl = document.getElementById("css-code");
const copyBtn = document.getElementById("copy");

function render(key) {
  const preset = DISPLAY_PRESETS[key];
  if (!preset) return;

  box.style.display = preset.value;
  box.style.borderColor = preset.color;
  box.style.gridTemplateColumns = preset.gridColumns || "";
  box.classList.remove("is-contents", "is-inline");
  if (preset.boxClass) box.classList.add(preset.boxClass);

  for (const item of items) {
    item.style.display = preset.itemValue || "";
    item.style.float = preset.itemExtra ? preset.itemExtra.float : "";
  }

  hintBox.hidden = !preset.hint;
  hintBox.textContent = preset.hint ?? "";

  const lines = ["display: " + preset.value + ";"];
  if (preset.boxExtra) lines.push(preset.boxExtra);

  let css = ".box {\n  " + lines.join("\n  ") + "\n}";
  if (preset.itemValue || preset.itemExtra) {
    const itemLines = [];
    if (preset.itemValue) itemLines.push("display: " + preset.itemValue + ";");
    if (preset.itemExtra) {
      for (const prop in preset.itemExtra) itemLines.push(prop + ": " + preset.itemExtra[prop] + ";");
    }
    css += "\n\n.box > .item {\n  " + itemLines.join("\n  ") + "\n}";
  }
  codeEl.textContent = css;

  for (const chip of chips) {
    chip.classList.toggle("is-active", chip.dataset.preset === key);
  }
}

const chips = Array.from(document.querySelectorAll(".chip[data-preset]"));

document.querySelector(".presets").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip[data-preset]");
  if (chip) render(chip.dataset.preset);
});

document.getElementById("reset").addEventListener("click", () => render("block"));

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(codeEl.textContent);
    copyBtn.textContent = "Скопировано ✓";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(codeEl);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    copyBtn.textContent = "Выделено — нажмите Ctrl+C";
  }
  setTimeout(() => (copyBtn.textContent = "Скопировать"), 1800);
});

render("block");
