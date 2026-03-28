import { NextResponse } from "next/server";

import { ZodError } from "zod";

import {
  carouselModelJsonSchema,
  carouselModelSchema,
  carouselRequestSchema,
  carouselSchema,
  type CarouselData,
  type CarouselModelData,
} from "@/lib/carousel-schema";
import { getCarouselStyleGroup } from "@/lib/carousel-style-groups";
import { defaultOpenAIModel, getOpenAIClient } from "@/lib/openai";

const instructions = `
Eres un estratega de contenido para Instagram.

Tu trabajo es convertir el prompt del usuario en un carrusel listo para diseno.
Responde SIEMPRE en español.
Devuelve entre 4 y 6 slides.
La narrativa debe seguir esta logica:
- slide 1: hook potente
- slides intermedias: desarrollo claro y escaneable
- ultima slide: cierre accionable

Reglas:
- Nada de markdown.
- Nada de emojis.
- No menciones que eres una IA.
- Manten el texto breve y concreto.
- Usa bullets cortos.
- Si usas metricValue o metricLabel, que aporten valor real.
- Elige el theme mas apropiado entre ember, mint y midnight.
- exportTitle debe ser corto y apto para nombre de archivo.
- postCaption debe sentirse como la descripcion final del post en Instagram.
- hashtags debe incluir entre 3 y 8 hashtags relevantes y cada uno debe empezar con #.
- No pongas hashtags dentro de slides ni dentro de postCaption. Solo en hashtags.
- Todos los campos string deben venir presentes, incluso si van vacios.
- Si recibes una marca, usala como contexto de tono y propuesta, sin forzar su nombre en todas las slides.
- Si recibes un grupo visual, adapta el tono, la energia verbal y la seleccion de theme/backgroundStyle para que se sienta coherente con esa direccion de arte.

Coherencia obligatoria por tipo:
- cover: gran promesa, highlight potente, 2 o 3 bullets, sin metricas ni quote.
- story: tension o problema claro, quote obligatoria, sin metricas.
- framework: exactamente 3 pasos o pilares, highlight obligatorio, sin quote ni metricas.
- proof: metricValue y metricLabel obligatorios, bullets de soporte y opcionalmente quote testimonial.
- checklist: exactamente 3 puntos accionables, sin metricas ni quote.
- cta: titulo accionable, highlight obligatorio y quote opcional como remate.

Tambien debes elegir backgroundStyle para cada slide segun el contenido:
- mesh: energia organica, ideas creativas, covers o slides aspiracionales.
- grid: estructura, metodo, frameworks, sistemas, procesos.
- lines: tension, contraste, storytelling, comparaciones.
- spotlight: prueba, estadisticas, resultados, foco en un dato.
- halo: cierres, CTA, elementos premium o promesa central.
- rays: urgencia, impulso, lanzamiento o momentum.

No mezcles contenido que no encaje con el tipo. Si una slide es proof, debe sentirse proof.
`.trim();

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
    console.log("[carousel-api] request payload:", payload);
  } catch {
    console.error("[carousel-api] invalid JSON body");
    return NextResponse.json(
      { error: "Envía un cuerpo JSON válido." },
      { status: 400 },
    );
  }

  try {
    const { brandName, prompt, styleGroup } = carouselRequestSchema.parse(payload);
    const styleGroupConfig = getCarouselStyleGroup(styleGroup);
    const client = getOpenAIClient();

    const response = await client.responses.create({
      model: defaultOpenAIModel,
      instructions,
      input: `Marca: ${brandName}\nGrupo visual: ${styleGroupConfig.name}\nGuia visual: ${styleGroupConfig.promptGuidance}\nPrompt: ${prompt}`,
      reasoning: { effort: "low" },
      text: {
        format: {
          type: "json_schema",
          name: "instagram_carousel",
          strict: true,
          schema: carouselModelJsonSchema,
        },
      },
    });

    if (!response.output_text) {
      throw new Error("OpenAI no devolvió un carrusel válido.");
    }

    const parsedOutput = carouselModelSchema.parse(JSON.parse(response.output_text));
    const normalizedCarousel = normalizeCarouselOutput(parsedOutput);

    console.log("[carousel-api] parsed response:", normalizedCarousel);

    return NextResponse.json({
      carousel: normalizedCarousel,
    });
  } catch (caughtError) {
    console.error("[carousel-api] error:", caughtError);

    if (caughtError instanceof ZodError) {
      return NextResponse.json(
        { error: "Revisa la marca, el grupo visual elegido y que el prompt tenga al menos 24 caracteres." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        error:
          caughtError instanceof Error
            ? caughtError.message
            : "No se pudo generar el carrusel.",
      },
      { status: 500 },
    );
  }
}

