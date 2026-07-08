import { z } from "zod";

/**
 * Client-safe environment access, validated at module load so a
 * misconfigured deployment fails fast instead of at request time.
 */
const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
  NEXT_PUBLIC_API_BASE_URL: z.url().default("http://localhost:8000/api/v1"),
  NEXT_PUBLIC_MAP_STYLE_URL: z.url().default("https://demotiles.maplibre.org/style.json"),
});

export const env = clientEnvSchema.parse({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_MAP_STYLE_URL: process.env.NEXT_PUBLIC_MAP_STYLE_URL,
});

export type Env = z.infer<typeof clientEnvSchema>;
