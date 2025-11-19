import registry from '../assessments/registry';
const list = registry.getAll();
const map:any = {};
list.forEach((t:any)=>map[t.id]=t);
export const testsData = map;
export const testsList = Object.values(map).map((t:any)=>({ id: t.id, name: t.name, description: t.description, questionCount: t.questions.length, duration: t.duration }));
export default testsData;
