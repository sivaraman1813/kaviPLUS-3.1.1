(function () {
  let cropInput = null;
  let originalName = "cropped-image.png";
  let imgEl = null;

  let scale = 1;
  let posX = 0;
  let posY = 0;

  let dragStartX = 0;
  let dragStartY = 0;
  let startPosX = 0;
  let startPosY = 0;
  let dragging = false;

  let currentRatio = "free";
  let naturalW = 0;
  let naturalH = 0;

  let canvas = null;
  let ctx = null;

  const RATIOS = {
    free: null,
    "1:1": 1,
    "4:3": 4 / 3,
    "16:9": 16 / 9,
    "3:4": 3 / 4
  };

  document.addEventListener("change", function (e) {
    const input = e.target;

    if (
      input.type === "file" &&
      input.files &&
      input.files[0] &&
      input.files[0].type.startsWith("image/") &&
      !input.dataset.cropperProcessing
    ) {
      cropInput = input;
      originalName = input.files[0].name;
      openCropper(input.files[0]);
    }
  });

  function openCropper(file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      createPopup(e.target.result);
    };
    reader.readAsDataURL(file);
  }

  function createPopup(src) {
    removePopup();

    scale = 1;
    posX = 0;
    posY = 0;
    currentRatio = "free";
    dragging = false;

    injectStyles();

    const popup = document.createElement("div");
    popup.id = "imageCropperPopup";

    popup.innerHTML = `
      <div class="ic-box">

        <div class="ic-header">
          <div class="ic-header-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>
            </svg>
          </div>
          <div class="ic-header-text">
            <span class="ic-title">Crop image</span>
            <span class="ic-subtitle" id="icHintText">Drag to reposition &middot; scroll or slider to zoom</span>
          </div>
          <button type="button" class="ic-close-btn" id="cancelCrop" title="Close" aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="ic-ratio-bar" role="group" aria-label="Aspect ratio">
          <span class="ic-ratio-label">Ratio</span>
          <div class="ic-ratio-group">
            ${["free", "1:1", "4:3", "16:9", "3:4"].map(function (r) {
              return `
                <button type="button" class="ic-ratio-btn${r === "free" ? " active" : ""}" data-ratio="${r}" aria-pressed="${r === "free"}">
                  ${r === "free"
                    ? `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg> Free`
                    : r}
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div class="ic-canvas-wrap" id="cropArea">
          <canvas id="icCanvas"></canvas>
        </div>

        <div class="ic-zoom-wrap">
          <button type="button" class="ic-nudge" id="zoomOutBtn" aria-label="Zoom out">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </button>
          <input type="range" id="zoomRange" min="100" max="500" step="1" value="100" aria-label="Zoom level">
          <button type="button" class="ic-nudge" id="zoomInBtn" aria-label="Zoom in">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </button>
          <span id="zoomVal" class="ic-zoom-val" aria-live="polite">1.0&times;</span>
        </div>

        <div class="ic-footer">
          <span class="ic-dims" id="icDims"></span>
          <button type="button" class="ic-btn ic-btn-reset" id="cancelCropBtn">Reset</button>
          <button type="button" class="ic-btn ic-btn-save" id="saveCrop">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            Use image
          </button>
        </div>

      </div>
    `;

    document.body.appendChild(popup);

    canvas = document.getElementById("icCanvas");
    ctx = canvas.getContext("2d");

    imgEl = new Image();

    imgEl.onload = function () {
      naturalW = imgEl.naturalWidth;
      naturalH = imgEl.naturalHeight;

      const area = document.getElementById("cropArea");
      canvas.width = area.clientWidth;
      canvas.height = area.clientHeight;

      const dimsEl = document.getElementById("icDims");
      if (dimsEl) dimsEl.textContent = naturalW + " \xd7 " + naturalH + " px";

      resetImagePosition();
      renderCanvas();
    };

    imgEl.src = src;

    bindEvents();
  }

  function injectStyles() {
    if (document.getElementById("icStyles")) return;

    const style = document.createElement("style");
    style.id = "icStyles";

    style.textContent = `
      #imageCropperPopup {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.78);
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        box-sizing: border-box;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      .ic-box {
        width: 520px;
        max-width: 100%;
        background: #1a1a1a;
        border-radius: 18px;
        border: 0.5px solid rgba(255,255,255,0.12);
        overflow: hidden;
        box-shadow: 0 32px 80px rgba(0,0,0,0.6);
        display: flex;
        flex-direction: column;
      }

      /* ── Header ── */
      .ic-header {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 14px 18px;
        border-bottom: 0.5px solid rgba(255,255,255,0.08);
      }

      .ic-header-icon {
        width: 30px;
        height: 30px;
        background: rgba(59,130,246,0.18);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #3b82f6;
        flex-shrink: 0;
      }

      .ic-header-text {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .ic-title {
        font-size: 14px;
        font-weight: 600;
        color: #f0f0f0;
        line-height: 1.2;
      }

      .ic-subtitle {
        font-size: 11px;
        color: #777;
      }

      .ic-close-btn {
        width: 28px;
        height: 28px;
        border: 0.5px solid rgba(255,255,255,0.14);
        background: #242424;
        border-radius: 7px;
        color: #888;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: color 0.15s, background 0.15s;
      }

      .ic-close-btn:hover {
        color: #f0f0f0;
        background: #2e2e2e;
      }

      /* ── Ratio bar ── */
      .ic-ratio-bar {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 18px;
        border-bottom: 0.5px solid rgba(255,255,255,0.08);
      }

      .ic-ratio-label {
        font-size: 11px;
        font-weight: 500;
        color: #666;
        white-space: nowrap;
      }

      .ic-ratio-group {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }

      .ic-ratio-btn {
        border: 0.5px solid rgba(255,255,255,0.14);
        background: transparent;
        padding: 5px 11px;
        border-radius: 100px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 500;
        color: #888;
        font-family: inherit;
        display: flex;
        align-items: center;
        gap: 5px;
        transition: color 0.12s, border-color 0.12s, background 0.12s;
      }

      .ic-ratio-btn:hover {
        color: #f0f0f0;
        border-color: rgba(255,255,255,0.28);
      }

      .ic-ratio-btn.active {
        background: #3b82f6;
        color: #fff;
        border-color: #3b82f6;
      }

      /* ── Canvas ── */
      .ic-canvas-wrap {
        position: relative;
        width: 100%;
        height: 340px;
        background: #0a0a0a;
        overflow: hidden;
        cursor: grab;
        user-select: none;
      }

      .ic-canvas-wrap:active {
        cursor: grabbing;
      }

      #icCanvas {
        width: 100%;
        height: 100%;
        display: block;
        touch-action: none;
      }

      /* ── Zoom bar ── */
      .ic-zoom-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 11px 18px;
        border-top: 0.5px solid rgba(255,255,255,0.08);
        background: #1a1a1a;
      }

      .ic-nudge {
        width: 26px;
        height: 26px;
        border-radius: 7px;
        border: 0.5px solid rgba(255,255,255,0.14);
        background: #242424;
        color: #888;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: color 0.12s, background 0.12s;
      }

      .ic-nudge:hover {
        color: #f0f0f0;
        background: #2e2e2e;
      }

      #zoomRange {
        flex: 1;
        -webkit-appearance: none;
        appearance: none;
        height: 3px;
        border-radius: 3px;
        background: rgba(255,255,255,0.14);
        outline: none;
        cursor: pointer;
      }

      #zoomRange::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #3b82f6;
        border: 2px solid #1a1a1a;
        cursor: pointer;
      }

      #zoomRange::-moz-range-thumb {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #3b82f6;
        border: 2px solid #1a1a1a;
        cursor: pointer;
        border: none;
      }

      .ic-zoom-val {
        font-size: 12px;
        font-weight: 500;
        color: #f0f0f0;
        font-variant-numeric: tabular-nums;
        min-width: 38px;
        text-align: right;
        flex-shrink: 0;
      }

      /* ── Footer ── */
      .ic-footer {
        display: flex;
        align-items: center;
        padding: 12px 18px;
        border-top: 0.5px solid rgba(255,255,255,0.08);
        gap: 8px;
      }

      .ic-dims {
        flex: 1;
        font-size: 11px;
        color: #555;
        font-variant-numeric: tabular-nums;
      }

      .ic-btn {
        border: none;
        border-radius: 8px;
        padding: 8px 16px;
        cursor: pointer;
        font-size: 13px;
        font-weight: 500;
        font-family: inherit;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: background 0.12s, color 0.12s;
      }

      .ic-btn-reset {
        background: transparent;
        border: 0.5px solid rgba(255,255,255,0.14);
        color: #888;
      }

      .ic-btn-reset:hover {
        color: #f0f0f0;
        background: #2a2a2a;
      }

      .ic-btn-save {
        background: #3b82f6;
        color: #fff;
      }

      .ic-btn-save:hover {
        background: #2563eb;
      }
    `;

    document.head.appendChild(style);
  }

  function getCropRect(cw, ch) {
    const ratio = RATIOS[currentRatio];

    let cropW;
    let cropH;

    if (ratio === null) {
      cropW = cw * 0.9;
      cropH = ch * 0.9;
    } else if (ratio >= 1) {
      cropW = cw * 0.9;
      cropH = cropW / ratio;

      if (cropH > ch * 0.9) {
        cropH = ch * 0.9;
        cropW = cropH * ratio;
      }
    } else {
      cropH = ch * 0.9;
      cropW = cropH * ratio;

      if (cropW > cw * 0.9) {
        cropW = cw * 0.9;
        cropH = cropW / ratio;
      }
    }

    return {
      cropX: (cw - cropW) / 2,
      cropY: (ch - cropH) / 2,
      cropW: cropW,
      cropH: cropH
    };
  }

  function getDrawData() {
    const crop = getCropRect(canvas.width, canvas.height);

    const baseScale = Math.max(
      crop.cropW / naturalW,
      crop.cropH / naturalH
    );

    const drawW = naturalW * baseScale * scale;
    const drawH = naturalH * baseScale * scale;

    return {
      crop: crop,
      baseScale: baseScale,
      drawW: drawW,
      drawH: drawH
    };
  }

  function resetImagePosition() {
    const data = getDrawData();
    const crop = data.crop;

    posX = crop.cropX + (crop.cropW - data.drawW) / 2;
    posY = crop.cropY + (crop.cropH - data.drawH) / 2;
  }

  // FIX 3: limitImagePosition no longer called inside renderCanvas.
  // Call it from drag/zoom handlers before renderCanvas instead.
  function limitImagePosition() {
    const data = getDrawData();
    const crop = data.crop;

    const minX = crop.cropX + crop.cropW - data.drawW;
    const maxX = crop.cropX;

    const minY = crop.cropY + crop.cropH - data.drawH;
    const maxY = crop.cropY;

    if (data.drawW <= crop.cropW) {
      posX = crop.cropX + (crop.cropW - data.drawW) / 2;
    } else {
      posX = Math.min(maxX, Math.max(minX, posX));
    }

    if (data.drawH <= crop.cropH) {
      posY = crop.cropY + (crop.cropH - data.drawH) / 2;
    } else {
      posY = Math.min(maxY, Math.max(minY, posY));
    }
  }

  function renderCanvas() {
    if (!ctx || !imgEl) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const data = getDrawData();
    const crop = data.crop;

    // FIX 3: position is already clamped before this call — no mutation here
    ctx.clearRect(0, 0, cw, ch);

    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, cw, ch);

    // Draw image clipped to rounded crop frame
    ctx.save();
    ctx.beginPath();
    roundedRect(ctx, crop.cropX, crop.cropY, crop.cropW, crop.cropH, 4);
    ctx.clip();
    ctx.drawImage(imgEl, posX, posY, data.drawW, data.drawH);
    ctx.restore();

    // Dark overlay outside crop
    ctx.fillStyle = "rgba(0,0,0,0.62)";
    ctx.fillRect(0, 0, cw, crop.cropY);
    ctx.fillRect(0, crop.cropY + crop.cropH, cw, ch - crop.cropY - crop.cropH);
    ctx.fillRect(0, crop.cropY, crop.cropX, crop.cropH);
    ctx.fillRect(crop.cropX + crop.cropW, crop.cropY, cw - crop.cropX - crop.cropW, crop.cropH);

    // Crop border
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    roundedRect(ctx, crop.cropX, crop.cropY, crop.cropW, crop.cropH, 4);
    ctx.stroke();

    // Rule-of-thirds grid
    ctx.strokeStyle = "rgba(255,255,255,0.11)";
    ctx.lineWidth = 0.5;
    for (var i = 1; i < 3; i++) {
      var gx = crop.cropX + (crop.cropW / 3) * i;
      ctx.beginPath(); ctx.moveTo(gx, crop.cropY); ctx.lineTo(gx, crop.cropY + crop.cropH); ctx.stroke();
      var gy = crop.cropY + (crop.cropH / 3) * i;
      ctx.beginPath(); ctx.moveTo(crop.cropX, gy); ctx.lineTo(crop.cropX + crop.cropW, gy); ctx.stroke();
    }

    // Corner handles
    var hl = 14, ht = 2.5, hr = 4;
    var corners = [
      [crop.cropX,              crop.cropY,               1,  1],
      [crop.cropX + crop.cropW, crop.cropY,              -1,  1],
      [crop.cropX,              crop.cropY + crop.cropH,  1, -1],
      [crop.cropX + crop.cropW, crop.cropY + crop.cropH, -1, -1]
    ];
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = ht;
    ctx.lineCap = "round";
    for (var c = 0; c < corners.length; c++) {
      var cx = corners[c][0], cy = corners[c][1], dx = corners[c][2], dy = corners[c][3];
      ctx.beginPath(); ctx.moveTo(cx + dx * hr, cy); ctx.lineTo(cx + dx * hl, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + dy * hr); ctx.lineTo(cx, cy + dy * hl); ctx.stroke();
    }
    ctx.lineCap = "butt";
  }

  function roundedRect(ctx, x, y, w, h, r) {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // FIX 2: Output canvas now uses natural image resolution, not preview display pixels.
  function buildOutputCanvas() {
    const data = getDrawData();
    const crop = data.crop;

    // natural pixels per one crop-area pixel at current zoom
    const naturalPerCrop = 1 / (data.baseScale * scale);

    const output = document.createElement("canvas");
    output.width  = Math.round(crop.cropW * naturalPerCrop);
    output.height = Math.round(crop.cropH * naturalPerCrop);

    const octx = output.getContext("2d");

    // Map visible crop region back to source image coordinates
    const srcX = (crop.cropX - posX) / (data.baseScale * scale);
    const srcY = (crop.cropY - posY) / (data.baseScale * scale);
    const srcW = crop.cropW * naturalPerCrop;
    const srcH = crop.cropH * naturalPerCrop;

    octx.drawImage(imgEl, srcX, srcY, srcW, srcH, 0, 0, output.width, output.height);

    return output;
  }

  function saveImage() {
    if (!cropInput) return;

    const output = buildOutputCanvas();
    const oldFile = cropInput.files[0];

    const mimeType = oldFile && oldFile.type ? oldFile.type : "image/png";
    const fileName = oldFile && oldFile.name ? oldFile.name : originalName;

    // FIX 1: Capture reference before the async toBlob callback.
    const capturedInput = cropInput;

    output.toBlob(function (blob) {
      const editedFile = new File([blob], fileName, {
        type: mimeType,
        lastModified: Date.now()
      });

      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(editedFile);

      capturedInput.dataset.cropperProcessing = "true";
      capturedInput.files = dataTransfer.files;

      // FIX 1: Dispatch change so the host form knows the file was updated.
      capturedInput.dispatchEvent(new Event("change", { bubbles: true }));

      removePopup();

      setTimeout(function () {
        delete capturedInput.dataset.cropperProcessing;
      }, 300);

    }, mimeType);
  }

  // FIX 4: Named handler references so all four can be removed on cleanup.
  function onMouseUp() {
    dragging = false;
  }

  function onTouchEnd() {
    dragging = false;
  }

  function onMouseMove(e) {
    if (!dragging) return;

    posX = startPosX + (e.clientX - dragStartX);
    posY = startPosY + (e.clientY - dragStartY);

    // FIX 3: clamp before render
    limitImagePosition();
    renderCanvas();
  }

  function onTouchMove(e) {
    if (!dragging) return;

    e.preventDefault();

    posX = startPosX + (e.touches[0].clientX - dragStartX);
    posY = startPosY + (e.touches[0].clientY - dragStartY);

    // FIX 3: clamp before render
    limitImagePosition();
    renderCanvas();
  }

  function bindEvents() {
    const area = document.getElementById("cropArea");

    area.addEventListener("mousedown", function (e) {
      dragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      startPosX = posX;
      startPosY = posY;
    });

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);   // FIX 4

    area.addEventListener("touchstart", function (e) {
      dragging = true;
      dragStartX = e.touches[0].clientX;
      dragStartY = e.touches[0].clientY;
      startPosX = posX;
      startPosY = posY;
    }, { passive: true });

    document.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("touchend", onTouchEnd);  // FIX 4

    area.addEventListener("wheel", function (e) {
      e.preventDefault();

      const slider = document.getElementById("zoomRange");
      let value = parseInt(slider.value, 10);

      value = e.deltaY < 0 ? value + 10 : value - 10;
      value = Math.max(100, Math.min(500, value));

      slider.value = value;
      scale = value / 100;

      document.getElementById("zoomVal").textContent = scale.toFixed(1) + "\xd7";

      // FIX 3: clamp before render
      limitImagePosition();
      renderCanvas();
    }, { passive: false });

    document.getElementById("zoomRange").addEventListener("input", function () {
      scale = parseInt(this.value, 10) / 100;
      document.getElementById("zoomVal").textContent = scale.toFixed(1) + "\xd7";

      // FIX 3: clamp before render
      limitImagePosition();
      renderCanvas();
    });

    document.getElementById("zoomInBtn").addEventListener("click", function () {
      const slider = document.getElementById("zoomRange");
      let value = Math.min(500, parseInt(slider.value, 10) + 10);
      slider.value = value;
      scale = value / 100;
      document.getElementById("zoomVal").textContent = scale.toFixed(1) + "\xd7";
      limitImagePosition();
      renderCanvas();
    });

    document.getElementById("zoomOutBtn").addEventListener("click", function () {
      const slider = document.getElementById("zoomRange");
      let value = Math.max(100, parseInt(slider.value, 10) - 10);
      slider.value = value;
      scale = value / 100;
      document.getElementById("zoomVal").textContent = scale.toFixed(1) + "\xd7";
      limitImagePosition();
      renderCanvas();
    });

    document.querySelectorAll(".ic-ratio-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentRatio = btn.dataset.ratio;

        document.querySelectorAll(".ic-ratio-btn").forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });

        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        resetImagePosition();
        renderCanvas();
      });
    });

    // Reset button: restore zoom + position without closing
    document.getElementById("cancelCropBtn").addEventListener("click", function () {
      scale = 1;
      document.getElementById("zoomRange").value = 100;
      document.getElementById("zoomVal").textContent = "1.0\xd7";
      resetImagePosition();
      renderCanvas();
    });

    document.getElementById("cancelCrop").addEventListener("click", removePopup);
    document.getElementById("saveCrop").addEventListener("click", saveImage);
  }

  function removePopup() {
    const popup = document.getElementById("imageCropperPopup");
    if (popup) popup.remove();

    // FIX 4: remove all four document-level listeners
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup",   onMouseUp);
    document.removeEventListener("touchmove", onTouchMove);
    document.removeEventListener("touchend",  onTouchEnd);
  }
})();