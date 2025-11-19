export function calculateScore(answers: number[]) {
  const traits = { O: 0, C: 0, E: 0, A: 0, N: 0 };

  answers.forEach((value, index) => {
    const trait = (["E","N","C","A","O"])[ index % 5 ];
    traits[trait] += value;
  });

  return traits;
}
