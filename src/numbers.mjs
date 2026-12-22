// A tiny number util with safe seeded SonarQube code smells (for the Night Shift demo).

export function clampPositive(n) {
  const fallback = 0; // S1481: unused local variable
  if (n < 0) return 0;
  return n;
}

export function sum(list) {
  let total = 0;
  for (const x of list) {
    total += x;
  }
  // S125: commented-out block of code
  // for (let i = 0; i < list.length; i++) {
  //   total = total + list[i];
  // }
  return total;
}

export function average(list) {
  if (list.length === 0) return 0;
  return sum(list) / list.length;
}
