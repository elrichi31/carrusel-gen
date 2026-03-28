"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { toPng } from "html-to-image";
import JSZip from "jszip";
import {
  ArrowRight,
  Download,
  Eye,
  LoaderCircle,
  Sparkles,
  WandSparkles,
} from "lucide-react";

import { InstagramCarousel } from "@/components/instagram-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  BRAND_PROFILE_STORAGE_KEY,
  type BrandProfile,
} from "@/lib/brand-profile";
import {
  CAROUSEL_BACKGROUND_PRESET_STORAGE_KEY,
  CAROUSEL_FONT_PRESET_STORAGE_KEY,
  carouselBackgroundPresets,
  carouselFontPresets,
  getCarouselBackgroundPreset,
  getCarouselFontPreset,
  isCarouselBackgroundPresetId,
  isCarouselFontPresetId,
  type CarouselBackgroundPreset,
  type CarouselBackgroundPresetId,
  type CarouselFontPreset,
  type CarouselFontPresetId,
} from "@/lib/carousel-display-presets";
import {
  getCarouselStyleGroup,
} from "@/lib/carousel-style-groups";
import { carouselSchema, type CarouselData } from "@/lib/carousel-schema";
import { sampleCarousel } from "@/lib/sample-carousel";
import { cn } from "@/lib/utils";

const examplePrompts = [
  "Crea un carrusel de 5 slides para vender servicios de branding en Instagram sin sonar generico.",
  "Haz un carrusel de 6 slides sobre errores al lanzar una tienda online con ejemplos claros y cierre con CTA.",
  "Quiero un carrusel sobre como un creador puede convertir seguidores en clientes con una oferta simple.",
];

