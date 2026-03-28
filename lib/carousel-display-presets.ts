export const carouselFontPresetIds = [
  "editorial-contrast",
  "poster-impact",
  "sharp-grotesk",
  "refined-serif",
  "modern-humanist",
] as const;

export type CarouselFontPresetId = (typeof carouselFontPresetIds)[number];

export type CarouselFontPreset = {
  id: CarouselFontPresetId;
  name: string;
  eyebrow: string;
  description: string;
  previewTitle: string;
  previewAccent: string;
};

export const carouselBackgroundPresetIds = [
  "brand-aurora",
  "editorial-grid",
  "spotlight-velvet",
  "pattern-wave",
  "data-noise",
] as const;

export type CarouselBackgroundPresetId =
  (typeof carouselBackgroundPresetIds)[number];

export type CarouselBackgroundPreset = {
  id: CarouselBackgroundPresetId;
  name: string;
  eyebrow: string;
  description: string;
  previewClassName: string;
};

export const carouselGlowPresetIds = [
  "brand-aurora",
  "halo-beam",
  "corner-bloom",
  "velvet-haze",
] as const;

export type CarouselGlowPresetId = (typeof carouselGlowPresetIds)[number];

export type CarouselGlowPreset = {
  id: CarouselGlowPresetId;
  name: string;
  eyebrow: string;
  description: string;
  previewClassName: string;
};

export const CAROUSEL_FONT_PRESET_STORAGE_KEY =
  "publication-pr.carousel-font-preset";
export const CAROUSEL_BACKGROUND_PRESET_STORAGE_KEY =
  "publication-pr.carousel-background-preset";
export const CAROUSEL_GLOW_PRESET_STORAGE_KEY =
  "publication-pr.carousel-glow-preset";

export const carouselFontPresets: CarouselFontPreset[] = [
  {
    id: "editorial-contrast",
    name: "Editorial Contrast",
    eyebrow: "Serif + sans",
    description: "Titulos con tension editorial y remates finos para palabras clave.",
    previewTitle: "Riesgo real",
    previewAccent: "ahora",
  },
  {
    id: "poster-impact",
    name: "Poster Impact",
    eyebrow: "Condensed + punch",
    description: "Mas contundente, compacto y pensado para titulares que golpean rapido.",
    previewTitle: "Impacto",
    previewAccent: "medible",
  },
  {
    id: "sharp-grotesk",
    name: "Sharp Grotesk",
    eyebrow: "Tech + clean",
    description: "Corte mas tecnico, limpio y muy legible para piezas de producto o datos.",
    previewTitle: "Control",
    previewAccent: "claro",
  },
  {
    id: "refined-serif",
    name: "Refined Serif",
    eyebrow: "Luxury + calm",
    description: "Menos agresivo, mas sofisticado y con contraste sobrio para marca premium.",
    previewTitle: "Vision",
    previewAccent: "firme",
  },
  {
    id: "modern-humanist",
    name: "Modern Humanist",
    eyebrow: "Clean + warm",
    description: "Equilibrio entre claridad moderna y una voz mas amable para piezas informativas.",
    previewTitle: "Señal",
    previewAccent: "clara",
  },
];

export const carouselBackgroundPresets: CarouselBackgroundPreset[] = [
  {
    id: "brand-aurora",
    name: "Aurora Mesh",
    eyebrow: "Gradient",
    description: "Gradiente suave con luz de marca y atmosfera limpia para casi cualquier tema.",
    previewClassName:
      "bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.08),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(121,217,140,0.16),_transparent_24%),linear-gradient(180deg,#060708_0%,#0d1110_100%)]",
  },
  {
    id: "editorial-grid",
    name: "Editorial Grid",
    eyebrow: "Pattern",
    description: "Reticula fina y tension editorial para composiciones mas estructuradas.",
    previewClassName:
      "bg-[linear-gradient(180deg,#07090a_0%,#0d1011_100%)] before:absolute before:inset-0 before:opacity-40 before:[background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] before:[background-size:14px_14px]",
  },
  {
    id: "spotlight-velvet",
    name: "Radial Focus",
    eyebrow: "Glow",
    description: "Centro mas calmado y teatral para slides con titulo o dato dominante.",
    previewClassName:
      "bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(121,217,140,0.12),_transparent_28%),linear-gradient(180deg,#050506_0%,#0a0c0d_100%)]",
  },
  {
    id: "pattern-wave",
    name: "Orbit Wave",
    eyebrow: "Pattern",
    description: "Curvas finas y ritmo grafico para slides con sensacion mas dinamica.",
    previewClassName:
      "bg-[linear-gradient(180deg,#060708_0%,#0c0f10_100%)] before:absolute before:inset-0 before:opacity-35 before:[background-image:radial-gradient(circle_at_50%_50%,transparent_46%,rgba(255,255,255,0.08)_47%,transparent_48%),radial-gradient(circle_at_50%_50%,transparent_58%,rgba(121,217,140,0.08)_59%,transparent_60%)] before:[background-size:160px_160px]",
  },
  {
    id: "data-noise",
    name: "Data Noise",
    eyebrow: "Mixed",
    description: "Patron sutil, barras de luz y profundidad tecnica para slides mas analiticos.",
    previewClassName:
      "bg-[linear-gradient(180deg,#050607_0%,#0d1110_100%)] before:absolute before:inset-0 before:opacity-28 before:[background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] before:[background-size:12px_12px] after:absolute after:right-[-6%] after:top-[10%] after:h-[92px] after:w-[92px] after:rounded-full after:bg-[#79d98c]/28 after:blur-3xl",
  },
];

