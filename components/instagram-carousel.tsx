"use client";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  CircleDashed,
  Plus,
  Sparkles,
} from "lucide-react";
import {
  RiBookmarkLine,
  RiChat3Line,
  RiHeart3Line,
  RiMusic2Line,
  RiMoreFill,
  RiSendPlaneLine,
  RiShareForwardLine,
} from "react-icons/ri";

import type {
  BackgroundStyle,
  CarouselData,
  CarouselSlide,
  CarouselTheme,
} from "@/lib/carousel-schema";
import type { BrandProfile } from "@/lib/brand-profile";
import type {
  CarouselStyleGroup,
  CarouselStyleGroupId,
} from "@/lib/carousel-style-groups";
import type {
  CarouselBackgroundPreset,
  CarouselBackgroundPresetId,
  CarouselFontPreset,
  CarouselFontPresetId,
} from "@/lib/carousel-display-presets";
import { cn } from "@/lib/utils";

type InstagramCarouselProps = {
  activeIndex: number;
  backgroundPreset: CarouselBackgroundPreset;
  brand: BrandProfile;
  carousel: CarouselData;
  fontPreset: CarouselFontPreset;
  onActiveIndexChange: (index: number) => void;
  platform: "instagram" | "tiktok";
  styleGroup: CarouselStyleGroup;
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

type StyleGroupSurface = {
  accentBullet: string;
  brandChip: string;
  ctaButton: string;
  description: string;
  frameworkIndex: string;
  metric: string;
  panel: string;
  phoneFrame: string;
  phoneShell: string;
  previewBadge: string;
  previewIdleDot: string;
  previewMeta: string;
  previewShell: string;
  previewTopBar: string;
  slideOverlay: string;
  title: string;
};

type FontPresetSurface = {
  accentClass: string;
  bodyClass: string;
  chipClass: string;
  descriptionClass: string;
  metricClass: string;
  quoteClass: string;
  statementHighlightClass: string;
  statementTitleClass: string;
  titleClass: string;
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

const styleGroupSurfaces: Record<CarouselStyleGroupId, StyleGroupSurface> = {
  "editorial-noir": {
    accentBullet: "",
    brandChip: "border-white/10 bg-black/28 text-white/76",
    ctaButton: "text-black",
    description: "max-w-[74%] text-[2.55cqw] leading-[1.55] text-white/62",
    frameworkIndex: "rounded-full border bg-black/24",
    metric: "",
    panel: "rounded-[2rem] border-white/12 bg-black/28 backdrop-blur-sm",
    phoneFrame: "rounded-[1.65rem] border border-white/10 bg-[#070707]",
    phoneShell: "bg-[linear-gradient(180deg,#050505_0%,#0b0d09_100%)]",
    previewBadge: "border-white/10 bg-black/28 text-white/80 backdrop-blur-sm",
    previewIdleDot: "bg-white/18 hover:bg-white/34",
    previewMeta: "text-[#bcb5b1]",
    previewShell:
      "rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,#050505_0%,#0a0d08_100%)]",
    previewTopBar: "border-b border-white/8 bg-black/44",
    slideOverlay:
      "bg-[linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.32)_100%)] before:absolute before:inset-0 before:opacity-25 before:[background-image:radial-gradient(rgba(255,255,255,0.15)_0.8px,transparent_0.8px)] before:[background-size:10px_10px]",
    title:
      "max-w-[88%] text-[7.1cqw] leading-[0.96] font-semibold uppercase tracking-[-0.05em]",
  },
  "signal-grid": {
    accentBullet: "bg-[#4ef0a0]",
    brandChip:
      "border-[#4ef0a0]/30 bg-[#0a1611]/70 text-[#cafad9] shadow-[0_0_0_1px_rgba(78,240,160,0.12)]",
    ctaButton: "bg-[#4ef0a0] text-black shadow-[0_12px_40px_rgba(78,240,160,0.28)]",
    description: "max-w-[78%] text-[2.6cqw] leading-[1.5] text-[#d7f7df]/72",
    frameworkIndex:
      "rounded-[1rem] border border-[#4ef0a0]/28 bg-[#4ef0a0]/10 text-[#89ffc0]",
    metric: "text-[#77ffbf]",
    panel: "rounded-[1.55rem] border-[#4ef0a0]/12 bg-[#08110d]/72 backdrop-blur-sm",
    phoneFrame: "rounded-[1.35rem] border border-[#4ef0a0]/14 bg-[#06100c]",
    phoneShell: "bg-[linear-gradient(180deg,#06100b_0%,#0a1510_100%)]",
    previewBadge:
      "border-[#4ef0a0]/30 bg-[#4ef0a0]/10 text-[#95f7bd] backdrop-blur-sm",
    previewIdleDot: "bg-[#8cf6bb]/18 hover:bg-[#8cf6bb]/40",
    previewMeta: "text-[#bde7c8]",
    previewShell:
      "rounded-[1.7rem] border border-[#4ef0a0]/12 bg-[linear-gradient(180deg,#07100c_0%,#0d1813_100%)]",
    previewTopBar: "border-b border-[#4ef0a0]/10 bg-[#08110d]/85",
    slideOverlay:
      "bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.22)_100%)] before:absolute before:inset-0 before:opacity-30 before:[background-image:linear-gradient(rgba(78,240,160,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(78,240,160,0.08)_1px,transparent_1px)] before:[background-size:8%_8%]",
    title:
      "max-w-[92%] text-[7.35cqw] leading-[0.94] font-semibold uppercase tracking-[-0.04em]",
  },
  "mono-luxe": {
    accentBullet: "bg-[#d8dee9]",
    brandChip:
      "border-white/14 bg-white/6 text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
    ctaButton: "bg-white text-black shadow-[0_12px_40px_rgba(255,255,255,0.16)]",
    description: "max-w-[76%] text-[2.6cqw] leading-[1.52] text-white/60",
    frameworkIndex:
      "rounded-full border border-white/16 bg-white/8 text-[#e8edf5]",
    metric: "text-[#f5f7fb]",
    panel: "rounded-[2.4rem] border-white/10 bg-white/[0.035] backdrop-blur-sm",
    phoneFrame: "rounded-[1.7rem] border border-white/10 bg-[#090a0d]",
    phoneShell:
      "bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.08),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(148,163,184,0.16),_transparent_22%),#08090b]",
    previewBadge:
      "border-white/16 bg-white/8 text-[#edf1f7] backdrop-blur-sm",
    previewIdleDot: "bg-white/16 hover:bg-white/30",
    previewMeta: "text-[#d8dee9]",
    previewShell:
      "rounded-[1.95rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.08),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(148,163,184,0.14),_transparent_22%),#07080a]",
    previewTopBar: "border-b border-white/8 bg-black/34",
    slideOverlay:
      "bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0%,rgba(0,0,0,0.22)_100%)] before:absolute before:inset-[7%] before:rounded-[3rem] before:border before:border-white/5",
    title:
      "max-w-[88%] text-[7.15cqw] leading-[0.97] font-semibold tracking-[-0.055em]",
  },
};

const fontPresetSurfaces: Record<CarouselFontPresetId, FontPresetSurface> = {
  "editorial-contrast": {
    accentClass: "font-carousel-cormorant italic",
    bodyClass: "font-carousel-geist",
    chipClass: "font-carousel-geist tracking-[0.04em]",
    descriptionClass: "font-carousel-geist",
    metricClass: "font-carousel-cormorant",
    quoteClass: "font-carousel-cormorant italic",
    statementHighlightClass:
      "font-carousel-geist text-[2.6cqw] leading-[1.35] tracking-[0.24em]",
    statementTitleClass:
      "font-carousel-geist uppercase tracking-[-0.07em] font-semibold",
    titleClass: "font-carousel-geist",
  },
  "poster-impact": {
    accentClass: "font-carousel-bebas uppercase tracking-[0.02em]",
    bodyClass: "font-carousel-geist",
    chipClass: "font-carousel-geist tracking-[0.08em]",
    descriptionClass: "font-carousel-geist",
    metricClass: "font-carousel-bebas tracking-[0.03em]",
    quoteClass: "font-carousel-geist font-medium",
    statementHighlightClass:
      "font-carousel-geist text-[2.45cqw] leading-[1.35] tracking-[0.24em]",
    statementTitleClass:
      "font-carousel-bebas uppercase tracking-[0.01em] font-normal",
    titleClass: "font-carousel-bebas uppercase tracking-[0.01em]",
  },
  "sharp-grotesk": {
    accentClass: "font-carousel-space uppercase tracking-[-0.03em]",
    bodyClass: "font-carousel-geist",
    chipClass: "font-carousel-space tracking-[0.04em]",
    descriptionClass: "font-carousel-geist",
    metricClass: "font-carousel-space",
    quoteClass: "font-carousel-space",
    statementHighlightClass:
      "font-carousel-space text-[2.45cqw] leading-[1.3] tracking-[0.18em]",
    statementTitleClass:
      "font-carousel-space tracking-[-0.08em] font-semibold",
    titleClass: "font-carousel-space tracking-[-0.05em]",
  },
  "refined-serif": {
    accentClass: "font-carousel-cormorant italic tracking-[-0.05em]",
    bodyClass: "font-carousel-geist",
    chipClass: "font-carousel-geist tracking-[0.04em]",
    descriptionClass: "font-carousel-geist",
    metricClass: "font-carousel-cormorant",
    quoteClass: "font-carousel-cormorant italic",
    statementHighlightClass:
      "font-carousel-geist text-[2.45cqw] leading-[1.35] tracking-[0.22em]",
    statementTitleClass:
      "font-carousel-cormorant tracking-[-0.075em] font-semibold",
    titleClass: "font-carousel-cormorant tracking-[-0.055em]",
  },
  "modern-humanist": {
    accentClass: "font-carousel-space tracking-[-0.04em]",
    bodyClass: "font-carousel-geist",
    chipClass: "font-carousel-geist tracking-[0.04em]",
    descriptionClass: "font-carousel-geist",
    metricClass: "font-carousel-space",
    quoteClass: "font-carousel-geist italic",
    statementHighlightClass:
      "font-carousel-geist text-[2.45cqw] leading-[1.35] tracking-[0.2em]",
    statementTitleClass:
      "font-carousel-space tracking-[-0.065em] font-semibold",
    titleClass: "font-carousel-space tracking-[-0.05em]",
  },
};

export function InstagramCarousel({
  activeIndex,
  backgroundPreset,
  brand,
  carousel,
  fontPreset,
  onActiveIndexChange,
  platform,
  styleGroup,
  slideRefs,
}: InstagramCarouselProps) {
  const currentSlide = carousel.slides[activeIndex];
  const styleSurface = styleGroupSurfaces[styleGroup.id];
  const brandAccent = brand.accentColor || "#79d98c";
  const accentSoft = withAlpha(brandAccent, 0.12);
  const accentBorder = withAlpha(brandAccent, 0.28);
  const accentText = blendHex(brandAccent, "#ffffff", 0.18);

  if (platform === "tiktok") {
    return (
      <>
        <TikTokCarouselPreview
          accentSoft={accentSoft}
          accentText={accentText}
          activeIndex={activeIndex}
          backgroundPreset={backgroundPreset}
          brand={brand}
          brandAccent={brandAccent}
          carousel={carousel}
          currentSlide={currentSlide}
          fontPreset={fontPreset}
          onActiveIndexChange={onActiveIndexChange}
          slideRefs={slideRefs}
          styleGroup={styleGroup}
        />
        <HiddenExportSlides
          backgroundPreset={backgroundPreset}
          brand={brand}
          carousel={carousel}
          fontPreset={fontPreset}
          slideRefs={slideRefs}
          styleGroup={styleGroup}
        />
      </>
    );
  }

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
        <div
          className={cn(
            "flex items-center gap-3 rounded-full border px-3 py-1.5 backdrop-blur",
            styleSurface.previewBadge,
          )}
          style={{
            borderColor: accentBorder,
            boxShadow:
              styleGroup.id === "mono-luxe"
                ? undefined
                : `0 0 0 1px ${withAlpha(brandAccent, 0.08)}`,
          }}
        >
          <BrandAvatar brand={brand} className="size-8 rounded-full" />
          <div className="text-right">
            <p className="text-xs font-medium text-white">{brand.name}</p>
            <p
              className={cn(
                "text-[11px] uppercase tracking-[0.18em]",
                styleSurface.previewMeta,
              )}
              style={{ color: accentText }}
            >
              Marca activa
            </p>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "mx-auto w-full max-w-[520px] p-2.5 shadow-[0_24px_100px_rgba(0,0,0,0.42)]",
          styleSurface.previewShell,
        )}
        style={{
          borderColor: withAlpha(brandAccent, 0.14),
          boxShadow: `0 24px 100px ${withAlpha(brandAccent, 0.08)}`,
        }}
      >
        <div
          className={cn(
            "mx-auto max-w-[390px] overflow-hidden lg:flex lg:flex-col xl:max-w-[400px]",
            styleSurface.phoneFrame,
          )}
          style={{ borderColor: withAlpha(brandAccent, 0.2) }}
        >
          <div
            className={cn(
              "flex items-center justify-between px-4 py-3",
              styleSurface.previewTopBar,
            )}
          >
            <div className="flex items-center gap-3">
              <BrandAvatar brand={brand} className="size-8 rounded-full" />
              <div>
                <p className="text-sm font-medium text-white">{brand.name}</p>
                <p
                  className={cn("text-xs", styleSurface.previewMeta)}
                  style={{ color: blendHex(brandAccent, "#bfcac4", 0.28) }}
                >
                  Vista del carrusel
                </p>
              </div>
            </div>
            <RiMoreFill className="size-5 text-white" />
          </div>

          <div className="aspect-[1080/1350] min-h-[488px]">
            <InstagramSlide
              backgroundPreset={backgroundPreset}
              brand={brand}
              carousel={carousel}
              fontPreset={fontPreset}
              slide={currentSlide}
              styleGroup={styleGroup}
            />
          </div>

          <div className={cn("border-t px-4 py-3", styleSurface.previewTopBar)}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-white">
                <RiHeart3Line className="size-5" />
                <RiChat3Line className="size-5" />
                <RiSendPlaneLine className="size-5" />
              </div>
              <RiBookmarkLine className="size-5 text-white" />
            </div>

            <div className="mt-4 space-y-2">
              <p className={cn("text-xs", styleSurface.previewMeta)}>
                Le gusta a 142 personas
              </p>
              <p className="text-sm leading-6 text-white">
                <span className="mr-2 font-semibold">{brand.name}</span>
                {carousel.postCaption}
              </p>
              <p
                className={cn(
                  "text-sm leading-6",
                )}
                style={{ color: accentText }}
              >
                {carousel.hashtags.join(" ")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <PreviewNavigation
        accentSoft={accentSoft}
        activeIndex={activeIndex}
        brandAccent={brandAccent}
        carousel={carousel}
        onActiveIndexChange={onActiveIndexChange}
      />

      <HiddenExportSlides
        backgroundPreset={backgroundPreset}
        brand={brand}
        carousel={carousel}
        fontPreset={fontPreset}
        slideRefs={slideRefs}
        styleGroup={styleGroup}
      />
    </>
  );
}

