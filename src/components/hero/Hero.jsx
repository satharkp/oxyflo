import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import roof45 from '../../assets/roof-45.avif';
import roof42 from '../../assets/roof-42.avif';
import roof39 from '../../assets/roof-39.avif';
import { homeInitialValue } from '../../design/homeDefaults';
import { HomeButton } from '../../design/HomeSections';
import { imageUrl } from '../../design/media';
import { useManagedContent } from '../../studio/content';

const stockPhotos = {
  terracotta: { image: '/catalog/pdf1_img_45.jpg', avif: roof45 },
  multipitch: { image: '/catalog/pdf1_img_42.jpg', avif: roof42 },
  charcoal: { image: '/catalog/pdf1_img_39.jpg', avif: roof39 }
};

function BannerPhoto({ slide, first }) {
  const stock = Object.hasOwn(stockPhotos, slide.stockPhoto) ? stockPhotos[slide.stockPhoto] : stockPhotos.terracotta;
  const uploaded = imageUrl(slide.image, 1920, 1080);
  const mobile = imageUrl(slide.mobileImage, 900, 1350) || imageUrl(slide.image, 900, 1350);
  return (
    <picture>
      {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
      {uploaded
        ? <source media="(max-width: 1199px)" srcSet={imageUrl(slide.image, 1200, 840)} />
        : <source type="image/avif" srcSet={stock.avif} />}
      <img
        src={uploaded || stock.image}
        alt={slide.imageAlt || ''}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        fetchPriority={first ? 'high' : undefined}
        loading={first ? 'eager' : 'lazy'}
      />
    </picture>
  );
}

export default function Hero() {
  const { settings } = useManagedContent();
  const banners = Array.isArray(settings?.slides)
    ? settings.slides.filter(slide => typeof slide?.title === 'string' && slide.title.trim())
    : [];
  const slides = banners?.length ? banners : homeInitialValue.slides;
  // Reset the rail only when a slide is added, removed or reordered in preview.
  return <Carousel key={slides.map(slide => slide._key).join('.')} slides={slides} settings={settings} />;
}

function Carousel({ slides, settings }) {
  const carouselRef = useRef(null);
  const resumeTimer = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const highlights = Array.isArray(settings?.highlights)
    ? settings.highlights.filter(text => typeof text === 'string' && text.trim())
    : homeInitialValue.highlights;
  const multiple = slides.length > 1;
  const autoplay = multiple && settings?.autoplay !== false;
  const seconds = Math.min(30, Math.max(3, Number(settings?.slideSeconds) || homeInitialValue.slideSeconds));

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setReducedMotion(query.matches);
    updateMotionPreference();
    query.addEventListener?.('change', updateMotionPreference);
    return () => query.removeEventListener?.('change', updateMotionPreference);
  }, []);

  const goToSlide = useCallback((index) => {
    const nextIndex = (index + slides.length) % slides.length;
    const rail = carouselRef.current;
    if (!rail) return;
    rail.scrollTo({
      left: nextIndex * rail.clientWidth,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    setActiveSlide(nextIndex);
  }, [slides.length, reducedMotion]);

  useEffect(() => {
    if (!autoplay || interactionPaused || reducedMotion) return;
    const timer = window.setTimeout(() => goToSlide(activeSlide + 1), seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [activeSlide, autoplay, interactionPaused, reducedMotion, goToSlide, seconds]);

  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  const pauseAfterTouch = () => {
    setInteractionPaused(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setInteractionPaused(false), 9000);
  };

  const handleScroll = (event) => {
    const rail = event.currentTarget;
    if (!rail.clientWidth) return;
    const nextIndex = Math.round(rail.scrollLeft / rail.clientWidth);
    setActiveSlide(Math.max(0, Math.min(slides.length - 1, nextIndex)));
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#08252c] text-white" aria-label="OxyFlo roofing highlights">
      <div
        ref={carouselRef}
        className="hero-carousel flex min-h-[max(560px,min(780px,calc(100svh-72px)))] snap-x snap-mandatory overflow-x-auto overscroll-x-contain sm:min-h-[max(650px,min(780px,calc(100svh-72px)))]"
        onScroll={handleScroll}
        onMouseEnter={() => setInteractionPaused(true)}
        onMouseLeave={() => setInteractionPaused(false)}
        onFocusCapture={() => setInteractionPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false);
        }}
        onTouchStart={pauseAfterTouch}
        onKeyDown={(event) => {
          if (!multiple || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
          event.preventDefault();
          goToSlide(activeSlide + (event.key === 'ArrowRight' ? 1 : -1));
        }}
        tabIndex={multiple ? 0 : undefined}
        role={multiple ? 'region' : undefined}
        aria-label={multiple ? 'Homepage banners' : undefined}
        aria-roledescription={multiple ? 'carousel' : undefined}
      >
        {slides.map((slide, index) => (
          <article
            key={slide._key || index}
            className="relative flex w-full shrink-0 snap-start items-center overflow-hidden"
            role="group"
            aria-roledescription={multiple ? 'slide' : undefined}
            aria-label={multiple ? `${index + 1} of ${slides.length}` : undefined}
            aria-hidden={index !== activeSlide}
            inert={index !== activeSlide}
          >
            <BannerPhoto slide={slide} first={index === 0} />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061a1f]/95 via-[#061a1f]/75 to-[#061a1f]/20" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061a1f]/65 via-transparent to-[#061a1f]/10" />

            <div className="mx-auto flex w-full max-w-[1380px] items-center px-5 py-16 sm:px-8 sm:py-20">
              <div className="min-w-0 max-w-2xl [overflow-wrap:anywhere]">
                {slide.eyebrow && (
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                    {slide.eyebrow}
                  </div>
                )}
                <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
                  {slide.title}
                </h2>
                {slide.description && <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">{slide.description}</p>}

                <div className="mt-8 flex flex-col gap-3 empty:hidden sm:flex-row sm:flex-wrap">
                  <HomeButton label={slide.primary} href={slide.href} />
                  <HomeButton label={slide.secondary} href={slide.secondaryHref} secondary />
                </div>

                {highlights.length > 0 && (
                  <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/20 pt-5 text-xs font-medium text-white/85 sm:text-sm">
                    {highlights.map((highlight, i) => (
                      <li key={i} className="inline-flex items-center gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-200"><Check size={12} strokeWidth={3} /></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {multiple && (
        <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-5 pb-6 sm:pb-8" aria-label="Choose hero slide">
          <div className="flex items-center gap-2.5 rounded-full bg-[#061a1f]/35 px-4 py-3 backdrop-blur-sm">
            {slides.map((slide, index) => (
              <button
                key={slide._key || index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? 'true' : undefined}
                className={`relative h-2 rounded-full transition-all duration-300 after:absolute after:-inset-x-1 after:-inset-y-3 ${activeSlide === index ? 'w-7 bg-cyan-300' : 'w-2 bg-white/60 hover:bg-white'}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
