// minimapExtension.js
// Interactive minimap for Prism Code Editor

export function createMinimapExtension(options = {}) {
  const state = {
    editorEl: null,
    overlayEl: null,
    minimapEl: null,
    valueProvider: () => "",
    dragging: false
  };

  function renderMinimap() {
    if (!state.overlayEl || !state.minimapEl) return;
    const codeEl = state.overlayEl.querySelector("code");
    if (!codeEl) return;

    const html = codeEl.innerHTML;
    state.minimapEl.innerHTML = `
      <pre class="pce-minimap-pre"><code>\${html}</code></pre>
      <div class="pce-minimap-viewport"></div>
    `;
  }

  function syncScroll() {
    if (!state.overlayEl || !state.minimapEl) return;
    const pre = state.overlayEl.closest("pre");
    const miniPre = state.minimapEl.querySelector(".pce-minimap-pre");
    const viewport = state.minimapEl.querySelector(".pce-minimap-viewport");
    if (!pre || !miniPre || !viewport) return;

    const ratio = pre.scrollTop / (pre.scrollHeight - pre.clientHeight);
    miniPre.scrollTop = ratio * (miniPre.scrollHeight - miniPre.clientHeight);

    const vh = pre.clientHeight / pre.scrollHeight;
    viewport.style.height = `\${vh * 100}%`;
    viewport.style.top = `\${ratio * 100}%`;
  }

  function scrollEditorTo(ratio) {
    const pre = state.overlayEl.closest("pre");
    if (!pre) return;
    pre.scrollTop = ratio * (pre.scrollHeight - pre.clientHeight);
  }

  function setupInteraction() {
    const viewport = state.minimapEl.querySelector(".pce-minimap-viewport");
    if (!viewport) return;

    function getRatioFromEvent(e) {
      const rect = state.minimapEl.getBoundingClientRect();
      let ratio = (e.clientY - rect.top) / rect.height;
      return Math.min(1, Math.max(0, ratio));
    }

    state.minimapEl.addEventListener("click", (e) => {
      const ratio = getRatioFromEvent(e);
      scrollEditorTo(ratio);
    });

    viewport.addEventListener("mousedown", (e) => {
      e.preventDefault();
      state.dragging = true;
    });

    window.addEventListener("mousemove", (e) => {
      if (!state.dragging) return;
      const ratio = getRatioFromEvent(e);
      scrollEditorTo(ratio);
    });

    window.addEventListener("mouseup", () => {
      state.dragging = false;
    });
  }

  function mount(editorEl, getValue) {
    state.editorEl = editorEl;
    state.valueProvider = getValue;
    state.overlayEl = editorEl.querySelector("pre");

    const minimap = document.createElement("div");
    minimap.className = "pce-minimap";
    editorEl.appendChild(minimap);
    state.minimapEl = minimap;

    renderMinimap();
    setupInteraction();

    const pre = state.overlayEl.closest("pre");
    if (pre) pre.addEventListener("scroll", syncScroll);

    return {
      onChange() {
        renderMinimap();
        setupInteraction();
        syncScroll();
      },
      destroy() {
        state.minimapEl?.remove();
      }
    };
  }

  return { name: "minimap", mount };
}