export function CarouselStudio({
  initialCarousel = sampleCarousel,
  isConfigured,
  modelLabel,
}: {
  initialCarousel?: CarouselData;
  isConfigured: boolean;
  modelLabel: string;
}) {
  const [carousel, setCarousel] = useState(initialCarousel);
  const [prompt, setPrompt] = useState(examplePrompts[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [brandError, setBrandError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [previewPlatform, setPreviewPlatform] = useState<"instagram" | "tiktok">(
    "instagram",
  );
  const [brandProfile, setBrandProfile] = useState<BrandProfile | null>(null);
  const [brandNameInput, setBrandNameInput] = useState("");
  const [brandLogoInput, setBrandLogoInput] = useState<string | null>(null);
  const [selectedFontPresetId, setSelectedFontPresetId] =
    useState<CarouselFontPresetId>("editorial-contrast");
  const [selectedBackgroundPresetId, setSelectedBackgroundPresetId] =
    useState<CarouselBackgroundPresetId>("brand-aurora");
  const [brandColorDraft, setBrandColorDraft] = useState("#79d98c");
  const [isBrandColorModalOpen, setIsBrandColorModalOpen] = useState(false);
  const [isFontModalOpen, setIsFontModalOpen] = useState(false);
  const [isBackgroundModalOpen, setIsBackgroundModalOpen] = useState(false);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const selectedStyleGroup = getCarouselStyleGroup("editorial-noir");
  const selectedFontPreset = getCarouselFontPreset(selectedFontPresetId);
  const selectedBackgroundPreset = getCarouselBackgroundPreset(
    selectedBackgroundPresetId,
  );

  useEffect(() => {
    const storedBrand = window.localStorage.getItem(BRAND_PROFILE_STORAGE_KEY);
    const storedFontPreset = window.localStorage.getItem(
      CAROUSEL_FONT_PRESET_STORAGE_KEY,
    );
    const storedBackgroundPreset = window.localStorage.getItem(
      CAROUSEL_BACKGROUND_PRESET_STORAGE_KEY,
    );

    if (!storedBrand) {
      if (isCarouselFontPresetId(storedFontPreset)) {
        setSelectedFontPresetId(storedFontPreset);
      }
      if (isCarouselBackgroundPresetId(storedBackgroundPreset)) {
        setSelectedBackgroundPresetId(storedBackgroundPreset);
      }
      setIsHydrated(true);
      return;
    }

    void hydrateStoredPreferences(
      storedBrand,
      storedFontPreset,
      storedBackgroundPreset,
    );
  }, []);

  async function hydrateStoredPreferences(
    storedBrand: string,
    storedFontPreset: string | null,
    storedBackgroundPreset: string | null,
  ) {
    try {
      const parsedBrand = JSON.parse(storedBrand) as BrandProfile;

      if (parsedBrand.name && parsedBrand.logoDataUrl) {
        const extractedPalette = await extractBrandPalette(parsedBrand.logoDataUrl);
        const normalizedBrand = {
          ...parsedBrand,
          accentColor: parsedBrand.accentColor || extractedPalette[0] || "#79d98c",
          palette:
            parsedBrand.palette && parsedBrand.palette.length > 0
              ? parsedBrand.palette
              : extractedPalette,
        };

        if (
          !parsedBrand.accentColor ||
          !parsedBrand.palette ||
          parsedBrand.palette.length === 0
        ) {
          window.localStorage.setItem(
            BRAND_PROFILE_STORAGE_KEY,
            JSON.stringify(normalizedBrand),
          );
        }

        setBrandProfile(normalizedBrand);
        setBrandNameInput(normalizedBrand.name);
        setBrandLogoInput(normalizedBrand.logoDataUrl);
        setBrandColorDraft(normalizedBrand.accentColor);
      } else {
        window.localStorage.removeItem(BRAND_PROFILE_STORAGE_KEY);
      }

      if (isCarouselFontPresetId(storedFontPreset)) {
        setSelectedFontPresetId(storedFontPreset);
      } else if (storedFontPreset) {
        window.localStorage.removeItem(CAROUSEL_FONT_PRESET_STORAGE_KEY);
      }

      if (isCarouselBackgroundPresetId(storedBackgroundPreset)) {
        setSelectedBackgroundPresetId(storedBackgroundPreset);
      } else if (storedBackgroundPreset) {
        window.localStorage.removeItem(CAROUSEL_BACKGROUND_PRESET_STORAGE_KEY);
      }
    } catch {
      window.localStorage.removeItem(BRAND_PROFILE_STORAGE_KEY);
      window.localStorage.removeItem(CAROUSEL_FONT_PRESET_STORAGE_KEY);
      window.localStorage.removeItem(CAROUSEL_BACKGROUND_PRESET_STORAGE_KEY);
    } finally {
      setIsHydrated(true);
    }
  }

  async function generateCarousel() {
    if (!brandProfile) {
      setError("Primero guarda el nombre de tu marca y una imagen de tu logo.");
      return;
    }

    setError(null);
    setIsGenerating(true);

    try {
      const response = await fetch("/api/carousel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          brandName: brandProfile.name,
          styleGroup: "editorial-noir",
          prompt,
        }),
      });

      const payload = (await response.json()) as
        | { carousel: CarouselData }
        | { error: string };

      console.log("[carousel] HTTP status:", response.status);
      console.log("[carousel] client payload:", payload);

      if (!response.ok || !("carousel" in payload)) {
        throw new Error(
          "error" in payload ? payload.error : "No se pudo generar el carrusel.",
        );
      }

      const nextCarousel = carouselSchema.parse(payload.carousel);
      setCarousel(nextCarousel);
      setActiveIndex(0);
    } catch (caughtError) {
      console.error("[carousel] client error:", caughtError);
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Ocurrio un error inesperado al generar el carrusel.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleExport() {
    setError(null);
    setIsExporting(true);

    try {
      const zip = new JSZip();
      const baseName = sanitizeFileName(carousel.exportTitle);
      const usedFileNames = new Set<string>();

      for (let index = 0; index < carousel.slides.length; index += 1) {
        const node = slideRefs.current[index];

        if (!node) {
          throw new Error("No encontre una slide lista para exportar.");
        }

        const dataUrl = await toPng(node, {
          cacheBust: true,
          pixelRatio: 2,
        });

        zip.file(
          createSlideFileName(baseName, carousel.slides[index]?.title ?? "", usedFileNames),
          dataUrl.split(",")[1] ?? "",
          { base64: true },
        );
      }

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");

      anchor.href = url;
      anchor.download = `${baseName}.zip`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "No se pudo exportar el carrusel.",
      );
    } finally {
      setIsExporting(false);
    }
  }

  async function handleBrandLogoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setBrandError("Sube una imagen valida para el logo.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setBrandError("El logo debe pesar menos de 2 MB para poder guardarlo localmente.");
      return;
    }

    try {
      const nextLogo = await readFileAsDataUrl(file);
      setBrandLogoInput(nextLogo);
      setBrandError(null);
    } catch {
      setBrandError("No pude leer la imagen del logo. Prueba con otro archivo.");
    } finally {
      event.target.value = "";
    }
  }

  function handleSaveBrand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void saveBrandProfile();
  }

  async function saveBrandProfile() {
    const nextBrandName = brandNameInput.trim();

    if (nextBrandName.length < 2) {
      setBrandError("Escribe el nombre de tu marca antes de continuar.");
      return;
    }

    if (!brandLogoInput) {
      setBrandError("Sube una imagen de tu logo antes de continuar.");
      return;
    }

    const palette = await extractBrandPalette(brandLogoInput);
    const accentColor = palette[0] || "#79d98c";
    const nextBrandProfile: BrandProfile = {
      accentColor,
      palette,
      name: nextBrandName,
      logoDataUrl: brandLogoInput,
    };

    window.localStorage.setItem(
      BRAND_PROFILE_STORAGE_KEY,
      JSON.stringify(nextBrandProfile),
    );
    setBrandProfile(nextBrandProfile);
    setBrandNameInput(nextBrandName);
    setBrandColorDraft(nextBrandProfile.accentColor);
    setBrandError(null);
  }

  function handleClearBrand() {
    window.localStorage.removeItem(BRAND_PROFILE_STORAGE_KEY);
    window.localStorage.removeItem(CAROUSEL_FONT_PRESET_STORAGE_KEY);
    window.localStorage.removeItem(CAROUSEL_BACKGROUND_PRESET_STORAGE_KEY);
    setBrandProfile(null);
    setBrandNameInput("");
    setBrandLogoInput(null);
    setBrandColorDraft("#79d98c");
    setSelectedFontPresetId("editorial-contrast");
    setSelectedBackgroundPresetId("brand-aurora");
    setBrandError(null);
    setError(null);
  }

  function handleFontPresetSelect(fontPresetId: CarouselFontPresetId) {
    window.localStorage.setItem(CAROUSEL_FONT_PRESET_STORAGE_KEY, fontPresetId);
    setSelectedFontPresetId(fontPresetId);
    setIsFontModalOpen(false);
  }

  function handleBackgroundPresetSelect(
    backgroundPresetId: CarouselBackgroundPresetId,
  ) {
    window.localStorage.setItem(
      CAROUSEL_BACKGROUND_PRESET_STORAGE_KEY,
      backgroundPresetId,
    );
    setSelectedBackgroundPresetId(backgroundPresetId);
    setIsBackgroundModalOpen(false);
  }

  function handleBrandColorSelect(color: string) {
    if (!brandProfile) {
      return;
    }

    const normalizedColor = color.toLowerCase();
    const nextPalette = Array.from(
      new Set([normalizedColor, ...(brandProfile.palette ?? [])]),
    ).slice(0, 8);
    const nextBrandProfile: BrandProfile = {
      ...brandProfile,
      accentColor: normalizedColor,
      palette: nextPalette,
    };

    window.localStorage.setItem(
      BRAND_PROFILE_STORAGE_KEY,
      JSON.stringify(nextBrandProfile),
    );
    setBrandProfile(nextBrandProfile);
    setBrandColorDraft(normalizedColor);
  }

  return (
    <div className="grid gap-4 lg:h-full lg:grid-cols-[minmax(0,1.18fr)_minmax(360px,0.82fr)] lg:items-stretch xl:grid-cols-[minmax(0,1.28fr)_minmax(380px,0.78fr)]">
      <Card className="border-white/10 bg-black/55 shadow-[0_24px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:h-full">
        <CardHeader className="gap-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge
                variant="secondary"
                className="rounded-full border border-[#79d98c]/30 bg-[#79d98c]/10 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-[#79d98c]"
              >
                IA + preview
              </Badge>
              <CardTitle className="mt-3 !font-sans text-2xl leading-tight font-semibold tracking-[-0.04em] text-white sm:text-[28px]">
                Prompt dentro, carrusel fuera.
              </CardTitle>
              <CardDescription className="mt-2 max-w-2xl text-sm leading-6 text-[#94a394] sm:text-[15px]">
                La app usa OpenAI para devolver un JSON estructurado y despues lo
                renderiza como slides reales con HTML y CSS.
              </CardDescription>
            </div>
            <div className="hidden rounded-[1.4rem] border border-white/10 bg-[#0b0c0d] p-4 text-right shadow-[0_20px_40px_rgba(0,0,0,0.32)] sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6d7b6d]">
                Modelo
              </p>
              <p className="mt-2 text-lg font-semibold text-white">{modelLabel}</p>
            </div>
          </div>

          {!isConfigured ? (
            <div className="rounded-[1.2rem] border border-[#79d98c]/18 bg-[#0d1110] px-4 py-3 text-sm leading-6 text-[#b6efc0]">
              Configura <code>OPENAI_API_KEY</code> en <code>.env.local</code> para
              generar contenido real. Mientras tanto, el preview usa un ejemplo fijo.
            </div>
          ) : null}
        </CardHeader>

        <CardContent className="space-y-4 lg:flex lg:h-full lg:flex-col">
          {!isHydrated ? (
            <div className="rounded-[1.4rem] border border-white/10 bg-[#0b0d0e] p-5 text-sm leading-6 text-[#9ab29d]">
              Cargando la marca guardada...
            </div>
          ) : brandProfile ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.4rem] border border-white/10 bg-[#0d0f10] p-4">
                <div className="flex items-center gap-3">
                  <div className="relative flex size-14 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#111214]">
                    <Image
                      alt={`Logo de ${brandProfile.name}`}
                      className="object-cover"
                      fill
                      sizes="56px"
                      src={brandProfile.logoDataUrl}
                      unoptimized
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#79d98c]">
                      Marca guardada
                    </p>
                    <p className="mt-1 text-base font-semibold text-white">
                      {brandProfile.name}
                    </p>
                    <p className="text-sm text-[#8fa08f]">
                      La usaremos en la preview y como contexto del carrusel.
                    </p>
                  </div>
                </div>
                <Button
                  className="h-11 rounded-full border-red-500/30 bg-red-500/10 px-5 text-sm font-semibold text-red-100 hover:bg-red-500/20"
                  onClick={handleClearBrand}
                  type="button"
                  variant="outline"
                >
                  Borrar todo
                </Button>
              </div>

              <div className="grid gap-4 xl:grid-cols-3">
                <SelectorSummaryCard
                  description="Escoge el acento de la marca con colores sugeridos del logo o uno manual."
                  label="Colores de marca"
                  onClick={() => setIsBrandColorModalOpen(true)}
                  selectionLabel={brandProfile.accentColor.toUpperCase()}
                  selectionMeta={`${brandProfile.palette.length} sugeridos`}
                />
                <SelectorSummaryCard
                  description="Elige la fuente principal y vamos agregando mas familias cuando quieras."
                  label="Tipografia"
                  onClick={() => setIsFontModalOpen(true)}
                  selectionLabel={selectedFontPreset.name}
                  selectionMeta={selectedFontPreset.eyebrow}
                />
                <SelectorSummaryCard
                  description="Escoge un background que ya mezcla gradientes, glows y patrones."
                  label="Background"
                  onClick={() => setIsBackgroundModalOpen(true)}
                  selectionLabel={selectedBackgroundPreset.name}
                  selectionMeta={selectedBackgroundPreset.eyebrow}
                />
              </div>

              <form
                className="space-y-4 lg:flex-1"
                onSubmit={(event) => {
                  event.preventDefault();
                  void generateCarousel();
                }}
              >
                <div className="rounded-[1.4rem] border border-white/10 bg-[#0b0d0e] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">Prompt</p>
                      <p className="text-sm text-[#7e8d80]">
                        Describe tema, tono, publico y CTA.
                      </p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-[#111315] px-3 py-1 text-xs font-medium text-[#9ba89d]">
                      {prompt.trim().length} caracteres
                    </div>
                  </div>
                  <Textarea
                    className="mt-4 min-h-36 resize-none border-none bg-transparent px-0 py-0 font-sans text-[15px] leading-7 text-white shadow-none placeholder:text-[#5f6d60] focus-visible:ring-0 lg:min-h-[220px]"
                    onChange={(event) => setPrompt(event.target.value)}
                    placeholder={`Ejemplo: crea un carrusel de 5 slides para ${brandProfile.name} sobre como convertir seguidores en clientes...`}
                    value={prompt}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {examplePrompts.map((examplePrompt) => (
                    <button
                      key={examplePrompt}
                      className="rounded-full border border-white/10 bg-[#111315] px-3 py-2 text-left text-xs leading-5 text-[#95a196] transition hover:border-[#79d98c]/28 hover:bg-[#151918] hover:text-white"
                      onClick={() => setPrompt(examplePrompt)}
                      type="button"
                    >
                      {examplePrompt}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    className="h-11 rounded-full bg-[#79d98c] px-5 text-sm font-semibold text-black hover:bg-[#8fe89f]"
                    disabled={isGenerating || prompt.trim().length < 24}
                    type="submit"
                  >
                    {isGenerating ? (
                      <>
                        <LoaderCircle className="size-4 animate-spin" />
                        Generando carrusel...
                      </>
                    ) : (
                      <>
                        <WandSparkles className="size-4" />
                        Generar carrusel
                      </>
                    )}
                  </Button>

                  <p className="text-sm text-[#94a394]">
                    Puedes cambiar fuente y background antes o despues de generar.
                  </p>

                  <Button
                    className="h-11 rounded-full border-white/12 bg-[#111315] px-5 text-white hover:bg-[#17191b]"
                    disabled={isExporting || isGenerating}
                    onClick={handleExport}
                    type="button"
                    variant="outline"
                  >
                    {isExporting ? (
                      <>
                        <LoaderCircle className="size-4 animate-spin" />
                        Exportando
                      </>
                    ) : (
                      <>
                        <Download className="size-4" />
                        Exportar ZIP
                      </>
                    )}
                  </Button>
                </div>
              </form>

              <SelectionModal
                description="Elige el color acento que usaramos en la preview y las publicaciones."
                onClose={() => setIsBrandColorModalOpen(false)}
                open={isBrandColorModalOpen}
                title="Selecciona los colores de la marca"
              >
                <div className="space-y-5">
                  <div className="grid gap-3 sm:grid-cols-4 xl:grid-cols-6">
                    {brandProfile.palette.map((color) => (
                      <button
                        key={color}
                        className={cn(
                          "rounded-[1.15rem] border p-3 text-left transition",
                          brandProfile.accentColor === color
                            ? "border-white/30 bg-[#101214]"
                            : "border-white/10 bg-[#0d0f10] hover:border-white/20 hover:bg-[#111315]",
                        )}
                        onClick={() => handleBrandColorSelect(color)}
                        type="button"
                      >
                        <div
                          className="h-16 rounded-[0.9rem] border border-white/10"
                          style={{ backgroundColor: color }}
                        />
                        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/72">
                          {color}
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="rounded-[1.2rem] border border-white/10 bg-[#0d0f10] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#79d98c]">
                      Color manual
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <input
                        className="h-12 w-20 cursor-pointer rounded-xl border border-white/10 bg-transparent"
                        onChange={(event) => setBrandColorDraft(event.target.value)}
                        type="color"
                        value={brandColorDraft}
                      />
                      <div className="rounded-full border border-white/10 bg-[#111315] px-3 py-2 text-sm text-white">
                        {brandColorDraft.toUpperCase()}
                      </div>
                      <Button
                        className="h-11 rounded-full bg-[#79d98c] px-5 text-sm font-semibold text-black hover:bg-[#8fe89f]"
                        onClick={() => handleBrandColorSelect(brandColorDraft)}
                        type="button"
                      >
                        Usar este color
                      </Button>
                    </div>
                  </div>
                </div>
              </SelectionModal>

              <SelectionModal
                description="Escoge la familia visual del texto. Dejo 5 presets base y luego vamos sumando mas."
                onClose={() => setIsFontModalOpen(false)}
                open={isFontModalOpen}
                title="Selecciona la tipografia"
              >
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {carouselFontPresets.map((fontPreset) => (
                    <FontPresetCard
                      key={fontPreset.id}
                      fontPreset={fontPreset}
                      isSelected={fontPreset.id === selectedFontPresetId}
                      onSelect={handleFontPresetSelect}
                    />
                  ))}
                </div>
              </SelectionModal>

              <SelectionModal
                description="Cada opcion ya mezcla gradientes, glows y patrones para que escojas el mood sin separar piezas."
                onClose={() => setIsBackgroundModalOpen(false)}
                open={isBackgroundModalOpen}
                title="Selecciona el background"
              >
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {carouselBackgroundPresets.map((backgroundPreset) => (
                    <BackgroundPresetCard
                      key={backgroundPreset.id}
                      backgroundPreset={backgroundPreset}
                      isSelected={
                        backgroundPreset.id === selectedBackgroundPresetId
                      }
                      onSelect={handleBackgroundPresetSelect}
                    />
                  ))}
                </div>
              </SelectionModal>
            </>
          ) : (
            <form
              className="space-y-4 rounded-[1.4rem] border border-white/10 bg-[#0b0d0e] p-5"
              onSubmit={handleSaveBrand}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#79d98c]">
                  Antes de empezar
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">
                  Dime como se llama tu marca y sube el logo.
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#94a394]">
                  Lo guardaremos en este navegador para no pedirlo otra vez y te
                  dejare un boton para borrar todo cuando quieras.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label
                      className="text-sm font-medium text-white"
                      htmlFor="brand-name"
                    >
                      Nombre de la marca
                    </label>
                    <Input
                      className="h-11 rounded-2xl border-white/10 bg-[#111315] px-4 text-white placeholder:text-[#5f6d60]"
                      id="brand-name"
                      onChange={(event) => setBrandNameInput(event.target.value)}
                      placeholder="Ejemplo: Studio Norte"
                      value={brandNameInput}
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      className="text-sm font-medium text-white"
                      htmlFor="brand-logo"
                    >
                      Foto del logo
                    </label>
                    <Input
                      accept="image/*"
                      className="h-auto rounded-2xl border-white/10 bg-[#111315] px-4 py-3 text-sm text-[#9ab29d] file:mr-3 file:rounded-full file:bg-[#79d98c] file:px-3 file:py-1.5 file:text-black"
                      id="brand-logo"
                      onChange={handleBrandLogoChange}
                      type="file"
                    />
                    <p className="text-xs leading-5 text-[#708170]">
                      Usa una imagen ligera. La guardaremos en local para reutilizarla.
                    </p>
                  </div>
                </div>

                <div className="rounded-[1.4rem] border border-dashed border-white/10 bg-[#111315] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#708170]">
                    Preview del logo
                  </p>
                  <div className="relative mt-4 flex h-[168px] items-center justify-center rounded-[1.2rem] border border-white/8 bg-[#0b0d0e]">
                    {brandLogoInput ? (
                      <Image
                        alt="Preview del logo"
                        className="rounded-2xl object-contain"
                        fill
                        sizes="120px"
                        src={brandLogoInput}
                        unoptimized
                      />
                    ) : (
                      <p className="max-w-[140px] text-center text-sm leading-6 text-[#617061]">
                        Cuando subas el logo, lo veras aqui.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  className="h-11 rounded-full bg-[#79d98c] px-5 text-sm font-semibold text-black hover:bg-[#8fe89f]"
                  type="submit"
                >
                  Guardar marca
                </Button>
              </div>
            </form>
          )}

          {brandError ? (
            <div className="rounded-[1.2rem] border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
              {brandError}
            </div>
          ) : null}

          {error ? (
            <div className="rounded-[1.2rem] border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <Separator className="bg-white/8" />

          <div className="grid gap-3 sm:grid-cols-3">
            <Insight
              eyebrow="Narrativa"
              title={carousel.hook}
              icon={<Sparkles className="size-4" />}
            />
            <Insight
              eyebrow="Audiencia"
              title={carousel.audience}
              icon={<ArrowRight className="size-4" />}
            />
            <Insight
              eyebrow="Slides"
              title={`${carousel.slides.length} pantallas listas para feed`}
              icon={<Eye className="size-4" />}
            />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4 lg:flex lg:h-full lg:flex-col">
        <Card className="border-white/10 bg-[#060708]/92 shadow-[0_24px_90px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:flex-1">
          <CardContent className="relative p-4 sm:p-5 lg:flex lg:h-full lg:flex-col lg:items-center lg:justify-start">
            <div className="mb-4 flex w-full max-w-[520px] items-center justify-end gap-2">
              {(["instagram", "tiktok"] as const).map((platform) => (
                <button
                  key={platform}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] transition",
                    previewPlatform === platform
                      ? "border-[#79d98c]/24 bg-[#111614] text-[#d2f7d7]"
                      : "border-white/10 bg-[#0f1112] text-[#98a39a] hover:border-white/20 hover:text-white",
                  )}
                  onClick={() => setPreviewPlatform(platform)}
                  type="button"
                >
                  {platform}
                </button>
              ))}
            </div>
            {brandProfile ? (
              <InstagramCarousel
                activeIndex={activeIndex}
                backgroundPreset={selectedBackgroundPreset}
                brand={brandProfile}
                carousel={carousel}
                fontPreset={selectedFontPreset}
                onActiveIndexChange={setActiveIndex}
                platform={previewPlatform}
                styleGroup={selectedStyleGroup}
                slideRefs={slideRefs}
              />
            ) : (
              <div className="flex h-full min-h-[560px] flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-white/10 bg-[#090b0c] px-6 text-center">
                <div className="max-w-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#79d98c]">
                    Preview bloqueada
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">
                    Primero guardamos tu marca.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#8fa08f]">
                    Cuando completes el nombre y el logo, activamos la preview,
                    la generacion y la exportacion con esa identidad.
                  </p>
                </div>
              </div>
            )}
            {isGenerating ? (
              <div className="absolute inset-4 z-10 flex items-center justify-center rounded-[1.5rem] border border-[#79d98c]/20 bg-black/72 backdrop-blur-sm sm:inset-5">
                <div className="flex max-w-xs flex-col items-center gap-3 text-center">
                  <LoaderCircle className="size-8 animate-spin text-[#79d98c]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Generando carrusel
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[#9ab29d]">
                      OpenAI esta creando las slides. Esto puede tardar unos segundos.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-[#0b0d0e] text-white shadow-[0_24px_80px_rgba(0,0,0,0.36)] lg:max-w-[540px]">
          <CardContent className="p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#79d98c]">
              Flujo
            </p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-[#9ab29d]">
              <p>1. El prompt viaja a una ruta server-side en Next.</p>
              <p>2. OpenAI devuelve slides estructuradas y consistentes.</p>
              <p>3. React las renderiza y la exportacion empaqueta PNGs en un ZIP.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Insight({
  eyebrow,
  icon,
  title,
}: {
  eyebrow: string;
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="rounded-[1.15rem] border border-white/10 bg-[#0d0f10] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6f806f]">
          {eyebrow}
        </p>
        <div className="text-[#79d98c]">{icon}</div>
      </div>
      <p className="mt-3 text-sm leading-6 text-white">{title}</p>
    </div>
  );
}

function SelectorSummaryCard({
  description,
  label,
  onClick,
  selectionLabel,
  selectionMeta,
}: {
  description: string;
  label: string;
  onClick: () => void;
  selectionLabel: string;
  selectionMeta: string;
}) {
  return (
    <button
      className="rounded-[1.4rem] border border-white/10 bg-[#0b0d0e] p-4 text-left transition hover:border-white/20 hover:bg-[#0e1011]"
      onClick={onClick}
      type="button"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#79d98c]">
            {label}
          </p>
          <p className="mt-2 text-sm leading-6 text-[#8ea08f]">{description}</p>
        </div>
        <div className="rounded-full border border-[#79d98c]/18 bg-[#101413] px-3 py-1 text-xs font-medium text-[#d4f8da]">
          Seleccionar
        </div>
      </div>

      <div className="mt-5 rounded-[1.05rem] border border-white/10 bg-[#101214] p-4">
        <p className="text-xs uppercase tracking-[0.22em] text-white/40">
          {selectionMeta}
        </p>
        <p className="mt-2 text-lg font-semibold tracking-[-0.04em] text-white">
          {selectionLabel}
        </p>
      </div>
    </button>
  );
}

function SelectionModal({
  children,
  description,
  onClose,
  open,
  title,
}: {
  children: React.ReactNode;
  description: string;
  onClose: () => void;
  open: boolean;
  title: string;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-4 backdrop-blur-sm">
      <div className="w-full max-w-5xl rounded-[1.8rem] border border-white/10 bg-[#090b0c] shadow-[0_30px_120px_rgba(0,0,0,0.55)]">
        <div className="flex items-start justify-between gap-4 border-b border-white/8 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#79d98c]">
              Selector
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-white">
              {title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#8ea08f]">
              {description}
            </p>
          </div>
          <Button
            className="h-10 rounded-full border-white/10 bg-[#111315] px-4 text-white hover:bg-[#181b1d]"
            onClick={onClose}
            type="button"
            variant="outline"
          >
            Cerrar
          </Button>
        </div>
        <div className="max-h-[72vh] overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

function FontPresetCard({
  fontPreset,
  isSelected,
  onSelect,
}: {
  fontPreset: CarouselFontPreset;
  isSelected: boolean;
  onSelect: (fontPresetId: CarouselFontPresetId) => void;
}) {
  const titleClass =
    fontPreset.id === "editorial-contrast"
      ? "font-carousel-cormorant text-[24px] leading-[0.9] tracking-[-0.06em]"
      : fontPreset.id === "poster-impact"
        ? "font-carousel-bebas text-[30px] leading-[0.9] tracking-[0.02em] uppercase"
        : fontPreset.id === "sharp-grotesk"
          ? "font-carousel-space text-[22px] leading-[0.92] tracking-[-0.05em]"
          : fontPreset.id === "refined-serif"
            ? "font-carousel-geist text-[24px] leading-[0.92] tracking-[-0.06em]"
            : "font-carousel-space text-[22px] leading-[0.94] tracking-[-0.04em]";
  const accentClass =
    fontPreset.id === "sharp-grotesk" || fontPreset.id === "modern-humanist"
      ? "font-carousel-space uppercase"
      : "font-carousel-cormorant italic";

  return (
    <button
      className={cn(
        "rounded-[1.2rem] border bg-[#0d0f10] p-3 text-left transition",
        isSelected
          ? "border-[#79d98c]/26 bg-[#101214] shadow-[0_18px_50px_rgba(0,0,0,0.32)]"
          : "border-white/10 hover:border-white/20 hover:bg-[#111315]",
      )}
      onClick={() => onSelect(fontPreset.id)}
      type="button"
    >
      <div className="rounded-[1rem] border border-white/10 bg-black/35 p-3">
        <p className="text-[10px] uppercase tracking-[0.24em] text-white/48">
          {fontPreset.eyebrow}
        </p>
        <div className="mt-5">
          <p className={cn("text-white", titleClass)}>{fontPreset.previewTitle}</p>
          <p
            className={cn(
              "mt-1 text-[26px] leading-[0.92] tracking-[-0.05em] text-[#79d98c]",
              accentClass,
            )}
          >
            {fontPreset.previewAccent}
          </p>
        </div>
        <div className="mt-5 h-1.5 w-12 rounded-full bg-[#79d98c]/70" />
      </div>
      <p className="mt-3 text-sm font-semibold text-white">{fontPreset.name}</p>
      <p className="mt-2 text-sm leading-6 text-[#90a191]">
        {fontPreset.description}
      </p>
    </button>
  );
}

function BackgroundPresetCard({
  backgroundPreset,
  isSelected,
  onSelect,
}: {
  backgroundPreset: CarouselBackgroundPreset;
  isSelected: boolean;
  onSelect: (backgroundPresetId: CarouselBackgroundPresetId) => void;
}) {
  return (
    <button
      className={cn(
        "rounded-[1.2rem] border bg-[#0d0f10] p-3 text-left transition",
        isSelected
          ? "border-[#79d98c]/26 bg-[#101214] shadow-[0_18px_50px_rgba(0,0,0,0.32)]"
          : "border-white/10 hover:border-white/20 hover:bg-[#111315]",
      )}
      onClick={() => onSelect(backgroundPreset.id)}
      type="button"
    >
      <div className="rounded-[1rem] border border-white/10 bg-black/35 p-3">
        <p className="text-[10px] uppercase tracking-[0.24em] text-white/48">
          {backgroundPreset.eyebrow}
        </p>
        <div
          className={cn(
            "relative mt-4 h-[112px] overflow-hidden rounded-[0.9rem] border border-white/10",
            backgroundPreset.previewClassName,
          )}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.32)_100%)]" />
          <div className="absolute left-4 top-4 h-2 w-14 rounded-full bg-white/16" />
          <div className="absolute left-4 top-11 h-4 w-28 rounded-full bg-white/80" />
          <div className="absolute left-4 top-[66px] h-2 w-24 rounded-full bg-white/14" />
        </div>
      </div>
      <p className="mt-3 text-sm font-semibold text-white">{backgroundPreset.name}</p>
      <p className="mt-2 text-sm leading-6 text-[#90a191]">
        {backgroundPreset.description}
      </p>
    </button>
  );
}

function sanitizeFileName(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function createSlideFileName(
  baseName: string,
  slideTitle: string,
  usedNames: Set<string>,
) {
  const slideSlug = sanitizeFileName(slideTitle) || "slide";
  let fileName = `${baseName}-${slideSlug}.png`;
  let suffixIndex = 0;

  while (usedNames.has(fileName)) {
    suffixIndex += 1;
    fileName = `${baseName}-${slideSlug}-${String.fromCharCode(96 + suffixIndex)}.png`;
  }

  usedNames.add(fileName);
  return fileName;
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("No se pudo convertir la imagen."));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function extractBrandPalette(dataUrl: string) {
  try {
    const image = await loadImage(dataUrl);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });

    if (!context) {
      return ["#79d98c"];
    }

    const sampleSize = 48;
    canvas.width = sampleSize;
    canvas.height = sampleSize;
    context.drawImage(image, 0, 0, sampleSize, sampleSize);

    const { data } = context.getImageData(0, 0, sampleSize, sampleSize);
    const buckets = new Map<string, { count: number; score: number }>();

    for (let index = 0; index < data.length; index += 16) {
      const red = data[index] ?? 0;
      const green = data[index + 1] ?? 0;
      const blue = data[index + 2] ?? 0;
      const alpha = data[index + 3] ?? 0;

      if (alpha < 120) {
        continue;
      }

      const maxChannel = Math.max(red, green, blue);
      const minChannel = Math.min(red, green, blue);
      const saturation = maxChannel === 0 ? 0 : (maxChannel - minChannel) / maxChannel;
      const brightness = (red + green + blue) / 3;

      if (brightness < 36 || brightness > 232 || saturation < 0.18) {
        continue;
      }

      const bucketRed = Math.round(red / 24) * 24;
      const bucketGreen = Math.round(green / 24) * 24;
      const bucketBlue = Math.round(blue / 24) * 24;
      const bucketKey = `${bucketRed}-${bucketGreen}-${bucketBlue}`;
      const score = saturation * 2 + brightness / 255;
      const previousBucket = buckets.get(bucketKey);

      buckets.set(bucketKey, {
        count: (previousBucket?.count ?? 0) + 1,
        score: (previousBucket?.score ?? 0) + score,
      });
    }

    const palette = [...buckets.entries()]
      .sort((left, right) => {
        const leftScore = left[1].count * 4 + left[1].score;
        const rightScore = right[1].count * 4 + right[1].score;

        return rightScore - leftScore;
      })
      .slice(0, 6)
      .map(([bucketKey]) => {
        const [red, green, blue] = bucketKey
          .split("-")
          .map((value) => Number(value));

        return rgbToHex(red, green, blue);
      });

    return palette.length > 0 ? palette : ["#79d98c"];
  } catch {
    return ["#79d98c"];
  }
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();

    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("No se pudo cargar la imagen."));
    image.src = src;
  });
}

function rgbToHex(red: number, green: number, blue: number) {
  return `#${[red, green, blue]
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;
}
