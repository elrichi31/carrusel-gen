import { z } from "zod";

export const carouselStyleGroupIds = [
  "editorial-noir",
  "signal-grid",
  "mono-luxe",
] as const;

export const carouselStyleGroupSchema = z.enum(carouselStyleGroupIds);

export type CarouselStyleGroupId = z.infer<typeof carouselStyleGroupSchema>;

export type CarouselStyleGroup = {
  id: CarouselStyleGroupId;
  name: string;
  eyebrow: string;
  description: string;
  chips: [string, string, string];
  promptGuidance: string;
  pickerGradient: string;
  pickerAccent: string;
};

export const CAROUSEL_STYLE_GROUP_STORAGE_KEY =
  "publication-pr.carousel-style-group";

export const carouselStyleGroups: CarouselStyleGroup[] = [
  {
    id: "editorial-noir",
    name: "Editorial Noir",
    eyebrow: "Como tu referencia",
    description:
      "Base negra, acento desde tu marca, detalle punteado y titulares con feeling premium/editorial.",
    chips: ["Oscuro", "Premium", "Ember"],
    promptGuidance:
      "Direccion visual editorial oscura con energia premium. Usa hooks cortos, frases con tension, lenguaje elegante y enfoque estrategico. Prioriza un tono sobrio, aspiracional y muy pulido.",
    pickerGradient:
      "bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.08),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(121,217,140,0.18),_transparent_22%),linear-gradient(180deg,#060706_0%,#111311_100%)]",
    pickerAccent: "bg-[#f4f6f4]",
  },
  {
    id: "signal-grid",
    name: "Signal Grid",
    eyebrow: "Mas tecnico",
    description:
      "Negro con verde acido, grids, paneles mas sistemicos y una vibra de laboratorio digital.",
    chips: ["Grid", "Tech", "Signal"],
    promptGuidance:
      "Direccion visual de laboratorio digital: estructura clara, lenguaje directo, ritmo mas tecnico y enfocado en sistemas, pasos, datos y precision. Mantener tension visual y claridad escaneable.",
    pickerGradient:
      "bg-[radial-gradient(circle_at_top_right,_rgba(121,217,140,0.16),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(65,160,117,0.16),_transparent_30%),linear-gradient(180deg,#07100d_0%,#0c1713_100%)]",
    pickerAccent: "bg-[#dff6e4]",
  },
  {
    id: "mono-luxe",
    name: "Mono Luxe",
    eyebrow: "Mas limpio",
    description:
      "Negro, humo y plata. Menos energia de glow y mas sensacion de marca sobria y refinada.",
    chips: ["Minimal", "Luxury", "Mono"],
    promptGuidance:
      "Direccion visual minimalista y refinada. Usa menos ruido, ideas mas tajantes, frases seguras y tono de marca de alto valor. Debe sentirse exclusivo, claro y controlado.",
    pickerGradient:
      "bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.1),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(201,208,219,0.16),_transparent_24%),linear-gradient(180deg,#08090a_0%,#121417_100%)]",
    pickerAccent: "bg-[#f1f4f8]",
  },
];

export function getCarouselStyleGroup(styleGroupId: CarouselStyleGroupId) {
  return (
    carouselStyleGroups.find((group) => group.id === styleGroupId) ??
    carouselStyleGroups[0]
  );
}

export function isCarouselStyleGroupId(
  value: string | null | undefined,
): value is CarouselStyleGroupId {
  if (!value) {
    return false;
  }

  return carouselStyleGroupIds.includes(value as CarouselStyleGroupId);
}