function TikTokCarouselPreview({
  accentSoft,
  accentText,
  activeIndex,
  backgroundPreset,
  brand,
  brandAccent,
  carousel,
  currentSlide,
  fontPreset,
  onActiveIndexChange,
  styleGroup,
}: {
  accentSoft: string;
  accentText: string;
  activeIndex: number;
  backgroundPreset: CarouselBackgroundPreset;
  brand: BrandProfile;
  brandAccent: string;
  carousel: CarouselData;
  currentSlide: CarouselSlide;
  fontPreset: CarouselFontPreset;
  onActiveIndexChange: (index: number) => void;
  slideRefs: React.MutableRefObject<Array<HTMLDivElement | null>>;
  styleGroup: CarouselStyleGroup;
}) {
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
        <div
          className="rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
          style={{
            borderColor: withAlpha(brandAccent, 0.24),
            backgroundColor: withAlpha(brandAccent, 0.08),
            color: accentText,
          }}
        >
          TikTok preview
        </div>
      </div>

      <div
        className="mx-auto w-full max-w-[520px] rounded-[2rem] border bg-[#050607] p-3 shadow-[0_24px_100px_rgba(0,0,0,0.42)]"
        style={{
          borderColor: withAlpha(brandAccent, 0.12),
          boxShadow: `0 24px 100px ${withAlpha(brandAccent, 0.08)}`,
        }}
      >
        <div className="relative mx-auto aspect-[9/16] max-w-[340px] overflow-hidden rounded-[1.7rem] border border-white/10 bg-black">
          <div
            className="absolute inset-0 scale-110 blur-2xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.22) }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.45)_100%)]" />

          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-center gap-6 px-4 py-4 text-sm font-semibold text-white">
            <span className="text-white/58">Siguiendo</span>
            <span className="border-b border-white pb-1">Para ti</span>
          </div>

          <div className="absolute inset-x-[8%] top-[10.5%] bottom-[18%] overflow-hidden rounded-[1.25rem] border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.34)]">
            <InstagramSlide
              backgroundPreset={backgroundPreset}
              brand={brand}
              carousel={carousel}
              fontPreset={fontPreset}
              slide={currentSlide}
              styleGroup={styleGroup}
            />
          </div>

          <div className="absolute right-3 top-[25%] z-10 flex flex-col items-center gap-4 text-white">
            <BrandAvatar brand={brand} className="size-11 rounded-full" />
            <TikTokAction icon={<RiHeart3Line className="size-7" />} label="12.4K" />
            <TikTokAction icon={<RiChat3Line className="size-7" />} label="284" />
            <TikTokAction icon={<RiBookmarkLine className="size-7" />} label="2.1K" />
            <TikTokAction icon={<RiShareForwardLine className="size-7" />} label="Compartir" />
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 p-4 pr-20 text-white">
            <p className="text-sm font-semibold">@{sanitizeHandle(brand.name)}</p>
            <p className="mt-2 text-sm leading-6 text-white/90">{carousel.postCaption}</p>
            <p className="mt-2 text-sm leading-6" style={{ color: accentText }}>
              {carousel.hashtags.join(" ")}
            </p>
            <div
              className="mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs text-white/74"
              style={{
                borderColor: withAlpha(brandAccent, 0.2),
                backgroundColor: accentSoft,
              }}
            >
              <RiMusic2Line className="size-4" />
              <span>Original sound - {brand.name}</span>
            </div>
          </div>
        </div>
      </div>

      <PreviewNavigation
        accentSoft={accentSoft}
        activeIndex={activeIndex}
        brandAccent={brandAccent}
        carousel={carousel}
        onActiveIndexChange={onActiveIndexChange}
      />
    </>
  );
}

