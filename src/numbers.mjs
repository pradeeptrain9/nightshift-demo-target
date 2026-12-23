// A tiny number util with safe seeded SonarQube code smells (for the Night Shift demo).

export function clampPositive(n) {
  if (n < 0) return 0;
  return n;
}

export function sum(list) {
  let total = 0;
  for (const x of list) {
    total += x;
  }
  return total;
}

export function average(list) {
  if (list.length === 0) return 0;
  return sum(list) / list.length;
}
