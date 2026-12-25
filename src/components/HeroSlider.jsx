import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, ArrowRight, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/collections';
import { formatPKR } from '../utils/format';

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const liquidLayerRef = useRef(null);
  const watchRef = useRef(null);
  const textRef = useRef(null);
  const touchStartX = useRef(0);

  const currentSlide = HERO_SLIDES[currentIndex];
  const prevSlide = HERO_SLIDES[prevIndex];

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('dawran-hero-color', { detail: currentSlide.bgColor })
    );
  }, [currentSlide.bgColor]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPrevIndex(currentIndex);
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const goToSlide = (nextIdx) => {
    if (nextIdx === currentIndex) return;
    setIsAnimating(true);
    setPrevIndex(currentIndex);
    setCurrentIndex(nextIdx);
  };

  const handleNext = () => {
    goToSlide((currentIndex + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    goToSlide((currentIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setIsAnimating(false);
      return;
    }

    const ctx = gsap.context(() => {
      // Liquid corner reveal from bottom-right corner
      if (liquidLayerRef.current) {
        gsap.fromTo(
          liquidLayerRef.current,
          { clipPath: 'circle(0% at 92% 88%)' },
          {
            clipPath: 'circle(155% at 92% 88%)',
            duration: 0.95,
            ease: 'power3.inOut',
            onComplete: () => setIsAnimating(false),
          }
        );
      } else {
        setIsAnimating(false);
      }

      // 3D watch entrance
      if (watchRef.current) {
        gsap.fromTo(
          watchRef.current,
          { opacity: 0, scale: 0.86, y: 28, rotateY: -14 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            rotateY: 0,
            duration: 0.9,
            ease: 'power3.out',
          }
        );
      }

      // Text reveal
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
          }
        );
      }
    });

    return () => ctx.revert();
  }, [currentIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div
      className="px-3 sm:px-6 pt-3 pb-4 transition-all duration-700"
      style={{
        background: `linear-gradient(180deg, ${currentSlide.bgColor} 0%, ${currentSlide.bgColor}BB 45%, #F7F7F5 100%)`,
      }}
    >
      <section
        className="relative w-full min-h-[74vh] lg:h-[74vh] rounded-2xl overflow-hidden flex items-center shadow-sm"
        style={{
          backgroundColor: prevSlide.bgColor,
          backgroundImage:
            'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 45%, rgba(0,0,0,0.18) 100%)',
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Liquid Reveal Background Layer */}
        <div
          ref={liquidLayerRef}
          className="absolute inset-0 z-0"
          style={{
            backgroundColor: currentSlide.bgColor,
            backgroundImage:
              'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 45%, rgba(0,0,0,0.18) 100%)',
          }}
        />

      {/* Vertical Oversized Watermark Text (inspired by reference) */}
      <div
        className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-[1] hidden md:flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-heading font-extrabold uppercase text-[68px] lg:text-[92px] tracking-[0.12em] whitespace-nowrap opacity-[0.07] -rotate-90"
          style={{ color: currentSlide.textColor }}
        >
          {currentSlide.verticalText}
        </span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:py-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-4">
        {/* Left: Product Info */}
        <div
          ref={textRef}
          className="lg:col-span-5 space-y-2 sm:space-y-2.5 text-center lg:text-left order-2 lg:order-1"
          style={{ color: currentSlide.textColor }}
        >
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold opacity-75">
            <span
              className="w-6 h-[1.5px]"
              style={{ backgroundColor: currentSlide.accentColor }}
            />
            <span>{currentSlide.seriesLabel}</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl lg:text-[52px] font-medium tracking-[0.08em] uppercase leading-[1.05]"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          >
            {currentSlide.name}
          </h1>

          <p className="font-heading text-sm sm:text-base font-medium opacity-80">
            {currentSlide.model}
          </p>

          <p className="hidden sm:block text-xs sm:text-sm opacity-75 max-w-md mx-auto lg:mx-0 leading-relaxed line-clamp-2">
            {currentSlide.description}
          </p>

          <div className="font-heading text-lg sm:text-xl font-bold">
            {formatPKR(currentSlide.price)}
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
            <Link
              to={`/product/${currentSlide.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-xs sm:text-sm transition-transform hover:scale-[1.02] shadow-lg"
              style={{
                backgroundColor:
                  currentSlide.textColor === '#080808' ? '#080808' : '#C6A66B',
                color:
                  currentSlide.textColor === '#080808' ? '#F7F7F5' : '#080808',
              }}
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/collections"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-medium text-sm border transition-colors"
              style={{
                borderColor:
                  currentSlide.textColor === '#080808'
                    ? 'rgba(8,8,8,0.25)'
                    : 'rgba(247,247,245,0.3)',
                color: currentSlide.textColor,
              }}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Explore</span>
            </Link>
          </div>
        </div>

        {/* Center/Right: 3D-like Watch Stage */}
        <div className="lg:col-span-6 flex items-center justify-center watch-3d-stage order-1 lg:order-2">
          <div ref={watchRef} className="watch-3d-float relative">
            <img
              src={currentSlide.image}
              alt={currentSlide.name}
              className="w-52 sm:w-68 lg:w-80 h-auto object-contain select-none"
            />
          </div>
        </div>

        {/* Far Right: Vertical Series Indicators (Desktop) */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-end gap-4 order-3">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                className="group flex items-center gap-2.5 text-right cursor-pointer"
                style={{ color: currentSlide.textColor }}
              >
                <span
                  className={`text-xs font-medium tracking-wider transition-opacity ${
                    active ? 'opacity-100 font-bold' : 'opacity-45 group-hover:opacity-80'
                  }`}
                >
                  {slide.seriesLabel}
                </span>
                <span
                  className={`w-2 h-2 rounded-full transition-all ${
                    active ? 'scale-125' : 'opacity-40'
                  }`}
                  style={{
                    backgroundColor: active
                      ? currentSlide.accentColor
                      : currentSlide.textColor,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls: Prev/Next Arrows & Pill Pagination */}
      <div className="absolute bottom-3.5 lg:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous watch"
          className="w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm text-[#080808] flex items-center justify-center shadow-md hover:bg-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 bg-white/85 backdrop-blur-sm px-3.5 py-2 rounded-full shadow-md">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Go to ${slide.name}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex
                  ? 'w-6 bg-[#080808]'
                  : 'w-2 bg-[#C9C9C9] hover:bg-[#666666]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next watch"
          className="w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm text-[#080808] flex items-center justify-center shadow-md hover:bg-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      </section>
    </div>
  );
}
