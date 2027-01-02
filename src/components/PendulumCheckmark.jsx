import React, { useEffect, useRef } from 'react';

export default function PendulumCheckmark() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = 420;
    let dpr = Math.min(window.devicePixelRatio || 1, 3);

    let pivotX = 0;
    const pivotY = 0;
    let rodLength = 200;
    let discRadius = 86;
    let floorY = 380;

    let angle = 0.32;
    let angularVelocity = 0;
    const baseGravity = 10.5;
    const maxAngle = 1.18;

    let isDragging = false;
    let dragStartPointerX = 0;
    let dragStartPointerY = 0;
    let dragMoved = false;
    let lastDragAngle = 0;
    let lastDragTime = 0;
    let smoothedDragVel = 0;

    let rippleAlpha = 0;
    let rippleProgress = 0;
    let lastFrameTime = performance.now();
    let rafId = null;

    function resize() {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = 420;
      dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      pivotX = width * 0.5;
      discRadius = Math.max(66, Math.min(92, width * 0.14));
      rodLength = Math.max(discRadius * 1.9, 200);
      floorY = Math.min(height - 26, pivotY + rodLength + discRadius + 44);
    }

    function getDiscCenter(theta) {
      return {
        x: pivotX + Math.sin(theta) * rodLength,
        y: pivotY + Math.cos(theta) * rodLength,
      };
    }

    function getLocalLightDir(theta) {
      const wx = -0.56;
      const wy = -0.82;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);
      return {
        x: wx * cos - wy * sin,
        y: wx * sin + wy * cos,
      };
    }

    function isPointOnDisc(px, py) {
      const center = getDiscCenter(angle);
      const dx = px - center.x;
      const dy = py - center.y;
      return dx * dx + dy * dy <= (discRadius + 14) * (discRadius + 14);
    }

    const onPointerDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (isPointOnDisc(px, py)) {
        isDragging = true;
        dragMoved = false;
        dragStartPointerX = px;
        dragStartPointerY = py;
        lastDragAngle = angle;
        lastDragTime = performance.now();
        smoothedDragVel = 0;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = 'grabbing';
      }
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (isDragging) {
        if (Math.hypot(px - dragStartPointerX, py - dragStartPointerY) > 5) dragMoved = true;
        const rawAngle = Math.atan2(px - pivotX, Math.max(20, py - pivotY));
        const clampedAngle = Math.max(-maxAngle, Math.min(maxAngle, rawAngle));
        const now = performance.now();
        const dt = Math.max(0.004, (now - lastDragTime) / 1000);
        const instantVel = (clampedAngle - lastDragAngle) / dt;
        smoothedDragVel = smoothedDragVel * 0.65 + instantVel * 0.35;
        angle = clampedAngle;
        angularVelocity = 0;
        lastDragAngle = clampedAngle;
        lastDragTime = now;
      } else {
        canvas.style.cursor = isPointOnDisc(px, py) ? 'grab' : 'default';
      }
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
      if (!dragMoved) {
        const center = getDiscCenter(angle);
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const dir = px < center.x ? 1 : -1;
        angularVelocity = Math.max(-4.5, Math.min(4.5, angularVelocity + dir * 1.45));
        rippleAlpha = 0.65;
        rippleProgress = 0;
      } else {
        angularVelocity = Math.max(-4.5, Math.min(4.5, smoothedDragVel * 0.55));
      }
      canvas.style.cursor = 'grab';
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('resize', resize);

    function drawFloorShadow(discCenter) {
      const bottomEdgeY = discCenter.y + discRadius;
      const heightAboveFloor = Math.max(0, floorY - bottomEdgeY);
      const normHeight = Math.min(heightAboveFloor / (discRadius * 1.4), 1);
      const rx = discRadius * (0.96 + normHeight * 0.52);
      const ry = discRadius * (0.14 + normHeight * 0.08);
      const coreOpacity = (0.24 - normHeight * 0.13) * (1 - Math.abs(Math.sin(angle)) * 0.12);

      ctx.save();
      ctx.translate(discCenter.x, floorY);
      ctx.scale(1, ry / rx);
      const outerGrad = ctx.createRadialGradient(0, 0, rx * 0.05, 0, 0, rx * 1.25);
      outerGrad.addColorStop(0, `rgba(15, 23, 42, ${(coreOpacity * 0.72).toFixed(3)})`);
      outerGrad.addColorStop(0.45, `rgba(22, 101, 52, ${(coreOpacity * 0.2).toFixed(3)})`);
      outerGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = outerGrad;
      ctx.beginPath();
      ctx.arc(0, 0, rx * 1.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawCeilingPivot() {
      ctx.save();
      const capW = Math.max(28, discRadius * 0.34);
      const capH = 10;
      const capGrad = ctx.createLinearGradient(pivotX - capW / 2, 0, pivotX + capW / 2, 0);
      capGrad.addColorStop(0, '#64748b');
      capGrad.addColorStop(0.28, '#e2e8f0');
      capGrad.addColorStop(0.48, '#ffffff');
      capGrad.addColorStop(0.75, '#94a3b8');
      capGrad.addColorStop(1, '#475569');
      ctx.fillStyle = capGrad;
      ctx.beginPath();
      ctx.moveTo(pivotX - capW / 2, 0);
      ctx.lineTo(pivotX + capW / 2, 0);
      ctx.quadraticCurveTo(pivotX + capW / 2, capH, pivotX + capW * 0.34, capH);
      ctx.lineTo(pivotX - capW * 0.34, capH);
      ctx.quadraticCurveTo(pivotX - capW / 2, capH, pivotX - capW / 2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawTopRodAndCollar(rodEndY, ringCenterY, ringRx, ringRy) {
      const rodHalfW = Math.max(2.2, discRadius * 0.025);
      const rodGrad = ctx.createLinearGradient(-rodHalfW, 0, rodHalfW, 0);
      rodGrad.addColorStop(0, '#64748b');
      rodGrad.addColorStop(0.22, '#cbd5e1');
      rodGrad.addColorStop(0.45, '#ffffff');
      rodGrad.addColorStop(0.68, '#94a3b8');
      rodGrad.addColorStop(1, '#334155');
      ctx.fillStyle = rodGrad;
      ctx.fillRect(-rodHalfW, 0, rodHalfW * 2, rodEndY);

      ctx.save();
      ctx.lineWidth = Math.max(4.5, discRadius * 0.056);
      ctx.strokeStyle = '#64748b';
      ctx.beginPath();
      ctx.ellipse(0, ringCenterY, ringRx, ringRy, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const collarR = Math.max(6, discRadius * 0.068);
      const collarGrad = ctx.createRadialGradient(-collarR * 0.35, rodEndY - collarR * 0.35, collarR * 0.1, 0, rodEndY, collarR);
      collarGrad.addColorStop(0, '#ffffff');
      collarGrad.addColorStop(0.32, '#e2e8f0');
      collarGrad.addColorStop(0.72, '#64748b');
      collarGrad.addColorStop(1, '#334155');
      ctx.fillStyle = collarGrad;
      ctx.beginPath();
      ctx.arc(0, rodEndY, collarR, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawEmeraldMedallion(discCenterY, theta) {
      const R = discRadius;
      const light = getLocalLightDir(theta);
      ctx.save();
      ctx.translate(0, discCenterY);

      if (rippleAlpha > 0.01) {
        const rr = R * (0.98 + rippleProgress * 0.32);
        ctx.strokeStyle = `rgba(34, 197, 94, ${rippleAlpha.toFixed(3)})`;
        ctx.lineWidth = 4 * (1 - rippleProgress);
        ctx.beginPath();
        ctx.arc(0, 0, rr, 0, Math.PI * 2);
        ctx.stroke();
      }

      const outerRimGrad = ctx.createLinearGradient(light.x * R, light.y * R, -light.x * R, -light.y * R);
      outerRimGrad.addColorStop(0, '#bbf7d0');
      outerRimGrad.addColorStop(0.18, '#4ade80');
      outerRimGrad.addColorStop(0.45, '#16a34a');
      outerRimGrad.addColorStop(0.78, '#15803d');
      outerRimGrad.addColorStop(1, '#052e16');
      ctx.fillStyle = outerRimGrad;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fill();

      const faceR = R * 0.915;
      const lx = light.x * faceR * 0.42;
      const ly = light.y * faceR * 0.42;
      const faceGrad = ctx.createRadialGradient(lx, ly, faceR * 0.06, 0, 0, faceR * 1.05);
      faceGrad.addColorStop(0, '#86efac');
      faceGrad.addColorStop(0.24, '#4ade80');
      faceGrad.addColorStop(0.55, '#16a34a');
      faceGrad.addColorStop(0.84, '#15803d');
      faceGrad.addColorStop(1, '#0f5e2c');
      ctx.fillStyle = faceGrad;
      ctx.beginPath();
      ctx.arc(0, 0, faceR, 0, Math.PI * 2);
      ctx.fill();

      const holeY = -R * 0.76;
      const holeR = R * 0.105;
      ctx.fillStyle = '#072f18';
      ctx.beginPath();
      ctx.arc(0, holeY, holeR, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(0, R * 0.075);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = R * 0.21;
      ctx.strokeStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-R * 0.36, R * 0.03);
      ctx.lineTo(-R * 0.1, R * 0.29);
      ctx.lineTo(R * 0.39, -R * 0.26);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    function drawFrontJumpRing(ringCenterY, ringRx, ringRy) {
      const strokeW = Math.max(4.6, discRadius * 0.056);
      ctx.save();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = strokeW;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.ellipse(0, ringCenterY, ringRx, ringRy, 0, -Math.PI * 0.56, Math.PI * 0.54);
      ctx.stroke();
      ctx.restore();
    }

    function frame(now) {
      const rawDt = (now - lastFrameTime) / 1000;
      lastFrameTime = now;
      const dt = Math.min(rawDt, 0.045);

      if (!isDragging) {
        const subSteps = 4;
        const subDt = dt / subSteps;
        for (let i = 0; i < subSteps; i++) {
          const accel = -baseGravity * Math.sin(angle);
          angularVelocity += accel * subDt;
          angularVelocity *= Math.exp(-0.12 * subDt);
          angle += angularVelocity * subDt;
          const energy = Math.abs(angle) + Math.abs(angularVelocity) * 0.32;
          if (energy < 0.28) {
            angularVelocity += (angularVelocity >= 0 ? 1 : -1) * (0.28 - energy) * 0.9 * subDt;
          }
        }
      }

      if (rippleAlpha > 0) {
        rippleProgress += dt * 1.9;
        rippleAlpha = Math.max(0, 0.65 * (1 - rippleProgress));
      }

      ctx.clearRect(0, 0, width, height);
      drawFloorShadow(getDiscCenter(angle));

      const holeYFromPivot = rodLength - discRadius * 0.76;
      const ringRx = discRadius * 0.115;
      const ringRy = discRadius * 0.165;
      const ringCenterY = holeYFromPivot - ringRy * 0.65;
      const rodEndY = ringCenterY - ringRy * 0.92;

      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(-angle);
      drawTopRodAndCollar(rodEndY, ringCenterY, ringRx, ringRy);
      drawEmeraldMedallion(rodLength, angle);
      drawFrontJumpRing(ringCenterY, ringRx, ringRy);
      ctx.restore();

      drawCeilingPivot();
      rafId = requestAnimationFrame(frame);
    }

    resize();
    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center justify-center">
      <canvas ref={canvasRef} className="block w-full touch-none" />
      <p className="text-xs font-medium text-[#718078] -mt-2">
        Order Dispatched • Drag &amp; release to swing
      </p>
    </div>
  );
}
