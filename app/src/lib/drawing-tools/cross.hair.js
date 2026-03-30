export class CrosshairSync {
  constructor(priceScaleWidth, timeScaleHeight) {
    this.isSyncingCrosshair = false;
    this.crosshairMode = "normal";
    this.chart1 = null;
    this.chart2 = null;
    this.priceScaleWidth = priceScaleWidth;
    this.timeScaleHeight = timeScaleHeight;
    this.charts = [];
  }

  setTimeScaleVisibility(chart, visible) {
    chart.applyOptions({
      timeScale: { visible: visible },
      crosshair: {
        vertLine: { visible: false },
        horzLine: { visible: false },
      },
    });
  }

  drawFullCrosshair(param, chart, drawHorizontal, isBottom) {
    if (!param?.point) return;
    const container = chart.chartElement();
    if (!container) return;
    const canvas = container.querySelector(".custom-crosshair-canvas");
    if (!canvas || !canvas.getContext) return;
    this.resizeCanvas(container, canvas);
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const dashSize = 2.9 * dpr;
    ctx.strokeStyle = "#758696";
    ctx.lineWidth = 1;
    ctx.setLineDash([dashSize, dashSize]);
    const x = Math.round(param.point.x) + 0.5;
    const y = Math.round(param.point.y) + 0.5;
    ctx.beginPath();
    if (drawHorizontal) {
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width / dpr - this.priceScaleWidth, y);
    }
    const bottomMargin = isBottom ? this.timeScaleHeight : 0;
    ctx.moveTo(x - 0.9, 0);
    ctx.lineTo(x - 0.9, canvas.height / dpr - bottomMargin);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  sync(charts) {
    this.charts = charts;
    this.charts.forEach((chart) => {
      // Add to your sync method
      chart["isSyncingCrosshair"] = false;
      console.log("chart", this.charts);
      let CHART_BODY = chart.chart;
      CHART_BODY.chartElement().addEventListener("mousemove", (e) => {
        const rect = CHART_BODY.chartElement().getBoundingClientRect();
        const isOnPriceScale = e.clientX > rect.right - this.priceScaleWidth;
        const isOnTimeScale = e.clientY > rect.bottom - this.timeScaleHeight;
        if (isOnPriceScale || isOnTimeScale) {
          this.clearCrosshairCanvases();
        }
      });

      // Existing mouseleave for when cursor exits completely
      CHART_BODY.chartElement().addEventListener("mouseleave", () => {
        this.clearCrosshairCanvases();
      });

      // time scale settings
      if (!chart.config.showTimescale) {
        this.setTimeScaleVisibility(CHART_BODY, false);
      } else {
        this.setTimeScaleVisibility(CHART_BODY, true);
      }
      const container = CHART_BODY.chartElement();
      if (!container) return;
      let canvas = container.querySelector(".custom-crosshair-canvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.className = "custom-crosshair-canvas";
        canvas.style.position = "absolute";
        canvas.style.left = "0";
        canvas.style.top = "0";
        canvas.style.pointerEvents = "none";
        canvas.style.zIndex = "1";
        container.style.position = "relative";
        container.appendChild(canvas);
      }
      this.resizeCanvas(container, canvas);
    });

    for (let i = 0; i < this.charts.length; i++) {
      // -------------
      const C = this.charts[i].chart;
      for (let j = 0; j < this.charts.length; j++) {
        // link chart against all other charts
        const CL = this.charts[j].chart;
        if (C !== CL) {
          // not same chart
          // link it
          C.timeScale().subscribeVisibleLogicalRangeChange((range) => {
            if (range) CL.timeScale().setVisibleLogicalRange(range);
          });
          C.subscribeCrosshairMove((param) => {
            this.syncCrosshair(this.charts[j], C, param);
          });
        }
      }
      // --------------
    }
  }

  resizeCanvas(container, canvas) {
    const dpr = window.devicePixelRatio || 1;
    const width = container.clientWidth;
    const height = container.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  clearCrosshairCanvases() {
    // [this.chart1, this.chart2]
    this.charts.forEach((chart) => {
      let CHART_BODY = chart.chart;
      if (!CHART_BODY) return;
      const container = CHART_BODY.chartElement();
      if (!container) return;
      const canvas = container.querySelector(".custom-crosshair-canvas");
      if (canvas?.getContext) {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    });
  }

  syncCrosshair(targetChart, sourceChart, param) {
    const TC = targetChart.chart;
    if (targetChart.isSyncingCrosshair) return;
    targetChart.isSyncingCrosshair = true;
    requestAnimationFrame(() => {
      for (let j = 0; j < this.charts.length; j++) {
        let CHART_BODY = this.charts[j].chart;
        const isBottom = this.charts[j].config.showTimescale;
        if (!param.time) {
          if (TC == CHART_BODY) {
            this.drawFullCrosshair(param, CHART_BODY, false, isBottom);
          } else if (CHART_BODY == sourceChart) {
            this.drawFullCrosshair(param, CHART_BODY, true, isBottom);
          }
        } else {
          if (TC == CHART_BODY) {
            this.drawFullCrosshair(param, CHART_BODY, false, isBottom);
          } else if (CHART_BODY == sourceChart) {
            this.drawFullCrosshair(param, CHART_BODY, true, isBottom);
          }
        }
      }
    });

    if (!param || !param.time) {
      for (let i = 0; i < this.charts.length; i++) {
        this.charts[i].chart?.clearCrosshairPosition?.();
      }
      targetChart.isSyncingCrosshair = false;
      return;
    }
    targetChart.isSyncingCrosshair = false;
  }
}

//export CrosshairSync;