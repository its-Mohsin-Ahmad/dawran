import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BAG_SLIDES = [
  {
    id: 'bag-1',
    name: 'DAWRAN BAGS — Signature Denim',
    image: '/images/bags/bag-hero-1.jpg',
    mobileImage: '/images/bags/bag-mobile-1.jpg',
    bgColor: '#1C2E3F',
  },
  {
    id: 'bag-2',
    name: 'DAWRAN BAGS — Luxury in Every Detail',
    image: '/images/bags/bag-hero-2.jpg',
    mobileImage: '/images/bags/bag-mobile-2.jpg',
    bgColor: '#EAD8C0',
  },
  {
    id: 'bag-3',
    name: 'DAWRAN BAGS — Grace in Every Detail',
    image: '/images/bags/bag-hero-3.jpg',
    mobileImage: '/images/bags/bag-mobile-3.jpg',
    bgColor: '#2A3B28',
  },
];

export default function LadiesBags() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const liquidLayerRef = useRef(null);

  const currentSlide = BAG_SLIDES[currentIndex];
  const prevSlide = BAG_SLIDES[prevIndex];

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('dawran-hero-color', { detail: currentSlide.bgColor })
    );
  }, [currentSlide.bgColor]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPrevIndex(currentIndex);
      setCurrentIndex((prev) => (prev + 1) % BAG_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  useEffect(() => {
    if (!liquidLayerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        liquidLayerRef.current,
        { clipPath: 'circle(0% at 92% 88%)' },
        { clipPath: 'circle(155% at 92% 88%)', duration: 0.9, ease: 'power3.inOut' }
      );
    });
    return () => ctx.revert();
  }, [currentIndex]);

  const goToSlide = (idx) => {
    if (idx === currentIndex) return;
    setPrevIndex(currentIndex);
    setCurrentIndex(idx);
  };

  return (
    <div>
      <div
        className="px-3 sm:px-6 pt-3 pb-4 transition-all duration-700"
        style={{
          background: `linear-gradient(180deg, ${currentSlide.bgColor} 0%, ${currentSlide.bgColor}BB 45%, #F7F7F5 100%)`,
        }}
      >
        <section
          className="relative w-full min-h-[74vh] lg:h-[74vh] rounded-2xl overflow-hidden flex items-center shadow-sm"
          style={{ backgroundColor: prevSlide.bgColor }}
        >
          <picture className="absolute inset-0 w-full h-full">
            <source media="(max-width: 639px)" srcSet={prevSlide.mobileImage} />
            <img
              src={prevSlide.image}
              alt={prevSlide.name}
              className="w-full h-full object-cover sm:object-fill"
            />
          </picture>
          <div
            ref={liquidLayerRef}
            className="absolute inset-0 z-10"
            style={{ backgroundColor: currentSlide.bgColor }}
          >
            <picture className="w-full h-full block">
              <source media="(max-width: 639px)" srcSet={currentSlide.mobileImage} />
              <img
                src={currentSlide.image}
                alt={currentSlide.name}
                className="w-full h-full object-cover sm:object-fill"
              />
            </picture>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                goToSlide((currentIndex - 1 + BAG_SLIDES.length) % BAG_SLIDES.length)
              }
              aria-label="Previous bag"
              className="w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm text-[#080808] flex items-center justify-center shadow-md hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 bg-white/85 backdrop-blur-sm px-3.5 py-2 rounded-full shadow-md">
              {BAG_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to ${s.name}`}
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
              onClick={() => goToSlide((currentIndex + 1) % BAG_SLIDES.length)}
              aria-label="Next bag"
              className="w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm text-[#080808] flex items-center justify-center shadow-md hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
