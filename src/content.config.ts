import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({ pattern: ["**/*.md", "!README.md"], base: "./src/content/artigos" }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    language: z.enum(["pt-BR", "es", "en"]).default("pt-BR"),
    canonicalId: z.string(),
    editorialType: z.enum([
      "artigo-explicativo",
      "analise",
      "investigacao",
      "cronologia",
      "perfil",
      "verbete",
      "diretorio",
    ]),
    area: z.string(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    status: z.enum(["draft", "review", "published", "archived"]).default("draft"),
    publishedAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
    thematicRelevance: z.enum(["fundamental", "alta", "especifica"]).optional(),
    publicRelevance: z.enum([
      "tema-incontornavel",
      "muito-relevante",
      "relevante",
      "relevancia-especifica",
      "ainda-nao-avaliada",
    ]).optional(),
    sources: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
