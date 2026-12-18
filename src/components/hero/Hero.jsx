import roof45 from '../../assets/roof-45.avif';
import roof42 from '../../assets/roof-42.avif';
import roof39 from '../../assets/roof-39.avif';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../../router/Router';

const slides = [
  {
    image: '/catalog/pdf1_img_45.jpg',
    avif: roof45,
    imageAlt: 'A completed home with a terracotta stone-coated roof',
    eyebrow: 'Stone-coated steel roofing',
    title: 'A roof that feels like home.',
    description: 'Explore stone-coated profiles that bring character and a finished look to your roofline.',
    primary: 'Explore roof profiles',
    href: '/products',
    secondary: 'See completed projects',
    secondaryHref: '/projects',
  },
  {
    image: '/catalog/pdf1_img_42.jpg',
    avif: roof42,
    imageAlt: 'A Kerala home with a multi-pitch roof',
    eyebrow: 'UPVC roofing sheets',
    title: 'Find the profile that fits your project.',
    description: 'Compare Spanish Wave and Trapezoidal UPVC sheets for residential, commercial, and industrial spaces.',
    primary: 'Compare products',
    href: '/products',
    secondary: 'Ask our team',
    secondaryHref: '/contact',
  },
  {
    image: '/catalog/pdf1_img_39.jpg',
    avif: roof39,
    imageAlt: 'A completed home with a dark stone-coated roof',
    eyebrow: 'Plan your roofing project',
    title: 'Start with the right guidance.',
    description: 'Browse roof profiles, get an initial estimate, and talk with Hadhi Aqua Lines about your plans.',
    primary: 'Open roof estimator',
    href: '/estimator',
    secondary: 'Get a quote',
    secondaryHref: '/contact',
  },
];

const highlights = ['Stone-coated steel', '4-layer UPVC', 'Roofing guidance'];

export default function Hero() {
  const carouselRef = useRef(null);
  const resumeTimer = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const paused = interactionPaused;
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setReducedMotion(query.matches);
    updateMotionPreference();
    query.addEventListener?.('change', updateMotionPreference);
    return () => query.removeEventListener?.('change', updateMotionPreference);
  }, []);

  const goToSlide = (index) => {
    const nextIndex = (index + slides.length) % slides.length;
    const rail = carouselRef.current;
    if (!rail) return;
    rail.scrollTo({
      left: nextIndex * rail.clientWidth,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    setActiveSlide(nextIndex);
  };

  useEffect(() => {
    if (paused || reducedMotion) return undefined;
    const timer = window.setInterval(() => goToSlide(activeSlide + 1), 6500);
    return () => window.clearInterval(timer);
  }, [activeSlide, paused, reducedMotion]);

  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  const pauseAfterTouch = () => {
    setInteractionPaused(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setInteractionPaused(false), 9000);
  };

  const handleScroll = (event) => {
    const rail = event.currentTarget;
    const nextIndex = Math.round(rail.scrollLeft / rail.clientWidth);
    setActiveSlide((current) => current === nextIndex ? current : nextIndex);
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#08252c] text-white" aria-label="OxyFlo roofing highlights">
      <h1 className="sr-only">OxyFlo stone-coated steel and UPVC roofing sheets in Kerala</h1>
      <div
        ref={carouselRef}
        className="hero-carousel flex h-[min(780px,calc(100svh-72px))] min-h-[560px] snap-x snap-mandatory overflow-x-auto overscroll-x-contain sm:min-h-[650px]"
        onScroll={handleScroll}
        onMouseEnter={() => setInteractionPaused(true)}
        onMouseLeave={() => setInteractionPaused(false)}
        onFocusCapture={() => setInteractionPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false);
        }}
        onTouchStart={pauseAfterTouch}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') goToSlide(activeSlide + 1);
          if (event.key === 'ArrowLeft') goToSlide(activeSlide - 1);
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
      >
        {slides.map((slide, index) => (
          <article
            key={slide.eyebrow}
            className="relative flex h-full min-w-full snap-start items-center overflow-hidden"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={index !== activeSlide}
            inert={index !== activeSlide}
          >
            <picture>
              <source type="image/avif" srcSet={slide.avif} />
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
                fetchPriority={index === 0 ? 'high' : undefined}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </picture>
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061a1f]/95 via-[#061a1f]/75 to-[#061a1f]/20" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061a1f]/65 via-transparent to-[#061a1f]/10" />

            <div className="mx-auto flex w-full max-w-[1380px] items-center px-5 py-16 sm:px-8 sm:py-20">
              <div className="max-w-2xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-cyan-300" />
                  {slide.eyebrow}
                </div>

                <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
                  {slide.title}
                </h2>
                <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
                  {slide.description}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={slide.href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0995c2] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:bg-[#087fa6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    {slide.primary} <ArrowRight size={17} />
                  </Link>
                  <Link href={slide.secondaryHref} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/50 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    {slide.secondary}
                  </Link>
                </div>

                <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/20 pt-5 text-xs font-medium text-white/85 sm:text-sm">
                  {highlights.map((highlight) => (
                    <li key={highlight} className="inline-flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-200"><Check size={12} strokeWidth={3} /></span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-5 pb-6 sm:pb-8" aria-label="Choose hero slide">
        <div className="flex items-center gap-2.5 rounded-full bg-[#061a1f]/35 px-4 py-3 backdrop-blur-sm">
          {slides.map((slide, index) => (
            <button
              key={slide.eyebrow}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${activeSlide === index ? 'w-7 bg-cyan-300' : 'w-2 bg-white/60 hover:bg-white'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