export const carouselGlowPresets: CarouselGlowPreset[] = [
  {
    id: "brand-aurora",
    name: "Brand Aurora",
    eyebrow: "Glow",
    description: "Dos glows abiertos con color de marca para energia suave.",
    previewClassName:
      "bg-[linear-gradient(180deg,#050607_0%,#0c1010_100%)] after:absolute after:left-[-10%] after:top-[10%] after:h-[90px] after:w-[90px] after:rounded-full after:bg-[#79d98c]/30 after:blur-3xl before:absolute before:right-[-10%] before:bottom-[10%] before:h-[90px] before:w-[90px] before:rounded-full before:bg-white/12 before:blur-3xl",
  },
  {
    id: "halo-beam",
    name: "Halo Beam",
    eyebrow: "Glow",
    description: "Halo central y eje luminoso para slides mas protagonicos.",
    previewClassName:
      "bg-[linear-gradient(180deg,#050607_0%,#0b0e0f_100%)] before:absolute before:inset-[18%] before:rounded-full before:border before:border-white/12 after:absolute after:left-1/2 after:top-[12%] after:h-[76%] after:w-px after:-translate-x-1/2 after:bg-white/20",
  },
  {
    id: "corner-bloom",
    name: "Corner Bloom",
    eyebrow: "Glow",
    description: "Luces concentradas en esquinas para mas tension visual.",
    previewClassName:
      "bg-[linear-gradient(180deg,#050607_0%,#0b0f0d_100%)] after:absolute after:right-[-8%] after:top-[-4%] after:h-[84px] after:w-[84px] after:rounded-full after:bg-[#79d98c]/34 after:blur-3xl before:absolute before:left-[-8%] before:bottom-[-6%] before:h-[84px] before:w-[84px] before:rounded-full before:bg-white/12 before:blur-3xl",
  },
  {
    id: "velvet-haze",
    name: "Velvet Haze",
    eyebrow: "Glow",
    description: "Neblina mas uniforme y teatral, menos puntos de luz evidentes.",
    previewClassName:
      "bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08),_transparent_28%),linear-gradient(180deg,#050506_0%,#0a0c0d_100%)] after:absolute after:inset-[12%] after:rounded-[1rem] after:bg-white/[0.04] after:blur-2xl",
  },
];

export function getCarouselFontPreset(fontPresetId: CarouselFontPresetId) {
  return (
    carouselFontPresets.find((preset) => preset.id === fontPresetId) ??
    carouselFontPresets[0]
  );
}

export function getCarouselBackgroundPreset(
  backgroundPresetId: CarouselBackgroundPresetId,
) {
  return (
    carouselBackgroundPresets.find((preset) => preset.id === backgroundPresetId) ??
    carouselBackgroundPresets[0]
  );
}

export function getCarouselGlowPreset(glowPresetId: CarouselGlowPresetId) {
  return (
    carouselGlowPresets.find((preset) => preset.id === glowPresetId) ??
    carouselGlowPresets[0]
  );
}

export function isCarouselFontPresetId(
  value: string | null | undefined,
): value is CarouselFontPresetId {
  if (!value) {
    return false;
  }

  return carouselFontPresetIds.includes(value as CarouselFontPresetId);
}

export function isCarouselBackgroundPresetId(
  value: string | null | undefined,
): value is CarouselBackgroundPresetId {
  if (!value) {
    return false;
  }

  return carouselBackgroundPresetIds.includes(
    value as CarouselBackgroundPresetId,
  );
}

export function isCarouselGlowPresetId(
  value: string | null | undefined,
): value is CarouselGlowPresetId {
  if (!value) {
    return false;
  }

  return carouselGlowPresetIds.includes(value as CarouselGlowPresetId);
}
