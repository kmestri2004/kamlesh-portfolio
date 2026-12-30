/**
 * Minimal class-name joiner utility (zero external dependencies).
 */
export function cn(...inputs) {
  return inputs
    .flat(Infinity)
    .filter((value) => typeof value === "string" && value.trim().length > 0)
    .join(" ");
}
