import type { CarouselData } from "@/lib/carousel-schema";

export const sampleCarousel: CarouselData = {
  topic: "Carruseles que convierten en Instagram",
  hook: "De una idea suelta a un carrusel listo para publicar en minutos.",
  audience: "Creadores, marketers y marcas personales",
  exportTitle: "carrusel-instagram-ia",
  postCaption:
    "Convierte una idea suelta en un carrusel con narrativa clara, visual potente y exportacion lista para publicar.",
  hashtags: [
    "#carruseles",
    "#instagrammarketing",
    "#contenidodigital",
    "#marca personal",
  ].map((tag) => tag.replace(" ", "")),
  theme: "ember",
  slides: [
    {
      type: "cover",
      eyebrow: "Studio preview",
      title: "Tu prompt entra. Tu carrusel sale con mas impacto visual.",
      description:
        "Escribe una idea, deja que la IA estructure el mensaje y revisa el resultado en un preview tipo Instagram.",
      bullets: ["Hook claro", "Desarrollo visual", "Cierre con CTA"],
      highlight: "Prompt -> Post",
      metricValue: "",
      metricLabel: "",
      quote: "",
      backgroundStyle: "mesh",
    },
    {
      type: "story",
      eyebrow: "Problema",
      title: "La mayoria pierde horas escribiendo slides una por una.",
      description:
        "El cuello de botella no es publicar: es aterrizar la idea, ordenar el mensaje y mantener consistencia visual.",
      bullets: ["Ideas dispersas", "Copy repetitivo", "Diseno improvisado"],
      highlight: "",
      metricValue: "",
      metricLabel: "",
      quote: "La velocidad importa, pero la claridad convierte.",
      backgroundStyle: "lines",
    },
    {
      type: "framework",
      eyebrow: "Framework",
      title: "Primero el hook, despues la promesa y luego la accion.",
      description:
        "El generador reparte el contenido en una secuencia pensada para retencion: portada, desarrollo, prueba y cierre.",
      bullets: ["Portada que detiene", "Cuerpo que ensena", "Ultima slide que activa"],
      highlight: "secuencia",
      metricValue: "",
      metricLabel: "",
      quote: "",
      backgroundStyle: "grid",
    },
    {
      type: "proof",
      eyebrow: "Resultado",
      title: "Cada slide sale lista para exportar en formato 4:5.",
      description:
        "La app renderiza el carrusel como HTML y CSS para mantener control visual y luego lo exporta en imagenes listas para subir.",
      bullets: ["Vista previa en vivo", "Diseno consistente", "Exportacion en lote"],
      highlight: "",
      metricValue: "4:5",
      metricLabel: "formato ideal para feed",
      quote: "Todo entra con claridad y sin perder impacto.",
      backgroundStyle: "spotlight",
    },
    {
      type: "cta",
      eyebrow: "Siguiente paso",
      title: "Escribe un prompt real y convierte la idea en una pieza mas fuerte.",
      description:
        "Ejemplo: crea un carrusel de 5 slides sobre como vender servicios de diseno por Instagram sin sonar generico.",
      bullets: ["Genera", "Revisa", "Exporta"],
      highlight: "hazlo claro",
      metricValue: "",
      metricLabel: "",
      quote: "Pruébalo con una oferta real de tu negocio.",
      backgroundStyle: "halo",
    },
  ],
};
