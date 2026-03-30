// Rectangle Drawing Tool for Canvas with Floating Mini-Panel

class Rectangle {
  constructor(canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.rectangles = [];
    this.active = false;
    this.selected = null; // { rectIdx, corner: 'tl'|'tr'|'bl'|'br'|null }
    this.isDrawing = false;
    this.pendingSecondPoint = false;
    this._initPicker();
    this._initPanel();
    this._bindEvents();
  }

  _initPicker() {
    // Create floating Rectangle Tool picker button
    this.picker = document.createElement("div");
    this.picker.style.position = "fixed";
    this.picker.style.top = "120px";
    this.picker.style.right = "40px";
    this.picker.style.background = "#222";
    this.picker.style.color = "#fff";
    this.picker.style.padding = "12px 18px";
    this.picker.style.borderRadius = "8px";
    this.picker.style.boxShadow = "0 2px 12px rgba(0,0,0,0.15)";
    this.picker.style.zIndex = 9999;
    this.picker.style.fontFamily = "inherit";
    this.picker.style.cursor = "pointer";
    this.picker.innerHTML = `<b>▭ Rectangle Tool</b>`;
    this.picker.onclick = () => {
      this.active = !this.active;
      this.picker.style.background = this.active ? "#EB4511" : "#222";
      this.canvas.style.pointerEvents = this.active ? "auto" : "none";
      this.canvas.style.cursor = this.active ? "crosshair" : "default";
    };
    document.body.appendChild(this.picker);
  }

