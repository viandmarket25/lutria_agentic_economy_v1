// Trendline Drawing Tool for Canvas with Floating HTML Picker

class Trendline {
  constructor(canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.isDrawing = false;
    this.trendlines = [];
    this.active = false;
    this.selected = null; // { lineIdx, point: 'start'|'end' }
    this.dragOffset = { x: 0, y: 0 };
    this._initPicker();
    this._bindEvents();
  }

  _initPicker() {
    // Create floating HTML picker (toolbar)
    this.picker = document.createElement("div");
    this.picker.style.position = "fixed";
    this.picker.style.top = "80px";
    this.picker.style.right = "40px";
    this.picker.style.background = "#222";
    this.picker.style.color = "#fff";
    this.picker.style.padding = "12px 18px";
    this.picker.style.borderRadius = "8px";
    this.picker.style.boxShadow = "0 2px 12px rgba(0,0,0,0.15)";
    this.picker.style.zIndex = 9999;
    this.picker.style.fontFamily = "inherit";
    this.picker.style.cursor = "pointer";
    this.picker.innerHTML = `<b>✏️ Trendline Tool</b>`;
    this.picker.onclick = () => {
      this.active = !this.active;
      this.picker.style.background = this.active ? "#EB4511" : "#222";
      this.canvas.style.pointerEvents = this.active ? "auto" : "none";
      this.canvas.style.cursor = this.active ? "crosshair" : "default";
    };
    document.body.appendChild(this.picker);

    // Modern floating mini-panel for settings
    this.settingsPanel = document.createElement("div");
    this.settingsPanel.style.position = "fixed";
    this.settingsPanel.style.display = "none";
    this.settingsPanel.style.background = "rgba(30,32,40,0.98)";
    this.settingsPanel.style.borderRadius = "14px";
    this.settingsPanel.style.boxShadow = "0 8px 32px rgba(0,0,0,0.18), 0 1.5px 6px rgba(0,0,0,0.10)";
    this.settingsPanel.style.padding = "14px 18px 10px 18px";
    this.settingsPanel.style.zIndex = 10001;
    this.settingsPanel.style.minWidth = "210px";
    this.settingsPanel.style.transition = "opacity 0.18s cubic-bezier(.4,0,.2,1)";
    this.settingsPanel.style.fontFamily = "'Inter', 'Segoe UI', Arial, sans-serif";
    this.settingsPanel.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <span style="font-weight:600;font-size:15px;letter-spacing:0.2px;">Trendline</span>
        <button id="trendline-close" style="background:none;border:none;color:#aaa;font-size:18px;cursor:pointer;line-height:1;">&times;</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <label style="font-size:13px;">Color <input type="color" id="trendline-color" style="margin-left:4px;width:28px;height:22px;border:none;background:none;"></label>
        <label style="font-size:13px;">Width <input type="range" id="trendline-thick" min="1" max="8" value="2" style="vertical-align:middle;width:60px;"></label>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <label style="font-size:13px;">Label <input type="text" id="trendline-label" maxlength="32" style="width:90px;font-size:13px;padding:2px 6px;border-radius:5px;border:1px solid #333;background:#23242a;color:#fff;"></label>
      </div>
    `;
    document.body.appendChild(this.settingsPanel);
    this.settingsPanel.querySelector('#trendline-close').onclick = () => {
      this.settingsPanel.style.display = 'none';
      this.selected = null;
      this._redraw();
    };
  }

  _showSettingsPanel() {
    if (!this.selected || this.selected.lineIdx == null) {
      this.settingsPanel.style.display = 'none';
      return;
    }
    const line = this.trendlines[this.selected.lineIdx];
    // Set values
    this.settingsPanel.querySelector('#trendline-color').value = line.color || '#EB4511';
    this.settingsPanel.querySelector('#trendline-thick').value = line.thickness || 2;
    this.settingsPanel.querySelector('#trendline-label').value = line.label || '';
    // Handlers
    this.settingsPanel.querySelector('#trendline-color').oninput = (e) => {
      line.color = e.target.value;
      this._redraw();
    };
    this.settingsPanel.querySelector('#trendline-thick').oninput = (e) => {
      line.thickness = parseInt(e.target.value) || 2;
      this._redraw();
    };
    this.settingsPanel.querySelector('#trendline-label').oninput = (e) => {
      line.label = e.target.value;
      this._redraw();
    };
    // Position panel at midpoint of trendline
    const mid = {
      x: (line.start.x + line.end.x) / 2,
      y: (line.start.y + line.end.y) / 2
    };
    const rect = this.canvas.getBoundingClientRect();
    this.settingsPanel.style.left = `${rect.left + mid.x - 110}px`;
    this.settingsPanel.style.top = `${rect.top + mid.y - 60}px`;
    this.settingsPanel.style.display = 'block';
  }

  _bindEvents() {
    let dragType = null; // 'start', 'end', or 'line'
    let dragLineIdx = null;
    let dragOffset = { x: 0, y: 0 };
    let pendingSecondPoint = false;

    this.canvas.addEventListener("mousedown", (e) => {
      if (!this.active) return;
      const { x, y } = this._getCanvasCoords(e);
      // If waiting for second point of a new trendline
      if (pendingSecondPoint) {
        this.trendlines[this.trendlines.length - 1].end = { x, y };
        pendingSecondPoint = false;
        this.isDrawing = false;
        this.selected = null;
        dragType = null;
        dragLineIdx = null;
        this._redraw();
        return;
      }
      // Check if near any endpoint
      const hit = this._findEndpoint(x, y);
      if (hit) {
        this.selected = hit;
        dragType = hit.point;
        dragLineIdx = hit.lineIdx;
        this.isDrawing = false;
        this.canvas.style.cursor = "pointer";
        // Show settings panel when selecting a line or endpoint
        const showSettings = () => setTimeout(() => this._showSettingsPanel(), 0);
        showSettings();
        return;
      }
      // Check if near a line (for moving the whole line)
      const lineHit = this._findLine(x, y);
      if (lineHit !== null) {
        this.selected = { lineIdx: lineHit, point: 'line' };
        dragType = 'line';
        dragLineIdx = lineHit;
        const line = this.trendlines[lineHit];
        dragOffset = { x: x - line.start.x, y: y - line.start.y };
        this.isDrawing = false;
        this.canvas.style.cursor = "move";
        // Show settings panel when selecting a line or endpoint
        const showSettings = () => setTimeout(() => this._showSettingsPanel(), 0);
        showSettings();
        return;
      }
      // Start new trendline (click, move, click style)
      this.trendlines.push({ start: { x, y }, end: { x, y } });
      this.selected = { lineIdx: this.trendlines.length - 1, point: "end" };
      dragType = null;
      dragLineIdx = null;
      this.isDrawing = true;
      pendingSecondPoint = true;
      this.canvas.style.cursor = "crosshair";
      this._redraw();
    });

    this.canvas.addEventListener("mousemove", (e) => {
      if (!this.active) return;
      const { x, y } = this._getCanvasCoords(e);
      // Change cursor if near endpoint or line
      const hit = this._findEndpoint(x, y);
      if (hit) {
        this.canvas.style.cursor = "pointer";
      } else if (this._findLine(x, y) !== null) {
        this.canvas.style.cursor = "move";
      } else if (this.isDrawing || pendingSecondPoint) {
        this.canvas.style.cursor = "crosshair";
      } else {
        this.canvas.style.cursor = "crosshair";
      }
      if (pendingSecondPoint && this.trendlines.length > 0) {
        // If waiting for second point, update the end of the last line
        this.trendlines[this.trendlines.length - 1].end = { x, y };
        this._redraw();
      } else if (this.selected && dragType && dragLineIdx !== null) {
        const line = this.trendlines[dragLineIdx];
        if (dragType === 'start' || dragType === 'end') {
          line[dragType] = { x, y };
        } else if (dragType === 'line') {
          // Move both points by mouse delta
          const dx = x - line.start.x - dragOffset.x;
          const dy = y - line.start.y - dragOffset.y;
          line.start.x += dx;
          line.start.y += dy;
          line.end.x += dx;
          line.end.y += dy;
        }
        this._redraw();
      }
    });

    this.canvas.addEventListener("mouseup", (e) => {
      if (!this.active) return;
      if (this.isDrawing && !pendingSecondPoint) {
        this.isDrawing = false;
        this.selected = null;
        dragType = null;
        dragLineIdx = null;
        this.canvas.style.cursor = "crosshair";
        this._redraw();
        return;
      }
      if (!pendingSecondPoint) {
        this.selected = null;
        dragType = null;
        dragLineIdx = null;
        this.canvas.style.cursor = "crosshair";
        this._redraw();
      }
    });

    // Delete selected trendline with Delete key
    window.addEventListener("keydown", (e) => {
      if (!this.active) return;
      if (e.key === "Delete" && this.selected && this.selected.lineIdx !== undefined) {
        this.trendlines.splice(this.selected.lineIdx, 1);
        this.selected = null;
        this._redraw();
      }
    });

    // Hide settings panel on canvas click if not selecting
    this.canvas.addEventListener("mousedown", (e) => {
      if (!this.active) return;
      const { x, y } = this._getCanvasCoords(e);
      if (!this._findEndpoint(x, y) && this._findLine(x, y) === null && !pendingSecondPoint) {
        this.settingsPanel.style.display = 'none';
      }
    });
  }

  _getCanvasCoords(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);
    return { x, y };
  }

  _findEndpoint(x, y) {
    const hitRadius = 8;
    for (let i = 0; i < this.trendlines.length; i++) {
      const line = this.trendlines[i];
      for (const point of ["start", "end"]) {
        const pt = line[point];
        if (Math.hypot(pt.x - x, pt.y - y) < hitRadius) {
          return { lineIdx: i, point };
        }
      }
    }
    return null;
  }

  _findLine(x, y) {
    // Returns lineIdx if near a line, else null
    const threshold = 6;
    for (let i = 0; i < this.trendlines.length; i++) {
      const { start, end } = this.trendlines[i];
      const dist = this._pointToSegmentDistance(x, y, start, end);
      if (dist < threshold) return i;
    }
    return null;
  }

  _pointToSegmentDistance(px, py, a, b) {
    // Helper for hit-testing line
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (dx === 0 && dy === 0) return Math.hypot(px - a.x, py - a.y);
    const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / (dx * dx + dy * dy)));
    const projX = a.x + t * dx;
    const projY = a.y + t * dy;
    return Math.hypot(px - projX, py - projY);
  }

  _redraw() {
    // Clear only the overlay canvas before drawing overlays
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.save();
    for (let i = 0; i < this.trendlines.length; i++) {
      const { start, end, color, thickness, label } = this.trendlines[i];
      this.ctx.setLineDash([4, 2]);
      this.ctx.strokeStyle = color || "#EB4511";
      this.ctx.lineWidth = thickness || 2;
      this.ctx.globalAlpha = 0.9;
      this.ctx.beginPath();
      this.ctx.moveTo(start.x, start.y);
      this.ctx.lineTo(end.x, end.y);
      this.ctx.stroke();
      // Draw endpoints for editing
      this.ctx.setLineDash([]);
      this.ctx.fillStyle = color || "#EB4511";
      this.ctx.globalAlpha = 1;
      for (const pt of [start, end]) {
        this.ctx.beginPath();
        this.ctx.arc(pt.x, pt.y, 5, 0, 2 * Math.PI);
        this.ctx.fill();
      }
      // Draw label if present
      if (label) {
        this.ctx.font = '13px Inter, Segoe UI, Arial, sans-serif';
        this.ctx.fillStyle = color || '#EB4511';
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'bottom';
        this.ctx.fillText(label, end.x + 8, end.y - 8);
      }
    }
    this.ctx.restore();
  }
}

// Usage example (in your chart setup code):
// const tool = new TrendlineTool(canvasElement, canvasElement.getContext("2d"));

export default Trendline;