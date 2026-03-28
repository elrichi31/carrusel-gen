import { z } from "zod";

import { carouselStyleGroupSchema } from "@/lib/carousel-style-groups";

export const carouselRequestSchema = z.object({
  brandName: z.string().trim().min(2).max(60),
  styleGroup: carouselStyleGroupSchema,
  prompt: z.string().trim().min(24).max(1600),
});

export const carouselThemeSchema = z.enum(["ember", "mint", "midnight"]);
export const backgroundStyleSchema = z.enum([
  "mesh",
  "grid",
  "lines",
  "spotlight",
  "halo",
  "rays",
]);

const shortText = z.string().trim().min(2).max(36);
const titleText = z.string().trim().min(6).max(84);
const bodyText = z.string().trim().min(12).max(220);
const bulletText = z.string().trim().min(2).max(60);
const optionalMediumText = z.string().trim().max(140);
const emptyText = z.literal("");

const sharedSlideFields = {
  eyebrow: shortText,
  title: titleText,
  description: bodyText,
  backgroundStyle: backgroundStyleSchema,
};

const coverSlideSchema = z.object({
  ...sharedSlideFields,
  type: z.literal("cover"),
  bullets: z.array(bulletText).min(2).max(3),
  highlight: z.string().trim().min(3).max(32),
  metricValue: emptyText,
  metricLabel: emptyText,
  quote: emptyText,
});

const storySlideSchema = z.object({
  ...sharedSlideFields,
  type: z.literal("story"),
  bullets: z.array(bulletText).min(2).max(3),
  highlight: z.string().trim().max(32),
  metricValue: emptyText,
  metricLabel: emptyText,
  quote: z.string().trim().min(12).max(140),
});

const frameworkSlideSchema = z.object({
  ...sharedSlideFields,
  type: z.literal("framework"),
  bullets: z.array(bulletText).length(3),
  highlight: z.string().trim().min(3).max(32),
  metricValue: emptyText,
  metricLabel: emptyText,
  quote: emptyText,
});

const proofSlideSchema = z.object({
  ...sharedSlideFields,
  type: z.literal("proof"),
  bullets: z.array(bulletText).min(2).max(3),
  highlight: z.string().trim().max(32),
  metricValue: z.string().trim().min(2).max(24),
  metricLabel: z.string().trim().min(4).max(40),
  quote: optionalMediumText,
});

const checklistSlideSchema = z.object({
  ...sharedSlideFields,
  type: z.literal("checklist"),
  bullets: z.array(bulletText).length(3),
  highlight: z.string().trim().max(32),
  metricValue: emptyText,
  metricLabel: emptyText,
  quote: emptyText,
});

const ctaSlideSchema = z.object({
  ...sharedSlideFields,
  type: z.literal("cta"),
  bullets: z.array(bulletText).min(2).max(3),
  highlight: z.string().trim().min(3).max(32),
  metricValue: emptyText,
  metricLabel: emptyText,
  quote: optionalMediumText,
});

export const carouselSlideSchema = z.discriminatedUnion("type", [
  coverSlideSchema,
  storySlideSchema,
  frameworkSlideSchema,
  proofSlideSchema,
  checklistSlideSchema,
  ctaSlideSchema,
]);

export const carouselModelSlideSchema = z.object({
  ...sharedSlideFields,
  type: z.enum(["cover", "story", "framework", "proof", "checklist", "cta"]),
  bullets: z.array(bulletText).min(2).max(3),
  highlight: z.string().trim().max(32),
  metricValue: z.string().trim().max(24),
  metricLabel: z.string().trim().max(40),
  quote: z.string().trim().max(140),
});

export const carouselSchema = z.object({
  topic: z.string().trim().min(4).max(72),
  hook: z.string().trim().min(8).max(120),
  audience: z.string().trim().min(4).max(72),
  exportTitle: z.string().trim().min(3).max(48),
  postCaption: z.string().trim().min(24).max(260),
  hashtags: z.array(z.string().trim().min(2).max(40)).min(3).max(8),
  theme: carouselThemeSchema,
  slides: z.array(carouselSlideSchema).min(4).max(6),
});

export const carouselModelSchema = z.object({
  topic: z.string().trim().min(4).max(72),
  hook: z.string().trim().min(8).max(120),
  audience: z.string().trim().min(4).max(72),
  exportTitle: z.string().trim().min(3).max(48),
  postCaption: z.string().trim().min(24).max(260),
  hashtags: z.array(z.string().trim().min(2).max(40)).min(3).max(8),
  theme: carouselThemeSchema,
  slides: z.array(carouselModelSlideSchema).min(4).max(6),
});

export const carouselModelJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "topic",
    "hook",
    "audience",
    "exportTitle",
    "postCaption",
    "hashtags",
    "theme",
    "slides",
  ],
  properties: {
    topic: { type: "string", minLength: 4, maxLength: 72 },
    hook: { type: "string", minLength: 8, maxLength: 120 },
    audience: { type: "string", minLength: 4, maxLength: 72 },
    exportTitle: { type: "string", minLength: 3, maxLength: 48 },
    postCaption: { type: "string", minLength: 24, maxLength: 260 },
    hashtags: {
      type: "array",
      minItems: 3,
      maxItems: 8,
      items: { type: "string", minLength: 2, maxLength: 40 },
    },
    theme: {
      type: "string",
      enum: ["ember", "mint", "midnight"],
    },
    slides: {
      type: "array",
      minItems: 4,
      maxItems: 6,
      items: {
        type: "object",
        additionalProperties: false,
        required: [
          "eyebrow",
          "title",
          "description",
          "backgroundStyle",
          "type",
          "bullets",
          "highlight",
          "metricValue",
          "metricLabel",
          "quote",
        ],
        properties: {
          eyebrow: { type: "string", minLength: 2, maxLength: 36 },
          title: { type: "string", minLength: 6, maxLength: 84 },
          description: { type: "string", minLength: 12, maxLength: 220 },
          backgroundStyle: {
            type: "string",
            enum: ["mesh", "grid", "lines", "spotlight", "halo", "rays"],
          },
          type: {
            type: "string",
            enum: ["cover", "story", "framework", "proof", "checklist", "cta"],
          },
          bullets: {
            type: "array",
            minItems: 2,
            maxItems: 3,
            items: { type: "string", minLength: 2, maxLength: 60 },
          },
          highlight: { type: "string", maxLength: 32 },
          metricValue: { type: "string", maxLength: 24 },
          metricLabel: { type: "string", maxLength: 40 },
          quote: { type: "string", maxLength: 140 },
        },
      },
    },
  },
} as const;

export type CarouselRequest = z.infer<typeof carouselRequestSchema>;
export type CarouselData = z.infer<typeof carouselSchema>;
export type CarouselModelData = z.infer<typeof carouselModelSchema>;
export type CarouselSlide = z.infer<typeof carouselSlideSchema>;
export type CarouselTheme = z.infer<typeof carouselThemeSchema>;
export type BackgroundStyle = z.infer<typeof backgroundStyleSchema>;
