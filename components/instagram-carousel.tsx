"use client";

import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import {
  RiBookmarkLine,
  RiChat3Line,
  RiHeart3Line,
  RiMoreFill,
  RiSendPlaneLine,
} from "react-icons/ri";

import type {
  BackgroundStyle,
  CarouselData,
  CarouselSlide,
  CarouselTheme,
} from "@/lib/carousel-schema";
import { cn } from "@/lib/utils";

type InstagramCarouselProps = {
  activeIndex: number;
  carousel: CarouselData;
  onActiveIndexChange: (index: number) => void;
  slideRefs: React.MutableRefObject<Array<HTMLDivElement | null>>;
};

type SlideSurface = {
  badge: string;
  copy: string;
  glow: string;
  orb: string;
  panel: string;
  shell: string;
  text: string;
  accent: string;
};

const slideThemes: Record<CarouselTheme, SlideSurface> = {
  ember: {
    badge: "bg-[#79d98c]/16 text-[#9df0ac]",
    copy: "text-[#b8cdb9]",
    glow:
      "bg-[radial-gradient(circle_at_top_right,_rgba(121,217,140,0.24),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(38,112,56,0.34),_transparent_40%),linear-gradient(180deg,#081009_0%,#0d1710_54%,#131e15_100%)]",
    orb: "bg-[#79d98c]/18",
    panel: "border-white/10 bg-white/[0.04]",
    shell: "bg-[#070b08] shadow-[0_26px_80px_rgba(0,0,0,0.45)]",
    text: "text-white",
    accent: "text-[#79d98c]",
  },
  mint: {
    badge: "bg-[#9af7b3]/14 text-[#bafdc8]",
    copy: "text-[#c2d6c4]",
    glow:
      "bg-[radial-gradient(circle_at_top_left,_rgba(122,244,167,0.22),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(28,77,42,0.35),_transparent_42%),linear-gradient(180deg,#071008_0%,#0d1810_52%,#132117_100%)]",
    orb: "bg-[#8ff0a8]/18",
    panel: "border-white/10 bg-white/[0.045]",
    shell: "bg-[#070b08] shadow-[0_26px_80px_rgba(0,0,0,0.45)]",
    text: "text-white",
    accent: "text-[#90efaa]",
  },
  midnight: {
    badge: "bg-[#70c986]/14 text-[#a2efb4]",
    copy: "text-[#b5c8b7]",
    glow:
      "bg-[radial-gradient(circle_at_top_right,_rgba(84,174,104,0.22),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(19,60,28,0.42),_transparent_44%),linear-gradient(180deg,#050705_0%,#09100a_52%,#0d160f_100%)]",
    orb: "bg-[#70c986]/14",
    panel: "border-white/10 bg-white/[0.04]",
    shell: "bg-[#050705] shadow-[0_26px_80px_rgba(0,0,0,0.5)]",
    text: "text-white",
    accent: "text-[#70c986]",
  },
};

export function InstagramCarousel({
  activeIndex,
  carousel,
  onActiveIndexChange,
  slideRefs,
}: InstagramCarouselProps) {
  const currentSlide = carousel.slides[activeIndex];

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6c7d6f]">
            Preview
          </p>
          <h3 className="mt-1 font-sans text-xl font-semibold text-white">
            {carousel.topic}
          </h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#90a393] backdrop-blur">
          {activeIndex + 1} / {carousel.slides.length}
        </div>
      </div>

      <div className="rounded-[1.75rem] bg-[#060906] p-2.5 shadow-[0_24px_100px_rgba(0,0,0,0.42)] lg:flex-1">
        <div className="mx-auto max-w-[390px] overflow-hidden rounded-[1.4rem] bg-[#0a0f0b] lg:flex lg:flex-col xl:max-w-[400px]">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-[#142017]" />
              <div>
                <p className="text-sm font-medium text-white">@publication.pr</p>
                <p className="text-xs text-[#6f806f]">Vista del carrusel</p>
              </div>
            </div>
            <RiMoreFill className="size-5 text-white" />
          </div>

          <div className="aspect-[1080/1350] min-h-[488px]">
            <InstagramSlide
              carousel={carousel}
              index={activeIndex}
              slide={currentSlide}
            />
          </div>

          <div className="border-t border-white/8 px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-white">
                <RiHeart3Line className="size-5" />
                <RiChat3Line className="size-5" />
                <RiSendPlaneLine className="size-5" />
              </div>
              <RiBookmarkLine className="size-5 text-white" />
            </div>

            <div className="mt-4 space-y-2">
              <p className="text-xs text-[#7d8c7f]">Le gusta a 142 personas</p>
              <p className="text-sm leading-6 text-white">
                <span className="mr-2 font-semibold">@publication.pr</span>
                {carousel.postCaption}
              </p>
              <p className="text-sm leading-6 text-[#79d98c]">
                {carousel.hashtags.join(" ")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[520px] items-center justify-between gap-2.5">
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0f1510] text-white transition hover:border-[#79d98c]/30 hover:bg-[#142017] disabled:cursor-not-allowed disabled:opacity-45"
          disabled={activeIndex === 0}
          onClick={() => onActiveIndexChange(activeIndex - 1)}
          type="button"
        >
          <ChevronLeft className="size-4" />
        </button>
        <div className="flex flex-1 items-center justify-center gap-1.5">
          {carousel.slides.map((slide, index) => (
            <button
              key={`${slide.eyebrow}-${index}`}
              aria-label={`Ir a slide ${index + 1}`}
              className={cn(
                "size-2 rounded-full transition",
                index === activeIndex ? "bg-[#79d98c]" : "bg-white/22 hover:bg-white/40",
              )}
              onClick={() => onActiveIndexChange(index)}
              type="button"
            />
          ))}
        </div>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0f1510] text-white transition hover:border-[#79d98c]/30 hover:bg-[#142017] disabled:cursor-not-allowed disabled:opacity-45"
          disabled={activeIndex === carousel.slides.length - 1}
          onClick={() => onActiveIndexChange(activeIndex + 1)}
          type="button"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[200vw] top-0 z-[-1] flex flex-col gap-6 opacity-0"
      >
        {carousel.slides.map((slide, index) => (
          <div
            key={`export-${slide.eyebrow}-${index}`}
            ref={(node) => {
              slideRefs.current[index] = node;
            }}
            className="h-[1350px] w-[1080px] overflow-hidden"
          >
            <InstagramSlide carousel={carousel} index={index} slide={slide} />
          </div>
        ))}
      </div>
    </>
  );
}

