import anxiety from './anxiety';
import depression from './depression';
import job_stress from './job_stress';
import bigfive from './bigfive';



const map = new Map(); [anxiety,depression,job_stress,bigfive].forEach(a=>map.set(a.id,a));

const registry = {
  register(a:any){ map.set(a.id,a) },
  get(id:string){ return map.get(id) },
  getAll(){ return Array.from(map.values()) }
};

export default registry;
