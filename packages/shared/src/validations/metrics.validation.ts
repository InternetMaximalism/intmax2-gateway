import { z } from "zod";

export const countSchema = z
  .preprocess(
    (val) => parseInt(String(val), 10),
    z.number().min(1, "count must be at least 1").max(100, "count must be 100 or less"),
  )
  .default(30);

export const getMetricsValidation = z.strictObject({
  count: countSchema.optional(),
});

export type GetMetricsValidationType = z.infer<typeof getMetricsValidation>;
