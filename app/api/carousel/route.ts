import { NextResponse } from "next/server";

import { zodTextFormat } from "openai/helpers/zod";
import { ZodError } from "zod";

import {
  carouselRequestSchema,
  carouselSchema,
} from "@/lib/carousel-schema";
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
    const { prompt } = carouselRequestSchema.parse(payload);
    const client = getOpenAIClient();

    const response = await client.responses.parse({
      model: defaultOpenAIModel,
      instructions,
      input: prompt,
      reasoning: { effort: "low" },
      text: {
        format: zodTextFormat(carouselSchema, "instagram_carousel"),
      },
    });

    if (!response.output_parsed) {
      throw new Error("OpenAI no devolvió un carrusel válido.");
    }

    console.log("[carousel-api] parsed response:", response.output_parsed);

    return NextResponse.json({
      carousel: response.output_parsed,
    });
  } catch (caughtError) {
    console.error("[carousel-api] error:", caughtError);

    if (caughtError instanceof ZodError) {
      return NextResponse.json(
        { error: "El prompt debe tener al menos 24 caracteres." },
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
