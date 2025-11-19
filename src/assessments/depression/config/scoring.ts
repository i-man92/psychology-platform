export function scoring(answers:number[]){ return answers.reduce((a,b)=>a+(b||0),0); }