  _initPanel() {
    this.panel = document.createElement("div");
    this.panel.style.position = "fixed";
    this.panel.style.display = "none";
    this.panel.style.background = "rgba(30,32,40,0.98)";
    this.panel.style.borderRadius = "14px";
    this.panel.style.boxShadow = "0 8px 32px rgba(0,0,0,0.18), 0 1.5px 6px rgba(0,0,0,0.10)";
    this.panel.style.padding = "14px 18px 10px 18px";
    this.panel.style.zIndex = 10001;
    this.panel.style.minWidth = "210px";
    this.panel.style.transition = "opacity 0.18s cubic-bezier(.4,0,.2,1)";
    this.panel.style.fontFamily = "'Inter', 'Segoe UI', Arial, sans-serif";
    this.panel.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
        <span style="font-weight:600;font-size:15px;letter-spacing:0.2px;">Rectangle</span>
        <button id="rect-close" style="background:none;border:none;color:#aaa;font-size:18px;cursor:pointer;line-height:1;">&times;</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <label style="font-size:13px;">Border <input type="color" id="rect-color" style="margin-left:4px;width:28px;height:22px;border:none;background:none;"></label>
        <label style="font-size:13px;">Width <input type="range" id="rect-thick" min="1" max="8" value="2" style="vertical-align:middle;width:60px;"></label>
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <label style="font-size:13px;">Fill <input type="color" id="rect-fill" style="margin-left:4px;width:28px;height:22px;border:none;background:none;"></label>
        <label style="font-size:13px;">Opacity <input type="range" id="rect-opacity" min="0" max="1" step="0.05" value="0.15" style="vertical-align:middle;width:60px;"></label>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <label style="font-size:13px;">Label <input type="text" id="rect-label" maxlength="32" style="width:90px;font-size:13px;padding:2px 6px;border-radius:5px;border:1px solid #333;background:#23242a;color:#fff;"></label>
      </div>
    `;
    document.body.appendChild(this.panel);
    this.panel.querySelector('#rect-close').onclick = () => {
      this.panel.style.display = 'none';
      this.selected = null;
      this._redraw();
    };
  }

  _showPanel() {
    if (!this.selected || this.selected.rectIdx == null) {
      this.panel.style.display = 'none';
      return;
    }
    const rect = this.rectangles[this.selected.rectIdx];
    this.panel.querySelector('#rect-color').value = rect.color || '#EB4511';
    this.panel.querySelector('#rect-thick').value = rect.thickness || 2;
    this.panel.querySelector('#rect-fill').value = rect.fill || '#EB4511';
    this.panel.querySelector('#rect-opacity').value = rect.opacity || 0.15;
    this.panel.querySelector('#rect-label').value = rect.label || '';
    this.panel.querySelector('#rect-color').oninput = (e) => { rect.color = e.target.value; this._redraw(); };
    this.panel.querySelector('#rect-thick').oninput = (e) => { rect.thickness = parseInt(e.target.value)||2; this._redraw(); };
    this.panel.querySelector('#rect-fill').oninput = (e) => { rect.fill = e.target.value; this._redraw(); };
    this.panel.querySelector('#rect-opacity').oninput = (e) => { rect.opacity = parseFloat(e.target.value)||0.15; this._redraw(); };
    this.panel.querySelector('#rect-label').oninput = (e) => { rect.label = e.target.value; this._redraw(); };
    // Position at center of rectangle
    const mid = { x: (rect.x1 + rect.x2) / 2, y: (rect.y1 + rect.y2) / 2 };
    const cRect = this.canvas.getBoundingClientRect();
    this.panel.style.left = `${cRect.left + mid.x - 110}px`;
    this.panel.style.top = `${cRect.top + mid.y - 60}px`;
    this.panel.style.display = 'block';
  }

  _bindEvents() {
    let dragType = null; // 'move', 'corner'
    let dragRectIdx = null;
    let dragCorner = null;
    let offset = { x: 0, y: 0 };
    let pendingSecondPoint = false;

    this.canvas.addEventListener("mousedown", (e) => {
      if (!this.active) return;
      const { x, y } = this._getCanvasCoords(e);
      if (pendingSecondPoint) {
        const rect = this.rectangles[this.rectangles.length - 1];
        rect.x2 = x; rect.y2 = y;
        pendingSecondPoint = false;
        this.isDrawing = false;
        this.selected = { rectIdx: this.rectangles.length - 1, corner: null };
        this._showPanel();
        this._redraw();
        return;
      }
      // Check corners for resize
      const hit = this._findCorner(x, y);
      if (hit) {
        this.selected = hit;
        dragType = 'corner';
        dragRectIdx = hit.rectIdx;
        dragCorner = hit.corner;
        this._showPanel();
        return;
      }
      // Check if inside rectangle for move
      const inside = this._findRect(x, y);
      if (inside !== null) {
        this.selected = { rectIdx: inside, corner: null };
        dragType = 'move';
        dragRectIdx = inside;
        offset = { x: x - this.rectangles[inside].x1, y: y - this.rectangles[inside].y1 };
        this._showPanel();
        return;
      }
      // Start new rectangle
      this.rectangles.push({ x1: x, y1: y, x2: x, y2: y, color: '#EB4511', thickness: 2, fill: '#EB4511', opacity: 0.15, label: '' });
      this.selected = { rectIdx: this.rectangles.length - 1, corner: null };
      this.isDrawing = true;
      pendingSecondPoint = true;
      this._redraw();
    });

    this.canvas.addEventListener("mousemove", (e) => {
      if (!this.active) return;
      const { x, y } = this._getCanvasCoords(e);
      if (pendingSecondPoint && this.rectangles.length > 0) {
        const rect = this.rectangles[this.rectangles.length - 1];
        rect.x2 = x; rect.y2 = y;
        this._redraw();
      } else if (dragType === 'corner' && dragRectIdx !== null) {
        const rect = this.rectangles[dragRectIdx];
        rect[dragCorner[0]] = x;
        rect[dragCorner[1]] = y;
        this._showPanel();
        this._redraw();
      } else if (dragType === 'move' && dragRectIdx !== null) {
        const rect = this.rectangles[dragRectIdx];
        const w = rect.x2 - rect.x1, h = rect.y2 - rect.y1;
        rect.x1 = x - offset.x;
        rect.y1 = y - offset.y;
        rect.x2 = rect.x1 + w;
        rect.y2 = rect.y1 + h;
        this._showPanel();
        this._redraw();
      }
    });

    this.canvas.addEventListener("mouseup", (e) => {
      dragType = null;
      dragRectIdx = null;
      dragCorner = null;
    });

    window.addEventListener("keydown", (e) => {
      if (!this.active) return;
      if (e.key === "Delete" && this.selected && this.selected.rectIdx !== undefined) {
        this.rectangles.splice(this.selected.rectIdx, 1);
        this.selected = null;
        this.panel.style.display = 'none';
        this._redraw();
      }
    });
  }

  _getCanvasCoords(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);
    return { x, y };
  }

  _findCorner(x, y) {
    const hitRadius = 8;
    for (let i = 0; i < this.rectangles.length; i++) {
      const r = this.rectangles[i];
      const corners = [
        { corner: ['x1', 'y1'] },
        { corner: ['x2', 'y1'] },
        { corner: ['x1', 'y2'] },
        { corner: ['x2', 'y2'] },
      ];
      for (const c of corners) {
        const cx = r[c.corner[0]], cy = r[c.corner[1]];
        if (Math.hypot(cx - x, cy - y) < hitRadius) {
          return { rectIdx: i, corner: c.corner };
        }
      }
    }
    return null;
  }

  _findRect(x, y) {
    for (let i = 0; i < this.rectangles.length; i++) {
      const r = this.rectangles[i];
      const minX = Math.min(r.x1, r.x2), maxX = Math.max(r.x1, r.x2);
      const minY = Math.min(r.y1, r.y2), maxY = Math.max(r.y1, r.y2);
      if (x >= minX && x <= maxX && y >= minY && y <= maxY) return i;
    }
    return null;
  }

  _redraw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let i = 0; i < this.rectangles.length; i++) {
      const r = this.rectangles[i];
      const minX = Math.min(r.x1, r.x2), maxX = Math.max(r.x1, r.x2);
      const minY = Math.min(r.y1, r.y2), maxY = Math.max(r.y1, r.y2);
      // Fill
      this.ctx.globalAlpha = r.opacity || 0.15;
      this.ctx.fillStyle = r.fill || '#EB4511';
      this.ctx.fillRect(minX, minY, maxX - minX, maxY - minY);
      // Border
      this.ctx.globalAlpha = 1;
      this.ctx.lineWidth = r.thickness || 2;
      this.ctx.strokeStyle = r.color || '#EB4511';
      this.ctx.setLineDash([4, 2]);
      this.ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);
      // Corners
      this.ctx.setLineDash([]);
      this.ctx.fillStyle = r.color || '#EB4511';
      for (const [kx, ky] of [['x1','y1'],['x2','y1'],['x1','y2'],['x2','y2']]) {
        this.ctx.beginPath();
        this.ctx.arc(r[kx], r[ky], 5, 0, 2 * Math.PI);
        this.ctx.fill();
      }
      // Label
      if (r.label) {
        this.ctx.font = '13px Inter, Segoe UI, Arial, sans-serif';
        this.ctx.fillStyle = r.color || '#EB4511';
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'bottom';
        this.ctx.fillText(r.label, minX + 8, minY - 8);
      }
    }
  }
}

export default Rectangle;