function HiddenExportSlides({
  backgroundPreset,
  brand,
  carousel,
  fontPreset,
  slideRefs,
  styleGroup,
}: {
  backgroundPreset: CarouselBackgroundPreset;
  brand: BrandProfile;
  carousel: CarouselData;
  fontPreset: CarouselFontPreset;
  slideRefs: React.MutableRefObject<Array<HTMLDivElement | null>>;
  styleGroup: CarouselStyleGroup;
}) {
  return (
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
          <InstagramSlide
            backgroundPreset={backgroundPreset}
            brand={brand}
            carousel={carousel}
            fontPreset={fontPreset}
            slide={slide}
            styleGroup={styleGroup}
          />
        </div>
      ))}
    </div>
  );
}

function PreviewNavigation({
  accentSoft,
  activeIndex,
  brandAccent,
  carousel,
  onActiveIndexChange,
}: {
  accentSoft: string;
  activeIndex: number;
  brandAccent: string;
  carousel: CarouselData;
  onActiveIndexChange: (index: number) => void;
}) {
  return (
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
            className={cn("size-2 rounded-full transition", "bg-white/18 hover:bg-white/34")}
            style={
              index === activeIndex
                ? {
                    backgroundColor: brandAccent,
                    boxShadow: `0 0 0 3px ${accentSoft}`,
                  }
                : undefined
            }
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
  );
}

