function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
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

function renderShareCardCanvas(payload) {
  const S = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d');

  const bgTop = payload.bgTop || '#1c1917';
  const bgBot = payload.bgBot || '#0c0a09';
  const accent = payload.accent || '#fbbf24';

  const bg = ctx.createLinearGradient(0, 0, S, S);
  bg.addColorStop(0, bgTop);
  bg.addColorStop(1, bgBot);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  // Subtle ambient glow.
  const glow = ctx.createRadialGradient(S * 0.25, S * 0.22, 40, S * 0.25, S * 0.22, 620);
  glow.addColorStop(0, accent + '2e');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, S, S);

  // Main card container.
  drawRoundRect(ctx, 76, 76, S - 152, S - 152, 48);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = accent + '55';
  ctx.stroke();

  // Header badge.
  ctx.fillStyle = accent + '28';
  drawRoundRect(ctx, 130, 136, 360, 58, 29);
  ctx.fill();
  ctx.strokeStyle = accent + '66';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.font = '700 24px ui-sans-serif, system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText((payload.badge || 'GOD CALCULATOR').toUpperCase(), 162, 166);

  // Subtitle / title.
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.font = '600 30px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText(payload.title || 'Result', 132, 268);

  // Primary display box.
  drawRoundRect(ctx, 130, 316, S - 260, 360, 32);
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (payload.fromText) {
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '600 36px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(payload.fromText, 174, 392);

    ctx.fillStyle = accent;
    ctx.font = '700 30px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('↓', 174, 452);
  }

  // Main result text scaled to fit card width.
  const mainText = String(payload.main || '0');
  let mainSize = payload.fromText ? 76 : 98;
  ctx.font = `800 ${mainSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  while (mainSize > 42 && ctx.measureText(mainText).width > S - 348) {
    mainSize -= 4;
    ctx.font = `800 ${mainSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillText(mainText, 174, payload.fromText ? 544 : 496);

  if (payload.sub) {
    ctx.fillStyle = accent;
    ctx.font = '600 28px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(payload.sub, 174, 624);
  }

  // Optional 2-column detail strip.
  const details = Array.isArray(payload.details) ? payload.details.slice(0, 3) : [];
  if (details.length) {
    const gap = 22;
    const totalW = S - 260;
    const boxW = (totalW - gap * (details.length - 1)) / details.length;
    details.forEach((d, idx) => {
      const bx = 130 + idx * (boxW + gap);
      drawRoundRect(ctx, bx, 720, boxW, 132, 24);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.font = '600 20px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(String(d.label || '').toUpperCase(), bx + 26, 762);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 34px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(String(d.value || ''), bx + 26, 810);
    });
  }

  // Footer brand line.
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = '600 22px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('GOD CALCULATOR', 132, 926);

  ctx.textAlign = 'right';
  ctx.fillStyle = accent + 'cc';
  ctx.fillText('calculator.karannegi.com', S - 132, 926);
  ctx.textAlign = 'left';

  return canvas;
}

function shareResultCard(payload, onDone) {
  const canvas = renderShareCardCanvas(payload);
  const fileName = `GOD-CALCULATOR-${(payload.slug || 'result').toLowerCase()}.png`;
  canvas.toBlob(async (blob) => {
    if (!blob) {
      if (onDone) onDone('Could not create card');
      return;
    }
    const file = typeof File === 'function' ? new File([blob], fileName, { type: 'image/png' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: payload.title || 'GOD CALCULATOR Result',
          files: [file]
        });
        if (onDone) onDone('Shared PNG card');
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    if (onDone) onDone('Saved PNG card');
  }, 'image/png');
}
