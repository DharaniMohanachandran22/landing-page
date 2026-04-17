import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "qg64mtds",
  dataset: "production",
  useCdn: true,
  apiVersion: "2024-01-01",
});