function TikTokAction({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-white">{icon}</div>
      <span className="text-[11px] font-medium text-white/76">{label}</span>
    </div>
  );
}

function InstagramSlide({
  backgroundPreset,
  brand,
  carousel,
  fontPreset,
  slide,
  styleGroup,
}: {
  backgroundPreset: CarouselBackgroundPreset;
  brand: BrandProfile;
  carousel: CarouselData;
  fontPreset: CarouselFontPreset;
  slide: CarouselSlide;
  styleGroup: CarouselStyleGroup;
}) {
  const theme = slideThemes[carousel.theme];
  const styleSurface = styleGroupSurfaces[styleGroup.id];
  const fontSurface = fontPresetSurfaces[fontPreset.id];
  const brandAccent = brand.accentColor || "#79d98c";
  const accentBorder = withAlpha(brandAccent, 0.26);
  const accentText = blendHex(brandAccent, "#ffffff", 0.22);
  const isStatementSlide = slide.type === "cover" || slide.type === "cta";
  const displayHighlight =
    slide.type === "cta" && /public/i.test(slide.highlight) ? "" : slide.highlight;

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden [container-type:inline-size]",
        styleSurface.phoneShell,
        theme.shell,
        theme.text,
      )}
    >
      <div className={cn("absolute inset-0", theme.glow)} />
      {renderBackgroundPresetDecoration(backgroundPreset.id, brandAccent)}
      {renderBackgroundDecoration(slide.backgroundStyle, brandAccent)}
      {renderStyleGroupDecoration(styleGroup.id, brandAccent)}
      <div className={cn("absolute -right-[10%] top-[7%] h-[34%] w-[34%] rounded-full blur-3xl", theme.orb)} />
      <div
        className={cn(
          "absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_34%,rgba(255,255,255,0.08)_100%)]",
          styleSurface.slideOverlay,
        )}
      />

      <div className="relative flex h-full flex-col justify-between p-[8%]">
        <div className="flex items-center justify-end gap-4">
          <div
            className={cn(
              "flex items-center gap-[1.8cqw] rounded-full border px-[2%] py-[1.1%] backdrop-blur-sm",
              styleSurface.brandChip,
            )}
            style={{
              borderColor: accentBorder,
              backgroundColor: withAlpha(brandAccent, styleGroup.id === "mono-luxe" ? 0.06 : 0.12),
              color: accentText,
            }}
          >
            <BrandAvatar brand={brand} className="size-[4.8cqw] rounded-full" />
            <span className={cn("text-[2.1cqw] font-medium", fontSurface.chipClass)}>
              {brand.name}
            </span>
          </div>
        </div>

        <div
          className={cn(
            "mt-[8%] flex flex-1 flex-col",
            isStatementSlide ? "justify-center" : "justify-between",
          )}
        >
          <div className={cn(isStatementSlide ? "flex flex-1 flex-col items-center justify-center text-center" : "")}>
            {displayHighlight ? (
              <p
                className={cn(
                  "max-w-[84%] text-balance uppercase",
                  theme.accent,
                  fontSurface.statementHighlightClass,
                  isStatementSlide ? "mb-[4.4%] text-center" : "mb-[3.3%]",
                )}
                style={{ color: accentText }}
              >
                {displayHighlight}
              </p>
            ) : null}
            {isStatementSlide ? (
              <>
                <ImpactTitle
                  accentText={accentText}
                  brandAccent={brandAccent}
                  fontPresetId={fontPreset.id}
                  styleGroupId={styleGroup.id}
                  title={slide.title}
                />
                <p
                  className={cn(
                    "mx-auto mt-[5.4%] max-w-[80%] text-[2.75cqw] leading-[1.55]",
                    theme.copy,
                    fontSurface.descriptionClass,
                  )}
                >
                  {slide.description}
                </p>
                {slide.quote ? (
                  <p
                    className={cn(
                      "mx-auto mt-[6%] max-w-[74%] text-[2.45cqw] leading-[1.5]",
                      fontSurface.quoteClass,
                    )}
                    style={{ color: withAlpha(accentText, 0.88) }}
                  >
                    {slide.quote}
                  </p>
                ) : null}
              </>
            ) : (
              <>
                <h2 className={cn(styleSurface.title, fontSurface.titleClass)}>
                  {slide.title}
                </h2>
                <p
                  className={cn(
                    "mt-[4.8%]",
                    theme.copy,
                    styleSurface.description,
                    fontSurface.descriptionClass,
                  )}
                >
                  {slide.description}
                </p>
              </>
            )}
          </div>

          {renderSlideBody(
            slide,
            theme,
            styleSurface,
            brandAccent,
            accentText,
            fontSurface,
            isStatementSlide,
          )}
        </div>
      </div>
    </div>
  );
}

