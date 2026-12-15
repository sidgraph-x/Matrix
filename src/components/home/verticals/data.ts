/*
 * The fields S3I works in, as shown on the landing page's rollout tree, and what S3I does in each.
 *
 * `at` places the field on the tree in its unit space: x from 0 (S3I) to 1 (the right edge), y
 * from -1 (top) to 1 (bottom). The tree grows a route to each one, so moving a field is only a
 * matter of changing `at`. `stages` name the two steps drawn along that route before the photo,
 * oldest first (their pixel-art scenes are in dither.ts). Photos are from Unsplash, under its licence:
 * nuclear C82jAEQkfE0 (Nicolas Hippert), cyber EUsVwEOsblE (Adi Goldstein), finance fiXLQXAhCfk
 * (Maxim Hopman), design o2TRWThve_I (Kelly Sikkema), healthcare U4FyCp3-KzY (Piron Guillaume),
 * law kIM48Mpp9iY (Albert Stoynov), materials lD_jCagLrys (xing bowen), public p7av1ZhKGBQ
 * (Hansjörg Keller).
 */

export const S3I = {
  name: "S3I",
  line: "One metacognitive system. It learns how the people it works with make decisions, and trains a specialised model for each of them.",
};

export type Field = {
  key: string;
  name: string;
  line: string;
  at: [number, number];
  photo: string;
  stages: [string, string];
};

export const VERTICALS: Field[] = [
  { key: "nuclear", name: "Nuclear energy", at: [0.5, -0.1], photo: "/fields/nuclear.webp", stages: ["The atom", "Reactor core"],
    line: "Learns how your engineers read plant data and write safety cases, and keeps that knowledge on your own site." },
  { key: "cyber", name: "Cyber security", at: [0.7, -0.72], photo: "/fields/cyber.webp", stages: ["Lock and key", "Firewall"],
    line: "Learns which alerts your analysts treat as real and which they dismiss, so triage follows their judgement." },
  { key: "finance", name: "Finance", at: [0.97, -0.84], photo: "/fields/finance.webp", stages: ["Abacus", "Charts"],
    line: "Learns how your analysts weigh risk and value, and asks again when the market moves away from what they assumed." },
  { key: "design", name: "Design", at: [0.8, 0.02], photo: "/fields/design.webp", stages: ["Compass", "Vector pen"],
    line: "Learns your taste: what you keep, what you cut and why, so every draft starts closer to your own hand." },
  { key: "healthcare", name: "Healthcare", at: [1, -0.24], photo: "/fields/healthcare.webp", stages: ["Stethoscope", "Genome"],
    line: "Learns how your clinicians reason through a case, and stays inside your hospital with the records it learned from." },
  { key: "law", name: "Law", at: [0.58, 0.66], photo: "/fields/law.webp", stages: ["Scroll", "Gavel"],
    line: "Learns how your firm reads a clause and builds an argument, and carries that practice from one matter to the next." },
  { key: "materials", name: "Materials science", at: [0.84, 0.74], photo: "/fields/materials.webp", stages: ["Flask", "Crystal lattice"],
    line: "Learns which experiments your researchers judge worth running, and proposes the next ones in the same spirit." },
  { key: "public", name: "Public sector", at: [1, 0.4], photo: "/fields/public.webp", stages: ["Assembly", "Networked state"],
    line: "Intelligence a nation can own: models that understand its languages and answer to the needs of its people." },
];
