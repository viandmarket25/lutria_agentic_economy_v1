// autocompleteExtension.js
// Simple autocomplete extension for Prism Code Editor (JS only)

export function createAutocompleteExtension(suggestions = []) {
  const state = {
    overlayEl: null,
    popupEl: null,
    valueProvider: () => "",
  };

  function createPopup() {
    const popup = document.createElement("div");
    popup.className = "pce-autocomplete-popup";
    popup.style.display = "none";
    document.body.appendChild(popup);
    return popup;
  }

  function showPopup(matches, x, y) {
    if (!state.popupEl) return;
    state.popupEl.innerHTML = matches.map(m => `<div class="pce-autocomplete-item">\${m}</div>`).join("");
    state.popupEl.style.left = x + "px";
    state.popupEl.style.top = y + "px";
    state.popupEl.style.display = "block";

    state.popupEl.querySelectorAll(".pce-autocomplete-item").forEach(item => {
      item.addEventListener("click", () => {
        const text = state.valueProvider();
        const words = text.split(/\b/);
        words[words.length - 1] = item.textContent;
        const newText = words.join("");
        state.overlayEl.querySelector("code").textContent = newText;
        hidePopup();
      });
    });
  }

  function hidePopup() {
    if (state.popupEl) state.popupEl.style.display = "none";
  }

  function mount(editorEl, getValue) {
    state.overlayEl = editorEl.querySelector("pre");
    state.valueProvider = getValue;
    state.popupEl = createPopup();

    const textarea = editorEl.querySelector("textarea");
    textarea.addEventListener("input", (e) => {
      const text = getValue();
      const cursorPos = textarea.selectionStart;
      const prefix = text.slice(0, cursorPos).split(/\W/).pop();
      const matches = suggestions.filter(s => s.startsWith(prefix));
      if (matches.length) {
        const rect = textarea.getBoundingClientRect();
        showPopup(matches, rect.left + 20, rect.top + 20);
      } else {
        hidePopup();
      }
    });

    return { update() {}, destroy() { hidePopup(); } };
  }

  return { name: "autocomplete", mount };
}