function renderSlideBody(
  slide: CarouselSlide,
  theme: SlideSurface,
  styleSurface: StyleGroupSurface,
  brandAccent: string,
  accentText: string,
  fontSurface: FontPresetSurface,
  isStatementSlide: boolean,
) {
  switch (slide.type) {
    case "story":
      return (
        <div
          className={cn(
            "mt-[7%] border p-[5.4%]",
            theme.panel,
            styleSurface.panel,
          )}
        >
          <p
            className={cn(
              "text-[4.9cqw] leading-[1.08] font-semibold tracking-[-0.03em]",
              fontSurface.titleClass,
            )}
          >
            {slide.quote || slide.description}
          </p>
          <div className="mt-[5%] grid gap-[2.6%]">
            {slide.bullets.map((bullet) => (
              <div key={bullet} className="flex items-center gap-[3%]">
                <span
                  className={cn("size-[0.8cqw] rounded-full", styleSurface.accentBullet)}
                  style={{ backgroundColor: brandAccent }}
                />
                <span
                  className={cn(
                    "text-[2.5cqw] leading-[1.35]",
                    theme.copy,
                    fontSurface.bodyClass,
                  )}
                >
                  {bullet}
                </span>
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
              className={cn(
                "flex items-start gap-[3.6%] border p-[4.2%]",
                theme.panel,
                styleSurface.panel,
              )}
            >
              <div
                className={cn(
                  "px-[2.7%] py-[1.1%] text-[2.1cqw] font-semibold uppercase tracking-[0.22em]",
                  styleSurface.frameworkIndex,
                )}
                style={{
                  borderColor: withAlpha(brandAccent, 0.26),
                  backgroundColor: withAlpha(brandAccent, 0.12),
                  color: blendHex(brandAccent, "#ffffff", 0.18),
                }}
              >
                0{bulletIndex + 1}
              </div>
              <p className={cn("text-[2.6cqw] leading-[1.35] text-white", fontSurface.bodyClass)}>
                {bullet}
              </p>
            </div>
          ))}
        </div>
      );
    case "proof":
      return (
        <div className="mt-[7%] grid grid-cols-[1.02fr_0.98fr] gap-[3.2%]">
          <div
            className={cn(
              "flex min-h-[34cqw] flex-col justify-between border p-[6.2%]",
              theme.panel,
              styleSurface.panel,
            )}
          >
            <div>
              <p className="text-[2.2cqw] uppercase tracking-[0.24em] text-white/48">
                dato clave
              </p>
              <p
                className={cn(
                  "mt-[5%] text-[8.8cqw] leading-none tracking-[-0.06em]",
                  styleSurface.metric,
                  fontSurface.metricClass,
                )}
                style={{ color: blendHex(brandAccent, "#ffffff", 0.18) }}
              >
                {slide.metricValue || slide.highlight || "4:5"}
              </p>
              <p
                className={cn(
                  "mt-[3.4%] max-w-[90%] text-[2.35cqw] leading-[1.45]",
                  theme.copy,
                  fontSurface.bodyClass,
                )}
              >
                {slide.metricLabel || "Formato optimizado para Instagram"}
              </p>
            </div>
            <div className="mt-[8%]">
              {renderProofChart(slide, brandAccent, accentText)}
            </div>
          </div>
          <div className="grid auto-rows-fr gap-[2.8%]">
            {slide.bullets.map((bullet) => (
              <div
                key={bullet}
                className={cn(
                  "flex min-h-[10.6cqw] items-center border px-[5.2%] py-[4.6%] text-[2.35cqw] leading-[1.42]",
                  theme.panel,
                  styleSurface.panel,
                  fontSurface.bodyClass,
                )}
              >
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
            <div
              key={bullet}
              className={cn(
                "flex items-center gap-[3%] border p-[4.2%]",
                theme.panel,
                styleSurface.panel,
              )}
            >
              <Sparkles
                className={cn("size-[3.4cqw] shrink-0", styleSurface.metric)}
                style={{ color: blendHex(brandAccent, "#ffffff", 0.18) }}
              />
              <span className={cn("text-[2.5cqw] leading-[1.35] text-white", fontSurface.bodyClass)}>
                {bullet}
              </span>
            </div>
          ))}
        </div>
      );
    case "cta":
      return isStatementSlide ? (
        <div className="mt-[8%] flex flex-wrap items-center justify-center gap-[2.2%]">
          {slide.bullets.map((bullet) => (
            <div
              key={bullet}
              className={cn(
                "rounded-full border px-[3.6%] py-[2.1%] text-[2.35cqw] font-medium",
                theme.panel,
                fontSurface.bodyClass,
              )}
              style={{
                borderColor: withAlpha(brandAccent, 0.24),
                backgroundColor: withAlpha(brandAccent, 0.1),
                color: accentText,
              }}
            >
              {bullet}
            </div>
          ))}
        </div>
      ) : (
        <div
          className={cn(
            "mt-[7%] flex items-end justify-between gap-[4%] border p-[5.4%]",
            theme.panel,
            styleSurface.panel,
          )}
        >
          <div>
            <p className="text-[2.15cqw] uppercase tracking-[0.24em] text-white/48">cierre</p>
            <p
              className={cn(
                "mt-[3.4%] max-w-[68%] text-[5.1cqw] leading-[1.02] font-semibold tracking-[-0.045em] text-white",
                fontSurface.titleClass,
              )}
            >
              {slide.highlight || "activa la idea"}
            </p>
          </div>
        </div>
      );
    case "cover":
    default:
      return isStatementSlide ? (
        <div className="mt-[8%] flex flex-wrap items-center justify-center gap-[2.2%]">
          {slide.bullets.map((bullet) => (
            <div
              key={bullet}
              className={cn(
                "rounded-full border px-[3.6%] py-[2.1%] text-[2.35cqw] font-medium",
                theme.panel,
                fontSurface.bodyClass,
              )}
              style={{
                borderColor: withAlpha(brandAccent, 0.24),
                backgroundColor: withAlpha(brandAccent, 0.1),
                color: accentText,
              }}
            >
              {bullet}
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-[7%] grid gap-[2.4%]">
          {slide.bullets.map((bullet) => (
            <div
              key={bullet}
              className={cn(
                "border px-[4.2%] py-[3.4%] text-[2.45cqw]",
                theme.panel,
                styleSurface.panel,
                fontSurface.bodyClass,
              )}
            >
              {bullet}
            </div>
          ))}
        </div>
      );
  }
}

function ImpactTitle({
  accentText,
  brandAccent,
  fontPresetId,
  styleGroupId,
  title,
}: {
  accentText: string;
  brandAccent: string;
  fontPresetId: CarouselFontPresetId;
  styleGroupId: CarouselStyleGroupId;
  title: string;
}) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const lines = splitTitleIntoLines(words);
  const accentIndices = pickAccentWordIndices(words);
  const fontSurface = fontPresetSurfaces[fontPresetId];
  const titleSize = getImpactTitleSize(title);

  return (
    <h2
      className={cn(
        "max-w-[92%] text-balance text-center leading-[0.92] text-white",
        fontSurface.statementTitleClass,
      )}
      style={{ fontSize: titleSize }}
    >
      {lines.map((line, lineIndex) => (
        <span key={`${line.join("-")}-${lineIndex}`} className="block">
          {line.map((word, wordIndex) => {
            const globalWordIndex =
              lines.slice(0, lineIndex).reduce((total, currentLine) => total + currentLine.length, 0) +
              wordIndex;
            const isAccentWord = accentIndices.has(globalWordIndex);

            return (
              <span
                key={`${word}-${globalWordIndex}`}
                className={cn(
                  "inline-block",
                  isAccentWord
                    ? cn(fontSurface.accentClass, getImpactAccentClass(styleGroupId))
                    : fontSurface.statementTitleClass,
                )}
                style={
                  isAccentWord
                    ? {
                        color: accentText,
                        textShadow: `0 0 28px ${withAlpha(brandAccent, 0.16)}`,
                      }
                    : undefined
                }
              >
                {word}
                {wordIndex < line.length - 1 ? "\u00A0" : ""}
              </span>
            );
          })}
        </span>
      ))}
    </h2>
  );
}

function renderProofChart(
  slide: CarouselSlide,
  brandAccent: string,
  accentText: string,
) {
  const metric = slide.metricValue || slide.highlight || "4:5";
  const numericValue = Number.parseFloat(metric.replace(/[^\d.]/g, "")) || 68;
  const chartVariant = getProofChartVariant(slide);

  switch (chartVariant) {
    case "line":
      return (
        <div className="rounded-[1.2rem] border border-white/8 bg-black/18 p-[4.4%]">
          <div className="flex h-[11cqw] items-end gap-[1.8%]">
            {[38, 52, 46, 64, 72, 88].map((value, index) => (
              <div key={`${value}-${index}`} className="flex flex-1 items-end">
                <div
                  className="w-full rounded-full"
                  style={{
                    height: `${value}%`,
                    backgroundColor:
                      index === 5 ? brandAccent : withAlpha(brandAccent, 0.24),
                  }}
                />
              </div>
            ))}
          </div>
          <div className="mt-[4%] flex items-center justify-between text-[1.85cqw] uppercase tracking-[0.22em] text-white/42">
            <span>antes</span>
            <span style={{ color: accentText }}>ahora</span>
          </div>
        </div>
      );
    case "bars":
      return (
        <div className="space-y-[2.4%] rounded-[1.2rem] border border-white/8 bg-black/18 p-[4.4%]">
          {[
            { label: "base", value: 42 },
            { label: "control", value: 68 },
            { label: "actual", value: Math.min(96, Math.max(58, numericValue)) },
          ].map((item, index) => (
            <div key={item.label}>
              <div className="mb-[1.6%] flex items-center justify-between text-[1.8cqw] uppercase tracking-[0.22em] text-white/44">
                <span>{item.label}</span>
                <span>{item.value}%</span>
              </div>
              <div className="h-[1.4cqw] rounded-full bg-white/8">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${item.value}%`,
                    backgroundColor:
                      index === 2 ? brandAccent : withAlpha(brandAccent, 0.36),
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      );
    case "donut":
    default: {
      const progress = Math.min(100, Math.max(18, numericValue));
      return (
        <div className="flex items-center gap-[4%] rounded-[1.2rem] border border-white/8 bg-black/18 p-[4.4%]">
          <div
            className="relative h-[10.4cqw] w-[10.4cqw] rounded-full"
            style={{
              backgroundImage: `conic-gradient(${brandAccent} 0 ${progress}%, rgba(255,255,255,0.08) ${progress}% 100%)`,
            }}
          >
            <div className="absolute inset-[18%] rounded-full bg-[#07100c]" />
          </div>
          <div>
            <p className="text-[1.8cqw] uppercase tracking-[0.22em] text-white/42">
              lectura
            </p>
            <p className="mt-[1.4%] text-[2.2cqw] leading-[1.35]" style={{ color: accentText }}>
              Valor principal con soporte visual rapido.
            </p>
          </div>
        </div>
      );
    }
  }
}

function renderBackgroundPresetDecoration(
  backgroundPresetId: CarouselBackgroundPresetId,
  brandAccent: string,
) {
  switch (backgroundPresetId) {
    case "editorial-grid":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#050607_0%,#0d1110_100%)]" />
          <div className="absolute inset-0 opacity-28 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:7.5%_7.5%]" />
          <div
            className="absolute inset-y-[8%] left-[14%] w-px"
            style={{ backgroundColor: withAlpha(brandAccent, 0.16) }}
          />
        </>
      );
    case "spotlight-velvet":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#050506_0%,#0b0d0d_100%)]" />
          <div className="absolute inset-[8%] rounded-[3rem] bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1),_transparent_34%)] opacity-75" />
          <div
            className="absolute right-[6%] top-[10%] h-[22cqw] w-[22cqw] rounded-full blur-3xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.16) }}
          />
        </>
      );
    case "pattern-wave":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#050607_0%,#0c0f10_100%)]" />
          <div className="absolute inset-0 opacity-26 [background-image:radial-gradient(circle_at_50%_50%,transparent_46%,rgba(255,255,255,0.08)_47%,transparent_48%),radial-gradient(circle_at_50%_50%,transparent_58%,rgba(121,217,140,0.08)_59%,transparent_60%)] [background-size:30cqw_30cqw]" />
        </>
      );
    case "data-noise":
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#050607_0%,#0d1110_100%)]" />
          <div className="absolute inset-0 opacity-28 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:12px_12px]" />
          <div
            className="absolute right-[-6%] top-[10%] h-[24cqw] w-[24cqw] rounded-full blur-3xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.18) }}
          />
          <div
            className="absolute left-[10%] bottom-[12%] h-[18cqw] w-px"
            style={{ backgroundColor: withAlpha(brandAccent, 0.16) }}
          />
        </>
      );
    case "brand-aurora":
    default:
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#050607_0%,#0b0f0c_100%)]" />
          <div className="absolute inset-0 opacity-16 [background-image:linear-gradient(120deg,rgba(255,255,255,0.08)_0,transparent_34%,rgba(255,255,255,0.06)_68%,transparent_100%)]" />
          <div
            className="absolute left-[-8%] top-[10%] h-[26cqw] w-[26cqw] rounded-full blur-3xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.18) }}
          />
          <div className="absolute right-[-8%] bottom-[10%] h-[24cqw] w-[24cqw] rounded-full bg-white/8 blur-3xl" />
        </>
      );
  }
}

function renderBackgroundDecoration(
  backgroundStyle: BackgroundStyle,
  brandAccent: string,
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
          <div
            className="absolute bottom-[12%] right-[10%] h-[20cqw] w-[20cqw] rounded-full blur-3xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.12) }}
          />
        </>
      );
    case "halo":
      return (
        <>
          <div className="absolute inset-[14%] rounded-full border border-white/8" />
          <div className="absolute inset-[22%] rounded-full border border-white/6" />
          <div
            className="absolute inset-[30%] rounded-full border"
            style={{ borderColor: withAlpha(brandAccent, 0.14) }}
          />
        </>
      );
    case "rays":
      return (
        <>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `conic-gradient(from 200deg at 50% 50%, transparent 0deg, ${withAlpha(brandAccent, 0.22)} 44deg, transparent 90deg, rgba(255,255,255,0.08) 120deg, transparent 180deg, ${withAlpha(brandAccent, 0.16)} 228deg, transparent 320deg)`,
            }}
          />
          <div
            className="absolute left-[46%] top-0 h-full w-px"
            style={{ backgroundColor: withAlpha(brandAccent, 0.24) }}
          />
        </>
      );
    case "mesh":
    default:
      return (
        <>
          <div
            className="absolute left-[-8%] top-[24%] h-[28cqw] w-[28cqw] rounded-full blur-3xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.1) }}
          />
          <div className="absolute right-[-10%] bottom-[10%] h-[26cqw] w-[26cqw] rounded-full bg-white/7 blur-3xl" />
        </>
      );
  }
}

function renderStyleGroupDecoration(
  styleGroupId: CarouselStyleGroupId,
  brandAccent: string,
) {
  switch (styleGroupId) {
    case "editorial-noir":
      return (
        <>
          <div
            className="absolute -left-[10%] top-[4%] h-[18cqw] w-[18cqw] rounded-full blur-3xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.28) }}
          />
          <div
            className="absolute -right-[8%] bottom-[4%] h-[22cqw] w-[22cqw] rounded-full blur-3xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.3) }}
          />
          <div
            className="absolute inset-x-[6%] bottom-[7%] h-px bg-gradient-to-r from-transparent to-transparent"
            style={{
              backgroundImage: `linear-gradient(to right, transparent, ${withAlpha(brandAccent, 0.34)}, transparent)`,
            }}
          />
        </>
      );
    case "signal-grid":
      return (
        <>
          <div
            className="absolute inset-[6%] border"
            style={{ borderColor: withAlpha(brandAccent, 0.12) }}
          />
          <div
            className="absolute left-[9%] top-[18%] h-[24%] w-px"
            style={{ backgroundColor: withAlpha(brandAccent, 0.18) }}
          />
          <div
            className="absolute right-[12%] top-[10%] h-[36%] w-px"
            style={{ backgroundColor: withAlpha(brandAccent, 0.14) }}
          />
          <div
            className="absolute inset-x-[12%] bottom-[24%] h-px"
            style={{ backgroundColor: withAlpha(brandAccent, 0.18) }}
          />
          <div
            className="absolute left-[12%] top-[14%] h-[12cqw] w-[12cqw] rounded-full border blur-[1px]"
            style={{
              borderColor: withAlpha(brandAccent, 0.18),
              backgroundColor: withAlpha(brandAccent, 0.04),
            }}
          />
          <div
            className="absolute left-[15.8%] top-[17.8%] h-[4.5cqw] w-[4.5cqw] rounded-full blur-xl"
            style={{ backgroundColor: withAlpha(brandAccent, 0.18) }}
          />
          <Plus
            className="absolute right-[14%] top-[18%] size-[3.8cqw]"
            style={{ color: withAlpha(brandAccent, 0.65) }}
          />
          <Plus
            className="absolute right-[20%] bottom-[18%] size-[3.2cqw]"
            style={{ color: withAlpha(brandAccent, 0.42) }}
          />
          <div
            className="absolute bottom-[9%] left-[9%] rounded-full border bg-[#08110d]/80 px-[2.2%] py-[0.8%] text-[1.8cqw] uppercase tracking-[0.26em]"
            style={{
              borderColor: withAlpha(brandAccent, 0.18),
              color: withAlpha(blendHex(brandAccent, "#ffffff", 0.18), 0.72),
            }}
          >
            grid
          </div>
        </>
      );
    case "mono-luxe":
      return (
        <>
          <div className="absolute inset-[10%] rounded-full border border-white/10" />
          <div className="absolute inset-[18%] rounded-full border border-white/7" />
          <div className="absolute inset-[26%] rounded-full border border-[#cfd8e3]/8" />
          <div className="absolute left-[14%] top-[16%] h-[18cqw] w-[18cqw] rounded-full bg-white/6 blur-3xl" />
          <div className="absolute right-[12%] bottom-[14%] h-[20cqw] w-[20cqw] rounded-full bg-[#cbd5e1]/10 blur-3xl" />
          <CircleDashed className="absolute right-[16%] top-[18%] size-[7cqw] text-white/24" />
          <Plus className="absolute left-[18%] bottom-[20%] size-[3.6cqw] text-white/30" />
          <div className="absolute left-[50%] top-[8%] h-[84%] w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        </>
      );
    default:
      return null;
  }
}

function BrandAvatar({
  brand,
  className,
}: {
  brand: BrandProfile;
  className: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-white/10 bg-[#142017] shadow-[0_10px_30px_rgba(0,0,0,0.2)]",
        className,
      )}
    >
      <Image
        alt={`Logo de ${brand.name}`}
        className="object-cover"
        fill
        sizes="64px"
        src={brand.logoDataUrl}
        unoptimized
      />
    </div>
  );
}

function splitTitleIntoLines(words: string[]) {
  if (words.length <= 3) {
    return [words];
  }

  const targetLineCount = words.length >= 9 ? 3 : 2;
  const totalCharacters = words.join(" ").length;
  const targetCharactersPerLine = Math.ceil(totalCharacters / targetLineCount);
  const lines: string[][] = [];
  let currentLine: string[] = [];
  let currentLength = 0;

  words.forEach((word, index) => {
    const projectedLength = currentLength + word.length + (currentLine.length ? 1 : 0);
    const remainingWords = words.length - index;
    const remainingLines = targetLineCount - lines.length;
    const shouldBreak =
      currentLine.length > 0 &&
      projectedLength > targetCharactersPerLine &&
      remainingWords >= remainingLines;

    if (shouldBreak) {
      lines.push(currentLine);
      currentLine = [word];
      currentLength = word.length;
      return;
    }

    currentLine.push(word);
    currentLength = projectedLength;
  });

  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  return lines;
}

function pickAccentWordIndices(words: string[]) {
  const stopWords = new Set([
    "a",
    "al",
    "con",
    "de",
    "del",
    "el",
    "en",
    "es",
    "esta",
    "la",
    "las",
    "lo",
    "los",
    "para",
    "por",
    "que",
    "se",
    "tu",
    "un",
    "una",
    "y",
  ]);

  const meaningfulWords = words
    .map((word, index) => ({
      index,
      score: stopWords.has(word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""))
        ? 0
        : word.replace(/[^\p{L}\p{N}]/gu, "").length,
    }))
    .filter((entry) => entry.score >= 4)
    .sort((left, right) => right.score - left.score)
    .slice(0, 2)
    .map((entry) => entry.index);

  if (meaningfulWords.length > 0) {
    return new Set(meaningfulWords);
  }

  return new Set([Math.max(0, Math.floor(words.length / 2))]);
}

function getImpactAccentClass(styleGroupId: CarouselStyleGroupId) {
  switch (styleGroupId) {
    case "signal-grid":
      return "font-sans uppercase tracking-[-0.05em]";
    case "mono-luxe":
      return "font-serif italic tracking-[-0.06em]";
    case "editorial-noir":
    default:
      return "font-serif italic tracking-[-0.065em]";
  }
}

function getImpactTitleSize(title: string) {
  const titleLength = title.trim().length;

  if (titleLength > 58) {
    return "6.7cqw";
  }

  if (titleLength > 44) {
    return "7.4cqw";
  }

  return "8.6cqw";
}

function getProofChartVariant(slide: CarouselSlide) {
  const signal = `${slide.title} ${slide.metricLabel} ${slide.description}`.toLowerCase();

  if (
    slide.metricValue.includes("%") ||
    signal.includes("porcentaje") ||
    signal.includes("ratio")
  ) {
    return "donut";
  }

  if (
    signal.includes("hora") ||
    signal.includes("dia") ||
    signal.includes("semana") ||
    signal.includes("tiempo") ||
    signal.includes("48h")
  ) {
    return "line";
  }

  return "bars";
}

function withAlpha(hexColor: string, alpha: number) {
  const { blue, green, red } = hexToRgb(hexColor);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function blendHex(hexColor: string, targetHexColor: string, ratio: number) {
  const source = hexToRgb(hexColor);
  const target = hexToRgb(targetHexColor);

  return rgbToHex(
    Math.round(source.red + (target.red - source.red) * ratio),
    Math.round(source.green + (target.green - source.green) * ratio),
    Math.round(source.blue + (target.blue - source.blue) * ratio),
  );
}

function hexToRgb(hexColor: string) {
  const normalizedHex = hexColor.replace("#", "");
  const safeHex =
    normalizedHex.length === 3
      ? normalizedHex
          .split("")
          .map((chunk) => `${chunk}${chunk}`)
          .join("")
      : normalizedHex.padEnd(6, "0").slice(0, 6);

  return {
    red: Number.parseInt(safeHex.slice(0, 2), 16),
    green: Number.parseInt(safeHex.slice(2, 4), 16),
    blue: Number.parseInt(safeHex.slice(4, 6), 16),
  };
}

function rgbToHex(red: number, green: number, blue: number) {
  return `#${[red, green, blue]
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;
}

function sanitizeHandle(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 20);
}