function InstagramSlide({
  carousel,
  index,
  slide,
}: {
  carousel: CarouselData;
  index: number;
  slide: CarouselSlide;
}) {
  const theme = slideThemes[carousel.theme];

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden [container-type:inline-size]",
        theme.shell,
        theme.text,
      )}
    >
      <div className={cn("absolute inset-0", theme.glow)} />
      {renderBackgroundDecoration(slide.backgroundStyle)}
      <div className={cn("absolute -right-[10%] top-[7%] h-[34%] w-[34%] rounded-full blur-3xl", theme.orb)} />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_34%,rgba(255,255,255,0.08)_100%)]" />

      <div className="relative flex h-full flex-col justify-between p-[8%]">
        <div className="flex items-center justify-between gap-4">
          <span
            className={cn(
              "rounded-full px-[3.2%] py-[1.15%] text-[2.6cqw] font-semibold uppercase tracking-[0.18em]",
              theme.badge,
            )}
          >
            {slide.eyebrow}
          </span>
          <span className="text-[2.4cqw] font-medium uppercase tracking-[0.16em] text-white/58">
            {String(index + 1).padStart(2, "0")} / {String(carousel.slides.length).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-[8%] flex flex-1 flex-col justify-between">
          <div>
            {slide.highlight ? (
              <p className={cn("mb-[3.3%] text-[3.4cqw] font-semibold uppercase tracking-[0.18em]", theme.accent)}>
                {slide.highlight}
              </p>
            ) : null}
            <h2 className="max-w-[90%] font-sans text-[7.8cqw] leading-[0.92] font-semibold tracking-[-0.055em]">
              {slide.title}
            </h2>
            <p className={cn("mt-[4.8%] max-w-[82%] text-[2.75cqw] leading-[1.46]", theme.copy)}>
              {slide.description}
            </p>
          </div>

          {renderSlideBody(slide, theme)}
        </div>
      </div>
    </div>
  );
}

