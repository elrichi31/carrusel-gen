"use client";

import { useRef, useState } from "react";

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
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { carouselSchema, type CarouselData } from "@/lib/carousel-schema";
import { sampleCarousel } from "@/lib/sample-carousel";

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
  const [isExporting, setIsExporting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);

  async function generateCarousel() {
    setError(null);
    setIsGenerating(true);

    try {
      const response = await fetch("/api/carousel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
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
          `${baseName}-${String(index + 1).padStart(2, "0")}.png`,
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
            <div className="hidden rounded-[1.4rem] border border-white/10 bg-[#0e1510] p-4 text-right shadow-[0_20px_40px_rgba(0,0,0,0.22)] sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6d7b6d]">
                Modelo
              </p>
              <p className="mt-2 text-lg font-semibold text-white">{modelLabel}</p>
            </div>
          </div>

          {!isConfigured ? (
            <div className="rounded-[1.2rem] border border-[#79d98c]/20 bg-[#0f1c12] px-4 py-3 text-sm leading-6 text-[#9ae0a7]">
              Configura <code>OPENAI_API_KEY</code> en <code>.env.local</code> para
              generar contenido real. Mientras tanto, el preview usa un ejemplo fijo.
            </div>
          ) : null}
        </CardHeader>

        <CardContent className="space-y-4 lg:flex lg:h-full lg:flex-col">
          <form
            className="space-y-4 lg:flex-1"
            onSubmit={(event) => {
              event.preventDefault();
              void generateCarousel();
            }}
          >
            <div className="rounded-[1.4rem] border border-white/10 bg-[#0a0f0b] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">Prompt</p>
                  <p className="text-sm text-[#7e8d80]">
                    Describe tema, tono, publico y CTA.
                  </p>
                </div>
                <div className="rounded-full border border-white/10 bg-[#101710] px-3 py-1 text-xs font-medium text-[#8ba18d]">
                  {prompt.trim().length} caracteres
                </div>
              </div>
              <Textarea
                className="mt-4 min-h-36 resize-none border-none bg-transparent px-0 py-0 font-sans text-[15px] leading-7 text-white shadow-none placeholder:text-[#5f6d60] focus-visible:ring-0 lg:min-h-[220px]"
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Ejemplo: crea un carrusel de 5 slides para vender servicios de social media a coaches de fitness..."
                value={prompt}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {examplePrompts.map((examplePrompt) => (
                <button
                  key={examplePrompt}
                  className="rounded-full border border-white/10 bg-[#101710] px-3 py-2 text-left text-xs leading-5 text-[#89a18b] transition hover:border-[#79d98c]/35 hover:bg-[#142017] hover:text-white"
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

              <Button
                className="h-11 rounded-full border-white/12 bg-[#101710] px-5 text-white hover:bg-[#162019]"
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
        <Card className="border-white/10 bg-[#060906]/85 shadow-[0_24px_90px_rgba(0,0,0,0.42)] backdrop-blur-xl lg:flex-1">
          <CardContent className="relative p-4 sm:p-5 lg:flex lg:h-full lg:flex-col">
            <InstagramCarousel
              activeIndex={activeIndex}
              carousel={carousel}
              onActiveIndexChange={setActiveIndex}
              slideRefs={slideRefs}
            />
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

        <Card className="border-[#79d98c]/14 bg-[#0a120c] text-white shadow-[0_24px_80px_rgba(0,0,0,0.28)] lg:max-w-[540px]">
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
    <div className="rounded-[1.15rem] border border-white/10 bg-[#0c120d] p-4">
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

function sanitizeFileName(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}
