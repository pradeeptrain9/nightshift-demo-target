// A tiny, believable string util — deliberately seeded with safe SonarQube code smells
// so the Night Shift crew (and Tirion via Vortex) has honest overnight work to fix.

export function slugify(input) {
  let out = input.toLowerCase().trim();
  out = out.replace(/\s+/g, "-");
  out = out.replace(/[^a-z0-9-]/g, "");
  return out;
}

export function titleCase(s) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function truncate(s, max) {
  if (s.length <= max) return s;
  return s.slice(0, max) + "…";
}