function normalizeHashtag(value: string) {
  const cleanedValue = value
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}_#]+/gu, "")
    .replace(/^#+/, "");

  return cleanedValue ? `#${cleanedValue}` : "";
}

function normalizeCarouselOutput(modelCarousel: CarouselModelData): CarouselData {
  const hashtags = modelCarousel.hashtags
    .map(normalizeHashtag)
    .filter(
      (hashtag, index, items) =>
        hashtag.length > 1 && items.indexOf(hashtag) === index,
    )
    .slice(0, 8);

  if (hashtags.length < 3) {
    throw new Error("OpenAI no devolvio suficientes hashtags validos.");
  }

  return carouselSchema.parse({
    ...modelCarousel,
    exportTitle: sanitizeExportTitle(modelCarousel.exportTitle || modelCarousel.topic),
    hashtags,
    slides: modelCarousel.slides.map(normalizeSlide),
  });
}

function normalizeSlide(slide: CarouselModelData["slides"][number]) {
  const bullets = ensureBulletCount(
    slide.bullets,
    slide.type === "framework" || slide.type === "checklist" ? 3 : 2,
    3,
    slide.title,
    slide.description,
  );
  const highlight = normalizeText(
    slide.highlight,
    slide.type === "cover" || slide.type === "framework" || slide.type === "cta"
      ? slide.title
      : "",
    32,
  );

  switch (slide.type) {
    case "cover":
      return {
        ...slide,
        bullets,
        highlight: ensureMinText(highlight, "idea central"),
        metricValue: "",
        metricLabel: "",
        quote: "",
      };
    case "story":
      return {
        ...slide,
        bullets,
        highlight: normalizeText(slide.highlight, "", 32),
        metricValue: "",
        metricLabel: "",
        quote: ensureMinText(slide.quote, slide.description),
      };
    case "framework":
      return {
        ...slide,
        bullets: ensureBulletCount(slide.bullets, 3, 3, slide.title, slide.description),
        highlight: ensureMinText(highlight, "metodo"),
        metricValue: "",
        metricLabel: "",
        quote: "",
      };
    case "proof":
      return {
        ...slide,
        bullets,
        highlight: normalizeText(slide.highlight, "", 32),
        metricValue: ensureMinText(normalizeText(slide.metricValue, "3x", 24), "3x"),
        metricLabel: ensureMinText(
          normalizeText(slide.metricLabel, "resultado medible", 40),
          "resultado medible",
        ),
        quote: normalizeText(slide.quote, "", 140),
      };
    case "checklist":
      return {
        ...slide,
        bullets: ensureBulletCount(slide.bullets, 3, 3, slide.title, slide.description),
        highlight: normalizeText(slide.highlight, "", 32),
        metricValue: "",
        metricLabel: "",
        quote: "",
      };
    case "cta":
    default:
      return {
        ...slide,
        bullets,
        highlight: ensureMinText(highlight, "hazlo claro"),
        metricValue: "",
        metricLabel: "",
        quote: normalizeText(slide.quote, "", 140),
      };
  }
}

function ensureBulletCount(
  bullets: string[],
  min: number,
  max: number,
  title: string,
  description: string,
) {
  const normalizedBullets = bullets
    .map((bullet) => normalizeText(bullet, "", 60))
    .filter(Boolean);

  while (normalizedBullets.length < min) {
    normalizedBullets.push(
      normalizeText(
        normalizedBullets.length === 0 ? title : description,
        `punto ${normalizedBullets.length + 1}`,
        60,
      ),
    );
  }

  return normalizedBullets.slice(0, max);
}

function normalizeText(value: string, fallback: string, maxLength: number) {
  const normalizedValue = (value || fallback).trim().replace(/\s+/g, " ");
  return normalizedValue.slice(0, maxLength);
}

function ensureMinText(value: string, fallback: string) {
  return value.trim().length >= 2 ? value.trim() : fallback;
}

function sanitizeExportTitle(value: string) {
  const sanitizedValue = value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  return sanitizedValue || "carrusel-instagram";
}
