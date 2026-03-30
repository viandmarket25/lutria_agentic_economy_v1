// foldingExtension.js
// Code folding extension for Prism Code Editor (JS only)

export function createFoldingExtension() {
  const state = { folded: new Set(), overlayEl: null };

  function getFoldRanges(code) {
    const ranges = [];
    const stack = [];
    const lines = code.split("\n");
    lines.forEach((line, i) => {
      for (let j = 0; j < line.length; j++) {
        if (line[j] === '{') stack.push(i);
        else if (line[j] === '}') {
          const start = stack.pop();
          if (start != null && i > start) ranges.push({ start, end: i });
        }
      }
    });
    return ranges;
  }

  function renderFolds(code) {
    const lines = code.split("\n");
    const htmlLines = lines.map((l, i) => {
      if ([...state.folded].some(r => i > r.start && i <= r.end)) return null;
      return `<div class="pce-line" data-line="\${i}"><span class="pce-fold-toggle"></span><code>\${l}</code></div>`;
    }).filter(Boolean);

    return htmlLines.join("");
  }

  function mount(editorEl, getValue) {
    state.overlayEl = editorEl.querySelector("pre");

    function render() {
      const code = getValue();
      const ranges = getFoldRanges(code);
      const html = renderFolds(code, ranges);
      state.overlayEl.innerHTML = html;

      state.overlayEl.querySelectorAll(".pce-fold-toggle").forEach(toggle => {
        toggle.addEventListener("click", () => {
          const line = parseInt(toggle.parentElement.dataset.line, 10);
          const range = ranges.find(r => r.start === line);
          if (!range) return;
          if (state.folded.has(range)) state.folded.delete(range);
          else state.folded.add(range);
          render();
        });
      });
    }

    return { update: render, destroy() {} };
  }

  return { name: "folding", mount };
}
