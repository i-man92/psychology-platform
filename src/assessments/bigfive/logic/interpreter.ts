export function interpret(results: Record<string, number>) {
  const levels: Record<
    string,
    { score: number; level: string }
  > = {};

  for (const [trait, score] of Object.entries(results)) {
    let level = "متوسط";
    if (score <= 10) level = "پایین";
    else if (score >= 18) level = "بالا";

    levels[trait] = { score, level };
  }

  return levels;
}
