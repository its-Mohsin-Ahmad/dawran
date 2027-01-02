import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PendulumCheckmark from './PendulumCheckmark';

const T_LOWER_END = 2.4;
const T_RETRACT_END = 3.4;
const T_DRIVE_END = 6.5;
const TOTAL_DURATION = 6.9;
const WHEEL_RADIUS = 72;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeInCubic(t) {
  return t * t * t;
}

export default function OrderDeliveryAnimation({ name, orderNumber, payment }) {
  const truckMasterRef = useRef(null);
  const truckBodyRef = useRef(null);
  const containerGroupRef = useRef(null);
  const craneGroupRef = useRef(null);
  const frontWheelSpinRef = useRef(null);
  const rearWheelSpinRef = useRef(null);
  const exhaustPuffsRef = useRef(null);

  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setFinished(false);
    let elapsed = 0;
    let lastTime = null;
    let rafId = null;

    const updateScene = (t) => {
      let containerY = -140;
      let craneY = -140;
      let bodyBounceY = 0;
      let truckX = 0;
      let exhaustOpacity = 0;

      if (t <= T_LOWER_END) {
        const p = Math.min(1, t / T_LOWER_END);
        const eased = easeInOutCubic(p);
        containerY = -140 * (1 - eased);
        craneY = containerY;
        if (p > 0.88) {
          const bp = (p - 0.88) / 0.12;
          bodyBounceY = Math.sin(bp * Math.PI) * 5.5;
          containerY += bodyBounceY;
        }
      } else if (t <= T_RETRACT_END) {
        const p = (t - T_LOWER_END) / (T_RETRACT_END - T_LOWER_END);
        const settle = Math.exp(-p * 6) * Math.sin(p * Math.PI * 3) * 4;
        bodyBounceY = settle;
        containerY = settle;
        craneY = -easeInCubic(p) * 520;
      } else {
        const p = Math.min(1, (t - T_RETRACT_END) / (T_DRIVE_END - T_RETRACT_END));
        craneY = -540;
        containerY = 0;
        bodyBounceY = Math.sin(p * Math.PI * 10) * 1.2 * Math.min(1, p * 4);
        truckX = easeInCubic(p) * 2400;
        exhaustOpacity = p < 0.35 ? Math.sin((p / 0.35) * Math.PI) * 0.85 : 0;
      }

      truckMasterRef.current?.setAttribute('transform', `translate(${truckX.toFixed(2)}, 0)`);
      truckBodyRef.current?.setAttribute('transform', `translate(0, ${bodyBounceY.toFixed(2)})`);
      containerGroupRef.current?.setAttribute('transform', `translate(0, ${containerY.toFixed(2)})`);
      craneGroupRef.current?.setAttribute('transform', `translate(0, ${craneY.toFixed(2)})`);
      exhaustPuffsRef.current?.setAttribute('opacity', exhaustOpacity.toFixed(2));

      const wheelAngleDeg = (truckX / WHEEL_RADIUS) * (180 / Math.PI);
      frontWheelSpinRef.current?.setAttribute('transform', `rotate(${wheelAngleDeg.toFixed(2)})`);
      rearWheelSpinRef.current?.setAttribute('transform', `rotate(${wheelAngleDeg.toFixed(2)})`);
    };

    const tick = (now) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      if (elapsed >= TOTAL_DURATION) {
        elapsed = TOTAL_DURATION;
        updateScene(elapsed);
        setFinished(true);
        return;
      }

      updateScene(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    updateScene(0);
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center overflow-hidden px-4 py-8">
      {!finished ? (
        <div className="w-full max-w-[1500px] flex items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 1600 900"
          className="w-full h-auto max-h-[75vh] block select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="groundStripGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" stopOpacity="0.00" />
              <stop offset="38%" stopColor="#0f172a" stopOpacity="0.16" />
              <stop offset="52%" stopColor="#0f172a" stopOpacity="0.24" />
              <stop offset="72%" stopColor="#0f172a" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.00" />
            </linearGradient>
            <radialGradient id="tireShadowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#020617" stopOpacity="0.64" />
              <stop offset="50%" stopColor="#0f172a" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.00" />
            </radialGradient>
            <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6.5" />
            </filter>

            <linearGradient id="cabBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fcfdfd" />
              <stop offset="18%" stopColor="#f7f9fb" />
              <stop offset="50%" stopColor="#f0f3f6" />
              <stop offset="80%" stopColor="#e7ecf0" />
              <stop offset="100%" stopColor="#d9dfe6" />
            </linearGradient>
            <linearGradient id="cabRoofHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e8edf2" />
              <stop offset="30%" stopColor="#ffffff" />
              <stop offset="85%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="bumperWhiteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="58%" stopColor="#eef2f5" />
              <stop offset="100%" stopColor="#d4dce3" />
            </linearGradient>

            <linearGradient id="windowGlassGrad" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#3c434a" stopOpacity="0.96" />
              <stop offset="48%" stopColor="#4e565e" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#22262b" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="glassReflection" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
            </linearGradient>

            <linearGradient id="frameRailGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3c4148" />
              <stop offset="14%" stopColor="#21252a" />
              <stop offset="50%" stopColor="#15181c" />
              <stop offset="86%" stopColor="#101215" />
              <stop offset="100%" stopColor="#2c3138" />
            </linearGradient>
            <linearGradient id="darkSteelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#333840" />
              <stop offset="50%" stopColor="#1a1d21" />
              <stop offset="100%" stopColor="#0f1114" />
            </linearGradient>

            <linearGradient id="aluTankGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a7afb6" />
              <stop offset="14%" stopColor="#dde2e7" />
              <stop offset="32%" stopColor="#c3cbd2" />
              <stop offset="54%" stopColor="#a5adb5" />
              <stop offset="78%" stopColor="#8b949d" />
              <stop offset="94%" stopColor="#a8b0b8" />
              <stop offset="100%" stopColor="#697179" />
            </linearGradient>
            <linearGradient id="aluSheenOverlay" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
              <stop offset="14%" stopColor="#ffffff" stopOpacity="0.24" />
              <stop offset="36%" stopColor="#000000" stopOpacity="0.06" />
              <stop offset="54%" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="76%" stopColor="#000000" stopOpacity="0.08" />
              <stop offset="92%" stopColor="#ffffff" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient id="filterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="38%" stopColor="#f8fafc" />
              <stop offset="75%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>

            <linearGradient id="headlightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="38%" stopColor="#d5dce3" />
              <stop offset="74%" stopColor="#9ca6b0" />
              <stop offset="100%" stopColor="#eef2f6" />
            </linearGradient>
            <linearGradient id="amberLampGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="45%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            <radialGradient id="tireRubberGrad" cx="48%" cy="44%" r="54%">
              <stop offset="58%" stopColor="#111316" />
              <stop offset="72%" stopColor="#22252b" />
              <stop offset="86%" stopColor="#17191d" />
              <stop offset="96%" stopColor="#262a30" />
              <stop offset="100%" stopColor="#0d0f11" />
            </radialGradient>
            <radialGradient id="silverRimGrad" cx="44%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#e2e6ea" />
              <stop offset="38%" stopColor="#cbd1d7" />
              <stop offset="70%" stopColor="#a2aab2" />
              <stop offset="88%" stopColor="#c6ccd2" />
              <stop offset="100%" stopColor="#7c848c" />
            </radialGradient>
            <radialGradient id="rimDishInner" cx="55%" cy="58%" r="52%">
              <stop offset="0%" stopColor="#b9c0c7" />
              <stop offset="65%" stopColor="#9299a1" />
              <stop offset="100%" stopColor="#697078" />
            </radialGradient>
            <radialGradient id="hubCapGrad" cx="40%" cy="36%" r="65%">
              <stop offset="0%" stopColor="#4b525a" />
              <stop offset="55%" stopColor="#262a30" />
              <stop offset="100%" stopColor="#141619" />
            </radialGradient>

            <pattern id="snorkelRibs" width="10" height="8" patternUnits="userSpaceOnUse">
              <rect width="10" height="8" fill="#181b1f" />
              <rect y="0" width="10" height="2.2" fill="#0d0f11" />
              <rect y="2.2" width="10" height="1.2" fill="#2c3138" />
            </pattern>

            <pattern id="containerCorrugation" width="28" height="250" patternUnits="userSpaceOnUse">
              <rect width="28" height="250" fill="#16181b" />
              <rect x="0" y="0" width="10" height="250" fill="#111316" />
              <rect x="10" y="0" width="3" height="250" fill="#2a2d32" />
              <rect x="13" y="0" width="12" height="250" fill="#1e2024" />
              <rect x="25" y="0" width="3" height="250" fill="#0c0d0f" />
            </pattern>

            <linearGradient id="containerSheen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.09" />
              <stop offset="12%" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="55%" stopColor="#000000" stopOpacity="0.08" />
              <stop offset="88%" stopColor="#000000" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.34" />
            </linearGradient>

            <pattern id="hazardStripes" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <rect width="16" height="16" fill="#f59e0b" />
              <rect x="0" y="0" width="7" height="16" fill="#111316" />
            </pattern>

            <clipPath id="containerInnerClip">
              <rect x="134" y="381" width="974" height="218" />
            </clipPath>

            <clipPath id="winClip">
              <path d="M 1212 396 L 1350 396 Q 1363 396 1367 411 L 1384 491 Q 1385 505 1370 510 L 1222 534 Q 1209 535 1209 521 L 1207 408 Q 1207 396 1212 396 Z" />
            </clipPath>
          </defs>

          <rect width="1600" height="900" fill="#ffffff" />

          <g ref={truckMasterRef} transform="translate(0, 0)">
            <g>
              <rect x="75" y="756" width="1410" height="28" rx="14" fill="url(#groundStripGrad)" filter="url(#softBlur)" />
              <ellipse cx="430" cy="770" rx="112" ry="12" fill="url(#tireShadowGrad)" />
              <ellipse cx="1220" cy="770" rx="108" ry="12" fill="url(#tireShadowGrad)" />
            </g>

            <g ref={exhaustPuffsRef} opacity="0">
              <circle cx="940" cy="690" r="9" fill="#94a3b8" opacity="0.25" />
              <circle cx="915" cy="686" r="14" fill="#cbd5e1" opacity="0.18" />
            </g>

            <g ref={truckBodyRef} transform="translate(0, 0)">
              <g>
                <g transform="translate(212, 665)">
                  <rect x="-78" y="-14" width="156" height="28" rx="9" fill="#1b1e22" />
                  <rect x="-78" y="-7" width="156" height="5" fill="#2e333a" />
                  <rect x="-78" y="3" width="156" height="4" fill="#111316" />
                  <rect x="-82" y="12" width="164" height="5" rx="2" fill="#25292f" />
                  <rect x="-26" y="16" width="52" height="10" rx="2" fill="#1a1d21" />
                  <rect x="-64" y="-32" width="6" height="48" fill="#171a1e" />
                  <rect x="58" y="-32" width="6" height="48" fill="#171a1e" />
                </g>

                <circle cx="445" cy="700" r="71" fill="#101215" />
                <circle cx="1208" cy="700" r="71" fill="#101215" />

                <line x1="742" y1="673" x2="508" y2="699" stroke="#181b1f" strokeWidth="14" strokeLinecap="round" />
                <line x1="742" y1="669" x2="508" y2="695" stroke="#353b42" strokeWidth="2.5" strokeLinecap="round" />

                <g strokeLinecap="round">
                  <path d="M 332 647 Q 430 693 534 649" fill="none" stroke="#1a1d21" strokeWidth="11" />
                  <path d="M 352 657 Q 430 697 516 659" fill="none" stroke="#25292f" strokeWidth="8" />
                  <path d="M 374 667 Q 430 699 494 668" fill="none" stroke="#17191d" strokeWidth="7" />
                  <rect x="318" y="627" width="22" height="32" rx="3" fill="#1f2328" />
                  <rect x="524" y="627" width="24" height="32" rx="3" fill="#1f2328" />
                  <rect x="424" y="629" width="12" height="30" rx="2" fill="#2c3138" />
                  <line x1="482" y1="629" x2="462" y2="679" stroke="#2c3138" strokeWidth="8" />
                </g>

                <g>
                  <path d="M 1138 657 Q 1220 693 1296 657" fill="none" stroke="#181b1f" strokeWidth="9" />
                  <rect x="1128" y="639" width="18" height="26" rx="2" fill="#1f2328" />
                </g>
              </g>

              <g>
                <path d="M 60 625 L 104 625 L 104 683 L 62 687 L 62 669 L 84 667 L 84 643 L 60 643 Z" fill="url(#darkSteelGrad)" />
                <rect x="102" y="631" width="12" height="24" rx="2" fill="#991b1b" />
                <rect x="104" y="635" width="8" height="8" rx="1" fill="#ef4444" />

                <rect x="82" y="617" width="1095" height="36" rx="2" fill="url(#frameRailGrad)" />
                <rect x="82" y="617" width="1095" height="4.5" fill="#464c54" />
                <rect x="82" y="648" width="1095" height="5" fill="#101215" />

                <path d="M 110 636 L 725 636" fill="none" stroke="#2c3138" strokeWidth="2.2" />
                <rect x="296" y="614" width="22" height="44" rx="2" fill="#181b1f" />
                <rect x="572" y="614" width="24" height="44" rx="2" fill="#181b1f" />
              </g>

              <g>
                <path d="M 922 679 L 1018 679 L 1045 671 L 1085 671" fill="none" stroke="#9aa3ac" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 922 676 L 1018 676 L 1045 668 L 1085 668" fill="none" stroke="#dde2e7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                <rect x="752" y="689" width="166" height="16" rx="3" fill="#464d55" />
                <rect x="752" y="689" width="166" height="4" fill="#6b7280" />

                <g>
                  <rect x="726" y="623" width="196" height="72" rx="16" fill="url(#aluTankGrad)" />
                  <rect x="726" y="623" width="196" height="72" rx="16" fill="url(#aluSheenOverlay)" />
                  <line x1="744" y1="625" x2="744" y2="693" stroke="#687079" strokeWidth="1.5" />
                  <line x1="904" y1="625" x2="904" y2="693" stroke="#687079" strokeWidth="1.5" />
                  <rect x="814" y="614" width="24" height="11" rx="3" fill="#20242a" />
                  <rect x="818" y="611" width="16" height="4" rx="1.5" fill="#3a4048" />
                  <rect x="774" y="622" width="11" height="74" rx="1.5" fill="#1b1e23" />
                  <rect x="863" y="622" width="11" height="74" rx="1.5" fill="#1b1e23" />
                </g>

                <g transform="translate(946, 639)">
                  <rect x="-10" y="-8" width="20" height="8" rx="2" fill="#2c3138" />
                  <rect x="-10" y="0" width="20" height="32" rx="4" fill="url(#filterGrad)" />
                  <rect x="-10" y="28" width="20" height="6" rx="2" fill="#94a3b8" />
                  <line x1="-10" y1="-4" x2="-24" y2="-4" stroke="#64748b" strokeWidth="3" />
                </g>

                <g transform="translate(1070, 651)">
                  <rect x="-42" y="-26" width="84" height="52" rx="22" fill="#16191d" />
                  <circle cx="0" cy="0" r="24" fill="#20242a" stroke="#363c44" strokeWidth="2" />
                  <circle cx="0" cy="0" r="14" fill="#121417" />
                  <circle cx="0" cy="0" r="4" fill="#4b525c" />
                </g>

                <g>
                  <path
                    d="M 1138 384 L 1138 555 Q 1138 593 1110 617 L 1076 641"
                    fill="none"
                    stroke="url(#snorkelRibs)"
                    strokeWidth="24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M 1126 386 Q 1138 370 1150 386 L 1150 416 L 1126 416 Z" fill="#171a1e" />
                </g>
              </g>

              <g>
                <path d="M 1222 352 L 1280 352 L 1276 346 L 1228 346 Z" fill="#eef2f6" stroke="#cbd5e1" strokeWidth="1" />
                <path
                  d="M 1150 386 Q 1150 354 1192 352 L 1344 354 Q 1384 358 1396 396 L 1424 536 Q 1430 568 1428 606 L 1426 640 L 1300 640 Q 1296 592 1220 592 Q 1168 592 1150 630 Z"
                  fill="url(#cabBodyGrad)"
                  stroke="#d0d7de"
                  strokeWidth="1.2"
                />
                <path
                  d="M 1166 364 Q 1188 354 1230 354 L 1346 356 Q 1372 358 1386 376"
                  fill="none"
                  stroke="url(#cabRoofHighlight)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 1204 388 L 1356 388 Q 1372 388 1376 406 L 1394 494 Q 1396 512 1376 518 L 1218 544 Q 1200 546 1200 526 L 1198 402 Q 1198 388 1204 388 Z"
                  fill="#15181c"
                />
                <path
                  d="M 1212 396 L 1350 396 Q 1363 396 1367 411 L 1384 491 Q 1385 505 1370 510 L 1222 534 Q 1209 535 1209 521 L 1207 408 Q 1207 396 1212 396 Z"
                  fill="url(#windowGlassGrad)"
                />
                <g clipPath="url(#winClip)">
                  <rect x="1220" y="404" width="128" height="72" rx="8" fill="#ffffff" opacity="0.16" />
                  <path d="M 1212 436 Q 1226 432 1236 450 L 1244 536 L 1206 536 Z" fill="#1b2026" opacity="0.72" />
                  <path d="M 1318 472 L 1390 462 L 1390 520 L 1304 524 Z" fill="#111418" opacity="0.86" />
                  <line x1="1334" y1="484" x2="1288" y2="454" stroke="#14171b" strokeWidth="11" strokeLinecap="round" />
                  <ellipse cx="1284" cy="452" rx="26" ry="7" transform="rotate(-18 1284 452)" fill="none" stroke="#0d0f12" strokeWidth="5.5" />
                  <polygon points="1248,394 1318,394 1282,538 1218,538" fill="url(#glassReflection)" />
                </g>
                <path d="M 1192 386 L 1192 616 L 1300 616 L 1318 588 L 1398 528 L 1384 386" fill="none" stroke="#c3cbd3" strokeWidth="1.3" />
                <rect x="1208" y="542" width="22" height="34" rx="5" fill="#181b1f" />
                <rect x="1364" y="606" width="26" height="12" rx="3" fill="url(#amberLampGrad)" stroke="#92400e" strokeWidth="0.8" />
                <path
                  d="M 1406 544 L 1428 544 L 1428 612 L 1406 612 Q 1400 578 1406 544 Z"
                  fill="url(#headlightGrad)"
                  stroke="#9ca3af"
                  strokeWidth="1"
                />
                <path
                  d="M 1312 628 L 1432 628 L 1432 672 Q 1430 682 1418 682 L 1312 682 Z"
                  fill="url(#bumperWhiteGrad)"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                <rect x="1312" y="664" width="114" height="18" rx="3" fill="#171a1e" />
                <path d="M 1140 652 A 84 82 0 0 1 1304 652" fill="none" stroke="#15181c" strokeWidth="16" strokeLinecap="round" />
                <rect x="1364" y="414" width="18" height="44" rx="5" fill="#171a1e" />
                <path d="M 1372 366 Q 1418 348 1456 386" fill="none" stroke="#171a1e" strokeWidth="5.5" strokeLinecap="round" />
                <g transform="translate(1462, 390) rotate(28)">
                  <rect x="-18" y="-9" width="36" height="18" rx="8" fill="#14171a" />
                </g>
              </g>
            </g>

            {/* WHEELS */}
            <g>
              <g transform="translate(430, 700)">
                <g ref={rearWheelSpinRef}>
                  <circle r="72" fill="url(#tireRubberGrad)" />
                  <circle r="69" fill="none" stroke="#282c32" strokeWidth="1.6" />
                  <circle r="65" fill="none" stroke="#1d2026" strokeWidth="2.5" strokeDasharray="10 12" />
                  <circle r="54" fill="none" stroke="#121417" strokeWidth="3" />
                  <circle r="44" fill="url(#silverRimGrad)" stroke="#687078" strokeWidth="1.2" />
                  <circle r="35" fill="url(#rimDishInner)" stroke="#5b626a" strokeWidth="1" />
                  <g fill="#1d2126">
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(0)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(60)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(120)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(180)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(240)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(300)" />
                  </g>
                  <circle r="13.5" fill="url(#hubCapGrad)" stroke="#4b525a" strokeWidth="1.2" />
                  <g fill="#dbe0e5" stroke="#363c44" strokeWidth="0.7">
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(30)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(90)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(150)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(210)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(270)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(330)" />
                  </g>
                </g>
              </g>
              <g transform="translate(1220, 700)">
                <g ref={frontWheelSpinRef}>
                  <circle r="72" fill="url(#tireRubberGrad)" />
                  <circle r="69" fill="none" stroke="#282c32" strokeWidth="1.6" />
                  <circle r="65" fill="none" stroke="#1d2026" strokeWidth="2.5" strokeDasharray="10 12" />
                  <circle r="54" fill="none" stroke="#121417" strokeWidth="3" />
                  <circle r="44" fill="url(#silverRimGrad)" stroke="#687078" strokeWidth="1.2" />
                  <circle r="35" fill="url(#rimDishInner)" stroke="#5b626a" strokeWidth="1" />
                  <g fill="#1d2126">
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(0)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(60)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(120)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(180)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(240)" />
                    <rect x="23" y="-4" width="8" height="8" rx="3.5" transform="rotate(300)" />
                  </g>
                  <circle r="13.5" fill="url(#hubCapGrad)" stroke="#4b525a" strokeWidth="1.2" />
                  <g fill="#dbe0e5" stroke="#363c44" strokeWidth="0.7">
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(30)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(90)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(150)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(210)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(270)" />
                    <circle cx="17.5" cy="0" r="2.7" transform="rotate(330)" />
                  </g>
                </g>
              </g>
            </g>

            {/* CONTAINER */}
            <g ref={containerGroupRef} transform="translate(0, -140)">
              <rect x="116" y="365" width="1010" height="252" rx="4" fill="#0d0f12" />
              <rect x="130" y="381" width="982" height="218" fill="url(#containerCorrugation)" />
              <rect x="130" y="381" width="982" height="218" fill="url(#containerSheen)" />
              <rect x="116" y="365" width="1010" height="17" fill="#1e2126" />
              <rect x="116" y="599" width="1010" height="19" fill="#181a1e" />
              <rect x="116" y="365" width="18" height="253" fill="#141619" />
              <rect x="1108" y="365" width="18" height="253" fill="#141619" />

              <g clipPath="url(#containerInnerClip)">
                <g fill="#f8fafc" transform="translate(166, 470) scale(0.84)">
                  <path d="M 0 0 L 42 0 Q 64 0 64 24 Q 64 48 42 48 L 0 48 Z M 11 10 L 11 38 L 41 38 Q 52 38 52 24 Q 52 10 41 10 Z" fillRule="evenodd" />
                  <path d="M 74 48 L 103 0 L 114 0 L 143 48 L 130 48 L 108.5 12 L 87 48 Z" />
                  <path d="M 150 0 L 162 0 L 176 34 L 190 0 L 201 0 L 215 34 L 229 0 L 241 0 L 220 48 L 209 48 L 195.5 16 L 182 48 L 171 48 Z" />
                  <path d="M 254 0 L 294 0 Q 312 0 312 16 Q 312 28 298 31 L 315 48 L 300 48 L 285 32 L 265 32 L 265 48 L 254 48 Z M 265 10 L 265 22 L 293 22 Q 300 22 300 16 Q 300 10 293 10 Z" fillRule="evenodd" />
                  <path d="M 326 48 L 355 0 L 366 0 L 395 48 L 382 48 L 360.5 12 L 339 48 Z" />
                  <path d="M 406 48 L 406 0 L 417 0 L 451 35 L 451 0 L 462 0 L 462 48 L 451 48 L 417 13 L 417 48 Z" />
                </g>

                <line x1="582" y1="450" x2="582" y2="532" stroke="#f8fafc" strokeWidth="2.5" opacity="0.92" />

                <text x="608" y="485" fill="#ffffff" fontFamily="Inter, system-ui, sans-serif" fontSize="28" fontWeight="700" letterSpacing="-0.3">
                  Thank You, {name}
                </text>
                <text x="608" y="516" fill="#e2e8f0" fontFamily="Inter, system-ui, sans-serif" fontSize="14.5" fontWeight="400">
                  Your order <tspan fill="#ffffff" fontWeight="700">{orderNumber}</tspan> has been placed via <tspan fill="#ffffff" fontWeight="700">{payment}.</tspan>
                </text>
              </g>
            </g>
          </g>

          {/* CRANE */}
          <g ref={craneGroupRef} transform="translate(0, -140)">
            <line x1="610" y1="-260" x2="610" y2="162" stroke="#1f2329" strokeWidth="3.5" />
            <line x1="621" y1="-260" x2="621" y2="162" stroke="#475569" strokeWidth="2.5" />
            <line x1="632" y1="-260" x2="632" y2="162" stroke="#1f2329" strokeWidth="3.5" />

            <g stroke="#1e2228" strokeLinecap="round">
              <line x1="621" y1="226" x2="128" y2="365" strokeWidth="3.2" />
              <line x1="621" y1="226" x2="164" y2="365" strokeWidth="2.2" stroke="#334155" />
              <line x1="621" y1="226" x2="1114" y2="365" strokeWidth="3.2" />
              <line x1="621" y1="226" x2="1078" y2="365" strokeWidth="2.2" stroke="#334155" />
            </g>

            <g transform="translate(621, 184)">
              <path
                d="M -26 -24 Q 0 -30 26 -24 L 18 18 Q 0 24 -18 18 Z"
                fill="url(#hazardStripes)"
                stroke="#111316"
                strokeWidth="2.5"
              />
              <circle cx="0" cy="-2" r="5" fill="#1e2126" stroke="#475569" strokeWidth="1.2" />
              <path
                d="M -5 20 L -5 30 Q 14 34 10 48 Q 4 58 -10 52 Q -18 47 -15 39"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      </div>
      ) : (
        <PendulumCheckmark />
      )}

      {/* Action Button */}
      <div
        className={`flex items-center justify-center mt-4 transition-opacity duration-500 ${
          finished ? 'opacity-100' : 'opacity-80'
        }`}
      >
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#103F35] hover:bg-[#0B302A] text-white text-xs font-semibold transition"
        >
          Continue Shopping
          <ArrowRight className="w-3.5 h-3.5 text-[#D6A642]" />
        </Link>
      </div>
    </div>
  );
}