function renderSlideBody(slide: CarouselSlide, theme: SlideSurface) {
  switch (slide.type) {
    case "story":
      return (
        <div className={cn("mt-[7%] rounded-[2.8rem] border p-[5.4%]", theme.panel)}>
          <p className="text-[4.9cqw] leading-[1.08] font-semibold tracking-[-0.03em]">
            {slide.quote || slide.description}
          </p>
          <div className="mt-[5%] grid gap-[2.6%]">
            {slide.bullets.map((bullet) => (
              <div key={bullet} className="flex items-center gap-[3%]">
                <span className="size-[0.8cqw] rounded-full bg-[#79d98c]" />
                <span className={cn("text-[2.5cqw] leading-[1.35]", theme.copy)}>{bullet}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case "framework":
      return (
        <div className="mt-[7%] grid gap-[2.6%]">
          {slide.bullets.map((bullet, bulletIndex) => (
            <div
              key={bullet}
              className={cn("flex items-start gap-[3.6%] rounded-[2.3rem] border p-[4.2%]", theme.panel)}
            >
              <div className="rounded-full bg-[#79d98c]/12 px-[2.7%] py-[1.1%] text-[2.1cqw] font-semibold uppercase tracking-[0.22em] text-[#9df0ac]">
                0{bulletIndex + 1}
              </div>
              <p className="text-[2.6cqw] leading-[1.35] text-white">{bullet}</p>
            </div>
          ))}
        </div>
      );
    case "proof":
      return (
        <div className="mt-[7%] grid grid-cols-[1.15fr_0.85fr] gap-[3%]">
          <div className={cn("rounded-[2.8rem] border p-[5.4%]", theme.panel)}>
            <p className="text-[2.2cqw] uppercase tracking-[0.24em] text-white/48">dato clave</p>
            <p className="mt-[5%] text-[8.8cqw] leading-none font-semibold tracking-[-0.06em] text-[#9df0ac]">
              {slide.metricValue || slide.highlight || "4:5"}
            </p>
            <p className={cn("mt-[3%] text-[2.35cqw] leading-[1.4]", theme.copy)}>
              {slide.metricLabel || "Formato optimizado para Instagram"}
            </p>
          </div>
          <div className="grid gap-[2.4%]">
            {slide.bullets.map((bullet) => (
              <div key={bullet} className={cn("rounded-[2rem] border p-[4%] text-[2.35cqw] leading-[1.35]", theme.panel)}>
                {bullet}
              </div>
            ))}
          </div>
        </div>
      );
    case "checklist":
      return (
        <div className="mt-[7%] grid gap-[2.3%]">
          {slide.bullets.map((bullet) => (
            <div key={bullet} className={cn("flex items-center gap-[3%] rounded-[2.2rem] border p-[4.2%]", theme.panel)}>
              <Sparkles className="size-[3.4cqw] shrink-0 text-[#9df0ac]" />
              <span className="text-[2.5cqw] leading-[1.35] text-white">{bullet}</span>
            </div>
          ))}
        </div>
      );
    case "cta":
      return (
        <div className={cn("mt-[7%] flex items-end justify-between gap-[4%] rounded-[2.8rem] border p-[5.4%]", theme.panel)}>
          <div>
            <p className="text-[2.15cqw] uppercase tracking-[0.24em] text-white/48">proximo paso</p>
            <p className="mt-[3.4%] max-w-[68%] text-[5.1cqw] leading-[1.02] font-semibold tracking-[-0.045em] text-white">
              {slide.highlight || "exporta el carrusel"}
            </p>
          </div>
          <div className="rounded-full bg-[#79d98c] px-[4%] py-[1.8%] text-[2.1cqw] font-semibold text-black">
            publicar
          </div>
        </div>
      );
    case "cover":
    default:
      return (
        <div className="mt-[7%] grid gap-[2.4%]">
          {slide.bullets.map((bullet) => (
            <div key={bullet} className={cn("rounded-[2.2rem] border px-[4.2%] py-[3.4%] text-[2.45cqw]", theme.panel)}>
              {bullet}
            </div>
          ))}
        </div>
      );
  }
}

function renderBackgroundDecoration(
  backgroundStyle: BackgroundStyle,
) {
  switch (backgroundStyle) {
    case "grid":
      return (
        <>
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:9%_9%]" />
          <div className="absolute inset-x-0 top-[18%] h-px bg-white/10" />
        </>
      );
    case "lines":
      return (
        <>
          <div className="absolute inset-0 opacity-45 [background-image:linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.07)_45%,transparent_70%)]" />
          <div className="absolute inset-y-0 left-[12%] w-px bg-white/10" />
          <div className="absolute inset-y-0 right-[14%] w-px bg-white/6" />
        </>
      );
    case "spotlight":
      return (
        <>
          <div className="absolute left-[12%] top-[16%] h-[24cqw] w-[24cqw] rounded-full bg-white/6 blur-3xl" />
          <div className="absolute bottom-[12%] right-[10%] h-[20cqw] w-[20cqw] rounded-full bg-[#79d98c]/12 blur-3xl" />
        </>
      );
    case "halo":
      return (
        <>
          <div className="absolute inset-[14%] rounded-full border border-white/8" />
          <div className="absolute inset-[22%] rounded-full border border-white/6" />
          <div className="absolute inset-[30%] rounded-full border border-[#79d98c]/12" />
        </>
      );
    case "rays":
      return (
        <>
          <div className="absolute inset-0 opacity-30 [background-image:conic-gradient(from_200deg_at_50%_50%,transparent_0deg,rgba(121,217,140,0.22)_44deg,transparent_90deg,rgba(255,255,255,0.08)_120deg,transparent_180deg,rgba(121,217,140,0.16)_228deg,transparent_320deg)]" />
          <div className="absolute left-[46%] top-0 h-full w-px bg-[#79d98c]/24" />
        </>
      );
    case "mesh":
    default:
      return (
        <>
          <div className="absolute left-[-8%] top-[24%] h-[28cqw] w-[28cqw] rounded-full bg-[#79d98c]/10 blur-3xl" />
          <div className="absolute right-[-10%] bottom-[10%] h-[26cqw] w-[26cqw] rounded-full bg-white/7 blur-3xl" />
        </>
      );
  }
}
